import { useState } from "react";

function App() {
  const [mensaje, setMensaje] = useState("");

  const dev = async () => {
    try {
      const res = await fetch("https://rjg7xld2ck.execute-api.us-east-1.amazonaws.com/dev");
      const data = await res.text();
      setMensaje(data);
    } catch (error) {
      console.error("Error DEV:", error);
      setMensaje("Error al conectar con DEV");
    }
  };

  const prod = async () => {
    try {
      const res = await fetch("https://rjg7xld2ck.execute-api.us-east-1.amazonaws.com/prod");
      const data = await res.text();
      setMensaje(data);
    } catch (error) {
      console.error("Error PROD:", error);
      setMensaje("Error al conectar con PROD");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>API AWS</h1>

      <button onClick={dev} style={{ marginRight: "10px" }}>
        DEV
      </button>

      <button onClick={prod}>
        PROD
      </button>

      <h2>{mensaje}</h2>
    </div>
  );
}

export default App;