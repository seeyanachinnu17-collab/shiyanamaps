import { Router,Routes } from "react-router-dom";
import Home from "./login/home";
import Login from "./login/login";

function App()
{
    return(
        <Router>
            <Routes  path="/Home" element={<Home/>}   />
            <Routes Path="/" element={<Login/>}  />
        </Router>

    );
}
export default App