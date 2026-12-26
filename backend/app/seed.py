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
    {"company": "Shopify", "role": "Frontend Developer", "status": "interview",
     "location": "Toronto, ON (Remote)", "date_applied": days_ago(12),
     "job_link": "https://www.shopify.com/careers",
     "notes": "Technical interview Thursday. Review React performance + system design."},
    {"company": "Wealthsimple", "role": "Full Stack Engineer", "status": "applied",
     "location": "Toronto, ON", "date_applied": days_ago(3),
     "notes": "Referral from a former classmate."},
    {"company": "Cohere", "role": "Software Engineer, AI Products", "status": "offer",
     "location": "Toronto, ON", "date_applied": days_ago(30),
     "notes": "Offer received 🎉 Decision deadline next Friday."},
    {"company": "RBC", "role": "Python Developer", "status": "rejected",
     "location": "Toronto, ON", "date_applied": days_ago(25),
     "notes": "Rejected after final round. Ask for feedback."},
    {"company": "Stripe", "role": "Software Engineer, New Grad", "status": "applied",
     "location": "Toronto, ON (Hybrid)", "date_applied": days_ago(6),
     "job_link": "https://stripe.com/jobs"},
    {"company": "Faire", "role": "React Developer", "status": "interview",
     "location": "Remote (Canada)", "date_applied": days_ago(9),
     "notes": "Recruiter screen done. Take-home due Monday."},
    {"company": "Wattpad", "role": "Backend Developer (FastAPI)", "status": "applied",
     "location": "Toronto, ON", "date_applied": days_ago(1)},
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