
import "../CombinedCSS/founder/questions_room.css"
import "../CombinedCSS/founder/dialog.css"
import { toast } from "react-toastify";
import { BiArrowBack } from "react-icons/bi";
import { useEffect, useState, useRef, useContext } from "react";
import { ERRORS } from "../ext_components/env";
import { useLocation, useNavigate } from "react-router-dom"
import { GlobalContext } from "../ext_components/global_context";

// ENUM
const COMPANY_DETAIL = {
    ID: 0,
    NAME: 1
}
const QUESTION_INFO = {
    ID: 0,
    TEXT: 1
}

export default function QuestionsRoom() {
    const loc = useLocation();
    const navs = useNavigate();

    const [opendialog, setdialog] = useState(false);
    const [modeOfDia, setDiaMode] = useState('');
    const [GottenIndex, setGottenIndex] = useState()
    const [errorExist, setErrorExist] = useState('')
    const [modeofOper, setOpMode] = useState('');   //Q - Question, O - Openended
    const [inputquestion, setInputquestion] = useState('')
    const [compDat, setCompDat] = useState({
        id: null,    // string | null
        name: ''
    });
    const [questions, setQuestions] = useState([])
    const [openEnded, setOpenended] = useState([])

    const CustomizeQO = useRef(() => { });
    const questionFormElem = useRef(null);
    const { restApi } = useContext(GlobalContext);
    
    let clientDetails = loc.state?.reg_comp || []

    // default behaviour & data extracting and questions
    useEffect(() => {
        if (clientDetails.length === 0) {
            navs("/founder", { replace: true })
        } else if (clientDetails.length > 0) {
            setCompDat({
                id: clientDetails[COMPANY_DETAIL.ID],
                name: clientDetails[COMPANY_DETAIL.NAME]
            });
        }
    }, []);

    // fetching fake qna & open ended
    useEffect(() => {
        // bilal must use comp_id only to fetch questions and other open ended questions
        if (!compDat.id) return;

        (async () => {
            const response = await restApi.fetch('/auth/founders/get/company-questions', {
                body: {
                    companyId: compDat.id
                }
            });
            if (!response) return;

            if (response.msg !== 'ok') {
                toast.error(ERRORS.CNT_DEV);
                return;
            }

            // ===ResponseType===
            // response.questions (array)
            // response.questions enum
            const QUESTION = {
                ID: 0,
                TEXT: 1,
                TYPE: 2
            }
            // response.questions.[TYPE]
            const QUESTION_TYPE = {
                REMARK_BASED: 0,
                OPEN_ENDED: 1
            }
            // ===ResponseType===

            setQuestions(response.questions.filter(
                data => data[QUESTION.TYPE] === QUESTION_TYPE.REMARK_BASED
            ).map(data => [
                data[QUESTION.ID],
                data[QUESTION.TEXT]
            ]));

            setOpenended(response.questions.filter(
                data => data[QUESTION.TYPE] === QUESTION_TYPE.OPEN_ENDED
            ).map(data => [
                data[QUESTION.ID],
                data[QUESTION.TEXT]
            ]));
        })();

        // const qinBack = [
        //     ["1Xfhayur", "This is first question about how you are going?"],
        //     ["2Xftaylr", "This is second question about what are you doing?"],
        //     ["3Xfhrauk", "This is third question about what happining?"],
        //     ["4FGLPomm", "This is fourth question about how old you are?"],
        // ]
        // const oinBack = [
        //     ["pskmdriw", "This is first opended question?"],
        //     ["psoondjs", "This is second openended question?"],
        //     ["owydjala", "This is third openended question?"],
        //     ["pqfvxlux", "This is fourth openended question?"],
        // ]
        // setQuestions(qinBack);
        // setOpenended(oinBack);

    }, [compDat]);

    useEffect(() => {

        CustomizeQO.current = () => {
            // e.preventDefault();

            const questionText = inputquestion.trim();
            if (GottenIndex !== undefined && questionText === (questions[GottenIndex][1])) {
                setErrorExist("You have not edit the question yet!")
                return;
            }

            if (modeOfDia === 'add') {
                (async () => {
                    if (!compDat.id) return;
                    const questionType = modeofOper === 'Q' ? 'REMARK_BASED' : 'OPEN_ENDED';
                    const response = await restApi.fetch('/auth/founders/add-question', {
                        body: {
                            companyId: compDat.id,
                            questionText,
                            questionType
                        }
                    });
                    if (!response) return;

                    if (response.msg !== 'success') {
                        toast.error(ERRORS.CNT_DEV);
                        return;
                    }

                    // ===ResponseType===
                    // response.questionId
                    // ===ResponseType===

                    if (questionType === 'REMARK_BASED')
                        questions.push([response.questionId, inputquestion]);
                    else if (questionType === 'OPEN_ENDED')
                        openEnded.push([response.questionId, inputquestion]);

                    toast.success('Question added!');
                    reset();
                })();
            }
            else if (modeOfDia === 'edit') {
                (async () => {
                    if (!compDat.id) return;
                    const QUESTION = {
                        ID: 0,
                        TEXT: 1
                    }
                    const questionType = modeofOper === 'Q' ? 'REMARK_BASED' : 'OPEN_ENDED';
                    const response = await restApi.fetch('/auth/founders/edit-question', {
                        body: {
                            questionId: questions[GottenIndex][QUESTION.ID],
                            questionText
                        }
                    });
                    if (!response) return;

                    if (response.msg !== 'success') {
                        toast.error(ERRORS.CNT_DEV);
                        return;
                    }

                    // ===ResponseType===
                    // response.newQuestionId
                    // ===ResponseType===

                    if (modeofOper === 'Q')
                        questions[GottenIndex] = [response.newQuestionId, inputquestion];
                    else if (modeofOper === 'O')
                        openEnded[GottenIndex] = [response.newQuestionId, inputquestion];

                    toast.success('Question updated!');
                    reset();
                })();

            }

            // if(modeOfDia === "edit"){
            //     if(inputquestion === (questions[GottenIndex][1])   ){
            //         setErrorExist("You have not edit the question yet!")
            //         return;
            //     }
            //     else {
            //         if (modeofOper === 'Q')
            //             questions[GottenIndex][1] = inputquestion;
            //         else if (modeofOper === 'O')
            //             openEnded[GottenIndex][1] = inputquestion;
            //     }
            // }else if(modeOfDia === "add"){
            //     if(inputquestion === ''){
            //         setErrorExist("You have not typed the question yet!")
            //         return;
            //     }else {
            //         let id = "lkdjfoijsf"   //gen for question from backend
            //         if (modeofOper === 'Q')
            //             questions.push([id, inputquestion]);
            //         else if (modeofOper === 'O')
            //             openEnded.push([id, inputquestion]);
            //     }
            // }

            // if(modeofOper === 'Q') {
            // }else if(modeofOper === 'O') {
            //     if(modeOfDia === "edit"){
            //         if(inputquestion.trim('') === (openEnded[GottenIndex][1]).trim('') ){
            //             setErrorExist("You have not edit the question yet!")
            //             return;
            //         }else {
            //             openEnded[GottenIndex][1] = inputquestion
            //         }
            //     }else if(modeOfDia === "add"){
            //         if(inputquestion.trim('') === '' ){
            //             setErrorExist("You have not typed the question yet!")
            //             return;
            //         }else {
            //             let id = "fkdjlkjdsf" //gen for openended from backend
            //             openEnded.push([id, inputquestion])
            //         }
            //     }
            // }
        }
    }, [modeofOper, modeOfDia, inputquestion, openEnded]);

    // questions
    const EditQuestion = (q_id) => {
        openBox();
        setDiaMode("edit");

        let index = 0;
        for (let i = 0; i < questions.length; i++) {
            if (questions[i][0] === q_id) {
                index = i;
                break;
            }
        }
        setGottenIndex(index);
        setInputquestion(questions[index][1])
    }

    const DelQuestion = (q_id) => {
        setQuestions(pre => pre.filter(item => item[0] !== q_id))
    }

    const DeleteOpenended = (q_id) => {
        setOpenended(pre => pre.filter(item => item[0] !== q_id))
    }

    const deleteQuestion = async (
        questionId,     // string
        type            // 'REMARK_BASED' | 'OPEN_ENDED'
    ) => {

        const decision = window.confirm("Are you sure to delete this question?");
        if (!decision) return;

        const response = await restApi.fetch('/auth/founders/delete-question', {
            body: { questionId }
        });
        if (!response) return;

        if (response.msg !== 'success') {
            toast.error(ERRORS.CNT_DEV);
            return;
        }

        if (type === 'REMARK_BASED') DelQuestion(questionId);
        else if (type === 'OPEN_ENDED') DeleteOpenended(questionId);

        setOpMode('');
        toast.info('Question removed!');
    }

    // openended
    const EditOpenended = (q_id) => {
        openBox();
        setDiaMode("edit");

        let index = 0;
        for (let i = 0; i < openEnded.length; i++) {
            if (openEnded[i][0] === q_id) {
                index = i;
                break;
            }
        }
        setGottenIndex(index);
        setInputquestion(openEnded[index][1])
    }

    // const FormSubmit = () => {
    //     questionFormElem.current.requestSubmit();
    // }
    const openBox = () => {
        setdialog(true);
        document.body.style.overflow = "hidden"
    }
    const reset = () => {
        setdialog(false);
        setDiaMode('');
        setOpMode('');
        setInputquestion('');
        setGottenIndex();
        setErrorExist('')
        document.body.style.overflow = "auto";
    }
    const inputChanges = (e) => {
        let { value } = e.target
        
        // New line not allowed
        while (value.includes("\n"))
            value = value.slice(0, -1);

        // Rendering
        setInputquestion(value);
    }

    const Addquestions = (op) => {
        setDiaMode("add")
        openBox()
        setOpMode(op)
    }

    return (
        <section className="qroom">
            <div style={{ margin: "15px 7px", textAlign: "center" }}>
                <h1>Questions Room</h1>
                <p style={{ color: "var(--primaryColor)" }}>This is the plateform, where you can add, edit, amd delete questions</p>
            </div>

            <div className="heading_name">
                <div>Client:</div> <div>{compDat.name}</div>
            </div>

            {/* sections for my questions and open ended question */}
            <div style={{ margin: "25px 7px" }}>

                {/* questions */}
                <h3>Questions</h3>
                <div className="q_cont">
                    <ul>
                        {
                            (questions.length !== 0) ?

                                questions.map((item, i) => (
                                    <li key={i}>
                                        <p>Q{i + 1}. {item[1]}</p>
                                        <div>
                                            <button onClick={() => { EditQuestion(item[0]); setOpMode("Q") }}>Edit</button>
                                            <button onClick={() => { deleteQuestion(item[0], 'REMARK_BASED'); setOpMode("Q") }}>Delete</button>
                                        </div>
                                    </li>
                                )) : (<p style={{ textAlign: "center" }}>There is no question found for this company. You can add questions by clicking on 'Add Question' button</p>)
                        }
                    </ul>
                    <div style={{ textAlign: "center" }}>
                        <button onClick={() => Addquestions("Q")}> {(questions.length > 0) ? "Add more... " : "Add Question"}</button>
                    </div>
                </div>

                {/* openended */}
                <h3>Open Ended Questions</h3>
                <div className="q_cont">
                    <ul>
                        {
                            (openEnded.length !== 0) ?

                                openEnded.map((item, i) => (
                                    <li key={i}>
                                        <p>Q{i + 1}. {item[1]}</p>
                                        <div>
                                            <button onClick={() => { EditOpenended(item[0]); setOpMode("O") }}>Edit</button>
                                            <button onClick={() => { deleteQuestion(item[0], 'OPEN_ENDED'); setOpMode("O") }}>Delete</button>
                                        </div>
                                    </li>
                                )) : (<p style={{ textAlign: "center" }}>There is no open ended questions found for this company. You can add open ended question by clicking on 'Add Openended Question' button</p>)
                        }
                    </ul>
                    <div style={{ textAlign: "center" }}>
                        <button onClick={() => Addquestions("O")}> {(openEnded.length > 0) ? "Add more... " : "Add Question"}</button>
                    </div>
                </div>

            </div>

            {/* dialogue box */}
            {
                (opendialog) && (
                    <div className="dialogue_box">
                        <div className="container">
                            <div className="content">
                                {
                                    modeOfDia === "edit" ? <h2>Edit Question</h2> : <h2>Add Question</h2>
                                }
                                {
                                    (errorExist) && <p style={{ textAlign: "center", margin: "7px auto", color: "var(--danger)" }}>{errorExist}</p>
                                }
                                <form id="gotQO" ref={questionFormElem}>
                                    <label htmlFor="question">Question</label>
                                    <textarea id="question" type="text" onChange={(e) => inputChanges(e)} value={inputquestion} placeholder="type your question here..." />
                                    <div>
                                        {
                                            <button
                                                type={'button'} onClick={() => CustomizeQO.current()}
                                            > {(modeOfDia === "edit") ? "Edit" : "Add"} </button>
                                        }
                                        <button onClick={reset}>Cancel</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            <button className="back-dash" style={{ marginLeft: "0px" }} onClick={() => navs(-1, { replace: true })}>
                <BiArrowBack style={{ margin: "15px 7px" }} />
                <p style={{ marginRight: "7px" }}>Back</p>
            </button>
        </section>
    )
}