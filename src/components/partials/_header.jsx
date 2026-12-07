import { useEffect, useRef, useState } from "react";
import { theme } from "../../styles/themes";

const FADE_MS = 900;
const FALLBACK_IMG = "/gallery/Shop_sign.webp";

// Mounts transparent, then fades to opaque once it's painted
const FadeLayer = ({ src, alt, className, onError }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf2;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setVisible(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  return (
    <img
      className={`absolute inset-0 w-full h-full object-cover ${className}
        transition-opacity ease-out motion-reduce:transition-none
        ${visible ? "opacity-100" : "opacity-0"}`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
      src={src}
      sizes="100vw"
      alt={alt}
      decoding="async"
      onError={onError}
    />
  );
};

const Header = ({
  tag,
  img,
  placeholder,            // optional: tiny blurred version (data URI or ~20px wide webp)
  menu = false,
  img_alt = "Header image",
  tag_alt = "Nomad Logo",
  togglePan = false,
  position = "object-top",
}) => {
  const [isLogoLoaded, setIsLogoLoaded] = useState(false);
  const [layers, setLayers] = useState([]);   // oldest -> newest
  const latestRef = useRef(null);

  useEffect(() => {
    const src = img || FALLBACK_IMG;
    if (src === latestRef.current) return;

    let cancelled = false;
    let timer;

    const loader = new Image();
    loader.src = src;

    const show = () => {
      if (cancelled) return;
      latestRef.current = src;
      setLayers((prev) => [...prev, src]);

      // Once the new layer is fully opaque, drop everything beneath it
      timer = setTimeout(() => {
        setLayers((prev) => prev.slice(-1));
      }, FADE_MS + 50);
    };

    // decode() makes sure the image is ready to paint, not just downloaded
    if (loader.decode) {
      loader.decode().then(show).catch(show);
    } else {
      loader.onload = show;
      loader.onerror = show;
    }

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [img]);

  const imgClasses = `object-center md:${position} ${togglePan ? "animate-slow-pan" : ""}`;

  return (
    <header
      id="Header"
      className="h-[60vh] min-h-[400px] relative mb-8 border-solid border-firebrick border-b-4"
    >
      {/* Background gradient doubles as the "nothing loaded yet" state */}
      <div className="relative h-full overflow-hidden bg-gradient-to-br from-oatmilk/20 via-gamboge/50 to-firebrick/50">

        {/* Placeholder: instant, blurred, sits under everything */}
        {placeholder && (
          <img
            src={placeholder}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover scale-110 blur-xl ${imgClasses}`}
          />
        )}

        {/* Full-res layers, keyed by src so they never remount */}
        {layers.map((src, i) => (
          <FadeLayer
            key={src}
            src={src}
            alt={i === layers.length - 1 ? img_alt : ""}
            className={imgClasses}
          />
        ))}

        {/* Logo */}
        <div className="absolute inset-0 flex justify-center items-end z-10 pb-8">
          <div className="flex flex-col items-center justify-center">
            <img
              src={tag}
              alt={tag_alt}
              className={`title z-10 w-auto transition-opacity duration-500 max-w-[100%] md:max-w-[70%]
                ${isLogoLoaded ? "opacity-100" : "opacity-0"}`}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onLoad={() => setIsLogoLoaded(true)}
              onError={(e) => { e.target.style.display = "none"; }}
            />
            {menu && (
              <a
                href="/menu"
                className={`
                  ${theme.color.background.secondary}
                  ${theme.color.text.default}
                  ${theme.text.body}
                  max-w-[40%] w-full font-black
                  flex justify-center items-center text-center
                  py-2 hover:bg-gamboge cursor-pointer
                  transition-color duration-300 rounded-md shadow-md
                `}
              >
                Menu
              </a>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;