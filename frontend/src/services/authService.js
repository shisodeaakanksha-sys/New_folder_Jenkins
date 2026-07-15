import { authApi } from "../api/authApi";

export const authService = {

    async login(credentials) {

        const response = await authApi.login(credentials);

        return response.data;

    },

    async register(data) {

        const response = await authApi.register(data);

        return response.data;

    }

};
