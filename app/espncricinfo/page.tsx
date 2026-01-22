import React from 'react'
import Button from './components/Button'
import Box from './components/Box'
import LeftCard from './components/LeftCard'
import RightCard from './components/RightCard'
const page = () => {
  return (
    <body>
    <div className="root">
        <div className="h-screen flex flex-col bg-white">
        <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
            <span className="text-xs text-neutral-500">Source: Cricinfo/ ESPN</span>
        </div>
        <div className="flex-1 overflow-hidden">
            <div className="flex flex-col h-full">
            <div className="h-14 bg-neutral-900 flex items-center px-6 gap-4">
                <div className="h-6 w-24 bg-neutral-700 rounded"></div>
                <div className="flex gap-4">
                    <Button/>
                    <Button/>
                    <Button/>
                    <Button/>
                    <Button/>
                </div>
                <div className="flex-1"></div>
                <div className="h-8 w-8 bg-neutral-700 rounded"></div>
            </div>
            <div className="bg-neutral-800 p-4">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-between text-white">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 bg-neutral-600 rounded"></div>
                            <div className="flex flex-col gap-1">
                                <div className="h-5 w-20 bg-neutral-600 rounded"></div>
                                <div className="h-5 w-32 bg-neutral-500 rounded"></div>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="h-4 w-16 bg-neutral-600 rounded mx-auto mb-2"></div>
                            <div className="h-6 w-24 bg-red-500/30 rounded"></div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col gap-1 items-end">
                                <div className="h-5 w-20 bg-neutral-600 rounded"></div>
                                <div className="h-5 w-32 bg-neutral-500 rounded"></div>
                            </div>
                            <div className="h-12 w-12 bg-neutral-600 rounded"></div>
                        </div>
                    </div>
                    <div className="h-5 w-72 bg-neutral-700 rounded mx-auto mt-4"></div>
                </div>
            </div>
            <div className="flex-1 flex overflow-auto">
                <div className="flex-1 p-4 flex flex-col gap-4">
                    <div className="flex gap-2 border-b border-neutral-200 pb-2">
                        <Box dark={true}/>
                        <Box dark={false}/>
                        <Box dark={false}/>
                        <Box dark={false}/>
                    </div>
                    <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
                        <LeftCard header={true}/>
                        <LeftCard header={false}/>
                        <LeftCard header={false}/>
                        <LeftCard header={false}/>
                        <LeftCard header={false}/>
                        <LeftCard header={false}/>
                    </div>
                </div>
                <div className="w-80 border-l border-neutral-200 p-4 flex flex-col gap-4">
                    <div className="h-6 w-24 bg-neutral-200 rounded"></div>
                    <RightCard/>
                    <RightCard/>
                    <RightCard/>
                    <RightCard/>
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