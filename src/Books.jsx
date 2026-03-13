import React from "react";
import { Link } from "react-router-dom";

function Books() {

  const books = [
    { id: 1, name: "Python Programming" },
    { id: 2, name: "MYSQL Basics" },
     {id: 3, name: "Maths For AI" },
      {id: 4, name: "Java Programming" }
  ];

  return (
    <div>
      <h2>Books List</h2>

      {books.map((book) => (
        <div key={book.id}>
          <Link to={`/books/${book.id}`}>{book.name}</Link>
        </div>
      ))}
    </div>
  );
}

export default Books;