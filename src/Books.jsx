import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

const baseUrl = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

export default function Books() {
  const { token } = useAuth();
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch(`${baseUrl}/books`);
        const data = await response.json();
        setBooks(data.books || data);
      } catch (err) {
        setError(err.message);
      }
    }
    fetchBooks();
  }, []);

  async function handleCheckout(bookId) {
    try {
      const response = await fetch(`${baseUrl}/books/${bookId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ available: false }),
      });

      if (!response.ok) throw new Error("Checkout failed");

      setBooks(prev =>
        prev.map(book =>
          book.id === bookId ? { ...book, available: false } : book
        )
      );
    } catch {
      alert("Checkout failed");
    }
  }

  if (error) return <p>Error: {error}</p>;
  if (!books.length) return <p>Loading books...</p>;

  return (
    <main>
      <h1>Catalog</h1>
      <ul id="books">
        {books.map(book => (
          <li className="book" key={book.id}>
            <figure>
              <img src={book.coverimage} alt={book.title} />
            </figure>

            <section>
              <h2>
                <Link to={`/books/${book.id}`}>{book.title}</Link>
              </h2>

              <p className="author">{book.author}</p>

              <p>{book.description.slice(0, 150)}...</p>

              {book.available ? (
                token ? (
                  <button onClick={() => handleCheckout(book.id)}>
                    Check Out
                  </button>
                ) : (
                  <p><em>Log in to check out</em></p>
                )
              ) : (
                <strong>Checked Out</strong>
              )}
            </section>
          </li>
        ))}
      </ul>
    </main>
  );
}
