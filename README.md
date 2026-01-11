# RAG Eval + Agent Trace Dashboard

A RAG (Retrieval Augmented Generation) pipeline with trace collection and evaluation metrics. Built to demonstrate AI Gateway abstraction, observability, and platform engineering principles.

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
- **Evaluation Metrics** - Latency and token analytics with Recharts

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone
git clone https://github.com/kayas881/rag-eval-dashboard.git
cd rag-eval-dashboard

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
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

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/upload` | Upload and process document |
| POST | `/query` | Ask a question |
| GET | `/traces` | List all traces |
| GET | `/traces/:id` | Get trace details |

---

## Design Notes

**AI Gateway**: The `aiGateway.ts` provides a unified interface for LLM providers. Currently uses TrueFoundry with Groq, but can be swapped for OpenAI or local models.

**Traces**: Every query logs the original question, retrieved chunks, system prompt, and response metrics (latency, tokens).

**Embeddings**: Uses mock embeddings for demo. In production, swap for OpenAI or Cohere embeddings.

---

## Tech Stack

- **Backend**: Node.js, Express, TypeScript, SQLite
- **Frontend**: Next.js 15, Tailwind CSS, Recharts
- **AI**: TrueFoundry AI Gateway, Groq (Llama 3.1 8B)

---

## Author

Ayan Salmani  
[GitHub](https://github.com/kayas881) · ayan.salmani.dev@gmail.com
