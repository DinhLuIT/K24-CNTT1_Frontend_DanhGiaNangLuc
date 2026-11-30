import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="app-header">
      <Link to="/products" className="brand">BookNest Admin</Link>
    </header>
  );
}
