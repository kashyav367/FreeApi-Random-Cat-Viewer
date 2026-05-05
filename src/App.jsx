import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [cat, setCat] = useState(null)

  const getRandomCat = async () => {
    try {
      const res = await fetch("https://api.freeapi.app/api/v1/public/cats/cat/random");
      const data = await res.json();

      console.log(data); 

      setCat(data.data); 
    }
    catch(err){
      console.log(err)
    }
  }

  useEffect(() => {
    getRandomCat()
  }, [])

  return (
    <>
      <h1>Meet Amazing Cats</h1>

      <button onClick={getRandomCat}>
        click to see next cat
      </button>

      {cat ? (
        <div className="card">
          <img src={cat.image} alt={cat.name} />

          <div className='card-content'>
            <h2>{cat.name}</h2>

            <p>{cat.origin}</p>
            <p>{cat.life_span}</p>
            <p>{cat.description}</p>

            <div className='tags'>
              <span>Affection: {cat.affection_level}</span>
              <span>Energy: {cat.energy_level}</span>
              <span>Intelligence: {cat.intelligence}</span>
            </div>

            <p>{cat.temperament}</p>
          </div>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </>
  )
}

export default App