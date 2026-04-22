import "./App.css";
import Chat from "./components/Chat";

function App() {
  return (
    <div className="app">
      <div className="app-shell">
        <div className="hero-copy">
          <p className="eyebrow">Experiment 10</p>
          <h1>WebSocket Chat</h1>
          <p className="hero-text">
            A realtime conversation space with a softer, more premium visual
            feel.
          </p>
        </div>
        <Chat />
      </div>
    </div>
  );
}

export default App;
