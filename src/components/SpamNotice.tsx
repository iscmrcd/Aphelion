import { useT } from "@/lib/i18n";

/** Written by /contacto after a successful submit, read by /gracias. */
export const LAST_LEAD_KEY = "aphelion.lastLead";

/** Whether the last lead in this tab asked to be contacted by email. */
export function lastLeadWantsEmail(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.sessionStorage.getItem(LAST_LEAD_KEY);
    return raw ? (JSON.parse(raw) as { pref?: string }).pref === "email" : false;
  } catch {
    return false;
  }
}

/** Reply emails from a new sender often land in spam; tell the visitor. */
export function SpamNotice() {
  const t = useT();
  return (
    <div className="mx-auto mt-6 max-w-md rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-left text-sm text-amber-900">
      <p className="font-medium">{t("Check your spam folder", "Revisa tu carpeta de spam")}</p>
      <p className="mt-1 text-amber-800">
        {t(
          "We'll reply from hola@aphelion.mx. If it isn't in your inbox within 24 hours, look in Spam or Promotions and mark it as \"not spam\" so you get the rest.",
          'Te responderemos desde hola@aphelion.mx. Si en 24 horas no lo ves en tu bandeja, búscalo en Spam o Promociones y márcalo como "no es spam" para que te lleguen los siguientes.',
        )}
      </p>
    </div>
  );
}
