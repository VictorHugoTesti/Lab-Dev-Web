import { useState } from "react";

const Challenge = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const sum = Number(num1) + Number(num2);
    setResult(sum);
  };

  return (
    <div>
      <h1>Desafio 02</h1>
      <p>Mini Calculadora que soma 2 números</p>
      <form onSubmit={submit}>
        <input
          type="number"
          placeholder="1º número"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="2º número"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
        <input type="submit" value="Somar" />
      </form>
      {result !== null && <p>Resultado: {result}</p>}
    </div>
  );
};

export default Challenge;
