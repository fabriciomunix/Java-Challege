import { Link } from 'react-router-dom';
import { FaFlask, FaMicroscope, FaBoxOpen, FaUsers } from 'react-icons/fa';

const Home = () => (
  <main>
    <section className="hero bg-light text-center py-5">
      <div className="container">
        <h1>Bem-vindo ao Aurawave</h1>
        <p className="lead">
          Sistema de gestao de amostras, medicoes e produtos para laboratorios.
          Controle completo do seu fluxo de trabalho laboratorial.
        </p>
        <Link to="/produtos" className="btn mt-3" style={{ backgroundColor: '#dc2626', color: '#fff' }}>
          Explorar Produtos
        </Link>
      </div>
    </section>

    <section className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Nossos Recursos</h2>
        <div className="row g-4">
          <div className="col-md-3">
            <div className="card h-100 shadow-sm text-center p-4">
              <FaBoxOpen size={50} className="mx-auto mb-3" style={{ color: '#dc2626' }} />
              <h5>Gestao de Produtos</h5>
              <p>Controle de estoque, validade e situacao de todos os produtos do laboratorio.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card h-100 shadow-sm text-center p-4">
              <FaFlask size={50} className="mx-auto mb-3" style={{ color: '#dc2626' }} />
              <h5>Amostras</h5>
              <p>Gerenciamento completo de amostras de tecido com rastreamento por codigo interno.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card h-100 shadow-sm text-center p-4">
              <FaMicroscope size={50} className="mx-auto mb-3" style={{ color: '#dc2626' }} />
              <h5>Medicoes</h5>
              <p>Registro de medicoes dimensionais com calculo automatico de area e volume.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card h-100 shadow-sm text-center p-4">
              <FaUsers size={50} className="mx-auto mb-3" style={{ color: '#dc2626' }} />
              <h5>Usuarios</h5>
              <p>Controle de acesso com niveis de permissao para diferentes tipos de usuario.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-light py-5">
      <div className="container text-center">
        <h2>Sobre o Projeto</h2>
        <p className="lead">
          O Aurawave e um sistema desenvolvido em Java seguindo o padrao MVC (Model-View-Controller),
          com separacao clara de responsabilidades entre Model, DAO, Service e camada de apresentacao.
          Utiliza JDBC para comunicacao com banco de dados e Maven para gerenciamento de dependencias.
        </p>
        <div className="row mt-4">
          <div className="col-md-4">
            <h4>Padrao MVC</h4>
            <p>Arquitetura organizada com separacao de Model, DAO e Service para manutencao e escalabilidade.</p>
          </div>
          <div className="col-md-4">
            <h4>JDBC + H2</h4>
            <p>Comunicacao com banco de dados via JDBC, utilizando ConnectionFactory para gerenciamento de conexoes.</p>
          </div>
          <div className="col-md-4">
            <h4>Testes Automatizados</h4>
            <p>JUnit 5 para garantir qualidade e correto funcionamento das funcionalidades do sistema.</p>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default Home;
