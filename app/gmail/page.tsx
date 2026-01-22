import React from 'react'
import Row from './components/Row'
import IconSquare from './components/IconSquare'
import SlightlyNormalComponent from './components/SlightlyNormalComponent'
const page = () => {
  return (
    <body>
        <div className="root">
            <div className="h-screen flex flex-col bg-white">
                <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
                <span className="text-xs text-neutral-500">Source: Gmail/ Drive</span>
                </div>
                <div className="flex-1 overflow-hidden">
                    <div className="flex h-full">
                        <div className="w-64 border-r border-neutral-200 flex flex-col">
                            <div className="p-4">
                                <div className="h-12 bg-neutral-900 rounded"></div>
                            </div>
                            <div className="flex-1 p-4 pt-0 flex flex-col gap-1">
                                <div className="h-10 bg-neutral-200 rounded"></div>
                                <SlightlyNormalComponent/>
                                <SlightlyNormalComponent/>
                                <SlightlyNormalComponent/>
                                <div className="h-px bg-neutral-200 my-2"></div>
                                <SlightlyNormalComponent/>
                                <SlightlyNormalComponent/>
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col">
                            <div className="h-14 border-b border-neutral-200 flex items-center px-4 gap-2">
                                <IconSquare/>
                                <IconSquare/>
                                <div className="flex-1"></div>
                                <div className="h-8 w-64 bg-neutral-100 rounded"></div>
                            </div>
                            <div className="flex-1 p-4 flex flex-col gap-0 overflow-auto">
                                <Row/>
                                <Row/>
                                <Row/>
                                <Row/>
                                <Row/>
                                <Row/>
                                <Row/>
                                <Row/>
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