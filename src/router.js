import {createBrowserRouter} from "react-router";
import {Login, Netflix, Player, Signup, Movies} from "./pages";


const router = createBrowserRouter([
    {path: '/login', element: <Login/>},
    {path: '/signup', element: <Signup/>},
    {path: '/', element: <Netflix/>},
    {path: 'player', element: <Player/>},
    {path: '/movies', element:<Movies/>}
]);

export {router}