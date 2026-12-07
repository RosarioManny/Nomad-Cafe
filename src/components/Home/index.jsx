import Header from '../partials/_header'
import { theme } from '../../styles/themes'
import { useEffect, useState } from 'react' 
import { imageGallery }  from '../../database/Home/imageGallery'
import InfiniteGallery from './components/InfiniteCarousel'
import Carousol from './components/Carousel'
import ScrollToAnchor from '../../utils/scrollToAnchor'
import sweetsItems from '../../database/Menu/sweetsItems'
import { HorizontalRule } from '../Components/HorizontalRule'

const Home = () => {
  const [yearsInBusiness, setYearsInBusiness] = useState(0)
  const gelatos = sweetsItems[1]['gelatoFlavors']
  const currentYear = new Date().getFullYear()

  function gelatoSelection() {
    const selectedGelato = gelatos.slice(0, 4);

    return (
      <ul className='grid grid-cols-2 md:grid-cols-4 gap-2'>
        {selectedGelato.map((flavor, i) => (
          <li
            key={i}
            className={`
              ${theme.color.text.default}
              ${theme.text.advisoryText}
              border border-obscuro 
              bg-oatmilk px-2 py-1
              flex items-center justify-center text-center
              shadow-sm
              `}
          >
            {flavor}
          </li>
        ))}
      </ul>
    );
  }
  // Automatically update years in business
  useEffect(() => {
    const yearOfOpen = 2018
    
    setYearsInBusiness(currentYear - yearOfOpen)
  }, [currentYear])

  return (
    <main className={`${theme.color.text.default}${theme.text.body}`}>
      <ScrollToAnchor/>
      
      {/* Skip to main content for screen readers */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white p-2 z-50 rounded"
      >
        Skip to main content
      </a>

      <Header
        tag={"/icons-logos/Nomad-Logo-Revamp.webp"}
        img={"/gallery/Tathi_espresso.webp"}
        // img_mobile={"/gallery/Inside_gelato.webp"}
        img_alt='Barista preparing espresso at Nomad Cafe'
        togglePan={true}
        menu={true}
      />
      
      {/* Main content section with ID for skip navigation */}
      <section id="main-content">
        {/* Intro Section */}
          <InfiniteGallery 
            images={imageGallery}
            aria-label="Gallery of Nomad Cafe images"
          /> 

        {/* <HorizontalRule /> */}
        
        {/* Incoming NEW Section - Gelato  */}
        <section className={`
          relative overflow-hidden
          ${theme.design.brown_border}
          mx-2 sm:mx-auto my-8 aspect-[3/4] md:aspect-[4/3] max-w-md md:max-w-2xl
          `}>
                  
          <img
            className='absolute inset-0 w-full h-full object-cover'
            src="products/Nomad_Choc_Matcha_Gelato.png"
            alt="Customer holding two scoop Matcha Coconut & Chocolate Hazelnut gelato"
          />

          {/* Bottom gradient — only covers lower portion, not full image */}
          <div
            className='absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-espresso via-espresso/30 to-espresso/0'
            aria-hidden="true"
          />

          {/* Title, description, and button as a flex row */}
          <div className={`
            absolute top-4 left-4 right-4 z-10
            flex items-start justify-between gap-3
            ${theme.color.text.light}
            drop-shadow-md 
            `}>
            <div>
              <h2 className={`${theme.text.subheading} ${theme.text.underline}`}>
                In-housemade  Gelatos
              </h2>
              <p className={`${theme.text.body} mt-1 text-sm`}>
                Rotating original flavors.
              </p>
            </div>

            <a
              href='/menu/#gelato'
              className={`
                shrink-0
                ${theme.color.background.primary} 
                ${theme.color.text.light}
                ${theme.design.thin_black_border}
                hover:bg-gamboge hover:bg-gamboge hover:-translate-y-1 hover:translate-x-1
                cursor-pointer transition-all duration-300 px-3 py-2  text-sm
                `}>
              Prices & Flavors
            </a>
          </div>

          {/* flavor grid pinned to bottom, sitting on the gradient */}
          <div className='absolute bottom-4 inset-x-0 z-10 flex justify-center px-4'>
            <div className='w-full max-w-xs md:max-w-xl'>
              {gelatoSelection()}
            </div>
          </div>
        </section>
        {/* <HorizontalRule /> */}
      {/* Intro Section */}
        <section aria-labelledby="intro-heading">
          <h1 
            id="intro-heading"
            className={`flex items-center justify-center ${theme.text.heading} ${theme.color.text.default} text-center px-4`}
          >
            <span> <strong className={`${theme.color.text.primary}`}> {yearsInBusiness}+ </strong> years serving Ridgewood!</span>
          </h1>
          
          <div className={`${theme.layout.text} flex mt-6 justify-center`}>
            <p className={`
              ${theme.layout.para_spacing}
              w-full md:w-2/3 lg:w-1/2
              ${theme.text.body} ${theme.color.text.default}
              text-center px-6
            `}>
              Nomad cafe is a neighborhood restaurant in Ridgewood, New York. We provide delicious handmade food. 
              From our customizable Traveler sandwich to our popular Cheddar Smashbrowns.
              We strive to provide the best atmosphere with a warm staff, lovely coffee, great food and more!
            </p>
          </div>
        </section> 

        {/* Customer Reviews */}
        <section aria-labelledby="reviews-heading">
          <h2 
            id="reviews-heading"
            className={`
              text-center px-4
              ${theme.layout.para_spacing} 
              ${theme.text.firstLetter} 
              ${theme.color.text.default} 
            `}
          >
            Customer Reviews
          </h2>
          <div className="overflow-hidden" role="region" aria-label="Customer reviews carousel">
            <Carousol />
          </div>
        </section>
      </section>
    </main>
  )
}

export default Home