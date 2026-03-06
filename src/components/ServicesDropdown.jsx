import { Link } from 'react-router-dom';
import { services } from '../data/servicesData';

export default function ServicesDropdown() {
  return (
    <div className="services-dropdown">
      {services.map((s) => (
        <Link key={s.id} to={s.path} className="dropdown-item">
          <div className="dropdown-item-icon">{s.icon}</div>
          <span>{s.title}</span>
        </Link>
      ))}
    </div>
  );
}
