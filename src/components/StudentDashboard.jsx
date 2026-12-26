import React from 'react'
import './StudentDashboard.css'

function StudentDashboard({
  savedCount = 0,
  registeredCount = 0,
  onBack
}) {
  return (
    <div className="student-dashboard">

      {/* Dashboard Header */}
      <header className="student-dashboard-header">

        <a className="dashboard-brand" href="#dashboard">
          <span className="dashboard-brand-mark">
            <span></span>
            <span></span>
            <span></span>
          </span>

          <span>
            SLIET<span className="dashboard-brand-light">GATHERIFY</span>
            <small>TOGETHER WE CAN, MAKE A DIFFERENCE</small>
          </span>
        </a>

        <button
          className="dashboard-back-button"
          onClick={onBack}
        >
          ← Back to Home
        </button>

      </header>

      <main className="dashboard-container">

        {/* Welcome Section */}
        <section className="dashboard-welcome">

          <div>
            <span className="dashboard-eyebrow">
              STUDENT SPACE
            </span>

            <h1>
              Welcome Back, Student!
              <span> 👋</span>
            </h1>

            <p>
              Your campus life, all in one place.
              Keep track of your favourite events and registrations.
            </p>
          </div>

          <div className="dashboard-welcome-decoration">
            ✦
          </div>

        </section>

        {/* Dashboard Stats */}
        <section className="dashboard-section">

          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-eyebrow">
                YOUR ACTIVITY
              </span>

              <h2>Dashboard Overview.</h2>
            </div>
          </div>

          <div className="dashboard-stats">

            <div className="dashboard-stat-card registered-card">

              <div className="stat-card-top">
                <span>REGISTERED EVENTS</span>
                <span className="stat-icon">↗</span>
              </div>

              <h3>{registeredCount}</h3>

              <p>Events you've registered interest in.</p>

            </div>

            <div className="dashboard-stat-card favourite-card">

              <div className="stat-card-top">
                <span>FAVOURITE EVENTS</span>
                <span className="stat-icon">♡</span>
              </div>

              <h3>{savedCount}</h3>

              <p>Events you've saved for later.</p>

            </div>

          </div>

        </section>

        {/* Profile Section */}
        <section className="dashboard-profile">

          <div className="profile-heading">
            <div>
              <span className="dashboard-eyebrow">
                ACCOUNT INFORMATION
              </span>

              <h2>My Profile.</h2>
            </div>

            <div className="profile-avatar">
              S
            </div>
          </div>

          <div className="profile-details">

            <div className="profile-detail-item">
              <span>FULL NAME</span>
              <strong>Student</strong>
            </div>

            <div className="profile-detail-item">
              <span>ROLE</span>
              <strong>Student</strong>
            </div>

            <div className="profile-detail-item">
              <span>PLATFORM</span>
              <strong>SLIETGATHERIFY</strong>
            </div>

          </div>

        </section>

        <footer className="dashboard-footer">
          <p>Made by students, for students.</p>
          <span>SLIETGATHERIFY © 2026</span>
        </footer>

      </main>

    </div>
  )
}

export default StudentDashboard