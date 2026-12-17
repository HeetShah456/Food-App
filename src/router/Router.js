import {createBrowserRouter} from "react-router-dom"
import Main from "../layout/Main"; 
import Home from "../pages/home/Home.js"
import Menu from "../pages/home/shop/Menu.js";
import Signup from "../Components/Signup.jsx";
import Modal from "../Components/Modal.jsx";
const router=createBrowserRouter([
    {
        path:"/",
        element: <Main/>,
        children:[
            {
                path:"/",
                element:<Home/>
            },
            {
                path:"/menu",
                element:<Menu/>
            },
            {
                path:"/signup",
                element:<Signup/>
            }
        ]
    },
]);

export default router ;