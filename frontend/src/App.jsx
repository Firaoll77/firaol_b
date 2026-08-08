import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import PublicHome from './pages/PublicHome';
import './App.css';

function App() {
  console.log('App component rendering');
  return (
      <ThemeProvider>
        <Router>
          <div className="app-wrapper">
            <Navbar />
            <main className="container">
              <Routes>
                <Route path="/" element={<PublicHome />} />
              </Routes>
            </main>
          </div>
        </Router>
      </ThemeProvider>
  );
}

export default App;
