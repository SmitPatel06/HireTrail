from datetime import date, timedelta
from sqlalchemy import delete, select
from app.database import SessionLocal
from app.models import JobModel, UserModel
from app.security import hash_password

DEMO_EMAIL = "demo@hiretrail.app"
DEMO_PASSWORD = "demo1234"

def days_ago(n: int) -> date:
    return date.today() - timedelta(days=n)

DEMO_JOBS = [
    # ---- This week & last week ----
    {"company": "Wattpad", "role": "Backend Developer (FastAPI)", "status": "applied",
     "location": "Toronto, ON", "date_applied": days_ago(1)},
    {"company": "Wealthsimple", "role": "Full Stack Engineer", "status": "applied",
     "location": "Toronto, ON", "date_applied": days_ago(3),
     "notes": "Referral from a former classmate."},
    {"company": "Stripe", "role": "Software Engineer, New Grad", "status": "applied",
     "location": "Remote (Canada)", "date_applied": days_ago(5),
     "job_link": "https://stripe.com/jobs"},

    # ---- 2 weeks ago ----
    {"company": "Faire", "role": "React Developer", "status": "interview",
     "location": "Remote (Canada)", "date_applied": days_ago(9),
     "notes": "Recruiter screen done. Take-home due Monday."},
    {"company": "Shopify", "role": "Frontend Developer", "status": "interview",
     "location": "Toronto, ON", "date_applied": days_ago(11),
     "job_link": "https://www.shopify.com/careers",
     "notes": "Technical interview Thursday. Review React performance + system design.",
     "job_description": "Build merchant-facing features with React and TypeScript. "
                        "Collaborate with backend teams on GraphQL APIs. "
                        "Experience with performance optimization and testing preferred.",
     "match_score": 82,
     "match_analysis": {
         "score": 82,
         "summary": "Strong match: solid React and API experience, with deployed full-stack projects. "
                    "TypeScript and GraphQL are the main gaps.",
         "matched_skills": ["React", "JavaScript", "REST APIs", "Python", "Git", "Responsive UI"],
         "missing_skills": ["TypeScript", "GraphQL", "Frontend testing"],
         "suggestions": [
             "Lead with the HireTrail project and its live demo link",
             "Mention optimistic UI updates and drag-and-drop as performance-minded work",
             "Add a short TypeScript project or migrate part of HireTrail to TypeScript",
         ],
     }},

    # ---- 3 weeks ago ----
    {"company": "Ecobee", "role": "Software Developer", "status": "applied",
     "location": "Toronto, ON", "date_applied": days_ago(16)},
    {"company": "Clearco", "role": "Python Developer", "status": "rejected",
     "location": "Remote (Canada)", "date_applied": days_ago(18),
     "notes": "Position filled internally."},

    # ---- 4–7 weeks ago ----
    {"company": "RBC", "role": "Python Developer", "status": "rejected",
     "location": "Toronto, ON", "date_applied": days_ago(24),
     "notes": "Rejected after final round. Ask for feedback.",
     "job_description": "Develop Python services for internal banking platforms. "
                        "Experience with Java, Spring Boot, and enterprise integration is required.",
     "match_score": 54,
     "match_analysis": {
         "score": 54,
         "summary": "Partial match: strong Python and backend skills, but the role leans heavily "
                    "on Java/Spring and enterprise integration experience.",
         "matched_skills": ["Python", "SQL", "REST APIs", "Git"],
         "missing_skills": ["Java", "Spring Boot", "Enterprise integration", "Kafka"],
         "suggestions": [
             "Highlight any Java coursework or projects",
             "Emphasize production practices: migrations, auth, deployment",
             "Mention experience integrating external APIs (the AI matching feature)",
         ],
     }},
    {"company": "Cohere", "role": "Software Engineer, AI Products", "status": "offer",
     "location": "Toronto, ON", "date_applied": days_ago(31),
     "notes": "Offer received 🎉 Decision deadline next Friday.",
     "job_description": "Build AI-powered product features with Python and React. "
                        "Work with LLM APIs, prompt engineering, and evaluation pipelines.",
     "match_score": 88,
     "match_analysis": {
         "score": 88,
         "summary": "Excellent match: GenAI engineering experience (RAG, multi-agent systems) "
                    "plus full-stack skills align closely with this AI product role.",
         "matched_skills": ["Python", "LLM APIs", "RAG", "LangChain", "React", "FastAPI"],
         "missing_skills": ["Evaluation pipelines"],
         "suggestions": [
             "Feature the AI matching feature with Pydantic-validated LLM output",
             "Quantify results from RAG and multi-agent projects",
             "Mention prompt-injection safeguards as production awareness",
         ],
     }},
    {"company": "OpenText", "role": "Junior Software Engineer", "status": "applied",
     "location": "Waterloo, ON", "date_applied": days_ago(38)},
    {"company": "Kinaxis", "role": "Software Developer", "status": "interview",
     "location": "Ottawa, ON", "date_applied": days_ago(45),
     "notes": "Second round scheduled."},

    # ---- Wishlist (no date yet) ----
    {"company": "Ada", "role": "Junior Full Stack Developer", "status": "wishlist",
     "location": "Toronto, ON",
     "notes": "Apply once the new posting goes live."},
]

def seed() -> None:
    db = SessionLocal()

    try:
        user = db.scalar(select(UserModel).where(UserModel.email == DEMO_EMAIL))
        if user is None:
            user = UserModel(email=DEMO_EMAIL, hashed_password=hash_password(DEMO_PASSWORD))
            db.add(user)
            print(f"Created demo user {DEMO_EMAIL}")

        else:
            user.hashed_password = hash_password(DEMO_PASSWORD)
            print(f"Reset password for {DEMO_EMAIL}")

        
        db.commit()
        db.refresh(user)
        
        db.execute(delete(JobModel).where(JobModel.user_id == user.id))
        db.add_all([JobModel(**job, user_id=user.id) for job in DEMO_JOBS])
        db.commit()
        print(f"Seeded {len(DEMO_JOBS)} demo jobs ✅")

    finally:
        db.close()

if __name__ == "__main__":
    seed()