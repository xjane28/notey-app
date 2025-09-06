import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '../components/Input';
import Button from '../components/Button';
import AuthCard from '../components/AuthCard';
import { registerSchema, type RegisterInput } from '../lib/schemas';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirm: '' },
  });

  const onSubmit = async (data: RegisterInput) => {
    try {
      await registerUser(data.email, data.name, data.password);
      navigate('/', { replace: true });
    } catch (error) {
      setError('root', {
        message: error instanceof Error ? error.message : 'Došlo je do greške',
      });
    }
  };

  return (
    <AuthCard
      title='Registracija'
      subtitle='Kreiraj račun i kreni s dopisivanjem.'
      footer={
        <p className='text-muted'>
          Već imaš račun?{' '}
          <Link className='link' to='/login'>
            Prijava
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
            label='Ime'
            placeholder='Ime'
            {...register('name')}
            error={errors.name?.message}
            autoComplete='name'
          />
          <Input
            label='E-pošta'
            placeholder='email@primjer.com'
            type='email'
            {...register('email')}
            error={errors.email?.message}
            autoComplete='email'
          />
          <Input
            label='Lozinka'
            placeholder='Najmanje 8 znakova'
            type='password'
            {...register('password')}
            error={errors.password?.message}
            autoComplete='new-password'
          />
          <Input
            label='Potvrdi lozinku'
            placeholder='Ponovite lozinku'
            type='password'
            {...register('confirm')}
            error={errors.confirm?.message}
            autoComplete='new-password'
          />

          <Button
            leftIcon={UserPlus}
            fullWidth
            loading={isSubmitting}
            type='submit'
          >
            {isSubmitting ? 'Kreiranje...' : 'Kreiraj račun'}
          </Button>
        </div>
      </form>
    </AuthCard>
  );
}
