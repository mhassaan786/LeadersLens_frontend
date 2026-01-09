
import { useEffect, useState, useRef } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom";
import { restApi } from "../ext_components/fetch";
import { ERRORS } from "../ext_components/env";
// import {fetchValidResponse} from '../validate-response.js';

export default function ForgotPassword ({setTargetEmail}) {
    const navigator = useNavigate(); // Added by Bilal
    const loc = useLocation();      //Added by Hassaan

    const [resetCode, setResetCode] = useState(['', '', '', '']);
    const [resetCodeDoned, setFinal] = useState('')
    const [submit, setSubmit] = useState(false)
    const [isCorrect, setCorrect] = useState(false)
    const [doWeHaveTargetEmail, setDoWeHaveTargetEmail] = useState(false) // State added by Bilal
    const [allowReset, setAllowReset] = useState(false) // State added by Bilal
    const [authToken, setAuthToken] = useState(null) // State added by Bilal
    const [refId, setRefId] = useState(null) // State added by Bilal
    const [tries, setTries] = useState(1) // State added by Bilal OTP tries count
    const [submitPassword, setSubmitPassword] = useState(false) // State added by Bilal
    const [newPass, setPass] = useState('');
    const requestOtpFn = useRef(() => { });
    const verifyOtpFn = useRef(() => { });
    const passwordResetFn = useRef(() => { });
    const targetEmail = useRef(loc.state?.targetemail || '');
    const stateRefId = useRef(loc.state?.refId || '');

    useEffect(()=>{
        if (stateRefId.current.length) {
            setRefId(stateRefId.current);
            setAllowReset(true);
        }
        else if(!targetEmail.current.length){
            toast.error('Email is not selected! Redirecting to login page...');
            setTimeout(()=>{
                navigator('/login', { replace: true });
            }, 3000);
        }
        else{
            setDoWeHaveTargetEmail(true);
        }
    }, []);

    useEffect(() => {
        requestOtpFn.current = async () => {
            const response = await restApi('/apis/forget-password/request-otp', {
                body: { email: targetEmail.current }
            }, toast, navigator);
            if(!response) return;
            
            // Target email isn't needed now anymore
            // setTargetEmail('');

            switch(response.msg){
                case 'not-found':
                    toast.warn('Requested email Id is not in our records!');
                    setTimeout(()=>{
                        navigator('/login', { replace: true });
                    }, 3000);
                    break;
                case 'limit-reached':
                    toast.warn('Enough for today come back tomorrow for this email address!');
                    setTimeout(()=>{
                        navigator('/login', { replace: true });
                    }, 3000);
                    break;
                case 'sent':
                    toast.success('A 4 digit OTP is sent to your email, enter that here to continue!');
                    navigator('/forgotpwd', {
                        replace: true,
                        state: {
                            refId: response.refId
                        }
                    });
                    setRefId(response.refId);
                    setAllowReset(true);
                    break;
                default:
                    toast.error(ERRORS.CNT_DEV);
                    break;
            }
        }
    }, [targetEmail.current]);
    
    useEffect(() => {
        verifyOtpFn.current = async () => {
            // Checking if tries are even allowed or not
            if (resetCodeDoned.length !== 4) {
                toast.warn('Enter 4 digit OTP to continue');
                return;
            }
            if(tries > 3){
                toast.warn('Too many attempts!');
                setTimeout(()=>{
                    navigator('/login', { replace: true });
                }, 3000);
                return;
            }

            // refId cannot be null
            if(!refId){
                toast.warn('Something went wrong refresh the page if issue persists report the issue!');
                setTimeout(()=>{
                    navigator('/login', { replace: true });
                }, 3000);
                return;
            }

            const response = await restApi('/apis/forget-password/verify-otp', {
                body: {
                    refId,
                    otpValue: resetCodeDoned
                }
            }, toast, navigator);
            if(!response) return;

            switch(response.msg){
                case 'otp_expired':
                    toast.warn('OTP is expired ask for a new otp we are redirecting you back...');
                    setTimeout(()=>{
                            navigator('/login', { replace: true });
                    }, 3000);
                    break;

                case 'wrong_otp':
                    toast.warn('Wrong OTP entered!');
                    setTries(tries+1);
                    refreshInp(); // Clearing for newer values
                    setSubmit(false);
                    break;

                case 'verified':
                    toast.success('OTP verified now you can set a new password for this email address!');
                    setAuthToken(response.authToken);
                    setCorrect(true);
                    break;

                default:
                    toast.error(ERRORS.CNT_DEV);
                    refreshInp(); // Clearing for newer values
                    setSubmit(false);
                    break;
            }
        }
        
    }, [resetCodeDoned, tries, refId]);

    useEffect(() => {
        passwordResetFn.current = async () => {
            // refId cannot be null
            if(authToken === null || !authToken){
                toast.warn('Something went wrong refresh the page if issue persists report the issue!');
                setTimeout(()=>{
                        navigator('/login', { replace: true });
                }, 3000);
                return;
            }

            if (newPass.length < 6) {
                toast.warn('Password cannot be less than 6 digits');
                return;
            }

            const response = await restApi('/apis/forget-password/reset-password', {
                body: {
                    authToken,
                    newPassword: newPass
                }
            }, toast, navigator);
            if(!response) return;

            switch(response.msg){
                case 'session_expired':
                    toast.warn('Session expired. Verify again with a new OTP. Redirecting to login...');
                    setTimeout(()=>{
                            navigator('/login', { replace: true });
                    }, 3000);
                    break;

                case 'success':
                    toast.success('Password changed successfully. Redirecting to login page...');
                    setTimeout(()=>{
                        navigator('/login', { replace: true });
                    }, 3000);
                    break;
                default:
                    setSubmitPassword(false);
                    toast.error(ERRORS.CNT_DEV);
                    break;
            }
        }
    }, [authToken, newPass]);

    //handler for requesting otp from backend
    useEffect(()=>{
        if(!doWeHaveTargetEmail) return;
        requestOtpFn.current();
    }, [doWeHaveTargetEmail, requestOtpFn.current]);
    
    // For verifying otp from backend
    useEffect(()=>{
        if(!submit) return;
        verifyOtpFn.current();
    }, [submit, verifyOtpFn.current]);

    // For requesting new password on the basis of auth token from backend
    useEffect(()=>{
        if(!submitPassword) return;
        passwordResetFn.current();
    }, [submitPassword, passwordResetFn.current]);

    // method for calling refresh the OPTs;
    const refreshInp = () => {
        setResetCode(['', '', '', ''])
        setFinal('')
        // initial conditions
        setCorrect(false)
        setSubmit(false)
    }

    const handleReset = (e, ind) => {
    const regex = /^[0-9]$/;
    let codeChange = e.target.value

    // validate the number
    if((regex.test(codeChange))){
        setResetCode(prevCode => {
            let newCode = [...prevCode]
            newCode[ind] = codeChange
            return newCode;
        })
    }
    }

    // reset password 
    const resetPass = (e) => {
        e.preventDefault()
        if(!allowReset) return;
        if(resetCode.length === 4) {        
        setFinal(resetCode.join(''))
        setSubmit(true)
        // // added correct
        // setCorrect(true)
        }else {
            const error = document.getElementById("myError")
            error.textContent = "Please Complete All Input boxes"
        }
    }

    return(
            <>
            <div className="forgotPassword">
                <ToastContainer />
                <h1>reset password</h1>
                <p>Check your email for reset code. Dial given reset code below</p>
                <form onSubmit={resetPass}>
                    <label>Reset Code:</label>
                    <div id="fp">
                        {
                            resetCode.map((code, ind) =>(
                            <input required value={code} key={ind} onChange={(e)=> handleReset(e, ind)}/>
                            ))
                        }
                    </div>
                    <p id="myError"></p>
                    <button type="submit">Reset Code</button>
                </form>
            </div>
            {
                isCorrect ? (<NewPassWord pass={newPass} setpass={setPass} setSubmitPassword={setSubmitPassword}/>) : (<></>)
            }
            </>
        )
    }

//new password 
const NewPassWord = ({pass, setpass, setSubmitPassword}) => {

    //handler for password
    const handlePass = (e) => {
        e.preventDefault()
        if (pass.length >= 6 && pass.length <= 80) {
            setSubmitPassword(true);
        }else if(pass.length > 80){
            toast.warn('Password cannot be longer than 80 characters!');
        }else {
            toast.warn("It must be six characters long")
        }
    }

    return(
        <div className="dialogSt">
        <div className="content">
        <h3>Carefully Set New Password</h3>
        <p style={{color: "var(--secondaryColor)", margin: "7px auto"}}>It must contain atleast six characters</p>
        <form onSubmit={handlePass} className="diaForm">
            <input autoComplete="off" required type="password" value={pass} onChange={(e) => setpass(e.target.value)} placeholder="set your newly password" maxLength="80" />
            <button type="Submit">Set</button>
        </form>
        </div>
        </div>
    )
}