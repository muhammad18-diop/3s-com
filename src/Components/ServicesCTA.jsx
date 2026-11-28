import { Button } from "flowbite-react";

export default function ServicesCTA() {
  return (
    <section className="border-t border-gray-200 bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#243C91] px-6 py-12 sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-12">
          
          {/* Contenu texte */}
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-white/80">
              Un projet d'impression ou de communication ?
            </p>

            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Concrétisons vos supports sur mesure dès aujourd'hui.
            </h2>

            <p className="mt-4 text-base leading-7 text-white/85">
              Décrivez-nous votre besoin (quantités, formats, finitions ou
              livraison) et recevez une proposition claire et adaptée de l'équipe{" "}
              <strong className="font-semibold text-white">
                3S COM & SERVICES
              </strong>
              .
            </p>
          </div>

          {/* Boutons d'action */}
          <div className="mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-0">
            <Button
              href="/contact"
              className="!border-0 !bg-white px-5 py-3 font-semibold !text-[#243C91] shadow-sm transition hover:!bg-gray-100"
            >
              <span className="inline-flex items-center gap-2">
                <span>Demander un devis gratuit</span>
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