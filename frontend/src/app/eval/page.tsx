"use client";

import { useEffect, useState } from 'react';
import { getTraces } from '@/lib/api';
import { TraceData } from '@/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function EvalPage() {
  const [traces, setTraces] = useState<TraceData[]>([]);
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    const calculateMetrics = (data: TraceData[]) => {
        if (!data.length) return;
        const totalLatency = data.reduce((acc, t) => acc + t.latencyMs, 0);
        const totalTokens = data.reduce((acc, t) => {
            const tCount = typeof t.tokens === 'number' ? t.tokens : (t.tokens.prompt + t.tokens.completion);
            return acc + tCount;
        }, 0);
    
        setMetrics({
            avgLatency: (totalLatency / data.length).toFixed(0),
            avgTokens: (totalTokens / data.length).toFixed(0),
            totalQueries: data.length
        });
      };

    getTraces().then(data => {
        setTraces(data);
        calculateMetrics(data);
    }).catch(console.error);
  }, []);

  const chartData = traces.map(t => ({
    id: t.id.substring(0, 4),
    latency: t.latencyMs,
    tokens: typeof t.tokens === 'number' ? t.tokens : (t.tokens.prompt + t.tokens.completion)
  })).reverse(); // Oldest first

  if (!metrics) return <div className="p-8 text-center text-gray-500">Loading metrics...</div>;

  return (
    <div className="max-w-6xl mx-auto mt-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">RAG Evaluation & Analytics</h1>
      
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-blue-100">
            <h3 className="text-gray-500 text-sm font-medium">Total Queries</h3>
            <p className="text-3xl font-bold text-gray-800">{metrics.totalQueries}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100">
            <h3 className="text-gray-500 text-sm font-medium">Avg Latency</h3>
            <p className="text-3xl font-bold text-gray-800">{metrics.avgLatency}ms</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-purple-100">
            <h3 className="text-gray-500 text-sm font-medium">Avg Tokens</h3>
            <p className="text-3xl font-bold text-gray-800">{metrics.avgTokens}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Latency per Query</h2>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="id" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="latency" fill="#8884d8" name="Latency (ms)" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Tokens per Query</h2>
             <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="id" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="tokens" fill="#82ca9d" name="Total Tokens" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </div>
  );
}
