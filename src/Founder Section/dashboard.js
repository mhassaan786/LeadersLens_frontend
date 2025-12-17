import { BiPlus, BiQuestionMark, BiUser } from "react-icons/bi"

// importing css
import "../CombinedCSS/founder/founder.css"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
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

    return(
        <>
        <div className="nav_info">
            {/* lead info */}
            <div className="nav_box">
                <h3>Active Companies</h3>
                <h2>12</h2>
            </div>
            <div className="nav_box">
                <h3>Feedback in progress</h3>
                <h2>28</h2>
            </div>
            <div className="nav_box">
                <h3>Total Participant</h3>
                <h2>1,432</h2>
            </div>
            <div className="nav_box">
                <h3>Total Completions</h3>
                <h2>72%</h2>
            </div>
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
                        <th>Company Admin</th>
                        <th>Round in progress</th>
                        <th>Participants</th>
                        <th>Completion %</th>
                        <th>Last login</th> 
                    </tr>
                </thead>              
                <tbody>
                    <tr>
                        <td>Samsung ORG</td>
                        <td>Ali khan</td>
                        <td>148</td>
                        <td>148</td>
                        <td>85%</td>
                        <td>05-Aug-25</td>
                    </tr>
                    <tr>
                        <td>Samsung ORG</td>
                        <td>Ali khan</td>
                        <td>148</td>
                        <td>148</td>
                        <td>85%</td>
                        <td>05-Aug-25</td>
                    </tr>
                </tbody>
            </table>
            </div>
        </div>

        {/* nav_btns_got */}
        <div className="btns_info">
            <button onClick={viewpage}>View</button>
            <button>Generate Individual Reports</button>
            <button>Generate Collective Reports</button>
        </div>
        </>
    )
}