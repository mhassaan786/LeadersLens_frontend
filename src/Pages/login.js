import "../CombinedCSS/login.css"

import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import { restApi } from '../ext_components/fetch';
import {isEmail} from 'validator';

export default function Login({setTargetEmail}) {
    const nav = useNavigate();
    const [username, setname] = useState('');
    const [password, setpass] = useState('');

    const handleForgetPassword = ()=>{
        if(!isEmail(username)){
            toast.warn('Enter valid email address to reset its password!');
            return;
        }
        setTargetEmail(username);
        nav('/forgotPwd');
    }

    const handleLogin = async (email, pass) => {

        const response = await restApi('/apis/login', {
            body: {
                email,
                pass
            },
            responseType: 'TEXT',
        }, toast);
        
        const LOGIN_MSGS = {
            SUCCESS: 'Successfully Logged In',
            WRONG_INFO: 'Wrong information entered!',
            SERVER_ERROR: 'Server error occured contact developers!'
        }
        
        // Checking for server issues
        if (!response) return;

        switch (response) {
            case 'founder_logged_in':
                toast.success(LOGIN_MSGS.SUCCESS)
                setTimeout(() => {
                    nav("/founder", { replace: true })
                }, 2000);
                break;

            case 'user_logged_in':
                toast.success(LOGIN_MSGS.SUCCESS)
                setTimeout(() => {
                    nav("/user/self", { replace: true })
                }, 2000)
                break;

            case 'admin_logged_in':
                toast.success(LOGIN_MSGS.SUCCESS)
                setTimeout(() => {
                    nav("/admin", { replace: true })
                }, 2000)
                break;

            case 'wrong_information':
                toast.warn(LOGIN_MSGS.WRONG_INFO);
                break;
            default:
                toast.error(LOGIN_MSGS.SERVER_ERROR);
                break;
        }

    }

    return (
        <div className="login">
            <header>LeaderLens 360°</header>
            <ToastContainer />
            <main>
                <p>WELCOME BACK</p>
                <form id="formlogin" onSubmit={(e) => {
                    e.preventDefault();
                    handleLogin(username, password);
                }}>
                    <div>
                        <label htmlFor="email">Enter Email</label>
                        <input required id="email" type="email" value={username} onInput={(e) => { setname(e.target.value) }} />
                    </div>
                    <div>
                        <label htmlFor="password">Enter Password</label>
                        <input required id="password" type="password" value={password} onInput={(e) => { setpass(e.target.value) }} />
                        <a style={{cursor:"pointer"}} onClick={handleForgetPassword}>forgot password?</a>
                    </div>
                </form>
                    <input onClick={()=>document.querySelector("#formlogin").requestSubmit()} className="submit" type="submit" value='SIGN IN' />
            </main>
            <footer className="ftr">© 2025 AH Consulting LLC. All rights reserved</footer>
        </div>
    )
}