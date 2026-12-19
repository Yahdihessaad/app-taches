import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Ajouter from './ajoute'
import Modifier from './modifier'
import Tachelist from './tacheslist'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand bg-body-tertiary mb-4">
        <div className="container">
          <span className="navbar-brand">Simple Todo</span>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Toutes les tâches</Link>
            <Link className="nav-link" to="/ajouter">Ajouter tâche</Link>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Tachelist />} />
          <Route path="/ajouter" element={<Ajouter />} />
          <Route path="/modifier/:id" element={<Modifier />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;