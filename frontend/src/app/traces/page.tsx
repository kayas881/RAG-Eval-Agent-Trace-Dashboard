"use client";

import { useEffect, useState } from 'react';
import { getTraces } from '@/lib/api';
import Link from 'next/link';
import { TraceData } from '@/types';

export default function TracesPage() {
  const [traces, setTraces] = useState<TraceData[]>([]);

  useEffect(() => {
    getTraces().then(setTraces).catch(console.error);
  }, []);

  return (
    <div className="max-w-6xl mx-auto mt-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Trace Logs</h1>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="p-4">Trace ID</th>
              <th className="p-4">Question</th>
              <th className="p-4">Model</th>
              <th className="p-4">Latency</th>
              <th className="p-4">Tokens</th>
              <th className="p-4">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {traces.map((trace) => (
              <tr key={trace.id} className="hover:bg-gray-50 transition">
                <td className="p-4 font-mono text-sm text-blue-600">
                  <Link href={`/traces/${trace.id}`}>
                    {trace.id.substring(0, 8)}...
                  </Link>
                </td>
                <td className="p-4 text-sm text-gray-800 max-w-xs truncate" title={trace.question}>
                  {trace.question}
                </td>
                <td className="p-4 text-sm text-gray-600">
                  <span className="bg-gray-100 px-2 py-1 rounded">{trace.model}</span>
                </td>
                <td className="p-4 text-sm text-gray-600">{trace.latencyMs}ms</td>
                <td className="p-4 text-sm text-gray-600">
                  {typeof trace.tokens === 'number' ? trace.tokens : trace.tokens.completion + trace.tokens.prompt}
                </td>
                <td className="p-4 text-sm text-gray-500">
                  {new Date(trace.timestamp).toLocaleTimeString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
