import React from 'react'
type t={
    time:string
}
const TimeSlot = ({time}:t) => {
  return (
    <div className="flex-1 border-b border-neutral-100 flex-items-start justify-end pr-2 pt-1">
        <span className="text-xs text-neutral-400">{time}</span>
    </div>
  )
}

export default TimeSlot