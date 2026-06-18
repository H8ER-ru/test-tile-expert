interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

export function Field({ label, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <label className="text-[10px] font-bold tracking-wider text-brown uppercase">{label}</label>
      {children}
      {error && <p className="text-[10px] text-terracotta">{error}</p>}
    </div>
  );
}
