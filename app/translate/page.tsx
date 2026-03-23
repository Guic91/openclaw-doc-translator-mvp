import { useState } from 'react';

export default function TranslatePage() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    setLoading(true);
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: input, target: 'en' }), // Fr to En
    });
    const data = await res.json();
    setOutput(data.translated);
    setLoading(false);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Translator SaaS MVP</h1>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full p-4 border rounded mb-4 h-32"
        placeholder="Texte français..."
      />
      <button
        onClick={handleTranslate}
        disabled={loading}
        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? 'Traduction...' : 'Traduire en Anglais'}
      </button>
      <textarea
        value={output}
        readOnly
        className="w-full p-4 border rounded mt-4 h-32 bg-gray-50"
        placeholder="Traduction..."
      />
      <p className="mt-4 text-sm text-gray-500">Demo: LibreTranslate public. Stripe mock soon.</p>
    </div>
  );
}