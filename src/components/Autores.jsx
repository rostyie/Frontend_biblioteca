import { useState, useEffect } from 'react';
import Swal from 'sweetalert2'; // 1. Importando o SweetAlert2

export default function Autores() {
  const [autores, setAutores] = useState([]);
  const [nomeAutor, setNomeAutor] = useState("");
  const [editandoAutorId, setEditandoAutorId] = useState(null);
  const [nomeAutorEditado, setNomeAutorEditado] = useState("");

  const carregarAutores = () => {
    fetch('https://localhost:7069/api/Autores')
      .then(res => res.json())
      .then(dados => setAutores(dados))
      .catch(erro => console.error("Erro ao carregar autores:", erro));
  };

  useEffect(() => {
    carregarAutores();
  }, []);

  // 2. Alerta de Sucesso ao Adicionar
  const adicionarAutor = (e) => {
    e.preventDefault();
    fetch('https://localhost:7069/api/Autores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome: nomeAutor })
    }).then(res => { 
      if (res.ok) { 
        setNomeAutor(""); 
        carregarAutores(); 
        
        // Dispara o alerta verde bonitão!
        Swal.fire({
          title: 'Sucesso!',
          text: 'Autor cadastrado com sucesso.',
          icon: 'success',
          timer: 2000, // Some sozinho depois de 2 segundos
          showConfirmButton: false
        });
      } 
    });
  };

  // 3. Alerta de Confirmação ao Excluir
  const deletarAutor = (id) => {
    Swal.fire({
      title: 'Tem certeza?',
      text: "Isso apagará este autor e todos os livros vinculados a ele!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444', // Vermelho do nosso CSS
      cancelButtonColor: '#64748b',  // Cinza do nosso CSS
      confirmButtonText: 'Sim, excluir!',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      // Se o usuário clicou no botão "Sim, excluir!"
      if (result.isConfirmed) {
        fetch(`https://localhost:7069/api/Autores/${id}`, { method: 'DELETE' })
          .then(res => { 
            if (res.ok) {
              carregarAutores();
              Swal.fire('Excluído!', 'O autor foi removido do banco.', 'success');
            } 
          });
      }
    });
  };

  const salvarEdicaoAutor = (id) => {
    fetch(`https://localhost:7069/api/Autores/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: id, nome: nomeAutorEditado })
    }).then(res => { if (res.ok) { setEditandoAutorId(null); carregarAutores(); } });
  };

  return (
    <div>
      <h2>Cadastrar Novo Autor</h2>
      <form onSubmit={adicionarAutor} className="form-linha">
        <input type="text" placeholder="Nome do autor..." value={nomeAutor} onChange={(e) => setNomeAutor(e.target.value)} required className="input-texto" style={{ flex: 1 }} />
        <button type="submit" className="btn-acao btn-salvar-inline">Salvar</button>
      </form>

      <h2>Autores Cadastrados</h2>
      <ul className="lista-dados">
        {autores.map(autor => (
          <li key={autor.id} className="item-lista">
            {editandoAutorId === autor.id ? (
              <div style={{ display: 'flex', gap: '10px', flex: 1 }}>
                <input type="text" value={nomeAutorEditado} onChange={(e) => setNomeAutorEditado(e.target.value)} className="input-texto" style={{ flex: 1 }} />
                <button onClick={() => salvarEdicaoAutor(autor.id)} className="btn-acao btn-salvar-inline">OK</button>
                <button onClick={() => setEditandoAutorId(null)} className="btn-acao btn-cancelar">Cancelar</button>
              </div>
            ) : (
              <>
                <div className="item-conteudo"><strong>{autor.nome}</strong><br/><small>ID: {autor.id}</small></div>
                <div className="grupo-botoes">
                  <button onClick={() => { setEditandoAutorId(autor.id); setNomeAutorEditado(autor.nome); }} className="btn-acao btn-editar">Editar</button>
                  <button onClick={() => deletarAutor(autor.id)} className="btn-acao btn-excluir">Excluir</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}