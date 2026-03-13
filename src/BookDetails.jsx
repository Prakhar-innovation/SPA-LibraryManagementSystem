import React from "react";
import { useParams, Link } from "react-router-dom";

function BookDetails() {

  const { id } = useParams();

  return (
    <div>
      <h2>Book Details</h2>
      <p>Book ID: {id}</p>

      <Link to={`/books/${id}/reviews`}>
        View Reviews
      </Link>
    </div>
  );
}

export default BookDetails;