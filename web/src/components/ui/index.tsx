"use client";
import { Children, isValidElement, useEffect, useState, type ReactElement, type ReactNode, type ButtonHTMLAttributes, type InputHTMLAttributes, type SelectHTMLAttributes } from "react";
import { DURUM_ETIKET } from "@/lib/format";

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");

export function PageHeader({ title, desc, children }: { title: string; desc?: string; children?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">{title}</h1>
        {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("rounded-xl border border-slate-200 bg-white p-4 shadow-sm", className)}>{children}</div>;
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost" | "success";
  size?: "sm" | "md";
};
export function Button({ variant = "primary", size = "md", className, ...p }: BtnProps) {
  const v = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    secondary: "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
    danger: "bg-rose-600 text-white hover:bg-rose-700",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
    ghost: "text-slate-600 hover:bg-slate-100",
  }[variant];
  return (
    <button
      {...p}
      className={cx(
        "inline-flex items-center justify-center rounded-lg font-medium transition disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-2 text-sm",
        v,
        className,
      )}
    />
  );
}

const fieldCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200";

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-slate-600">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-slate-400">{hint}</span>}
    </label>
  );
}
export function Input(p: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={cx(fieldCls, p.className)} />;
}
export function Select(p: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...p} className={cx(fieldCls, p.className)} />;
}

const RENK: Record<string, string> = {
  BEKLIYOR: "bg-amber-100 text-amber-800",
  ONAYLANDI: "bg-sky-100 text-sky-800",
  REDDEDILDI: "bg-rose-100 text-rose-800",
  IPTAL: "bg-slate-100 text-slate-600",
  TESLIM_ALINDI: "bg-emerald-100 text-emerald-800",
  ACIK: "bg-amber-100 text-amber-800",
  UYGULANDI: "bg-emerald-100 text-emerald-800",
  GIRIS: "bg-emerald-100 text-emerald-800",
  CIKIS: "bg-rose-100 text-rose-800",
  TRANSFER: "bg-indigo-100 text-indigo-800",
};
export function Badge({ children, tone }: { children: ReactNode; tone?: string }) {
  const key = typeof children === "string" ? children : "";
  return (
    <span className={cx("inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium", RENK[tone ?? key] ?? "bg-slate-100 text-slate-700")}>
      {DURUM_ETIKET[key] ?? children}
    </span>
  );
}

export function Alert({ kind = "error", children }: { kind?: "error" | "ok" | "info"; children: ReactNode }) {
  const c = { error: "border-rose-200 bg-rose-50 text-rose-800", ok: "border-emerald-200 bg-emerald-50 text-emerald-800", info: "border-sky-200 bg-sky-50 text-sky-800" }[kind];
  return <div role={kind === "error" ? "alert" : "status"} className={cx("mb-3 rounded-lg border px-3 py-2 text-sm", c)}>{children}</div>;
}

export function Spinner({ label = "Yükleniyor..." }: { label?: string }) {
  return <div className="py-10 text-center text-sm text-slate-400">{label}</div>;
}

export function Empty({ children = "Kayıt yok." }: { children?: ReactNode }) {
  return <div className="py-10 text-center text-sm text-slate-400">{children}</div>;
}

export function Modal({ open, title, onClose, children, wide }: { open: boolean; title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={cx("max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl", wide ? "sm:max-w-3xl" : "sm:max-w-lg")}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <button onClick={onClose} aria-label="Kapat" className="rounded p-1 text-slate-400 hover:bg-slate-100">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

type Gorunum = "auto" | "tablo" | "kart";

// Çift görünüm: geniş ekranda tablo, dar ekranda kart. "Tablo / Kart" düğmesiyle elle değiştirilebilir.
// Satırlar <tr><Td/>...</tr> olarak verilir; kart görünümü aynı satırlardan başlıklarla üretilir.
export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  const [gorunum, setGorunum] = useState<Gorunum>("auto");
  const [genis, setGenis] = useState(true); // ekran genişse tablo, darsa kart
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const guncelle = () => setGenis(mq.matches);
    guncelle();
    mq.addEventListener("change", guncelle);
    return () => mq.removeEventListener("change", guncelle);
  }, []);
  const gorunen: "tablo" | "kart" = gorunum === "auto" ? (genis ? "tablo" : "kart") : gorunum;
  const satirlar = Children.toArray(children).filter(isValidElement) as ReactElement<{ children?: ReactNode }>[];

  const tablo = (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>{head.map((h, i) => <th key={i} className="whitespace-nowrap px-3 py-2.5 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">{children}</tbody>
      </table>
    </div>
  );

  const kartlar = (
    <div className="grid gap-3 sm:grid-cols-2" data-testid="kart-gorunumu">
      {satirlar.map((tr, n) => {
        const hucreler = Children.toArray(tr.props.children).filter(isValidElement) as ReactElement<{ children?: ReactNode }>[];
        const veri = hucreler.filter((_, i) => head[i] !== "");
        const aksiyon = hucreler.filter((_, i) => head[i] === "");
        return (
          <div key={tr.key ?? n} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <dl className="space-y-1.5 text-sm">
              {veri.map((h, i) => (
                <div key={i} className="flex justify-between gap-3">
                  <dt className="shrink-0 text-xs uppercase tracking-wide text-slate-400">{head[hucreler.indexOf(h)]}</dt>
                  <dd className="text-right text-slate-700">{h.props.children}</dd>
                </div>
              ))}
            </dl>
            {aksiyon.some((a) => a.props.children) && (
              <div className="mt-3 flex justify-end gap-2 border-t border-slate-100 pt-3">{aksiyon.map((a, i) => <span key={i}>{a.props.children}</span>)}</div>
            )}
          </div>
        );
      })}
    </div>
  );

  const dugme = (g: Gorunum, etiket: string) => {
    const aktif = gorunen === g; // elle seçilmediyse ekran genişliğine göre vurgulanır
    return (
      <button
        type="button"
        aria-pressed={aktif}
        onClick={() => setGorunum(g)}
        className={cx("px-3 py-1.5 text-xs font-medium", aktif ? "bg-indigo-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50")}
      >
        {etiket}
      </button>
    );
  };

  return (
    <div>
      <div className="mb-2 flex justify-end">
        <div className="inline-flex overflow-hidden rounded-lg border border-slate-300" role="group" aria-label="Görünüm">
          {dugme("tablo", "Tablo")}
          {dugme("kart", "Kart")}
        </div>
      </div>
      {gorunen === "tablo" ? tablo : kartlar}
    </div>
  );
}
export const Td = ({ children, className }: { children?: ReactNode; className?: string }) => (
  <td className={cx("px-3 py-2.5 align-middle text-slate-700", className)}>{children}</td>
);
