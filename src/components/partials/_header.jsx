import { useEffect, useState } from "react";
import { theme } from "../../styles/themes";

const Header = ({ tag, img, menu=false, img_alt = "Header image", tag_alt = "Nomad Logo", togglePan = false, position = 'object-top'}) => {
  const [imageError, setImageError] = useState(false);
  const [isLogoLoaded, setIsLogoLoaded] = useState(false);
  const [ fade, setFade] = useState(false)
  const [ currentImg, setCurrentImg ] = useState(img)

  useEffect(() => {
    setFade(true)

    const timer = setTimeout(() => {
      setCurrentImg(img)
      setFade(false)
    }, 300)

    return () => clearTimeout(timer); 
  }, [img])
  return ( 
    <header id="Header" className="h-[60vh]  min-h-[400px] relative mb-8 border-solid border-firebrick border-b-4">     
      <div className="relative h-full overflow-hidden">
        {/* Hero Image */}
        <img 
          className={`
            w-full h-full object-cover 
            transition-all duration-300 ease-in-out
            object-center md:${position} 
            ${togglePan ? "animate-slow-pan" : ""}
            ${imageError ? "hidden" : ""}
            ${fade ? "opacity-0" : "opacity-100"}
          `}
          src={currentImg || "/gallery/Shop_sign.webp"}
          sizes="100vw"
          alt={img_alt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          onError={() => setImageError(true)}
        />
        
        {/* Fallback Background - Shows when image fails */}
        <div className={`
          w-full h-full bg-gradient-to-br from-gamboge/20 via-gamboge/90 to-firebrick/80
          flex items-center justify-center
          ${imageError ? "" : "hidden"}
        
        `}>
        </div>
        {/* Logo */}
        <div className="absolute inset-0 flex justify-center items-end z-10 pb-8">
          <div className="flex flex-col items-center justify-center">
            <img 
              src={tag} 
              alt={tag_alt} 
              className={`my-6 fade-in z-10 w-auto transition-all duration-500 max-w-[70%] md:max-w-[40%] 
                ${ isLogoLoaded ? 'opacity-100' : 'opacity-0' } 
                
              `}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onLoad={() => setIsLogoLoaded(true)}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
      
            />
          {menu && (
            <a href="/menu" className={`
              bg-white
              ${theme.color.text.default} 
              ${theme.text.menuHeading}
              max-w-[25%] w-full font-black
              border-solid border-black border-l-8 border-b-8 border-r-2 border-t-2
              flex justify-center items-center text-center
              py-2
              hover:bg-gamboge hover:-translate-y-1 hover:translate-x-1
              cursor-pointer 
              transition-color duration-300  shadow-md
              `}>
              Menu
            </a>
            )
          }
          </div>
        </div>
      
      </div>
    </header>
  );
};

export default Header;