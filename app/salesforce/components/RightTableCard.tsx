import React from 'react'

const RightTableCard = () => {
  return (
    <div className="p-3 bg-neutral-50 rounded-lg flex gap-3">
        <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
        <div className="flex=1 flex flex-col gap-1">
            <div className="h-4 w-full bg-neutral-200 rounded"></div>
            <div className="h-3 w-20 bg-neutral-100 rounded"></div>
        </div>
    </div>
  )
}

export default RightTableCard;