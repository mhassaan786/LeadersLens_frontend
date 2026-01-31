import { useContext, useEffect, useRef, useState } from "react"
import { BiPlus, BiQuestionMark, BiUser } from "react-icons/bi"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { ERRORS } from "../ext_components/env"
import { formatUnixToDate } from "../ext_components/data_format"
import { GlobalContext } from "../ext_components/global_context"

// importing css
import "../CombinedCSS/founder/founder.css"

// Enums and constants
const ADMIN_LOG_DATA = {
    COMPANY_NAME: 0,
    ADMIN_NAMES: 1,
    ROUNDS_IN_PROG: 2,
    PARTICIPANTS: 3,
    COMPLETION: 4,
    LAST_LOGIN: 5
}
const COMPANY_INFO = {
    ID: 0,
    NAME: 1
}
const USER_INFO = {
    ID: 0,
    NAME: 1
}

export default function Dashboard() {

    // data from backend
    // const nav = useNavigate();
    const [companiesData, setCompData] = useState([])
    // const [usersData, setUsersData] = useState([])
    const [tableContent, settablecontent] = useState([])
    const [navsData, setNavsData] = useState([]);   //contain 4 items only

    // data for input
    const [compchoose, setcompchoose] = useState([])    //["id", "company_name"]
    const [userchoose, setuserchoose] = useState([])    //["id", "user_name"]
    const [seluser, setseluser] = useState([])          //["id", "selectedusername"]

    const [modeOp, setModeOp] = useState('')        //collective / individual
    const [touch, setTouch] = useState({
        col: false,
        person: false
    })
    const [spin, setSpin] = useState(false)
    const [opendialog, setopening] = useState(false)
    const [deadline, setDeadline] = useState('')
    const cachedUsersData = useRef(new Map());    // Map<string | companyId, [string | userId, string | userName][]> 
    const { restApi } = useContext(GlobalContext);

    // backend fetching
    useEffect(()=>{
        const numFormatter = new Intl.NumberFormat("en-US");

        const loadDashboard = async () => {

            // Requesting backend data
            const response = await restApi.fetch('/auth/founders/dashboard-components', {});
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.activeCompanies
            // response.feedbacksInProgress
            // response.totalParticipants
            // response.overallCompletion
            // response.adminLogs = {
            //     data: [
            //         string, // Company Name
            //         string, // Admin Name
            //         number, // Rounds in progress
            //         string, // Completion
            //         number  // Last login
            //     ][],
            //     nextPage: number | null
            // };
            // ===ResponseType===

            // Updating dashboard nav values
            setNavsData([
                numFormatter.format(response.activeCompanies),
                numFormatter.format(response.feedbacksInProgress),
                numFormatter.format(response.totalParticipants),
                numFormatter.format(response.overallCompletion)
            ]);

            // Updating dashboard table values
            settablecontent(response.adminLogs.data.map(data => {
                const lastLoginRawInfo = data[ADMIN_LOG_DATA.LAST_LOGIN];
                const lastLoginDate = lastLoginRawInfo ? formatUnixToDate(lastLoginRawInfo) : 'N/A';
                return {
                    comp_name: data[ADMIN_LOG_DATA.COMPANY_NAME],
                    admins: data[ADMIN_LOG_DATA.ADMIN_NAMES],
                    rounds: data[ADMIN_LOG_DATA.ROUNDS_IN_PROG],
                    participants: data[ADMIN_LOG_DATA.PARTICIPANTS],
                    completions: data[ADMIN_LOG_DATA.COMPLETION],
                    llogin: lastLoginDate
                }
            }));
        }
        const loadCompanies = async () => {

            // Requesting backend data
            const response = await restApi.fetch('/auth/founders/get/formal-company-list', {});
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.companyList: [string | id, string | name][]
            // response.nextPage: number | null
            // ===ResponseType===

            // Updating dashboard nav values
            setCompData(response.companyList);
        }
        
        (async () => {
            await loadDashboard();
            await loadCompanies();
        })();
        
        // [comp_id, comp_name]     active companies
        // const samplecomp = [
        //     ["0Cdadad", "Samsung ORG"],
        //     ["0Camama", "XYZ Global"],
        //     ["0Clplpl", "ABC Head office"]
        // ]
        // setCompData(samplecomp)

        // admin data fetching from backend
        // [comp_id, admin_id, admin_name, deadline]    the query must be for persons on which feedback report is not completed
        // const sampleadmin = [
        //     ["0Cdadad", "1Bdadad", "Juniad khan", "24-Aug-2025"],
        //     ["0Cdadad", "2Bdadad", "Ali Ahmed", "16-Aug-2025"],
        //     ["0Camama", "1Bamama",  "Kamran Khurum", "14-Aug-2025"],
        //     ["0Clplpl", "1Blplpl", "Danish Muhammad Ali", "10-Dec-2025"],
        // ]
        // setUsersData(sampleadmin)

        /* navs data [active companies, feedbacks in progress, total participants, total completition] */
        

        /* table of content [
        // {comp_name: company name, admin: [a1, a2,..], rounds: progress, participants: number of participants, completion: rate of complition, llogin: last login]
        ] */
        // const contTable = [
        //     {
        //         comp_name: "Samsung ORG",
        //         admins : ["Ali Zubair Khan", "Kashif Ali"],
        //         rounds: 148,
        //         participants: 120,
        //         completions: 70,
        //         llogin: "09-Dec-2025"
        //     },
        //     {
        //         comp_name: "XYZ Globals",
        //         admins : ["Ali Muhammad Umer"],
        //         rounds: 100,
        //         participants: 90,
        //         completions: 50,
        //         llogin: "11-Dec-2025"
        //     },
        //     {
        //         comp_name: "ABC Head office",
        //         admins : ["Faisal Rasheed"],
        //         rounds: 10,
        //         participants: 3,
        //         completions: 80,
        //         llogin: "21-Dec-2025"
        //     },
        // ]
        // settablecontent(contTable);

    }, [restApi]);

    // backend programs for reports
    const BackCollRep = () => {
        // backend logic
        //  backend logic is not here :)
        // setTimeout(() => {
            // toast.success("Your report(s) are available now!")   // Statment is a little change        
            toast.success("Your report(s) will be avilable soon!")        
            resetBox();
        // }, 3000);
    };

    const navigate = useNavigate()
    const viewpage = () => {
        navigate("./viewreports")
    }
    const addnewcomp = () => {
        navigate("./companysetup", {state: {tab: "add"}})
    }
    const managecomp = () => {
        navigate("./companysetup", {state: {tab: "manage"}})
    }

    const openBox = () => {
        setopening(true)
        document.body.style.overflow = "hidden"
    }
    const resetBox = () => {
        setopening(false)
        setSpin(false)
        setModeOp('')
        document.body.style.overflow = "auto"
        document.body.style.pointerEvents = "auto";
        setDeadline('')
        setcompchoose([])
    }
    // functions for execution company
    const genIndReports = () => {
        setModeOp("individual")
        openBox()
        }
    const genColReports = () => {    
        setModeOp("collective")
        openBox()
        }

    // dialog functions
    /* collective */
    const ColRep = () => {
        setTouch(pre => ({
            ...pre,
            col: !touch.col
        }))
    }
    const IndRep = () => {
        setTouch(pre => ({
            ...pre,
            person: !touch.person
        }))
    }
    const ColInfo = async (id, name, loadUsers = false) => {

        setcompchoose([id, name]);
        // setseluser([])
        setTouch(pre => ({
            ...pre,
            col: false
        }));
        
        if (!loadUsers || !id) return;
        // Checking in local cache first
        const usersList = cachedUsersData.current.get(id);
        if (usersList !== undefined) {
            setseluser(usersList);
            return;
        }
        // Requesting backend data
        const response = await restApi.fetch('/auth/founders/get/reports/pending-users', {
            body: { companyId: id }
        });
        if (!response) return;

        if (response.msg !== 'ok') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }

        // ===ResponseType===
        // response.userList: [string | id, string | name][]
        // response.nextPage: number | null
        // ===ResponseType===
        setseluser(response.userList);
        // Caching user data
        cachedUsersData.current.set(id, response.userList);
    }
    const IndInfo = (id, name, dl) => {
        setuserchoose([id, name]);
        setDeadline(dl)
        setTouch(pre => ({
            ...pre,
            person: false
        }))
        
    }
    const GenerateCol = async () => {
        if(compchoose.length === 0) {
            toast.warn("Kindly choose company first")
            return;
        }
        const desc = window.confirm(`Do you want to generate all reports belongs to ${compchoose[1]}`)
        if (!desc) return;
        
        const companyId = compchoose[COMPANY_INFO.ID];
        if (!companyId) return;
        
        // Starting loading at frotend
        document.body.style.pointerEvents = "none";
        setSpin(true);
        
        const response = await restApi.fetch('/auth/founders/request-reports', {
            body: {
                companyId
            }
        });
        if (!response) return;

        if (response.msg !== 'ok') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }

        // Uncaching all users
        cachedUsersData.current = new Map();
        // Frontend actions
        BackCollRep();
    }

    /* individual */
    const GenerateInd = async () => {
        if(compchoose.length === 0) {
            toast.warn("Kindly choose company first")
            return;
        }else if(userchoose.length === 0) {
            toast.warn("Kindly choose user to proceed")
            return;
        }
        let desc = window.confirm(`Do you want to generate reports belongs to ${userchoose[USER_INFO.NAME]}`);
        if (!desc) return;

        const companyId = compchoose[COMPANY_INFO.ID];
        const userId = userchoose[USER_INFO.ID];
        if (!companyId || !userId) return;
        
        // Starting loading at frotend
        document.body.style.pointerEvents = "none";
        setSpin(true);
        
        const response = await restApi.fetch('/auth/founders/request-reports', {
            body: {
                companyId,
                userId
            }
        });
        if (!response) return;

        if (response.msg !== 'ok') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }

        // Uncaching this user if cached
        cachedUsersData.current?.delete(userId);
        // Frontend actions
        BackCollRep();
    }

    // f(x) for filtering
    useEffect(()=>{
        const companyId = compchoose[COMPANY_INFO.ID];
        if (!companyId) return;

        setuserchoose([]);
        setDeadline('');
        // const seluserslist = usersData.filter((item, _) => item[0] === compchoose[0])
        // setseluser(seluserslist)

    }, [compchoose])

    return(
        <>
        {/* navs for info */}
        <div className="nav_info">
            {/* lead info */}
        {
            navsData.map((item, index)=>
            {
                let text;

                switch (index) {
                    case 0:
                        text = "Active Companies"
                        break;
                    case 1:
                        text = "Feedbacks in progress"
                        break;
                    case 2:
                        text = "Total participants"
                        break;
                    case 3:
                        text = "Total completions"
                        break;
                    default:
                        text = ""
                        break;
                }

                return (
                <div key={index} className="nav_box">
                    <h3>{text}</h3>
                    <h2>{item}{index === 3 && "%"}</h2>
                </div>
                )
            })
        }
        </div>

        {/* navs for other operations */}
        <div className="opera_btns">
            <button onClick={addnewcomp}>
                <BiPlus />
                <b>Add new company</b>
            </button>
            <button onClick={managecomp}>
                <BiUser />
                <b> Assign Company Admin </b>
            </button>
            <button onClick={()=>navigate("./choosecompany")}>
                <BiQuestionMark />
                <b>Question Room</b>
            </button>
        </div>

        {/* table of company overview */}
        <div className="table_comp">
            <h3>Company Overview</h3>
            <div className="tb_info">
            <table>
                <thead>
                    <tr>
                        <th>Company Name</th>
                        <th>Company Admins</th>
                        <th>Round in progress</th>
                        <th>Participants</th>
                        <th>Completion %</th>
                        <th>Last login</th> 
                    </tr>
                </thead>              
                <tbody>
                    {
                        tableContent.map((item, index)=>{
                        const {comp_name, admins, rounds, participants, completions, llogin}  = item;   
                            return(
                            <tr key={index}>
                                <td>{comp_name}</td>
                                <td>{admins.join(", ")}</td>
                                <td>{rounds}</td>
                                <td>{participants}</td>
                                <td>{completions}%</td>
                                <td>{llogin}</td>
                            </tr>)
                        })
                    }
                </tbody>
            </table>
            </div>
        </div>

        {/* nav_btns_got */}
        <div className="btns_info">
            <button onClick={viewpage}>View</button>
            <button onClick={genIndReports}>Generate Individual Reports</button>
            <button onClick={genColReports}>Generate Collective Reports</button>
        </div>

{/* dialogbox for operating */}
    {
        (opendialog) && (
            <>
                <div className="dialogue_box">
                    <div className="container">
                {/* generate collective reports */}
                {(modeOp === "collective") && (
                    <div className="content">
                        <h2>Generate Collective Reports</h2>
                            {
                                (deadline) && <p style={{textAlign:"center", margin:"7px auto", color:"var(--danger)"}}>{deadline}</p>
                            }

                            {/* choose company */}
                            <div className="own"> 
                            <div className="owndisplay" onClick={ColRep}>
                                {compchoose[1] || "Choose company, you want to make reports urgently"}
                            </div>
                            {
                                (touch.col) && (
                                    <ul className="owndropdown">
                                        {
                                            (companiesData.length > 0) ? (
                                                companiesData.map((item, index)=>(
                                                    <li key={index} onClick={()=>ColInfo(item[COMPANY_INFO.ID], item[COMPANY_INFO.NAME])}>
                                                        {item[COMPANY_INFO.NAME]}
                                                    </li>
                                                ))
                                            ) : (
                                                <p style={{padding:"7px", textAlign:"center"}}>There is no company data to display</p>
                                            )
                                        }
                                    </ul>
                                )
                            }
                            </div>

                            <div className="genbtn">
                                <button onClick={GenerateCol}>Generate Collective Report</button>                                    
                                <button onClick={resetBox}>Back</button>
                            </div>
                    </div>
                )}

                {/* generate individual reports */}
                {(modeOp === "individual") && (
                    <div className="content">
                        <h2>Generate Individual Reports</h2>
                            {
                                (deadline) && <p style={{textAlign:"center", margin:"7px auto", color:"var(--danger)"}}>Deadline: {deadline}</p>
                            }

                            {/* choose company */}
                            <div className="own"> 
                            <div className="owndisplay" onClick={ColRep}>
                                {compchoose[1] || "Choose company, you want to make reports urgently"}
                            </div>
                            {
                                (touch.col) && (
                                    <ul className="owndropdown" style={{zIndex:"10"}}>
                                        {
                                            (companiesData.length > 0) ? (
                                                companiesData.map((item, index)=>(
                                                    <li key={index} onClick={()=>ColInfo(item[COMPANY_INFO.ID], item[COMPANY_INFO.NAME], true)} >
                                                        {item[COMPANY_INFO.NAME]}
                                                    </li>
                                                ))
                                            ) : (
                                                <p style={{padding:"7px", textAlign:"center"}}>There is no company data to display</p>
                                            )
                                        }
                                    </ul>
                                )
                            }
                            </div>
                            {
                                (compchoose.length > 0) && (
                                    <div className="own"> 
                                        <div className="owndisplay" onClick={IndRep}>
                                            {userchoose[1] || "Choose user, you want to make reports urgently"}
                                        </div>
                                {
                                    (touch.person) && (
                                    <ul className="owndropdown">
                                        {
                                            ((seluser.length > 0)) ? (
                                                seluser.map((item, index)=>(
                                                    <li key={index} onClick={()=>IndInfo(item[USER_INFO.ID], item[USER_INFO.NAME], null)}>
                                                        {item[USER_INFO.NAME]}
                                                    </li>
                                                    // <li key={index} onClick={()=>IndInfo(item[1], item[2], item[3])}>{item[2]}</li>
                                                ))
                                            ) : (
                                                <p style={{padding:"7px", textAlign:"center"}}>There are no pending users here to display</p>
                                            )
                                        }
                                    </ul>
                                    )
                                }
                            </div>
                                )
                            }
 
                            <div className="genbtn">
                                <button onClick={GenerateInd}>Generate Individual Report</button>                                    
                                <button onClick={resetBox}>Back</button>
                            </div>

                    </div>
                )}

                {/* spinner */}
                {
                    (spin) && (
                    <div style={{backgroundColor:"#00000050", position:"absolute", top:"0%", left:"0%", height:"100%", width:"100%", display:"grid", placeItems:"center"}}>
                    <div className="spinner"></div>
                    </div>
                    )
                }
                    </div>
                </div>
                </>
        )
    }
        </>
    )
}