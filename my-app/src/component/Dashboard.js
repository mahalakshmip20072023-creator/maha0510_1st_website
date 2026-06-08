import React from 'react';

function Dashboard({ user, selectedMovie, selectedShowtime, selectedSeats, totalCost, onBackToBooking }) {
  const firstName = user ? user.split('@')[0].split('.')[0] : 'Guest';
  const accountLabel = user ? user.split('@')[0] : 'guest';

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <div>
            <span className="small-label">Your dashboard</span>
            <h2>Welcome back, {firstName}</h2>
            <p>
              This dashboard gives you a quick summary of your current theater plans and account details.
            </p>
          </div>
          <button type="button" className="dashboard-return" onClick={onBackToBooking}>
            Back to Booking
          </button>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-stat">
            <span className="stat-title">Current selection</span>
            <strong>{selectedMovie.title}</strong>
            <span>{selectedShowtime}</span>
          </div>

          <div className="dashboard-stat">
            <span className="stat-title">Seats selected</span>
            <strong>{selectedSeats.length}</strong>
            <span>{selectedSeats.length ? selectedSeats.join(', ') : 'No seats chosen yet'}</span>
          </div>

          <div className="dashboard-stat">
            <span className="stat-title">Estimated total</span>
            <strong>₹{totalCost}</strong>
            <span>{selectedSeats.length ? `Based on ${selectedSeats.length} seats` : 'Choose seats to calculate'}</span>
          </div>

          <div className="dashboard-stat dashboard-account-stat">
            <span className="stat-title">Account</span>
            <strong title={user}>{accountLabel}</strong>
            <span>{user}</span>
          </div>
        </div>

        <div className="dashboard-note">
          <h3>Next steps</h3>
          <ul>
            <li>Review the showtime and seat selection.</li>
            <li>Return to the booking screen to confirm your reservation.</li>
            <li>Use this dashboard to keep track of your theater plan.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
