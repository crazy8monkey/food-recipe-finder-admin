import { Autocomplete, Box, TextField } from "@mui/material";
import { Category } from "../../domain/model/category";
import CategoryAdapter from "../../domain/adapter/category-adapter";
import { useMemo } from "react";
import CategoryClient from "../../api/category-client";
import { useGetCategories } from "../../domain/use-case/category/use-get-categories";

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
                freeSolo
                id="tags-outlined"
                options={categoryList.data}
                value={[...recipeCategories]}
                getOptionLabel={(option) =>
                    typeof option === 'string' ? option : option.name
                }
                onChange={(event, newValue) => {
                    const mapped = newValue.map((item) =>
                        typeof item === 'string' ? { id: 0, name: item, analyze_category: false } : item
                    );
                    setRecipeCategories(mapped);
                }}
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