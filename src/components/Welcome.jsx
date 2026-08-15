function Welcome({ onStart }) {
  return (
    <section className="welcome-section">
      <div className="floating-heart heart-one">❤️</div>
      <div className="floating-heart heart-two">💛</div>
      <div className="floating-heart heart-three">🧡</div>

      <div className="welcome-card">
        <div className="warning-icon">⚠️</div>

        <p className="small-label">RAKHI SPECIAL</p>

        <h1>
          BROTHER
          <span>VERIFICATION</span>
        </h1>

        <p className="welcome-subtitle">
          You have been selected for a very serious test.
        </p>

        <p className="welcome-note">
          Please answer all questions honestly. 👀
        </p>

        <div className="brother-photo-small">
          <img src="/photos/me.jpeg" alt="Brother" />
        </div>

        <p className="warning-text">
          No cheating. I know you. 😂
        </p>

        <button className="primary-button" onClick={onStart}>
          YES, LET'S GO 😎
        </button>
      </div>
    </section>
  );
}

export default Welcome;