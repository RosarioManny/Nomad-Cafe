import { theme } from '../../styles/themes'
import { hoursOfOperation } from '../../database/Home/hoursOfOperation'

// const hoursOfOperation = [
//     { days: 'Mon - Wed', hours: '7:00 AM - 4:00 PM' },
//     { days: 'Thur', hours: '7:00 AM - 7:00 PM' },
//     { days: 'Fri - Sat', hours: '8:00 AM - 8:00 PM' },
//     { days: 'Sun', hours: '8:00 AM - 4:00 PM' }
// ]

export const InfoListComponent = ({
  title,
  items,
  lightMode = false,
  ariaLabel = 'info list',
}) => {
  return (
    <section className='w-full relative flex flex-col gap-4 items-center justify-center my-4'>
      <div
        className={`${theme.text.body} w-full relative z-10 flex flex-col divide-y-2 ${lightMode ? 'divide-oatmilk' : 'divide-gamboge/50'} mx-2`}
        role="table"
        aria-label={ariaLabel}
        >
        {title && (
          <h1 className={`${theme.text.menuHeading} ${lightMode ? theme.color.text.light : theme.color.text.default} relative`}>
            {title}
          </h1>
        )}
        {items.map((item, index) => (
          <div
            key={index}
            className='relative z-10 flex items-center justify-between gap-6 py-2'
            role="row"
          >
            <span
              className={`${lightMode ? theme.color.text.light : theme.color.text.default} font-semibold`}
              role="cell"
            >
              {item.day} 
            </span>
            <span
              className={`${lightMode ? theme.color.text.light : theme.color.text.default} opacity-90`}
              role="cell"
            >
              {item.hours}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export const HoursComponent = ({ lightMode = false }) => (
  <InfoListComponent
    title="Hours :"
    ariaLabel="Business hours"
    lightMode={lightMode}
    items={hoursOfOperation.map(({ days, hours }) => ({ day: days, hours: hours }))}
  />
)