// ============================================================
//  ZENTRALE SITE-KONFIGURATION
//  Pro neuem Projekt nur diese Datei + index.css (Farben) anpassen.
// ============================================================
export const site = {
  name: "Firmenname",
  tagline: "Ihr Untertitel hier",
  // Formspree: Form auf formspree.io anlegen, Endpoint-ID hier eintragen
  formspreeId: "DEINE_FORM_ID",
  contact: {
    email: "info@beispiel.ch",
    phone: "+41 00 000 00 00",
    address: "Musterstrasse 1, 6210 Sursee",
  },
  social: {
    instagram: "",
    facebook: "",
  },
  // Navigation: Reihenfolge = Anzeige in der Navbar
  nav: [
    { label: "Home", path: "/" },
    { label: "Leistungen", path: "/leistungen" },
    { label: "Über uns", path: "/ueber-uns" },
    { label: "Kontakt", path: "/kontakt" },
  ],
};
