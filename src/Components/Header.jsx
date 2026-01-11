
import { useLocation, useNavigate } from "react-router-dom"
import { useState, useRef, useEffect, useContext } from "react"
import "../CombinedCSS/components.css"
import { FaUser } from "react-icons/fa"
import { toast } from "react-toastify";
import { ERRORS, LOGIN_PARAM_NAME } from "../ext_components/env";
import { restApi } from "../ext_components/fetch";
import { getLoginState } from "../ext_components/login_state";
import { GlobalContext } from "../ext_components/global_context";

// enum
const API_NAMING = {
    FOUNDER: 'founders',
    ADMIN: 'admins',
    USER: 'users'
}

export default function Header({role}) {

    const [toggled, settoggleOpened] = useState(false);
    const NavigatePop = useRef(null)
    const loadingFn = useRef(() => { });
    const loadingBar = useRef(null);    // HTMLDivElement | null
    const globalContext = useContext(GlobalContext);

    const Locs = useLocation()
    const Navigate = useNavigate();
    const navs = NavigatePop.current;

    const offBox = () => {
        navs.style.opacity = "0%";
        toggleOptions();
    }

    useEffect(() => {
        loadingFn.current = (
            state   // 'START_LOAD' | 'END_LOAD'
        ) => {
            if (state === 'START_LOAD') {
                loadingBar.current.classList.remove('endLoad');
                loadingBar.current.classList.add('startLoad');
            }
            else if (state === 'END_LOAD') {
                loadingBar.current.classList.add('endLoad');
                loadingBar.current.classList.remove('startLoad');
                setTimeout(() => {
                    loadingBar.current.classList.remove('endLoad');
                }, 1000);
            }
        }
        globalContext.restApi.updateNav(Navigate);
        globalContext.restApi.updateLoader(loadingFn.current);
    }, [loadingBar.current]);
    
    //toggle navs
    useEffect(()=>{
        if (navs) {
        navs.style.opacity = toggled ? "100%" : "0%";
        window.addEventListener("scroll", offBox, {passive: true})
        }
    }, [toggled])

    const toggleOptions = () => {
        settoggleOpened(pre => !pre)
    }

    // redirectOverview
    const redirectOverview = () => {
        if(!(Locs.pathname==="/users/overview")){
            Navigate("/users/overview")
            toggleOptions()
        }
    
    }
    // support
    const Support = (pos) => {
        if(!(Locs.pathname==="/users/support"))
        {
            Navigate("/support", {state: {position: pos}})  //make info then enable it
            toggleOptions();
        }
    }

    const getLogout = async (fromAll = false) => {
        const currentSession = getLoginState();
        
        if (currentSession === 'NONE' && fromAll) {
            toast.warn('Cannot logout from all devices from this device at the moment');
            return;
        }
        if (fromAll) {
            const reConfirm = window.confirm('You will be loggout out from all device, are you sure ?');
            if (!reConfirm) return;
        }
        
        const response = await restApi(
            fromAll ? (
                `/auth/${API_NAMING[currentSession]}/logout-from-all`
            ) : (
                '/auth/get-logout'
            ), {
            responseType: 'TEXT'
        }, toast, Navigate);
        if (!response) return;

        if (response !== 'success') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }

        Navigate(`/login?${LOGIN_PARAM_NAME.CLEAR_PREV_SESSION}=true&${LOGIN_PARAM_NAME.NOTIFY}=true`);
    }

    return(
        <header>
            <div className="navHeader">
                {/* Loading bar by Bilal */}
                <div
                    ref={loadingBar}
                    className={'appLoadingBar'}
                ></div>
                {/* logo */}
                <div className="logo">
                    LeaderLens 360° 
                </div>
                {/* user icon */}
                <div className="navigation">
                    <FaUser onClick={toggleOptions} id="user_iconify"/>
                </div>
            </div>
            {/* navs */}
                            
            <nav className="navs navControls" ref={NavigatePop}>
            {
            toggled && (   
            <>
            {// user                
                (role==="user") && (
                <li><button onClick={redirectOverview}  style={{textDecoration:"none", color:"var(--primaryColor)", cursor:"pointer"}}>Overview</button></li>
                )
            }
            {
                (role==="admin") && (
                <li><button onClick={()=>Support("admin")} to="./devSupport" style={{textDecoration:"none", color:"var(--primaryColor)"}}>Lens Support</button></li>
                )
            }
            {
                (role==="founder") && (
                <li><button onClick={()=>Support("founder")} to="./devSupport" style={{textDecoration:"none", color:"var(--primaryColor)"}}>Devs Support</button></li>
                )
            }
            
            <li><button onClick={() => getLogout(false)}>Logout</button></li>
            <li><button onClick={() => getLogout(true)}>Logout from all devices</button></li>
            </>
            )
            }              
            </nav>
        </header>
    )
    
}
