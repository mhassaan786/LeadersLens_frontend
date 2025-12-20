import "../CombinedCSS/support.css";
import {useNavigate, useLocation} from "react-router-dom" 
import {useState} from 'react';
// import {fetchValidResponse} from '../validate-response.js';
import {toast, ToastContainer} from 'react-toastify';

export default function DevSupport() {
    const [message, setMessage] = useState('');
    const nav = useNavigate();
    const locs = useLocation();
    const position = locs.state?.position || "admin"
    const backOrder = () =>{
        nav(-1)
    }
    async function contactDevelopers(e){
        e.preventDefault();
        // const response = await fetchValidResponse('/auth/backend/apis/support/message', {
        //     post: {message}
        // });
        // if(!response)
        //     return;

        // Frontend actions
        setMessage('');
        toast.success('Thanks for contacting the developers support!');
    }
    
    return (
        <div className="super">
        <header>LeaderLens 360°</header>
        <ToastContainer />
        <main>
                {
                    position==="admin" ? <h3>LENS SUPPORT </h3> : <h3>CONTACT DEVELOPER </h3>
                }

            <div className="customized">
            
            <form onSubmit={contactDevelopers}>
                <textarea placeholder="Describe Your Problem" maxLength={6000} onInput={e=>{setMessage(e.target.value)}} value={message}></textarea>
                <input className="local" required type="submit" value="Proceed"/>
            </form>
            </div>
        <div className="local"><button className="local" onClick={backOrder}>BACK &rarr;</button></div>
        </main>
        </div>
    )
}