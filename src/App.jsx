import { useState } from 'react'
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <>
      <div className="container mx-auto">
        <Navbar />
        <main>
          <h1 className="text-primary">Hello World</h1>
        </main>
      </div>
    </>
  )
}

export default App
