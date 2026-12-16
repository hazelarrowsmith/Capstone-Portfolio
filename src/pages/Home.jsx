import { useState } from 'react'

function Home() {
  const [clicks, setClicks] = useState(0)

  return (
    <div className="bg-pink-200 p-8">
        <img src="images/Scottish-fold-cat.webp" className="w-40 rounded-full" />
      <h1 className="text-5xl text-cyan-800 font-bold">Hazel Arrowsmith</h1>
      <p className="text-xl text-cyan-600">Senior at Oakland Technical High School</p>
      <button onClick={() => setClicks(clicks + 1)}>
        Clicked: {clicks} times
      </button>
    </div>

    
  )
}

export default Home