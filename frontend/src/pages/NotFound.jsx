import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import { ROUTES } from '../constants/appConstants.js';

function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">404</p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">Page not found</h1>
      <p className="mt-4 text-slate-600">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link className="mt-8" to={ROUTES.HOME}>
        <Button>Back home</Button>
      </Link>
    </section>
  );
}

export default NotFound;
