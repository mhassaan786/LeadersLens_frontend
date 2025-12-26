import { useEffect } from 'react';
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import { ToastContainer } from "react-toastify";
import { Routes, Route, useNavigate } from "react-router-dom";

// importing pages
import Dashboard from "./dashboard";
import ViewReports from "./view_reports";
import SelectionCompany from "./selectComp";
import QuestionsRoom from "./questions_room";
import CompanySetup from "./company_adminSetup";
import PageNotFound from "../Pages/404PageNotFound";
import { getLoginState } from '../ext_components/login_state';


export default function FounderRouter(){

    const nav = useNavigate();

    useEffect(() => {
        // Auto Authentication
        const loginState = getLoginState();
        if (loginState !== 'FOUNDER')
            nav('/login', { replace: true });
    }, []);

    return(
        <main style={{paddingTop: "7px"}}>
            <Header role="founder"/>
            <ToastContainer />
            <div style={{minHeight:"100vh"}}>
            <Routes>
                <Route path="/" element={<Dashboard />}/>
                <Route path="/companysetup" element={<CompanySetup />}/>
                <Route path="/viewreports" element={<ViewReports />}/>
                <Route path="/choosecompany" element={<SelectionCompany /> }/>
                <Route path="/questionsroom" element={<QuestionsRoom />}/>
                <Route path="/*" element={<PageNotFound />}/>
            </Routes>
            </div>
            <Footer />
        </main>
    )
}
