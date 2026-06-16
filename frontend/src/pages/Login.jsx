import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/common/ErrorMessage.jsx';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import { ROUTES } from '../constants/appConstants.js';
import { authService } from '../services/authService.js';

function Login() {
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const redirectTo = location.state?.from?.pathname || ROUTES.DASHBOARD;
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values) => {
    setError('');

    try {
      const response = await authService.login(values);
      toast.success(response.message || 'Login OTP sent to your email');
      navigate(ROUTES.VERIFY_LOGIN_OTP, {
        state: {
          devOtp: response.devOtp,
          email: values.email,
          redirectTo,
        },
      });
    } catch (submitError) {
      setError(submitError.message);
      toast.error(submitError.message);
    }
  };

  return (
    <section className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6">
      <div className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
        <h1 className="text-2xl font-bold text-slate-950">Login</h1>
        <p className="mt-2 text-sm text-slate-600">Access your dashboard workspace.</p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {error ? <ErrorMessage message={error} /> : null}
          <Input
            error={errors.email?.message}
            label="Email"
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
          <Input
            error={errors.password?.message}
            label="Password"
            type="password"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
          />
          <Button className="w-full" isLoading={isSubmitting} type="submit">
            Login
          </Button>
        </form>

        <p className="mt-6 text-sm text-slate-600">
          Need an account?{' '}
          <Link className="font-semibold text-brand-600 hover:text-brand-700" to={ROUTES.REGISTER}>
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
