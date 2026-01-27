from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import create_engine, Column, Integer, String, Float
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
import datetime

app = FastAPI(title="Nebula Explorer API")

# Database Setup
SQLALCHEMY_DATABASE_URL = "sqlite:///./nebula.db"
from sqlalchemy import create_engine
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Models
class CelestialBody(Base):
    __tablename__ = "celestial_bodies"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    type = Column(String)  # Planet, Star, Nebula, Galaxy
    discovery_date = Column(String)
    description = Column(String)
    mass = Column(Float, nullable=True) # Mass in Earth masses

Base.metadata.create_all(bind=engine)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def read_root():
    return {"message": "Welcome to Nebula Explorer API"}

@app.get("/api/bodies")
def get_bodies(type: str = None, db: Session = Depends(get_db)):
    query = db.query(CelestialBody)
    if type:
        query = query.filter(CelestialBody.type == type)
    return query.all()

@app.get("/api/bodies/{id}")
def get_body(id: int, db: Session = Depends(get_db)):
    body = db.query(CelestialBody).filter(CelestialBody.id == id).first()
    if not body:
        raise HTTPException(status_code=404, detail="Celestial body not found")
    return body

@app.post("/api/bodies")
def create_body(name: str, type: str, description: str, mass: float = None, db: Session = Depends(get_db)):
    db_body = CelestialBody(
        name=name, 
        type=type, 
        description=description, 
        mass=mass,
        discovery_date=str(datetime.date.today())
    )
    db.add(db_body)
    db.commit()
    db.refresh(db_body)
    return db_body
