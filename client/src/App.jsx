import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import Explore from "./pages/Explore";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import MovieDetails from "./pages/MovieDetails";
import AddMovie from "./pages/AddMovie";
import EditMovie from "./pages/EditMovie";
import "./styles/movie-form.css";
function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />

        <Routes>
          <Route path="/" element={<Explore />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/movie/:id" element={<MovieDetails />} />

          <Route
            path="/movies/add"
            element={
              <ProtectedRoute>
                <AddMovie />
              </ProtectedRoute>
            }
          />

          <Route
            path="/movies/:id/edit"
            element={
              <ProtectedRoute>
                <EditMovie />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;