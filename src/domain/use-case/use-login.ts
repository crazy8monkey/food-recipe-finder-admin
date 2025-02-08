import { useNavigate } from "react-router-dom";
import { Login, TokenResponse } from "../model/login";
import { ILoginRepository } from "../repository/login-repository";
import { useMutation, UseMutationResult } from '@tanstack/react-query';

export const useLogin = (
    repository: ILoginRepository
): UseMutationResult<TokenResponse, Error, Login, unknown> => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn:(data:Login): Promise<TokenResponse> => repository.login(data, 'admin'),
        onSuccess: (data: TokenResponse) => {
            localStorage.setItem("admin_token", data.token);
            navigate(`/recipes`)
        }
    });
}

