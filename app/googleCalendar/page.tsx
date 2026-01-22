import React from 'react'
import WeekDay from './components/WeekDay'
import Date from './components/Date'
import SecondBlock from './components/SecondBlock'
import TimeSlot from './components/TimeSlot'

const page = () => {
  return (
    <body>
        <div className="root">
            <div className="h-screen flex flex-col bg-white">
        <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4">
            <span className="text-xs text-neutral-500">
                Source: Google Calendar
            </span>
        </div>
        <div className="flex-1 overflow-hidden">
            <div className="flex-h full">
            <div className="w-64 border-r border-neutral-200 p-4 flex flex-col gap-4">
                <div className="h-10 w-28 bg-neutral-900 rounded">
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                <WeekDay weekDay='S'/>
                <WeekDay weekDay='M'/>
                <WeekDay weekDay='T'/>
                <WeekDay weekDay='W'/>
                <WeekDay weekDay='T'/>
                <WeekDay weekDay='F'/>
                <WeekDay weekDay='S'/>
                <Date date='2'/>
                <Date date='3'/>
                <Date date='4'/>
                <Date date='5'/>
                <Date date='6'/>
                <Date date='7'/>
                <Date date='8'/>
                <Date date='9'/>
                <Date date='10'/>
                <Date date='11'/>
                <Date date='12'/>
                <Date date='13'/>
                <Date date='14'/>
                <Date date='15'/>
                <Date date='16'/>
                <div className="h-6 flex items-center justify-center rounded-full text-xs bg-neutral-900 text-white">17</div>
                <Date date='18'/>
                <Date date='19'/>
                <Date date='20'/>
                <Date date='21'/>
                <Date date='22'/>
                <Date date='23'/>
                <Date date='24'/>
                <Date date='25'/>
                <Date date='26'/>
                <Date date='27'/>
                <Date date='28'/>
                <Date date='29'/>
                <Date date='30'/>
                <Date date='31'/>
                <Date date='1'/>
                <Date date='2'/>
                <Date date='3'/>
                <Date date='4'/>
                <Date date='5'/>
                </div>
                <div className="h-px bg-neutral-200"></div>
                <div className="flex flex-col gap-2">
                    <div className="h-4 w-20 bg-neutral-200 rounded"></div>
                    <SecondBlock/>
                    <SecondBlock/>
                    <SecondBlock/>
                </div>

            </div>
            <div className="flex-1 flex flex-col">
                <div className="h-14 border-b border-neutral-200 flex items-center px-4 gap-4">
                    <div className="h-8 w-8 bg-neutral-200 rounded"></div>
                    <div className="h-8 w-8 bg-neutral-200 rounded"></div>
                    <div className="h-6 w-32 bg-neutral-200 rounded"></div>
                    <div className="flex-1"></div>
                    <div className="flex bg-neutral-100 rounded p-1 gap-1">
                        <div className="h-7 w-16 bg-white rounded shadow-sm"></div>
                        <div className="h-7 w-16 rounded"></div>
                        <div className="h-7 w-16 rounded"></div>
                    </div>
                </div>
                <div className="flex-1 flex">
                    <div className="w-16 border-r border-neutral-200 flex flex-col">
                        <TimeSlot time='8:00'/>
                        <TimeSlot time='9:00'/>
                        <TimeSlot time='10:00'/>
                        <TimeSlot time='11:00'/>
                        <TimeSlot time='12:00'/>
                        <TimeSlot time='13:00'/>
                        <TimeSlot time='14:00'/>
                        <TimeSlot time='15:00'/>
                        <TimeSlot time='16:00'/>
                        <TimeSlot time='17:00'/>
                        <TimeSlot time='18:00'/>
                        <TimeSlot time='19:00'/>
                    </div>
                    <div className="flex-1 flex">
                    <div className="flex-1 border-r border-neutral-200 flex flex-col">
                        <div className="h-12 border-b border-neutral-200 flex flex-col items-center justify-center">
                            <span className="text-xs text-neutral-500">Mon</span>
                            <span className="text-sm">15</span>
                        </div>
                        <div className="flex-1 relative"></div>
                    </div>
                    <div className="flex-1 border-r border-neutral-200 flex flex-col">
                        <div className="h-12 border-b border-neutral-200 flex flex-col items-center justify-center">
                            <span className="text-xs text-neutral-500">Tue</span>
                            <span className="text-sm">16</span>
                        </div>
                        <div className="flex-1 relative">
                            <div className="absolute left-1 right-1 top-8 h-16 bg-neutral-200 rounded text-xs p-1"></div>
                        </div>
                    </div>
                    <div className="flex-1 border-r border-neutral-200 flex flex-col">
                        <div className="h-12 border-b border-neutral-200 flex flex-col items-center justify-center">
                            <span className="text-xs text-neutral-500">Wed</span>
                            <span className="text-sm bg-neutral-900 text-white w-6 h-6 rounded-full flex items-center justify-center">17</span>
                        </div>
                        <div className="flex-1 relative">
                            <div className="absolute left-1 right-1 top-24 h-12 bg-neutral-800 rounded text-xs p-1"></div>
                        </div>
                    </div>
                    <div className="flex-1 border-r border-neutral-200 flex flex-col">
                        <div className="h-12 border-b border-neutral-200 flex flex-col items-center justify-center">
                            <span className="text-xs text-neutral-500">Thu</span>
                            <span className="text-sm">18</span>
                        </div>
                        <div className="flex-1 relative">
                        </div>
                    </div>
                    <div className="flex-1 border-r border-neutral-200 flex flex-col">
                        <div className="h-12 border-b border-neutral-200 flex flex-col items-center justify-center">
                            <span className="text-xs text-neutral-500">Fri</span>
                            <span className="text-sm">19</span>
                        </div>
                        <div className="flex-1 relative">
                            <div className="absolute left-1 right-1 top-4 h-20 bg-neutral-300 rounded text-xs p-1"></div>
                        </div>
                    </div>
                    <div className="flex-1 border-r border-neutral-200 flex flex-col">
                        <div className="h-12 border-b border-neutral-200 flex flex-col items-center justify-center">
                            <span className="text-xs text-neutral-500">Sat</span>
                            <span className="text-sm">20</span>
                        </div>
                        <div className="flex-1 relative">
                        </div>
                    </div>
                    <div className="flex-1 border-r border-neutral-200 flex flex-col">
                        <div className="h-12 border-b border-neutral-200 flex flex-col items-center justify-center">
                            <span className="text-xs text-neutral-500">Sun</span>
                            <span className="text-sm">21</span>
                        </div>
                        <div className="flex-1 relative">
                        </div>
                    </div>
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