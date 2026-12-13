import { NavBar } from "../components/NavBar"
import { useState } from "react"
import "./PlanPage.css"

export const PlanPage = () => {
  const questions = [
    {
      id: 1,
      question: "Vilka är bjudna?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 2,
      question: "Vilka datum ska ni ha hajken?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 3,
      question: "Var ska ni vara?",
      type: "choose",
      answer: "",
      options: ["Horsö", "Sjömansgatan", "Annat"],
    },
    {
      id: 4,
      question: "Vem bokar stugan?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 5,
      question: "Vilka aktiviteter vill ni göra?",
      type: "text",
      answer: "",
      options: ["Vandring", "Fiske", "Bastu", "Annat"],
    },
    {
      id: 6,
      question: "Vilken tid ska ni träffas?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 7,
      question: "Vilken tid ska ni åka hem?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 8,
      question: "Vilken mat ska ni äta?",
      type: "text",
      answer: "",
      options: [],
    }
  ]

  const [planData, setPlanData] = useState(questions)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  const result = `${planData[0].answer} är välkomna på hajk den ${planData[1].answer}! Vi ska vara på ${planData[2].answer}. ${planData[3].answer} bokar stugan. Vi ska göra följande aktiviteter: ${planData[4].answer}. Vi träffas klockan ${planData[5].answer} och åker hem klockan ${planData[6].answer}. Vi ska äta ${planData[7].answer}.`

  return (
    <div>
      <NavBar />
      <div className="main-view">
        <div className="info-box">
          <h2>Planera er egen hajk</h2>
          <p>Planera er egen hajk genom att svara på följande frågor.</p>
          <div className="question-card">
            <p>{questions[currentQuestionIndex].question}</p>
            {questions[currentQuestionIndex].type === "choose" && (
              <div className="options-container">
                {questions[currentQuestionIndex].options.map((option, index) => (
                  <button
                    key={index}
                    className="option-button"
                    onClick={() => {
                      const newPlanData = [...planData]
                      newPlanData[currentQuestionIndex].answer = option
                      setPlanData(newPlanData)
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
            {questions[currentQuestionIndex].type === "text" && (
              <input type="text" className="text-input" value={planData[currentQuestionIndex].answer} onChange={(e) => {
                const newPlanData = [...planData]
                newPlanData[currentQuestionIndex].answer = e.target.value
                setPlanData(newPlanData)
              }} />
            )}
            <div className="button-container">
              <button className="navigation-button" onClick={() => {
                if (currentQuestionIndex > 0) {
                  setCurrentQuestionIndex(currentQuestionIndex - 1)
                }
              }}>
                Gå tillbaka
              </button>
              <button className="navigation-button" onClick={() => {
                if (currentQuestionIndex < questions.length - 1) {
                  setCurrentQuestionIndex(currentQuestionIndex + 1)
                }
              }}>
                Nästa fråga
              </button>
            </div>
          </div>
          <p>{result}</p>
        </div>
      </div>
    </div>
  )
}
