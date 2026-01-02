
import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from "react-router-dom";
import Dashboard from "./dashboard";
import Overview from "./overview";
import Header from "../Components/Header";
import DevSupport from "../Pages/devSupport";
import Footer from "../Components/Footer";
import Quiz from "./quiz";
import OpenEnded from "./openEnded"
import PageNotFound from "../Pages/404PageNotFound";
import { getLoginState } from '../ext_components/login_state';
import { restApi } from '../ext_components/fetch';
import { ERRORS } from '../ext_components/env';
import { toast } from 'react-toastify';

export default function UserRouter() {

    const nav = useNavigate();
    const [autoAuth, setAutoAuth] = useState(false);
    
    const [userData, setUsersData] = useState({
        name: null,
        status: false,
    })

    useEffect(() => {
        // Auto Authentication
        const loginState = getLoginState();
        
        if (loginState === 'USER')
            setAutoAuth(true);
        else
            nav('/login', { replace: true });
    }, []);

    useEffect(() => {
        if (!autoAuth) return;
        (async () => {
            const response = await restApi('/auth/users/get/name', {}, toast, nav);
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.name: string
            // ===ResponseType===

            setUsersData({
                name: response.name,
                status: 0
            });
        })();
        
    }, [autoAuth]);

    return (
        <main style={{backgroundColor:"var(--backgroundColor)", paddingTop: "7px"}}>
        <Header role="user"/>
        <div style={{minHeight: "100vh"}}>            
        {userData !== null ? (
            <Routes>
                <Route path="/" element={ <Dashboard userData={userData} /> }/>
                <Route path="/overview" element={ <Overview userData={userData} /> }/>
                <Route path="/support" element={ <DevSupport/> }/>
                <Route path="/feedbackquestions" element={<Quiz />}/>
                <Route path="/openendedquestions" element={<OpenEnded />}/>
                <Route path="/*" element={<PageNotFound />}/>
            </Routes>
        ) : (<></>)}
        </div>
        <Footer />
        </main>
    )
}