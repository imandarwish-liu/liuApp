
import './App.css';
import NavBar from './components/NavBar';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import About from './pages/About';
import Home from './pages/Home';
import Footer from './components/Footer';
import Counter from './components/Counter';
import Counter2 from './components/Counter2';

import {BrowserRouter as Router , Routes , Route } from 'react-router-dom'; 
import { useState } from 'react';
import TodoList from './components/TodoList';
import FAQItem from './components/FAQItem';
import Students from './pages/Students';
function App() {
  const Welcome = () => {
    alert("Hello");
  }
  const [num, setNum] = useState(0);
  const CLick = () => {
    setNum(num+1);
  }
  const [counter, setCounter] = useState(0);
  const Increment = () =>{ setCounter(counter+1); }
  const Decrement = () =>{ setCounter(counter-1); }
  return (
      <div className="App">
      <Router>
        <NavBar /> 
        <Routes>
          <Route path ="/" excat Component={Home}/>
          <Route path ="/menu" excat Component={Menu}/>
          <Route path ="/about" excat Component={About}/>
          <Route path ="/contact" excat Component={Contact}/>
          <Route path ="/students" excat Component={Students}/>
        </Routes>
        <button onClick={Welcome}>Click here</button>
        <button onClick={CLick}>{num}</button>
        <button onClick={Decrement}>-</button>{counter}<button onClick={Increment}>+</button>
        <p> Hi </p>
        <Counter startValue={3}/>
        <TodoList />
        <FAQItem />
        <Counter2 startValue={10} onChange={count => console.log({count})} />
       <Footer />
        </Router>     
    </div>
  );
}

export default App;
