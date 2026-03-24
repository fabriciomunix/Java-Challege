import { useState } from 'react';
import { FaMicroscope } from 'react-icons/fa';

const calcularArea = (comprimento, largura) => comprimento * largura;
const calcularVolume = (comprimento, largura, altura) => calcularArea(comprimento, largura) * altura;

const medicoesMock = [
  { uuid: "med-001", uuidAmostra: "am-001", comprimentoMm: 10.5, larguraMm: 5.2, alturaMm: 2.1, metodo: "Micrografia", dataMedicao: "2024-11-16T10:00:00" },
  { uuid: "med-002", uuidAmostra: "am-002", comprimentoMm: 8.3, larguraMm: 4.7, alturaMm: 1.8, metodo: "Microscopia Optica", dataMedicao: "2024-11-17T14:30:00" },
  { uuid: "med-003", uuidAmostra: "am-003", comprimentoMm: 15.0, larguraMm: 7.5, alturaMm: 3.0, metodo: "Tomografia", dataMedicao: "2024-11-18T09:00:00" },
  { uuid: "med-004", uuidAmostra: "am-001", comprimentoMm: 12.2, larguraMm: 6.1, alturaMm: 2.5, metodo: "Micrografia", dataMedicao: "2024-11-19T11:15:00" },
  { uuid: "med-005", uuidAmostra: "am-004", comprimentoMm: 9.8, larguraMm: 3.9, alturaMm: 1.5, metodo: "Microscopia Eletronica", dataMedicao: "2024-11-20T08:45:00" },
  { uuid: "med-006", uuidAmostra: "am-005", comprimentoMm: 20.0, larguraMm: 10.0, alturaMm: 4.0, metodo: "Tomografia", dataMedicao: "2024-11-21T16:00:00" },
].map(m => ({
  ...m,
  areaMm2: calcularArea(m.comprimentoMm, m.larguraMm),
  volumeMm3: calcularVolume(m.comprimentoMm, m.larguraMm, m.alturaMm),
}));

const Medicoes = () => {
  const [medicoes] = useState(medicoesMock);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <main>
      <section className="hero bg-light text-center py-5">
        <div className="container">
          <h2 className="display-4 mb-3">Registro de Medicoes</h2>
          <p className="lead">
            Medicoes dimensionais com calculo automatico de area e volume.
            Baseado na classe <code>Medicao</code> e <code>MedicaoService</code> do projeto Java.
          </p>
        </div>
      </section>

      <section className="container py-5">
        <h3 className="mb-4">Tabela de Medicoes</h3>
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Amostra</th>
                <th>Comprimento (mm)</th>
                <th>Largura (mm)</th>
                <th>Altura (mm)</th>
                <th>Area (mm2)</th>
                <th>Volume (mm3)</th>
                <th>Metodo</th>
                <th>Data</th>
              </tr>
            </thead>
            <tbody>
              {medicoes.map((med) => (
                <tr key={med.uuid}>
                  <td>{med.uuidAmostra}</td>
                  <td>{med.comprimentoMm.toFixed(1)}</td>
                  <td>{med.larguraMm.toFixed(1)}</td>
                  <td>{med.alturaMm.toFixed(1)}</td>
                  <td><strong>{med.areaMm2.toFixed(2)}</strong></td>
                  <td><strong>{med.volumeMm3.toFixed(2)}</strong></td>
                  <td>{med.metodo}</td>
                  <td>{formatDate(med.dataMedicao)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-light py-5">
        <div className="container">
          <h3 className="text-center mb-4">Logica de Calculo (MedicaoService)</h3>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <FaMicroscope size={30} className="me-3" style={{ color: '#dc2626' }} />
                    <h5 className="mb-0">calcularArea</h5>
                  </div>
                  <p className="text-muted">Calcula a area da amostra multiplicando comprimento pela largura.</p>
                  <pre className="bg-dark text-light p-3 rounded">
{`public double calcularArea(
    double comprimentoMm,
    double larguraMm) {
    return comprimentoMm * larguraMm;
}`}
                  </pre>
                  <p><strong>Formula:</strong> Area = Comprimento x Largura</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <FaMicroscope size={30} className="me-3" style={{ color: '#dc2626' }} />
                    <h5 className="mb-0">calcularVolume</h5>
                  </div>
                  <p className="text-muted">Calcula o volume da amostra multiplicando a area pela altura.</p>
                  <pre className="bg-dark text-light p-3 rounded">
{`public double calcularVolume(
    double comprimentoMm,
    double larguraMm,
    double alturaMm) {
    return calcularArea(comprimentoMm,
        larguraMm) * alturaMm;
}`}
                  </pre>
                  <p><strong>Formula:</strong> Volume = Area x Altura</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Medicoes;
