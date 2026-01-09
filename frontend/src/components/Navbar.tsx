import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          RAG Eval Dashboard
        </Link>
        <div className="space-x-4">
          <Link href="/" className="hover:text-blue-300">Ingestion</Link>
          <Link href="/ask" className="hover:text-blue-300">Ask</Link>
          <Link href="/traces" className="hover:text-blue-300">Traces</Link>
          <Link href="/eval" className="hover:text-blue-300">Eval</Link>
        </div>
      </div>
    </nav>
  );
}
