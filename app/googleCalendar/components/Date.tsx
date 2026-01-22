import React from 'react'
type d={
    date:string
}
const Date = ({date}:d) => {
  return (
    <div className='h-6 flex items-center justify-center rounded-full text-xs'>{date}</div>
  )
}

export default Date