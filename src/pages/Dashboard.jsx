import { Button } from "primereact/button";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Dashboard</h1>
      <p>Bem-vindo! Você está logado.</p>

      <Button
        label="Sair"
        icon="pi pi-sign-out"
        onClick={handleLogout}
        severity="danger"
      />
    </div>
  );
}
