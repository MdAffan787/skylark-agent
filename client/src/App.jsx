import { useState } from "react";
import axios from "axios";

function App() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const ask = async () => {

    const res = await axios.post("http://localhost:5000/api/query", {
      question
    });

    setAnswer(res.data.answer);

  }

  return (

    <div style={{maxWidth:"900px",margin:"40px auto"}}>

      <h1>Monday Business Intelligence Agent</h1>

      <textarea
      rows="5"
      style={{width:"100%"}}
      value={question}
      onChange={(e)=>setQuestion(e.target.value)}
      />

      <br/><br/>

      <button onClick={ask}>
        Ask AI
      </button>

      <hr/>

      <pre>{answer}</pre>

    </div>

  )

}

export default App;