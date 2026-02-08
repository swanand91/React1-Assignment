import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Counter() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  const increase = () => setCount(prev => prev + 1);
  const decrease = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  const goToMarks = () => {
    navigate("/marks");
  };

  return (
    <div className="page">
  <div className="card counter-card">
    <h2>Counter App using React</h2>

    <h1 className="count">{count}</h1>

    <div className="counter-buttons">
      <button onClick={decrease}>-</button>
      <button onClick={reset}>Reset</button>
      <button onClick={increase}>+</button>
    </div>

    <button className="btn-secondary" onClick={goToMarks}>
      Go to Marks Page
    </button>
  </div>
</div>

  );
}

export default Counter;
