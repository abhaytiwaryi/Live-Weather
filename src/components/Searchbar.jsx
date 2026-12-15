import React, { useState } from 'react'
import { Search } from 'lucide-react'

const Searchbar = ({onSearch, error}) => {
  const [searchInput, setSearchInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!searchInput.trim()) return;
    onSearch(searchInput)
    setSearchInput('')
    
  }
  return (
    <form onSubmit={handleSubmit} className='w-full py-3 px-4 bg-white/30 rounded-full backdrop-blur-md flex justify-between'>
      <input 
      type="text"
      value={searchInput}
      placeholder='Search City/Country...'
      className='outline-none'
      onChange={(e) => setSearchInput(e.target.value)}
      />
      <button type='submit' className='cursor-pointer'><Search /></button>
      {error && <p>{error}</p>}
    </form>
  )
}

export default Searchbar