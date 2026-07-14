export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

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

      <section className="grid md:grid-cols-4 gap-8 px-12 pb-24">

        <div className="bg-slate-900 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">
            AI Script Writer
          </h2>

          <p>
            Generate engaging scripts for YouTube, TikTok and
            social media.
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">
            AI Video Generator
          </h2>

          <p>
            Produce professional videos automatically from text.
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">
            AI Image Creator
          </h2>

          <p>
            Create stunning AI artwork and thumbnails instantly.
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">
            AI Voice Studio
          </h2>

          <p>
            Generate natural sounding voiceovers in multiple
            languages.
          </p>
        </div>

      </section>

    </main>
  );
}