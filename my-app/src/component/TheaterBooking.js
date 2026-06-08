import { useState } from 'react';
import AuthForm from './AuthForm';
import Dashboard from './Dashboard';

const movies = [
  {
    id: 1,
    title: 'Starlight Chase',
    genre: 'Action',
    duration: '2h 5m',
    rating: '4.8',
    price: 290,
    showtimes: ['11:00 AM', '2:30 PM', '6:15 PM'],
    poster: 'https://images.unsplash.com/photo-1517604931442-7d9d0c6d77a2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Moonlight Melody',
    genre: 'Romance',
    duration: '1h 55m',
    rating: '4.6',
    price: 250,
    showtimes: ['10:45 AM', '1:15 PM', '5:00 PM'],
    poster: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Quantum Escape',
    genre: 'Sci-Fi',
    duration: '2h 20m',
    rating: '4.9',
    price: 320,
    showtimes: ['12:00 PM', '3:45 PM', '8:00 PM'],
    poster: 'https://images.unsplash.com/photo-1510070009289-b5bc34383727?auto=format&fit=crop&w=800&q=80',
  },
];

const seatRows = ['A', 'B', 'C', 'D'];
const seatCols = 8;
const occupiedSeats = ['A3', 'A4', 'B6', 'C2', 'D7'];

function TheaterBooking() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('booking');
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [selectedShowtime, setSelectedShowtime] = useState(movies[0].showtimes[0]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [confirmation, setConfirmation] = useState('');

  const totalCost = selectedSeats.length * selectedMovie.price;

  const handleAuthenticate = (value) => {
    setUser(value);
    setView('dashboard');
    setConfirmation('');
  };

  const handleBackToBooking = () => {
    setView('booking');
  };

  const handleMovieSelect = (movie) => {
    setSelectedMovie(movie);
    setSelectedShowtime(movie.showtimes[0]);
    setSelectedSeats([]);
    setConfirmation('');
  };

  const toggleSeat = (seatId) => {
    if (occupiedSeats.includes(seatId)) return;
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((seat) => seat !== seatId);
      }
      if (prev.length >= 6) {
        setConfirmation('Max 6 seats can be selected at once.');
        return prev;
      }
      setConfirmation('');
      return [...prev, seatId];
    });
  };

  const handleBook = () => {
    if (!user) {
      setConfirmation('Please login or sign up to complete your booking.');
      return;
    }
    if (!selectedSeats.length) {
      setConfirmation('Select at least one seat to continue.');
      return;
    }

    const total = selectedSeats.length * selectedMovie.price;
    setConfirmation(
      `Booked ${selectedSeats.length} seats for ${selectedMovie.title} at ${selectedShowtime}. Total ₹${total}. Enjoy the show, ${user}!`
    );
  };

  const firstName = user ? user.split('@')[0].split('.')[0] : '';

  return (
    <div className="theater-app">
      <div className="topbar">
        <div>
          <span className="brand-pill">Theater Booking</span>
          <div className="brand-tagline">Reserve seats instantly</div>
        </div>

        <div className="topbar-actions">
          {user && (
            <>
              <button
                type="button"
                className={`action-pill ${view === 'dashboard' ? 'active' : ''}`}
                onClick={() => setView('dashboard')}
              >
                Dashboard
              </button>
              <button
                type="button"
                className={`action-pill ${view === 'booking' ? 'active' : ''}`}
                onClick={() => setView('booking')}
              >
                Booking
              </button>
            </>
          )}
          <div className="user-badge">
            {user ? `Hello, ${firstName}` : 'Login to book seats'}
          </div>
        </div>
      </div>

      {view === 'dashboard' ? (
        <Dashboard
          user={user}
          selectedMovie={selectedMovie}
          selectedShowtime={selectedShowtime}
          selectedSeats={selectedSeats}
          totalCost={totalCost}
          onBackToBooking={handleBackToBooking}
        />
      ) : (
        <>
          {user && (
            <div className="account-card">
              <div className="account-card-header">Account</div>
              <div className="account-card-body">
                <strong>{user}</strong>
                <span>Logged in and ready to book your seats.</span>
              </div>
            </div>
          )}
          <section className="hero-panel">
        <div className="hero-copy">
          <p className="section-label">Premium Theater Experience</p>
          <h1>Book your favorite movie in seconds</h1>
          <p>
            Discover new releases, select your showtime, and reserve the best seats from home.
            A compact booking flow designed for quick reservations.
          </p>
        </div>
        <div className="hero-preview">
          <div className="movie-preview-card" style={{ backgroundImage: `url(${selectedMovie.poster})` }}>
            <div className="preview-overlay">
              <div className="preview-title">{selectedMovie.title}</div>
              <div>{selectedMovie.genre} • {selectedMovie.duration}</div>
            </div>
          </div>
        </div>
      </section>

      <div className="stage-layout">
        <div className="movie-grid">
          {movies.map((movie) => (
            <button
              key={movie.id}
              type="button"
              className={`movie-card ${selectedMovie.id === movie.id ? 'selected' : ''}`}
              onClick={() => handleMovieSelect(movie)}
            >
              <div className="movie-poster" style={{ backgroundImage: `url(${movie.poster})` }} />
              <div className="movie-details">
                <h2>{movie.title}</h2>
                <p>{movie.genre} • {movie.rating} ⭐</p>
                <div className="movie-meta">
                  <span>{movie.duration}</span>
                  <span>₹{movie.price}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="booking-panel">
          <div className="booking-card">
            <div className="booking-header">
              <div>
                <span className="small-label">Now booking</span>
                <h2>{selectedMovie.title}</h2>
              </div>
              <div className="showtime-tag">{selectedShowtime}</div>
            </div>

            <div className="showtime-list">
              {selectedMovie.showtimes.map((time) => (
                <button
                  key={time}
                  type="button"
                  className={`showtime-pill ${selectedShowtime === time ? 'active' : ''}`}
                  onClick={() => setSelectedShowtime(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="screen-label">SCREEN</div>
            <div className="seat-map">
              {seatRows.map((row) =>
                Array.from({ length: seatCols }, (_, index) => {
                  const seatId = `${row}${index + 1}`;
                  const isOccupied = occupiedSeats.includes(seatId);
                  const isSelected = selectedSeats.includes(seatId);
                  return (
                    <button
                      key={seatId}
                      type="button"
                      className={`seat ${isOccupied ? 'occupied' : ''} ${isSelected ? 'selected' : ''}`}
                      onClick={() => toggleSeat(seatId)}
                      disabled={isOccupied}
                    >
                      {seatId}
                    </button>
                  );
                })
              )}
            </div>

            <div className="booking-meta">
              <div>{selectedSeats.length} seats selected</div>
              <div>Total: ₹{selectedSeats.length * selectedMovie.price}</div>
            </div>

            <button className="book-button" type="button" onClick={handleBook}>
              Confirm Booking
            </button>

            {confirmation && <div className="confirmation-text">{confirmation}</div>}
          </div>

          {!user && (
            <div className="auth-panel">
              <div className="auth-prompt">
                <strong>Login or sign up</strong>
                <span>to save your booking and access tickets.</span>
              </div>
              <AuthForm onAuthenticate={handleAuthenticate} />
            </div>
          )}
        </div>
      </div>
        </>
      )}
    </div>
  );
}

export default TheaterBooking;
