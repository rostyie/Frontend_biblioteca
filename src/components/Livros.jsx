import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

export default function Livros() {
  const [livros, setLivros] = useState([]);
  const [autores, setAutores] = useState([]);
  
  const [tituloLivro, setTituloLivro] = useState("");
  const [anoPublicacao, setAnoPublicacao] = useState("");
  const [autorIdSelecionado, setAutorIdSelecionado] = useState("");
  
  const [editandoLivroId, setEditandoLivroId] = useState(null);
  const [tituloEditado, setTituloEditado] = useState("");
  const [anoEditado, setAnoEditado] = useState("");
  const [autorIdEditado, setAutorIdEditado] = useState("");

  const carregarDados = () => {
    fetch('https://localhost:7069/api/Livros').then(res => res.json()).then(dados => setLivros(dados));
    fetch('https://localhost:7069/api/Autores').then(res => res.json()).then(dados => setAutores(dados));
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const adicionarLivro = (e) => {
    e.preventDefault();
    fetch('https://localhost:7069/api/Livros', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo: tituloLivro, anoPublicacao: parseInt(anoPublicacao), autorId: parseInt(autorIdSelecionado) })
    }).then(res => { 
      if (res.ok) { 
        setTituloLivro(""); setAnoPublicacao(""); setAutorIdSelecionado(""); 
        carregarDados(); 
        Swal.fire({ title: 'Sucesso!', text: 'Livro salvo com sucesso.', icon: 'success', timer: 2000, showConfirmButton: false });
      } 
    });
  };

  const deletarLivro = (id) => {
    Swal.fire({
      title: 'Tem certeza?',
      text: "Você não poderá reverter esta ação!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Sim, excluir!',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://localhost:7069/api/Livros/${id}`, { method: 'DELETE' })
          .then(res => { 
            if (res.ok) {
              carregarDados();
              Swal.fire('Excluído!', 'O livro foi removido do banco.', 'success');
            } 
          });
      }
    });
  };

  const salvarEdicaoLivro = (id) => {
    fetch(`https://localhost:7069/api/Livros/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: id, titulo: tituloEditado, anoPublicacao: parseInt(anoEditado), autorId: parseInt(autorIdEditado) })
    }).then(res => { if (res.ok) { setEditandoLivroId(null); carregarDados(); } });
  };

  return (
    <div>
      <h2>Cadastrar Novo Livro</h2>
      <form onSubmit={adicionarLivro} className="form-cadastro">
        <input type="text" placeholder="Título do Livro..." value={tituloLivro} onChange={(e) => setTituloLivro(e.target.value)} required className="input-texto" />
        <div className="form-linha" style={{ margin: 0 }}>
          <input type="number" placeholder="Ano" value={anoPublicacao} onChange={(e) => setAnoPublicacao(e.target.value)} required className="input-texto" style={{ flex: 1 }} />
          <select value={autorIdSelecionado} onChange={(e) => setAutorIdSelecionado(e.target.value)} required className="select-custom" style={{ flex: 2 }}>
            <option value="">Selecione o Autor...</option>
            {autores.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}
          </select>
        </div>
        <button type="submit" className="btn-acao btn-salvar">Salvar Livro</button>
      </form>

      <h2>Livros Cadastrados</h2>
      <ul className="lista-dados">
        {livros.map(livro => {
          const autorDoLivro = autores.find(a => a.id === livro.autorId);
          return (
            <li key={livro.id} className="item-lista">
              {editandoLivroId === livro.id ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                  <input type="text" value={tituloEditado} onChange={(e) => setTituloEditado(e.target.value)} className="input-texto" />
                  <div className="form-linha" style={{ margin: 0 }}>
                    <input type="number" value={anoEditado} onChange={(e) => setAnoEditado(e.target.value)} className="input-texto" style={{ flex: 1 }} />
                    <select value={autorIdEditado} onChange={(e) => setAutorIdEditado(e.target.value)} className="select-custom" style={{ flex: 2 }}>
                      {autores.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}
                    </select>
                  </div>
                  <div className="grupo-botoes">
                    <button onClick={() => salvarEdicaoLivro(livro.id)} className="btn-acao btn-salvar-inline">OK</button>
                    <button onClick={() => setEditandoLivroId(null)} className="btn-acao btn-cancelar">Cancelar</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="item-conteudo"><strong>{livro.titulo}</strong> ({livro.anoPublicacao})<br/><small>Autor: {autorDoLivro ? autorDoLivro.nome : 'Desconhecido'}</small></div>
                  <div className="grupo-botoes">
                    <button onClick={() => { setEditandoLivroId(livro.id); setTituloEditado(livro.titulo); setAnoEditado(livro.anoPublicacao); setAutorIdEditado(livro.autorId); }} className="btn-acao btn-editar">Editar</button>
                    <button onClick={() => deletarLivro(livro.id)} className="btn-acao btn-excluir">Excluir</button>
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}