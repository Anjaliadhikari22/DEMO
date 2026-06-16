import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Gauge, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import { ROUTES } from '../constants/appConstants.js';

const features = [
  {
    icon: Shield,
    title: 'Protected workflows',
    description: 'Route guards and persistent auth state are ready for real APIs.',
  },
  {
    icon: Gauge,
    title: 'Fast by default',
    description: 'Vite, modular imports, and focused components keep the app responsive.',
  },
  {
    icon: CheckCircle2,
    title: 'Production structure',
    description: 'Services, hooks, context, constants, and UI live in predictable folders.',
  },
];

function Home() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.45 }}
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-600">
          Modern React starter
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
          A clean frontend foundation for production applications.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Built with React 19, React Router, Axios, Tailwind CSS, Framer Motion, forms,
          notifications, and a scalable folder structure.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to={ROUTES.REGISTER}>
            <Button className="w-full sm:w-auto">
              Get started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
          <Link to={ROUTES.LOGIN}>
            <Button className="w-full sm:w-auto" variant="secondary">
              Sign in
            </Button>
          </Link>
        </div>
      </motion.div>

      <div className="grid gap-4">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <motion.article
              className="rounded-md border border-slate-200 bg-white p-5 shadow-soft"
              initial={{ opacity: 0, y: 12 }}
              key={feature.title}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Icon className="mb-4 h-6 w-6 text-brand-600" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-slate-950">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default Home;
