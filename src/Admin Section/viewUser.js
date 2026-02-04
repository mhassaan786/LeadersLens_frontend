import "../CombinedCSS/admin/ViewUsers.css";
import "../CombinedCSS/admin/dialogues.css"

import { useEffect, useState, useRef } from "react"
import { FaBuilding } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ERRORS } from "../ext_components/env";
import { restApi } from "../ext_components/fetch";
import { BiArrowBack } from "react-icons/bi";

// enum
const EMPLOYEE = {
    NAME: 0,
    EMAIL: 1
}


export default function ViewUser(
    adminInfo   // obj: { name: string; formality: string; logo: string | null }
){
    const [essentialInfo, setEssentials] = useState([]);
    const [feedbacks, setfeedbacks] = useState([])
    const [users, setusers] = useState([
        // name: string,
        // email: string
    ]);
    const [dialogue, setDialogue] = useState({
        purpose: "",
        index: "" /*for edit*/,
        isopen: false
    });
    const [ErrorNoise, setErrorN] = useState("");
    // for add user
    const [addUser, setAddition] = useState({name: "", email:""});
    // for edit user
    const [editUser, setEdition] = useState({
        id: (dialogue.index!=="") ? users[dialogue.index].id : "",
        name: (dialogue.index!=="") ? users[dialogue.index].name : "",
        email:(dialogue.index!=="") ? users[dialogue.index].email : "",
    });
    const EditingUser = useRef(() => {});
    const DelUsers = useRef(() => {});
    
    let nav = useNavigate();

    // reseting old state
    const resetingState = () => {
        // for add user
    setAddition ({name: "", email:""});
        // for edit user
    setEdition ({
        id: (dialogue.index!=="") ? users[dialogue.index].id : "",
        name: (dialogue.index!=="") ? users[dialogue.index].name : "",
        email:(dialogue.index!=="") ? users[dialogue.index].email : "",
    });
    }

    // data retrieval
    useEffect(()=>{

        (async () => {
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

            setusers(response.list.map(data => ({
                name: data[EMPLOYEE.NAME],
                email: data[EMPLOYEE.EMAIL]
            })));
        })();
        
        setEssentials({
            Admin_name: adminInfo.name,
            Comp_logo: adminInfo.logo,
        });

        // let users = [
        //     {id: 1, name: "Muhammad Hassaan", email:"mhassaan1234@gmail.com"},
        //     {id: 2, name: "Syed Bilal Alam", email:"syedbilal22@gmail.com"},
        //     {id: 3, name: "Muhammad Shiekh", email:"sheikh99@gmail.com"},
        // ]
        // setusers(users);
    }, [])

    // feedbacks recieve
    useEffect(()=>{
        let feeds = [
            "A", "B", 1, 2 /* shows some feedback */
        ]
        setfeedbacks(feeds)

    }, [])

    // data input
    const DataInput = (event, purpose) => {

        /* for addition */
        if (purpose==="add") {
        let {name, value} = event.target;
        setAddition((pre)=>({
            ...pre,
            [name]: value
        }))
        }

        /* for edition */
        if (purpose==="edit") {
        let {name, value} = event.target;
        setEdition((pre)=>({
            ...pre,
            [name]: value
        }))
        }
        
    }

    const openDialog = (pur, ind) => {
        // first setting essentials data
        setDialogue({
            purpose: pur,
            index: ind,
            isopen: true
        })
        if(pur=="edit") {
            setEdition({
                id: ind,
                name: users[ind].name,
                email: users[ind].email
            })
        }
    document.body.style.overflow = "hidden";
    setErrorN("");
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
    const AddingUsers = async (
        formValues = {
            name: '',
            email: ''
        },
    ) => {
        // e.preventDefault();
        // alert("Added");

        const name = formValues.name.trim();
        const email = formValues.email.trim();

        // Validation checks
        if (!email.length || !name.length) {
            setErrorN("Kindly fill email and name fields!")
            return;
        }
        else if (name.length > 100) {
            setErrorN('User name too long');
            return;
        }
        else if (name.length < 4) {
            setErrorN('Name name too short');
            return;
        }
        setErrorN("");


            // adding new user
            const isExist = users.some(
                user => user.email.trim().toLowerCase() === addUser.email.trim().toLowerCase()
            );
            if(isExist) {
                toast.warn("Users already exist...")
                return;
            }

            // Connecting to the server
            const response = await restApi('/auth/admins/add-user', {
                body: {
                    name,
                    email
                }
            }, toast, nav);
            if (!response) return;
            
            // ===ResponseType===
            // response.msg: 'exists' | 'success'
            // ===ResponseType===

            if (response.msg === 'exists') {
                toast.warn("Users already exist...")
                return;
            }
            else if (response.msg !== 'success') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            
            setusers(pre => [...pre, { name: addUser.name, email: addUser.email} ]);
            resetDialogue();
            resetingState();
            toast.success('New user added to the company');
        // {


        // }

    }
    useEffect(() => {

        EditingUser.current = async () => {

            let isdiff = true;
            const name = editUser.name.trim();
            const email = editUser.email.trim().toLowerCase();

            if(name === users[editUser.id].name){
                setErrorN("You have not edit properly...");
                return;
            }
            else if (name.length > 100) {
                setErrorN('User name too long');
                return;
            }
            else if (name.length < 4) {
                setErrorN('User name too short');
                return;
            }
            // for (let i = 0; i < editUser.length; i++) {
            //     for (let j = 0; j < users.length; j++) {
            //         if( (email === users.email.trim()) || (editUser[i].name.trim() === users[i].name.trim()) ){
            //             setErrorN("You have not edit properly...")
            //             return;
            //         }        
            //     }
                
            // }

            if ((email === "") || (name === "") && isdiff) {
                setErrorN("Kindly fill email and name fields!")
                return ;
            }
            setErrorN("");
            const isExist = users.some(
                (user, index) => user.email.toLowerCase() === email && index !== editUser.id
            );

            if(isExist) {
                toast.info("No Edition happens!")
                return;
            }

            const response = await restApi('/auth/admins/edit-user', {
                body: {
                    name,                               // Updated name
                    email: users[editUser.id].email,    // Old email
                    newEmail: email                     // Updated email
                }
            }, toast, nav);
            if (!response) return;

            if (response.msg !== 'success') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }
            
            let Users_Array = [...users];
            Users_Array[editUser.id] = {id: editUser.id, name: editUser.name, email: editUser.email}
            setusers(Users_Array);
            
            resetDialogue();
            resetingState();

            // Sending success response
            toast.success('User information updated');
        }
    }, [editUser, users]);


    const AddEdit = () => {
        if(dialogue.purpose=="add") {document.querySelector("#adduser").requestSubmit()}
        if(dialogue.purpose=="edit") {document.querySelector("#edituser").requestSubmit()}
    }

    // delete
    useEffect(() => {
        DelUsers.current = async (ind) => {
            let con = window.confirm(`Are you sure to delete ${users[ind].name}`);
            if (!con) return;

            const response = await restApi('/auth/admins/remove-user', {
                body: {
                    email: users[ind].email
                }
            }, toast, nav);
            if (!response) return;

            if (response.msg !== 'success') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // Taking actions on frontend
            setusers(users.filter((_, i) => i != ind))
            toast.info('User removed');
        }
    }, [users]);

    return(
        <div className="view-users">
                        {/* image or logo */}
                        {        
                            (essentialInfo.Comp_logo) ? <img alt="company logo not found!" src={essentialInfo.Comp_logo}/> : <i> <FaBuilding /> </i>
                        }

                        <button className="nav_btn" style={{padding:"7px 15px", marginRight:"auto"}} onClick={()=> nav(-1)}> <BiArrowBack /> <b>Back</b> </button>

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
                                <li key={index}>
                                    <div>
                                        <p>{item.name}</p>
                                        <p>{item.email}</p>
                                    </div>
                                    <div>
                                        <button style={{backgroundColor:"var(--success)"}} onClick={()=>openDialog("edit", index)}>Edit</button>
                                        <button style={{backgroundColor:"var(--danger"}} onClick={()=>DelUsers.current(index)}>Delete</button>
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
                    <button onClick={()=>nav("/admin/add-rounds-one")} className="op-btn">Add now</button>
        {/* opening dialogue box */}
        {
            (dialogue.isopen) && (
                <div className="backdialogue">
                <div className="opendialogue">
                    <button onClick={resetDialogue} className="navBtn">Cancel</button>
                    <h3>{(dialogue.purpose==="edit") ? ("Edit User") : ("Add User")}</h3>
                    {
                        (dialogue.purpose==="add") ? (
                        <div>
                        {/* if add case then */}
                        <form id="adduser" onSubmit={(e) => {
                            e.preventDefault();
                            AddingUsers(addUser);
                        }}>
                            <p style={{color: "#00AFB9"}}>{ErrorNoise}</p>
                            <div>
                                <label htmlFor="username">User Name</label>
                                <input type="text" id="username" placeholder="type user name i.e jhon doe" onChange={(e)=>DataInput(e, "add")} value={addUser.name} name="name"/>
                            </div>
                            <div>
                                <label htmlFor="email">Email</label>
                                <input type="email" id="email" onChange={(e)=>DataInput(e, "add")} placeholder="type user email i.e jhondoe1234@gmail.com" value={addUser.email} name="email"/>
                            </div>
                        </form>
                        </div>
                        ) : (
                        <div>
                        {/* if edit case then */}
                        <form id="edituser" onSubmit={(e) => {
                                e.preventDefault();
                                EditingUser.current();
                            }}>
                            <p style={{color: "#00AFB9"}}>{ErrorNoise}</p>                            
                            <div> 
                                <label htmlFor="username">User Name</label>
                                <input onChange={(e)=>DataInput(e, "edit")} value={editUser.name} type="text" name="name" id="username" placeholder="type user name i.e jhon doe"/>
                            </div>
                            <div>
                                <label htmlFor="email">Email</label>
                                <input onChange={(e)=>DataInput(e, "edit")} value={editUser.email} type="email" name="email" id="email" placeholder="type user email i.e jhondoe1234@gmail.com"/>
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