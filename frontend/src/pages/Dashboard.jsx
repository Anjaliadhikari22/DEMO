import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CalendarDays, CircleCheck, Mail, ShieldCheck } from 'lucide-react';
import ErrorMessage from '../components/common/ErrorMessage.jsx';
import Loader from '../components/common/Loader.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { authService } from '../services/authService.js';
import { formatDisplayDate } from '../utils/formatDate.js';

const metrics = [
  { label: 'JWT status', value: 'Active', icon: ShieldCheck },
  { label: 'Email status', value: 'Verified', icon: CircleCheck },
  { label: 'Today', value: formatDisplayDate(new Date(), 'MMM d'), icon: CalendarDays },
];

function Dashboard() {
  const { updateUser, user } = useAuth();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await authService.getProfile();
        updateUser(response.user);
      } catch (profileError) {
        setError(profileError.message);
        toast.error(profileError.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, [updateUser]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <p className="text-sm font-medium text-brand-600">Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">
          Welcome back, {user?.name || 'there'}
        </h1>
        <p className="mt-2 text-slate-600">This page is protected by your JWT token.</p>
      </div>

      {error ? <ErrorMessage message={error} /> : null}
      {isLoading ? <Loader label="Loading profile" /> : null}

      <div className="grid gap-4 sm:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article className="rounded-md border border-slate-200 bg-white p-5 shadow-soft" key={metric.label}>
              <Icon className="h-5 w-5 text-brand-600" aria-hidden="true" />
              <p className="mt-4 text-sm text-slate-500">{metric.label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-950">{metric.value}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-8 rounded-md border border-slate-200 bg-white p-6 shadow-soft">
        <Mail className="h-5 w-5 text-brand-600" aria-hidden="true" />
        <h2 className="mt-4 text-lg font-semibold text-slate-950">Current user</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-medium text-slate-500">Name</dt>
            <dd className="mt-1 text-slate-950">{user?.name || '-'}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">Email</dt>
            <dd className="mt-1 text-slate-950">{user?.email || '-'}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default Dashboard;
