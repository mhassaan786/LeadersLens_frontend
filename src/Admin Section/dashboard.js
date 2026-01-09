import "../CombinedCSS/admin/Admin.css"
import { useEffect, useRef, useState } from "react";
import { FaBuilding } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { restApi } from "../ext_components/fetch";
import { BACKEND, ERRORS } from "../ext_components/env";
import { secsToFormattedDate } from "../ext_components/unix_time";
import { USER } from "./setupRounds";
import isEmail from "validator/lib/isEmail";

// enums
const ROUND_MEMBER = {
    NAME: 0,
    EMAIL: 1,
    ROLE: 2,
    STATUS: 3
}
const TARGET_USER = {
    NAME: 0,
    EMAIL: 1,
    MEMBER_STATUS: 2
}
const ROLE_NAME = [
    'SELF',
    'PEER',
    'SUBORDINATE',
    'MANAGER',
    'LEADER'
];
const ROLE = {
    SELF: 0,
    PEER: 1,
    SUBORDINATE: 2,
    MANAGER: 3,
    LEADER: 4
}
const STATUS = {
    NOT_STARTED: 0,
    IN_PROGRESS: 1,
    COMPLETED: 2
}
const STATUS_NAME = [
    'NOT_STARTED',
    'IN_PROGRESS',
    'COMPLETED'
]

export default function Dashboard(
    adminInfo   // obj: { name: string; formality: string; logo: string | null }
) {
    const nav = useNavigate();
    // for styling & convienent
        const [drop, setdrop] = useState(false);
        const [indexOpen, setOpenByIndex] = useState(-1);
        const [isReqAdd, setAddR] = useState(-1);
        const usersTable = useRef(null)
        const rolesTable = useRef(null)

    const [isOpen, setOpen] = useState(false)
    const [isROpen, setROpen] = useState(false)
    // states for data
        const [addP, setAP] = useState({
            rev:{
                name:"",
                email:""
            },
            role:""
        })
        const [rolesDef, setRoles] = useState(["LEADER", "PEER", "SUBORDINATE"]);
        const [usersGotten, setUsersGot] = useState([]);
        const uId = useRef(null);
        const [essentials, setEssentials] = useState({
            Admin_name: adminInfo.name,
            Comp_logo: adminInfo.logo,
            completeFormality: adminInfo.formality
        });
        const [feedbacks, setFeedbacks] = useState([]);
        const [fetchAdmin, setfetchAdmin] = useState([]);
        const [industry, setIndustry] = useState([]);
        const [formData, setForm] = useState({
            industry: "",
            location: "",
            logo: {
                id: null, // string | null
                name: ''
            }
        });
        

    // data retrieve
    useEffect(()=>{

        
        
        // let essentialInfo = {
        //     Admin_name: "Ashraf",
        //     Comp_logo: null,
        //     completeFormality: true
        // }
        // setEssentials(essentialInfo);

        //     const sampleData = [
        //         {ReviewedName: "Zara Khan", ReviewerNames:[
        //             ["Maya Khan", "peer", 0],
        //             ["Ali Raza", "peer", 1],
        //             ["Mubashir Ahmed", "Leader", 2],
        //         ]},
        //         {ReviewedName: "Maya Khan", ReviewerNames:[
        //             ["Zara Khan", "peer", 0],
        //             ["Ali Raza", "peer", 0],
        //             ["Mubashir", "Leader", 1],
        //         ]}
        //     ]
        // setfetchAdmin(sampleData);

        // industries
        setIndustry([
            "Information Technology (IT) & Software Development",
            "Finance & Banking",
            "Education & Training Services",
            "Healthcare & Pharmaceuticals",
            "Marketing, Advertising & Consulting",
        ])

        // roles fetching
        // let localRoles = 
        // setRoles(localRoles);

        // users gotten
        // let sampleUsersgotten = [
        //     [33, "Muhammad Khan Ali", "mkhAli@gmail.com"],
        //     [34, "Maham Khashaf", "mkhAli@gmail.com"],
        //     [35, "Javeria Masoor", "mkhAli@gmail.com"],
        // ]
        // setUsersGot(sampleUsersgotten);
    }, [])

    // fetching sample data
    useEffect(()=>{
        if (!essentials.completeFormality) return;
        const loadFeedbackRounds = async () => {
            const response = await restApi('/auth/admins/get/feedback-rounds', {}, toast, nav);
            if (!response) return;

            if (response.msg !== 'ok') {
                console.log('from here');
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.list: FEEDBACK_ROUND_ID[] | string[]
            // response.nextPage: number
            // ===ResponseType===
            
            return response.list.map(data => ({
                id: data,
                ReviewedName: null,
                targetUserEmail: null,
                selffed: null,
                deadline: null,
                ReviewerNames: null
            }));
        }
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
            
            return response.list;
        }

        (async () => {

            const feedbacksInfo = await loadFeedbackRounds();
            const usersInfo = await loadEmployees();

            // Updating frontend components
            setFeedbacks(feedbacksInfo);
            setUsersGot(usersInfo);
        })();
        
        // let Samplefeedbacks = [
        //     {id: 1, ReviewedName: "Muhammad Hassaan", selffed: 2, deadline: "24-Aug-2025",
        //         ReviewerNames: [
        //         {name: "Syed Bilal Alam", status: 0, role: "peer"},
        //         {name: "Imran Khan", status: 1, role: "leader"},
        //         {name: "Hunain Khan", status: 2, role: "sub ordinate"},
        //     ]},
        //     {id: 2, ReviewedName: "Muhammad Ali", selffed: 1, deadline: "14-jan-2026",
        //         ReviewerNames: [
        //         {name: "Syed Bilal Alam", status: 0, role: "peer"},
        //         {name: "Imran Khan", status: 2, role: "leader"},
        //         {name: "Hunain Khan", status: 2, role: "sub ordinate"},
        //     ]},
        //     {id: 3, ReviewedName: "Muhammad Kashif", selffed: 0, deadline: "14-feb-2026",
        //         ReviewerNames: [
        //         {name: "Syed Bilal Alam", status: 0, role: "peer"},
        //         {name: "Imran Khan", status: 2, role: "leader"},
        //         {name: "Hunain Khan", status: 1, role: "sub ordinate"},
        //     ]}
        // ];
        // setFeedbacks(Samplefeedbacks);
    }, [essentials.completeFormality]);
    
    useEffect(() => {
        if (indexOpen === -1) return;

        const target = feedbacks[indexOpen];
        if (target.ReviewedName !== null) return;

        (async () => {
            const response = await restApi('/auth/admins/read-round', {
                body: {
                    roundId: target.id
                }
            }, toast, nav);
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.roundMembers: [name, email, role, member_status] | [string, string, number, number]
            // response.roundInfo: { targetUser: [name, member_status] | [string, number], deadline: number } | undefined(if page is not first)
            // response.nextPage: number | null
            // ===ResponseType===

            const deadline = secsToFormattedDate(response.roundInfo.deadline);
            const selfData = (() => {
                const selfData = response.roundMembers.filter(
                    data => ROLE_NAME[data[ROUND_MEMBER.ROLE]] === 'SELF'
                );
                if (selfData[0]) return selfData[0];
                return null;
            })();
            const selffed = selfData ? selfData[ROUND_MEMBER.STATUS] : -1;

            feedbacks[indexOpen] = {
                ...target,
                ReviewedName: response.roundInfo.targetUser[TARGET_USER.NAME],
                targetUserEmail: response.roundInfo.targetUser[TARGET_USER.EMAIL],
                selffed,
                deadline,
                ReviewerNames: response.roundMembers.filter(
                    data => ROLE_NAME[data[ROUND_MEMBER.ROLE]] !== 'SELF'
                ).map(data => ({
                    name: data[ROUND_MEMBER.NAME],
                    email: data[ROUND_MEMBER.EMAIL],
                    status: data[ROUND_MEMBER.STATUS],
                    role: ROLE_NAME[data[ROUND_MEMBER.ROLE]]
                }))
            }
            setFeedbacks([...feedbacks]);

        })();
    }, [feedbacks, indexOpen]);

    // toggler for opening 
    const Caraoxel = (index) => {
        if(index === indexOpen) {
            setOpenByIndex(-1)
            return;
        }

        // Fetching data from server if not present
        
        
        setOpenByIndex(index);
    }
    
    // functions for drop down
    const handleSelect = (industry) => {
        setForm((pre)=>({
            ...pre,
            industry: industry
        }))
        setdrop(false)
    }

    const handleChange = (e) => {
        let {name, value} = e.target;

        // Checking for logo upload
            if (name === 'logo') {
            }
            else {
            }
            setForm((pre)=>({
                ...pre,
                [name]: value
            }));
            
    }

    // functions to start formality check
    /* file handling */
    function handleFileDrag(e){
        e.preventDefault();

        const fileInp = e.dataTransfer.files[0];
        setEssentials((pre) => ({
            ...pre,
            Comp_logo: fileInp,
        }));
    }
    /* file triggered */
    const triggerFileInput = () =>{
        document.querySelector(".logoPic input").click()
    }
    
    /* handleFileSelect */
    const handleFileSelect = async (e) => {

        const file = e.target.files[0];
        if(!file) return;
            
        // Uploading logo
        const response = await (await fetch(`${BACKEND.URL.ORIGIN}/auth/admin/uploads/company-logo`, {
            credentials: 'include',
            method: 'POST',
            headers: {
                'Content-Type': 'application/octet-stream'
            },
            body: file
        })).json();

        // ===ResponseType===
        // response.companyLogo
        // ===ResponseType===

        setForm((pre)=>({
            ...pre,
            logo: {
                id: response.companyLogo,
                name: file.name
            }
        }));

        // Updating banner logo preview
        const imgUrl = URL.createObjectURL(file);
        setEssentials(prev => ({
            ...prev,
            Comp_logo: imgUrl 
        }));
        // setForm((pre)=> ({
        //     ...pre,
        //     logo: file
        // }));
    }

    // for redirection
    const Redirect = (val) => {
        if(val==="viewuser") {nav("./view-users")}
        else if(val==="addnow") {nav("./add-rounds-one")}
        else {alert("Please don't override orders...")}
    }

    const resetDialogue = () => {
    document.body.style.overflow = "auto";
        setAddR(-1);
    }
    const CapturePart = async (
        roundId,    // string
        name,       // string
        email,      // string
        role        // string | ('PEER', 'MANAGER', 'SUBORDINATE', 'LEADER')
    ) => {
        name = name.trim();
        if (name.length < 3) return;
        if (!ROLE_NAME.includes(role)) return;
        if (!isEmail(email)) return;

        const roleIndex = ROLE[role];

        const response = await restApi('/auth/admins/add-participant', {
            body: {
                roundId,
                email,
                role: roleIndex
            }
        }, toast, nav);
        if (!response) return;

        if (response.msg !== 'success') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }

        let ind = uId.current;
        feedbacks[ind].ReviewerNames.push({
            name,
            status: 0,
            role
        });
        setFeedbacks([...feedbacks]);

        
        // setFeedbacks(
        //     pre => pre.map((feedback, index) => {
        //     if (index == ind) {
        //         return {
        //         ...feedback,
        //         ReviewerNames: [
        //             ...feedback.ReviewerNames,
        //             { name: addP.rev.name, status: 0, role: addP.role }
        //         ]
        //         };
        //     }
        //     return feedback;
        // })
        setAP({
            rev: {
                name:"",
                email:""
            },
            role:""
        })
        uId.current = null

        toast.success('Participant added');
    }

    const AddPar = () => {
        if(addP.rev.name === "" || addP.role === "") {
            toast.warn("Make sure to complete the fields...")
            return;
        }
        document.querySelector("#addUser").requestSubmit();
        // resseting state
        document.body.style.overflow = "auto";
        setAddR(-1)
    }

    const EditParticipant = (index) => {
        document.body.style.overflow = "hidden";
        uId.current = index
        setAddR(index)
        // console.log(uId.current)
    }

    const selectRev = (ind) => {
        usersTable.current.style.visibility = "hidden"
        // setUId(ind);
        setAP(pre => ({
            ...pre,
            rev: {
                name: usersGotten[ind][USER.NAME] || "",
                email: usersGotten[ind][USER.EMAIL] || ""
            }
        }))
    }
    const selectRole = (ind) => {
        rolesTable.current.style.visibility = "hidden"
        setROpen(false)
        // setUId(ind);
        setAP(pre => ({
            ...pre,
            role: rolesDef[ind]
        }))
    }

    const openUserTable = () => {
        if(!isOpen){
            usersTable.current.style.visibility = "visible";
            rolesTable.current.style.visibility = "hidden";
            setOpen(true)
            setROpen(false)
        }else {
            usersTable.current.style.visibility = "hidden";
            setOpen(false)
        }
    }
    const openRoleTable = () => {
        if(!isROpen){
            rolesTable.current.style.visibility = "visible";
            usersTable.current.style.visibility = "hidden";
            setROpen(true)
            setOpen(false)
        }else {
            rolesTable.current.style.visibility = "hidden";
            setROpen(false)
        }
    }

    // form Data
    const handleForm = async (
        compInfo // obj: {
        // industry: string;
        // location: string;
        // logo: string;
        // }
    ) => {
        let elements = Object.entries(formData);
        let incomplete = elements.some(([key, value]) => value === "");

        const compIndustry = compInfo.industry.trim();
        const compLocation = compInfo.location.trim();

        if (!compIndustry.length || !compLocation.length) {
            toast.warn('Please fill out the fields correct')
            return
        };

        if (compInfo.logo.id === null) {
            toast.warn('Please upload company logo');
            return;
        }

        if (incomplete) {
            toast.warn("Carefully fill all the fields!");
            return false;
        }

        const response = await restApi('/auth/admins/company-setup', {
            body: {
                compIndustry,
                compLocation,
                compLogo: compInfo.logo.id,
            }
        }, toast, nav);
        if (!response) return;

        if (response.msg !== 'ok') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }
        
        toast.success("Thanks for your valueable time.");

        setTimeout(() => {
            setEssentials((pre)=>({
                ...pre,
                completeFormality: true
            }))        
        }, 1800);

    }

    return(
        <div className="dashboard_admin">
            {/* image or logo */}
            {        
                (essentials.Comp_logo) ? <img src={essentials.Comp_logo}/> : <i> <FaBuilding /> </i>
            }
            {/* admin greetings */}
            <h2 style={{marginBottom:"15px"}}>Hey {(essentials.Admin_name) ? essentials.Admin_name + "," : "loading..."}</h2>
            {/* no formal info */}
            {
                (!(essentials.completeFormality)) && (
                    <>
                    <p style={{fontWeight:"bold", display:"flex", alignItems:"center", color:"var(--warning)"}}><FaGear style={{marginRight:"7px"}}/>  Kindly fill following fields before starting...</p>
                    <form className="formality_check" onSubmit={(e) => {
                        e.preventDefault();
                        handleForm(formData);
                    }}>
                        <h3>Add Additional Information</h3>
                        {/* industry */}
                        <div>
                            <label>Industry</label>
                            <input className="put" value={formData.industry} onChange={handleChange} onClick={()=>setdrop(!drop)} placeholder="Choose industry..." readOnly/>
                            {
                                (drop) && (
                                    <ul>
                                        {
                                            industry.map((item, index)=>(
                                                <li key={index} onClick={()=>handleSelect(item)}>{item}</li>
                                            ))
                                        }
                                    </ul>
                                )
                            }
                        </div>
                        {/* location */}
                        <div>
                            <label>Location</label>
                            <input value={formData.location} name="location" onChange={handleChange} placeholder="Enter proper location..."/>
                        </div>
                        {/* logo */}
                        <label style={{marginTop: "25px"}}>Company Logo</label>
                        <div onClick={triggerFileInput} onDragOver={(e)=> e.preventDefault()}  onDrop={handleFileDrag} className="logoPic">
                        <input onChange={handleFileSelect} type="file" accept="image/*" name="logo"/>
                        <p className="logoInfo">Drop your company logo or click here to upload</p>
                            {
                                (formData.logo.id !== null) ? <i>{formData.logo.name}</i> : <b>No file chosen</b>
                            }
                        </div>
                        <button type="submit">Add info</button>
                    </form>
                    </>
                )
            }

            {/* formal info gotten */}
            {
                (essentials.completeFormality && !feedbacks.length) && (
                    <div className="no-feedback">There is no feedback rounds to display! Add feedback now.</div>
                )
            }

            {/* feedback gotten */
                (essentials.completeFormality && feedbacks.length > 0) && (
                    <div className="feedbacks-progress">
                        <h3>Feedback Progress</h3>
                        
                        {/* sample divs */}
                        {/* <section className="feed-box" style={(indexOpen==0) ? {border:"2px solid black"}: {}}>
                            <div className="main-head" onClick={()=>Caraoxel(0)}>Round 1</div>
                            {
                                (indexOpen===0) && (
                                <div className="cmdes">
                                <div className="classic-feeds">

                                <div> <b>ReviewedName:</b> <p>{feedbacks[0].ReviewedName}</p> </div>
                                
                                <div> <b>ReviewerName: </b>                              
                                <div> <p>{feedbacks[0].ReviewerNames[0].name}  ({feedbacks[0].ReviewerNames[0].role})</p> <p>{(feedbacks[0].ReviewerNames[0].status===0)?"Not Started":(feedbacks[0].ReviewerNames[0].status===1)?"In Progress":"Completed"}</p> </div>
                                <div> <p>{feedbacks[0].ReviewerNames[1].name}  ({feedbacks[0].ReviewerNames[1].role})</p> <p>{(feedbacks[0].ReviewerNames[1].status)}</p> </div>
                                <div> <p>{feedbacks[0].ReviewerNames[2].name}  ({feedbacks[0].ReviewerNames[2].role})</p> <p>{(feedbacks[0].ReviewerNames[1].status)}</p> </div>
                                </div>

                                <div>
                                    <p className="bluring">2 out of 4 feedbacks are completed</p> <p className="deadline"><b>Deadline:</b> {feedbacks[0].deadline}</p>
                                </div>

                                <div className="edit-participants">
                                <button className="op-btn">Edit Participants</button>
                                </div>

                                </div>
                                </div> )
                            }
                        </section>
                        <section className="feed-box">
                            <div className="main-head" onClick={()=>Caraoxel(1)}>Round 2</div>
                            {
                                (indexOpen===1) && (
                                <div className="cmdes">
                                <div className="classic-feeds">

                                <div> <b>ReviewedName:</b> <p>{feedbacks[0].ReviewedName}</p> </div>
                                
                                <div> <b>ReviewerName: </b>                              
                                <div> <p>{feedbacks[0].ReviewerNames[0].name}  ({feedbacks[0].ReviewerNames[0].role})</p> <p>{(feedbacks[0].ReviewerNames[0].status===0)?"Not Started":(feedbacks[0].ReviewerNames[0].status===1)?"In Progress":"Completed"}</p> </div>
                                <div> <p>{feedbacks[0].ReviewerNames[1].name}  ({feedbacks[0].ReviewerNames[1].role})</p> <p>{(feedbacks[0].ReviewerNames[1].status)}</p> </div>
                                <div> <p>{feedbacks[0].ReviewerNames[2].name}  ({feedbacks[0].ReviewerNames[2].role})</p> <p>{(feedbacks[0].ReviewerNames[1].status)}</p> </div>
                                </div>

                                <div>
                                    <p className="bluring">2 out of 4 feedbacks are completed</p> <p className="deadline"><b>Deadline:</b> {feedbacks[0].deadline}</p>
                                </div>

                                <div className="edit-participants">
                                <button className="op-btn">Edit Participants</button>
                                </div>

                                </div>
                                </div> )
                            }
                        </section>
                        <section className="feed-box">
                            <div className="main-head" onClick={()=>Caraoxel(3)}>Round 3</div>
                            {
                                (indexOpen===3) && (
                                <div className="cmdes">
                                <div className="classic-feeds">

                                <div> <b>ReviewedName:</b> <p>{feedbacks[0].ReviewedName}</p> </div>
                                
                                <div> <b>ReviewerName: </b>                              
                                <div> <p>{feedbacks[0].ReviewerNames[0].name}  ({feedbacks[0].ReviewerNames[0].role})</p> <p>{(feedbacks[0].ReviewerNames[0].status===0)?"Not Started":(feedbacks[0].ReviewerNames[0].status===1)?"In Progress":"Completed"}</p> </div>
                                <div> <p>{feedbacks[0].ReviewerNames[1].name}  ({feedbacks[0].ReviewerNames[1].role})</p> <p>{(feedbacks[0].ReviewerNames[1].status)}</p> </div>
                                <div> <p>{feedbacks[0].ReviewerNames[2].name}  ({feedbacks[0].ReviewerNames[2].role})</p> <p>{(feedbacks[0].ReviewerNames[1].status)}</p> </div>
                                </div>

                                <div>
                                    <p className="bluring">2 out of 4 feedbacks are completed</p> <p className="deadline"><b>Deadline:</b> {feedbacks[0].deadline}</p>
                                </div>

                                <div className="edit-participants">
                                <button className="op-btn">Edit Participants</button>
                                </div>

                                </div>
                                </div> )
                            }
                        </section> */}

                        {/* programmatically shown feedbacks */}
                        {
                            feedbacks.map((item, index)=> {
                                let completedfeeds = 0;
                                const fullData = item.ReviewedName !== null;
                                fullData && item.ReviewerNames.forEach(items => {
                                    if(items.status === STATUS.COMPLETED) completedfeeds++;
                                });
                                if (item.selffed === STATUS.COMPLETED) completedfeeds += 1;
                                const total = fullData ? item.ReviewerNames.length + (item.selffed !== -1 ? 1 : 0) : 0 /*plus one for self feedback*/

                                return(
                                <section key={index} className="feed-box" style={(indexOpen==index) ? {border:"2px solid black"}: {}}>
                                    <div className="main-head" onClick={()=>Caraoxel(index)}>Round {index+1}</div>
                                    {
                                    (indexOpen===index && fullData) && (
                                        <div className="cmdes">
                                        <div className="classic-feeds">

                                        <div>
                                            <div> <b>Reviewed Name:</b> <p>{item.ReviewedName}</p></div>  
                                            <div>
                                                {item.selffed !== -1 && (
                                                    <p className={(item.selffed===STATUS.NOT_STARTED)?"alert":(item.selffed===STATUS.IN_PROGRESS)?"warn":"comp"}>{(item.selffed===STATUS.NOT_STARTED)?"Not Started":(item.selffed===STATUS.IN_PROGRESS)?"In Progress":"Completed"}</p>
                                                )}
                                            </div> 
                                        </div>
                                        
                                        <div> <b>Reviewer Names: </b>    
                                        {
                                            item.ReviewerNames.map((subitem, subind)=>(
                                            <div key={subind}> <p>{subitem.name}  ({subitem.role})</p> <p className={(subitem.status===0)?"alert":(subitem.status===1)?"warn":"comp"}>{(subitem.status===STATUS.NOT_STARTED)?"Not Started":(subitem.status===STATUS.IN_PROGRESS)?"In Progress":"Completed"}</p> </div>
                                            ))
                                        }                                
                                        </div>

                                        <div>
                                            <p className="bluring">{completedfeeds} out of {total} feedbacks are completed</p> <p className="deadline"><b>Deadline</b>: {item.deadline}</p>
                                        </div>

                                        <div className="edit-participants">
                                        <button onClick={()=>EditParticipant(index)} className="op-btn">Add Participants</button>
                                        </div>

                                        </div>
                                        </div>
                                    )
                                    }
                                </section>
                                )
                            })
                        }
                    </div>
                )
            }

            {/* other option */
                (essentials.completeFormality) && (
                    <>
                    <button onClick={()=>Redirect("viewuser")} className="op-btn" style={{marginTop: "25px"}}>View users</button>
                    {
                        (feedbacks.length > 0) ? <h2 className="detailing">Add more feedback rounds!</h2> : <h2 className="detailing">Add feedback round!</h2>
                    }
                    <button onClick={()=>Redirect("addnow")} className="op-btn">Add now</button>
                    </>
                )
            }

            {
                (isReqAdd !== -1)  && (
                    <div className="backdialogue">
                        <div className="opendialogue">
                            <button onClick={resetDialogue} className="navBtn">Cancel</button>
                            <h2 style={{textAlign:"center", color:"var(--textColor)", margin:"15px 7px"}}>Add Participants</h2>
                            <form id="addUser" onSubmit={(e) => {
                                    e.preventDefault();
                                    const target = feedbacks[isReqAdd];
                                    CapturePart(
                                        target.id,
                                        addP.rev.name,
                                        addP.rev.email,
                                        addP.role
                                    );
                                }}>
                                <div>
                                    <label>Participant</label>
                                    <input readOnly onClick={openUserTable} value={addP.rev.name} style={{cursor:"pointer"}} placeholder="select participant you want to add"/>
                                    {/* participants */}
                                    <div className="User_Name">
                                        <div ref={usersTable} style={{marginTop:"0px"}} className="list">
                                        <div>
                                        <ul style={{maxHeight:"75px"}}>
                                        {
                                            usersGotten.map((item, ind)=> {
                                                const recordFound = feedbacks[isReqAdd].ReviewerNames.find(
                                                    data => data.email === item[USER.EMAIL]
                                                ) !== undefined;

                                                const selfUser = feedbacks[isReqAdd].selffed !== -1
                                                    && feedbacks[isReqAdd].targetUserEmail === item[USER.EMAIL];
                                                
                                                if (!recordFound && !selfUser) return (

                                                    <li onClick={()=>selectRev(ind)} key={ind}>
                                                        <p>{item[USER.NAME]}</p>
                                                        <p>{item[USER.EMAIL]}</p>
                                                    </li>
                                                );

                                                // return (<></>);
                                            })
                                        }
                                        </ul>
                                        <div>
                                            Add users, if doesn't exist
                                            <button onClick={(e)=>{ nav("/admin/view-users"); e.preventDefault();}} className="nav_btn">Add Users</button>
                                        </div>
                                    </div>

                                </div>
                                    </div>
                                </div>
                                <div>
                                    <label>Role</label>
                                    <input readOnly value={addP.role} onClick={openRoleTable} style={{cursor:"pointer"}} placeholder="what's thier relation with target user"/>
                                    {/* roles */}
                                    <div className="User_Name">
                                        <div ref={rolesTable} style={{marginTop:"0px"}} className="list">
                                        <div>
                                        <ul style={{maxHeight:"75px"}}>
                                        {
                                            rolesDef.map((item, ind)=>(
                                                <li onClick={()=>selectRole(ind)} key={ind}>
                                                    {item}
                                                </li>
                                            ))
                                        }
                                        </ul>
                                        </div>

                                    </div>
                                </div>
                                </div>
                                <button style={{marginLeft: "auto", width:"max-content"}} className="navBtn" onClick={AddPar} type="button">Add Participant</button>
                            </form>
                        </div>
                    </div>
                )
            }
        </div>
    )
}