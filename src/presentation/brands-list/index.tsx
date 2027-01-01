import { Link } from 'react-router-dom';
import { Avatar, Box, Button, Container, IconButton, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { brandRepository } from '../../repositories';
import { useGetBrands } from '../../domain/use-case/brand/use-get-brands';
import { useRemoveBrand } from '../../domain/use-case/brand/use-remove-brand';
import { useRunAction } from '../hooks/use-run-action';
import { Brand } from '../../domain/model/brand';
import PaginationContainer from '../components/pagination-container';

const BrandsList = () => {
    const runAction = useRunAction();
    const brandList = useGetBrands(brandRepository);
    const { mutateAsync: removeBrandAsync } = useRemoveBrand(brandRepository);

    const removeBrand = async (brand: Brand) => {
        if (!window.confirm(`Delete ${brand.name}? This can't be undone.`)) return;

        await runAction(
            () => removeBrandAsync(brand.brand_id),
            { success: "Brand Removed", failure: "Unable to remove brand" }
        );
    };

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
