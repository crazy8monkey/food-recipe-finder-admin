import React, { useCallback, useContext, useMemo } from 'react';
import {
    Container,
    Card,
    CardContent,
    CardActions,
    Button
} from '@mui/material'
import RecipeRequestAdapter from '../../domain/adapter/request-adapter';
import RecipeRequestClient from '../../api/requests-client';
import { useGetRequests } from '../../domain/use-case/use-get-requests';
import { RecipeRequest } from '../../domain/model/recipe-request';
import { useRemoveRecipeRequest } from '../../domain/use-case/use-remove-request';
import { SnackBarContext } from '../../context/snackbar';
import { useSaveRecipeRequest } from '../../domain/use-case/use-save-recipe-request';

const Settings = () => {

    const recipeRequestAdapter = useMemo(() => {
        return new RecipeRequestAdapter(new RecipeRequestClient());
    }, [])

    const { setMessage } = useContext(SnackBarContext);
    const recipeRequestsList = useGetRequests(recipeRequestAdapter);
    const { mutateAsync: removeRecipeRequestAsync } = useRemoveRecipeRequest(recipeRequestAdapter);
    const { mutateAsync: acceptRecipeRequestAsync } = useSaveRecipeRequest(recipeRequestAdapter)

    const removeRequest = useCallback(async(request_id: number) => {
        await removeRecipeRequestAsync(request_id);
        setMessage("Request Removed");
    }, [removeRecipeRequestAsync, setMessage])

    const acceptRequest = useCallback(async(request_id: number) => {
        await acceptRecipeRequestAsync(request_id);
        setMessage("Request Accepted");
    }, [acceptRecipeRequestAsync, setMessage])


    return (
        <Container>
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
        </Container>    
    )
}

export default Settings;