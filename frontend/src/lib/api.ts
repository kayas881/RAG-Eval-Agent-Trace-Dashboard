const API_BASE = 'http://localhost:3001/api';

export async function uploadDocument(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        body: formData,
    });
    return res.json();
}

export async function askQuestion(question: string) {
    const res = await fetch(`${API_BASE}/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
    });
    return res.json();
}

export async function getTraces() {
    const res = await fetch(`${API_BASE}/traces`);
    return res.json();
}

export async function getTrace(id: string) {
    const res = await fetch(`${API_BASE}/traces/${id}`);
    return res.json();
}
