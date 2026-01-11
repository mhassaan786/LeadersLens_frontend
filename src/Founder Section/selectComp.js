
import { toast } from "react-toastify";
import { isArray } from "chart.js/helpers";
import { BiArrowBack } from "react-icons/bi"
import { useNavigate } from "react-router-dom"
import { useContext, useEffect, useState } from "react";
import { ERRORS } from "../ext_components/env";
import { GlobalContext } from "../ext_components/global_context";

import "../CombinedCSS/founder/btn_classic.css"

export default function SelectionCompany() {
    
    const navs = useNavigate()
    
    const [regComp, setregcomps] = useState([]);
    const { restApi } = useContext(GlobalContext);

    // fetching fake data;
    // data model [ [comp1_id, comp1_name], [comp2_id, comp2_name], ...  ]
    useEffect(()=>{
        // const data = [
        //     [1234, "Samsung ORG"],
        //     [5678, "XYZ Global"]
        // ]
        // setregcomps(data)
        (async () => {
            const response = await restApi.fetch('/auth/founders/get/formal-company-list', {});
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.companyList
            // response.next
            // respose.companyList ENUM
            const COMPANIES = {
                ID: 0,
                NAME: 1
            }
            // ===ResponseType===

            setregcomps(response.companyList.map(data => [data[COMPANIES.ID], data[COMPANIES.NAME]]));
            
        })();
    }, [])

    // redirecting to the questions
    const redirect = (comp_id) => {
    let comp_get, gotten_index;
        for(let i = 0; i < regComp.length; i++){
            comp_get = regComp[i].includes(comp_id)
            if(comp_get){gotten_index = i; break}
        }
        comp_get = regComp[gotten_index]
        navs("/founder/questionsroom", {state: {reg_comp: comp_get}})
    }

    return(
        <div className="choose-comp">
            <h2>Choose Company</h2>
            <p>Please choose company (client) first, for which you want to customize the questions</p>

            {/* listing panels */}
            <h4>Companies</h4>
            {
                (regComp.length === 0 || !isArray(regComp)) && (
                    <h2 style={{margin: "75px 0px"}}>There is no company to display.</h2>
                )
            }
            {
             (regComp.length > 0) && (
                <ul className="panel-for-question" style={{marginBottom:"75px"}}>
                {
                        regComp?.map((item, i)=>(
                        <li>
                            <p>{i + 1} {item[1]}</p>
                            <button onClick={()=> redirect(item[0])}>Let's Go</button>
                        </li>
                        ))
                }
                </ul>)
            }
            
            <div className="makeBtn">
            <button className="back-dash" onClick={()=>navs("/founder", {replace: true})}>
                    <BiArrowBack style={{margin:"15px"}}/>
                    <p>Back to Dashboard</p>                
            </button>
            </div>
        </div>
    )
}