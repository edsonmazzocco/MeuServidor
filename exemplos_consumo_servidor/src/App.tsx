//comando pra gerar um projeto react: npm create vite@latest

import { Routes, Route, Link } from "react-router-dom";
import App1 from "./App1";
import App2 from "./App2";
import AppProdutos from "./AppProdutos";

function App() {
  return (
    <div>
      <h1>Página Principal</h1>

      <nav>
        <Link to="/app1">Ir para App1</Link>
        <br />
        <Link to="/app2">Ir para App2</Link>
        <br />
        <Link to="/app-produtos">Ir para AppProdutos</Link>
      </nav>

      <Routes>
        <Route path="/app1" element={<App1 />} />
        <Route path="/app2" element={<App2 />} />
        <Route path="/app-produtos" element={<AppProdutos />} />
      </Routes>
    </div>
  );
}

export default App;