import { Autocomplete, Box, TextField } from "@mui/material";
import { Category } from "../../domain/model/category";
import { useGetCategories } from "../../domain/use-case/use-get-categories";
import CategoryAdapter from "../../domain/adapter/category-adapter";
import { useMemo } from "react";
import CategoryClient from "../../api/category-client";

interface CategoriesProperites {
    recipeCategories: Category[]; 
    setRecipeCategories: (categories: Category[]) => void;
}

const Categories = (props: CategoriesProperites) => {
    const { recipeCategories, setRecipeCategories } = props;

    const categoryAdapter = useMemo(() => {
        return new CategoryAdapter(new CategoryClient());
    }, [])
      
    const categoryList = useGetCategories(categoryAdapter);
    
    return categoryList.data ? (
        <Box style={{margin:'15px 0px'}}>
            <Autocomplete
                multiple
                id="tags-outlined"
                options={categoryList.data}
                value={[...recipeCategories]}
                getOptionLabel={(option) => `${option.name}`}
                onChange={(evt, values) => setRecipeCategories(values)}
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