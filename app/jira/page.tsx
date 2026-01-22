import React from 'react'
import Icon from './components/Icon'
import Card from './components/Card'
import CardHolderHeader from './components/CardHolderHeader'
const page = () => {
  return (
    <body>
        <div className="root">
            <div className="h-screen flex flex-col bg-white">
            <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
                <span className="text-xs text-neutral-500">Source: Trello/ Jira</span>
            </div>
            <div className="flex-1 overflow-hidden">
                <div className="flex flex-col h-full">
                <div className="h-14 border-b border-neutral-200 flex items-center px-6 gap-4">
                    <div className="h-6 w-48 bg-neutral-200 rounded"></div>
                    <div className="flex-1"></div>
                    <div className="flex -space-x-2">
                        <Icon/>
                        <Icon/>
                        <Icon/>
                        <Icon/>
                    </div>
                    <div className="h-8 w-24 bg-neutral-100 rounded"></div>
                </div>
                <div className="flex-1 p-6 flex gap-4 overflow-x-auto bg-neutral-100">
                    <div className="w-72 shrink-0 bg-neutral-200 rounded-xl p-3 flex flex-col">
                        <CardHolderHeader/>
                        <div className="flex-1 flex flex-col gap-2">
                            <Card/>
                            <Card/>
                            <Card/>
                        </div>
                        <div className="h-8 w-full bg-neutral-300 rounded mt-2"></div>

                    </div>
                    <div className="w-72 shrink-0 bg-neutral-200 rounded-xl p-3 flex flex-col">
                        <CardHolderHeader/>
                        <div className="flex-1 flex flex-col gap-2">
                            <Card/>
                            <Card/>
                            <Card/>
                            <Card/>
                        </div>
                        <div className="h-8 w-full bg-neutral-300 rounded mt-2"></div>

                    </div>
                    <div className="w-72 shrink-0 bg-neutral-200 rounded-xl p-3 flex flex-col">
                        <CardHolderHeader/>
                        <div className="flex-1 flex flex-col gap-2">
                            <Card/>
                            <Card/>
                        </div>
                        <div className="h-8 w-full bg-neutral-300 rounded mt-2"></div>

                    </div>
                    <div className="w-72 shrink-0 bg-neutral-200 rounded-xl p-3 flex flex-col">
                        <CardHolderHeader/>
                        <div className="flex-1 flex flex-col gap-2">
                            <Card/>
                            <Card/>
                            <Card/>
                        </div>
                        <div className="h-8 w-full bg-neutral-300 rounded mt-2"></div>

                    </div>
                    <div className="w-72 shrink-0 bg-neutral-200 rounded-xl p-3 flex flex-col">
                        <CardHolderHeader/>
                        <div className="flex-1 flex flex-col gap-2">
                            <Card/>
                            <Card/>
                            <Card/>
                        </div>
                        <div className="h-8 w-full bg-neutral-300 rounded mt-2"></div>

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