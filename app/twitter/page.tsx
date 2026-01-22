import NormalComponent from './components/NormalComponent'
import SlighltyDarkComponent from './components/SlighltyDarkComponent'
import TopChild from './components/TopChild'
import MiddleChild from './components/MiddleChild'
import RoundedRightComponent from './components/RoundedRightComponent'
import SquareRightComponent from './components/SquareRightComponent'
import DarkComponents from './components/DarkComponents'

const page = () => {
  return (
    <body>
        <div className="root">
            <div className="h-screen flex flex-col bg-white">
                <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4 ">
                    <span className="text-xs text-neutral-500">Source: Twitter/ X</span>
                </div>
                <div className="flex-1 overflow-hidden">
                    <div className="flex h-full">
                        <div className="w-64 border-r border-neutral-200 p-4 flex flex-col gap-2">
                                <SlighltyDarkComponent/>
                                <NormalComponent/>
                                <NormalComponent/>
                                <NormalComponent/>
                                <NormalComponent/>
                                <div className="flex-1"></div>
                                <DarkComponents/>
                        </div>
                        <div className="flex-1 border-r border-neutral-200 flex flex-col">
                            <div className="h-14 border-b border-neutral-200"></div>
                            <div className="flex-1 p-4 flex flex-col gap-4 overflow-auto">
                                <TopChild/>
                                <MiddleChild/>
                                <TopChild/>
                            </div>
                        </div>
                        <div className="w-80 p-4 flex flex-col gap-4">
                            <RoundedRightComponent/>
                            <SquareRightComponent/>
                            <SquareRightComponent/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            
    </body>
  )
}

export default page;