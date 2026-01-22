import React from 'react'
type themeProps={
    dark:boolean
}
const Box = ({dark}:themeProps) => {
    if(dark){
        return (
            <div className='h-10 rounded flex items-center px-3 bg-neutral-200'>
                <div className='h-4 w-24 rounded bg-neutral-400'></div>
            </div>
        )
    }
    else{
        return (
            <div className='h-10 rounded flex items-center px-3 hover:bg-neutral-100'>
                <div className='h-4 w-24 rounded bg-neutral-200'></div>
            </div>
        )
    }
  
}

export default Box