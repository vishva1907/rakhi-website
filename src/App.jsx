import { useState } from "react";
import "./App.css";
import Welcome from "./components/Welcome";
import Quiz from "./components/Quiz";
import BrotherVerified from "./components/BrotherVerified";
import Memories from "./components/Memories";
import Timeline from "./components/Timeline";
import FinalMessage from "./components/FinalMessage";

function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <main className="app">

      {screen === "welcome" && (
        <Welcome onStart={() => setScreen("quiz")} />
      )}

      {screen === "quiz" && (
        <Quiz onComplete={() => setScreen("verified")} />
      )}

      {screen === "verified" && (
        <BrotherVerified
          onContinue={() => setScreen("memories")}
        />
      )}

      {screen === "memories" && (
        <Memories
          onContinue={() => setScreen("timeline")}
        />
      )}

      {screen === "timeline" && (
        <Timeline
          onContinue={() => setScreen("final")}
        />
      )}

      {screen === "final" && <FinalMessage />}

    </main>
  );
}

export default App;