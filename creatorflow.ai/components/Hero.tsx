export default function Hero() {
  return (
<section
  id="home"
  className="relative flex flex-col items-center justify-center text-center px-6 py-32 overflow-hidden"
>

  <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl"></div>

  <div className="absolute bottom-10 right-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl"></div>
<div className="relative z-10">
  <h1 className="text-6xl font-extrabold mb-6">
    CreatorFlow AI
  </h1>
        <p className="text-xl text-slate-300 max-w-3xl mb-10">
          Create professional videos, AI voiceovers, images,
          YouTube content and social media posts in minutes using
          the power of Artificial Intelligence.
        </p>

        <div className="flex gap-6">
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold">
            Get Started
          </button>

          <button className="border border-white px-8 py-4 rounded-xl">
            Watch Demo
          </button>
        </div>
      </section>
        );
}