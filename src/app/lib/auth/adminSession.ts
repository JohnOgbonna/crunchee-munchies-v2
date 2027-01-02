import { jwtDecode } from "jwt-decode";

const STORAGE_KEY = "cognitoToken";

// Remembered logins survive closing the browser. The others end with the tab.
export const saveAdminSession = (token: string, remember: boolean) => {
    clearAdminSession();
    (remember ? localStorage : sessionStorage).setItem(STORAGE_KEY, token);
};

export const clearAdminSession = () => {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
};

// Decides which page to show: the admin, or the login. True until the login expires.
export const hasAdminSession = () => {
    const token = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
    if (!token) return false;
    try {
        const { exp } = jwtDecode(token);
        return !!exp && exp > Date.now() / 1000;
    } catch {
        return false;
    }
};
