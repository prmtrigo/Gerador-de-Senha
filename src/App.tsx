import React, { useState } from "react";
import "./App.css";

const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

function App() {
  const [passwordLength, setPasswordLength] = useState(10);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeAlgarism, setIncludeAlgarism] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");

  const handleGeneratePassword = () => {
    let validChars = "";
    if (includeUppercase) validChars += uppercaseChars;
    if (includeLowercase) validChars += lowercaseChars;
    if (includeAlgarism) validChars += numberChars;
    if (includeSymbols) validChars += symbolChars;

    if (validChars.length === 0) {
      alert("Selecione pelo menos uma opção de caractere!");
      return;
    }

    let generatedPassword = "";
    for (let i = 0; i < passwordLength; i++) {
      const randomIndex = Math.floor(Math.random() * validChars.length);
      generatedPassword += validChars[randomIndex];
    }

    setPassword(generatedPassword);
  };

  return (
    <div className="container">
      <h1>Gerador de Senhas</h1>
      <div className="password-display">{password}</div>
      <div className="length-control">
        <p>Tamanho da senha: {passwordLength}</p>
        <input
          type="range"
          min="5"
          max="32"
          value={passwordLength}
          onChange={(e) => setPasswordLength(Number(e.target.value))}
        />
      </div>
      <div className="options">
        <div>
          <label htmlFor="uppercase">Incluir Maiúsculas</label>
          <input
            type="checkbox"
            id="uppercase"
            checked={includeUppercase}
            onChange={(e) => setIncludeUppercase(e.target.checked)}
          />
        </div>
        <div>
          <label htmlFor="lowercase">Incluir Minúsculas</label>
          <input
            type="checkbox"
            id="lowercase"
            checked={includeLowercase}
            onChange={(e) => setIncludeLowercase(e.target.checked)}
          />
        </div>
        <div>
          <label htmlFor="algarism">Incluir Números</label>
          <input
            type="checkbox"
            id="algarism"
            checked={includeAlgarism}
            onChange={(e) => setIncludeAlgarism(e.target.checked)}
          />
        </div>
        <div>
          <label htmlFor="symbols">Incluir Símbolos</label>
          <input
            type="checkbox"
            id="symbols"
            checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}
          />
        </div>
      </div>
      <button onClick={handleGeneratePassword}>Gerar Senha</button>
    </div>
  );
}

export default App;
