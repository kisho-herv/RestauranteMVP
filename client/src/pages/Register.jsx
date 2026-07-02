import { useState } from "react";
import { register } from "../services/authService";

function Register() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const crear = async () => {
    try {
      await register({ nombre, email, password });
      alert("Usuario creado correctamente");
    } catch (err) {
      alert("Error al registrar");
    }
  };

  return (
    <div style={styles.box}>
      <h2>Registro</h2>

      <input
        style={styles.input}
        placeholder="Nombre"
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={styles.btn} onClick={crear}>
        Registrarse
      </button>
    </div>
  );
}

const styles = {
  box: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  btn: {
    padding: "10px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Register;