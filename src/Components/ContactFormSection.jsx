import { useEffect, useState } from "react";
import { Button } from "flowbite-react";

const serviceOptions = [
  { value: "", label: "Sélectionnez un pôle d'expertise ou un besoin" },
  { value: "impression", label: "Impression offset & numérique" },
  { value: "audiovisuel", label: "Communication audiovisuelle" },
  { value: "signaletique", label: "Signalétique & branding" },
  { value: "serigraphie", label: "Sérigraphie & broderie" },
  { value: "confection", label: "Confection & personnalisation (goodies)" },
  { value: "evenementiel", label: "Communication événementielle" },
  { value: "bureautique", label: "Fournitures & services bureautiques" },
  { value: "pack-complet", label: "Projet complet / Multi-supports" },
];

const contactDetails = [
  {
    id: "adresse",
    title: "Adresse & Atelier",
    lines: ["Dakar / Région de Dakar, Sénégal", "Accueil sur rendez-vous & retrait commande"],
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    id: "telephone",
    title: "Téléphone & WhatsApp",
    lines: ["+221 77 292 57 57", "+221 77 798 84 98"],
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
  },
  {
    id: "email",
    title: "Messagerie",
    lines: ["3snumerique@gmail.com"],
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: "horaires",
    title: "Horaires d'ouverture",
    lines: ["Lundi – Vendredi : 08h30 – 18h00", "Samedi : 09h00 – 14h00"],
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    quantity: "",
    deadline: "",
    deliveryNeeded: "oui",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // Pré-remplissage automatique si l'utilisateur vient d'un lien (?service=, ?pack=, ?projet=)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    const packParam = params.get("pack");
    const projetParam = params.get("projet");

    if (serviceParam) {
      const exists = serviceOptions.some((opt) => opt.value === serviceParam);
      setFormData((prev) => ({
        ...prev,
        service: exists ? serviceParam : "pack-complet",
      }));
    } else if (packParam || projetParam) {
      const reference = packParam || projetParam;
      setFormData((prev) => ({
        ...prev,
        service: "pack-complet",
        message: prev.message
          ? prev.message
          : `Bonjour, je souhaite un devis inspiré de la référence : ${reference}.`,
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="formulaire-contact"
      className="border-t border-gray-200 bg-gray-50 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Formulaire & coordonnées
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            Décrivez votre besoin pour recevoir
            <span className="text-[#243C91]"> une proposition adaptée.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            Indiquez le type de support, les quantités envisagées et votre
            échéance. Notre équipe étudie chaque demande et vous répond
            rapidement.
          </p>
        </div>

        {/* MAIN 12-COLUMN GRID */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">

          {/* LEFT COLUMN: FORM (7 cols) */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="rounded-xl border border-[#243C91]/20 bg-[#243C91]/5 p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#243C91] text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  Votre demande a bien été enregistrée
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-600">
                  Merci{" "}
                  <strong className="font-semibold text-gray-900">
                    {formData.fullName || "pour votre message"}
                  </strong>
                  . L'équipe <strong className="font-semibold text-gray-900">3S COM & SERVICES</strong>{" "}
                  revient vers vous sous 24h ouvrées avec une réponse adaptée à
                  votre projet.
                </p>

                <div className="mt-6">
                  <Button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="!bg-[#243C91] px-5 py-2.5 font-medium text-white hover:!bg-[#1B2D70]"
                  >
                    Envoyer une nouvelle demande
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Identité */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Nom complet <span className="text-[#243C91]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Ex. : Amadou Diop"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#243C91] focus:outline-none focus:ring-2 focus:ring-[#243C91]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Entreprise / Organisation
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Nom de votre structure"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#243C91] focus:outline-none focus:ring-2 focus:ring-[#243C91]/20"
                    />
                  </div>
                </div>

                {/* Coordonnées */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Adresse e-mail <span className="text-[#243C91]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="vous@entreprise.com"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#243C91] focus:outline-none focus:ring-2 focus:ring-[#243C91]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Téléphone <span className="text-[#243C91]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+221 77 000 00 00"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#243C91] focus:outline-none focus:ring-2 focus:ring-[#243C91]/20"
                    />
                  </div>
                </div>

                {/* Service & Quantité */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Prestation souhaitée <span className="text-[#243C91]">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-[#243C91] focus:outline-none focus:ring-2 focus:ring-[#243C91]/20"
                    >
                      {serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quantity"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Quantité estimée
                    </label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="text"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder="Ex. : 500 flyers, 20 polos, 1 enseigne"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#243C91] focus:outline-none focus:ring-2 focus:ring-[#243C91]/20"
                    />
                  </div>
                </div>

                {/* Échéance & Livraison */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="deadline"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Date ou délai souhaité
                    </label>
                    <input
                      id="deadline"
                      name="deadline"
                      type="text"
                      value={formData.deadline}
                      onChange={handleChange}
                      placeholder="Ex. : Sous 5 jours / Avant le 15 du mois"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#243C91] focus:outline-none focus:ring-2 focus:ring-[#243C91]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="deliveryNeeded"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Besoin d'une livraison ?
                    </label>
                    <select
                      id="deliveryNeeded"
                      name="deliveryNeeded"
                      value={formData.deliveryNeeded}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-[#243C91] focus:outline-none focus:ring-2 focus:ring-[#243C91]/20"
                    >
                      <option value="oui">Oui, livraison dans nos locaux / sur site</option>
                      <option value="retrait">Non, retrait directement à l'atelier</option>
                      <option value="a-definir">À définir ensemble</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-gray-900"
                  >
                    Détails du projet (formats, finitions, fichiers disponibles){" "}
                    <span className="text-[#243C91]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Précisez vos dimensions, couleurs, grammages ou indiquez si vous avez besoin d'un accompagnement graphique..."
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-[#243C91] focus:outline-none focus:ring-2 focus:ring-[#243C91]/20"
                  />
                </div>

                {/* Submit */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-gray-500">
                    Devis gratuit et sans engagement.
                  </p>

                  <Button
                    type="submit"
                    className="!bg-[#243C91] px-6 py-3 font-semibold text-white hover:!bg-[#1B2D70]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>Envoyer ma demande</span>
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </span>
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: CONTACT CARDS & PRACTICAL INFO (5 cols) */}
          <div className="space-y-5 lg:col-span-5">
            {contactDetails.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-[#243C91]/40"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#243C91]/10 text-[#243C91]">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <div className="mt-1.5 space-y-1">
                      {item.lines.map((line) => (
                        <p key={line} className="text-sm text-gray-600">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Note sur les fichiers */}
            <div className="rounded-2xl border border-[#243C91]/25 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#243C91]">
                Bon à savoir
              </p>
              <h3 className="mt-1.5 text-base font-bold text-gray-900">
                Vous n'avez pas encore de maquette ?
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Mentionnez-le simplement dans votre message : notre équipe vous
                accompagne sur la mise en page, le choix des formats et la
                préparation avant tirage.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}