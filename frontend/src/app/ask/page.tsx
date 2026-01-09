"use client";

import { useState } from 'react';
import { askQuestion } from '@/lib/api';
import Link from 'next/link';
import { QueryResult } from '@/types';

export default function AskPage() {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question) return;
    setLoading(true);
    try {
      const res = await askQuestion(question);
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Ask the RAG Agent</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="What does the document say about..."
          className="w-full border p-3 rounded-lg h-32 mb-4 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
        />
        <button
          onClick={handleAsk}
          disabled={loading || !question}
          className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition font-medium"
        >
          {loading ? 'Thinking...' : 'Ask Question'}
        </button>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Answer</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{result.answer}</p>
            <div className="mt-4 flex gap-4 text-sm text-gray-500">
              <span>⏱ {result.stats.latency}ms</span>
              <span>🔢 {result.stats.tokens.completion} tokens</span>
              {result.traceId && (
                <Link href={`/traces/${result.traceId}`} className="text-blue-500 hover:underline">
                    View Trace &rarr;
                </Link>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Retrieved Context</h2>
            <div className="space-y-4">
              {result.retrievedChunks.map((chunk: any, i: number) => (
                <div key={i} className="p-4 bg-gray-50 rounded border hover:bg-gray-100 transition">
                  <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span className="font-mono">{chunk.source}</span>
                    <span>Score: {chunk.score.toFixed(3)}</span>
                  </div>
                  <p className="text-sm text-gray-700">{chunk.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
