import { useState } from 'react'
import '../styles/SearchBar.css'

const SearchBar = ({ onSearch, isLoading }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim())
    }
  }

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-container">
        <input
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          placeholder="Search movies, series, documentaries..."
          className="search-input"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="search-button"
          disabled={isLoading || !searchTerm.trim()}
        >
          {isLoading ? (
            <span className="loading-spinner">⏳</span>
          ) : (
            <span>🔍</span>
          )}
        </button>
      </div>
    </form>
  )
}

export default SearchBar 