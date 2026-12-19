import React from 'react'

const Loading = () => {
  return (
    <div className='w-full h-screen flex justify-center items-center gap-2'>
        <div className='w-8 h-8 border-b-2 rounded-full animate-spin'></div>
        <div>Loading...</div>
    </div>
  )
}

export default Loading