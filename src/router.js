import {createBrowserRouter} from "react-router";
import {Login, Netflix, Player, Signup, Movies, TVShows} from "./pages";
import {UserLiked} from "./pages/UserLiked";


const router = createBrowserRouter([
    {path: '/login', element: <Login/>},
    {path: '/signup', element: <Signup/>},
    {path: '/', element: <Netflix/>},
    {path: 'player', element: <Player/>},
    {path: '/movies', element:<Movies/>},
    {path: '/tv', element:<TVShows/>},
    {path: '/mylist', element:<UserLiked/>}
]);

export {router}