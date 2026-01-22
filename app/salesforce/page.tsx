import React from 'react'
import LeftTableCard from './components/LeftTableCard'
import RightTableCard from './components/RightTableCard'

const page = () => {
  return (
    <body>
        <div className="root">
            <div className="h-screen flex flex-col bg-white">
                <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
                <span className="text-xs text-neutral-500">Source: Salesforce</span>
                </div>
            <div className="flex-1 overflow-hidden">
                <div className="flex flex-col h-full">
                    <div className="h-14 border-b border-neutral-200 flex items-center px-6 gap-4">
                    <div className="h-8 w-8 bg-neutral-200 rounded"></div>
                    <div className="h-6 w-48 bg-neutral-200 rounded"></div>
                    <div className="flex-1"></div>
                    <div className="h-8 w-20 bg-neutral-100 rounded"></div>
                    <div className="h-8 w-20 bg-neutral-900 rounded"></div>
                </div>
                <div className="bg-neutral-100 p-6 border-b border-neutral-200">
                    <div className="flex gap-6">
                        <div className="h-20 w-20 bg-neutral-300 rounded-full"></div>
                        <div className="flex-1 flex flex-col gap-2">
                            <div className="h-8 w-64 bg-neutral-300 rounded"></div>
                            <div className="h-5 w-96 bg-neutral-200 rounded"></div>
                            <div className="flex gap-4 mt-2">
                                <div className="h-8 w-28 bg-white rounded border border-neutral-300"></div>
                                <div className="h-8 w-28 bg-white rounded border border-neutral-300"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-1">
                    <div className="flex-1 flex flex-col">
                        <div className="h-12 border-b border-neutral-200 flex items-center px-6 gap-6">
                            <div className="h-5 w-16 bg-neutral-900 rounded"></div>
                            <div className="h-5 w-16 bg-neutral-200 rounded"></div>
                            <div className="h-5 w-16 bg-neutral-200 rounded"></div>
                            <div className="h-5 w-16 bg-neutral-200 rounded"></div>
                        </div>
                        <div className="flex-1 p-6 overflow-auto">
                            <div className="grid grid-cols-2 gap-6">
                                <LeftTableCard/>
                                <LeftTableCard/>
                            </div>
                        </div>
                    </div>
                    <div className="w-80 border-l border-neutral-200 p-4 flex flex-col gap-4">
                        <div className="h-6 w-24 bg-neutral-200 rounded"></div>
                        <RightTableCard/>
                        <RightTableCard/>
                        <RightTableCard/>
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