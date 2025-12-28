
import { useLocation, useNavigate } from "react-router-dom"
import "../CombinedCSS/components.css"
import { FaUser } from "react-icons/fa"
import { useState, useRef, useEffect } from "react"

export default function Header({role}) {

    const [toggled, settoggleOpened] = useState(false);
    const NavigatePop = useRef(null)

    const Locs = useLocation()
    const Navigate = useNavigate();
    const navs = NavigatePop.current;

    const offBox = () => {
        navs.style.opacity = "0%";
        toggleOptions();
    }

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

    return(
        <header className="navHeader">
            {/* logo */}
            <div className="logo">
                LeaderLens 360° 
            </div>
            {/* user icon */}
            <div className="navigation">
                <FaUser onClick={toggleOptions} id="user_iconify"/>
            {/* navs */}
                        
            <nav className="navs" ref={NavigatePop}>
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
            
            <li><button>Logout</button></li>
            <li><button>Logout from all devices</button></li>
            </>
            )
        }              
            </nav>

            </div>
        </header>
    )
    
}
