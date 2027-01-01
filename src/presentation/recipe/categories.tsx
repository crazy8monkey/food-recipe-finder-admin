import { Autocomplete, Box, TextField } from "@mui/material";
import { Category } from "../../domain/model/category";
import { categoryRepository } from "../../repositories";
import { useGetCategories } from "../../domain/use-case/category/use-get-categories";

interface CategoriesProperties {
    categories: Category[];
    setCategories: (categories: Category[]) => void;
}

const Categories = ({ categories, setCategories }: CategoriesProperties) => {
    const categoryList = useGetCategories(categoryRepository);

    return categoryList.data ? (
        <Box style={{margin:'15px 0px'}}>
            <Autocomplete
                multiple
                options={categoryList.data}
                value={categories}
                getOptionLabel={(category) => category.name ?? ''}
                getOptionKey={(category) => category.category_id}
                isOptionEqualToValue={(option, value) => option.category_id === value.category_id}
                onChange={(_, selected) => setCategories(selected)}
                filterSelectedOptions
                renderInput={(params) => (
                    <TextField
                        {...params}
                        variant="standard"
                        label="Categories"
                        placeholder="Categories"
                    />
                )}
            />
        </Box>
    ) : <div>Loading...</div>
}

export default Categories;
