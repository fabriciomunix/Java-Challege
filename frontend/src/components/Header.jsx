import { Link } from 'react-router-dom';

const Header = () => (
  <header className="text-white p-3" style={{ backgroundColor: '#dc2626' }}>
    <nav className="container navbar navbar-expand-lg navbar-light">
      <Link to="/" className="navbar-brand d-flex align-items-center">
        <h1 className="mb-0 fs-4 text-white">Aurawave</h1>
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link to="/" className="nav-link text-white">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/produtos" className="nav-link text-white">Produtos</Link>
          </li>
          <li className="nav-item">
            <Link to="/amostras" className="nav-link text-white">Amostras</Link>
          </li>
          <li className="nav-item">
            <Link to="/medicoes" className="nav-link text-white">Medicoes</Link>
          </li>
          <li className="nav-item">
            <Link to="/contato" className="nav-link text-white">Contato</Link>
          </li>
        </ul>
      </div>
    </nav>
  </header>
);

export default Header;
