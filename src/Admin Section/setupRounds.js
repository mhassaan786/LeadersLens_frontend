import { useEffect, useState, useRef } from "react"
import "../CombinedCSS/admin/rounds_Setup.css"

import { useLocation, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { restApi } from "../ext_components/fetch"
import { ERRORS } from "../ext_components/env"
import { getUnix } from "../ext_components/unix_time"

// enums
export const USER = {
    NAME: 0,
    EMAIL: 1
}
const ROLE = {
    SELF: 0,
    PEER: 1,
    SUBORDINATE: 2,
    MANAGER: 3,
    LEADER: 4
}

// Constants
const DEADLINE_DURATION = {
    MAX: 15768000,  // 6 months in seconds
    MIN: 864000     // 10 days in seconds
}

// first setup
export function SetUpOne() {

    const nav = useNavigate()
    const usersTable = useRef(null);
    const [isOpen, setOpen] = useState(false);
    const [users, setUsers] = useState([
        // name: string,
        // email: string
    ]);
    const [unreviewedUsers, setUnreviewedUsers] = useState([
        // name: string,
        // email: string
    ]);

    const [data, setData] = useState({
        target_User: {
            name: '',
            email: '',
        },
        deadline: {
            value: '',
            duration: null    // number | null
        }
    });

    // fetching sample data
    useEffect(()=>{

        const loadEmployees = async () => {

            // Fetching company users
            const response = await restApi('/auth/admins/get/employees', {}, toast, nav);
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.list
            // response.list = [
            //     'name',
            //     'email'
            // ][]
            // response.nextPage
            // ===ResponseType===

            setUsers(response.list);
        }
        const loadUnreviewedEmployees = async () => {

            // Fetching company users
            const response = await restApi('/auth/admins/get/unreviewed-employees', {}, toast, nav);
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.list
            // response.list = [
            //     'name',
            //     'email'
            // ][]
            // response.nextPage
            // ===ResponseType===

            setUnreviewedUsers(response.list);
        }
        (async () => {
            await loadEmployees();
            await loadUnreviewedEmployees();
        })();
        
        // const sampleUsers = [
        //     // [Name, Email]
        //     ["Muhammad Hassaan", "mhassaan3786@gmail.com"],
        //     ["Muhammad Masharib", "mmsh22@hotmail.com"],
        //     ["Ali Khan Sheikh", "alisk@yahoo.com"],
        //     ["Syed Ahsir Ali", "syedashirali@gmail.com"],
        //     ["Mubeen Khan", "mnkhan@govern.com"],
        // ]
        // setUsers(sampleUsers);
    }, [])

    

    const AddRev = () => {
        document.querySelector("#setupOne").requestSubmit()
    }
    const DeadlineChoose = (e) => {
        const {value} = e.target;
        const parsed = getUnix(value);
        const currentTime = Math.floor(Date.now() / 1000);  // Time in seconds
        const duration = parsed - currentTime;

        // Validation checks
        if (
            duration <= 0
            || duration < DEADLINE_DURATION.MIN
        ) {
            toast.warn('Deadline must be greater than 10 days');
            return;
        }
        else if (duration > DEADLINE_DURATION.MAX) {
            toast.warn('Deadline cannot by greater than 6 months');
            return;
        }

        setData(pre => ({
            ...pre,
            deadline: { value, duration: parsed },
        }));
    }
    const SubmitOne = (e) => {
        e.preventDefault();
        if( (data.target_User.name.trim() === "") || (data.target_User.email.trim() === "")) {toast.warn("You are requested to select target user!"); return}
        if(data.deadline.value === "") {toast.warn("No deadline selected!"); return}    
            nav("/admin/add-rounds-two", {state: {  dataset: data, userSet: users  }})
    }
    // functions to manipulate form
    const openUserTable = () => {
        if(!isOpen){
            usersTable.current.style.visibility = "visible";
            setOpen(true)
        }else {
            usersTable.current.style.visibility = "hidden";
            setOpen(false)
        }
    }
    const selectTargetUser = (ind) => {
        setData((pre) => ({
            ...pre,
            target_User: {
                name: unreviewedUsers[ind][USER.NAME],
                email: unreviewedUsers[ind][USER.EMAIL],
            }
        }));
        usersTable.current.style.visibility = "hidden"
        setOpen(false)
    }

    return (
        <div className="rounds_way">
            <h1>SETUP UP ROUND</h1>
            <div className="progress_bar">
                <div className="bar" style={{width:"3%"}}></div>
            </div>
            {/* forms to target user */}
            <div className="form_rounds">
                <button onClick={()=>{ nav(-1) } } className="nav_btn">Back</button>
                <h3>Add Targeted User</h3>
                <p style={{textAlign:"center"}}>Add the target user, on which feedbacks is begin collected</p>
                <div>
                    <form id="setupOne" onSubmit={SubmitOne}>
                        {/* target user */}
                        <fieldset>
                            <legend>Add target user</legend>
                            <div className="User_Name">
                            <input value={data.target_User.name} onClick={openUserTable} readOnly placeholder="select name of the target person"/>

                            {/* list of user */}
                            <div ref={usersTable} className="list">
                                <div>
                                <ul>
                                {
                                    unreviewedUsers.map((item, ind)=>(
                                        <li onClick={()=>selectTargetUser(ind)} key={ind}>
                                            <p>{item[USER.NAME]}</p>
                                            <p>{item[USER.EMAIL]}</p>
                                        </li>
                                    ))
                                }
                                </ul>
                                <div>
                                    Add users, if doesn't exist
                                    <button onClick={(e)=>{
                                        e.preventDefault();
                                        nav("/admin/view-users");
                                    }} className="nav_btn">Add Users</button>
                                </div>
                                </div>

                            </div>

                            </div>
                        </fieldset>
                        {/* deadline */}
                        <fieldset>
                            <legend>Choose Deadline</legend>
                            <div style={{textAlign:"center"}}>
                                <input onChange={DeadlineChoose} value={data.deadline.value} placeholder="Choose appropriate date as deadline" type="date"/>
                            </div>
                        </fieldset>
                    </form>      
                </div>
                <button onClick={AddRev} className="nav_btn" style={{marginLeft: "auto"}} >Add Reviewers</button>
            </div>
        </div>
    )
}

// second setup
export function SetUpTwo() {

    const nav = useNavigate()
    const loc = useLocation()

    const usersTable = useRef(null)
    const roleTable = useRef(null)

    const [isOpen, setOpen] = useState(false)
    const [isOpenRol, setOpenRol] = useState(false)

    const [rev, setRev] = useState({
        rev: {
            name: "",
            email: ""
        },
        role: ""
    })
    const [chosenInd, setInd] = useState('');
    const [data, setData] = useState(loc.state?.dataset || [])
    const [users, setUsers] = useState(loc.state?.userSet || [])
    const [revData, setRevData] = useState([])

    // if( (data.length === 0) || (users.length === 0)){
    if(!data){
        nav("/admin/add-rounds-one", { replace: true })
    }

    // making data more clearer
    useEffect(()=>{
        setUsers((pre)=> pre.filter(item => item[2] != data.target_User.email))
    },[])

    const Review = () => {
        if(revData.length === 0) {toast.info("At least one reviewer is required"); return;}
        nav("/admin/add-rounds-finalize", {state: {reviewerData: revData, dataOne: data}, replace: true })
    }
    const SubmitTwo = (e) => {
        e.preventDefault();
        if( (rev.rev.name.trim() === "") || (rev.rev.email.trim() === "")) {toast.warn("You are requested to select target user's name!"); return}
        if(rev.role.trim() === "") {toast.warn("No role defined!"); return}

    setUsers(pre => pre.filter((_, i) => i !== chosenInd))
    setInd('')

    // saving data
    setRevData((pre)=>([
        ...pre,
        { rev: {
                name: rev.rev.name,
                email: rev.rev.email
            }, role:  rev.role    
        }    
    ]))

    // resettings state
        setRev({
            rev: {
                name: "",
                email: ""
            },
            role: ""
        })

    }

    const Role = ["Leader", "Peer", "Sub Ordinate"]

    // functions to manipulate form
    const AddReviewer = () => {
    document.querySelector("#setupTwo").requestSubmit();
    }
    const openUserTable = () => {
        if(!isOpen){
            usersTable.current.style.visibility = "visible";
            setOpen(true)

            // if roles open
            roleTable.current.style.visibility = "hidden";
            setOpenRol(false)
        }else {
            usersTable.current.style.visibility = "hidden";
            setOpen(false)
        }
    }
    const openRoles = () => {
        if(!isOpenRol){
            roleTable.current.style.visibility = "visible";
            setOpenRol(true)

            // if users open
            usersTable.current.style.visibility = "hidden";
            setOpen(false)
        }else {
            roleTable.current.style.visibility = "hidden";
            setOpenRol(false)
        }
    }
    const selectReviewer = (ind) => {
        setInd(ind);
            let selectedUser = users[ind]
            setRev(pre => ({
            ...pre,
            rev: {
                name: selectedUser[USER.NAME],
                email: selectedUser[USER.EMAIL],
            }
        }));

        usersTable.current.style.visibility = "hidden"
        setOpen(false)
    }
    const selectRole = (ind) => {
        // alert(Role[ind])
        setRev((pre) => ({
            ...pre,
            role: Role[ind]
        }));
        roleTable.current.style.visibility = "hidden"
        setOpenRol(false)
    }

    return (
        <div className="rounds_way">
            <h1>SETUP UP ROUND</h1>
            <div className="progress_bar">
                <div className="bar" style={{width:"50%"}}></div>
            </div>
            {/* forms to target user */}
            <div className="form_rounds">
                <button onClick={()=>{ nav(-1) } } className="nav_btn">Back</button>
                <h3>Add Reviewers</h3>
                <p style={{textAlign:"center"}}>Add the reviewers, who give thier feedbacks on target person</p>
                <div>
                    <form id="setupTwo" onSubmit={SubmitTwo}>
                        {/* reviewer user */}
                        <fieldset>
                            <legend>Add reviewers</legend>
                            <div className="Roles ordered">
                            <label htmlFor="reviewer_name">Reviewer Name</label>
                            <input id="reviewer_name" style={{margin:"auto"}} value={rev.rev.name} onClick={openUserTable} readOnly placeholder="select name of the reviewer person"/>

                            {/* list of user */}
                            <div ref={usersTable} style={{marginTop:"75px"}} className="list">
                                <div>
                                <ul>
                                {
                                    users.map((item, ind)=>(
                                        <li onClick={()=>selectReviewer(ind)} key={ind}>
                                            <p>{item[USER.NAME]}</p>
                                            <p>{item[USER.EMAIL]}</p>
                                        </li>
                                    ))
                                }
                                </ul>
                                <div>
                                    Add users, if doesn't exist
                                    <button onClick={(e)=>{ nav("/admin/view-users"); e.preventDefault();}} className="nav_btn">Add Users</button>
                                </div>
                                </div>

                            </div>

                            </div>
                            <div className="Roles ordered">
                            <label htmlFor="role_bt">Role</label>
                            <input id="role_bt" value={rev.role} style={{margin:"auto"}} onClick={openRoles} readOnly placeholder="what's their relation with target user"/>

                            {/* list of roles */}
                            <div ref={roleTable} style={{marginTop:"75px"}} className="list">
                                <div>
                                <ul>
                                {
                                    Role.map((item, ind)=>(
                                        <li onClick={()=>selectRole(ind)} key={ind}>
                                            <p>{item}</p>
                                        </li>
                                    ))
                                }
                                </ul>
                                </div>

                            </div>

                            </div>
                            {/* addition of user */}
                            <div style={{textAlign:"right"}}>
                                <button onClick={()=>AddReviewer} className="add_btn_rev">+</button>
                            </div>
                        </fieldset>
                    </form>
                </div>

                <h2 style={{marginLeft:"15px"}}>Reviewers</h2>
                <ul className="rev_list">
                    {
                        (revData.length === 0) && (
                            <p>No reviewers entered yet...</p>
                        )
                    }
                    {
                        revData.map((item, index)=>(
                            <li key={index}>{index+1}. {item.rev.name}, {item.rev.email}, {item.role}</li>
                        ))
                    }
                </ul>
                <button onClick={Review} className="nav_btn" style={{marginLeft: "auto"}} >Review</button>
            </div>
        </div>
    )
}

// third
export function SetUpLast() {

    // vars to allocation
    let nav = useNavigate()
    let loc = useLocation()

    const [openKrein, setKrein] = useState(false)
    const [dataSheet, setsheet] = useState(loc.state?.reviewerData || [])

    // data to print
    const [targetUser, setTarget] = useState(loc.state?.dataOne.target_User || {})
    const [leaders, setLeaders] = useState([])
    const [peers, setPeers] = useState([])
    const [subordinates, setSubordinates] = useState([])
    // const [deadline, setDeadline] = useState()
    const deadline = useRef(loc.state?.dataOne.deadline || "");


    // extracting datas
    useEffect(()=>{
        let leader = dataSheet.filter( i => i.role === "Leader" )
        let peer = dataSheet.filter( i => i.role === "Peer" )
        let sub = dataSheet.filter( i => i.role === "Sub Ordinate" )

        setLeaders(leader)
        setPeers(peer)
        setSubordinates(sub)

    }, [])

    // return if data not set
    if( (!targetUser) || (dataSheet.length === 0) || (deadline.current.value === "" ) ) {
        nav("/admin/add-rounds-one")
        return;
    }

    const getRoleEnum = (
        value   // string
    ) => {
        let enumValue = null;
        switch(value) {
            case 'Leader':
                enumValue = ROLE.LEADER
                break;
            case 'Sub Ordinate':
                enumValue = ROLE.SUBORDINATE
                break;
            case 'Peer':
                enumValue = ROLE.PEER
                break;
        }

        return enumValue;
    }
    
    // launch our 
    const Launch = async () => {
        setKrein(true);
        document.body.style.overflow = "hidden";
        if (deadline.current.duration === null) return;

        const response = await restApi('/auth/admin/add-round', {
            body: {
                deadline: deadline.current.duration,
                targetUser: targetUser.email,
                reviewers: dataSheet.map(data => {
                    const role = getRoleEnum(data.role);
                    if (role === null) throw new Error(ERRORS.CNT_DEV);
                    return [data.rev.email, role]
                })
            }
        }, toast, nav);
        if (!response) return;

        if (response.msg !== 'success') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }
        
        // Taking actions of frontend on backend sucess response
        toast.success('Action successful!');
        setTimeout(() => {
            document.body.style.overflow = "auto";
            nav("/admin", {replace: true})
        }, 1000);
    }
    return(
        <div className="rounds_way">
        <h1>SETUP UP ROUND</h1>
            <div className="progress_bar">
                <div className="bar" style={{width:"90%"}}></div>
            </div>
            <div className="form_rounds">
                <button onClick={()=>nav(-1)} className="nav_btn">Back</button>
                <h3>Review Feedback Round Data</h3>

            {/* target user */}
            <div style={{marginTop:"25px"}} className="launchings">
            <h4>Target User</h4>
            <div className="rev_list">
                <li>{targetUser.name}, {targetUser.email}</li>
            </div>
            </div>

            {/* Leaders */}
            <div className="launchings">
            <h4>Leaders</h4>
            <ul className="rev_list">
                {
                    (leaders.length === 0) && (<p>No leader is selected as reviewer.</p>)
                }
                {
                    leaders.map((item, ind)=>(
                        // <li key={ind}>{ind+1}. {item.rev.name}, {item.rev.email}, {item.role}</li>
                        <li key={ind}>{item.rev.name}, {item.rev.email}</li>
                    ))
                }
            </ul>
            </div>

            {/* peers */}
            <div className="launchings">
            <h4>Peers</h4>
            <ul className="rev_list">
                {
                    (peers.length === 0) && (<p>No peer is selected as reviewer.</p>)
                }
                {
                    peers.map((item, ind)=>(
                        // <li key={ind}>{ind+1}. {item.rev.name}, {item.rev.email}, {item.role}</li>
                        <li key={ind}>{item.rev.name}, {item.rev.email}</li>
                    ))
                }
            </ul>
            </div>
            
            {/* sub ordinate */}
            <div className="launchings">
            <h4>Sub Ordinates</h4>
            <ul className="rev_list">
                {
                    (subordinates.length === 0) && (<p>No sub-ordinate is selected as reviewer.</p>)
                }
                {
                    subordinates.map((item, ind)=>(
                        // <li key={ind}>{ind+1}. {item.rev.name}, {item.rev.email}, {item.role}</li>
                        <li key={ind}>{item.rev.name}, {item.rev.email}</li>
                    ))
                }
            </ul>
            </div>

            {/* deadline */}
            <div className="launchings" style={{margin:"15px auto", maxWidth:"350px", textAlign:"center"}}>
            <h4>Deadline</h4>
            <ul className="rev_list">
                <li>{deadline.current.value}</li>
            </ul>
            </div>
                <button onClick={Launch} className="nav_btn" style={{marginLeft: "auto"}} >Launch</button>
            </div>

                {
                    (openKrein) && (
                    <div className="backdialogue">
                        <div className="opendialogue" style={{margin:"auto 15px"}}>
                            <h2 style={{color:"var(--textColor)", margin:"25px"}}>
                                Your feedback round is setting up and will be ready in short...
                            </h2>
                            <div className="spinner"></div>
                        </div>
                    </div>)
                }
        </div>
    )
}