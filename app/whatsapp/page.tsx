import React from 'react'
import Card from './components/Card'
const page = () => {
  return (
    <body>
    <div className="root">
        <div className="h-screen flex flex-col bg-white">
            <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
            <span className="text-xs text-neutral-500">Source: Slack/ Whatsapp</span>
        </div>
       <div className="flex-1 overflow-hidden">
         <div className="flex h-full">
            <div className="w-64 border-r border-neutral-200 flex flex-col">
                <div className="h-14 border-b border-neutral-200 flex items-center px-4">
                    <div className="h-8 flex-1 bg-neutral-100 rounded"></div>
                </div>
                <div className="flex-1 flex flex-col overflow-auto">
                    <div className="h-16 flex items-center gap-3 px-4 bg-neutral-100">
                        <div className="h-10 w-10 bg-neutral-300 rounded-full shrink-0"></div>
                        <div className="flex-1 flex flex-col gap-1">
                            <div className="flex justify-between">
                                <div className="h-4 w-24 bg-neutral-200 rounded"></div>
                                <div className="h-3 w-10 bg-neutral-200 rounded"></div>
                            </div>
                            <div className="h-3 w-full bg-neutral-200 rounded"></div>
                        </div>
                    </div>
                    <Card/>
                    <Card/>
                    <Card/>
                    <Card/>
                    <Card/>
                    <Card/>
                    <Card/>
                </div>
            </div>
            <div className="flex-1 flex flex-col">
                <div className="h-14 border-b border-neutral-200 flex items-center px-6 gap-3">
                    <div className="h-10 w-10 bg-neutral-200 rounded-full"></div>
                    <div className="flex flex-col gap-1">
                        <div className="h-5 w-32 bg-neutral-200 rounded"></div>
                        <div className="h-3 w-20 bg-neutral-100 rounded"></div>
                    </div>
                    <div className="flex-1"></div>
                    <div className="h-8 w-8 bg-neutral-100 rounded"></div>
                    <div className="h-8 w-8 bg-neutral-100 rounded"></div>
                    <div className="h-8 w-8 bg-neutral-100 rounded"></div>
                </div>
                <div className="flex-1 p-6 flex flex-col gap-4 overflow-auto">
                    <div className="flex gap-3">
                        <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
                        <div className="max-w-md bg-neutral-100 rounded-2xl rounded-tl-none p-4">
                            <div className="h-4 w-64 bg-neutral-200 rounded"></div>
                        </div>
                    </div>
                    <div className="flex gap-3 self-end">
                        <div className="max-w-md bg-neutral-900 rounded-2xl rounded-tr-none p-4">
                            <div className="messageContent2">
                                <div className="h-4 w-48 bg-neutral-700 rounded"></div>
                                <div className="h-4 w-32 bg-neutral-700 rounded mt-2"></div>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
                        <div className="max-w-md bg-neutral-100 rounded-2xl rounded-tl-none p-4">
                            <div className="h-4 w-80 bg-neutral-200 rounded"></div>
                            <div className="h-4 w-48 bg-neutral-200 rounded mt-2"></div>
                        </div>
                    </div>
                    <div className="flex gap-3 self-end">
                        <div className="max-w-md bg-neutral-900 rounded-2xl rounded-tr-none p-4">
                            <div className="h-4 w-56 bg-neutral-700 rounded"></div>
                        </div>
                    </div>
                </div>
                <div className="h-20 border-t border-neutral-200 p-4 flex items-center gap-3">
                    <div className="h-10 w-10 bg-neutral-100 rounded"></div>
                    <div className="flex-1 h-12 bg-neutral-100 rounded-full"></div>
                    <div className="h-10 w-10 bg-neutral-900 rounded-full"></div>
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