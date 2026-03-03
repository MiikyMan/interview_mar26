import { Routes, Route, Link } from "react-router-dom";
import Exercise1 from "./exercises/1";
import Exercise2 from "./exercises/2";
import Exercise3 from "./exercises/3";
import Exercise4 from "./exercises/4";
import Exercise5 from "./exercises/5";
import "./App.css";

function Home() {
  return (
    <div className="home">
      <h1>Interview Exercises</h1>
      <nav className="exercise-nav">
        <Link to="/exercise/1">Exercise 1 - Fix the Likes Counter</Link>
        <Link to="/exercise/2">Exercise 2 - Debounce API Calls</Link>
        <Link to="/exercise/3">Exercise 3 - Fix Total Price</Link>
        <Link to="/exercise/4">Exercise 4 - Infinite Scroll Pokémon</Link>
        <Link to="/exercise/5">Exercise 5 - Pokémon Memory Game</Link>
      </nav>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/exercise/1" element={<Exercise1 />} />
      <Route path="/exercise/2" element={<Exercise2 />} />
      <Route path="/exercise/3" element={<Exercise3 />} />
      <Route path="/exercise/4" element={<Exercise4 />} />
      <Route path="/exercise/5" element={<Exercise5 />} />
    </Routes>
  );
}

export default App;
