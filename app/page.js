export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
      <h1 className="text-5xl font-bold mb-4">
        My Next.js App
      </h1>

      <button className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-700">
        Login / Signup
      </button>
    </div>
  );
}