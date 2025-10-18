import { Routes, Route } from "react-router-dom";

// components
import Header from "../Components/Header";
import Footer from "../Components/Footer";

// pages
import Dashboard from "./dashboard";
import { ToastContainer } from "react-toastify";

export default function AdminRouter(){

    return(
                <main style={{paddingTop: "7px"}}>
                <Header role="admin"/>
                <ToastContainer />
                <div style={{minHeight: "100vh"}}>            
                <Routes>
                    <Route path="/" element={<Dashboard />}/>
                </Routes>
                </div>
                <Footer />
                </main>
    )
}
