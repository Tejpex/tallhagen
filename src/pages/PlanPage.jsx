import { useSwipeable } from "react-swipeable"
import { useState } from "react"

import { NavBar } from "../components/NavBar"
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
      question:
        "Ska ni bara vara på ett ställe? Eller ska ni förflytta er, genom t.ex. vandring?",
      type: "choose",
      answer: "",
      options: ["Stanna på en plats", "Flytta på oss"],
    },
    {
      id: 15,
      question:"Behövs det någon speciell utrustning till aktiviteterna? Vad?",
      type: "text",
      answer: "",
      options: ["Stanna på en plats", "Flytta på oss"],
    },
    {
      id: 7,
      question: "Vilken tid ska ni träffas?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 8,
      question: "Vilken tid ska ni åka hem?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 9,
      question: "Hur ska ni ta er dit och hem?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 10,
      question: "Vilken mat ska ni äta?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 11,
      question: "Hur mycket ska det kosta?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 12,
      question: "Vem ska ta emot betalningen?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 13,
      question: "Vem skickar ut info till alla inbjudna?",
      type: "text",
      answer: "",
      options: [],
    },
    {
      id: 14,
      question: "Vilka ingredienser behövs till maten ni ska äta?",
      type: "text",
      answer: "",
      options: [],
    },
  ]

  const [planData, setPlanData] = useState(questions)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  const findAnswer = (id) => {
    const question = planData.find((q) => q.id === id)
    return question?.answer ?? ""
  }

  const result = `${findAnswer(1)} är välkomna på hajk den ${findAnswer(2)}! Vi ska ägna oss åt att ${findAnswer(5)} och vi tänkte vara i/på ${findAnswer(3)}. Vi tar oss dit genom att ${findAnswer(9)}. Vi träffas klockan ${findAnswer(7)} och åker hem klockan ${findAnswer(8)}. För att anmäla dig ska du betala ${findAnswer(11)} till ${findAnswer(12)}. ${findAnswer(4)} bokar stugan. ${findAnswer(13)} skickar ut information till de som är inbjudna. Vi ska äta ${findAnswer(10)}. Till detta behövs det ${findAnswer(14)}.`

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const lastQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const swipeHandlers = useSwipeable({
    onSwipedLeft: nextQuestion,
    onSwipedRight: lastQuestion,
    preventScrollOnSwipe: true,
  })

  return (
    <div>
      <NavBar />
      <div className="main-view">
        <div className="info-box">
          <h2>Planera er egen hajk</h2>
          <p>Planera er egen hajk genom att svara på följande frågor.</p>
          <div className="question-card" {...swipeHandlers}>
            <p>{questions[currentQuestionIndex].question}</p>
            {questions[currentQuestionIndex].type === "choose" && (
              <div className="options-container">
                {questions[currentQuestionIndex].options.map(
                  (option, index) => (
                    <button
                      key={index}
                      className="option-button"
                      onClick={() => {
                        const newPlanData = [...planData]
                        newPlanData[currentQuestionIndex].answer = option
                        setPlanData(newPlanData)
                        nextQuestion()
                      }}
                    >
                      {option}
                    </button>
                  ),
                )}
              </div>
            )}
            {questions[currentQuestionIndex].type === "text" && (
              <input
                type="text"
                className="text-input"
                value={planData[currentQuestionIndex].answer}
                onChange={(e) => {
                  const newPlanData = [...planData]
                  newPlanData[currentQuestionIndex].answer = e.target.value
                  setPlanData(newPlanData)
                }}
              />
            )}
            <div className="button-container">
              <button className="navigation-button" onClick={lastQuestion}>
                Gå tillbaka
              </button>
              <button className="navigation-button" onClick={nextQuestion}>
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
