import React from 'react'

const Card = () => {
  return (
    <div className="flex gap-4 p-2 rounded-xl hover:bg-neutral-50">
        <div className="w-72 h-48 bg-neutral-200 rounded-xl shrink-0"></div>
        <div className="flex-1 py-2 flex flex-col gap-2">
            <div className="h-4 w-32 bg-neutral-200 rounded"></div>
            <div className="h-6 w-3/4 bg-neutral-200 rounded"></div>
            <div className="h-4 w-1/2 bg-neutral-100 rounded"></div>
            <div className="h-4 w-1/2 bg-neutral-100 rounded"></div>
            <div className="h-6 w-24 bg-neutral-300 rounded"></div>
        </div>
    </div>
  )
}

export default Card