import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, Home } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className='header'>
      <div className='header-content'>
        <h1 className='header-title'>{title}</h1>

        <div className='header-actions'>
          <Link to='/' className='header-home-btn'>
            <Home size={20} />
          </Link>
          <button
            className='header-profile-btn'
            onClick={() => navigate('/profile')}
          >
            <User size={20} />
          </button>
          <button className='header-logout-btn' onClick={logout}>
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
