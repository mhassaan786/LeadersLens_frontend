import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { ERRORS } from "../ext_components/env";
import { restApi } from "../ext_components/fetch";
// Styling files
import "../CombinedCSS/users/userSec.css"

// enums
export const QUESTION = {
    ID: 0,
    TEXT: 1
}

export default function Quiz({ userData, setUserData }) {
    const nav = useNavigate(), location = useLocation();
    // const { quizId } = location.state || {};
    const { QuizData } = location.state || {};  //dummy user    
    const [targetInfo, setTargetInfo] = useState({ name: 'Loading...', role: 'Loading...' });
    const [questions, setQuestions] = useState([]);
    const [openEndedFaqs, setOpenEndedFaqs] = useState([]);
    const [Remarks, setRemarks] = useState([]);
    // const [renderQuestions, updateRenderingOfQuestions] = useState(1);
    // const dialog = useRef(0);
    // if (!quizId) {
    //     nav('/user/self', { replace: true });
    // }

    // complete redirect function
    // async function completed(e) {
    //     e.preventDefault();

    //     // Sending a request to the server
    //     // const response = await fetchValidResponse('/auth/backend/apis/quiz/submit-my-data', {
    //     //     isJsonResponse: true,
    //     //     post: {
    //     //         tid: quizId,
    //     //         remarks: Remarks
    //     //     }
    //     // });

    //     // Checking for server issues
    //     // if (!response) return;

    //     // Checking if user is logged in or not
    //     if (!response.login) {
    //         nav('/login', { replace: true });
    //         return;
    //     }
    //     if (response.msg === 'success') {
    //         const dia = document.querySelector(".dialog")
    //         const bod = document.querySelector(".body")

    //         dia.style.visibility = "visible";
    //         bod.style.height = "100vh";
    //     } else if (response.msg === 'partial') {
    //         toast.warn('Some question are added or removed while you were filling the form, we have updated the form take a look at the survey form again!');
    //         updateRenderingOfQuestions(renderQuestions + 1);
    //         return;
    //     }
    //     else {
    //         toast.error('Report this error, Unable to authenticate the user!');
    //     }
    //     setTimeout(() => {
    //         nav(-1, { replace: true, state: null });
    //     }, 3000)

    // }

    // const questions = [
    //     "In my interactions with him/ her he/ she behaves ethically",
    //     "In my interactions with him/ her, he/ she communicates openly and honestly with me",
    //     "In my interactions with him/ her, he/ she meets his commitments (does what he/ she says he will do)",
    // ]

    // data stored
    // const validateRemarks = (value) => {
    //     const inputChar = value.slice(0, 1);
    //     let num = Number(inputChar);
    //     return !isNaN(num) && num >= 1 && num <= 5 ? num : ""
    // }
    // const insertValue = (index, value) => {
    //     // const newRemarks = [...Remarks];
    //     const validateValue = validateRemarks(value);
    //     Remarks[index] = [questions[index][0], validateValue];
    //     setRemarks(Remarks);
    // }

    function getRemarkByQuestionId(questionId) {
        for (const { id, remark } of Remarks) {
            if (id === questionId) {
                return remark.toString();
            }
        }
        return '0';
    }

    function updateRemarksList(questionId, remark) {
        // Ensuring remark is int
        let remarkInt = parseInt((remark.length > 1) ? remark.slice(1, 2) : remark);
        // if (remarkInt === NaN) {
        //     return false;
        // }
        if(isNaN(remarkInt)){
            return false;
        }

        // Modifying safe ranges
        if (remarkInt > 5)
            remarkInt = 5;

        // Checking if question id is already in remarks var
        let isFound = false;
        Remarks.map(({ id }, index) => {
            if (id === questionId) {
                isFound = true;
                Remarks[index].remark = remarkInt;
            }
        });

        // If not found entering a new entery in the Remarks array
        if (!isFound)
            Remarks.push({ id: questionId, remark: remarkInt });

        // Updating the state of the page
        setRemarks([...Remarks]);
        return true;
    }

    // Fetching initial data e.g question and user verification and is this user allowed to give feedback to the requested person
    // useEffect(() => {
    //     (async () => {
    //         const response = await fetchValidResponse('/auth/backend/apis/quiz/get-verification', {
    //             isJsonResponse: true,
    //             post: { quizId }
    //         });
    //         // Checking for server issues
    //         if (!response) return;
    //         // Checking if user is logged in or not
    //         if (!response.login) {
    //             nav('/login', { replace: true });
    //             return;
    //         }
    //         // Checking for aprovals
    //         if (!response.approved) {
    //             toast.info('You can not give feedback to this person again.');
    //             setTimeout(() => {
    //                 nav('/user/self', { replace: true });
    //             }, 5000);
    //             return;
    //         }
    //         // Checking for questions availibility
    //         if (!response.questions.length) {
    //             toast.info("Come back after an hour while questions are begin prepared for you!");
    //             setTimeout(() => {
    //                 nav('/user/self', { replace: true });
    //             }, 5000);
    //             return;
    //         }

    //         // Rendering new informations
    //         setQuestions(response.questions);
    //         setTargetInfo({ name: response.targetInformation.name, role: response.targetInformation.role });
    //     })();
    // }, [renderQuestions]);

    // dynamically added bootstrap
    useEffect(() => {    
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
        "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
        link.id = "bootstrap-css";
        document.head.appendChild(link);
        console.log("Bootstrap CSS loaded");

        return () => {
        const existing = document.getElementById("bootstrap-css");
        if (existing) {
            existing.remove();
            console.log("Bootstrap CSS removed");
        }
        };
    }, []);

    // dummy useffect Model
    useEffect(()=>{
        
        (async () => {
            if (!QuizData.id) return;

            const response = await restApi('/auth/users/load-task', {
                body: {
                    roundId: QuizData.id
                }
            }, toast, nav);
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.remarkBased: [questionId: string, questionText: string][]
            // response.openEnded: [questionId: string, questionText: string][]
            // ===ResponseType===

            // questions
            setQuestions(response.remarkBased.map(data => [
                data[QUESTION.ID],
                data[QUESTION.TEXT]
            ]));
            setOpenEndedFaqs(response.openEnded.map(data => [
                data[QUESTION.ID],
                data[QUESTION.TEXT]
            ]));
        })();

        // set target info about user
        setTargetInfo({
            name: QuizData.name || "unknown",
            role: QuizData.role || "unknown", 
        })

        
        // questions
        // setQuestions([
        //     [0, "How they are acting?"],
        //     [1, "Is they be happy or not!"],
        // ]);
    }, [])

    // functions
    const completed = (openEndedFaqs, remarks) => {
        // do some work
        nav("/users/openendedquestions", {state: {ActualValues: {
            quizId: QuizData.id,
            name: QuizData.name,
            role: QuizData.role,
            openEndedFaqs,
            remarks
        }} 
    })
    }

    return (
        <div>
            {/* <Header userData={userData} setUserData={setUserData} /> */}
            <ToastContainer />
            <div className="quiz min-vh-100">
                <button className="nav_btn" onClick={() => nav(-1)}> <FaArrowLeft /> Back</button>

                <div className="heading">
                    <p>
                        We value your feedback. Please fill out the following questions to help your leader grow and develop.
                    </p>
                    <div style={{textAlign:"center"}}>
                        <h3>{targetInfo.name}</h3>
                        <i>({targetInfo.role})</i>
                    </div>
                </div>

                <form id="surveyForm" className="table-responsive m-3" onSubmit={(e) => {
                        e.preventDefault();
                        completed(openEndedFaqs, Remarks);
                    }}>
                    <table className="table text-center">
                        <thead>
                            <tr>
                                <th>Question</th>
                                <th>Remarks (out of 5)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                questions.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item[QUESTION.TEXT]}</td>
                                        <td className="w-25">
                                            <input required onInput={(e) => updateRemarksList(item[QUESTION.ID], e.target.value)} value={getRemarkByQuestionId(item[QUESTION.ID])} type="number" max={5} min={1} name={`rem-${index}`} />
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </form>

                <button className="ms-auto nav_btn" onClick={() => {
                    document.querySelector('#surveyForm').requestSubmit();
                }}> Open Ended Questions <FaArrowRight/> </button>
            </div>

        </div>
    )
}
