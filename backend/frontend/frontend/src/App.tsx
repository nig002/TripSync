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
// Generate hamburger images with hue rotation
const renderHamburgers = () => {
  let hamburgers = [];
  for (let i = 0; i < count; i++) {
    // Calculate hue rotation (e.g., increase by 30 degrees for each subsequent image)
    let hueRotation = i * 30; // Adjust the multiplier to control the color variation
    hamburgers.push(
      <a href={'https://exomonkey.github.io/'} target="_blank" key={i} className="hamburger-link">
        <img
        key={i}
        src={hamburgerImg}
        className="hamburger"
        style={{ filter: `hue-rotate(${hueRotation}deg)` }}
        alt="Hamburger"
        />
      </a> 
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
