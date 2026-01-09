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
        const bookData = await response.json();
        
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
      <p>
        <Link to="/">Back to Catalog</Link>
      </p>
      <article id="book">
        <figure>
          <img src={book.coverimage} alt= {book.title}/>
        </figure>
        <section>
          <h1>{book.title}</h1>
          <p className="author">{book.author}</p>
          <p>{book.description}</p>
          <p>
            <b>Status:</b>
            {book.available ? "Available" : "Checked out"}
          </p>
          <p>{book.description}</p>
        </section>
      </article>
    </main>
  );
}