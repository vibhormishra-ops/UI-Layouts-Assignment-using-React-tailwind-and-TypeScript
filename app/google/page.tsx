import React from 'react'
import Card from './components/Card'
const page = () => {
  return (
    <body>
    <div className="root">
        <div className="h-screen flex flex-col bg-white">
        <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
            <span className="text-xs text-neutral-500">
                Source: Google
            </span>
        </div>
        <div className="flex-1 overflow-hidden">
            <div className="flex flex-col h-full">
            <div className="border-b border-neutral-200 px-6 py-4">
                <div className="flex items-center gap-6">
                    <div className="h-8 w-24 bg-neutral-300 rounded"></div>
                    <div className="h-12 flex-1 max-w-2xl bg-neutral-100 rounded-full border border-neutral-300"></div>
                    <div className="flex-1"></div>
                    <div className="h-8 w-8 bg-neutral-200 rounded"></div>
                    <div className="h-8 w-8 bg-neutral-200 rounded-full"></div>
                </div>
                <div className="flex gap-6 mt-4 ml-32">
                    <div className="h-5 w-12 bg-neutral-900 rounded"></div>
                    <div className="h-5 w-16 bg-neutral-200 rounded"></div>
                    <div className="h-5 w-14 bg-neutral-200 rounded"></div>
                    <div className="h-5 w-12 bg-neutral-200 rounded"></div>
                    <div className="h-5 w-10 bg-neutral-200 rounded"></div>
                </div>
            </div>
            <div className="flex-1 overflow-auto px-6 py-4">
                <div className="max-w-2xl ml-32">
                    <div className="h-4 w-48 bg-neutral-200 rounded mb-6"></div>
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
</body>
  )
}

export default page