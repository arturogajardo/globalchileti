import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FeatureSection from './components/FeatureSection'
import Workflow from './components/Workflow'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsappButton'

const App = () => {
   const myPhoneNumber = '56950087681';
   const predefinedMessage = 'Hola, me gustaría saber más sobre el soporte TI 24/7.';

  return (
    <>
      <WhatsAppButton phoneNumber={myPhoneNumber} message={predefinedMessage} />
      <Navbar />
      <HeroSection />
      <div  id="caracteristicas">
        <FeatureSection />
      </div>
      <div  id="workflow">
      <Workflow />
      </div>
      <div  id="testimonios">
        
      </div>
      <div  id="contacto">
      <ContactForm />
      </div>
      <Footer />
    </>
  )
}

export default App