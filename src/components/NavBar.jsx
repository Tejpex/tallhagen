import { Link, NavLink } from "react-router"
import mermaidIcon from "/mermaid-color.png"

export const NavBar = () => {
  return (
    <div className="nav-bar">
        <Link to="/"><img src={mermaidIcon} alt="Icon of mermaid" /></Link>
        <div className="headline">
          <div className="head-text">
            <h1>Sommarläger</h1>
            <h2>med Tallhagens Scoutkår</h2>
          </div>
          <nav className="links">
            <NavLink className="link" to="/">Information</NavLink>
            <NavLink className="link" to="/packning">Packning</NavLink>
            <NavLink className="link" to="/sign-up">Anmälan</NavLink>
            <NavLink className="link" to="/planera">Planera</NavLink>
          </nav>
        </div>
    </div>
  )
}
