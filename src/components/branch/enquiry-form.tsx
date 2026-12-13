"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const field =
  "w-full border border-input bg-background px-3 py-2.5 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";

export function EnquiryForm({
  branchName,
  number,
  programmes,
}: {
  branchName: string;
  number: string;
  programmes: string[];
}) {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = [
      `Hello ${branchName}, I would like to know more.`,
      `Name: ${d.get("name")}`,
      `Age: ${d.get("age")}`,
      d.get("interest") && `Interested in: ${d.get("interest")}`,
      `Message: ${d.get("message") || "-"}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 border bg-background p-7">
      <div className="grid gap-2">
        <Label htmlFor="name" className="text-xs uppercase tracking-wider">
          Student’s name
        </Label>
        <Input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="h-11 rounded-none"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="age" className="text-xs uppercase tracking-wider">
          Age
        </Label>
        <Input
          id="age"
          name="age"
          required
          inputMode="numeric"
          className="h-11 rounded-none"
        />
      </div>
      {programmes.length > 0 && (
        <div className="grid gap-2">
          <Label
            htmlFor="interest"
            className="text-xs uppercase tracking-wider"
          >
            Interested in
          </Label>
          <select id="interest" name="interest" className={field}>
            {programmes.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor="message" className="text-xs uppercase tracking-wider">
          Message (optional)
        </Label>
        <textarea id="message" name="message" rows={3} className={field} />
      </div>
      <button
        type="submit"
        className="btn-cut h-12 bg-primary px-8 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90"
      >
        Send on WhatsApp
      </button>
    </form>
  );
}
