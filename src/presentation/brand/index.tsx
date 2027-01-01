import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Box, Button, Chip, CircularProgress, Container, TextField, Typography } from '@mui/material';
import { brandRepository, ingredientRepository } from '../../repositories';
import { useGetBrand } from '../../domain/use-case/brand/use-get-brand';
import { useSaveBrand } from '../../domain/use-case/brand/use-save-brand';
import { useGetIngredients } from '../../domain/use-case/ingredient/use-get-ingredients';
import { BrandDetail, BrandIngredient } from '../../domain/model/brand';
import { toggleIngredient } from '../../domain/services/toggle-ingredient';
import { useRunAction } from '../hooks/use-run-action';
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
    const runAction = useRunAction();

    const { data, isError } = useGetBrand(brandRepository, id);
    const { data: ingredients = [] } = useGetIngredients(ingredientRepository);
    const { mutateAsync: saveBrandAsync, isPending } = useSaveBrand(brandRepository);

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

    const handleToggle = useCallback(({ ingredient_id, name }: BrandIngredient) => {
        setBrand(current => current && {
            ...current,
            selling_ingredients: toggleIngredient(current.selling_ingredients, { ingredient_id, name })
        });
    }, []);

    const saveBrand = async (brand: BrandForm) => {
        const saved = await runAction(
            () => saveBrandAsync({
                id,
                data: {
                    name: brand.name.trim(),
                    url: brand.url?.trim() || null,
                    image: brand.image?.trim() || null,
                    image_background: brand.image_background ?? null,
                    selling_ingredients: brand.selling_ingredients.map(item => item.ingredient_id)
                }
            }),
            { success: id ? "Brand Updated" : "Brand Added", failure: "Unable to save brand" }
        );
        if (saved && !id) navigate(`/brands/${saved.brand_id}`, { replace: true });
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
                                    onDelete={() => handleToggle(item)}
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
                    <Button onClick={() => saveBrand(brand)} disabled={isPending || !brand.name.trim()} sx={{ my: 2 }}>
                        Save
                    </Button>
                </>
            )}
        </Container>
    )
}

export default ViewBrand;
