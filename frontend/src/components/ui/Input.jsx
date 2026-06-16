function Input({ error, id, label, name, type = 'text', ...props }) {
  const inputId = id || name;

  return (
    <div className="space-y-2">
      {label ? (
        <label className="text-sm font-medium text-slate-700" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <input
        className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        id={inputId}
        name={name}
        type={type}
        {...props}
      />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}

export default Input;
