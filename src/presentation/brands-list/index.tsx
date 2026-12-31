import { useCallback, useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Box, Button, Container, IconButton, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import BrandAdapter from '../../domain/adapter/brand-adapter';
import BrandClient from '../../api/brand-client';
import { useGetBrands } from '../../domain/use-case/brand/use-get-brands';
import { useRemoveBrand } from '../../domain/use-case/brand/use-remove-brand';
import { SnackBarContext } from '../../context/snackbar';
import { Brand } from '../../domain/model/brand';
import PaginationContainer from '../components/pagination-container';

const BrandsList = () => {

    const { setMessage } = useContext(SnackBarContext);

    const brandAdapter = useMemo(() => {
        return new BrandAdapter(new BrandClient());
    }, [])

    const brandList = useGetBrands(brandAdapter);
    const { mutateAsync: removeBrandAsync } = useRemoveBrand(brandAdapter);

    const removeBrand = useCallback(async(brand: Brand) => {
        if (!window.confirm(`Delete ${brand.name}? This can't be undone.`)) return;

        try {
            await removeBrandAsync(brand.brand_id);
            setMessage("Brand Removed");
        } catch (err: any) {
            setMessage(err.response?.data?.detail ?? "Unable to remove brand");
        }
    }, [removeBrandAsync, setMessage]);

    const columns = [
        {
            key: "name",
            label: "Brand",
            render: (row: Brand) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                        variant="rounded"
                        src={row.image ?? undefined}
                        alt=""
                        style={row.image && row.image_background ? { backgroundColor: row.image_background } : undefined}
                        slotProps={{ img: { style: { objectFit: 'contain' } } }}
                    >
                        {row.name.charAt(0)}
                    </Avatar>
                    {row.name}
                </Box>
            ),
            filterable: true
        },
        {
            key: "url",
            label: "Website",
            render: (row: Brand) => row.url && (
                <a href={row.url} target="_blank" rel="noreferrer">
                    View Website
                </a>
            )
        },
        {
            key: "selling_ingredients",
            label: "Ingredients Sold",
            render: (row: Brand) => row.selling_ingredients.length
        },
        {
            key: "view",
            label: "",
            align: "right" as const,
            render: (row: Brand) => (
                <Link to={`/brands/${row.brand_id}`} aria-label={`View ${row.name}`}>View</Link>
            )
        },
        {
            key: "remove",
            label: "",
            align: "right" as const,
            render: (row: Brand) => (
                <IconButton color="error" aria-label={`Delete ${row.name}`} onClick={() => removeBrand(row)}>
                    <DeleteIcon />
                </IconButton>
            )
        }
    ];

    return (
        <>
            <Container>
                <Typography variant='h2' sx={{ mb: 2 }}>Brands</Typography>
                <Button component={Link} to="/brands/add" sx={{ mb: 2 }}>Add Brand</Button>
            </Container>
            <PaginationContainer
                rowKey="brand_id"
                queryResult={brandList}
                columns={columns}
            />
        </>
    )
}

export default BrandsList;
