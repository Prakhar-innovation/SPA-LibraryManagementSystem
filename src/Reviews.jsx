import React from "react";
import { useParams } from "react-router-dom";

function Reviews() {

  const { id } = useParams();

  return (
    <div>
      <h2>Reviews for Book {id}</h2>
      <p>Excellent book!</p>
    </div>
  );
}

export default Reviews;