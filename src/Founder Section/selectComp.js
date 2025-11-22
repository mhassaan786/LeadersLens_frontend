
import { useNavigate } from "react-router-dom"
import { BiArrowBack } from "react-icons/bi"

import "../CombinedCSS/founder/btn_classic.css"

export default function SelectionCompany() {
    
const navs = useNavigate()

    return(
        <div className="choose-comp">
            <h2>Choose Company</h2>
            <p>Please choose company (client) first, for which you want to customize the questions</p>

            {/* listing panels */}

            <h4>Companies</h4>
            <ul className="panel-for-question">
                <li>
                    <p>1. Samsung ORG</p>
                    <button>Let's Go</button>
                </li>
                <li>
                    <p>2. XYZ Global</p>
                    <button>Let's Go</button>
                </li>
            </ul>

            <button className="back-dash" onClick={()=>navs("/founder", {replace: true})}>
                <BiArrowBack style={{margin:"15px"}}/>
                <p>Back to Dashboard</p>                
            </button>
        </div>
    )
}