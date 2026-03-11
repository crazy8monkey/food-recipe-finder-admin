import { Autocomplete, Box, TextField } from "@mui/material";
import { Category } from "../../domain/model/category";
import CategoryAdapter from "../../domain/adapter/category-adapter";
import { useEffect, useMemo, useState } from "react";
import CategoryClient from "../../api/category-client";
import { useGetCategories } from "../../domain/use-case/category/use-get-categories";
import { Recipe } from "../../domain/model/recipe";

interface CategoriesProperites {
    categories: Category[]; 
    setCategories: (categories: Category[]) => void;
}

const Categories = (props: CategoriesProperites) => {
    const { categories, setCategories } = props;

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
                value={[...categories]}
                getOptionLabel={(option) =>
                    typeof option === 'string' ? option : option.name
                }
                onChange={(event, newValue) => {
                    const mapped = newValue.map((item) =>
                        typeof item === 'string' ? { id: "", name: item } : item
                    );
                    setCategories(mapped);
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