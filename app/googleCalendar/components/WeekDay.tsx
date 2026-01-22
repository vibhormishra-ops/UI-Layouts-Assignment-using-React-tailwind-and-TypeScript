import React from 'react'
type w={
    weekDay:string
}
const WeekDay = ({weekDay}:w) => {
  return (
    <div className='h-6 flex items-center justify-center text-neutral-500'>{weekDay}</div>
  )
}

export default WeekDay