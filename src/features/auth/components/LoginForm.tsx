import React, { useState } from "react";
import { Input } from "../../../components/UI/Input";

export function LoginForm() {
  const [credentials, setCredentials] = useState({
    text: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulamos una llamada a una API
    console.log("Enviando a servidor:", credentials);

    setTimeout(() => {
      alert("Login intentado con: " + credentials.text);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        width: "100%",
        maxWidth: "480px",
        margin: "auto",
        padding: "2rem",
        border: "1px solid #dfd8d8",
        borderRadius: "8px",
      }}
    >
      <h2>Iniciar Sesión</h2>

      <Input
        label="Usuario"
        name="text"
        type="text"
        placeholder="usuario"
        value={credentials.text}
        onChange={handleChange}
      />

      <Input
        label="Contraseña"
        name="password"
        type="password"
        placeholder="********"
        value={credentials.password}
        onChange={handleChange}
      />

      <button
        type="submit"
        disabled={isLoading}
        style={{
          width: "100%",
          padding: "1rem",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: isLoading ? "not-allowed" : "pointer",
        }}
      >
        {isLoading ? "Cargando..." : "Entrar"}
      </button>
    </form>
  );
}
