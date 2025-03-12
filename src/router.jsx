
import Home from "./pages/home";
import Dicas from "./pages/dicas";
import Habitos from "./pages/habitos";
import Ervas from "./pages/ervas"
import Login from "./pages/login";
import { BrowserRouter, Route, Routes } from "react-router-dom";

export default function Navegacao() {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/dicas" element={<Dicas/>} />
                <Route path="/habitos" element={<Habitos/>}/>
                <Route path="/ervas" element={<Ervas/>}/>
                <Route path="/login" element={<Login/>}/>
            </Routes>
        </BrowserRouter>
    )
}

