import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Marks.css";

function Marks() {
  const navigate = useNavigate();

  const [marks, setMarks] = useState({
    name: "",
    english: "",
    maths: "",
    science: "",
    hindi: "",
    social: "",
  });

  const [submittedData, setSubmittedData] = useState([]);

  const handleMarks = (e) => {
    setMarks({ ...marks, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const total =
      Number(marks.english) +
      Number(marks.maths) +
      Number(marks.science) +
      Number(marks.hindi) +
      Number(marks.social);

    const percentage = ((total / 500) * 100).toFixed(2);
    const result = total >= 175 ? "Pass" : "Fail";

    setSubmittedData([
      ...submittedData,
      { ...marks, total, percentage, result },
    ]);

    setMarks({
      name: "",
      english: "",
      maths: "",
      science: "",
      hindi: "",
      social: "",
    });
  };

  return (
    <div className="page marks-page">
      <div className="card marks-form">
        <h2>Marks Form</h2>

        <input
          name="name"
          placeholder="NAME"
          value={marks.name}
          onChange={handleMarks}
        />

        {["english", "maths", "science", "hindi", "social"].map((sub) => (
          <input
            key={sub}
            type="number"
            name={sub}
            placeholder={sub.toUpperCase()}
            value={marks[sub]}
            onChange={handleMarks}
          />
        ))}

        <button onClick={handleSubmit}>Submit</button>
        <br/><br/>
        <button onClick={() => navigate("/todonotes")}>
          Go To Todo
        </button>
      </div>

      {/* ✅ RESULTS SECTION */}
      <div className="marks-results">
        {submittedData.map((item, index) => (
          <div key={index} className="mark-card">
            <h4>{item.name}</h4>
            <p>Total: {item.total}</p>
            <p>Percentage: {item.percentage}%</p>
            <p className={item.result === "Pass" ? "pass" : "fail"}>
              {item.result}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Marks;
