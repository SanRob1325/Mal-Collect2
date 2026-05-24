export function Diagnostic() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl">
        <h1 className="text-3xl font-black text-neutral-900 mb-6">✅ App is Rendering!</h1>
        
        <div className="space-y-4">
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4">
            <p className="font-bold text-emerald-900">React: ✅ Working</p>
          </div>
          
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
            <p className="font-bold text-blue-900">Tailwind CSS: ✅ Working</p>
          </div>
          
          <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4">
            <p className="font-bold text-purple-900">Routing: ✅ Working</p>
          </div>
        </div>

        <div className="mt-8 p-6 bg-neutral-900 text-white rounded-xl">
          <p className="text-sm font-mono">Current Path: {window.location.pathname}</p>
          <p className="text-sm font-mono mt-2">Time: {new Date().toLocaleString()}</p>
        </div>

        <div className="mt-6 flex gap-4">
          <a href="/" className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold text-center hover:bg-emerald-700">
            Go to Home
          </a>
          <a href="/login" className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold text-center hover:bg-blue-700">
            Go to Login
          </a>
        </div>
      </div>
    </div>
  );
}
