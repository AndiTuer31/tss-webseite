import { useState } from "react";
import Seo from "../components/Seo";
import { site } from "../config/site";

export default function Kontakt() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.target);
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) e.target.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Seo title="Kontakt" path="/kontakt" />
      <section className="grid md:grid-cols-2">
        {/* Linke Seite: Infos auf Markenfarbe */}
        <div className="bg-primary text-white px-6 md:px-12 py-16">
          <h1 className="text-4xl font-bold">Kontakt</h1>
          <p className="mt-4 text-white/80">Wir freuen uns auf Ihre Nachricht.</p>
          <div className="mt-8 space-y-3 text-white/90">
            <p>{site.contact.address}</p>
            <p>{site.contact.phone}</p>
            <p>{site.contact.email}</p>
          </div>
        </div>

        {/* Rechte Seite: Formspree-Formular (nativer fetch, React-19-sicher) */}
        <div className="px-6 md:px-12 py-16">
          {status === "success" ? (
            <p className="text-accent font-semibold">Danke! Ihre Nachricht wurde gesendet.</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 max-w-md">
              <input name="name" required placeholder="Name"
                className="w-full border-b border-dark/20 py-2 outline-none focus:border-primary" />
              <input type="email" name="email" required placeholder="E-Mail"
                className="w-full border-b border-dark/20 py-2 outline-none focus:border-primary" />
              <textarea name="nachricht" required rows="4" placeholder="Nachricht"
                className="w-full border-b border-dark/20 py-2 outline-none focus:border-primary" />
              <button type="submit" disabled={status === "sending"}
                className="rounded-full bg-primary px-7 py-3 font-semibold text-white hover:bg-accent transition-colors disabled:opacity-60">
                {status === "sending" ? "Senden…" : "Absenden"}
              </button>
              {status === "error" && <p className="text-red-600 text-sm">Etwas ging schief. Bitte erneut versuchen.</p>}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
