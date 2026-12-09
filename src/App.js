import './App.css';
import { BrowserRouter as Router, Routes, Route, } from 'react-router-dom';
import Header from './component/header';
import About from './pages/about';
import Projet from './pages/project';
import Contact from './pages/contect';
import Landing from './pages/homee';
import Skil from './pages/skill';


function App() {
  return (
    <div className="App">
      <Router basename={process.env.REACT_APP_ROUTER_BASENAME || "/"}>
        <Header/>
        <Routes>
          <Route exact path='/' element={<Landing/>} />
          <Route path='/about' element={<About/>}/>
          <Route path='/projet' element={<Projet/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/skil' element={<Skil/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
