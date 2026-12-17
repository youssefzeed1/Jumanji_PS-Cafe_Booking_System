import { cn } from "@/lib/utils";

export function FormField({
  id,
  label,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-muted">
        {label}
      </label>
      <input
        id={id}
        className={cn(
          "w-full rounded-md border bg-background px-3 py-2.5 text-sm focus:outline-none",
          error ? "border-jumanji-red" : "border-border focus:border-jumanji-red"
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-jumanji-red">{error}</p>}
    </div>
  );
}
