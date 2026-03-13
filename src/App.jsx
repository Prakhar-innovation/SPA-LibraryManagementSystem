import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home.jsx";
import Books from "./Books.jsx";
import BookDetails from "./BookDetails.jsx";
import Reviews from "./Reviews.jsx";
import Profile from "./Profile.jsx";
import RequestBook from "./RequestBook.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <nav>
        <Link to="/">Home</Link> |
        <Link to="/books">Books</Link> |
        <Link to="/profile">Profile</Link> |
        <Link to="/request">Request Book</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/books/:id/reviews" element={<Reviews />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/request" element={<RequestBook />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;