import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import HomePage from './pages/Home';
import ProfilePage from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';

function NotFound() {
  return (
    <div className='container'>
      <div className='card'>
        <h1 className='heading-primary'>404</h1>
        <p className='text-muted'>Stranica nije pronađena.</p>
        <div className='divider' />
        <Link className='link' to='/login'>
          Natrag na prijavu
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Routes>
        <Route
          path='/'
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path='/profile'
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  );
}
