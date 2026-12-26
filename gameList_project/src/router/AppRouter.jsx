import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Favorite from "../pages/Favorite";
import Games from "../pages/Games";
import MainLayout from "../layout/MainLayout";
import { gamesDetailsLoader, gamesLoader } from "../service/gamesLoader";
import GamesDetails from "../pages/GamesDetails";



export const AppRouter = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        // hydrateFallbackElement: <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading...</p>, //imp
        children: [
            {
                path: '', //index:true
                element: <Home />,
                loader: gamesLoader, //imp
                hydrateFallbackElement: <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading...</p>, //imp

            },
            {
                path: 'favorite',
                element: <Favorite />
            },
            {
                path: 'games',
                element: <Games />
            },
            {
                path: 'gamesDetails/:id',
                element: <GamesDetails />,
                loader: gamesDetailsLoader,
                hydrateFallbackElement: <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading game details...</p>, //imp
            }
        ]
    }
])