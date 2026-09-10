/* 
Color Pallete:
    Color    -  Hex Code   -  Tailwind
    Red    >  #BA342C    >  firebrick
    Yellow >  #EAA000    >  gamboge
    Cream  >  #FFF6E7    >  oatmilk
    Brown  >  #412419    >  espresso
    Black  >  #2C2C2E    >  obscuro
*/
export const theme  = {
  text: {
    heading: "text-[1.6rem] md:text-5xl",
    firstLetter: "text-2xl md:text-4xl",
    subheading: "text-2xl md:text-3xl",
    menuHeading: "text-xl md:text-2xl",
    body: "text-base sm:text-lg tracking-[0.015rem]",
    advisoryText: "text-sm italic md:text-md",
    underline: "underline underline-offset-4",
    footer: "text-sm md:text-base",
  },
  layout: {
    default: "flex justify-center m-4 place-items-center",
    text: "text-center",
    hr: "w-full h-[5px] my-4 rounded",
    para_spacing: "mb-10",
    column: "flex flex-col align-center justify-center",
    row: "flex justify-center",
    footer: {
      section: "text-center my-4",
      }
    },
  color: {
    text: {
      default: "text-espresso",
      primary: "text-firebrick",
      secondary: "text-gamboge",
      light: "text-oatmilk"
    },
    background: {
      default: "bg-espresso",
      primary: "bg-firebrick",
      secondary: "bg-oatmilk",
      accent: "bg-gamboge",
      accentMuted: "bg-gamboge/70"   // new, full literal class
    }
  },
  animation: {
    hover: {
      underline: "absolute left-0 -bottom-2 w-0 h-1 bg-gamboge transition-all duration-300 group-hover:w-full origin-left"
    },
  }
}