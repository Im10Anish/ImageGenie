import Compressor from "./components/Compressor";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ✨ ImageGenie
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Compress & convert your images instantly • Free, fast, and
                secure
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-shadow">
                Free Forever
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Compressor />
      </main>

      <footer className="mt-16 py-8 text-center text-gray-600 text-sm">
        <p>
          Your images are processed securely in your browser • No uploads, no
          servers, no worries
        </p>
      </footer>
    </div>
  );
}

export default App;
