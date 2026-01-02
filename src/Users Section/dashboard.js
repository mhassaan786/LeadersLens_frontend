import "../CombinedCSS/users/Dashboard_User.css"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";
import { restApi } from "../ext_components/fetch";
import { toast } from "react-toastify";
import { ERRORS } from "../ext_components/env";

// enum
const TASK = {
    ID: 0,
    USER_NAME: 1,
    STATUS: 2
}

export default function Dashboard() {

    // states for data
    const [userData, setUsersData] = useState({
        name: "loading...",
        status: false,
    })

    // records
    const [total, setTotal] = useState(0);
    const [comp, setComp] = useState(0);

    // large data for all records
    const [largeRec, setLargeRecs] = useState([]);

    const navigation = useNavigate();

    //data retrival
    useEffect(()=>{
        (async () => {
            await (async () => {
                const response = await restApi('/auth/users/get/name', {}, toast, navigation);
                if (!response) return;

                if (response.msg !== 'ok') {
                    toast.error(ERRORS.CNT_DEV);
                    return;
                }

                // ===ResponseType===
                // response.name: string
                // ===ResponseType===

                setUsersData({
                    name: response.name,
                    status: true
                });
            })();

            await (async () => {
                const response = await restApi('/auth/users/get/tasks', {
                    body: {
                        self: 1,
                        colleagues: 1,
                        team: 1,
                        completionStatus: true
                    }
                }, toast, navigation);
                if (!response) return;

                if (response.msg !== 'ok') {
                    toast.error(ERRORS.CNT_DEV);
                    return;
                }

                // ===ResponseType===
                // response.completion: { completed: number; total: number; }
                // response.tasks.self.list: [id: string, userName: string, status: number | enum][]
                // response.tasks.colleagues.list: [roundPublicId: string, userName: string, memberStatus: number | enum][]
                // response.tasks.team.list: [roundPublicId: string, userName: string, memberStatus: number | enum][]
                // ===ResponseType===

                const selfInfo = response.tasks.self.list[0];
                const selfReview = selfInfo !== undefined ? true : false;
                const collReview = response.tasks.colleagues.list.length ? true : false;
                const teamReview = response.tasks.team.list.length ? true : false;
                setLargeRecs([
                    {
                        selfData: userData,
                        status: selfReview ? selfInfo[TASK.STATUS] : 0,
                        require: selfReview
                    },
                    {
                        colleagues: response.tasks.colleagues.list.map(data => ({
                        name: data[TASK.USER_NAME],
                        status: data[TASK.STATUS]
                        })),
                        require: collReview
                    },
                    {
                        team: response.tasks.team.list.map(data => ({
                            name: data[TASK.USER_NAME],
                            status: data[TASK.STATUS]
                        })),
                        require: teamReview
                    },
                ]);
                setComp(response.completion.completed);
                setTotal(response.completion.total)
                //sample data
                // setUsersData({
                //     name: response.name,
                //     status: true
                // });
            })();
        })();
        
        // fake user data
        // setUsersData({
        //     name: "Zara Khan",
        //     status: true
        // })

        // [0] self, [1] collegues, [2] team
        // 0->get started | 1->continue | 2->completed

        // fake large data
        // const sampleData = [
        //     {selfData: userData, status: 0, require: true}, 
        //     {colleagues: [
        //         {name: "Leo Martinez", status: 0}, //c1
        //         {name: "Nia Brooks", status: 1}, //c2
        //         {name: "Ali Ashraf", status: 2}, //c3
        //     ], require: true},
        //     {team: [
        //         {name: "Elias Morgan", status: 0}, //t1
        //     ], require: true},
        // ]
        // setLargeRecs(sampleData); //sample data
    }, [])

    // at last calculating
    // useEffect(()=>{

    // largeRec.forEach(groups => {
    //     // self data
    //     if(groups.selfData){
    //         setTotal(total => ++total);
    //         if(groups.status === 2) setComp(comp => ++comp)
    //     }
    //     // collegues
    //     if(groups.colleagues){
    //         setTotal(total => total += groups.colleagues.length)
    //         setComp(comp => 
    //             comp += groups.colleagues.filter(c => c.status === 2 ).length
    //         )
    //     }
    //     // team
    //     if(groups.team){
    //         setTotal(total => total += groups.team.length)
    //         setComp(comp => 
    //             comp += groups.team.filter(c => c.status === 2 ).length
    //         )
    //     }
    // })

    // }, [largeRec])

    // utilizations
    const HandleQuiz = (reqData) => {
    navigation("./feedbackquestions", {state: {QuizData: {
        name: reqData.name,
        role: reqData.role,
    }}})
    }

    return (
        <main className="User_Dash">
            {/* name of the user */}
            <h1>
                {!(userData.status) ? userData.name : `Hey ${userData.name}`}
            </h1>
            {/* dynamically generated content */}
            <div className="info_sec">
                {/* self */}
                {
                    (largeRec[0]?.require) && (
                        
                    <div className="self_sec">
                    <h3>Self</h3>
                    <div>
                        <button  disabled={largeRec[0]?.status===2} className={largeRec[0]?.status === 2  && "comp_but"} onClick={()=>HandleQuiz({name: userData.name, role: "self"} )}>{largeRec[0]?.status===0 ? "Get Started" : (largeRec[0].status===1) ? "Continue" : "Completed"}</button>
                    </div>
                    </div>
                    )
                }
                {/* colleagues */}
                <div className="coll_sec">
                    {
                        (largeRec[1]?.require) && (<h3>Colleagues who have requested your feedback</h3>)
                    }
                    <ul>
                        {
                            (largeRec[1]?.require) && 
                            largeRec[1]?.colleagues.map((item, ind)=>{
                                let className, textName, btnText;
                                switch (item.status) {
                                    case 0:
                                        className = "alert";
                                        textName = "Not Started";
                                        btnText = "Get Started";
                                        break;
                                    case 1:
                                        className = "warn";
                                        textName = "In Progress";
                                        btnText = "Continue";
                                        break;
                                    case 2:
                                        className = "comp";
                                        textName = "Completed";
                                        btnText = "Completed";
                                        break;
                                
                                    default:
                                        className = "Not_Found";
                                        textName = "Not_Found";
                                        btnText = "Not_Found";
                                        break;
                                }
                                return(
                                <li key={ind}>
                                <p> {item.name} </p>
                                <p className={className}>{textName}</p>
                                <button className={item.status===2 && "comp_but"} disabled={item.status===2} onClick={()=>HandleQuiz({name: item.name, role: "peer"} )}>{btnText}</button>
                                </li>
                                )
                            })
                        }
                    </ul>
                </div>
                {/* team */}
                <div className="team_sec">
                    {
                        (largeRec[2]?.require) && (<h3>Your Team</h3>)
                    }
                    <ul>
                        {
                            (largeRec[2]?.require) && 
                            largeRec[2]?.team.map((item, ind)=>{
                                let className, textName, btnText;
                                switch (item.status) {
                                    case 0:
                                        className = "alert";
                                        textName = "Not Started";
                                        btnText = "Get Started";
                                        break;
                                    case 1:
                                        className = "warn";
                                        textName = "In Progress";
                                        btnText = "Continue";
                                        break;
                                    case 2:
                                        className = "comp";
                                        textName = "Completed";
                                        btnText = "Completed";
                                        break;
                                
                                    default:
                                        className = "Not_Found";
                                        textName = "Not_Found";
                                        btnText = "Not_Found";
                                        break;
                                }
                                return(
                                <li key={ind}>
                                <p> {item.name} </p>
                                <p className={className}>{textName}</p>
                                <button className={item.status===2 && "comp_but"} disabled={item.status===2} onClick={()=>HandleQuiz({name: item.name, role: "Manager / Leader"} )}>{btnText}</button>
                                </li>
                                )
                            })
                        }
                    </ul>
                </div>
                <p className="statusShown">You have completed {comp} out of {total} feedbacks</p>
            </div>

            {/* info section */}
            {/* <div className="info_sec"> */}
                {/* self */}
                {/* <div className="self_sec">
                    <h3>Self</h3>
                    <div>
                        <button>Get Started</button>
                    </div>
                </div> */}
                {/* colleagues */}
                {/* <div className="coll_sec">
                    <h3>Colleagues who have requested your feedback</h3>
                    <ul> */}
                        {/* c1 */}
                        {/* <li>
                            <p>Leo Martinez</p>
                            <p className="alert">Not Started</p>
                            <button>Get started</button>
                        </li> */}
                        {/* c2 */}
                        {/* <li>
                            <p>Nia Brooks</p>
                            <p className="warn">In Progress</p>
                            <button>Continue</button>
                        </li> */}
                        {/* c3 */}
                        {/* <li>
                            <p>Ali Ashraf</p>
                            <p className="comp">Completed</p>
                            <button className="comp_but">Completed</button>
                        </li> */}
                    {/* </ul>
                </div> */}
                {/* team */}
                {/* <div className="team_sec">
                    <h3>Your Team</h3>
                    <ul> */}
                    {/* t1 */}
                        {/* <li>
                            <p>Elias Morgan</p>
                            <p className="alert">Not Started</p>
                            <button>Get started</button>
                        </li> */}
                    {/* </ul>
                </div> */}
            {/* </div> */}
        </main>
    )
}