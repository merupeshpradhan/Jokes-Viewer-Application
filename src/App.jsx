import { useEffect, useState } from "react";

function App() {
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchJoke() {
    setLoading(true);
    setError(null);

    const url = "https://api.freeapi.app/api/v1/public/randomjokes";
    const options = {
      method: "GET",
      headers: { accept: "application/json" },
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      setJokes(data?.data?.data || []);
    } catch (fetchError) {
      console.error(fetchError);
      setError("Unable to load jokes right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 font-sans scroll-smooth bg-[radial-gradient(circle_at_top,_rgba(168,255,255,0.08),_transparent_35%)_0_0,_radial-gradient(circle_at_bottom_right,_rgba(251,191,36,0.12),_transparent_22%)_0_0,_#020617]">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 overflow-hidden rounded-[2rem] border border-slate-700 bg-slate-900/85 p-8 shadow-[0_35px_120px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-4xl shadow-lg shadow-amber-500/20">
              😂
            </div>
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-amber-200 sm:text-5xl">
                Jokes Viewer
              </h1>
              <p className="mt-3 text-sm text-slate-400 sm:text-base">
                Web Dev Assignment - Rupesh Pradhan
              </p>
            </div>
          </div>
        </header>

        <main className="space-y-6">
          {loading ? (
            <div className="rounded-[2rem] border border-slate-700 bg-slate-900/85 p-10 text-center text-slate-300 shadow-xl shadow-slate-950/30">
              Loading Jokes...
            </div>
          ) : error ? (
            <div className="rounded-[2rem] border border-rose-500/30 bg-rose-500/10 p-8 text-center text-rose-200 shadow-lg shadow-rose-500/10">
              {error}
            </div>
          ) : jokes.length === 0 ? (
            <div className="rounded-[2rem] border border-slate-700 bg-slate-900/85 p-10 text-center text-slate-300 shadow-xl shadow-slate-950/30">
              No jokes found. Try refreshing.
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {jokes.map((joke) => (
                <article
                  key={joke.id}
                  className="rounded-[1.75rem] border border-slate-700 bg-slate-900/90 p-6 text-slate-100 shadow-2xl shadow-slate-950/40 transition duration-300 hover:-translate-y-1 hover:border-amber-400"
                >
                  <p className="text-base leading-8 sm:text-lg">
                    {joke.content}
                  </p>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
