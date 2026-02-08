import { NavLink } from "react-router-dom";


function Navbar() {
  return (
    <nav className="navbar">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/counter" className="nav-link">Counter</NavLink>
        <NavLink to="/marks" className="nav-link">Marks</NavLink>
        <NavLink to="/todonotes" className="nav-link">TodoNotes</NavLink>
        <NavLink to="/expensetracker" className="nav-link">ExpenseTracker</NavLink>
    </nav>
  );
}

export default Navbar;
