import { NavBar } from "../components/NavBar"

export const NotFound = () => {
  return (
    <div>
      <NavBar />
      <div className="main-view">
        <div className="info-box">
          <h2>404 - Page Not Found</h2>
          <p>Tyvärr, här fanns det inget innehåll.</p>
        </div>
      </div>
    </div>
  )
}
