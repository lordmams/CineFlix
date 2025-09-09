import { Routes, Route } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from './context/ThemeContext'
import Header from './components/Header'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Favorites from './pages/Favorites'
import './styles/App.css'

function App() {
  const { theme } = useContext(ThemeContext)

  return (
    <div className={`app ${theme}`}>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
