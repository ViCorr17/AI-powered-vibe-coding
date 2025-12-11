import "./App.css";

function App() {
  return (
    <>
      <div className="min-h-screen bg-white flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-800 via-blue-700 to-black/80" />

        <div className="relative z-10 text-center px-12 py-16 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
            Arobieke Miracle Victor
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-8">
            Creative Developer & Digital Craftsman
          </p>
          <button className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/40 backdrop-blur-sm">
            View My Projects
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
