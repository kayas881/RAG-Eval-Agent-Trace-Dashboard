# RAG Eval + Agent Trace Dashboard

I built this to see what a retrieval-augmented answer looks like when you can inspect the steps that produced it. The dashboard preserves the question, retrieved chunks and prompt alongside latency and token counts. It uses mock embeddings, and the model gateway can return a mock response after an error. The Eval page is a runtime-metrics view.

---

## Architecture

```mermaid
flowchart LR
    subgraph Frontend["Frontend (Next.js)"]
        UI[Dashboard UI]
        Ingest[Document Upload]
        Query[Query Interface]
        Traces[Trace Viewer]
        Eval[Eval Panel]
    end

    subgraph Backend["Backend (Express + TypeScript)"]
        API[REST API]
        VectorStore[In-Memory Vector Store]
        Retrieval[RAG Retrieval]
        Gateway[AI Gateway Abstraction]
        TraceDB[(SQLite Traces)]
    end

    subgraph External["External"]
        LLM[TrueFoundry AI Gateway]
    end

    UI --> API
    Ingest -->|POST /upload| API
    Query -->|POST /query| API
    Traces -->|GET /traces| API
    
    API --> VectorStore
    API --> Retrieval
    Retrieval --> Gateway
    Gateway -->|OpenAI-compatible| LLM
    API --> TraceDB
```

---

## Features

- **Document Ingestion** - Upload PDF/TXT files with automatic chunking
- **RAG Pipeline** - Cosine similarity retrieval with context injection
- **AI Gateway** - Abstraction layer for TrueFoundry/Groq via OpenAI-compatible API
- **Trace Collection** - Request/response logging with SQLite
- **Visual Pipeline** - Query → Retrieval → Prompt → LLM → Response
- **Runtime metrics** - Latency and token counts with Recharts

---

## Getting Started

### Prerequisites
- Node.js 20.9 or newer for the Next.js 16 frontend. Use a supported Node.js release.
- npm

### Installation

```bash
# Clone
git clone https://github.com/kayas881/RAG-Eval-Agent-Trace-Dashboard.git
cd RAG-Eval-Agent-Trace-Dashboard

# Backend
cd backend && npm ci

# Frontend
cd ../frontend && npm ci
```

### Configuration

Create `backend/.env`:
```env
AI_GATEWAY_BASE_URL=https://gateway.truefoundry.ai
AI_GATEWAY_API_KEY=your_api_key_here
```

### Running

```bash
# Terminal 1 - Backend (port 3001)
cd backend && npm run dev

# Terminal 2 - Frontend (port 3000)
cd frontend && npm run dev
```

---

## Project Structure

```
truefoundry/
├── backend/
│   └── src/
│       ├── server.ts           # Express entry point
│       ├── routes/index.ts     # API endpoints
│       ├── rag/                # Vector store, ingestion, retrieval
│       ├── gateway/            # LLM abstraction layer
│       └── db/                 # SQLite + trace operations
│
└── frontend/
    └── src/
        ├── app/
        │   ├── page.tsx        # Document upload
        │   ├── ask/            # Query interface
        │   ├── traces/         # Trace list + detail view
        │   └── eval/           # Evaluation dashboard
        └── lib/api.ts          # API client
```

---

## API

The route paths below are relative to `/api`. The [client](frontend/src/lib/api.ts) uses `http://localhost:3001/api`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/upload` | Upload and process document |
| POST | `/query` | Ask a question |
| GET | `/traces` | List all traces |
| GET | `/traces/:id` | Get trace details |

---

## Design Notes

**AI gateway.** The [adapter](backend/src/gateway/aiGateway.ts) calls an OpenAI-compatible endpoint and catches errors with a mock response. Check the returned model field and the response when comparing traces.

**Trace retention.** SQLite's `traces.db` stores questions, retrieved chunks, prompts and responses in the backend working directory. Use sample documents for this local demo. Retrieval vectors live in memory, so re-upload the document after restarting the backend.

**Retrieval.** [Ingestion](backend/src/rag/ingestion.ts) and [query retrieval](backend/src/rag/retrieval.ts) use the same mock embedding function. The charts show timings and token counts from the recorded path. To compare answer quality, you would need real embeddings and a labeled evaluation set.

---

## Tech Stack

- **Backend**: Node.js, Express, TypeScript, SQLite
- **Frontend**: Next.js 16, Tailwind CSS, Recharts
- **AI**: TrueFoundry AI Gateway, Groq (Llama 3.1 8B)

---

## Author

Ayan Salmani  
[GitHub](https://github.com/kayas881) · ayan.salmani.dev@gmail.com
