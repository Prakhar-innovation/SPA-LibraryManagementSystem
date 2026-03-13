import React, { useState } from "react";

function RequestBook() {

  const [book, setBook] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (book === "") {
      setError("Book name is required");
    } else {
      setError("");
      alert("Book Requested: " + book);
    }
  };

  return (
    <div>
      <h2>Request a Book</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Book Name"
          value={book}
          onChange={(e) => setBook(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      {error && <p style={{color:"red"}}>{error}</p>}
    </div>
  );
}

export default RequestBook;