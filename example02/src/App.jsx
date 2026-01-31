// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home'
import DemoComponent from './DemoComponent'
import IngredientList from './IngredientList'
import { BrowserRouter as Router } from 'react-router-dom'
import MainRouter from './MainRouter'


function App() {
  // const [count, setCount] = useState(0)
  // const itemsList = [
  //   "sdfsdkjf",
  //   "dfsdfsdf",
  //   "dfsdfsdf",
  //   "dfsdfsdf",
  //   "dfsdfsdf",
  //   "Violin",
  // ]

  return (
    <>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
      {/* <IngredientList items={itemsList} /> */}
      {/* <DemoComponent /> */}
      {/* <Home /> */}
      {/* <Services /> */}
      <Router>
        <MainRouter />
      </Router>
    </>
  )
}

export default App
