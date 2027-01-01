import { ChangeEvent, useState } from 'react';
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
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { algoliaRepository, importRepository, recipeRequestRepository } from '../../repositories';
import { AlgoliaIndex } from '../../domain/model/algolia';
import { useGetRequests } from '../../domain/use-case/requests/use-get-requests';
import { useSaveRecipeRequest } from '../../domain/use-case/requests/use-save-recipe-request';
import { useRemoveRecipeRequest } from '../../domain/use-case/requests/use-remove-request';
import { useAlgoliaImport } from '../../domain/use-case/settings/use-algolia-import';
import { useAlgoliaImportSearchLogs } from '../../domain/use-case/settings/use-algolia-import-search-logs';
import { useImportRecipes } from '../../domain/use-case/settings/use-import-recipes';
import CustomTabPanel from '../components/tab-panel';
import { useRunAction } from '../hooks/use-run-action';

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
    const runAction = useRunAction();
    const [tabIndex, setTabIndex] = useState(0);
    const [file, setFile] = useState<File | null>(null);

    const { data: requests = [] } = useGetRequests(recipeRequestRepository);
    const { mutateAsync: removeRequestAsync } = useRemoveRecipeRequest(recipeRequestRepository);
    const { mutateAsync: acceptRequestAsync } = useSaveRecipeRequest(recipeRequestRepository);
    const { mutateAsync: importIndexAsync } = useAlgoliaImport(algoliaRepository);
    const { mutateAsync: importSearchLogsAsync } = useAlgoliaImportSearchLogs(algoliaRepository);
    const { mutateAsync: importRecipesAsync } = useImportRecipes(importRepository);

    const removeRequest = (recipeId: string) => runAction(
        () => removeRequestAsync(recipeId),
        { success: "Request Removed", failure: "Unable to remove request" }
    );

    const acceptRequest = (recipeId: string) => runAction(
        () => acceptRequestAsync(recipeId),
        { success: "Request Accepted", failure: "Unable to accept request" }
    );

    const importIndex = (index: AlgoliaIndex) => runAction(
        () => importIndexAsync(index),
        { success: ({ message }) => message, failure: `Unable to import ${index}` }
    );

    const importSearchLogs = () => runAction(
        () => importSearchLogsAsync(),
        { success: (logs) => `Imported ${logs.length} search results`, failure: "Unable to import search results" }
    );

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (!selectedFile) return;

        setFile(selectedFile);
        return runAction(
            () => importRecipesAsync(selectedFile),
            { success: ({ total_items }) => `Imported ${total_items} recipes`, failure: "Unable to import recipes" }
        );
    };

    return (
        <Container>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabIndex} onChange={(_, index: number) => setTabIndex(index)} aria-label="Settings sections">
                    <Tab label="Removal Requests"/>
                    <Tab label="Algolia"/>
                    <Tab label="Import"/>
                </Tabs>
            </Box>
            <CustomTabPanel value={tabIndex} index={0}>
                <Box style={{margin: '15px 0px'}}>
                    {requests.map((request) => (
                        <Card key={request.recipe_id}>
                            <CardContent>
                                <div><h2>{request.name}</h2></div>
                                By {request.attribution}
                            </CardContent>
                            <CardActions>
                                <Button onClick={() => acceptRequest(request.recipe_id)} size="small">Accept Removal</Button>
                                <Button onClick={() => removeRequest(request.recipe_id)} size="small">Remove</Button>
                            </CardActions>
                        </Card>
                    ))}
                </Box>
            </CustomTabPanel>
            <CustomTabPanel value={tabIndex} index={1}>
                <Button onClick={() => importIndex('ingredients')}>IMPORT INGREDIENTS</Button>
                <Button onClick={() => importIndex('recipes')}>IMPORT RECIPES</Button>
                <Button onClick={() => importIndex('categories')}>IMPORT CATEGORIES</Button>
                <Button onClick={importSearchLogs}>IMPORT Search Results</Button>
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
