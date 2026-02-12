import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-pink-grid flex flex-col items-center justify-center px-4">
      <div className="bg-[#faf6f0] rounded shadow-xl p-8 max-w-sm text-center">
        <h1 className="valentine-title text-3xl mb-4">Oops!</h1>
        <p className="valentine-script text-base mb-6">
          This letter doesn&apos;t exist... yet!
        </p>
        <Link
          href="/v/demo"
          className="inline-block px-5 py-2 bg-pink-400 text-white rounded hover:bg-pink-500 transition-colors font-serif italic"
        >
          See the demo
        </Link>
      </div>
    </div>
  );
}
