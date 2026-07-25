export default function Features() {
  return (
    <section
    id="features"
      className="py-24 bg-slate-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-8 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Powerful AI Tools
        </h2>

        <p className="text-gray-400 mb-12">
          Everything you need to create amazing content with AI.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-3">AI Script Writer</h3>
            <p>Create engaging scripts in seconds.</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-3">AI Video Generator</h3>
            <p>Turn ideas into professional videos.</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-3">AI Image Creator</h3>
            <p>Generate beautiful AI artwork and thumbnails.</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-3">AI Voice Studio</h3>
            <p>Create realistic AI voiceovers.</p>
          </div>

        </div>
      </div>
    </section>
  );
}