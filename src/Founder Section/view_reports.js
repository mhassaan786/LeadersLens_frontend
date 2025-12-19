
import { useNavigate } from "react-router-dom"
import { BiArrowBack} from "react-icons/bi";
import { useEffect, useRef, useState } from "react";

export default function ViewReports() {

// data for view
const [repcalc, setrepcalc] = useState([])
const [guide, setguide] = useState([])
const [master, setmaster] = useState([])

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

useEffect(()=>{

    // data for report / calc
    /* [ report_id, calc_id, User_name, company_name ] */ 
    const report_calc = [
        ["0Xfacac", "1Xfacac", "Danish khan", "X-Company"],
        ["0Xadfgp", "1Xadfgp", "Asim bazar", "Y-Company"],
        ["0Xpalod", "1Xpalod", "Usman ali", "Z-Company"],
    ]
    setrepcalc(report_calc)

    // data for guide
    /* [ guide_id, User_name, company_name ] */ 
    const ai_guide = [
        ["0Yfacac", "Danish khan", "X-Company"],
        ["0Yadfgp", "Asim bazar", "Y-Company"],
        ["0Ypalod", "Usman ali", "Z-Company"],
    ]
    setguide(ai_guide)

        // data for guide
    /* [ report_id, calc_id, User_name, company_name ] */ 
    const masterData = [
        ["0Zfacac", "Danish khan", "X-Company"],
        ["0Zadfgp", "Asim bazar", "Y-Company"],
        ["0Zpalod", "Usman ali", "Z-Company"],
    ]
    setmaster(masterData)

}, [])

const Download = (index) => {
    // handled by backend
    alert(index)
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
                    {
                        (repcalc.length > 0) ? (
                            repcalc.map((item, index)=>(
                                <>
                                <div>
                                    <p>{(2 * index) + 1}. Survey Report for {item[2]} from {item[3]}</p>
                                    <button onClick={()=>Download(item[0])}>Download</button>
                                </div>
                                <div>
                                    <p>{(2 * index) + 2}. Survey Calculation for {item[2]} from {item[3]}</p>
                                    <button onClick={()=>Download(item[1])}>Download</button>
                                </div>
                                </>
                            ))
                        ) : (
                            <div className="docs-status">
                                Data will appear here once it becomes available
                            </div>
                        )
                    }
                    </div>
                }
                
                {/* Guide */}
                {
                    (activeNav === "guide") &&
                    <div className="guide-rep">

                    {
                        (guide.length > 0) ? (
                            guide.map((item, index)=> (
                                <div>
                                    <p>{index + 1}. AI Guide for {item[1]} from {item[2]}.</p>
                                    <button onClick={()=>Download(item[0])}>Download</button>
                                </div>
                            ))
                        ) : (
                            <div className="docs-status">
                                Guides will appear here once it becomes available
                            </div>
                        )                        
                    }
                    </div>
                }

                {/* Master's Data */}
                {
                    (activeNav === "mdata") && 
                    <div className="mdata">

                        {
                            (master.length > 0) ? (
                                master.map((item, index)=> (
                                    <div>
                                        <p>{index + 1}. Master's Data for {item[1]} from {item[2]}.</p>
                                        <button onClick={()=>Download(item[0])}>Download</button>
                                    </div>
                                ))
                            ) : (
                            <div className="docs-status">
                                Master's data will appear here once it becomes available
                            </div>
                            )
                        }
                    </div>
                }
                </div>
            </div>

            <div className="makeBtn">
            <button className="back-dash" onClick={()=>navs("/founder", {replace: true})}>
                <BiArrowBack style={{margin:"15px"}}/>
                <p>Back to Dashboard</p>                
            </button>
            </div>
        </div>
    )
}