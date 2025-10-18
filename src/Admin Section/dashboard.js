import "../CombinedCSS/Admin.css"
import { useEffect, useState } from "react";
import { FaBuilding, FaPlaceOfWorship } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { toast } from "react-toastify";

export default function Dashboard() {
// for styling
    const [drop, setdrop] = useState(false);

// states for data
    const [essentials, setEssentials] = useState({});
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
        completeFormality: false
    }
    setEssentials(essentialInfo);

    const sampleData = [
        {ReviewedName: "Zara Khan", ReviewerNames:[
            ["Maya Khan", "peer", 0],
            ["Ali Raza", "peer", 1],
            ["Mubashir Ahmed", "Manager", 2],
        ]},
        {ReviewedName: "Maya Khan", ReviewerNames:[
            ["Zara Khan", "peer", 0],
            ["Ali Raza", "peer", 0],
            ["Mubashir", "Manager", 1],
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
                <div>

                </div>
            }
        </div>
    )
}