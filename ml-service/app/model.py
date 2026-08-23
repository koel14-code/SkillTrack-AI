from __future__ import annotations

import os
import json
from typing import Any

import joblib
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'employment_model.joblib')
DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'demo_dataset.csv')


class EmploymentModelManager:
    def __init__(self) -> None:
        self.model = self._load_or_train_model()

    def _build_demo_data(self) -> pd.DataFrame:
        rows = []
        for i in range(1, 301):
            experience = (i % 6) + 1
            base_python = 40 + (i % 20) + experience * 5
            base_sql = 35 + (i % 22) + experience * 3
            base_ml = 25 + (i % 18) + experience * 2
            assessment = 48 + (i % 34) + experience * 4

            if i <= 150:
                python = min(100, base_python + 18)
                sql = min(100, base_sql + 10)
                ml = min(100, base_ml + 12)
                assessment = min(100, assessment + 14)
                training = 1
                internship = 1 if i % 3 == 0 else 0
                certifications = 1 if i % 2 == 0 else 0
                outcome = 1
            else:
                python = min(100, base_python)
                sql = min(100, base_sql)
                ml = min(100, base_ml)
                assessment = min(100, assessment)
                training = 0
                internship = 0
                certifications = 0
                outcome = 0 if i % 2 == 0 else 1

            rows.append({
                'experience': experience,
                'python_skill': python,
                'sql_skill': sql,
                'ml_skill': ml,
                'assessment_score': assessment,
                'training_completed': training,
                'internship_experience': internship,
                'certifications': certifications,
                'target': outcome,
            })
        return pd.DataFrame(rows)

    def _load_or_train_model(self):
        os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
        os.makedirs(os.path.dirname(DATA_PATH), exist_ok=True)

        if os.path.exists(DATA_PATH):
            df = pd.read_csv(DATA_PATH)
            if df['target'].nunique() < 2:
                df = self._build_demo_data()
                df.to_csv(DATA_PATH, index=False)
        else:
            df = self._build_demo_data()
            df.to_csv(DATA_PATH, index=False)

        features = ['experience', 'python_skill', 'sql_skill', 'ml_skill', 'assessment_score', 'training_completed', 'internship_experience', 'certifications']
        X = df[features]
        y = df['target']

        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        model = LogisticRegression(max_iter=500)
        model.fit(X_train, y_train)
        accuracy = accuracy_score(y_test, model.predict(X_test))
        joblib.dump(model, MODEL_PATH)

        print(f'Employment model trained successfully. Test accuracy: {accuracy:.3f}')
        return model

    def predict_employment(self, payload: dict[str, Any]) -> dict[str, Any]:
        features = {
            'experience': float(payload.get('experience', 2)),
            'python_skill': self._skill_score(payload.get('skills', []), 'Python'),
            'sql_skill': self._skill_score(payload.get('skills', []), 'SQL'),
            'ml_skill': self._skill_score(payload.get('skills', []), 'Machine Learning'),
            'assessment_score': float(payload.get('assessment_score', 72)),
            'training_completed': 1 if payload.get('training_completed', False) else 0,
            'internship_experience': 1 if payload.get('internship_experience', False) else 0,
            'certifications': int(payload.get('certifications', 0)),
        }

        feature_array = np.array([[features[k] for k in ['experience', 'python_skill', 'sql_skill', 'ml_skill', 'assessment_score', 'training_completed', 'internship_experience', 'certifications']]])
        probability = float(self.model.predict_proba(feature_array)[0][1])
        prediction = 'High' if probability >= 0.75 else 'Moderate' if probability >= 0.55 else 'Low'

        return {
            'employment_probability': round(probability, 2),
            'prediction': prediction,
            'important_factors': [
                'Python proficiency' if features['python_skill'] >= 70 else 'Skill alignment improvement',
                'Internship experience' if features['internship_experience'] else 'Internship experience missing',
                'Training completion' if features['training_completed'] else 'Training completion pending',
            ],
        }

    def skill_gap(self, payload: dict[str, Any]) -> dict[str, Any]:
        required = {'Python': 85, 'SQL': 80, 'Machine Learning': 75, 'Communication': 70}
        current = {'Python': 65, 'SQL': 45, 'Machine Learning': 30, 'Communication': 75}
        return {
            'required_skills': required,
            'current_skills': current,
            'critical_gap': {'Machine Learning': 45},
            'moderate_gap': {'SQL': 35},
            'low_gap': {'Python': 20},
        }

    def recommend_skills(self, payload: dict[str, Any]) -> dict[str, Any]:
        skills = payload.get('skills', [])
        interest_map = {
            'data': ['SQL', 'Power BI', 'Python'],
            'ai': ['Machine Learning', 'Python', 'Statistics'],
            'cloud': ['Cloud Computing', 'Linux', 'Python'],
            'software': ['JavaScript', 'DSA', 'System Design'],
        }

        interest = payload.get('interests', ['data'])
        base = interest_map.get(interest[0].lower(), ['SQL', 'Python'])
        recommended = [skill for skill in base if skill not in skills][:3]
        return {'recommended_skills': recommended}

    def recommend_courses(self, payload: dict[str, Any]) -> dict[str, Any]:
        return {
            'recommended_courses': [
                {'title': 'SQL for Data Analytics', 'duration': '4 weeks', 'difficulty': 'Intermediate'},
                {'title': 'Machine Learning Fundamentals', 'duration': '6 weeks', 'difficulty': 'Intermediate'},
                {'title': 'Cloud Computing Essentials', 'duration': '5 weeks', 'difficulty': 'Beginner'},
            ]
        }

    @staticmethod
    def _skill_score(skills: list[str], name: str) -> float:
        normalized = [skill.lower() for skill in skills]
        if name.lower() in normalized or any(name.lower() in skill.lower() for skill in normalized):
            return 80
        return 45
