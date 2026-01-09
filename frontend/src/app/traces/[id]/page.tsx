"use client";

import { useEffect, useState } from 'react';
import { getTrace } from '@/lib/api'; // I need to add getTrace to api.ts if not there (I added it)
import { useParams } from 'next/navigation';
import { TraceData } from '@/types';
import Link from 'next/link';

export default function TraceDetailPage() {
  const { id } = useParams();
  const [trace, setTrace] = useState<TraceData | null>(null);

  useEffect(() => {
    if (id) {
        getTrace(id as string).then(setTrace).catch(console.error);
    }
  }, [id]);

  if (!trace) return <div className="p-8 text-center text-gray-500">Loading trace...</div>;

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <Link href="/traces" className="text-gray-500 hover:text-gray-900 mb-4 inline-block">&larr; Back to Traces</Link>
      <h1 className="text-3xl font-bold mb-2 text-gray-800">Trace: <span className="font-mono text-xl text-blue-600">{trace.id}</span></h1>
      <p className="text-sm text-gray-400 mb-8">{new Date(trace.timestamp).toString()}</p>
      
      {/* Visual Pipeline */}
      <div className="space-y-8 relative">
        <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gray-200"></div>

        {/* 1. User Input */}
        <div className="relative pl-16">
          <div className="absolute left-0 top-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border-4 border-white shadow-sm z-10">
            1
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-2">User Question</h3>
            <p className="text-lg text-gray-700">{trace.question}</p>
          </div>
        </div>

        {/* 2. Retrieval */}
        <div className="relative pl-16">
            <div className="absolute left-0 top-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold border-4 border-white shadow-sm z-10">
            2
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4">Retrieval (Top K)</h3>
            <div className="grid grid-cols-1 gap-4">
                {trace.retrievedChunks.map((chunk: any, i: number) => (
                    <div key={i} className="bg-gray-50 p-3 rounded border text-sm">
                        <div className="flex justify-between mb-1 text-xs text-gray-500">
                            <span className="font-mono">{chunk.id}</span>
                            <span className="bg-green-100 text-green-800 px-1 rounded">{(chunk.score || 0).toFixed(4)}</span>
                        </div>
                        <p className="line-clamp-2 text-gray-600">{chunk.text}</p>
                    </div>
                ))}
            </div>
          </div>
        </div>

        {/* 3. Prompt Assembly */}
        <div className="relative pl-16">
            <div className="absolute left-0 top-0 w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 font-bold border-4 border-white shadow-sm z-10">
            3
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-2">Prompt Assembly</h3>
            <details className="text-sm bg-gray-900 text-gray-100 p-4 rounded overflow-auto max-h-48 group">
                <summary className="cursor-pointer font-medium text-gray-400 mb-2 group-open:text-white">View Full Prompt</summary>
                <pre className="whitespace-pre-wrap font-mono text-xs">{trace.prompt}</pre>
            </details>
          </div>
        </div>

        {/* 4. LLM Call */}
        <div className="relative pl-16">
            <div className="absolute left-0 top-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold border-4 border-white shadow-sm z-10">
            4
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-2">LLM Generation</h3>
            <div className="flex gap-4 mb-4 text-sm">
                <div className="px-3 py-1 bg-gray-100 rounded text-gray-600">Model: <span className="font-semibold text-gray-900">{trace.model}</span></div>
                <div className="px-3 py-1 bg-gray-100 rounded text-gray-600">Latency: <span className="font-semibold text-gray-900">{trace.latencyMs}ms</span></div>
                <div className="px-3 py-1 bg-gray-100 rounded text-gray-600">Tokens: <span className="font-semibold text-gray-900">
                  {typeof trace.tokens === 'number' ? trace.tokens : trace.tokens.completion + trace.tokens.prompt}
                </span></div>
            </div>
            <div className="bg-gray-50 p-4 rounded border-l-4 border-blue-500">
                <p className="text-gray-800 whitespace-pre-wrap">{trace.output}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
