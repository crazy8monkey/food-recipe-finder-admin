import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Box, Button, Chip, CircularProgress, Container, TextField, Typography } from '@mui/material';
import BrandAdapter from '../../domain/adapter/brand-adapter';
import BrandClient from '../../api/brand-client';
import IngredientAdapter from '../../domain/adapter/ingredient-adapter';
import IngredientClient from '../../api/ingredient-client';
import { useGetBrand } from '../../domain/use-case/brand/use-get-brand';
import { useSaveBrand } from '../../domain/use-case/brand/use-save-brand';
import { useGetIngredients } from '../../domain/use-case/ingredient/use-get-ingredients';
import { BrandDetail } from '../../domain/model/brand';
import { Ingredient } from '../../domain/model/ingredient';
import { SnackBarContext } from '../../context/snackbar';
import IngredientGrid from '../recipe/ingredient-grid';

type BrandForm = Pick<BrandDetail, 'name' | 'url' | 'image' | 'image_background' | 'selling_ingredients'>;

const emptyBrand: BrandForm = {
    name: '',
    url: null,
    image: null,
    image_background: null,
    selling_ingredients: []
};

const ViewBrand = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const { setMessage } = useContext(SnackBarContext);

    const brandAdapter = useMemo(() => {
        return new BrandAdapter(new BrandClient());
    }, [])

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])

    const { data, isError } = useGetBrand(brandAdapter, id);
    const { data: ingredients = [] } = useGetIngredients(ingredientAdapter);
    const { mutateAsync: saveBrandAsync, isPending } = useSaveBrand(brandAdapter);

    const [brand, setBrand] = useState<BrandForm | null>(id ? null : emptyBrand);

    useEffect(() => {
        if (data) setBrand(data);
    }, [data]);

    const ingredientNames = useMemo(() => {
        return new Map(ingredients.map((item) => [item.ingredient_id, item.name]));
    }, [ingredients]);

    const updateBrand = (changes: Partial<BrandForm>) => {
        setBrand(current => current && { ...current, ...changes });
    };

    const toggleIngredient = useCallback((ingredientId: string, name: string | null) => {
        setBrand(current => current && {
            ...current,
            selling_ingredients: current.selling_ingredients.some(item => item.ingredient_id === ingredientId)
                ? current.selling_ingredients.filter(item => item.ingredient_id !== ingredientId)
                : [...current.selling_ingredients, { ingredient_id: ingredientId, name }]
        });
    }, []);

    const handleToggle = useCallback((ingredient: Ingredient) => {
        if (ingredient.ingredient_id) toggleIngredient(ingredient.ingredient_id, ingredient.name);
    }, [toggleIngredient]);

    const saveBrand = async() => {
        if (!brand) return;

        try {
            const saved = await saveBrandAsync({
                id,
                data: {
                    name: brand.name.trim(),
                    url: brand.url?.trim() || null,
                    image: brand.image?.trim() || null,
                    image_background: brand.image_background ?? null,
                    selling_ingredients: brand.selling_ingredients.map(item => item.ingredient_id)
                }
            });
            setMessage(id ? "Brand Updated" : "Brand Added");
            if (!id) navigate(`/brands/${saved.brand_id}`, { replace: true });
        } catch (err: any) {
            const detail = err.response?.data?.detail;
            setMessage(typeof detail === 'string' ? detail : "Unable to save brand");
        }
    };

    return (
        <Container>
            <Box sx={{ my: 2 }}>
                <Link to='/brands'>Brands</Link> &gt; {id ? 'Viewing' : 'Add'} Brand
            </Box>
            {!brand && (isError
                ? <Typography color="error">Failed to load brand.</Typography>
                : <CircularProgress />
            )}
            {brand && (
                <>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            label="Brand Name"
                            value={brand.name}
                            onChange={(evt) => updateBrand({ name: evt.target.value })}
                            fullWidth
                        />
                        <TextField
                            label="Website URL"
                            value={brand.url ?? ''}
                            onChange={(evt) => updateBrand({ url: evt.target.value })}
                            fullWidth
                        />
                        <TextField
                            label="Image URL"
                            value={brand.image ?? ''}
                            onChange={(evt) => updateBrand({ image: evt.target.value })}
                            fullWidth
                        />
                        {brand.image && (
                            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                                <Box
                                    sx={{ display: 'flex', p: 2, borderRadius: 1 }}
                                    style={{ backgroundColor: brand.image_background ?? 'transparent' }}
                                >
                                    <Box
                                        component="img"
                                        src={brand.image}
                                        alt={brand.name}
                                        sx={{ maxWidth: 200, maxHeight: 120, objectFit: 'contain' }}
                                    />
                                </Box>
                                <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    Logo background
                                    <input
                                        type="color"
                                        value={brand.image_background ?? '#ffffff'}
                                        onChange={(evt) => updateBrand({ image_background: evt.target.value })}
                                    />
                                </Box>
                                {brand.image_background && (
                                    <Button size="small" onClick={() => updateBrand({ image_background: null })}>
                                        Clear
                                    </Button>
                                )}
                            </Box>
                        )}
                    </Box>
                    <h3>Ingredients Sold</h3>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
                        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: 1 }}>
                            {brand.selling_ingredients.map((item) => (
                                <Chip
                                    key={item.ingredient_id}
                                    label={item.name ?? ingredientNames.get(item.ingredient_id) ?? item.ingredient_id}
                                    onDelete={() => toggleIngredient(item.ingredient_id, item.name)}
                                />
                            ))}
                        </Box>
                        <Box sx={{ flex: { md: '0 0 400px' } }}>
                            <IngredientGrid
                                items={ingredients}
                                checkedItems={brand.selling_ingredients.map(item => item.ingredient_id)}
                                handleToggle={handleToggle}
                            />
                        </Box>
                    </Box>
                    <Button onClick={saveBrand} disabled={isPending || !brand.name.trim()} sx={{ my: 2 }}>
                        Save
                    </Button>
                </>
            )}
        </Container>
    )
}

export default ViewBrand;
