import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/common/ErrorMessage.jsx';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import { ROUTES } from '../constants/appConstants.js';
import { useAuth } from '../hooks/useAuth.js';
import { authService } from '../services/authService.js';

function VerifyLoginOtp() {
  const [error, setError] = useState('');
  const { saveSession } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const redirectTo = location.state?.redirectTo || ROUTES.DASHBOARD;
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm({
    defaultValues: {
      email: location.state?.email || '',
      otp: location.state?.devOtp || '',
    },
  });

  const onSubmit = async (values) => {
    setError('');

    try {
      const response = await authService.verifyLoginOtp(values);
      saveSession(response);
      toast.success(response.message || 'Login verified successfully');
      navigate(redirectTo, { replace: true });
    } catch (submitError) {
      setError(submitError.message);
      toast.error(submitError.message);
    }
  };

  return (
    <section className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6">
      <div className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
        <h1 className="text-2xl font-bold text-slate-950">Verify login OTP</h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter the OTP sent to your email to access your dashboard.
        </p>
        {location.state?.devOtp ? (
          <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
            Demo OTP: {location.state.devOtp}
          </p>
        ) : null}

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
            error={errors.otp?.message}
            inputMode="numeric"
            label="OTP"
            maxLength={6}
            {...register('otp', {
              required: 'OTP is required',
              pattern: {
                value: /^\d{6}$/,
                message: 'Enter a valid 6-digit OTP',
              },
            })}
          />
          <Button className="w-full" isLoading={isSubmitting} type="submit">
            Verify login
          </Button>
        </form>

        <p className="mt-6 text-sm text-slate-600">
          Need a new OTP?{' '}
          <Link className="font-semibold text-brand-600 hover:text-brand-700" to={ROUTES.LOGIN}>
            Login again
          </Link>
        </p>
      </div>
    </section>
  );
}

export default VerifyLoginOtp;
