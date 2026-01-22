import React from 'react'
import Card from './components/Card.tsx'
import BoxSix from './components/BoxSix.tsx'
const page = () => {
  return (
    <body>
        <div className="root">
            <div className="h-screen flex flex-col bg-white">
                <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
                <span className="text-xs text-neutral-500">Source: Bookking/ Airbnb</span>
            </div>
            <div className="flex-1 overflow-hidden">
                <div className="flex flex-col h-full">
                    <div className="h-16 border-b border-neutral-200 flex items-center px-6 gap-4">
                        <div className="h-8 w-32 bg-neutral-900 rounded"></div>
                        <div className="flex-1"></div>
                        <div className="h-10 w-80 bg-neutral-100 rounded-full"></div>
                        <div className="flex-1"></div>
                        <div className="h-8 w-8 bg-neutral-200 rounded-full"></div>
                    </div>
                <div className="flex flex-1">
                    <div className="w-72 border-r border-neutral-200 p-6 flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <div className="h-5 w-20 bg-neutral-300 rounded"></div>
                            <div className="h-10 bg-neutral-100 rounded"></div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="h-5 w-24 bg-neutral-300 rounded"></div>
                            <div className="h-2 bg-neutral-200 rounded-full"></div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="h-5 w-20 bg-neutral-300 rounded"></div>
                            <div className="flex flex-col gap-2">
                                <BoxSix/>
                                <BoxSix/>
                                <BoxSix/>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="h-5 w-28 bg-neutral-300 rounded"></div>
                            <div className="flex flex-col gap-2">
                                <BoxSix/>
                                <BoxSix/>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 p-6 flex flex-col gap-4 overflow-auto">
                        <div className="flex justify-between items-center">
                            <div className="h-6 w-48 bg-neutral-200 rounded"></div>
                            <div className="h-8 w-32 bg-neutral-100 rounded"></div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 flex-1">
                            <Card/>
                            <Card/>
                            <Card/>
                            <Card/>
                            <Card/>
                            <Card/>
                        </div>
                    </div>
                </div>
                </div>
                
            </div>
            </div>
            
        </div>
    </body>
  )
}

export default page