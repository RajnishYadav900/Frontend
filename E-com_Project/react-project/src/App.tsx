//rafce - react array function content error

import { About, Banner, Banner1, Contact, Feature, Footer, Navbar, ServicePage,} from "./components/Navbar"
// import Service from "./components/Navbar/Service/Service";
import {BannerImage} from "./image";



const App = () => {
  return (
    <div >
      <Navbar/>
      <Banner/>
      <Feature/>
      <Banner1/>
      <About/>
      <ServicePage/>
      <Contact/>
      <Footer/>
  
    </div>
    
  )
}

export default App
