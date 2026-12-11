import { BrowserRouter, Routes, Route } from "react-router"
import { LandingPage } from "./pages/LandingPage"
import { Equipment } from "./pages/Equipment"
import { SignUpInfo } from "./pages/SignUpInfo"
import { PlanPage } from "./pages/PlanPage"
//import { Help } from "./pages/Help"
import { NotFound } from "./pages/NotFound"
import './App.css'

export const App = () => {
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/packning" element={<Equipment />} />
          <Route path="/sign-up" element={<SignUpInfo />} />
          <Route path="/planera" element={<PlanPage />} />
          {/*<Route path="/help" element={<Help />} />*/}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
