import { BrowserRouter, Routes, Route } from "react-router-dom";

//importing pages
import App from "./App";
import Login from "./Pages/login";
import UserRouter from "./Users Section/userRouter";
import AdminRouter from "./Admin Section/adminRouter";
import DevSupport from "./Pages/devSupport";
import FounderRouter from "./Founder Section/founderRouter";
import PageNotFound from "./Pages/404PageNotFound";
import ServerOverLoad from "./Pages/503ServerOverload";
import ForgotPassword from "./Pages/forgotPwd";

export default function MainRouter(){

    return (
        <BrowserRouter>
            <Routes>
                <Route index path="/" element={ <App/> }/>
                <Route path="/support" element={<DevSupport /> }/>                
                <Route path="/login" element={<Login setTargetEmail={"mhassaan786@gmail.com"}/>}/>
                <Route path="/forgotpwd" element={<ForgotPassword />}/>
                <Route path="/users/*" element={ <UserRouter /> }/>
                <Route path="/admin/*" element={ <AdminRouter /> }/>
                <Route path="/founder/*" element={<FounderRouter />}/>
                <Route path="*" element={<PageNotFound />}/>
                <Route path="/serveroverload" element={<ServerOverLoad />}/>
            </Routes>
        </BrowserRouter>
    )
}