import { MainLayout } from "./components/Layout/MainLayout";

function App() {
  return (
    <MainLayout>
      <div
        style={{
          background: "white",
          borderRadius: "12px",
        }}
      >
        <h2>Bienvenidos al panel de trabajo</h2>
      </div>
    </MainLayout>
  );
}

export default App;
