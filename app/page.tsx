// app/page.tsx
import ShortenForm from '@/components/ShortenForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white-900 mb-4 tracking-tight">
            Tiny URL  
          </h1>
          <p className="text-xl text-white-600">
            Free, fast, and production-ready URL shortener built with Next.js + TypeScript
          </p>
        </div>

        <ShortenForm />
      </div>
    </main>
  );
}