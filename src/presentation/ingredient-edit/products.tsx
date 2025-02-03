import React, { useState, useEffect } from 'react';
import { useRecoilValueLoadable, useSetRecoilState } from 'recoil';
import {
    TextField,
    Box,
    Button
} from '@mui/material'
// import { appMessageState, ingredientProducListAtom } from '../../state'
// import { AddButton } from '../../../components';
// import { IngredientService } from '../../services';
import DeleteIcon from '@mui/icons-material/Delete';


//{ ingredient_id }
const Products = () => {
    // const setAppMessage = useSetRecoilState(appMessageState);
    // const productsListAtom = useRecoilValueLoadable(ingredientProducListAtom(ingredient_id));
    const [productList, setProductList] = useState([]);
    
    // useEffect(() => {
    //     if(productsListAtom.state === "hasValue") {
    //         setProductList(productsListAtom.contents.data)
    //     }  
    // }, [productsListAtom.state, productsListAtom.contents]);

    // const updateProduct = (evt, index) => {
    //     const { value, name } = evt.target;
    //     const currentLinks = [...productList];
    //     const editCurrentLink = {...currentLinks[index]}
    //     editCurrentLink[name] = value;
    //     currentLinks.splice(index, 1, editCurrentLink);
    //     setProductList(() => [...currentLinks]);
    // }

    // const removeProduct = (index) => {
    //     const currentLinks = [...productList];
    //     currentLinks.splice(index, 1);
    //     setProductList(() => [...currentLinks]);
    // }

    // const addProduct = () => {
    //     const currentLinks = [...productList];
    //     currentLinks.push({
    //       link: '',
    //       image: ''
    //     }); 
    //     setProductList(() => [...currentLinks]);
    // }

    // const saveProducts = () => {
    //     const currentProducts = productList.map((amazon) => {
    //         return {
    //             link: amazon.link,
    //             image: amazon.image
    //         }
    //     })
        
    //     IngredientService.SaveProducts(ingredient_id, currentProducts).then((response) => {
    //         setAppMessage((oldMessage) => "Nutrition Products Updated");
    //     });
    // }

    return (
        <>
            {productList.map((amazon, index) => 
                <div style={{ width: '100%', margin: '0px 0px 11px 0px' }} key={index}>
                    <Box className="productLine">
                        <Box className="input">
                            <TextField 
                                label="Amazon Link" 
                                name="link"
                                fullWidth
                                //value={amazon.link} 
                                //onChange={(evt) => updateProduct(evt, index)}
                                variant="standard"
                            />
                        </Box>
                        <Box className="input">
                            <TextField 
                                label="Image" 
                                name="image"
                                fullWidth
                                // value={amazon.image} 
                                // onChange={(evt) => updateProduct(evt, index)}
                                variant="standard"
                            />
                        </Box>
                        <Box>
                            {/* <DeleteIcon onClick={() => removeProduct(index)} /> */}
                        </Box>
                    </Box>
                </div>
            )}
            {/* <AddButton onClick={() => addProduct()} text="ADD PROUCT" />
            <Button onClick={saveProducts}>SAVE PRODUCTS</Button> */}
        </>
    )

}

export default Products;