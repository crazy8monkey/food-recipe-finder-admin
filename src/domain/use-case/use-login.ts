import { useNavigate } from "react-router-dom";
import { Login, TokenResponse } from "../model/login";
import { ILoginRepository } from "../repository/login-repository";
import { saveTokens } from "../../api/auth-tokens";
import { useMutation, UseMutationResult } from '@tanstack/react-query';

export const useLogin = (
    repository: ILoginRepository
): UseMutationResult<TokenResponse, Error, Login, unknown> => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn:(data:Login): Promise<TokenResponse> => repository.login(data, 'admin'),
        onSuccess: (data: TokenResponse) => {
            saveTokens(data);
            navigate(`/recipes`)
        }
    });
}

