export interface Login { 
    email: string;
    password: string;
}

export interface TokenResponse {
    token: string;
    refresh_token?: string;
    expires_in?: number;
}