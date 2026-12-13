import './App.css'
import MovieCard from './components/MovieCard'

function App() {
  const movieNumber = 2;
  return (
    <>
    {movieNumber === 1 ? ( 
      <MovieCard movie={{title: "The Matrix", release_date: "1999-03-31" }} /> 
      ) : ( 
      <MovieCard movie={{title: "Inception", release_date: "2010-07-16"}} /> 
    )}
    </>
  )
}
export default App
