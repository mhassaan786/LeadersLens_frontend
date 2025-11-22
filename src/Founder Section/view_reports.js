
import { useNavigate } from "react-router-dom"
import { BiArrowBack} from "react-icons/bi";
import { useRef, useState } from "react";

export default function ViewReports() {

const [activeNav, setNav] = useState("repCalc")

const navs = useNavigate();
const ref1 = useRef(null)
const ref2 = useRef(null)
const ref3 = useRef(null)

// making panels
const panelLike = (category) => {
    const repcalc = ref1.current;
    const guide = ref2.current;
    const masterdata = ref3.current;
    switch (category) {
        case 1:
            repcalc.classList.add("slider")
            guide.classList.remove("slider")
            masterdata.classList.remove("slider")
            setNav("repCalc")
            break;
        case 2:
            repcalc.classList.remove("slider")
            guide.classList.add("slider")
            masterdata.classList.remove("slider")
            setNav("guide")
            break;
        case 3: 
            repcalc.classList.remove("slider")
            guide.classList.remove("slider")
            masterdata.classList.add("slider")
            setNav("mdata")        
            break;
        default:
            repcalc.classList.remove("slider")
            guide.classList.remove("slider")
            masterdata.classList.remove("slider")
            setNav("")
            break;
    }
}

    return(
        <div className="reports_build">
            <h2>View Reports</h2>
            <p>
                Here, you can view any type of reports, survey, guide, master's data 
                based on provided information.
            </p>

            {/* panels */}
            <div className="panels">
                <div className="main-handler">
                    <h4 ref={ref1} onClick={()=>panelLike(1)} className="slider">Reports And Calc</h4>
                    <h4 ref={ref2} onClick={()=>panelLike(2)}>Guide</h4>
                    <h4 ref={ref3} onClick={()=>panelLike(3)}>Master's Data</h4>
                </div>
                <div className="rend-handler">
                {/* report & calc */}
                {
                    (activeNav === "repCalc") &&
                    <div className="rep-calc">
                    <div>
                        <p>1. Survey Report for Mr.Danish from X-Company</p>
                        <button>Download</button>
                    </div>
                    <div>
                        <p>2. Survey Calculation for Mr.Danish from X-Company</p>
                        <button>Download</button>
                    </div>
                    <div>
                        <p>3. Survey Report for Mr.Danish from X-Company</p>
                        <button>Download</button>
                    </div>
                    <div>
                        <p>4. Survey Calculation for Mr.Danish from X-Company</p>
                        <button>Download</button>
                    </div>
                    </div>
                }
                
                {/* Guide */}
                {
                    (activeNav === "guide") &&
                    <div className="guide-rep">
                    <div>
                        <p>1. AI Guide for Mr.Danish from X-Company</p>
                        <button>Download</button>
                    </div>
                    <div>
                        <p>2. AI Guide for Miss.Maria from X-Company</p>
                        <button>Download</button>
                    </div>
                    </div>
                }


                {/* Master's Data */}
                {
                    (activeNav === "mdata") && 
                    <div className="mdata">
                    <div>
                        <p>1. Master's Data for Mr.Danish from X-Company</p>
                        <button>Download</button>
                    </div>
                    <div>
                        <p>2. Master's Data for Mr.Maria from X-Company</p>
                        <button>Download</button>
                    </div>
                    </div>
                }
                </div>
            </div>

            <button className="back-dash" onClick={()=>navs("/founder", {replace: true})}>
                <BiArrowBack style={{margin:"15px"}}/>
                <p>Back to Dashboard</p>                
            </button>
        </div>
    )
}