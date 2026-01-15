
import { toast } from "react-toastify";
import { BiArrowBack} from "react-icons/bi";
import { useNavigate } from "react-router-dom"
import { useContext, useEffect, useRef, useState } from "react";
import { ERRORS } from "../ext_components/env";
import { GlobalContext } from "../ext_components/global_context";

// enums
const MASTER_DATA = {
    ID: 0,
    USER_NAME: 1,
    COMPANY_NAME: 2
}
const USER_REPORT = {
    ID: 0,
    USER_NAME: 1,
    COMPANY_NAME: 2,
    TYPE: 3
}
const USER_REPORT_MSG = {
    REPORT: 'Report',
    CALCULATION: 'Calculation',
    GUIDE: 'AI Guide'
}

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
    const { restApi } = useContext(GlobalContext);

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

        const calcReports = async () => {
            const response = await restApi.fetch('/auth/founders/get/reports-list', {
                body: {
                    docsType: 'REPORT_AND_CALC'
                }
            });
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.list: [userId: string, userName: string, companyName: string, reportType: 'REPORT' | 'GUIDE' | 'CALCULATION'][]
            // response.nextPage: number | null
            // ===ResponseType===

            setrepcalc(response.list.map(data => [
                data[USER_REPORT.ID],
                data[USER_REPORT.USER_NAME],
                data[USER_REPORT.COMPANY_NAME],
                data[USER_REPORT.TYPE]
            ]));
        };

        const guideReports = async () => {
            const response = await restApi.fetch('/auth/founders/get/reports-list', {
                body: {
                    docsType: 'GUIDE'
                }
            });
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.list: [userId: string, userName: string, companyName: string, reportType: 'REPORT' | 'GUIDE' | 'CALCULATION'][]
            // response.nextPage: number | null
            // ===ResponseType===

            setguide(response.list.map(data => [
                data[USER_REPORT.ID],
                data[USER_REPORT.USER_NAME],
                data[USER_REPORT.COMPANY_NAME],
                'GUIDE'                             // Report type as required by USER_REPORT structure
            ]));
        };

        const mastersReports = async () => {
            const response = await restApi.fetch('/auth/founders/get/masters-reports', {});
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.list: [userId: string, userName: string, companyName: string][]
            // response.nextPage: number | null
            // ===ResponseType===

            setmaster(response.list.map(data => [
                data[MASTER_DATA.ID],
                data[MASTER_DATA.USER_NAME],
                data[MASTER_DATA.COMPANY_NAME]
            ]));
        };
        
        (async () => {
            await calcReports();
            await guideReports();
            await mastersReports();
        })();
        
        
        // data for report / calc
        /* [ report_id, calc_id, User_name, company_name ] */ 
        // const report_calc = [
        //     ["0Xfacac", "1Xfacac", "Danish khan", "X-Company"],
        //     ["0Xadfgp", "1Xadfgp", "Asim bazar", "Y-Company"],
        //     ["0Xpalod", "1Xpalod", "Usman ali", "Z-Company"],
        // ]
        // setrepcalc(report_calc)

        // data for guide
        /* [ guide_id, User_name, company_name ] */ 
        // const ai_guide = [
        //     ["0Yfacac", "Danish khan", "X-Company"],
        //     ["0Yadfgp", "Asim bazar", "Y-Company"],
        //     ["0Ypalod", "Usman ali", "Z-Company"],
        // ]
        // setguide(ai_guide)

            // data for guide
        /* [ report_id, calc_id, User_name, company_name ] */ 
        // const masterData = [
        //     ["0Zfacac", "Danish khan", "X-Company"],
        //     ["0Zadfgp", "Asim bazar", "Y-Company"],
        //     ["0Zpalod", "Usman ali", "Z-Company"],
        // ]
        // setmaster(masterData)

    }, [])

    const DownloadUserReport = async (
        item,       // User report tuple
        filename    // Download filename
    ) => {
        // handled by backend
        const type = item[USER_REPORT.TYPE];
        const fileData = await restApi.fetch('/auth/founders/download/user-report', {
            body: {
                id: item[USER_REPORT.ID],
                type
            },
            responseType: 'BLOB'
        });

        if (!fileData) return;
        const fileExt = type === 'CALCULATION' ? 'xlsx' : 'pdf';
        const url = URL.createObjectURL(fileData);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}.${fileExt}`;
        a.click();
        URL.revokeObjectURL(url);
    }

    const DownloadMastersReport = async (item) => {
        const id = item[MASTER_DATA.ID];
        const userName = item[MASTER_DATA.USER_NAME];
        const compName = item[MASTER_DATA.COMPANY_NAME];
        
        // handled by backend
        const fileData = await restApi.fetch('/auth/founders/download/masters-report', {
            body: { id },
            responseType: 'BLOB'
        });

        if (!fileData) return;
        const url = URL.createObjectURL(fileData);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Masters Report For ${userName} From ${compName}.xlsx`;
        a.click();
        URL.revokeObjectURL(url);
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
                            repcalc.map((item, index)=>{
                                const msg = `Survey ${USER_REPORT_MSG[item[USER_REPORT.TYPE]]} for ${item[USER_REPORT.USER_NAME]} from ${item[USER_REPORT.COMPANY_NAME]}`;
                                return (
                                    <>
                                        <div key={index}>
                                            <p>{index + 1}. {msg}</p>
                                            <button onClick={()=>DownloadUserReport(item, msg)}>Download</button>
                                        </div>
                                        {/* <div>
                                            <p>{(2 * index) + 2}. Survey Calculation for {item[2]} from {item[3]}</p>
                                            <button onClick={()=>Download(item[1])}>Download</button>
                                        </div> */}
                                    </>
                                )
                            })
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
                            guide.map((item, index)=> {
                                const msg = `${USER_REPORT_MSG[item[USER_REPORT.TYPE]]} for ${item[USER_REPORT.USER_NAME]} from ${item[USER_REPORT.COMPANY_NAME]}`;
                                return (
                                    <>
                                        <div key={index}>
                                            <p>{index + 1}. {msg}</p>
                                            <button onClick={()=>DownloadUserReport(item, msg)}>Download</button>
                                        </div>
                                    </>
                                )
                            })
                            // guide.map((item, index)=> (
                            //     <div>
                            //         <p>{index + 1}. AI Guide for {item[1]} from {item[2]}.</p>
                            //         <button onClick={()=>Download(item[0])}>Download</button>
                            //     </div>
                            // ))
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
                                    <div key={index}>
                                        <p>{index + 1}. Master's Data for {item[MASTER_DATA.USER_NAME]} from {item[MASTER_DATA.COMPANY_NAME]}.</p>
                                        <button onClick={()=>DownloadMastersReport(item)}>Download</button>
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