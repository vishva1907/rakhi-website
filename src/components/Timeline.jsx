function Timeline({ onContinue }) {
  return (
    <section className="timeline-section">
      <div className="section-container">

        <p className="small-label">OUR VERY SERIOUS PLAN</p>

        <h1>
          Things We Need
          <span>To Continue 😂</span>
        </h1>

        <div className="timeline-list">

          <div className="timeline-item">
            <div className="timeline-icon">🍕</div>
            <div>
              <h3>Food-photo competition</h3>
              <p>
                Continue sending food photos specifically to make
                each other jealous.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-icon">📞</div>
            <div>
              <h3>Random video calls</h3>
              <p>
                Important or completely useless. Both are acceptable.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-icon">🥊</div>
            <div>
              <h3>Stupid fights</h3>
              <p>
                Argue over absolutely nothing and forget about it
                five minutes later.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-icon">😂</div>
            <div>
              <h3>Annoy each other</h3>
              <p>
                Because apparently that's part of being siblings.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-icon">❤️</div>
            <div>
              <h3>Take care of each other</h3>
              <p>
                The part we don't talk about much, but still do.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-icon">🎓</div>
            <div>
              <h3>Stay connected after college</h3>
              <p>
                College will end. The nonsense doesn't have to.
              </p>
            </div>
          </div>

        </div>

        <div className="future-box">
          <h2>2 years still left. 👀</h2>

          <p>
            Let's see how much more nonsense we can add.
          </p>
        </div>

        <button className="primary-button" onClick={onContinue}>
          ONE LAST THING ❤️
        </button>

      </div>
    </section>
  );
}

export default Timeline;