import { useEffect, useRef, useState } from "react";
import "./App.css";

const API_URL = "https://v2.jokeapi.dev/joke/Any?type=single";
const ERROR_MESSAGE = "Could not fetch a joke. Try again.";

function App() {
  const [joke, setJoke] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const fetchButtonRef = useRef(null);

  // Disabling the button, or removing "Try again", drops the keyboard focus.
  // Put it back once a request ends, so keyboard users keep their place.
  useEffect(() => {
    const hasResult = joke || error;
    if (hasResult && document.activeElement === document.body) {
      fetchButtonRef.current.focus();
    }
  }, [joke, error]);

  const fetchJoke = async () => {
    setJoke(null);
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(API_URL);
      // fetch only rejects on network failures, so check the HTTP status too
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = await response.json();
      // One-part jokes come in "joke", two-part jokes in "setup" and a punchline
      const text = data.joke || data.setup;
      if (!text) {
        throw new Error("The response has no joke");
      }
      setJoke({ text, punchline: data.punchline || data.delivery });
    } catch (err) {
      console.error("Error fetching joke: ", err);
      setError(ERROR_MESSAGE);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="card">
      <h1>Random Joke</h1>
      <p className="hint">Click the button to fetch a fresh one.</p>
      <button
        ref={fetchButtonRef}
        type="button"
        className="fetch-button"
        onClick={fetchJoke}
        disabled={isLoading}
      >
        {isLoading ? "Fetching..." : "Fetch joke"}
      </button>

      <div className="result" aria-live="polite">
        {!joke && !error && !isLoading && <p className="hint">No joke yet.</p>}
        {joke && (
          <>
            <p className="joke">{joke.text}</p>
            {joke.punchline && (
              <p className="joke punchline">{joke.punchline}</p>
            )}
          </>
        )}
        {error && (
          <>
            <p className="error">{error}</p>
            <button type="button" className="retry-button" onClick={fetchJoke}>
              Try again
            </button>
          </>
        )}
      </div>
    </main>
  );
}

export default App;
