import { AlertCircle } from 'lucide-react';

function ErrorMessage({ message = 'Something went wrong.' }) {
  return (
    <div className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-800">
      <AlertCircle className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}

export default ErrorMessage;
