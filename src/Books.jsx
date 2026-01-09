import { useEffect, useState} from "react";
import { Link } from "react-router-dom";

const baseUrl= "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/";

export default function Books () {
  const [books, setBooks]= useState ([]);
  const [error, setError]= useState(null);

  useEffect (() => {
    async function fetchBooks() {
       try {
        const response= await fetch (`${baseUrl}/books`);
        const data = await response.json();
        setBooks(data); 
       } catch (err) {
        setError("Failed to load books");
       }
    }
    fetchBooks();
  }, []);
  if (error) return <p>{error}</p>;

  return (
    <main>
      <h1>Catalog</h1>
      <ul id="books">
        {books.map((book)=> (
          <li className= "book" key= {book.id}>
            <figure>
              <img
                src={book.coverimage}
                alt={book.title}
              />
            </figure>
            
            <section>
              <h2>
                <Link to={`/books/${book.id}`}>
                {book.title}
                </Link>
              </h2>

              <p className="author">{book.author}</p>

              <p>
                {book.description.slice(0, 150)}
                ...
              </p>

              {!book.available && (
                <p><strong>Checked Out</strong></p>
              )}
            </section>
          </li>
        ))}
      </ul>
    </main>
  );
}