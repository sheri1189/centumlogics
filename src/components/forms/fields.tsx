import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = { label: string; id: string; error?: string; area?: boolean } & React.ComponentProps<"input"> & React.ComponentProps<"textarea">;

export function Field({ label, id, error, area, ...props }: Props) {
  const Control = (area ? Textarea : Input) as React.ElementType;
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Control id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={area ? "min-h-32" : "h-11"} {...props} />
      {error && <p id={`${id}-error`} className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function Honeypot({ ref }: { ref: React.Ref<HTMLInputElement> }) {
  return (
    <div aria-hidden className="absolute -left-[9999px]">
      <label>Leave this empty<input ref={ref} name="website_url" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
