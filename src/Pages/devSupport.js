import "../CombinedCSS/support.css";
import {useNavigate, useLocation} from "react-router-dom" 
import { useState, useEffect } from 'react';
import {toast, ToastContainer} from 'react-toastify';
import { getLoginState } from "../ext_components/login_state";
import { ERRORS } from "../ext_components/env";
import { restApi } from "../ext_components/fetch";

export default function DevSupport() {
    const [message, setMessage] = useState('');
    const nav = useNavigate();
    const locs = useLocation();
    const position = locs.state?.position || "admin"

    useEffect(() => {
        const loginState = getLoginState();
        if (loginState === 'NONE') {
            nav(-1, { replace: true })
            return;
        };
    }, []);
    
    const backOrder = () =>{
        nav(-1)
    }
    async function contactDevelopers(msg){

        const response = await restApi('/auth/support/message', {
            body: { message: msg.trim() },
            responseType: 'TEXT'
        }, toast, nav);
        if (!response) return;

        if (response !== 'success') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }
        // Frontend actions
        setMessage('');
        toast.success('Thanks for contacting the developers support!');
        setTimeout(() => {
            nav(-1, { replace: true });
        }, 3000);
    }
    
    return (
        <div className="super">
        <header>Leader Lens 360</header>
        <ToastContainer />
        <main>
                {
                    position==="admin" ? <h3>LENS SUPPORT </h3> : <h3>CONTACT DEVELOPER </h3>
                }

            <div className="customized">
            
            <form onSubmit={(e) => {
                    e.preventDefault();
                    contactDevelopers(message);
                }}>
                <textarea required placeholder="Describe Your Problem" maxLength={6000} onInput={e=>{setMessage(e.target.value)}} value={message}></textarea>
                <input className="local" required type="submit" value="Proceed"/>
            </form>
            </div>
        <div className="local"><button className="local" onClick={backOrder}>BACK &rarr;</button></div>
        </main>
        </div>
    )
}