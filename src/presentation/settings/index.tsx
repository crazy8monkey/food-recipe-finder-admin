import React, { useCallback, useContext, useMemo, useState } from 'react';
import {
    Container,
    Card,
    CardContent,
    CardActions,
    Button,
    Box,
    Tabs,
    Tab,
    styled,
    Typography
} from '@mui/material'
import RecipeRequestAdapter from '../../domain/adapter/request-adapter';
import RecipeRequestClient from '../../api/requests-client';
import { useGetRequests } from '../../domain/use-case/requests/use-get-requests';
import { SnackBarContext } from '../../context/snackbar';
import { useSaveRecipeRequest } from '../../domain/use-case/requests/use-save-recipe-request';
import CustomTabPanel from '../components/tab-panel';
import AlgoliaAdapter from '../../domain/adapter/algolia-adapter';
import AlgoliaClient from '../../api/algolia-client';
import { AlgoliaResponse } from '../../domain/model/algolia';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useAlgoliaImportIngredints } from '../../domain/use-case/settings/use-algolia-import-ingredient';
import { useAlgoliaImportRecipes } from '../../domain/use-case/settings/use-algolia-import-recipes';
import ImportAdapter from '../../domain/adapter/import-adapter';
import ImportClient from '../../api/import-client';
import { useImportRecipes } from '../../domain/use-case/settings/use-import-recipes';
import { useRemoveRecipeRequest } from '../../domain/use-case/requests/use-remove-request';
import { Recipe } from '../../domain/model/recipe';
import { useAlgoliaImportSearchLogs } from '../../domain/use-case/settings/use-algolia-import-search-results';
import { useAlgoliaImportCategories } from '../../domain/use-case/settings/use-algolia-import-categories';


const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

const Settings = () => {

    const [tabIndex, setTabIndex] = useState(0);
    const [file, setFile] = React.useState<File | null>(null);


    const handleTabChange = (event: unknown, newValue: number) => {
        setTabIndex(newValue);
    };

    const algoliaAdapter = useMemo(() => {
        return new AlgoliaAdapter(new AlgoliaClient());
    }, [])

    const recipeRequestAdapter = useMemo(() => {
        return new RecipeRequestAdapter(new RecipeRequestClient());
    }, [])

    const importAdapter = useMemo(() => {
        return new ImportAdapter(new ImportClient());
    }, [])

    const { setMessage } = useContext(SnackBarContext);
    const recipeRequestsList = useGetRequests(recipeRequestAdapter);
    const { mutateAsync: removeRecipeRequestAsync } = useRemoveRecipeRequest(recipeRequestAdapter);
    const { mutateAsync: acceptRecipeRequestAsync } = useSaveRecipeRequest(recipeRequestAdapter);
    const { mutateAsync: importIngredientsAsync } = useAlgoliaImportIngredints(algoliaAdapter);
    const { mutateAsync: importRecipesAsync } = useAlgoliaImportRecipes(algoliaAdapter);
    const { mutateAsync: importCategoriesAsync } = useAlgoliaImportCategories(algoliaAdapter);
    const { mutateAsync: importAlgoliaLogs } = useAlgoliaImportSearchLogs(algoliaAdapter);
    const { mutateAsync: importRecipeFile } = useImportRecipes(importAdapter);

    

    const removeRequest = useCallback(async(request_id: string) => {
        await removeRecipeRequestAsync(request_id);
        setMessage("Request Removed");
    }, [removeRecipeRequestAsync, setMessage])

    const acceptRequest = useCallback(async(request_id: string) => {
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
    }, [importRecipesAsync, setMessage]);

    const importAlgoliaCategories = useCallback(async() => {
        const categoriesUploadResult:AlgoliaResponse = await importCategoriesAsync();
        setMessage(categoriesUploadResult.message);
    }, [importCategoriesAsync, setMessage]);

    const importAlgoliaSearchLogs = useCallback(async() => {
        const ingredienUploadResult:any = await importAlgoliaLogs();
        console.log("ingredienUploadResult => ", ingredienUploadResult)
    }, [importAlgoliaLogs]);


    const handleFileChange = useCallback(async(event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0]; // Access only the first file
        if (selectedFile) {
            setFile(selectedFile);
            await importRecipeFile(selectedFile);
        }
    }, [importRecipeFile, setFile]);

    return (
        <Container>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                    <Tab label="Removal Requests"/>
                    <Tab label="Algolia"/>
                    <Tab label="Import"/>
                </Tabs>
            </Box>
            <CustomTabPanel value={tabIndex} index={0}>
                <Box style={{margin: '15px 0px'}}>
                    {recipeRequestsList.data &&
                        <>
                            {recipeRequestsList.data.map((request: Recipe) => (
                                <Card key={request.recipe_id}>
                                    <CardContent>
                                        <div><h2>{request.name}</h2></div>
                                        By {request.attribution}
                                    </CardContent>
                                    <CardActions>
                                        <Button onClick={() => acceptRequest(request.recipe_id as string)} size="small">Accept Removal</Button>
                                        <Button onClick={() => removeRequest(request.recipe_id as string)} size="small">Remove</Button>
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
                <Button onClick={importAlgoliaCategories}>IMPORT CATEGORIES</Button>
                <Button onClick={importAlgoliaSearchLogs}>IMPORT Search Results</Button>
            </CustomTabPanel>
            <CustomTabPanel value={tabIndex} index={2}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                    <Button
                        component="label"
                        variant="contained"
                        startIcon={<CloudUploadIcon />}
                    >
                        Select File
                        <VisuallyHiddenInput 
                            type="file" 
                            onChange={handleFileChange}
                            accept="application/json,.json"
                        />
                    </Button>
                    
                    {file && (
                        <Typography variant="body2" color="textSecondary">
                            Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)
                        </Typography>
                    )}
                    </Box>
            </CustomTabPanel>

        </Container>    
    )
}

export default Settings;