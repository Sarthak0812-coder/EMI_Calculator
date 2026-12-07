import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


function App() {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [interestRate, setRate] = useState(6.5); 
  const [tenure, setTenure] = useState(5);
  const [type,setType]=useState("Home Loan");

  const months = tenure * 12;
  const monthlyRate = interestRate / 1200; 



  const emi = monthlyRate === 0 ? loanAmount / months : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);

  const totalAmount = emi * months;
  const totalInterest = totalAmount - loanAmount;

  // donut chart: interest share of the total amount, converted to degrees
  const interestPercent = totalAmount ? (totalInterest / totalAmount) * 100 : 0;
  const interestAngle = interestPercent * 3.6; // 360deg / 100

  const formatCurrency = (val) => Math.round(val).toLocaleString("en-IN"); 
  const loanTypes = {
  "Personal Loan": {
    minAmount: 10000,
    maxAmount: 10000000,
    minROI: 10.5,
    maxROI: 18,
    minTenure: 1,
    maxTenure: 5
  },

  "Home Loan": {
    minAmount: 500000,
    maxAmount: 10000000,
    minROI: 7.5,
    maxROI: 9.5,
    minTenure: 5,
    maxTenure: 30
  },

  "Car Loan": {
    minAmount: 100000,
    maxAmount: 5000000,
    minROI: 8,
    maxROI: 12,
    minTenure: 1,
    maxTenure: 7
  },

  "Bike Loan": {
    minAmount: 20000,
    maxAmount: 500000,
    minROI: 9,
    maxROI: 16,
    minTenure: 1,
    maxTenure: 5
  },

  "Educational Loan": {
    minAmount: 50000,
    maxAmount: 5000000,
    minROI: 8,
    maxROI: 13,
    minTenure: 1,
    maxTenure: 15
  },

  "Gold Loan": {
    minAmount: 10000,
    maxAmount: 2500000,
    minROI: 8,
    maxROI: 15,
    minTenure: 0.5,
    maxTenure: 3
  }
};
  return (
    <div className="calculator">

      <h2>{type} EMI Calculator</h2>

      

      <div className="input-section">
        <div className="input-header">
          <label>Loan Type</label>
          <div className="value-box">
            <div class="dropdown">
  <a class="btn value-box dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
  
  </a>

  <ul className="dropdown-menu">
  <li>
    <button className="dropdown-item" onClick={() => setType("Personal Loan")}>
      Personal Loan
    </button>
  </li>
  <li>
    <button className="dropdown-item" onClick={() => setType("Home Loan")}>
      Home Loan
    </button>
  </li>
  <li>
    <button className="dropdown-item" onClick={() => setType("Car Loan")}>
      Car Loan
    </button>
  </li>
  <li>
    <button className="dropdown-item" onClick={() => setType("Bike Loan")}>
      Bike Loan
    </button>
  </li>
  <li>
    <button className="dropdown-item" onClick={() => setType("Education Loan")}>
      Education Loan
    </button>
  </li>
  <li>
    <button className="dropdown-item" onClick={() => setType("Gold Loan")}>
      Gold Loan
    </button>
  </li>
</ul>
</div>
          </div>
        </div>
        
        <div className="input-header">
          <label>Loan amount</label>
          <div className="value-box">
            ₹
            <input
          type="number"
           className="number-input"
          min={loanTypes[type].minAmount}
          max={loanTypes[type].maxAmount}
          step="10000"
          value={loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          
        />
          </div>
        </div>

        <input
          type="range"
          min={loanTypes[type].minAmount}
          max={loanTypes[type].maxAmount}
          step="10000"
          value={loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          style={{ "--progress": `${((loanAmount - loanTypes[type].minAmount) /
      (loanTypes[type].maxAmount - loanTypes[type].minAmount)) * 100}%` }}
        />
      </div>

      <div className="input-section">
        <div className="input-header">
          <label>Rate of interest (p.a)</label>
          <div className="value-box">%
            <input
          type="number"
           className="number-input"
          min={loanTypes[type].minROI}
          max={loanTypes[type].maxROI}
          step="0.1"
          value={interestRate}
          onChange={(e) => setRate(Number(e.target.value))}
          
        /> 
          </div>
        </div>

        <input
          type="range"
          min={loanTypes[type].minROI}
          max={loanTypes[type].maxROI}
          step="0.1"
          value={interestRate}
          onChange={(e) => setRate(Number(e.target.value))}
          style={{ "--progress": `${((interestRate - loanTypes[type].minROI) /
      (loanTypes[type].maxROI - loanTypes[type].minROI)) * 100}%` }}
        />
      </div>

      <div className="input-section">
        <div className="input-header">
          <label>Loan tenure</label>
          <div className="value-box">
            <input
          type="number"
           className="number-input"
          min={loanTypes[type].minTenure}
          max={loanTypes[type].maxTenure}
          step="1"
          value={tenure}
          onChange={(e) => setTenure(Number(e.target.value))}
          
        /> Yr
          </div>
        </div>

        <input
          type="range"
          min={loanTypes[type].minTenure}
          max={loanTypes[type].maxTenure}
          step="1"
          value={tenure}
          onChange={(e) => setTenure(Number(e.target.value))}
          style={{ "--progress": `${((tenure - loanTypes[type].minTenure) /
      (loanTypes[type].maxTenure - loanTypes[type].minTenure)) * 100}%` }}
        />
      </div>

      <div className="results">
        <div className="result-row">
          <span>Monthly EMI</span>
          <span>₹{formatCurrency(emi)}</span>
        </div>

        <div className="result-row">
          <span>Principal amount</span>
          <span>₹{formatCurrency(loanAmount)}</span>
        </div>

        <div className="result-row">
          <span>Total interest</span>
          <span>₹{formatCurrency(totalInterest)}</span>
        </div>

        <div className="result-row">
          <span>Total amount</span>
          <span>₹{formatCurrency(totalAmount)}</span>
        </div>
      </div>
      <div class="chart-container">

    <div class="legend">
        <div class="legend-item">
            <span class="legend-color principal"></span>
            Principal amount
        </div>

        <div class="legend-item">
            <span class="legend-color interest"></span>
            Interest amount
        </div>
    </div>

    <div
      className="donut-chart"
      style={{
        background: `conic-gradient(#5368ff 0deg ${interestAngle}deg, #00b58a ${interestAngle}deg 360deg)`
      }}
    >
        <div className="donut-hole"></div>
    </div>

</div>
    </div>
  );
}

export default App;