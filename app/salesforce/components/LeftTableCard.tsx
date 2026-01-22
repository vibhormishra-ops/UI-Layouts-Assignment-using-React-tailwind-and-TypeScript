import React from 'react'

const LeftTableCard = () => {
  return (
    <div className="flex flex-col gap-4">
        <div className="h-6 w-32 bg-neutral-200 rounded"></div>
        
        <div className="flex justify-between py-2 border-b border-neutral-100">
            <div className="h-4 w-24 bg-neutral-200 rounded"></div>
            <div className="h-4 w-40 bg-neutral-100 rounded"></div>
        </div>
        <div className="flex justify-between py-2 border-b border-neutral-100">
            <div className="h-4 w-24 bg-neutral-200 rounded"></div>
            <div className="h-4 w-40 bg-neutral-100 rounded"></div>
        </div>
        <div className="flex justify-between py-2 border-b border-neutral-100">
            <div className="h-4 w-24 bg-neutral-200 rounded"></div>
            <div className="h-4 w-40 bg-neutral-100 rounded"></div>
        </div>
        <div className="flex justify-between py-2 border-b border-neutral-100">
            <div className="h-4 w-24 bg-neutral-200 rounded"></div>
            <div className="h-4 w-40 bg-neutral-100 rounded"></div>
        </div>
    </div>
  )
}

export default LeftTableCard