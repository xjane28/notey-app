import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '../components/Input';
import Button from '../components/Button';
import AuthCard from '../components/AuthCard';
import { loginSchema, type LoginInput } from '../lib/schemas';
import { LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from?.pathname || '/';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      await login(data.email, data.password);
      navigate(from, { replace: true });
    } catch (error) {
      setError('root', {
        message: error instanceof Error ? error.message : 'Došlo je do greške',
      });
    }
  };

  return (
    <AuthCard
      title='Prijava'
      subtitle='Dobrodošli natrag — unesite podatke.'
      footer={
        <p className='text-muted'>
          Nemaš račun?{' '}
          <Link className='link' to='/register'>
            Registriraj se
          </Link>
        </p>
      }
    >
      <form
        className='form full-width'
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className='auth-form-content'>
          {errors.root && (
            <div className='error-message'>{errors.root.message}</div>
          )}
          <Input
            label='E-pošta'
            placeholder='email@primjer.com'
            type='email'
            {...register('email')}
            error={errors.email?.message}
            className='full-width'
          />
          <Input
            label='Lozinka'
            placeholder='••••••••'
            type='password'
            {...register('password')}
            error={errors.password?.message}
            className='full-width'
          />
          <Button
            leftIcon={LogIn}
            fullWidth
            loading={isSubmitting}
            type='submit'
          >
            {isSubmitting ? 'Prijava...' : 'Prijavi se'}
          </Button>
        </div>
      </form>
    </AuthCard>
  );
}
