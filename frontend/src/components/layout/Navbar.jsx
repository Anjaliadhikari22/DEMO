import { Link, NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { LogOut, Menu, ShieldCheck } from 'lucide-react';
import { APP_NAME, ROUTES } from '../../constants/appConstants.js';
import { useAuth } from '../../hooks/useAuth.js';
import Button from '../ui/Button.jsx';

function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const navLinkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'
    }`;

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link className="flex items-center gap-2 font-semibold text-slate-950" to={ROUTES.HOME}>
          <ShieldCheck className="h-6 w-6 text-brand-600" aria-hidden="true" />
          <span>{APP_NAME}</span>
        </Link>

        <div className="hidden items-center gap-2 sm:flex">
          <NavLink className={navLinkClass} to={ROUTES.HOME}>
            Home
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink className={navLinkClass} to={ROUTES.DASHBOARD}>
                Dashboard
              </NavLink>
              <Button onClick={handleLogout} variant="ghost">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <NavLink className={navLinkClass} to={ROUTES.LOGIN}>
                Login
              </NavLink>
              <Link to={ROUTES.REGISTER}>
                <Button>Register</Button>
              </Link>
            </>
          )}
        </div>

        <Menu className="h-6 w-6 text-slate-600 sm:hidden" aria-hidden="true" />
      </nav>
    </header>
  );
}

export default Navbar;
