import { useState } from 'react'
import axios from 'axios'

function App() {
  const [status, setStatus] = useState<string>('Aucun choix effectué')

  const choose = async (dir: string) => {
    try {
      const { data } = await axios.post('/setdir', { dir })
      setStatus(`Dernier choix → ${data.move}`)
    } catch (err: any) {
      setStatus(`Erreur : ${err.response?.data.error || err.message}`)
    }
  }

  return (
    <div className="p-6 max-w-xs mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Contrôle manuel du Bot</h1>

      <div className="grid grid-rows-3 grid-cols-3 gap-4 justify-items-center items-center">
        {/* Ligne 1 */}
        <div></div>
        <button
          onClick={() => choose('UP')}
          className="py-2 px-4 rounded-lg shadow hover:bg-gray-200"
        >
          ↑ UP
        </button>
        <div></div>

        {/* Ligne 2 */}
        <button
          onClick={() => choose('LEFT')}
          className="py-2 px-4 rounded-lg shadow hover:bg-gray-200"
        >
          ← LEFT
        </button>
        <div className="text-center">{status}</div>
        <button
          onClick={() => choose('RIGHT')}
          className="py-2 px-4 rounded-lg shadow hover:bg-gray-200"
        >
          → RIGHT
        </button>

        {/* Ligne 3 */}
        <div></div>
        <button
          onClick={() => choose('DOWN')}
          className="py-2 px-4 rounded-lg shadow hover:bg-gray-200"
        >
          ↓ DOWN
        </button>
        <div></div>
      </div>
    </div>
  )
}

export default App
