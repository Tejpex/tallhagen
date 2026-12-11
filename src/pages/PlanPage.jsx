import { NavBar } from "../components/NavBar"
import { useState } from "react"
import "./Plan.css"

export const PlanPage = () => {
  const questions = [
    {
      question: "Vad är syftet med planeringssidan?",
      type: "text",
      answer: "",
      options: []
    },
  ]

  const [planData, setPlanData] = useState(questions)

  return (
    <div>
      <NavBar />
      <div className="main-view">
        <div className="info-box">
          <h2>Plan Page</h2>
          <p>This is the plan page.</p>
        </div>
      </div>
    </div>
  )
}
