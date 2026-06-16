import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/common/ErrorMessage.jsx';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import { ROUTES } from '../constants/appConstants.js';
import { authService } from '../services/authService.js';

function Register() {
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    control,
    register,
  } = useForm({
    defaultValues: {
      confirmPassword: '',
      email: '',
      name: '',
      password: '',
    },
  });

  const password = useWatch({ control, name: 'password' });

  const onSubmit = async (values) => {
    setError('');

    try {
      const response = await authService.register({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      toast.success(response.message || 'OTP sent to your email');
      navigate(ROUTES.VERIFY_REGISTER_OTP, {
        state: {
          devOtp: response.devOtp,
          email: values.email,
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
        <h1 className="text-2xl font-bold text-slate-950">Register</h1>
        <p className="mt-2 text-sm text-slate-600">Create an account to continue.</p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {error ? <ErrorMessage message={error} /> : null}
          <Input
            error={errors.name?.message}
            label="Name"
            {...register('name', { required: 'Name is required' })}
          />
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
          <Input
            error={errors.confirmPassword?.message}
            label="Confirm password"
            type="password"
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) => value === password || 'Passwords do not match',
            })}
          />
          <Button className="w-full" isLoading={isSubmitting} type="submit">
            Create account
          </Button>
        </form>

        <p className="mt-6 text-sm text-slate-600">
          Already registered?{' '}
          <Link className="font-semibold text-brand-600 hover:text-brand-700" to={ROUTES.LOGIN}>
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
