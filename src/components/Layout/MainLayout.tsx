import React from "react";
import { Sidebar } from "./Sidebar";
import { User } from "lucide-react";
import "../../css/styleMainLayout.css";

interface Props {
  children: React.ReactNode;
}

export function MainLayout({ children }: Props) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F8FAFC" }}>
      <Sidebar />

      <div style={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        {/* HEADER */}
        <header>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <div style={{ textAlign: "right" }}>
                <p
                  style={{ fontSize: "0.9rem", fontWeight: "bold", margin: 0 }}
                >
                  Jaime Navarro
                </p>
                <p style={{ fontSize: "0.8rem", color: "#64748B", margin: 0 }}>
                  Administrador
                </p>
              </div>
              <div
                style={{
                  width: "30px",
                  height: "30px",
                  background: "#E2E8F0",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <User size={20} color="#64748B" />
              </div>
            </div>
          </div>
        </header>

        {/* CONTENIDO DINÁMICO */}
        <main style={{ padding: "2rem", flexGrow: 1 }}>{children}</main>
      </div>
    </div>
  );
}
