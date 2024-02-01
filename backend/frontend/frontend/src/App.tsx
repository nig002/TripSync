import { useState } from 'react'
import './App.css'
import 'vite/modulepreload-polyfill'

function App() {
  const [count, setCount] = useState(0)
  const reactLogo = '/static/react.svg'
  const viteLogo = '/static/vite.svg'
  const hamburgerImg = '/static/bkburger.png'; // Path to your hamburger image

   // Define CSS filters for different colors
   const colorFilters = [
    'none', // Original color
    'invert(0.5) sepia(1) saturate(5) hue-rotate(30deg)', // Yellowish
    'invert(0.5) sepia(1) saturate(5) hue-rotate(90deg)', // Greenish
    'invert(0.5) sepia(1) saturate(5) hue-rotate(180deg)', // Blueish
    'invert(0.5) sepia(1) saturate(5) hue-rotate(270deg)', // Purpleish
    // Add more filters as needed
  ]; 


    // Generate hamburger images with different colors based on count
  const renderHamburgers = () => {
    let hamburgers = [];
    for (let i = 0; i < count; i++) {
      let filter = colorFilters[i % colorFilters.length]; // Cycle through the filters
      hamburgers.push(
        <img key={i} src={hamburgerImg} className="hamburger" style={{ filter: filter }} alt="Hamburger" />
      );
    }
    return hamburgers;
  };

  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React + Django + Hamburger</h1>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          hamburgers {count}
        </button>
        {/* Render hamburgers based on count */}
        <div className="hamburgers">{renderHamburgers()}</div>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App
