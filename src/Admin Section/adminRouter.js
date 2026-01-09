import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from "react-router-dom";

// components
import Header from "../Components/Header";
import Footer from "../Components/Footer";

// pages
import ViewUser from "./viewUser"
import Dashboard from "./dashboard";
import { toast, ToastContainer } from "react-toastify";
import PageNotFound from "../Pages/404PageNotFound";
import { SetUpLast, SetUpOne, SetUpTwo } from "./setupRounds";
import { getLoginState } from '../ext_components/login_state';
import { restApi } from '../ext_components/fetch';
import { ERRORS } from '../ext_components/env';
// import AddUsers from "./addUsers";

export default function AdminRouter(){

    const nav = useNavigate();
    const [autoAuth, setAutoAuth] = useState(false);
    const [adminInfo, setAdminInfo] = useState(null);   // { name: string; formality: boolean; logo: string | null } | null

    useEffect(() => {
        // Auto Authentication
        const loginState = getLoginState();
        
        if (loginState === 'ADMIN')
            setAutoAuth(true);
        else
            nav('/login', { replace: true });
    }, []);

    useEffect(() => {
        if (!autoAuth) return;

        const loadAdminInfo = async () => {
            const response = await restApi('/auth/admins/get-name', {}, toast, nav);
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.name: string
            // response.login: boolean
            // response.adminEdit: boolean
            // ===ResponseType===
            
            // setEssentials(prev => ({
            //     ...prev,
            //     Admin_name: response.name,
            //     completeFormality: response.adminEdit
            // }));
            return {
                name: response.name,
                formality: response.adminEdit,
            }
        }
        const loadCompanyLogo = async () => {
            let returnValue = { logo: null };

            const response = await restApi('/auth/admins/get/company-logo', {
                responseType: 'BLOB',
                downloadPopOnBlob: false,
                notFoundPossible: true
            }, toast, nav);
            if (!response) return returnValue;
            if (response === 'NOT_FOUND') return returnValue;
            
            returnValue.logo = URL.createObjectURL(response);
            return returnValue
        }
        
        (async () => {
            const adminInfo = await loadAdminInfo();
            const companyLogo = await loadCompanyLogo();

            setAdminInfo({
                ...adminInfo,
                ...companyLogo
            });
        })();

    }, [autoAuth]);
    
    return(
        <main style={{paddingTop: "7px"}}>
        <Header role="admin"/>
        <ToastContainer />
        <div style={{minHeight: "100vh"}}>            
            { adminInfo !== null ? (

                <Routes>
                    <Route path="/" element={<Dashboard {...adminInfo} />}/>
                    <Route path="/view-users" element={<ViewUser {...adminInfo} />}/>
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
