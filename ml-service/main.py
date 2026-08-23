from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import os

from app.model import EmploymentModelManager

app = FastAPI(title='SkillTrack AI ML Service')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

model_manager = EmploymentModelManager()

class EmploymentInput(BaseModel):
    education: str
    experience: int
    skills: list[str]
    assessment_score: float
    training_completed: bool = False
    internship_experience: bool = False
    certifications: int = 0

class SkillGapInput(BaseModel):
    job_role: str
    industry: str
    training_program: str
    candidate_group: str

class RecommendationInput(BaseModel):
    skills: list[str]
    education: str
    assessment: float
    interests: list[str]
    experience: int

@app.get('/health')
def health():
    return {'ok': True, 'service': 'skilltrack-ai-ml'}

@app.post('/predict-employment')
def predict_employment(payload: EmploymentInput):
    result = model_manager.predict_employment(payload.model_dump())
    return result

@app.post('/skill-gap')
def skill_gap(payload: SkillGapInput):
    return model_manager.skill_gap(payload.model_dump())

@app.post('/recommend-skills')
def recommend_skills(payload: RecommendationInput):
    return model_manager.recommend_skills(payload.model_dump())

@app.post('/recommend-courses')
def recommend_courses(payload: RecommendationInput):
    return model_manager.recommend_courses(payload.model_dump())

if __name__ == '__main__':
    import uvicorn
    uvicorn.run('main:app', host='0.0.0.0', port=8000, reload=True)
