import React from 'react'
import Card from './components/Card'
import SidebarItem from './components/SidebarItem'

const page = () => {
  return (
    <body>
        <div className="root">
            <div className="h-screen flex flex-col bg-white">
                <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4 gap-2 overflow-x-auto shrink-0">
                <span className="text-xs text-neutral-500">Source: Airbnb/ Zillow</span>
                </div>
                <div className="flex=1 overflow-hidden">
                    <div className="flex flex-col h-full">
                        <div className="h-16 border-b border-neutral-200 flex items-center px-6 gap-4">
                            <div className="h-8 w-32 bg-neutral-900 rounded"></div>
                            <div className="h-10 flex-1 max-w-2xl bg-neutral-100 rounded-full"></div>
                            <div className="flex-1"></div>
                            <div className="h-8 w-8 bg-neutral-200 rounded-full"></div>
                        </div>
                        <div className="flex flex-1">
                            <div className="w-1/2 flex flex-col border-r border-neutral-200">
                                <div className="h-12 border-b border-neutral-200 flex items-center px-4 gap-2">
                                    <SidebarItem/>
                                    <SidebarItem/>
                                    <SidebarItem/>
                                </div>
                                <div className="flex-1 p-4 flex flex-col gap-4 overflow-auto">
                                    <Card/>
                                    <Card/>
                                    <Card/>
                                    <Card/>
                                </div>
                            </div>
                            <div className="w-1/2 bg-neutral-200 relative">
                                <div className="absolute top-4 left-4 flex flex-col gap-2">
                                    <div className="h-10 w-10 bg-white rounded shadow"></div>
                                    <div className="h-10 w-10 bg-white rounded shadow"></div>
                                </div>
                                <div className="absolute top-20 left-32 h-8 px-3 bg-white rounded-full shadow"></div>
                                <div className="absolute top-40 right-48 h-8 px-3 bg-white rounded-full shadow"></div>
                                <div className="absolute bottom-32 left-48 h-8 px-3 bg-white rounded-full shadow"></div>
                                <div className="absolute bottom-20 right-32 h-8 px-3 bg-neutral-900 rounded-full shadow"></div>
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