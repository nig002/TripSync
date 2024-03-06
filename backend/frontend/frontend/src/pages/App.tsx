import { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home/Home';
import Signup, { submitLogout } from './Signup/Signup'; // Import client and submitLogout
import { useUser } from '../user_context';
import axios from 'axios';

const client = axios.create({
  baseURL: "http://127.0.0.1:8000"
})
function App() {
  const [count, setCount] = useState(0);
  const reactLogo = '/static/react.svg';
  const viteLogo = '/static/vite.svg';
  const djangoLogo = '/static/django.svg';
  const { isAuthenticated, setAuthenticated } = useUser();

  // Function to handle logout
  const handleLogout = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitLogout(setAuthenticated); // Use the imported submitLogout function with setAuthenticated
      // Reload the page after logout

    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Content component for your existing content
  const Content = () => (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
        <a href="https://www.djangoproject.com" target="_blank">
          <img src={djangoLogo} className="logo django" alt="Django logo" />
        </a>
      </div>
      <h1>Vite + React + Django</h1>
      <div className="card">
        <button onClick={() => setCount(count => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );

  return (
    <Router>
      <nav>
        {/* Navigation Links */}
        <Link to="/">Home</Link> | <Link to="/content">Content</Link> | {isAuthenticated ? (
          <button className="button2" onClick={handleLogout}>Sign Out</button>
        ) : (
          <Link to="/signup">Sign Up</Link>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/content" element={<Content />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;