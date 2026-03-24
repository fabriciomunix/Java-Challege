import { useState } from 'react';
import { FaBoxOpen, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';

const produtosMock = [
  { uuid: "a1b2c3d4", nome: "Formol 10%", quantidade: 20, estoqueMinimo: 30, situacao: "Ativo", validade: "2025-06-15" },
  { uuid: "e5f6g7h8", nome: "Lamina Histologica", quantidade: 150, estoqueMinimo: 50, situacao: "Ativo", validade: "2026-01-20" },
  { uuid: "i9j0k1l2", nome: "Parafina Pura", quantidade: 8, estoqueMinimo: 15, situacao: "Ativo", validade: "2025-09-10" },
  { uuid: "m3n4o5p6", nome: "Corante Hematoxilina", quantidade: 45, estoqueMinimo: 20, situacao: "Ativo", validade: "2025-12-01" },
  { uuid: "q7r8s9t0", nome: "Alcool Absoluto", quantidade: 5, estoqueMinimo: 25, situacao: "Inativo", validade: "2025-03-30" },
  { uuid: "u1v2w3x4", nome: "Xilol PA", quantidade: 60, estoqueMinimo: 30, situacao: "Ativo", validade: "2026-04-15" },
];

const estoqueAbaixoDoMinimo = (produto) => produto.quantidade < produto.estoqueMinimo;

const Produtos = () => {
  const [produtos] = useState(produtosMock);

  return (
    <main>
      <section className="hero bg-light text-center py-5">
        <div className="container">
          <h2 className="display-4 mb-3">Gestao de Produtos</h2>
          <p className="lead">
            Controle de estoque, validade e situacao de todos os produtos do laboratorio.
            Baseado na classe <code>Produto</code> do projeto Java.
          </p>
        </div>
      </section>

      <section className="container py-5">
        <h3 className="mb-4">Inventario de Produtos</h3>
        <div className="row g-4">
          {produtos.map((produto) => (
            <div className="col-md-4" key={produto.uuid}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <FaBoxOpen size={30} className="me-3" style={{ color: '#dc2626' }} />
                    <h5 className="card-title mb-0">{produto.nome}</h5>
                  </div>
                  <ul className="list-unstyled">
                    <li><strong>UUID:</strong> {produto.uuid}</li>
                    <li><strong>Quantidade:</strong> {produto.quantidade}</li>
                    <li><strong>Estoque Minimo:</strong> {produto.estoqueMinimo}</li>
                    <li><strong>Situacao:</strong>{' '}
                      <span className={`badge ${produto.situacao === 'Ativo' ? 'bg-success' : 'bg-secondary'}`}>
                        {produto.situacao}
                      </span>
                    </li>
                    <li><strong>Validade:</strong> {produto.validade}</li>
                  </ul>
                  <div className="mt-3">
                    {estoqueAbaixoDoMinimo(produto) ? (
                      <div className="alert alert-danger d-flex align-items-center py-2" role="alert">
                        <FaExclamationTriangle className="me-2" />
                        Estoque abaixo do minimo!
                      </div>
                    ) : (
                      <div className="alert alert-success d-flex align-items-center py-2" role="alert">
                        <FaCheckCircle className="me-2" />
                        Estoque adequado
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-light py-5">
        <div className="container">
          <h3 className="text-center mb-4">Logica de Negocio (ProdutoService)</h3>
          <div className="row">
            <div className="col-md-6 mx-auto">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5>estoqueAbaixoDoMinimo(Produto p)</h5>
                  <p className="text-muted">Verifica se a quantidade do produto esta abaixo do estoque minimo definido.</p>
                  <pre className="bg-dark text-light p-3 rounded">
{`public boolean estoqueAbaixoDoMinimo(Produto p) {
    return p.getQuantidade() < p.getEstoqueMinimo();
}`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Produtos;
