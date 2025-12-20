import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

// importing pages
import Dashboard from "./dashboard";
import CompanySetup from "./company_adminSetup";
import ViewReports from "./view_reports";
import SelectionCompany from "./selectComp";
import QuestionsRoom from "./questions_room";
import PageNotFound from "../Pages/404PageNotFound";


export default function FounderRouter(){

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
