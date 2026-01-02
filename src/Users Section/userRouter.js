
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

export default function UserRouter() {

    const nav = useNavigate();
    const [autoAuth, setAutoAuth] = useState(false);

    useEffect(() => {
        // Auto Authentication
        const loginState = getLoginState();
        
        if (loginState === 'USER')
            setAutoAuth(true);
        else
            nav('/login', { replace: true });
    }, []);

    return (
        <main style={{backgroundColor:"var(--backgroundColor)", paddingTop: "7px"}}>
        <Header role="user"/>
        <div style={{minHeight: "100vh"}}>            
        {autoAuth ? (
            <Routes>
                <Route path="/" element={ <Dashboard/> }/>
                <Route path="/overview" element={ <Overview /> }/>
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