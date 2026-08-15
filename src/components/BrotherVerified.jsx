function BrotherVerified({ onContinue }) {
  return (
    <section className="verified-section">
      <div className="verified-card">

        <div className="confetti-text">
          🎉 🎊 🎉
        </div>

        <p className="small-label">TEST COMPLETED</p>

        <h1>
          BROTHER
          <span>VERIFIED ✅</span>
        </h1>

        <p className="verified-subtitle">
          Okay Bhai, you passed. 😂
        </p>

        <div className="brother-images">
          <div className="person-photo">
            <img src="/photos/me.jpeg" alt="Sister" />
            <span>YOU 👩🏻</span>
          </div>

          <div className="heart-between">❤️</div>

          <div className="person-photo">
            <img src="/photos/het.jpeg" alt="Brother" />
            <span>HIM 👨🏻</span>
          </div>
        </div>

        <p className="verified-message">
          Somehow this happened…
          <br />
          and now you're stuck with me. 😂
        </p>

        <div className="responsibilities">
          <h3>Your official responsibilities:</h3>

          <div className="responsibility-grid">
            <div>🍕 Food photos</div>
            <div>📞 Random calls</div>
            <div>😂 Annoying me</div>
            <div>🥊 Stupid fights</div>
            <div>👀 Getting jealous</div>
            <div>❤️ Taking care</div>
          </div>
        </div>

        <button className="primary-button" onClick={onContinue}>
          OKAY, SHOW ME THE MEMORIES 📸
        </button>
      </div>
    </section>
  );
}

export default BrotherVerified;