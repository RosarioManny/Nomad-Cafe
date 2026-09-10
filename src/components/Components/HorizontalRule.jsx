import {theme} from '../../styles/themes'
  
export const HorizontalRule = ({ lightMode = false }) => {
  return (
    <div className='flex justify-center m-4 md:m-6'>
      <div 
        className={`${theme.layout.hr} ${lightMode ? theme.color.background.secondary : theme.color.background.accentMuted}`}
        aria-hidden="true"
      />
    </div>
  )
}