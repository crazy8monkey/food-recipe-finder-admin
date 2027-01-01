import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from "../auth-tokens";

it("saves and clears both tokens", () => {
    saveTokens({ token: "access", refresh_token: "refresh" });
    expect(getAccessToken()).toBe("access");
    expect(getRefreshToken()).toBe("refresh");

    clearTokens();
    expect(getAccessToken()).toBeNull();
    expect(getRefreshToken()).toBeNull();
});

it("drops an old refresh token when the new session has none", () => {
    saveTokens({ token: "access", refresh_token: "refresh" });
    saveTokens({ token: "other" });

    expect(getAccessToken()).toBe("other");
    expect(getRefreshToken()).toBeNull();
});
