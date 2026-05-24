import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { HabitProvider, useHabits } from './context/HabitContext.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'

function Root() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <HabitProvider>
          <HabitAppWrapper />
        </HabitProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

function HabitAppWrapper() {
  const { loading } = useHabits();
  return (
    <>
      {loading ? <LoadingScreen /> : <App />}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
