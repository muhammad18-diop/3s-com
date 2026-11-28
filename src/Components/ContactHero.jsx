import { Button } from "flowbite-react";

const contactChannels = [
  {
    id: "devis-rapide",
    label: "Devis & commande",
    value: "Réponse sous 24h ouvrées",
    href: "#formulaire-contact",
    icon: (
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
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    id: "appel-direct",
    label: "Ligne directe",
    value: "+221 33 000 00 00",
    href: "tel:+221330000000",
    icon: (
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
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
  },
  {
    id: "email-direct",
    label: "E-mail",
    value: "contact@3scomservices.com",
    href: "mailto:contact@3scomservices.com",
    icon: (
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
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

export default function ContactHero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-20 lg:grid-cols-2 lg:px-8">

        {/* Text content */}
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Contact & demande de devis
          </p>

          <h1 className="max-w-xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-[56px]">
            Parlons de votre projet
            <span className="text-[#243C91]"> et de vos supports.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600">
            Besoin d'un devis pour une impression, une enseigne, un marquage
            textile, un événement ou une livraison ? Écrivez-nous ou appelez{" "}
            <strong className="font-semibold text-gray-900">
              3S COM & SERVICES
            </strong>{" "}
            pour obtenir un accompagnement clair et rapide.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href="#formulaire-contact"
              className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
            >
              Remplir le formulaire
            </Button>

            <Button
              href="/services"
              color="light"
              className="border border-gray-300 p-3 font-medium text-gray-900"
            >
              Voir nos services
            </Button>
          </div>

          {/* Quick contact channels */}
          <div className="mt-10 grid gap-3 border-t border-gray-200 pt-6 sm:grid-cols-3">
            {contactChannels.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                className="group rounded-xl border border-gray-200 bg-gray-50 p-3.5 transition hover:border-[#243C91]/40 hover:bg-white"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#243C91]">
                  {channel.icon}
                  <span>{channel.label}</span>
                </div>
                <p className="mt-1.5 break-all text-xs font-medium text-gray-700 group-hover:text-gray-900">
                  {channel.value}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Visual / Atelier card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
          <img
            src="https://plus.unsplash.com/premium_photo-1681398556150-7fa0d1e72703?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Équipe en échange autour d'un document de projet pour 3S COM & SERVICES"
            className="h-[300px] w-full object-cover sm:h-[380px] lg:h-[430px]"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 bg-white px-6 py-4">
            <div className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#243C91]" />
              <span>Accueil, conseil & préparation de devis</span>
            </div>

            <span className="text-xs font-semibold uppercase tracking-wider text-[#243C91]">
              3S COM & SERVICES
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}