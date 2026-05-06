import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: ShoppingCart, label: "Ventas (POS)", path: "/ventas" },
  { icon: Package, label: "Productos", path: "/productos" },
  { icon: Users, label: "Clientes", path: "/clientes" },
  { icon: BarChart3, label: "Reportes", path: "/reportes" },
  { icon: Settings, label: "Configuración", path: "/config" },
];

export function Sidebar() {
  return (
    <aside
      style={{
        width: "260px",
        height: "100vh",
        background: "#0F172A", // Navy oscuro profesional
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "1.5rem",
      }}
    >
      <div
        style={{
          marginBottom: "2rem",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div
          style={{
            width: "35px",
            height: "35px",
            background: "#3B82F6",
            borderRadius: "8px",
          }}
        ></div>
        <h1 style={{ fontSize: "1.2rem", fontWeight: "bold" }}>YoviMedic</h1>
      </div>

      <nav style={{ flexGrow: 1 }}>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {menuItems.map((item) => (
            <li key={item.label} style={{ marginBottom: "0.5rem" }}>
              <a
                href="#"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "0.8rem",
                  color: "#94A3B8",
                  textDecoration: "none",
                  borderRadius: "8px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#1E293B";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#94A3B8";
                }}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "0.8rem",
          color: "#F87171",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          marginTop: "auto",
        }}
      >
        <LogOut size={20} />
        <span>Cerrar Sesión</span>
      </button>
    </aside>
  );
}
