import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from "react-router-dom";

// components
import Header from "../Components/Header";
import Footer from "../Components/Footer";

// pages
import ViewUser from "./viewUser"
import Dashboard from "./dashboard";
import { ToastContainer } from "react-toastify";
import PageNotFound from "../Pages/404PageNotFound";
import { SetUpLast, SetUpOne, SetUpTwo } from "./setupRounds";
import { getLoginState } from '../ext_components/login_state';
// import AddUsers from "./addUsers";

export default function AdminRouter(){

    const nav = useNavigate();
    const [autoAuth, setAutoAuth] = useState(false);

    useEffect(() => {
        // Auto Authentication
        const loginState = getLoginState();
        
        if (loginState === 'ADMIN')
            setAutoAuth(true);
        else
            nav('/login', { replace: true });
    }, []);
    
    return(
        <main style={{paddingTop: "7px"}}>
        <Header role="admin"/>
        <ToastContainer />
        <div style={{minHeight: "100vh"}}>            
            { autoAuth ? (

                <Routes>
                    <Route path="/" element={<Dashboard />}/>
                    <Route path="/view-users" element={<ViewUser />}/>
                    <Route path="/add-rounds-one" element={<SetUpOne />}/>
                    <Route path="/add-rounds-two" element={<SetUpTwo />}/>
                    <Route path="/add-rounds-finalize" element={<SetUpLast />}/>
                    <Route path="/*" element={<PageNotFound />}/>
                </Routes>

            ) : (<></>)}
        </div>
        <Footer />
        </main>
    )
}
