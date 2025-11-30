import {createBrowserRouter} from "react-router";
import {Login, Netflix, Signup} from "./pages";

const router = createBrowserRouter([
    {path: '/login', element: <Login/>},
    {path: '/signup', element: <Signup/>},
    {path: '/', element: <Netflix/>}
]);

export {router}