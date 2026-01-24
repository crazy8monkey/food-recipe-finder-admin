import React, { useCallback, useContext, useMemo, useState } from 'react';
import {
    Container,
    Card,
    CardContent,
    CardActions,
    Button,
    Box,
    Tabs,
    Tab
} from '@mui/material'
import RecipeRequestAdapter from '../../domain/adapter/request-adapter';
import RecipeRequestClient from '../../api/requests-client';
import { useGetRequests } from '../../domain/use-case/use-get-requests';
import { RecipeRequest } from '../../domain/model/recipe-request';
import { useRemoveRecipeRequest } from '../../domain/use-case/use-remove-request';
import { SnackBarContext } from '../../context/snackbar';
import { useSaveRecipeRequest } from '../../domain/use-case/use-save-recipe-request';
import CustomTabPanel from '../components/tab-panel';
import AlgoliaAdapter from '../../domain/adapter/algolia-adapter';
import AlgoliaClient from '../../api/algolia-client';
import { useAlgoliaImportIngredints } from '../../domain/use-case/use-algolia-import-ingredient';
import { AlgoliaResponse } from '../../domain/model/algolia';
import { useAlgoliaImportRecipes } from '../../domain/use-case/use-algolia-import-recipes';

const Settings = () => {

    const [tabIndex, setTabIndex] = useState(0);

    const handleTabChange = (event: unknown, newValue: number) => {
        setTabIndex(newValue);
    };

    const algoliaAdapter = useMemo(() => {
        return new AlgoliaAdapter(new AlgoliaClient());
    }, [])

    const recipeRequestAdapter = useMemo(() => {
        return new RecipeRequestAdapter(new RecipeRequestClient());
    }, [])

    const { setMessage } = useContext(SnackBarContext);
    const recipeRequestsList = useGetRequests(recipeRequestAdapter);
    const { mutateAsync: removeRecipeRequestAsync } = useRemoveRecipeRequest(recipeRequestAdapter);
    const { mutateAsync: acceptRecipeRequestAsync } = useSaveRecipeRequest(recipeRequestAdapter);
    const { mutateAsync: importIngredientsAsync } = useAlgoliaImportIngredints(algoliaAdapter);
    const { mutateAsync: importRecipesAsync } = useAlgoliaImportRecipes(algoliaAdapter);

    

    const removeRequest = useCallback(async(request_id: number) => {
        await removeRecipeRequestAsync(request_id);
        setMessage("Request Removed");
    }, [removeRecipeRequestAsync, setMessage])

    const acceptRequest = useCallback(async(request_id: number) => {
        await acceptRecipeRequestAsync(request_id);
        setMessage("Request Accepted");
    }, [acceptRecipeRequestAsync, setMessage])

    const importAlgoliaIngredients = useCallback(async() => {
        const ingredienUploadResult:AlgoliaResponse = await importIngredientsAsync();
        setMessage(ingredienUploadResult.message);
    }, [importIngredientsAsync, setMessage]);

    const importAlgoliaRecipes = useCallback(async() => {
        const ingredienUploadResult:AlgoliaResponse = await importRecipesAsync();
        setMessage(ingredienUploadResult.message);
    }, [importIngredientsAsync, setMessage]);

    return (
        <Container>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                    <Tab label="Removal Requests"/>
                    <Tab label="Algolia"/>
                </Tabs>
            </Box>
            <CustomTabPanel value={tabIndex} index={0}>
                <Box style={{margin: '15px 0px'}}>
                    {recipeRequestsList.data &&
                        <>
                            {recipeRequestsList.data.map((request: RecipeRequest) => (
                                <Card key={request.id}>
                                    <CardContent>
                                        <div><h2>{request.recipe}</h2></div>
                                        By {request.attribution}
                                    </CardContent>
                                    <CardActions>
                                        <Button onClick={() => acceptRequest(request.recipe_id)} size="small">Accept Removal</Button>
                                        <Button onClick={() => removeRequest(request.id as number)} size="small">Remove</Button>
                                    </CardActions>
                                </Card>
                            ))}
                        </> 
                    }
                </Box>
            </CustomTabPanel>
            <CustomTabPanel value={tabIndex} index={1}>
                <Button onClick={importAlgoliaIngredients}>IMPORT INGREDIENTS</Button>
                <Button onClick={importAlgoliaRecipes}>IMPORT RECIPES</Button>
            </CustomTabPanel>

        </Container>    
    )
}

export default Settings;