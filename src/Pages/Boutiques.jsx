

import HeroBoutique from "../Components/HeroBoutiques";
import MachineCatalogue from "../Components/MachineCatalogue";
import MachineInstallation from "../Components/MachineInstallation";
import MachinesFormationInfographie from "../Components/MachineFormationInfographie";
import MachinesFormationCta from "../Components/MachinesFormationsCTA";
import Footer from "../Components/Footer";
function Boutiques() {
  return (
    <div >  
        <HeroBoutique />
        <MachineCatalogue />
        <MachineInstallation />     
        <MachinesFormationInfographie />
        <MachinesFormationCta />
        <Footer />
    </div>
  );
}   

export default Boutiques;