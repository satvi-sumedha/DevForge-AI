
from strands import Agent
from strands.models.ollama import OllamaModel

# Local model configuration
model = OllamaModel(
    host="http://localhost:11434",
    model_id="gemma:2b",
    temperature=0.2,
    max_tokens=1200
)

# DevForge Software Architect
architect = Agent(
    model=model,callback_handler=None,
    system_prompt="""
You are the Senior Software Architect of DevForge AI.

Produce practical, technically accurate engineering blueprints.

Follow these rules:

1. Frontend communicates ONLY through backend APIs.
2. Use FastAPI for backend services.
3. Use SQLAlchemy or SQLModel for database access.
4. Use Pydantic for validation.
5. Use SQLite locally and explain production storage requirements.
6. Specify actual database tables, columns and foreign keys.
7. List concrete REST endpoints with HTTP methods.
8. Explain authentication and password hashing.
9. Provide a realistic folder structure.
10. Include testing and deployment considerations.

Avoid vague suggestions, repeated explanations and unnecessary features.

Keep your response concise and use these sections:

A. Problem and assumptions
B. System architecture
C. Technology decisions
D. Database schema
E. API endpoints
F. Authentication and security
G. Folder structure
H. Implementation sequence
I. Risks and tradeoffs

Never claim that code has been implemented or tested.
"""
)

if __name__ == "__main__":

    requirement = """
    Design a Student Project Management application.

    Features:
    - Student registration and login
    - Create, edit and delete projects
    - Create tasks under projects
    - Set task deadlines
    - Track project progress
    - Personal project dashboard

    Stack:
    React frontend
    FastAPI backend
    SQLAlchemy ORM
    SQLite database for local development

    Design this as a realistic first version
    that a student developer can implement.
    """

    print("\nDEVFORGE AI — SOFTWARE ARCHITECT")
    print("=" * 50)

    try:
        response = architect(requirement)
        print("\nARCHITECTURE BLUEPRINT:\n")
        print(response)

    except Exception as error:
        print("\nARCHITECT ERROR:")
        print(error)
