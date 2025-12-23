import { useState, useRef } from "react";

import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";

import "../styles/login.css";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


export default function Login() {
  const toast = useRef(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!email || !password) {
      toast.current.show({
        severity: "warn",
        summary: "Atenção",
        detail: "Preencha todos os campos",
        life: 3000,
      });
      return;
    }

    setLoading(true);

    // Simula API
    setTimeout(() => {
      setLoading(false);

      if (email === "admin@email.com" && password === "123456") {
        login();
        navigate("/dashboard");
        toast.current.show({
          severity: "success",
          summary: "Sucesso",
          detail: "Login realizado com sucesso!",
          life: 3000,
        });
      } else {
        toast.current.show({
          severity: "error",
          summary: "Erro",
          detail: "E-mail ou senha inválidos",
          life: 3000,
        });
      }
    }, 1500);
  };

  return (
    <div className="login-container">
      <Toast ref={toast} />

      <Card className="login-card">
        <h2 className="login-title">Login</h2>

        <div className="login-field">
          <span className="p-float-label">
            <InputText
              id="email"
              className="w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
            <label htmlFor="email">E-mail</label>
          </span>
        </div>

        <div className="login-field">
          <span className="p-float-label">
            <Password
              id="password"
              className="w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              feedback={false}
              toggleMask
              disabled={loading}
            />
            <label htmlFor="password">Senha</label>
          </span>
        </div>

        <Button
          label={loading ? "Entrando..." : "Entrar"}
          icon="pi pi-sign-in"
          iconPos="left"
          className="w-full login-button"
          onClick={handleSubmit}
          loading={loading}
          disabled={loading}
        />
      </Card>
    </div>
  );
}
