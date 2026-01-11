import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForNewValue) {
      setDisplay(String(digit));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? String(digit) : display + digit)
    }
  }

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }

  }
  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operator) {
      const result = calculate(previousValue, inputValue, operator);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperator(null);
      setWaitingForNewValue(null);
    }
  }

  const clearDisplay = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  }

  const performOperation = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operator) {
      const currentValue = previousValue || 0;
      const result = calculate(currentValue, inputValue, operator);

      setDisplay(String(result));
      setPreviousValue(result);
    }
    setWaitingForNewValue(true);
    setOperator(nextOperator);
  }
  const calculate = (firstValue, secondValue, operator) => {
    switch (operator) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  }

  const handleBackspace = () => {
    if (
      display.length === 1 ||
      (display.length === 2 && display.startsWith('-'))
    ) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const toggleSign = () => {
    const newValue = parseFloat(display) * -1;
    setDisplay(String(newValue));
  }
  return (
    <div className="app">
      <header className="app-header">
        <h1>React - calculator</h1>
      </header>

      <div className="calculator">
        <div className="display">
          <div className="display-history"></div>
          <div className="display-value">{display}</div>
        </div>

        <div className="keypad">
          <div className="keypad-row">
            <button onClick={() => clearDisplay()} className="key key-clear">C</button>
            <button onClick={() => handleBackspace()} className="key key-backspace">⌫</button>
            <button onClick={() => toggleSign()} className="key key-operation">±</button>
            <button onClick={() => performOperation('/')} className="key key-operation">÷</button>
          </div>

          <div className="keypad-row">
            <button onClick={() => inputDigit(7)} className="key key-digit">7</button>
            <button onClick={() => inputDigit(8)} className="key key-digit">8</button>
            <button onClick={() => inputDigit(9)} className="key key-digit">9</button>
            <button onClick={() => performOperation('*')} className="key key-operation">×</button>
          </div>

          <div className="keypad-row">
            <button onClick={() => inputDigit(4)} className="key key-digit">4</button>
            <button onClick={() => inputDigit(5)} className="key key-digit">5</button>
            <button onClick={() => inputDigit(6)} className="key key-digit">6</button>
            <button onClick={() => performOperation('-')} className="key key-operation">-</button>
          </div>

          <div className="keypad-row">
            <button onClick={() => inputDigit(1)} className="key key-digit">1</button>
            <button onClick={() => inputDigit(2)} className="key key-digit">2</button>
            <button onClick={() => inputDigit(3)} className="key key-digit">3</button>
            <button onClick={() => performOperation('+')} className="key key-operation">+</button>
          </div>

          <div className="keypad-row">
            <button onClick={() => inputDigit(0)} className="key key-zero">0</button>
            <button onClick={() => inputDecimal()} className="key key-decimal">.</button>
            <button onClick={() => handleEquals()} className="key key-equals">=</button>
          </div>
        </div>
      </div>

      <footer className="app-footer">
        <p>Simple calculator</p>
      </footer>
    </div>
  );
}

export default App;
