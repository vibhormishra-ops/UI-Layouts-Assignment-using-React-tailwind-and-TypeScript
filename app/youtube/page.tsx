import React from 'react'
import Card from './components/Card'

const page = () => {
  return (
    <div className="root">
        <div className="h-screen flex flex-col bg-white">
        <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
            <span className="text-xs text-neutral-500">Source: Youtube</span>
        </div>
        <div className="flex-1 overflow-hidden">
            <div className="flex flex-col h-full bg-neutral-100">
            <div className="h-14 bg-white border-b border-neutral-200 flex items-center px-6 gap-4">
                <div className="h-6 w-24 bg-neutral-900 rounded"></div>
                <div className="flex-1 max-w-xl h-10 bg-neutral-100 rounded-full mx-auto"></div>
                <div className="flex gap-4">
                    <div className="h-8 w-8 bg-neutral-200 rounded"></div>
                    <div className="h-8 w-8 bg-neutral-200 rounded"></div>
                    <div className="h-8 w-8 bg-neutral-200 rounded-full"></div>
                </div>
            </div>
            <div className="flex=1 flex p-6 gap-6 overflow-auto">
                <div className="flex-1 flex flex-col">
                    <div className="aspect-video bg-neutral-900 rounded-xl"></div>
                    <div className="py-4 flex flex-col gap-3">
                        <div className="h-6 w-3/4 bg-neutral-300 rounded"></div>
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 bg-neutral-300 rounded-full"></div>
                            <div className="flex flex-col gap-1">
                                <div className="h-4 w-32 bg-neutral-200 rounded"></div>
                                <div className="h-3 w-24 bg-neutral-100 rounded"></div>
                            </div>
                            <div className="h-9 w-28 bg-neutral-900 rounded-full ml-4"></div>
                            <div className="flex-1"></div>
                            <div className="flex gap-2">
                                <div className="h-9 w-24 bg-neutral-200 rounded-full"></div>
                                <div className="h-9 w-24 bg-neutral-200 rounded-full"></div>
                                <div className="h-9 w-24 bg-neutral-200 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-neutral-200 rounded-xl p-4">
                        <div className="h-4 w-48 bg-neutral-300 rounded mb-2"></div>
                        <div className="h-4 w-full bg-neutral-300 rounded"></div>
                    </div>
                </div>
                <div className="w-96 flex flex-col gap-3">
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
  )
}

export default page