
import ServicesHero from "../Components/HeroServices";
import ServicesCatalog from "../Components/Ctalogue";
import ServicesFocus from "../Components/ServicesFocus";
import ServicesDelivery from "../Components/ServicesDelyvery";
import ServicesFAQ from "../Components/ServicesFAQ";
import ServicesCTA from "../Components/ServicesCTA";
import Footer from "../Components/Footer";

function Services() {
  return (
    <div>
        <ServicesHero />
        <ServicesCatalog />
        <ServicesFocus />
        <ServicesDelivery />
        <ServicesCatalog />
        <ServicesFAQ />
        <ServicesCTA />
        <Footer />
    </div>
  );
}

export default Services;        
    