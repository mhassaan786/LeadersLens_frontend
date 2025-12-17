import { useNavigate, useLocation } from "react-router-dom"
import { useState, useRef, useEffect } from "react";
import { BiArrowBack } from "react-icons/bi";

export default function CompanySetup() {

    const navs = useNavigate()
    const loc = useLocation()

    const [companyData, setCompData] = useState([])
    const [mode, setMode] = useState(loc.state?.tab || "add")    //add - New Company, manage - Manage Company


const ref1 = useRef(null)
const ref2 = useRef(null)

// making page awesome
useEffect(()=>{

}, [])

// making panels
const panelLike = (category) => {
    const add_comp= ref1.current;
    const manage_comp = ref2.current;
    switch (category) {
        case 1:
            add_comp.classList.add("slider")
            manage_comp.classList.remove("slider")
            setMode("add")
            break;
        case 2:
            add_comp.classList.remove("slider")
            manage_comp.classList.add("slider")
            setMode("manage")
            break;
        default:
            add_comp.classList.remove("slider")
            manage_comp.classList.remove("slider")
            setMode("")
            break;
    }
}

    return(
        <section className="comp_setup">
            {/* panels */}
            <div className="panels" style={{marginBottom:"75px"}}>
                <div className="main-handler">
                    <h4 ref={ref1} onClick={()=>panelLike(1)} className={(mode==="add" && "slider")}>New Company Setup</h4>
                    <h4 ref={ref2} onClick={()=>panelLike(2)} className={(mode==="manage" && "slider")}>Company Management</h4>
                </div>
                <div className="rend-handler">
                {/* add company */}
                {
                    (mode === "add") &&
                    <div className="add-comp">
                        {/* form */}
                        <form>
                            <div>
                                <label htmlFor="org-name">Organization Name</label>
                                <input id="org-name" type="text" placeholder="Enter Organization's name"/>
                            </div>
                            <div>
                                <label htmlFor="location">Location</label>
                                <input id="location" type="text" placeholder="Enter Country / City / Sector..."/>
                            </div>
                            <div>
                                <label htmlFor="admin-name">Admin Name</label>
                                <input id="admin-name" type="text" placeholder="Enter Admin's name"/>
                            </div>
                            <div>
                                <label htmlFor="admin-email">Organization Name</label>
                                <input id="admin-email" type="email" placeholder="Enter Admin's email"/>
                            </div>
                        </form>
                        {/* btn for ok, reset */}
                        <div>
                            <button>Ok</button>
                            <button>Reset</button>
                        </div>
                    </div>
                }
                
                {/* manage company */}
                {
                    (mode === "manage") &&
                    <div className="manage-comp">
                    </div>
                }
                </div>
            </div>

        {/* back btn */}
        <div className="makeBtn">
            <button className="back-dash" onClick={()=>navs("/founder", {replace: true})}>
                <BiArrowBack style={{margin:"15px"}}/>
                <p>Back to Dashboard</p>
            </button>
        </div>
    </section>
    )
}