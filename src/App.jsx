import { useState } from 'react';
import './App.css';

// 1. Importando os ícones profissionais da biblioteca Lucide
import { Users, BookOpen, Contact, Handshake } from 'lucide-react';

import Autores from './components/Autores';
import Livros from './components/Livros';
import Usuarios from './components/Usuarios';
import Emprestimos from './components/Emprestimos';

function App() {
  const [abaAtiva, setAbaAtiva] = useState("autores");

  return (
    <div className="app-container">
      <h1 className="app-title">Sistema de Biblioteca</h1>
      
      {/* Menu de Navegação */}
      <div className="menu-navegacao" style={{ marginTop: '20px' }}>
        <button 
          onClick={() => setAbaAtiva("autores")} 
          className={`btn-aba ${abaAtiva === "autores" ? "ativa" : ""}`}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Users size={18} /> Autores
        </button>
        
        <button 
          onClick={() => setAbaAtiva("livros")} 
          className={`btn-aba ${abaAtiva === "livros" ? "ativa" : ""}`}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <BookOpen size={18} /> Livros
        </button>
        
        <button 
          onClick={() => setAbaAtiva("usuarios")} 
          className={`btn-aba ${abaAtiva === "usuarios" ? "ativa" : ""}`}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Contact size={18} /> Usuários
        </button>
        
        <button 
          onClick={() => setAbaAtiva("emprestimos")} 
          className={`btn-aba ${abaAtiva === "emprestimos" ? "ativa" : ""}`}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Handshake size={18} /> Empréstimos
        </button>
      </div>

      <hr style={{ border: "0", height: "1px", background: "var(--border-color)", margin: "20px 0" }} />

      {abaAtiva === "autores" && <Autores />}
      {abaAtiva === "livros" && <Livros />}
      {abaAtiva === "usuarios" && <Usuarios />}
      {abaAtiva === "emprestimos" && <Emprestimos />}

    </div>
  );
}

export default App;