import "../CombinedCSS/login.css"

import { isEmail } from 'validator';
import { restApi } from '../ext_components/fetch';
import { useState, useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import { LOGIN_PARAM_NAME } from "../ext_components/env";
import { useNavigate, useLocation } from "react-router-dom";
import {
    getLoginState,
    clearLoginState,
    saveLoginStateAs
} from '../ext_components/login_state';

const DASHBOARD_URL = {
    FOUNDER: '/founder',
    ADMIN: '/admin',
    USER: '/users'
}

export default function Login() {
    const nav = useNavigate();
    const location = useLocation();
    const [username, setname] = useState('');
    const [password, setpass] = useState('');
    const handleForgetPassword = useRef(() => { });
    
    useEffect(() => {
        // Checking for session clear request
        const url = new URL(window.location.href);
        const clearLoginInfo = url.searchParams.get(LOGIN_PARAM_NAME.CLEAR_PREV_SESSION);
        const notifyLogout = url.searchParams.get(LOGIN_PARAM_NAME.NOTIFY);
        if (clearLoginInfo === 'true') {
            clearLoginState();
            url.searchParams.delete(LOGIN_PARAM_NAME.CLEAR_PREV_SESSION);
            nav(`${url.pathname}${url.search}`, { replace: true });
            return;
        }
        
        // Auto authentication
        const prevSession = getLoginState();
        switch (prevSession) {
            case 'FOUNDER':
                nav(DASHBOARD_URL.FOUNDER, { replace: true });
                break;
            case 'ADMIN':
                nav(DASHBOARD_URL.ADMIN, { replace: true });
                break;
            case 'USER':
                nav(DASHBOARD_URL.USER, { replace: true });
                break;
        }

        // Checking for logout notification
        if (notifyLogout === 'true') {
            toast.success('Logged out!');
            setTimeout(() => {
                url.searchParams.delete(LOGIN_PARAM_NAME.NOTIFY);
                nav(`${url.pathname}${url.search}`, { replace: true });
            }, 3000);
            return;
        }

    }, [location.pathname, location.search]);
    
    useEffect(() => {

        handleForgetPassword.current = async () => {
            if (!isEmail(username)) {
                toast.warn('Enter valid email address to reset its password!');
                return;
            }

            // setTargetEmail(username);
            nav('/forgotpwd', {state: {targetemail: username} });
            // console.log(username)
        }
    }, [username]);

    const handleLogin = async (email, pass) => {

        const response = await restApi('/apis/login', {
            body: {
                email: email.trim(),
                pass: pass.trim()
            },
            responseType: 'TEXT',
        }, toast, nav);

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
                saveLoginStateAs('FOUNDER');
                setTimeout(() => {
                    nav(DASHBOARD_URL.FOUNDER, { replace: true });
                }, 2000);
                break;

            case 'user_logged_in':
                toast.success(LOGIN_MSGS.SUCCESS)
                saveLoginStateAs('USER');
                setTimeout(() => {
                    nav(DASHBOARD_URL.USER, { replace: true });
                }, 2000)
                break;

            case 'admin_logged_in':
                saveLoginStateAs('ADMIN');
                toast.success(LOGIN_MSGS.SUCCESS)
                setTimeout(() => {
                    nav(DASHBOARD_URL.ADMIN, { replace: true });
                }, 2000)
                break;

            case 'wrong_information':
                clearLoginState();
                toast.warn(LOGIN_MSGS.WRONG_INFO);
                break;

            default:
                toast.error(LOGIN_MSGS.SERVER_ERROR);
                break;
        }

    }

    return (
        <div className="login">
            <header>Leader Lens 360</header>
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
                        <a style={{ cursor: "pointer" }} onClick={handleForgetPassword.current}>forgot password?</a>
                    </div>
                </form>
                <input onClick={() => document.querySelector("#formlogin").requestSubmit()} className="submit" type="submit" value='SIGN IN' />
            </main>
            <footer className="ftr">© 2025 AH Consulting LLC. All rights reserved</footer>
        </div>
    )
}