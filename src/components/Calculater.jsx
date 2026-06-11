import Styles from "./Calculater.module.css";
import { useState } from "react";
import { Minus } from "lucide-react";
import { Plus} from "lucide-react";
import { X} from "lucide-react";
import { Divide} from "lucide-react";

import { Backspace } from "react-bootstrap-icons";

function Calculater(props) {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const backspace = () => {
    setInput(input.slice(0, -1));
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };
  return (
    <div className={Styles.container}>
      <input type="text" value={input} readOnly></input>
      <div className={Styles.buttons}>
        <button onClick={clearInput} style={{ background: "#e40c4d" }}>
          C
        </button>
        <button onClick={() => handleClick("+")}><Plus /></button>

        <button onClick={() => handleClick("%")}>%</button>

        <button onClick={() => handleClick(".")}>.</button>

        <button onClick={() => handleClick("7")}>7</button>

        <button onClick={() => handleClick("8")}>8</button>

        <button onClick={() => handleClick("9")}>9</button>

        <button onClick={() => handleClick("-")}> <Minus /></button>

        <button onClick={() => handleClick("4")}>4</button>

        <button onClick={() => handleClick("5")}>5</button>

        <button onClick={() => handleClick("6")}>6</button>

        <button onClick={() => handleClick("*")}><X /></button>

        <button onClick={() => handleClick("1")}>1</button>

        <button onClick={() => handleClick("2")}>2</button>

        <button onClick={() => handleClick("3")}>3</button>

        <button onClick={() => handleClick("/")}><Divide /></button>

        <button onClick={() => handleClick("0")}>0</button>

        <button onClick={() => handleClick(".")}>.</button>

        <button onClick={calculate}>=</button>

        <button onClick={() => backspace()}>
          <Backspace />
        </button>
      </div>
    </div>
  );
}

export default Calculater;
