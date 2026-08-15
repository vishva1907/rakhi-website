function Memories({ onContinue }) {
  const memories = [
    {
      image: "/photos/p1.jpeg",
      title: "Somewhere It Started",
      text: "Started as friends… and somehow ended up here. 😂",
    },
    {
      image: "/photos/p2.jpeg",
      title: "Pookie 🤭❤️"
,
    },
    {
      image: "/photos/p4.jpeg",
      title: "Smartt haann 😎"
    },
    {
      image: "/photos/p5.jpeg",
      title: "Caught in a good moment. ✨"
    },
    {
      image: "/photos/khijav.jpeg",
      title: "Anger issues? We’re working on that. 😂"
    },
  ];

  return (
    <section className="memories-section">
      <div className="section-container">

        <p className="small-label">OUR LITTLE STORY</p>

        <h1>
          Okay, enough testing. 😂
          <span>Let's look at some memories…</span>
        </h1>

        <div className="memories-grid">
          {memories.map((memory, index) => (
            <div
              className={`memory-card memory-${index + 1}`}
              key={memory.image}
            >
              <div className="memory-image">
                <img src={memory.image} alt={memory.title} />
              </div>

              <div className="memory-content">
                <h3>{memory.title}</h3>
                <p>{memory.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="continue-area">
          <button className="primary-button" onClick={onContinue}>
            THERE'S MORE 👀
          </button>
        </div>

      </div>
    </section>
  );
}

export default Memories;