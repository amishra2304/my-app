

import About from "./components/About";
import Navbar from "./components/Navbar"
import Textform from "./components/Textform";
import { useState } from "react";


export default function App() {
  const [text, setText] = useState("");
  const [answer, setAnswer] = useState("");
  const handleConvert2 = () => {
    let newText = text.toLowerCase();
    setAnswer(newText);
  }
  const handleConvert = async () => {
    const res = await fetch("http://localhost:8085/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        q: text,
        source: "en",
        target: "fr",
        format: "text",
        alternatives: 3,   // optional: returns multiple suggestions
        api_key: ""        // leave empty if no API key
      })
    });
    const data = await res.json();
    setAnswer(data.translatedText);
  };
  const [mode, setMode] = useState('light');
  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
    }
    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
    }
  }

  return (

    <>

      <Navbar home="Home" abouttext="About" mode={mode} toggleMode={toggleMode} />
      <div className="container my-3">
        <h2>
          Enter the text to convert
        </h2>
        <Textform text={text} setText={setText} />
        <br />
        <button className="btn btn-primary" onClick={handleConvert} >Convert to french</button>
        <button className="btn btn-danger mx-3" onClick={() => { setText(""); setAnswer("") }} >Clear</button>
        <button className="btn btn-warning mx-3" onClick={handleConvert2} >Convert to lowercase</button>
        <br /><br />
        <Textform text={answer} setText={setAnswer} />
        <br />
        <About />
        <br />
        <div className="container my-3">

        </div>





      </div>




    </>

  );
}

