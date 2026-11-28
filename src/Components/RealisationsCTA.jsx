import { Button } from "flowbite-react";

export default function RealisationsCTA() {
  return (
    <section className="border-t border-white/15 bg-[#243C91] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-12">

          {/* Text content */}
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-white/80">
              Votre prochain projet avec 3S COM & SERVICES
            </p>

            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Un support à imprimer, marquer ou livrer ?
            </h2>

            <p className="mt-4 text-base leading-7 text-white/85">
              Partagez-nous vos objectifs, quantités et délais. Notre équipe
              vous accompagne de la préparation du visuel jusqu'à la livraison
              de vos supports.
            </p>
          </div>

          {/* Action buttons */}
          <div className="mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-0">
            <Button
              href="/contact"
              className="!border-0 !bg-white px-5 py-3 font-semibold !text-[#243C91] shadow-sm transition hover:!bg-gray-100"
            >
              <span className="inline-flex items-center gap-2">
                <span>Demander un devis</span>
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
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </Button>

            <Button
              href="/services"
              className="!border !border-white/30 !bg-transparent px-5 py-3 font-medium !text-white transition hover:!border-white hover:!bg-white/10"
            >
              Découvrir nos services
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}