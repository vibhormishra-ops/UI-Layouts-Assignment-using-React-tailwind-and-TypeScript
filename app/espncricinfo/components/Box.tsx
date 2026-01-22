import React from 'react'
type themeProps={
    dark:boolean;
}
const Box = ({dark}:themeProps) => {
    if(dark){
        return (
            <div className='h-8 w-24 bg-neutral-900 rounded'></div>
        )
    }
    else{
        return (
            <div className='h-8 w-24 bg-neutral-100 rounded'></div>
        )
    }
  
}

export default Box