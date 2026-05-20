import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";
import "../../css/styleSide.css";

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
    <aside>
      <div className="contenedorlogo">
        <div className="logoYovi"></div>
        <h1 style={{ fontSize: "1.2rem", fontWeight: "bold" }}>YoviMedic</h1>
      </div>

      <nav style={{ flexGrow: 1 }}>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {menuItems.map((item) => (
            <li key={item.label} style={{ marginBottom: "0.5rem" }}>
              <a
                href="#"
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

      <button className="closeButton">
        <LogOut size={20} />
        <span>Cerrar Sesión</span>
      </button>
    </aside>
  );
}
