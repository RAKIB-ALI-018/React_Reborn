import { api } from "../config/api";

export const gamesLoader = async () => {
    const res = await api.get('/games', {
        params: {
            key: import.meta.env.VITE_API_KEY
        }
    })
    return res;
}

export const gamesDetailsLoader = async ({ params }) => {
    const res = await api.get(`/games/${params.id}`, {
        params: {
            key: import.meta.env.VITE_API_KEY
        }
    })
    return res;
}