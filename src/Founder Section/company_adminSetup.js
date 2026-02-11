import { useNavigate, useLocation } from "react-router-dom"
import { useState, useRef, useEffect, useContext } from "react";
import { BiArrowBack, BiCaretDownCircle } from "react-icons/bi";
import { toast } from "react-toastify";
import { ERRORS } from "../ext_components/env";
import { GlobalContext } from "../ext_components/global_context";

// --ENUMS--
const COMPANY_PARAM = {
    ID: 0,
    NAME: 1,
    STATUS: 2,
    ADMINS: 3
}
const ADMINS = {
    NAME: 0,
    EMAIL: 1
}

export default function CompanySetup() {

    const navs = useNavigate()
    const loc = useLocation()

    // styling and other
    const [OpenBox, setBox] = useState(-1)
    const [opendialog, setdialog] = useState(false)

    // datae
    const [companyData, setCompData] = useState([])         //companies data from backend
    const [mode, setMode] = useState(loc.state?.tab || "add")    //add - New Company, manage - Manage Company
    const [adminData, setAdminData] = useState({
            org_name: '', org_loc: '', admin_name: '', admin_email: ''
        });
    const [dataRec, setRec] = useState({
            admin_name: '', admin_email: ''
        })

    // validations
    const [error, setError] = useState('')
    const [manage_error, setmer] = useState('')
    const [fetchingInd, setFInd] = useState(-1)   

    const ref1 = useRef(null)
    const ref2 = useRef(null)
    const { restApi } = useContext(GlobalContext);

    // useEffect(()=>{
    // data model for comp data
    /* [
            {org_name: '', 
            admins: [
                [id, name, email]
            ],
            status: ''
            }
        ]
        */
        // const data_comp = [
        //     {org_name: "Samsung ORG",
        //     admins: [
        //             ["0X1ff", "Ali Zubair Khan", "alizubairkhan1234@gmail.com"]
        //         ],
        //         status: 1
        //     },
        //     {org_name: "XYZ Global",
        //     admins: [
        //             ["0X1dd", "Ali Muhammad Umer", "umerali333@yahoo.com"]
        //         ],
        //         status: 1
        //     },
        //     {org_name: "ABC Head office",
        //     admins: [
        //             ["0X3cd", "Faisal Rasheed", "frasheed9@hotmail.com"]
        //         ],
        //         status: 0
        //     },
        // ]
        // setCompData(data_comp)
    // }, []);

    useEffect(() => {
        (async () => {
            if (mode !== 'manage' || companyData.length) return;
            const response = await restApi.fetch('/auth/founders/get/company-management-list', {});
            if (!response) return;
            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.list
            // response.nextPage
            // ===ResponseType===

            // Feeding companies information
            setCompData(response.list.map(data => ({
                org_name: data[COMPANY_PARAM.NAME],
                org_id: data[COMPANY_PARAM.ID],
                admins: data[COMPANY_PARAM.ADMINS].map(adminInfo => [
                    '0X1ff', adminInfo[ADMINS.NAME], adminInfo[ADMINS.EMAIL]
                ]),
                status: data[COMPANY_PARAM.STATUS] ? 1 : 0
            })));
        })();

    }, [mode, companyData.length, restApi]);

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

    // function for add admin data
    const handlingAdminData = (e) => {
        let {name, value} = e.target
        setAdminData(pre => ({
            ...pre,
            [name]: value
        }))
    }

    // fields reset
    const Resetfield = () => {
        setAdminData({org_name: '', org_loc: '', admin_name: '', admin_email: ''})
        setError('')
    }
    const SetupNewComp = (adminFormData = {
        org_name: '',
        org_loc: '',
        admin_name: ''
    }) => {
        let vch = false;

        const nameRegex = /^[A-Za-z]+( [A-Za-z]+)*$/
        let emailExist = false;
        
        companyData.forEach(element => {    
            let el = element['admins'][0];
            let e = el[2];
            if(e === adminFormData.admin_email) emailExist = true;
        });
        
        adminFormData.org_name = adminFormData.org_name.trim();
        adminFormData.org_loc = adminFormData.org_loc.trim();
        adminFormData.admin_name = adminFormData.admin_name.trim();

        // validation checks
        if(adminFormData.org_name.length < 3) {
            setError('Organization name length must be greater than 3 words')
            vch = true;
        }else if(adminFormData.admin_name.length < 4){
            setError('Admin name too short');
            vch = true;
        }else if(adminFormData.admin_name.length > 100) {
            setError('Admin name too long');
            vch = true;
        }else if(adminFormData.org_loc.length < 9){
            setError('Please specify organization location in detail');
            vch = true;
        }else if(emailExist){
            setError('This email already exists');
            vch = true;
        }else if( !nameRegex.test(adminFormData.admin_name) ){
            setError('Please enter appropriate admin name');
            vch = true;
        }

        if(!vch) {
            (async () => {

                // call function here to connect with database
                const response = await restApi.fetch('/auth/founders/add-company', {
                    body: {
                        adminName: adminFormData.admin_name,
                        adminEmail: adminFormData.admin_email,
                        orgName: adminFormData.org_name,
                        orgLocation: adminFormData.org_loc
                    }
                });
                if (!response) return;

                if (response.msg === 'success')
                    toast.success("Company Setup Successfully!")
                else
                    toast.error(ERRORS.CNT_DEV);
                
                // Handing over control back to frontend
                Resetfield();
            })();
        }else {
            return;
        }

    }

    // manage comp
    const AdminBox = (index) => {
        if(index !== OpenBox) {
            setBox(index)
        }else {
            setBox(-1)
        }
    }
    const reset = () => {
        setmer('')
        setdialog('')
        setRec({
            admin_name: '', admin_email: ''
        })
        document.body.style.overflow = "auto"
    }
    const handleInp = (e) => {
        let {name, value} = e.target
        setRec(pre => ({
            ...pre,
            [name]: value
        }))
    }
    const FormSubmit = () => {
        document.querySelector("#manage-admin").requestSubmit()
    }
    const CustomizeAdmin = (newAdminData) => {
        const nameRegex = /^[A-Za-z]+( [A-Za-z]+)*$/
        let emailExist = false;
        let vch = false;

        companyData.forEach(element => {            
            let el = element['admins'][0];
            let e = el[2]

            if(e === newAdminData.admin_email) {
                emailExist = true;            
            }
        });

        newAdminData.admin_name = newAdminData.admin_name.trim();

        // validation checks
        if(!nameRegex.test(newAdminData.admin_name)) {
            setmer("Admin name must be appropriate")
            vch = true;
        }else if(newAdminData.admin_name.length < 4){
            setmer("Admin name must contain at least 5 words")
            vch = true;
        }else if(emailExist){
            setmer('This email already exists')
            vch = true;
        }

        if(!vch) {
            // call function here to connect with database
            (async () => {

                const response = await restApi.fetch('/auth/founders/add-another-admin', {
                    body: {
                        name: newAdminData.admin_name,
                        email: newAdminData.admin_email,
                        companyId: companyData[fetchingInd].org_id
                    }
                });
                if (!response) return;

                if (response.msg === 'success') {
                    // adding to list
                    setCompData(pre => 
                        pre.map((com, ind) => 
                            fetchingInd === ind ?
                            {
                                ...com,
                                admins: [...com.admins, ["", newAdminData.admin_name, newAdminData.admin_email]]
                            } : com
                        )
                    )
                    toast.success("Admin Added Succesfully!");
                }
                else{
                    toast.error(ERRORS.CNT_DEV);
                }
                
                reset();
            })();
            
        }else {
            return;
        }
    }
    const addingAdmin = (id) => {
        setdialog(true)
        setFInd(id)
        document.body.style.overflow = "hidden"
    }
    const StatusChange = async (orgId, orgName, statusgot) => {
        
        const newDisplayStatus = statusgot ? "Inactivate" : "Activate";
        const newStatus = statusgot ? 'INACTIVE' : 'ACTIVE';
        const dec = window.confirm(`Are you sure to ${newDisplayStatus} ${orgName}`);
        if (!dec) return;
        if (!orgId) return;
        const response = await restApi.fetch('/auth/founders/update-company-status', {
            body: {
                companyId: orgId,
                status: newStatus
            }
        });
        if (!response) return;

        if (response.msg !== 'success') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }

        let ind = 0;
        for (let i = 0; i < companyData.length; i++) {
            if(companyData[i].org_name === orgName){
                ind = i;
                break;
            }
        }
        setCompData(pre => 
            pre.map((item, index)=>
            index === ind ?
                {...item, status: !statusgot}
                : item 
            )
        );

        // Sending sucess response
        toast.success('Status updated');
    }

    return(
        <section className="comp_setup">
            {/* panels */}
            <div className="panels" style={{marginBottom:"75px"}}>
                <div className="main-handler">
                    <h4 ref={ref1} onClick={()=>panelLike(1)} className={(mode==="add" ? "slider" : "")}>New Company Setup</h4>
                    <h4 ref={ref2} onClick={()=>panelLike(2)} className={(mode==="manage" ? "slider" : "")}>Company Management</h4>
                </div>
                <div className="rend-handler">
                {/* add company */}
                {
                    (mode === "add") &&
                    <div className="add-comp">
                        <p style={{margin:"15px 7px", color:"var(--danger)", width:"100%"}}>{error}</p>
                        {/* form */}
                        <form id="admindata" onSubmit={(e) => {
                                e.preventDefault();
                                SetupNewComp(adminData);
                            }}>
                            <div>
                                <label htmlFor="org-name">Organization Name</label>
                                <input required id="org-name" name="org_name" type="text" value={adminData.org_name} onChange={handlingAdminData} placeholder="Enter Organization's name"/>
                            </div>
                            <div>
                                <label htmlFor="location">Location</label>
                                <input required id="location" name="org_loc" value={adminData.org_loc} onChange={handlingAdminData} type="text" placeholder="Enter Country / City / Branch..."/>
                            </div>
                            <div>
                                <label htmlFor="admin-name">Admin Name</label>
                                <input required id="admin-name" name="admin_name" value={adminData.admin_name} onChange={handlingAdminData} type="text" placeholder="Enter Admin's name"/>
                            </div>
                            <div>
                                <label htmlFor="admin-email">Admin Email</label>
                                <input required id="admin-email" name="admin_email" value={adminData.admin_email} onChange={handlingAdminData} type="email" placeholder="Enter Admin's email"/>
                            </div>
                        </form>
                        {/* btn for ok, reset */}
                        <div>
                            <button onClick={()=>document.querySelector("#admindata").requestSubmit()}>Ok</button>
                            <button onClick={Resetfield}>Reset</button>
                        </div>
                    </div>
                }
                
                {/* manage company */}
                {
                    (mode === "manage") &&
                    <div className="manage-comp">

                    <ul>
                    {
                        (companyData.length === 0) ? (
                            <p style={{textAlign:"center"}}>There is no company data to display!</p>
                        ) : (
                            companyData.map((item, index)=>(
                                <li key={index}>
                                    {/* content */}
                                    <div className="manage-cont">
                                        <p>{index + 1}. {item.org_name}</p>
                                        <p onClick={()=>StatusChange(item.org_id, item.org_name, item.status)} className={(item.status) ? "active" : "inactive"}>{(item.status) ? "Active" : "Inactive"}</p>
                                        <button onClick={() => {
                                            
                                            return AdminBox(index);
                                        }}> <BiCaretDownCircle /> </button>
                                    </div>
                                    {/* box for admins */}
                                    {
                                        (OpenBox === index) && (
                                        <div className="admin-displayer">
                                        <ul>
                                            {
                                                (item.admins.length > 0) && (
                                                    item.admins.map((subitem, subindex)=> (
                                                        <li key={subindex}>
                                                            <p> {subitem[1]} </p> <p>{subitem[2]}</p>
                                                        </li>
                                                    ))
                                                )
                                            }
                                        </ul>
                                        <button onClick={()=>addingAdmin(index)}>Add Another Admin</button>
                                    </div>
                                    )
                            }
                                </li>
                            ))
                        )
                    }
                    </ul>

                    </div>
                }
                </div>
            </div>

        {/* dialogue box */}
                {
            (opendialog) && (
                <div className="dialogue_box">
                    <div className="container">
                        <div className="content">
                            <h2>Add Another Admin</h2>
                            {
                                (manage_error) && <p style={{textAlign:"center", margin:"7px auto", color:"var(--danger)"}}>{manage_error}</p>
                            }
                            <form id="manage-admin" onSubmit={(e) => {
                                e.preventDefault();
                                CustomizeAdmin(dataRec);
                            }}>
                                <label htmlFor="name">Admin Name</label>
                                <input id="name" name="admin_name" type="text" onChange={handleInp} value={dataRec.admin_name} placeholder="Enter Admin Name"/>
                                <label htmlFor="email">Admin Email</label>
                                <input id="email" required name="admin_email" type="email" onChange={handleInp} value={dataRec.admin_email} placeholder="Enter Admin Email"/>
                                <div className="cus-btn">
                                    <button onClick={FormSubmit}>Add Admin</button>                                    
                                    <button onClick={reset}>Cancel</button>
                                </div>
                    </form>
                </div>
            </div>
                </div>
        )   }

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