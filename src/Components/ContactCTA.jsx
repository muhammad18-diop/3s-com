import { Button } from "flowbite-react";

export default function ContactCTA() {
  return (
    <section className="border-t border-white/15 bg-[#243C91] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-12">

          {/* Text content */}
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-white/80">
              Besoin d'une réponse immédiate ?
            </p>

            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Échangeons directement sur votre commande ou votre devis.
            </h2>

            <p className="mt-4 text-base leading-7 text-white/85">
              Notre équipe vous conseille sur le choix des supports, les
              finitions et les délais de livraison pour mener votre projet à
              bien.
            </p>
          </div>

          {/* Action buttons */}
          <div className="mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-0">
            <Button
              href="tel:+221330000000"
              className="!border-0 !bg-white px-5 py-3 font-semibold !text-[#243C91] shadow-sm transition hover:!bg-gray-100"
            >
              <span className="inline-flex items-center gap-2">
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
                <span>Appeler l'atelier</span>
              </span>
            </Button>

            <Button
              href="/realisations"
              className="!border !border-white/30 !bg-transparent px-5 py-3 font-medium !text-white transition hover:!border-white hover:!bg-white/10"
            >
              Voir nos réalisations
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}