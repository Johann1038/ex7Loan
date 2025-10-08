/*function App(){
    return(
        <div className="container">
            <div className="card mt-5 w-50 m-auto">
                <div className="card=body">
                    <h3 className="text-center text-primary">Simple interest calculator</h3>
                    <div>
                        <label  className="form-control" placeholder="Amount">Principal Amount</label>
                        <input type="" name="" id="" />
                    </div>
                    <div>
                        <label  className="form-control" placeholder="Eg 7.5">Intrest</label>
                    </div>
                    <div>
                        <label  className="form-control" placeholder="Rg 5">Tenure</label>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default App*/
/*import { useState } from "react";

function App() {
  // state variables
  const [amount, setAmount] = useState(0);
  const [rate, setRate] = useState(0);
  const [tenure, setTenure] = useState(0);

  // result state variables
  const [interest, setInterest] = useState(null);
  const [totalAmount, setTotalAmount] = useState(null);

  // event handler
  const handleCalculate = () => {
    if (!amount || !rate || !tenure) {
      alert("Please enter all fields!");
      return;
    }

    const si = (parseFloat(amount) * parseFloat(rate) * parseFloat(tenure)) / 100;
    setInterest(si);
    setTotalAmount(si + parseFloat(amount));
  };

  return (
    <div className="container">
      <div className="card mt-5 w-50 m-auto">
        <div className="card-body">
          <h3 className="text-center text-primary mb-4">
            Simple Interest Calculator
          </h3>

          <div className="mb-3">
            <label htmlFor="principal" className="form-label">
              Principal Amount
            </label>
            <input
              type="number"
              id="principal"
              className="form-control"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="interest" className="form-label">
              Interest Rate (%)
            </label>
            <input
              type="number"
              id="interest"
              className="form-control"
              placeholder="e.g. 7.5"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="tenure" className="form-label">
              Tenure (in years)
            </label>
            <input
              type="number"
              id="tenure"
              className="form-control"
              placeholder="e.g. 5"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary w-100"
            onClick={handleCalculate}
          >
            Calculate
          </button>
        </div>

        <hr />

        <div className="row mb-2 px-3">
          <div className="col-6">Simple Interest</div>
          <div className="col-6 text-end">
            {interest !== null && <span>₹ {interest.toFixed(2)}</span>}
          </div>
        </div>

        <div className="row px-3 mb-3">
          <div className="col-6">Total Amount</div>
          <div className="col-6 text-end">
            {totalAmount !== null && <span>₹ {totalAmount.toFixed(2)}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;*/
/*import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    if (height > 0 && weight > 0) {
      const bmiValue = weight / ((height / 100) ** 2);
      setBmi(bmiValue.toFixed(2));

      // Determine BMI status
      if (bmiValue < 18.5) setStatus("Underweight");
      else if (bmiValue >= 18.5 && bmiValue <= 24.9) setStatus("Normal weight");
      else if (bmiValue >= 25 && bmiValue <= 29.9) setStatus("Overweight");
      else setStatus("Obese");
    } else {
      setBmi(null);
      setStatus("Please enter valid height and weight");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4 text-primary">BMI Calculator-URK23CS1038</h2>
        <form onSubmit={calculateBMI}>
          <div className="mb-3">
            <label className="form-label">Height (in cm)</label>
            <input
              type="number"
              className="form-control"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Enter height in centimetres"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Weight (in kg)</label>
            <input
              type="number"
              className="form-control"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Enter weight in kilograms"
              required
            />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              Calculate BMI
            </button>
          </div>
        </form>

        {bmi && (
          <div className="mt-4 text-center">
            <h4>
              Your BMI: <span className="text-success">{bmi}</span>
            </h4>
            <h5>
              Status:{" "}
              <span
                className={
                  status === "Underweight"
                    ? "text-warning"
                    : status === "Normal weight"
                    ? "text-success"
                    : status === "Overweight"
                    ? "text-primary"
                    : "text-danger"
                }
              >
                {status}
              </span>
            </h5>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;*/

/*import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    if (height > 0 && weight > 0) {
      const bmiValue = weight / ((height / 100) ** 2);
      setBmi(bmiValue.toFixed(2));

      if (bmiValue < 18.5) setStatus("Underweight");
      else if (bmiValue >= 18.5 && bmiValue <= 24.9) setStatus("Normal weight");
      else if (bmiValue >= 25 && bmiValue <= 29.9) setStatus("Overweight");
      else setStatus("Obese");
    } else {
      setBmi(null);
      setStatus("Please enter valid height and weight");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg, #6a11cb, #2575fc)",
        color: "#fff",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "15px",
          backgroundColor: "#f8f9fa",
          color: "#333",
        }}
      >
        <h2 className="text-center mb-4" style={{ color: "#2575fc" }}>
          BMI Calculator
        </h2>

        <form onSubmit={calculateBMI}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Height (in cm)</label>
            <input
              type="number"
              className="form-control"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Enter height in centimetres"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Weight (in kg)</label>
            <input
              type="number"
              className="form-control"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Enter weight in kilograms"
              required
            />
          </div>

          <div className="d-grid">
            <button
              type="submit"
              className="btn btn-primary fw-semibold"
              style={{ backgroundColor: "#2575fc", border: "none" }}
            >
              Calculate BMI
            </button>
          </div>
        </form>

        {bmi && (
          <div className="mt-4 text-center">
            <h4>
              Your BMI: <span className="text-success">{bmi}</span>
            </h4>
            <h5>
              Status:{" "}
              <span
                className={
                  status === "Underweight"
                    ? "text-warning"
                    : status === "Normal weight"
                    ? "text-success"
                    : status === "Overweight"
                    ? "text-primary"
                    : "text-danger"
                }
              >
                {status}
              </span>
            </h5>
          </div>
        )}
      </div>

      <div className="text-center mt-4">
        <hr style={{ width: "250px", borderTop: "2px solid #fff" }} />
        <p className="fw-semibold">Febin K Renu, URK23CS1088</p>
      </div>
    </div>
  );
}

export default App;*/


/*import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [monthlySalary, setMonthlySalary] = useState("");
  const [existingEMI, setExistingEMI] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [result, setResult] = useState("");
  const [resultColor, setResultColor] = useState("");
  const [dti, setDti] = useState(null);

  const calculateEligibility = () => {
    if (!name || !age || !monthlySalary || !existingEMI || !loanAmount) {
      setResult("⚠️ Please fill in all fields.");
      setResultColor("text-danger");
      setDti(null);
      return;
    }

    const ageNum = parseInt(age);
    const salaryNum = parseFloat(monthlySalary);
    const existingEMINum = parseFloat(existingEMI);
    const loanAmountNum = parseFloat(loanAmount);

    if (
      isNaN(ageNum) ||
      isNaN(salaryNum) ||
      isNaN(existingEMINum) ||
      isNaN(loanAmountNum)
    ) {
      setResult("⚠️ Please enter valid numeric values.");
      setResultColor("text-danger");
      setDti(null);
      return;
    }

    if (ageNum < 21 || ageNum > 60) {
      setResult("❌ Applicant age must be between 21 and 60.");
      setResultColor("text-danger");
      setDti(null);
      return;
    }

    if (loanAmountNum > 10 * salaryNum) {
      setResult("❌ Requested loan exceeds 10× monthly salary limit.");
      setResultColor("text-danger");
      setDti(null);
      return;
    }

    const proposedEMI = loanAmountNum * 0.01;
    const DTI = ((existingEMINum + proposedEMI) / salaryNum) * 100;
    setDti(DTI);

    if (DTI > 60) {
      setResult(`❌ Not Eligible — DTI is ${DTI.toFixed(2)}% (exceeds 60%)`);
      setResultColor("text-danger");
    } else {
      setResult(`✅ Eligible — DTI is ${DTI.toFixed(2)}%`);
      setResultColor("text-success");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column justify-content-center align-items-center"
      style={{
        background: "linear-gradient(to right, #2b2d42, #8d99ae)",
        fontFamily: "'Roboto', sans-serif",
      }}
    >
      <div
        className="card shadow-lg border-0 rounded-4"
        style={{
          width: "100%",
          maxWidth: "520px",
          backgroundColor: "#ffffff",
          boxShadow: "0 4px 30px rgba(0, 172, 255, 0.1)",
        }}
      >
        <div
          className="card-header text-center fw-bold py-3 rounded-top-4"
          style={{
            backgroundColor: "#00aaff",
            color: "#ffffff",
            borderBottom: "2px solid #00aaff",
          }}
        >
          <h4 className="mb-0">Loan Eligibility Checker</h4>
        </div>

        <div className="card-body px-4 py-4">
          <form>
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Full Name</label>
              <input
                type="text"
                className="form-control border-info"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                style={{
                  borderBottom: "2px solid #00aaff",
                }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Age</label>
              <input
                type="number"
                className="form-control border-info"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
                style={{
                  borderBottom: "2px solid #00aaff",
                }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Monthly Salary (₹)</label>
              <input
                type="number"
                className="form-control border-info"
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(e.target.value)}
                placeholder="Enter your monthly salary"
                style={{
                  borderBottom: "2px solid #00aaff",
                }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Existing EMI / Debts (₹)</label>
              <input
                type="number"
                className="form-control border-info"
                value={existingEMI}
                onChange={(e) => setExistingEMI(e.target.value)}
                placeholder="Enter your existing EMI amount"
                style={{
                  borderBottom: "2px solid #00aaff",
                }}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark">Loan Amount Requested (₹)</label>
              <input
                type="number"
                className="form-control border-info"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="Enter requested loan amount"
                style={{
                  borderBottom: "2px solid #00aaff",
                }}
              />
            </div>

            <button
              type="button"
              className="btn w-100 fw-semibold py-2"
              onClick={calculateEligibility}
              style={{
                background: "linear-gradient(90deg, #00aaff, #0099cc)",
                color: "#fff",
                borderRadius: "8px",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.target.style.boxShadow = "0 0 15px rgba(0, 172, 255, 0.6)")
              }
              onMouseOut={(e) => (e.target.style.boxShadow = "none")}
            >
              Check Loan Eligibility
            </button>
          </form>

          {result && (
            <div className="mt-4 text-center">
              <h6 className={`${resultColor} fw-semibold mb-2`}>{result}</h6>

              {dti !== null && (
                <div
                  className="progress mt-3"
                  style={{
                    height: "10px",
                    backgroundColor: "#c8e6c9",
                    borderRadius: "5px",
                  }}
                >
                  <div
                    className={`progress-bar ${
                      dti > 60 ? "bg-danger" : ""
                    }`}
                    role="progressbar"
                    style={{
                      width: `${Math.min(dti, 100)}%`,
                      backgroundColor: dti > 60 ? "#e53935" : "#00aaff",
                    }}
                    aria-valuenow={dti}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              )}
              <p className="small text-secondary mt-2">
                Debt-to-Income Ratio (Max 60%)
              </p>
            </div>
          )}
        </div>
      </div>

      <footer className="mt-4 text-center text-secondary small">
        <hr
          className="w-75 mx-auto"
          style={{ borderColor: "#00aaff", borderWidth: "1px" }}
        />
        <p className="fw-semibold mb-0 text-dark">
         
        </p>
      </footer>
    </div>
  );
};

export default App;
*/
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [monthlySalary, setMonthlySalary] = useState("");
  const [existingEMI, setExistingEMI] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [result, setResult] = useState("");
  const [resultColor, setResultColor] = useState("");
  const [dti, setDti] = useState(null);

  const calculateEligibility = () => {
    if (!name || !age || !monthlySalary || !existingEMI || !loanAmount) {
      setResult("⚠️ Please fill in all fields.");
      setResultColor("text-danger");
      setDti(null);
      return;
    }

    const ageNum = parseInt(age);
    const salaryNum = parseFloat(monthlySalary);
    const existingEMINum = parseFloat(existingEMI);
    const loanAmountNum = parseFloat(loanAmount);

    if (
      isNaN(ageNum) ||
      isNaN(salaryNum) ||
      isNaN(existingEMINum) ||
      isNaN(loanAmountNum)
    ) {
      setResult("⚠️ Please enter valid numeric values.");
      setResultColor("text-danger");
      setDti(null);
      return;
    }

    if (ageNum < 21 || ageNum > 60) {
      setResult("❌ Applicant age must be between 21 and 60.");
      setResultColor("text-danger");
      setDti(null);
      return;
    }

    if (loanAmountNum > 10 * salaryNum) {
      setResult("❌ Requested loan exceeds 10× monthly salary limit.");
      setResultColor("text-danger");
      setDti(null);
      return;
    }

    const proposedEMI = loanAmountNum * 0.01;
    const DTI = ((existingEMINum + proposedEMI) / salaryNum) * 100;
    setDti(DTI);

    if (DTI > 60) {
      setResult(`❌ Not Eligible — DTI is ${DTI.toFixed(2)}% (exceeds 60%)`);
      setResultColor("text-danger");
    } else {
      setResult(`✅ Eligible — DTI is ${DTI.toFixed(2)}%`);
      setResultColor("text-success");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column justify-content-center align-items-center"
      style={{
        background: "linear-gradient(to right, #f8fff8, #e8f5e9)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        className="card shadow-lg border-0 rounded-4"
        style={{
          width: "100%",
          maxWidth: "520px",
          backgroundColor: "#ffffff",
          boxShadow: "0 0 30px rgba(0, 128, 0, 0.15)",
        }}
      >
        <div
          className="card-header text-center fw-bold py-3 rounded-top-4"
          style={{
            backgroundColor: "#e8f5e9",
            color: "#2e7d32",
            borderBottom: "2px solid #a5d6a7",
          }}
        >
          <h4 className="mb-0">💹 Loan Eligibility Checker</h4>
        </div>

        <div className="card-body px-4 py-4">
          <form>
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Full Name</label>
              <input
                type="text"
                className="form-control border-success-subtle"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                style={{
                  borderBottom: "2px solid #4caf50",
                }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Age</label>
              <input
                type="number"
                className="form-control border-success-subtle"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
                style={{
                  borderBottom: "2px solid #4caf50",
                }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Monthly Salary (₹)</label>
              <input
                type="number"
                className="form-control border-success-subtle"
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(e.target.value)}
                placeholder="Enter your monthly salary"
                style={{
                  borderBottom: "2px solid #4caf50",
                }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Existing EMI / Debts (₹)</label>
              <input
                type="number"
                className="form-control border-success-subtle"
                value={existingEMI}
                onChange={(e) => setExistingEMI(e.target.value)}
                placeholder="Enter your existing EMI amount"
                style={{
                  borderBottom: "2px solid #4caf50",
                }}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark">Loan Amount Requested (₹)</label>
              <input
                type="number"
                className="form-control border-success-subtle"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="Enter requested loan amount"
                style={{
                  borderBottom: "2px solid #4caf50",
                }}
              />
            </div>

            <button
              type="button"
              className="btn w-100 fw-semibold py-2"
              onClick={calculateEligibility}
              style={{
                backgroundColor: "#4caf50",
                color: "#fff",
                borderRadius: "8px",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.target.style.boxShadow = "0 0 15px rgba(76, 175, 80, 0.7)")
              }
              onMouseOut={(e) => (e.target.style.boxShadow = "none")}
            >
              Check Loan Eligibility
            </button>
          </form>

          {result && (
            <div className="mt-4 text-center">
              <h6 className={`${resultColor} fw-semibold mb-2`}>{result}</h6>

              {dti !== null && (
                <div
                  className="progress mt-3"
                  style={{
                    height: "10px",
                    backgroundColor: "#c8e6c9",
                    borderRadius: "5px",
                  }}
                >
                  <div
                    className={`progress-bar ${
                      dti > 60 ? "bg-danger" : ""
                    }`}
                    role="progressbar"
                    style={{
                      width: `${Math.min(dti, 100)}%`,
                      backgroundColor: dti > 60 ? "#e53935" : "#4caf50",
                    }}
                    aria-valuenow={dti}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              )}
              <p className="small text-secondary mt-2">
                Debt-to-Income Ratio (Max 60%)
              </p>
            </div>
          )}
        </div>
      </div>

      
    </div>
  );
};

export default App;








