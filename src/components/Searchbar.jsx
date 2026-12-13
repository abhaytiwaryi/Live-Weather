import React from 'react'
import { Search } from 'lucide-react'

const Searchbar = () => {
  return (
    <div className='w-full py-3 px-4 bg-white/30 rounded-full backdrop-blur-md flex justify-between'>
      <input 
      type="text" 
      placeholder='Search City/Country...'
      className='outline-none'
      />
      <button className='cursor-pointer'><Search /></button>
    </div>
  )
}

export default Searchbar