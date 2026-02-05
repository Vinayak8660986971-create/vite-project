import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const navbarStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 40px',
    backgroundColor: '#242424',
    color: '#ffffff',
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
  }

  const navLinksStyle = {
    display: 'flex',
    gap: '20px',
    listStyle: 'none',
    margin: 0,
    padding: 0
  }

  const linkStyle = {
    textDecoration: 'none',
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '500'
  }

  return (
    <>
      {/* Navbar */}
      <nav style={navbarStyle}>
        <h2 style={{ margin: 0 }}>My Portfolio</h2>
        <ul style={navLinksStyle}>
          <li><a href="#" style={linkStyle}>Home</a></li>
          <li><a href="#" style={linkStyle}>About</a></li>
          <li><a href="#" style={linkStyle}>Projects</a></li>
          <li><a href="#" style={linkStyle}>Contact</a></li>
        </ul>
      </nav>

      {/* Existing Content */}
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Students lack personalized learning tools that adapt to how they actually learn.</h1>

      <div className="card">
        <button onClick={() => setCount(count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
