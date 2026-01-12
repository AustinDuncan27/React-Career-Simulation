import { useEffect, useState } from "react";
import { useAuth } from "./auth/AuthContext";
import { useNavigate } from "react-router-dom";

const baseUrl = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

export default function Profile() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    async function fetchProfile() {
      try {
        const response = await fetch(`${baseUrl}/users/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch profile");
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
        console.error("Profile fetch error:", err);
      }
    }

    fetchProfile();
  }, [token, navigate]);

  async function handleReturn(reservationId) {
    try {
      const response = await fetch(`${baseUrl}/reservations/${reservationId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        },
      });

      if (!response.ok) {
        throw new Error("Failed to return book");
      }

      setUser((prevUser) => ({
        ...prevUser,
        reservations: prevUser.reservations.filter(
          (reservation) => reservation.id !== reservationId
        ),
      }));
    } catch (err) {
      setError(err.message);
      console.error("Return book error:", err);
    }
  }

  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;
  if (!user) return <p>Loading Profile...</p>;

  return (
    <main>
      <h1>My Profile</h1>
      <p>
        <strong>Email: </strong>
        {user.email}
      </p>
      <h2>My Reserved Books</h2>
      {(!user.reservations || user.reservations.length === 0) && (
        <p>You have no reserved books.</p>
      )}

      {user.reservations && user.reservations.length > 0 && (
        <ul>
          {user.reservations.map((reservation) => (
            <li key={reservation.id} style={{ marginBottom: '1rem' }}>
              <strong>{reservation.title}</strong> by {reservation.author}
              <button 
                onClick={() => handleReturn(reservation.id)}
                style={{ marginLeft: '1rem' }}
              >
                Return Book
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}