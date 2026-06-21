import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

export default function Emprestimos() {
  const [emprestimos, setEmprestimos] = useState([]);
  const [livros, setLivros] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  const [livroIdEmprestimo, setLivroIdEmprestimo] = useState("");
  const [usuarioIdEmprestimo, setUsuarioIdEmprestimo] = useState("");
  const [dataEmprestimo, setDataEmprestimo] = useState("");
  const [dataDevolucao, setDataDevolucao] = useState("");

  const [editandoEmprestimoId, setEditandoEmprestimoId] = useState(null);
  const [livroIdEmprestimoEditado, setLivroIdEmprestimoEditado] = useState("");
  const [usuarioIdEmprestimoEditado, setUsuarioIdEmprestimoEditado] = useState("");
  const [dataEmprestimoEditada, setDataEmprestimoEditada] = useState("");
  const [dataDevolucaoEditada, setDataDevolucaoEditada] = useState("");

  const carregarDados = () => {
    fetch('https://localhost:7069/api/Emprestimos').then(res => res.json()).then(dados => setEmprestimos(dados));
    fetch('https://localhost:7069/api/Livros').then(res => res.json()).then(dados => setLivros(dados));
    fetch('https://localhost:7069/api/Usuarios').then(res => res.json()).then(dados => setUsuarios(dados));
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const adicionarEmprestimo = (e) => {
    e.preventDefault();
    fetch('https://localhost:7069/api/Emprestimos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ livroId: parseInt(livroIdEmprestimo), usuarioId: parseInt(usuarioIdEmprestimo), dataEmprestimo, dataDevolucao: dataDevolucao || null })
    }).then(res => { 
      if (res.ok) { 
        setLivroIdEmprestimo(""); setUsuarioIdEmprestimo(""); setDataEmprestimo(""); setDataDevolucao(""); 
        carregarDados(); 
        Swal.fire({ title: 'Registrado!', text: 'Empréstimo salvo com sucesso.', icon: 'success', timer: 2000, showConfirmButton: false });
      } 
    });
  };

  const deletarEmprestimo = (id) => {
    Swal.fire({
      title: 'Tem certeza?',
      text: "Isso apagará o registro deste empréstimo.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Sim, excluir!',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://localhost:7069/api/Emprestimos/${id}`, { method: 'DELETE' })
          .then(res => { 
            if (res.ok) {
              carregarDados();
              Swal.fire('Excluído!', 'O empréstimo foi apagado.', 'success');
            } 
          });
      }
    });
  };

  const salvarEdicaoEmprestimo = (id) => {
    fetch(`https://localhost:7069/api/Emprestimos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, livroId: parseInt(livroIdEmprestimoEditado), usuarioId: parseInt(usuarioIdEmprestimoEditado), dataEmprestimo: dataEmprestimoEditada, dataDevolucao: dataDevolucaoEditada || null })
    }).then(res => { if (res.ok) { setEditandoEmprestimoId(null); carregarDados(); } });
  };

  return (
    <div>
      <h2>Registrar Empréstimo</h2>
      <form onSubmit={adicionarEmprestimo} className="form-cadastro">
        <div className="form-linha" style={{ margin: 0 }}>
          <select value={livroIdEmprestimo} onChange={(e) => setLivroIdEmprestimo(e.target.value)} required className="select-custom" style={{ flex: 1 }}>
            <option value="">Selecione o Livro...</option>
            {livros.map(l => <option key={l.id} value={l.id}>{l.titulo}</option>)}
          </select>
          <select value={usuarioIdEmprestimo} onChange={(e) => setUsuarioIdEmprestimo(e.target.value)} required className="select-custom" style={{ flex: 1 }}>
            <option value="">Selecione o Usuário...</option>
            {usuarios.map(u => <option key={u.id} value={u.id}>{u.nome}</option>)}
          </select>
        </div>

        <div className="form-linha" style={{ margin: 0 }}>
          <div className="form-grupo-data">
            <label>Data de Retirada:</label>
            <input type="date" value={dataEmprestimo} onChange={(e) => setDataEmprestimo(e.target.value)} required className="input-texto" style={{ width: "100%", boxSizing: "border-box" }} />
          </div>
          <div className="form-grupo-data">
            <label>Devolução (Opcional):</label>
            <input type="date" value={dataDevolucao} onChange={(e) => setDataDevolucao(e.target.value)} className="input-texto" style={{ width: "100%", boxSizing: "border-box" }} />
          </div>
        </div>
        <button type="submit" className="btn-acao btn-salvar" style={{ marginTop: '5px' }}>Salvar Empréstimo</button>
      </form>

      <h2>Histórico de Empréstimos</h2>
      <ul className="lista-dados">
        {emprestimos.map(emp => {
          const livroDoEmp = livros.find(l => l.id === emp.livroId);
          const usuarioDoEmp = usuarios.find(u => u.id === emp.usuarioId);
          return (
            <li key={emp.id} className="item-lista">
              {editandoEmprestimoId === emp.id ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                  <select value={livroIdEmprestimoEditado} onChange={(e) => setLivroIdEmprestimoEditado(e.target.value)} className="select-custom">
                    {livros.map(l => <option key={l.id} value={l.id}>{l.titulo}</option>)}
                  </select>
                  <select value={usuarioIdEmprestimoEditado} onChange={(e) => setUsuarioIdEmprestimoEditado(e.target.value)} className="select-custom">
                    {usuarios.map(u => <option key={u.id} value={u.id}>{u.nome}</option>)}
                  </select>
                  <div className="form-linha" style={{ margin: 0 }}>
                    <input type="date" value={dataEmprestimoEditada} onChange={(e) => setDataEmprestimoEditada(e.target.value)} className="input-texto" style={{ flex: 1 }} />
                    <input type="date" value={dataDevolucaoEditada} onChange={(e) => setDataDevolucaoEditada(e.target.value)} className="input-texto" style={{ flex: 1 }} />
                  </div>
                  <div className="grupo-botoes">
                    <button onClick={() => salvarEdicaoEmprestimo(emp.id)} className="btn-acao btn-salvar-inline">OK</button>
                    <button onClick={() => setEditandoEmprestimoId(null)} className="btn-acao btn-cancelar">Cancelar</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="item-conteudo">
                    <strong>Livro:</strong> {livroDoEmp ? livroDoEmp.titulo : 'Desconhecido'}<br/>
                    <small>Leitor: {usuarioDoEmp ? usuarioDoEmp.nome : 'Desconhecido'}</small><br/>
                    <small style={{ fontWeight: '500' }}>
                      Retirada: {emp.dataEmprestimo ? new Date(emp.dataEmprestimo).toLocaleDateString('pt-BR') : '-'} | 
                      Devolvido: {emp.dataDevolucao ? new Date(emp.dataDevolucao).toLocaleDateString('pt-BR') : 'Pendente ⏳'}
                    </small>
                  </div>
                  <div className="grupo-botoes">
                    <button onClick={() => { setEditandoEmprestimoId(emp.id); setLivroIdEmprestimoEditado(emp.livroId); setUsuarioIdEmprestimoEditado(emp.usuarioId); setDataEmprestimoEditada(emp.dataEmprestimo.substring(0, 10)); setDataDevolucaoEditada(emp.dataDevolucao ? emp.dataDevolucao.substring(0, 10) : ""); }} className="btn-acao btn-editar">Editar</button>
                    <button onClick={() => deletarEmprestimo(emp.id)} className="btn-acao btn-excluir">Excluir</button>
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