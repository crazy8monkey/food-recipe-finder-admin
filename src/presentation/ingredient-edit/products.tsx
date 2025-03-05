import React, { useState, useEffect, useContext, useMemo, useCallback } from 'react';
import {
    TextField,
    Box,
    Button
} from '@mui/material'
// import { appMessageState, ingredientProducListAtom } from '../../state'
// import { AddButton } from '../../../components';
// import { IngredientService } from '../../services';
import DeleteIcon from '@mui/icons-material/Delete';
import { SnackBarContext } from '../../context/snackbar';
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetIngredientProducts } from '../../domain/use-case/use-get-ingredient-products';
import { Product } from '../../domain/model/product';
import AddButton from '../components/add-button';
import { useSaveIngredientProducts } from '../../domain/use-case/use-save-ingredient-products';

interface ProductsProperties {
    ingredient_id: number;
}

const Products = ({
    ingredient_id
}: ProductsProperties) => {

    const { setMessage } = useContext(SnackBarContext);
    
    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])

    const getProducts =  useGetIngredientProducts(ingredientAdapter, ingredient_id);
    const { mutateAsync: saveProductsAsync }  = useSaveIngredientProducts(ingredientAdapter)
    const [products, setProducts] = useState<Product[]>([])
    
    useEffect(() => {
        if(getProducts.data) {
            setProducts(getProducts.data)
        }  
    }, [getProducts.data]);

     const updateProduct = useCallback((
        evt: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
        index: number
    ) => {
        const { value, name } = evt.target;
        const currentLinks: Product[] = [...products];
        const editCurrentLink = {...currentLinks[index]}
        if(name === "link") {
            editCurrentLink.link = value;
        } else if(name === "image") {
            editCurrentLink.image = value;
        }
        
        currentLinks.splice(index, 1, editCurrentLink);
        setProducts(currentLinks);
    }, [products, setProducts])

   
    const removeProduct = useCallback((index:number) => {
        const currentLinks = [...products];
        currentLinks.splice(index, 1);
        setProducts(currentLinks);
    }, [products, setProducts])
    
    const addProduct = useCallback(() => {
        const currentLinks = [...products];
        currentLinks.push({
            link: '',
            image: '',
        }); 
        setProducts(currentLinks);
    }, [products, setProducts])
    
    const saveProducts = useCallback(() => {
        const currentProducts = products.map((product: Product) => {
            return {
                link: product.link,
                image: product.image
            }
        })
        saveProductsAsync({
            ingredient_id,
            products: currentProducts
        })
        setMessage("Nutrition Products Updated");

    }, [products, ingredient_id, saveProductsAsync, setMessage])    

    return (
        <>
            <AddButton onClick={() => addProduct()} text="ADD PROUCT" />
            {products.map((product: Product, index: number) => 
                <div style={{ width: '100%', margin: '0px 0px 11px 0px' }} key={product.id}>
                    <Box className="productLine">
                        <Box className="input">
                            <TextField 
                                label="Amazon Link" 
                                name="link"
                                fullWidth
                                value={product.link} 
                                onChange={(evt) => updateProduct(evt, index)}
                                variant="standard"
                            />
                        </Box>
                        <Box className="input">
                            <TextField 
                                label="Image" 
                                name="image"
                                fullWidth
                                value={product.image} 
                                onChange={(evt) => updateProduct(evt, index)}
                                variant="standard"
                            />
                        </Box>
                        <Box>
                            <DeleteIcon onClick={() => removeProduct(index)} />
                        </Box>
                    </Box>
                </div>
            )}
            <Box>
                <Button onClick={saveProducts}>SAVE PRODUCTS</Button>
            </Box>
        </>
    )
}

export default Products;