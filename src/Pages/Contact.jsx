
import ContactHero from "../Components/ContactHero"
import ContactFormSection from "../Components/ContactFormSection"
import ContactLocation from "../Components/ContactLocation"
import ContactCTA from "../Components/ContactCTA"
import Footer from "../Components/Footer"
function Contact (){

    return(
        <div>

            <ContactHero/>
            <ContactFormSection/>
            <ContactLocation/>
            <ContactCTA/>
            <Footer/>
        </div>
    )
}

export default Contact