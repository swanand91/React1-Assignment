import { BrowserRouter,Routes,Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Counter from "./pages/Counter";
import Marks from "./pages/Marks";
import ToDoNotes from "./pages/ToDoNotes";
import ExpenseTracker from "./pages/ExpenseTracker";
import "./Counter.css";
import "./App.css";
import "./styles/common.css";
import "./index.css";

function App(){
  return(
    
    <BrowserRouter>
          <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/counter" element={<Counter />} />
      <Route path="/marks" element={<Marks />} />
      <Route path="/todonotes" element={<ToDoNotes />} />
      <Route path="/expensetracker" element={<ExpenseTracker />} />
    </Routes>
    
    </BrowserRouter>
    
  );
}

export default App;