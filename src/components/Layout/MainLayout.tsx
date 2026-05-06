import React from "react";
import { Sidebar } from "./Sidebar";
import { User } from "lucide-react";

interface Props {
  children: React.ReactNode;
}

export function MainLayout({ children }: Props) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F8FAFC" }}>
      <Sidebar />

      <div style={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        {/* HEADER */}
        <header
          style={{
            height: "30px",
            background: "rgb(60, 135, 197)",
            borderBottom: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "end",
          }}
        >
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
