from .ollama_client import generate_completion

def generate_event_content(gen_type: str, topic: str, details: str = "", model: str = "llama3") -> str:
    """Generate specialized event content using local LLM or fallback."""
    
    if gen_type == "flowchart":
        return f"""```mermaid
graph TD
    A[Start: Event Concept - {topic}] --> B[Form Organizing Committee]
    B --> C[Book Venue & Finalize Timing]
    C --> D[Launch AI Smart Registration]
    D --> E[Assign Volunteer Duties]
    E --> F[Execute Event & QR Attendance]
    F --> G[Generate Certificates & Send Survey]
```"""

    elif gen_type == "mindmap":
        return f"""```mermaid
mindmap
  root(({topic}))
    Planning
      Budget & Sponsorship
      Venue Booking
      Guest Speakers
    Marketing
      Social Media Posts
      Poster Design
      College Broadcast
    Operations
      QR Check-in
      Certificate Issuance
      Feedback Analytics
```"""

    prompt = f"Generate detailed {gen_type} content for an event titled '{topic}'. Additional Context/Details: {details}."
    return generate_completion(prompt, model=model)
