import React, { useState, useEffect } from 'react';
import '../../recipes-edit/styles.scss'
import { 
    useSetRecoilState,
    useRecoilValueLoadable
} from 'recoil';
import {
    Box,
    Button,
    Autocomplete,
    TextField
} from '@mui/material'
import { 
    appMessageState,
    recipeCategoriesListAtom,
    categoriesListAtom
} from '../../../state'
import { RecipeService } from '../../../services';

const RecipeCategories = ({ recipe_id }) => {
    const recipeCategoriesAtom = useRecoilValueLoadable(recipeCategoriesListAtom(recipe_id));
    const categoryList = useRecoilValueLoadable(categoriesListAtom);
    const [recipeCategoryList, setRecipeCategoryList] = useState([])

    const setAppMessage = useSetRecoilState(appMessageState);

    useEffect(() => {
        if(recipeCategoriesAtom.state === "hasValue") {
            setRecipeCategoryList(recipeCategoriesAtom.contents)
        }
    }, [recipeCategoriesAtom.state, recipeCategoriesAtom.contents])

    const saveCategories = () => {
        const currentCategories = [...recipeCategoryList];
        const categoryIds = currentCategories.map((category) => category.id)
        RecipeService.UpdateCategories(recipe_id, categoryIds).then((response) => {
          setAppMessage((oldMessage) => "Categories Updated");
        })
      }


    return (
        <Box style={{margin:'15px 0px'}}>
            <Autocomplete
                multiple
                id="tags-outlined"
                options={categoryList.contents}
                value={[...recipeCategoryList]}
                getOptionLabel={(option) => `${option.name}`}
                onChange={(evt, values) => setRecipeCategoryList(values)}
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
            <Box>
                <Button variant="text" onClick={saveCategories}>Save</Button>
            </Box>
        </Box>
    )
}
export default RecipeCategories;