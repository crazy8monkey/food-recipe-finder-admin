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

const Settings = () => {

    const recipeRequestAdapter = useMemo(() => {
        return new RecipeRequestAdapter(new RecipeRequestClient());
    }, [])

    const { setMessage } = useContext(SnackBarContext);
    const recipeRequestsList = useGetRequests(recipeRequestAdapter);
    const { mutateAsync: removeRecipqRequestAsync } = useRemoveRecipeRequest(recipeRequestAdapter)

     const removeRequest = useCallback(async(request_id: number) => {
            await removeRecipqRequestAsync(request_id);
            setMessage("Request Removed");
        }, [removeRecipqRequestAsync, setMessage])


    return (
        <Container>
            {recipeRequestsList.data &&
                <>
                    {recipeRequestsList.data.map((request: RecipeRequest) => (
                        <Card key={request.id}>
                            <CardContent>
                                <CardActions>
                                    <Button onClick={() => removeRequest(request.id as number)} size="small">Remove</Button>
                                </CardActions>
                            </CardContent>
                        </Card>
                    ))}
                </>
                    
            }
        </Container>    
    )
}

export default Settings;