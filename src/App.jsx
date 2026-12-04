import'./App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import TaskManager from './pages/TaskManager/TaskManager'
import Header from './companents/Header'
import About from './pages/About/About';

function App() {
  return (
    <BrowserRouter>
      <div className="screen">
        <div className="paper">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<TaskManager />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}


export default App;
