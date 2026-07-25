export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        <h1 className="text-3xl font-extrabold text-white">
          CreatorFlow AI
        </h1>

        <div className="hidden md:flex items-center gap-8">

          
            <a href="#home">
            Home
          </a>

          <a href="#features">
  Features
</a>
          <a href="#pricing">
  Pricing
</a>

          <a
            href="#"
            className="text-gray-300 hover:text-blue-400 transition"
          >
            Login
          </a>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl font-semibold">
            Get Started
          </button>

        </div>

      </div>

    </nav>
  );
}