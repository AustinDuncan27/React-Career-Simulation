import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const baseUrl = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api"

export default function BookDetails () {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);

  useEffect (()=> {
    async function fetchBookDetails() {
      try{
        const response = await fetch (`${baseUrl}/books/${id}`);
        const bookData = response.book ?? response;
        setBook(bookData);
      } catch (err) {
        setError(err.message);
      }
    }
    fetchBookDetails();
  }, [id]);
  if (error) return <p>Error: {error}</p>
  if (!book) return <p>Loading book details.</p>;

  return (
    <main id="book">
      <Link to="/">Back to Catalog</Link>
      <h1>{book.title}</h1>
      <h3>{book.author}</h3>
      <p>{book.description}</p>
      <p>
        <strong>Status:</strong> {" "}
        {book.available ? "Available" : "Checked out"}
      </p>
    </main>
  );
}