import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="flex-grow flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-lg shadow-md">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Restaurant Menu</h1>
          <p className="text-lg text-gray-600 mb-6">Discover delicious dishes from our computerized menu system.</p>
          <Link href={"/recipe-list"} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Explore Menu
          </Link>
        </div>
      </div>
      <footer className="text-center py-4 bg-white border-t border-gray-200">
        <p className="text-sm text-gray-500">MARGARET OYINDAMOLA PROJECT</p>
      </footer>
    </div>
  );
}
