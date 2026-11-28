
import RealisationsHero from "../Components/ReaisationsHero"
import RealisationsTransformation from "../Components/RealisationsTransformation"
import RealisationsPackages from "../Components/RealisationsPackage"
import RealisationsMaterials from "../Components/RealisationsMateriel"
import RealisationsTestimonials from "../Components/RealisationsTemoignages"
import RealisationsGallery from "../Components/RealisationsGallery"
import RealisationsMetrics from "../Components/RealisationsMetric"
import RealisationsCTA from "../Components/RealisationsCTA"
import Footer from "../Components/Footer"
function Realisations() {
    

    return (
        <div>
            <RealisationsHero />
            <RealisationsTransformation />
            <RealisationsPackages />
            <RealisationsMaterials />
            <RealisationsTestimonials />
            <RealisationsGallery />
            <RealisationsMetrics />
            <RealisationsCTA />
            <Footer />


        </div>
    )
}

export default Realisations