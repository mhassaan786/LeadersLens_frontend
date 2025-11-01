import "../CombinedCSS/admin/ViewUsers.css";
import "../CombinedCSS/admin/dialogues.css"

import { useEffect, useState } from "react"
import { FaBuilding } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ViewUser(){

const [essentialInfo, setEssentials] = useState([]);
const [feedbacks, setfeedbacks] = useState([])
const [users, setusers] = useState([])
const [dialogue, setDialogue] = useState({
    purpose: "",
    index: "" /*for edit*/,
    isopen: false
});

let nav = useNavigate();

// data retrieval
useEffect(()=>{

// sample data
    let data = {
        Admin_name: "Ashraf",
        Comp_logo: null,
    }
    setEssentials(data);

    let users = [
        {id: 1, name: "Muhammad Hassaan", email:"mhassaan1234@gmail.com"},
        {id: 2, name: "Syed Bilal Alam", email:"syedbilal22@gmail.com"},
        {id: 3, name: "Muhammad Shiekh", email:"sheikh99@gmail.com"},
    ]
    setusers(users);
}, [])

// feedbacks recieve
useEffect(()=>{
    let feeds = [
        "A", "B", 1, 2 /* shows some feedback */
    ]
    setfeedbacks(feeds)

}, [])

const openDialog = (pur, ind) => {
    // first setting essentials data
    setDialogue({
        purpose: pur,
        index: ind,
        isopen: true
    })
document.body.style.overflow = "hidden";
}


// reset
const resetDialogue = () => {
    setDialogue({
        purpose: "",
        index:"",
        isopen: false
    })
document.body.style.overflow = "auto";
}
// editing / adding
const AddingUsers = (e) => {
    e.preventDefault();
    alert("Added");
    resetDialogue();
}
const EditingUser = (e) => {
    e.preventDefault();
    alert("Edited");
    resetDialogue();
}

const AddEdit = () => {
    if(dialogue.purpose=="add") {document.querySelector("#adduser").requestSubmit()}
    if(dialogue.purpose=="edit") {document.querySelector("#edituser").requestSubmit()}
}

// delete
const DelUsers = (ind) => {
    let con = window.confirm(`Are you sure to delete ${users[ind].name}`)
    if(con) {
        setusers(users.filter((_, i) => i != ind))
    }else {return false}
}
    return(
        <div className="view-users">
                        {/* image or logo */}
                        {        
                            (essentialInfo.Comp_logo) ? <img src={essentialInfo.Comp_logo}/> : <i> <FaBuilding /> </i>
                        }

                        {/* admin greetings */}
                        <h2>Hey {(essentialInfo.Admin_name) ? essentialInfo.Admin_name + "," : "loading..."}</h2>
                        
                        {
                        // users
                        (users.length) ? (
                        <div className="companyusers">
                            <h2>Users</h2>
                            <ul>
                                {
                                (users.length > 0) && users.map((item, index)=>(
                                <li>
                                    <div>
                                        <p>{item.name}</p>
                                        <p>{item.email}</p>
                                    </div>
                                    <div>
                                        <button style={{backgroundColor:"var(--success)"}} onClick={()=>openDialog("edit", index)}>Edit</button>
                                        <button style={{backgroundColor:"var(--danger"}} onClick={()=>DelUsers(index)}>Delete</button>
                                    </div>
                                </li>
                                ))           
                                }
                                {/* <li>
                                    <div>
                                        <p>Muhammad Sikandar</p>
                                        <p>mzik123@gmail.com</p>
                                    </div>
                                    <div>
                                        <button style={{backgroundColor:"var(--success)"}} onClick={()=>EditUsers()}>Edit</button>
                                        <button style={{backgroundColor:"var(--danger"}} onClick={()=>DelUsers()}>Delete</button>
                                    </div>
                                </li>
                                <li>
                                    <div>
                                        <p>Muhammad Sikandar Khan</p>
                                        <p>mzik123@gmail.com</p>
                                    </div>
                                    <div>
                                        <button style={{backgroundColor:"var(--success)"}} onClick={()=>EditUsers(1)}>Edit</button>
                                        <button style={{backgroundColor:"var(--danger)"}} onClick={()=>DelUsers(1)}>Delete</button>
                                    </div>
                                </li> */}
                            </ul>
                        </div>) : (
                            <div className="no-feedback">There is no display to show, add users now!</div>
                            )
                        }
                        {/* add more users */}
                        <button style={{backgroundColor: "var(--warning)"}} className="op-btn" onClick={()=>openDialog("add", "")}>Add Users</button>

                        {/* feedbacks */}
                        {
                        (feedbacks.length > 0) ? <h2 className="detailing">Add more feedback rounds!</h2> : <h2 className="detailing">Add feedback round!</h2>
                        }
                    <button className="op-btn">Add now</button>
        {/* opening dialogue box */}
        {
            (dialogue.isopen) && (
                <div className="backdialogue">
                <div className="opendialogue">
                    <button onClick={resetDialogue} className="navBtn">Back</button>
                    <h3>{(dialogue.purpose==="edit") ? ("Edit User") : ("Add User")}</h3>
                    {
                        (dialogue.purpose==="add") ? (
                        <div>
                        {/* if add case then */}
                        <form id="adduser" onSubmit={AddingUsers}>
                            <div>
                                <label htmlFor="username">User Name</label>
                                <input type="text" id="username" placeholder="type user name i.e jhon doe"/>
                            </div>
                            <div>
                                <label htmlFor="email">Email</label>
                                <input type="email" id="email" placeholder="type user email i.e jhondoe1234@gmail.com"/>
                            </div>
                        </form>
                        </div>
                        ) : (
                        <div>
                        {/* if edit case then */}
                        <form id="edituser" onSubmit={EditingUser}>
                            <div> 
                                <label htmlFor="username">User Name</label>
                                <input value={(dialogue.index!=="") ? users[dialogue.index].name : ""} type="text" id="username" placeholder="type user name i.e jhon doe"/>
                            </div>
                            <div>
                                <label htmlFor="email">Email</label>
                                <input value={(dialogue.index!=="") ? users[dialogue.index].email : ""} type="email" id="email" placeholder="type user email i.e jhondoe1234@gmail.com"/>
                            </div>
                        </form>
                        </div>
                        )
                    }

                    <button style={{marginLeft: "auto"}} className="navBtn" onClick={AddEdit} type="submit">
                        {(dialogue.purpose==="edit")? "Edit":"Add"}
                    </button>
                </div>
                </div>
            )
        }
        
        </div>
    )
} 