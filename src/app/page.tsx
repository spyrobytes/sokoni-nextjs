export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center p-8">
        <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-aileron)' }}>
          SOKONI<span className="text-sokoni-green">.</span>
        </h1>
        <h2 className="text-2xl mb-6 text-gray-700">
          Black Entrepreneurship Program
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl">
          Next.js Migration in Progress...
        </p>
        <div className="space-y-2 text-sm text-gray-500">
          <p>✅ Phase 1: Git Setup & Initial Commit</p>
          <p>✅ Phase 2: Next.js Project Setup</p>
          <p>✅ Phase 3: Asset Migration</p>
          <p>🔄 Phase 4: Core Architecture</p>
        </div>
      </div>
    </div>
  );
}
