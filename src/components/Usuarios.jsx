import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [nomeUsuario, setNomeUsuario] = useState("");
  const [emailUsuario, setEmailUsuario] = useState("");
  const [telefoneUsuario, setTelefoneUsuario] = useState("");

  const [editandoUsuarioId, setEditandoUsuarioId] = useState(null);
  const [nomeUsuarioEditado, setNomeUsuarioEditado] = useState("");
  const [emailUsuarioEditado, setEmailUsuarioEditado] = useState("");
  const [telefoneUsuarioEditado, setTelefoneUsuarioEditado] = useState("");

  const carregarUsuarios = () => {
    fetch('https://localhost:7069/api/Usuarios')
      .then(res => res.json())
      .then(dados => setUsuarios(dados));
  };

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const adicionarUsuario = (e) => {
    e.preventDefault();
    fetch('https://localhost:7069/api/Usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome: nomeUsuario, email: emailUsuario, telefone: telefoneUsuario })
    }).then(res => { 
      if (res.ok) { 
        setNomeUsuario(""); setEmailUsuario(""); setTelefoneUsuario(""); 
        carregarUsuarios(); 
        Swal.fire({ title: 'Sucesso!', text: 'Usuário cadastrado com sucesso.', icon: 'success', timer: 2000, showConfirmButton: false });
      } 
    });
  };

  const deletarUsuario = (id) => {
    Swal.fire({
      title: 'Tem certeza?',
      text: "Você removerá este usuário do sistema.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Sim, excluir!',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://localhost:7069/api/Usuarios/${id}`, { method: 'DELETE' })
          .then(res => { 
            if (res.ok) {
              carregarUsuarios();
              Swal.fire('Excluído!', 'O usuário foi removido.', 'success');
            } 
          });
      }
    });
  };

  const salvarEdicaoUsuario = (id) => {
    fetch(`https://localhost:7069/api/Usuarios/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: id, nome: nomeUsuarioEditado, email: emailUsuarioEditado, telefone: telefoneUsuarioEditado })
    }).then(res => { if (res.ok) { setEditandoUsuarioId(null); carregarUsuarios(); } });
  };

  return (
    <div>
      <h2>Cadastrar Novo Usuário</h2>
      <form onSubmit={adicionarUsuario} className="form-cadastro">
        <input type="text" placeholder="Nome Completo..." value={nomeUsuario} onChange={(e) => setNomeUsuario(e.target.value)} required className="input-texto" />
        <div className="form-linha" style={{ margin: 0 }}>
          <input type="email" placeholder="E-mail" value={emailUsuario} onChange={(e) => setEmailUsuario(e.target.value)} required className="input-texto" style={{ flex: 1 }} />
          <input type="text" placeholder="Telefone" value={telefoneUsuario} onChange={(e) => setTelefoneUsuario(e.target.value)} required className="input-texto" style={{ flex: 1 }} />
        </div>
        <button type="submit" className="btn-acao btn-salvar">Salvar Usuário</button>
      </form>

      <h2>Usuários Cadastrados</h2>
      <ul className="lista-dados">
        {usuarios.map(usuario => (
          <li key={usuario.id} className="item-lista">
            {editandoUsuarioId === usuario.id ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                <input type="text" value={nomeUsuarioEditado} onChange={(e) => setNomeUsuarioEditado(e.target.value)} className="input-texto" />
                <div className="form-linha" style={{ margin: 0 }}>
                  <input type="email" value={emailUsuarioEditado} onChange={(e) => setEmailUsuarioEditado(e.target.value)} className="input-texto" style={{ flex: 1 }} />
                  <input type="text" value={telefoneUsuarioEditado} onChange={(e) => setTelefoneUsuarioEditado(e.target.value)} className="input-texto" style={{ flex: 1 }} />
                </div>
                <div className="grupo-botoes">
                  <button onClick={() => salvarEdicaoUsuario(usuario.id)} className="btn-acao btn-salvar-inline">OK</button>
                  <button onClick={() => setEditandoUsuarioId(null)} className="btn-acao btn-cancelar">Cancelar</button>
                </div>
              </div>
            ) : (
              <>
                <div className="item-conteudo"><strong>{usuario.nome}</strong><br/><small>Email: {usuario.email} | Tel: {usuario.telefone}</small></div>
                <div className="grupo-botoes">
                  <button onClick={() => { setEditandoUsuarioId(usuario.id); setNomeUsuarioEditado(usuario.nome); setEmailUsuarioEditado(usuario.email); setTelefoneUsuarioEditado(usuario.telefone); }} className="btn-acao btn-editar">Editar</button>
                  <button onClick={() => deletarUsuario(usuario.id)} className="btn-acao btn-excluir">Excluir</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}