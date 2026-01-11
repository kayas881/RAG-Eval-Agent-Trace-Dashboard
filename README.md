# RAG Eval + Agent Trace Dashboard

A production-style RAG (Retrieval Augmented Generation) pipeline with full observability, trace collection, and evaluation metrics. Built to demonstrate understanding of AI Gateway abstraction, RAG pipelines, and platform engineering principles.

![Dashboard Preview](https://img.shields.io/badge/Status-Demo-blue) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![Next.js](https://img.shields.io/badge/Next.js-15-black)

---

## 🏗️ Architecture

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

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Document Ingestion** | Upload PDF/TXT files, automatic chunking with mock embeddings |
| **RAG Pipeline** | Cosine similarity retrieval with context injection |
| **AI Gateway** | Abstraction layer supporting TrueFoundry/Groq via OpenAI-compatible API |
| **Trace Collection** | Full request/response logging with SQLite persistence |
| **Visual Pipeline** | See the flow: Query → Retrieval → Prompt → LLM → Response |
| **Evaluation Metrics** | Latency and token usage analytics with Recharts |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm

### 1. Clone & Install

```bash
git clone https://github.com/kayas881/rag-eval-dashboard.git
cd rag-eval-dashboard

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

Create `backend/.env`:
```env
AI_GATEWAY_BASE_URL=https://gateway.truefoundry.ai
AI_GATEWAY_API_KEY=your_api_key_here
```

### 3. Run

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
truefoundry/
├── backend/
│   ├── src/
│   │   ├── server.ts           # Express entry point
│   │   ├── routes/index.ts     # API endpoints
│   │   ├── rag/
│   │   │   ├── store.ts        # Vector store implementation
│   │   │   ├── ingestion.ts    # Document processing
│   │   │   ├── retrieval.ts    # Context retrieval
│   │   │   └── embeddings.ts   # Mock embeddings
│   │   ├── gateway/
│   │   │   └── aiGateway.ts    # LLM abstraction layer
│   │   └── db/
│   │       ├── sqlite.ts       # Database setup
│   │       └── trace.ts        # Trace CRUD operations
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx        # Document ingestion UI
│   │   │   ├── ask/page.tsx    # Query interface
│   │   │   ├── traces/page.tsx # Trace list
│   │   │   ├── traces/[id]/    # Trace detail + visual pipeline
│   │   │   └── eval/page.tsx   # Evaluation dashboard
│   │   ├── components/
│   │   │   └── Navbar.tsx
│   │   └── lib/api.ts          # API client
│   └── package.json
```

---

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/upload` | Upload and process document |
| `POST` | `/query` | Ask a question (RAG pipeline) |
| `GET` | `/traces` | List all traces |
| `GET` | `/traces/:id` | Get trace details |

### Example Query

```bash
curl -X POST http://localhost:3001/query \
  -H "Content-Type: application/json" \
  -d '{"question": "What skills does Ayan have?"}'
```

---

## 🎯 Key Design Decisions

### AI Gateway Abstraction
The `aiGateway.ts` provides a unified interface for calling any LLM provider:
- Supports TrueFoundry AI Gateway (OpenAI-compatible)
- Easy to swap between Groq, OpenAI, or local models
- Captures latency and token metrics automatically

### Trace Collection
Every query is logged with:
- Original question
- Retrieved context chunks
- System prompt sent to LLM
- Model response + latency + token count

### Mock Embeddings
For demo purposes, uses deterministic vector generation based on text characteristics. In production, replace with:
- OpenAI `text-embedding-3-small`
- Cohere embeddings
- Local sentence-transformers

---

## 📊 Evaluation Panel

The `/eval` page displays:
- **Average Latency** across all queries
- **Token Usage** per query (prompt + completion)
- **Query Volume** over time

Built with Recharts for interactive visualizations.

---

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express
- TypeScript
- SQLite (better-sqlite3)
- node-fetch

**Frontend:**
- Next.js 15 (App Router)
- Tailwind CSS
- Recharts

**AI:**
- TrueFoundry AI Gateway
- Groq (Llama 3.1 8B)

---

## 🚧 Future Improvements

- [ ] Real embeddings (OpenAI/Cohere)
- [ ] Hybrid search (keyword + semantic)
- [ ] RAGAS evaluation metrics
- [ ] Multi-document support
- [ ] Streaming responses
- [ ] Docker deployment

---

## 👤 Author

**Ayan Salmani**
- GitHub: [@kayas881](https://github.com/kayas881)
- Email: ayan.salmani.dev@gmail.com

---

## 📄 License

MIT License - feel free to use this for learning or as a starting point for your own projects.
