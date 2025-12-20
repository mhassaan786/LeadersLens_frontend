import { Routes, Route } from "react-router-dom";

// components
import Header from "../Components/Header";
import Footer from "../Components/Footer";

// pages
import Dashboard from "./dashboard";
import ViewUser from "./viewUser"
import { SetUpLast, SetUpOne, SetUpTwo } from "./setupRounds";
import { ToastContainer } from "react-toastify";
import PageNotFound from "../Pages/404PageNotFound";
// import AddUsers from "./addUsers";

export default function AdminRouter(){

    return(
                <main style={{paddingTop: "7px"}}>
                <Header role="admin"/>
                <ToastContainer />
                <div style={{minHeight: "100vh"}}>            
                <Routes>
                    <Route path="/" element={<Dashboard />}/>
                    <Route path="/view-users" element={<ViewUser />}/>
                    <Route path="/add-rounds-one" element={<SetUpOne />}/>
                    <Route path="/add-rounds-two" element={<SetUpTwo />}/>
                    <Route path="/add-rounds-finalize" element={<SetUpLast />}/>
                    <Route path="/*" element={<PageNotFound />}/>
                </Routes>
                </div>
                <Footer />
                </main>
    )
}
