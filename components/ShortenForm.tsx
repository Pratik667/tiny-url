// components/ShortenForm.tsx
'use client';

import { useState } from 'react';
import { isValidUrl } from '@/lib/url-shortener';

export default function ShortenForm() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [shortenMs, setShortenMs] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setShortUrl('');
    setShortenMs(null);

    if (!isValidUrl(url)) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);

    try {
      const t0 = performance.now();
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();
      const elapsedMs = performance.now() - t0;

      if (!res.ok) {
        throw new Error(data.error || 'Failed to shorten URL');
      }

      setShortUrl(data.shortUrl);
      setShortenMs(elapsedMs);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste your long URL here... (e.g. https://example.com/very-long-path)"
            className="w-full px-5 py-4 text-lg border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text.secondary url-text-input"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 rounded-xl text-lg transition-all"
        >
          {loading ? 'Shortening...' : 'Shorten URL'}
        </button>
      </form>

      {error && (
        <p className="text-red-500 mt-4 text-center font-medium">{error}</p>
      )}

      {shortUrl && (
        <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl">
          <p className="text-sm text-green-700 mb-2 font-medium">
            ✅ Your short URL is ready:
            {shortenMs != null && (
              <span className="text-green-600/90 font-mono ml-1">
                ({shortenMs.toFixed(1)}ms)
              </span>
            )}
          </p>
          <a
            href={shortUrl}
            target="_blank"
            className="block text-blue-600 font-mono break-all text-lg hover:underline"
          >
            {shortUrl}
          </a>
          <button
            onClick={() => {
              navigator.clipboard.writeText(shortUrl);
              alert('✅ Copied to clipboard!');
            }}
            className="mt-4 text-sm bg-white px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition copy-button"
          >
            Copy Link
          </button>
        </div>
      )}
    </div>
  );
}