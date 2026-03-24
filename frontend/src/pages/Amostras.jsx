import { useState } from 'react';
import { FaFlask, FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa';

const amostrasMock = [
  { uuid: "am-001", codigoInterno: "AMT-2024-001", tipoTecido: "Epitelial", dataColeta: "2024-11-15T10:30:00", status: "Aprovada" },
  { uuid: "am-002", codigoInterno: "AMT-2024-002", tipoTecido: "Conjuntivo", dataColeta: "2024-11-16T14:00:00", status: "Em Analise" },
  { uuid: "am-003", codigoInterno: "AMT-2024-003", tipoTecido: "Muscular", dataColeta: "2024-11-17T09:15:00", status: "Aprovada" },
  { uuid: "am-004", codigoInterno: "AMT-2024-004", tipoTecido: "Nervoso", dataColeta: "2024-11-18T11:45:00", status: "Rejeitada" },
  { uuid: "am-005", codigoInterno: "AMT-2024-005", tipoTecido: "Epitelial", dataColeta: "2024-11-19T08:00:00", status: "Em Analise" },
  { uuid: "am-006", codigoInterno: "AMT-2024-006", tipoTecido: "Conjuntivo", dataColeta: "2024-11-20T16:30:00", status: "Aprovada" },
];

const getStatusIcon = (status) => {
  switch (status) {
    case 'Aprovada': return <FaCheckCircle className="me-2 text-success" />;
    case 'Em Analise': return <FaClock className="me-2 text-warning" />;
    case 'Rejeitada': return <FaTimesCircle className="me-2 text-danger" />;
    default: return null;
  }
};

const getStatusBadge = (status) => {
  switch (status) {
    case 'Aprovada': return 'bg-success';
    case 'Em Analise': return 'bg-warning text-dark';
    case 'Rejeitada': return 'bg-danger';
    default: return 'bg-secondary';
  }
};

const Amostras = () => {
  const [amostras] = useState(amostrasMock);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <main>
      <section className="hero bg-light text-center py-5">
        <div className="container">
          <h2 className="display-4 mb-3">Gerenciamento de Amostras</h2>
          <p className="lead">
            Controle e rastreamento de amostras de tecido com codigo interno, tipo e status.
            Baseado na classe <code>Amostra</code> do projeto Java.
          </p>
        </div>
      </section>

      <section className="container py-5">
        <h3 className="mb-4">Amostras Registradas</h3>
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Codigo Interno</th>
                <th>Tipo de Tecido</th>
                <th>Data da Coleta</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {amostras.map((amostra) => (
                <tr key={amostra.uuid}>
                  <td><strong>{amostra.codigoInterno}</strong></td>
                  <td>{amostra.tipoTecido}</td>
                  <td>{formatDate(amostra.dataColeta)}</td>
                  <td>
                    <span className={`badge ${getStatusBadge(amostra.status)}`}>
                      {getStatusIcon(amostra.status)}
                      {amostra.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-light py-5">
        <div className="container">
          <h3 className="text-center mb-4">Tipos de Tecido</h3>
          <div className="row g-4">
            {['Epitelial', 'Conjuntivo', 'Muscular', 'Nervoso'].map((tipo) => (
              <div className="col-md-3" key={tipo}>
                <div className="card h-100 shadow-sm text-center p-4">
                  <FaFlask size={40} className="mx-auto mb-3" style={{ color: '#dc2626' }} />
                  <h5>{tipo}</h5>
                  <p className="text-muted">
                    {amostras.filter(a => a.tipoTecido === tipo).length} amostra(s) registrada(s)
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h3 className="text-center mb-4">Estrutura da Classe Amostra</h3>
        <div className="row">
          <div className="col-md-8 mx-auto">
            <div className="card shadow-sm">
              <div className="card-body">
                <pre className="bg-dark text-light p-3 rounded">
{`public class Amostra {
    private String uuid;
    private String codigoInterno;
    private String tipoTecido;
    private LocalDateTime dataColeta;
    private String status;
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Amostras;
