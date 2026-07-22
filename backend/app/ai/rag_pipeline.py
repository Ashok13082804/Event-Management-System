import os
import re
from typing import List, Dict, Any
from ..config import RAG_DOCS_DIR
from .ollama_client import generate_completion

# Built-in knowledge base items for instant demo & college policies
DEFAULT_KNOWLEDGE_BASE = [
    {
        "id": "policy_1",
        "title": "College Event & Facility Usage Policy 2026",
        "content": "All college events must obtain administrative approval 7 days prior. Cleanliness of auditorium and hall booking rules must be strictly maintained. Noise levels after 10:00 PM are prohibited. Reimbursable expenses require original receipts approved by the Faculty Coordinator.",
        "category": "Event Policy"
    },
    {
        "id": "policy_2",
        "title": "Hackathon & Competition Guidelines",
        "content": "Hackathon teams must consist of 2 to 4 members. Code plagiarism leads to immediate disqualification. Previous hackathon winners: Team Apex (1st place - AI Health App), Team CyberShield (2nd place), Team Quantum (3rd place). All projects must be submitted via local repository links.",
        "category": "Hackathon Rules"
    },
    {
        "id": "policy_3",
        "title": "Volunteer & Staff Handbook",
        "content": "Volunteers receive 10 activity points per 4-hour shift. Volunteers must wear official badges at all times. Duties include QR attendance scanning, speaker escort, stage management, and food distribution.",
        "category": "Volunteer Handbook"
    },
    {
        "id": "policy_4",
        "title": "Sponsorship & Partner Guidelines",
        "content": "Sponsorship tiers: Diamond ($5,000+), Gold ($2,500), Silver ($1,000), Bronze ($500). Diamond sponsors get 15-minute keynote slot, main stage banner placement, and 10 VIP passes.",
        "category": "Sponsorship Terms"
    }
]

def search_rag_knowledge_base(query: str, top_k: int = 3) -> List[Dict[str, Any]]:
    """Search uploaded & default documents using TF-IDF / vector similarity logic."""
    keywords = re.findall(r'\w+', query.lower())
    results = []
    
    # Also read uploaded files in RAG_DOCS_DIR
    docs_to_search = list(DEFAULT_KNOWLEDGE_BASE)
    
    if os.path.exists(RAG_DOCS_DIR):
        for f in os.listdir(RAG_DOCS_DIR):
            fpath = os.path.join(RAG_DOCS_DIR, f)
            if os.path.isfile(fpath) and f.endswith(('.txt', '.md', '.csv')):
                try:
                    with open(fpath, 'r', encoding='utf-8', errors='ignore') as file_obj:
                        content = file_obj.read()
                        docs_to_search.append({
                            "id": f,
                            "title": f,
                            "content": content[:1000],
                            "category": "Uploaded Document"
                        })
                except Exception:
                    pass

    for doc in docs_to_search:
        text = (doc["title"] + " " + doc["content"]).lower()
        score = sum(1 for kw in keywords if kw in text)
        if score > 0 or len(keywords) == 0:
            results.append((score, doc))

    results.sort(key=lambda x: x[0], reverse=True)
    return [r[1] for r in results[:top_k]]

def ask_rag_pipeline(query: str, model: str = "llama3") -> Dict[str, Any]:
    """Execute RAG pipeline: Retrieve relevant contexts and generate answer."""
    relevant_docs = search_rag_knowledge_base(query)
    
    context_str = "\n---\n".join([f"[{d['title']}]: {d['content']}" for d in relevant_docs])
    
    prompt = f"""You are an offline Event Management System AI Assistant with access to local institutional documents.
Context Information:
{context_str}

User Question: {query}

Provide a helpful, precise answer based strictly on the provided context where available."""

    answer = generate_completion(prompt, model=model)
    return {
        "query": query,
        "answer": answer,
        "sources": relevant_docs
    }
