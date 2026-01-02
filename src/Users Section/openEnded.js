
import { useState, useEffect, useRef } from "react"
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom";
import "../CombinedCSS/users/userSec.css"
import { QUESTION } from "./quiz";
import { ERRORS } from "../ext_components/env";
import { restApi } from "../ext_components/fetch";

export default function OpenEnded() {
  const nav = useNavigate(), loc = useLocation(); 
  const [EssentialData, setEssential] = useState({name: "loading...", role: "loading..."});
  const {ActualValues} = loc.state || {}
  const [remarks, setRemarks] = useState([]);
  const [openendedfaqs, setopenendedfaqs] = useState([]);
  const [OpenResponse, setopenres] = useState([]);
  const [error, seterror] = useState({});
  const textRef = useRef([]);
  const dialog = useRef(0);

  // fetching real time data
  useEffect(()=>{
      setEssential({
          name: ActualValues.name,
          role: ActualValues.role
      });
      setRemarks(ActualValues.remarks);
      setopenendedfaqs(ActualValues.openEndedFaqs);
      setopenres(ActualValues.openEndedFaqs.map(data => [data[QUESTION.ID], '']));
  }, [])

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

  // sample data require
  // useEffect(()=>{
  //     setopenendedfaqs([
  //         [0, "Is he such a crazy?"],
  //         [1, "How they response better?"],
  //     ])
  // }, [])

  // openended functions
  const ChangeResponse = (index, value) => {
      OpenResponse[index][QUESTION.TEXT] = value;
      setopenres([...OpenResponse]);
  }
  const checkError = (id, index) => {
    const rawValue = OpenResponse[index][QUESTION.TEXT] || "";
    const trimmed = rawValue.trim();
    const words = trimmed.split(/\s+/).filter(Boolean);

    if (words.length < 3) {
      // set the specific error for this id
      seterror((prev) => ({
        ...prev,
        [id]: "Answer must have at least 3 words.",
      }));
      return;
    }

    // clear any error for this id
    seterror((prev) => ({
      ...prev,
      [id]: "",
    }));

    // Move to next textarea if exists
    if (index < openendedfaqs.length - 1) {
      const nextTextarea = textRef.current[index + 1];
      if (nextTextarea) nextTextarea.focus();
    }
  };

  //Helper to get specific error message
  //   const getErrorMsg = (id) => {
  //     const found = error.find((e) => e.id === id);
  //     return found ? found.msg : null;
  //   };
  const getErrorMsg = (id) => error[id] || null;

  // verfication check
  const verificationCheck = () => {
      let hasError = false;
      openendedfaqs.forEach(([id, questions], index) => {
      let resp = OpenResponse[index][QUESTION.TEXT]?.trim() || "";
      // Count words
      const wordCount = resp.split(/\s+/).filter(Boolean).length;

      // Validation
      if (wordCount < 3) {
        hasError = true;
        seterror((prev) => ({
          ...prev,
          [index]: "Answer must contain at least 3 words.",
        }));
      } else {
        seterror((prev) => ({
          ...prev,
          [index]: "",
        }));
      }
    });

    // Check if all are answered
    // Ensure all are answered
    if (openendedfaqs.length !== OpenResponse.length) {
      hasError = true;
    }

    return !hasError; // true = everything is valid
  }

  // function execute on completion
  const CompletedSession = async (remarks) => {
      // e.preventDefault();
      // verification check
      let isValid = verificationCheck();
      if (!isValid){
          toast.warn("Please ensure to response all open ended questions!!!")
          return;
      }
      if (!ActualValues.quizId) return;
      
      dialog.current.style.visibility = "visible";
      
      const remarkBased = remarks.map(data => [data.id, data.remark]);

      const response = await restApi('/auth/users/submit-task', {
        body: {
          roundId: ActualValues.quizId,
          remarkBased,
          openEnded: OpenResponse
        }
      }, toast, nav);
      if (!response) return;

      if (response.msg === 'new-questions-detected') {
        toast.warn('Please restart the feedback again as some question are updated');
        return;
      }
      else if (response.msg !== 'success') {
        toast.error(ERRORS.CNT_DEV);
        return;
      }

      setTimeout(()=>{
        nav("/users")
      }, 1500);   //timeout to get smooth response!
      toast.success('Feedback submitted');
  }
    return(
        <div className="openended">
            <button className="nav_btn me-auto" onClick={()=>nav(-1)}> <FaArrowLeft /> Back </button>
        <ToastContainer />        
        {/* content */}
        <div className="questions">
            <form id="openendedFeedback" onSubmit={(e) => {
                e.preventDefault();
                CompletedSession(remarks);
              }}>
                {
                    (openendedfaqs.length > 0) ? openendedfaqs.map(([id, question], index)=>(
                    <div>
                    <p><b>Q{index + 1}</b> {question} </p>
                    <b>Ans</b><textarea onBlur={()=>checkError(id, index)} value={OpenResponse[index][QUESTION.TEXT]} onChange={(e)=>ChangeResponse(index, e.target.value)} placeholder="Write your response here..."></textarea>
                    {/* error */}
                {
                /* {
                    (error.map(({id, msg}, index)=>{
                        if(id===index){
                            return(
                                <p className="error">{msg}</p>
                            )
                        }
                    }))
                } */
                getErrorMsg(id) && (
                <p className="error">{getErrorMsg(id)}</p>
                )
                }
                </div>
                    )) : <h1 style={{color:"var(--primaryColor)", fontFamily:"monospace", textAlign: "center"}}>There is no open-ended questions to show!, you are requested to submit your valueable feedback.</h1>
                }
            </form>
        </div>

            <button onClick={()=>document.querySelector("#openendedFeedback").requestSubmit()} className="nav_btn ms-auto"> Submit <FaArrowRight /> </button>

            {/* dialogue */}
            <div className="dialog" ref={dialog}>
                <div className="content">
                    <h2 className="mb-4">Survey of {EssentialData.name} has been collected successfully</h2>
                    <h5 className="mb-5">THANK YOU FOR YOUR PRECIOUS TIME</h5>
                    <div className="spinner-grow text-primary"></div>
                    <p className="mt-2">You will be redirected to your home page in short</p>
                </div>
            </div>
        </div>
    )
}