import { Link } from 'react-router-dom'
import { theme } from '../../styles/themes'

import Header from '../partials/_header'

const NotFound = () => {


  return (
    <main className={`${theme.color.text.default}`} aria-labelledby="not-found-heading">
      <Header
        img={"/gallery/Empty_Cafe_Error.webp"}
        tag={"/icons-logos/Nomad-Logo-Revamp.webp"}
        img_alt="Inside view of Nomad Cafe"
        
      />
        <div className="flex flex-col items-center justify-center text-center px-6 py-4 min-h-[50vh]">
          <h1
            id="not-found-heading"
            className={`font-serif text-4xl md:text-5xl ${theme.color.text.primary} mb-3`}
          >
            Lost your way?
          </h1>

          <p className={`text-lg ${theme.color.text.default}  mb-2 max-w-md`}>
            This page wandered off — don't worry, travelers always find their way back. Let's get you back to coffee.
          </p>

          <p className={`text-sm ${theme.color.text.primary} opacity-80 mb-10 max-w-sm`}>
            While you're here, find out what your Nomad drink is.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Link
              to="/"
              className={`
                md:px-4 p-3 w-full 
                ${theme.design.thin_black_border}
                transition-all duration-300 ease-in-out 
                
                hover:bg-gamboge 
                whitespace-nowrap
                ${theme.color.background.secondary}
                ${theme.color.text.default}
              `}
              aria-label="Go back to Nomad Cafe homepage"
            >
              Take me home
            </Link>

            <Link
              to="/game"
              className={`
                md:px-4 p-3 w-full 
                ${theme.design.thin_black_border}
                transition-all duration-300 ease-in-out 
                hover:bg-firebrick hover:text-oatmilk
                whitespace-nowrap
                ${theme.color.background.accent}
                ${theme.color.text.default}
              `}
              aria-label="Find your perfect Nomad drink"
            >
              What's my drink?
            </Link>
          </div>

          <p className={`mt-12 text-xs ${theme.color.text.default} opacity-70`}>
            Nomad Cafe & Eatery · Ridgewood, New York
          </p>
        </div>
      
    </main>
  )
}

export default NotFound