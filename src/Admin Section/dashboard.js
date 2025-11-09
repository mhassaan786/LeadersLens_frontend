import "../CombinedCSS/admin/Admin.css"
import { useEffect, useRef, useState } from "react";
import { FaBuilding } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const nav = useNavigate();
// for styling & convienent
    const [drop, setdrop] = useState(false);
    const [indexOpen, setOpenByIndex] = useState(-1);
    const [isReqAdd, setAddR] = useState(-1);
    const usersTable = useRef(null)
    const rolesTable = useRef(null)

// toggler for opening 
const Caraoxel = (index) => {
    if(index === indexOpen) {setOpenByIndex(-1)}
    else {setOpenByIndex(index)}
}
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
    const [rolesDef, setRoles] = useState([]);
    const [usersGotten, setUsersGot] = useState([]);
    const uId = useRef(null);
    const [essentials, setEssentials] = useState({});
    const [feedbacks, setFeedbacks] = useState([]);
    const [fetchAdmin, setfetchAdmin] = useState([]);
    const [industry, setIndustry] = useState([]);
    const [formData, setForm] = useState({
        industry: "",
        location: "",
        logo: ""
    });

// data retrieve
useEffect(()=>{

    let essentialInfo = {
        Admin_name: "Ashraf",
        Comp_logo: null,
        completeFormality: true
    }
    setEssentials(essentialInfo);

    const sampleData = [
        {ReviewedName: "Zara Khan", ReviewerNames:[
            ["Maya Khan", "peer", 0],
            ["Ali Raza", "peer", 1],
            ["Mubashir Ahmed", "Leader", 2],
        ]},
        {ReviewedName: "Maya Khan", ReviewerNames:[
            ["Zara Khan", "peer", 0],
            ["Ali Raza", "peer", 0],
            ["Mubashir", "Leader", 1],
        ]}
    ]
setfetchAdmin(sampleData);

// industries
setIndustry([
"Information Technology (IT) & Software Development",
"Finance & Banking",
"Education & Training Services",
"Healthcare & Pharmaceuticals",
"Marketing, Advertising & Consulting",
])

// roles fetching
let localRoles = ["leader", "peer", "sub Ordinate"]
setRoles(localRoles);

// users gotten
let sampleUsersgotten = [
    [33, "Muhammad Khan Ali", "mkhAli@gmail.com"],
    [34, "Maham Khashaf", "mkhAli@gmail.com"],
    [35, "Javeria Masoor", "mkhAli@gmail.com"],
]
setUsersGot(sampleUsersgotten);
}, [])

// fetching sample data
useEffect(()=>{
    let Samplefeedbacks = [
        {id: 1, ReviewedName: "Muhammad Hassaan", selffeed: 2, deadline: "24-Aug-2025",
            ReviewerNames: [
            {name: "Syed Bilal Alam", status: 0, role: "peer"},
            {name: "Imran Khan", status: 1, role: "leader"},
            {name: "Hunain Khan", status: 2, role: "sub ordinate"},
        ]},
        {id: 2, ReviewedName: "Muhammad Ali", selffeed: 1, deadline: "14-jan-2026",
            ReviewerNames: [
            {name: "Syed Bilal Alam", status: 0, role: "peer"},
            {name: "Imran Khan", status: 2, role: "leader"},
            {name: "Hunain Khan", status: 2, role: "sub ordinate"},
        ]},
        {id: 3, ReviewedName: "Muhammad Kashif", selffeed: 0, deadline: "14-feb-2026",
            ReviewerNames: [
            {name: "Syed Bilal Alam", status: 0, role: "peer"},
            {name: "Imran Khan", status: 2, role: "leader"},
            {name: "Hunain Khan", status: 1, role: "sub ordinate"},
        ]}
    ];
    setFeedbacks(Samplefeedbacks);
}, [])

// functions for drop down
const handleSelect = (industry) => {
    setForm((pre)=>({
        ...pre,
        industry: industry
    }))
    setdrop(!drop)
}

const handleChange = (e) => {
    let {name, value} = e.target;
    setForm((pre)=>({
        ...pre,
        [name]: value
    }))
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
    function handleFileSelect(e){
        const file = e.target.files[0];
        if(file){
            setForm((pre)=> ({
                ...pre,
                logo: file
            }));
        }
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
const CapturePart = (e) => {
    e.preventDefault();
    let ind = uId.current;
  setFeedbacks(pre =>
    pre.map((feedback, index) => {
      if (index == ind) {
        return {
          ...feedback,
          ReviewerNames: [
            ...feedback.ReviewerNames,
            { name: addP.rev.name, status: 0, role: addP.role }
          ]
        };
      }
      return feedback;
    })
  );

setAP({
    rev: {
        name:"",
        email:""
    },
    role:""
})
uId.current = null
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
console.log(uId.current)
}

const selectRev = (ind) => {
    usersTable.current.style.visibility = "hidden"
    // setUId(ind);
    setAP(pre => ({
        ...pre,
        rev: {
            name: usersGotten[ind][1] || "",
            email: usersGotten[ind][2] || ""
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
const handleForm = (e) => {
    e.preventDefault();
    let elements = Object.entries(formData);
    let incomplete = elements.some(([key, value])=> value === "");

    if (incomplete) {
    toast.warn("Carefully fill all the fields!");
    return false;
    }else{
    toast.success("Thanks for your valueable time.");
    setTimeout(() => {
        setEssentials((pre)=>({
            ...pre,
            completeFormality: true
        }))        
    }, 1800);
    return true;
    }

}

    return(
        <div className="dashboard_admin">
            {/* image or logo */}
            {        
                (essentials.Comp_logo) ? <img src={essentials.Comp_logo}/> : <i> <FaBuilding /> </i>
            }
            {/* admin greetings */}
            <h2>Hey {(essentials.Admin_name) ? essentials.Admin_name + "," : "loading..."}</h2>
            {/* no formal info */}
            {
                (!(essentials.completeFormality)) && (
                    <>
                    <p style={{fontWeight:"bold", display:"flex", alignItems:"center", color:"var(--warning)"}}><FaGear style={{marginRight:"7px"}}/>  Kindly fill following fields before starting...</p>
                    <form className="formality_check" onSubmit={handleForm}>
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
                                (formData.logo) ? <i>{formData.logo.name}</i> : <b>No file chosen</b>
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
                                item.ReviewerNames.forEach(items => {
                                    if(items.status === 2) {completedfeeds +=1}
                                });
                                if (item.selffeed === 2) {completedfeeds += 1}
                                let total = item.ReviewerNames.length + 1 /*plus one for self feedback*/

                            return(
                            <section key={index} className="feed-box" style={(indexOpen==index) ? {border:"2px solid black"}: {}}>
                                <div className="main-head" onClick={()=>Caraoxel(index)}>Round {index+1}</div>
                                {
                                (indexOpen===index) && (
                                <div className="cmdes">
                                <div className="classic-feeds">

                                <div>
                                    <div> <b>Reviewed Name:</b> <p>{item.ReviewedName}</p></div>  
                                    <div><p className={(item.selffeed===0)?"alert":(item.selffeed===1)?"warn":"comp"}>{(item.selffeed===0)?"Not Started":(item.selffeed===1)?"In Progress":"Completed"}</p></div> 
                                </div>
                                
                                <div> <b>Reviewer Names: </b>    
                                {
                                    item.ReviewerNames.map((subitem, subind)=>(
                                    <div key={subind}> <p>{subitem.name}  ({subitem.role})</p> <p className={(subitem.status===0)?"alert":(subitem.status===1)?"warn":"comp"}>{(subitem.status===0)?"Not Started":(subitem.status===1)?"In Progress":"Completed"}</p> </div>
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
                                </div>)
                                }
                            </section>
                            )}
                            )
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
                            <form id="addUser" onSubmit={CapturePart}>
                                <div>
                                    <label>Participant</label>
                                    <input readOnly onClick={openUserTable} value={addP.rev.name} style={{cursor:"pointer"}} placeholder="select participant you want to add"/>
                                    {/* participants */}
                                    <div className="User_Name">
                                        <div ref={usersTable} style={{marginTop:"0px"}} className="list">
                                        <div>
                                        <ul style={{maxHeight:"75px"}}>
                                        {
                                            usersGotten.map((item, ind)=>(
                                                <li onClick={()=>selectRev(ind)} key={ind}>
                                                    <p>{item[1]}</p>
                                                    <p>{item[2]}</p>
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
                            </form>
                            <button style={{marginLeft: "auto", width:"max-content"}} className="navBtn" onClick={AddPar} type="submit">Add Participant</button>
                        </div>
                    </div>
                )
            }
        </div>
    )
}