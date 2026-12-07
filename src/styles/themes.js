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
  design: {
    black_border: "border-solid border-black border-l-8 border-b-8 border-r-2 border-t-2",
    red_border: "border-solid border-firebrick border-l-8 border-b-8 border-r-2 border-t-2",
    brown_border: "border-solid border-espresso border-l-8 border-b-8 border-r-2 border-t-2",
    gamboge_border: "border-solid border-gamboge border-l-8 border-b-8 border-r-2 border-t-2",
    oatmilk_border: "border-solid border-oatmilk border-l-8 border-b-8 border-r-2 border-t-2",
    thin_black_border: "border-solid border-black border-l-4 border-b-4 border-r-2 border-t-2",
    thin_red_border: "border-solid border-firebrick border-l-4 border-b-4 border-r-2 border-t-2",
    thin_brown_border: "border-solid border-espresso border-l-4 border-b-4 border-r-2 border-t-2",
    thin_gamboge_border: "border-solid border-gamboge border-l-4 border-b-4 border-r-2 border-t-2",
    thin_oatmilk_border: "border-solid border-oatmilk border-l-4 border-b-4 border-r-2 border-t-2",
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
      default: "text-obscuro",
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