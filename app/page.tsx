export default function Home() {
  return (
    <main className="min-h-screen p-8 md:p-12">
      {/* Header - langsung di atas background gelap */}
      <div className="mb-12 text-center">
        <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl font-bold mb-4 text-cream-50">
          Lexicuy
        </h1>
        <p className="text-wine-200 text-xl">NLP Text Analysis Toolkit</p>
      </div>

      {/* Main Content Area - White Box */}
      <div className="max-w-4xl mx-auto">
        <div className="glass-card rounded-3xl p-8 mb-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-wine-900 mb-4">
            Glass Card on Dark Background
          </h2>
          <p className="text-wine-700 mb-4">
            Ini contoh content di dalam white/cream box. Text jadi gelap karena
            background-nya terang. Looking elegant! 🍷
          </p>

          {/* Sample Input Area */}
          <textarea
            placeholder="Enter your text here to analyze..."
            className="w-full h-32 p-4 bg-wine-50/50 border border-wine-200 rounded-xl text-wine-900 placeholder:text-wine-400 focus:border-wine-500 focus:ring-2 focus:ring-wine-200 transition-all resize-none"
          />
        </div>

        {/* Stat Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="stat-card glass-card rounded-2xl p-4">
            <p className="text-3xl font-bold text-wine-900 font-[family-name:var(--font-display)]">
              1,234
            </p>
            <p className="text-sm text-wine-600">Words</p>
          </div>
          <div className="stat-card glass-card rounded-2xl p-4">
            <p className="text-3xl font-bold text-wine-900 font-[family-name:var(--font-display)]">
              52
            </p>
            <p className="text-sm text-wine-600">Sentences</p>
          </div>
          <div className="stat-card glass-card rounded-2xl p-4">
            <p className="text-3xl font-bold text-wine-900 font-[family-name:var(--font-display)]">
              5.2
            </p>
            <p className="text-sm text-wine-600">Min Read</p>
          </div>
          <div className="stat-card glass-card rounded-2xl p-4">
            <p className="text-3xl font-bold text-green-600 font-[family-name:var(--font-display)]">
              78%
            </p>
            <p className="text-sm text-wine-600">Positive</p>
          </div>
        </div>

        {/* Another Glass Card */}
        <div className="glass-card rounded-3xl p-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-wine-900 mb-4">
            Color Reference
          </h2>

          {/* Wine palette */}
          <p className="text-sm text-wine-600 mb-2">
            Wine Palette (for reference):
          </p>
          <div className="flex gap-1 mb-6">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
              (shade) => (
                <div
                  key={shade}
                  className={`w-8 h-8 rounded bg-wine-${shade}`}
                  title={`wine-${shade}`}
                />
              )
            )}
          </div>

          {/* Text di luar box */}
          <p className="text-wine-700">
            <strong>Inside card:</strong> Dark wine text on light background
          </p>
        </div>
      </div>

      {/* Footer text - langsung di background gelap */}
      <footer className="mt-12 text-center">
        <p className="text-wine-300 text-sm">
          Text langsung di atas dark background — warna cream/light wine
        </p>
        <p className="text-cream-100 text-sm mt-1">
          Made with ♥ for the NLP community
        </p>
      </footer>
    </main>
  );
}
