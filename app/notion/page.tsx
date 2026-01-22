import React from 'react'
import Box from './components/Box'

const page = () => {
  return (
    <body>
    <div className="root">
        <div className="h-screen flex flex-col bg-white">
        <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
            <span className="text-xs text-neutral-500">
                Source: Zoho/ Notion
            </span>
        </div>
        <div className="flex-1 overflow-hidden">
            <div className="flex h-full">
                <div className='w-64 border-r border-neutral-200 p-4 flex flex-col gap-1'>
                <div className="h-10 w-full bg-neutral-100 rounded flex items-center px-3 mb-4">
                    <div className="h-4 flex-1 bg-neutral-200 rounded"></div>
                </div>
                <Box dark={true}/>
                <Box dark={false}/>
                <Box dark={false}/>
                <Box dark={false}/>
                <Box dark={false}/>
                <Box dark={false}/>
                <Box dark={false}/>
            </div>
            <div className="flex-1 flex flex-col">
                <div className="h-14 border-b border-neutral-200 flex items-center px-6">
                    <div className="h-6 w-24 bg-neutral-300 rounded"></div>
                </div>
                <div className="flex-1 p-6 overflow-auto">
                    <div className="max-w-2xl flex flex-col gap-6">
                        <div className="flex flex-col gap-4 pb-6 border-b border-neutral-200">
                            <div className="h-5 w-32 bg-neutral-300 rounded"></div>
                            <div className="flex items-center justify-between">
                                <div className="flex flex-col gap-1">
                                    <div className="h-4 w-24 bg-neutral-200 rounded"></div>
                                    <div className="h-3 w-48 bg-neutral-100 rounded"></div>
                                </div>
                                <div className="h-10 w-64 bg-neutral-100 rounded"></div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex flex-col gap-1">
                                    <div className="h-4 w-20 bg-neutral-200 rounded"></div>
                                    <div className="h-3 w-40 bg-neutral-100 rounded"></div>
                                </div>
                                <div className="h-10 w-64 bg-neutral-100 rounded"></div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 pb-6 border-b border-neutral-200">
                            <div className="h-5 w-28 bg-neutral-300 rounded"></div>
                            <div className="flex items-center justify-between">
                                <div className="flex flex-col gap-1">
                                    <div className="h-4 w-32 bg-neutral-200 rounded"></div>
                                    <div className="h-3 w-56 bg-neutral-100 rounded"></div>
                                </div>
                                <div className="h-6 w-12 bg-neutral-300 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex flex-col gap-1">
                                    <div className="h-4 w-28 bg-neutral-200 rounded"></div>
                                    <div className="h-3 w-48 bg-neutral-100 rounded"></div>
                                </div>
                                
                                <div className="h-6 w-12 bg-neutral-900 rounded-full"></div>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3">
                            <div className="h-10 w-24 bg-neutral-200 rounded"></div>
                            <div className="h-10 w-24 bg-neutral-900 rounded"></div>
                        </div>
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