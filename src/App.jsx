import React, { useEffect, useState } from "react";

const App = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  // Stopwatch logic
  useEffect(() => {
    let timer;
    if (running) {
      const tick = () => {
        setTime((prevTime) => prevTime + 10);
        timer = setTimeout(tick, 10);
      };
      tick();
    }
    return () => clearTimeout(timer);
  }, [running]);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white min-h-screen">
      {/* Header */}
      <header className="text-center py-16">
        <h1 className="text-5xl font-bold mb-4 tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500">
          Professional Stopwatch
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto text-lg">
          A modern, precise, and fully functional stopwatch. Perfect for
          workouts, coding sessions, or productivity tracking.
        </p>
      </header>

      {/* Stopwatch Section */}
      <section
        id="stopwatch"
        className="flex items-center justify-center py-16 px-6"
      >
        <div className="text-center p-8 rounded-2xl shadow-xl bg-gray-900/70 backdrop-blur-lg border border-gray-700 w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 tracking-wide">Stopwatch</h2>

          {/* Time Display */}
          <div className="text-5xl font-mono mb-8 flex justify-center gap-2">
            <span>{("0" + Math.floor((time / 60000) % 60)).slice(-2)}</span>:
            <span>{("0" + Math.floor((time / 1000) % 60)).slice(-2)}</span>:
            <span>{("0" + Math.floor((time / 10) % 100)).slice(-2)}</span>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 flex-wrap">
            {running ? (
              <button
                onClick={() => setRunning(false)}
                className="px-6 py-2 rounded-lg bg-red-500 hover:bg-red-600 transition font-semibold shadow-md"
              >
                Stop
              </button>
            ) : (
              <button
                onClick={() => setRunning(true)}
                className="px-6 py-2 rounded-lg bg-green-500 hover:bg-green-600 transition font-semibold shadow-md"
              >
                Start
              </button>
            )}
            <button
              onClick={() => setTime(0)}
              className="px-6 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 transition font-semibold shadow-md"
            >
              Reset
            </button>
          </div>
        </div>
      </section>

      {/* Purpose Section */}
      <section
        id="purpose"
        className="py-16 px-6 bg-gray-800 text-center"
      >
        <h2 className="text-4xl font-bold mb-6 text-teal-400">Purpose</h2>
        <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          This stopwatch is designed to help you track time accurately and
          efficiently. Whether you're timing workouts, coding sessions, or
          daily tasks, it gives you precision down to milliseconds while
          remaining simple and elegant.
        </p>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-16 px-6 text-center"
      >
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Features</h2>
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { title: "Start / Stop", desc: "Quickly start or stop your timer." },
            { title: "Reset", desc: "Reset the stopwatch instantly." },
            { title: "Millisecond Precision", desc: "Track time with high accuracy." },
            { title: "Responsive Design", desc: "Looks great on mobile & desktop." },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900/70 p-6 rounded-xl shadow-md border border-gray-700 hover:shadow-cyan-500/30 transition-all duration-500"
            >
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-16 px-6 bg-gray-800 text-center"
      >
        <h2 className="text-4xl font-bold mb-6 text-blue-400">About</h2>
        <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          This project was built using React and Tailwind CSS, demonstrating
          modern web development practices. It focuses on clean UI, smooth
          interactions, and functional components, making it easy to extend or
          integrate into any web project.
        </p>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-gray-400 border-t border-gray-700">
        © {new Date().getFullYear()} Uzair Ghalib. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
