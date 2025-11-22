import { BrowserRouter, Routes, Route } from "react-router-dom";

//importing pages
import App from "./App";
import Login from "./Pages/login";
import UserRouter from "./Users Section/userRouter";
import AdminRouter from "./Admin Section/adminRouter";
import DevSupport from "./Pages/devSupport";
import FounderRouter from "./Founder Section/founderRouter";

export default function MainRouter(){

    return (
        <BrowserRouter>
            <Routes>
                <Route index path="/" element={ <App/> }/>
                <Route path="/support" element={<DevSupport /> }/>                
                <Route path="/login" element={<Login setTargetEmail={"mhassaan786@gmail.com"}/>}/>
                <Route path="/users/*" element={ <UserRouter /> }/>
                <Route path="/admin/*" element={ <AdminRouter /> }/>
                <Route path="/founder/*" element={<FounderRouter />}/>
            </Routes>
        </BrowserRouter>
    )
}