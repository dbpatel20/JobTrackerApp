from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    applications = db.relationship('Application', backref='user', lazy=True)

class Application(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    job_title = db.Column(db.String(120), nullable=False)
    company = db.Column(db.String(120), nullable=False)
    location = db.Column(db.String(120))
    job_type = db.Column(db.String(50)) # Full-time, Part-time, Contract, Internship
    work_mode = db.Column(db.String(50)) # Remote, On-site, Hybrid
    status = db.Column(db.String(50), default='Applied') 
    date_applied = db.Column(db.Date, nullable=False, default=datetime.utcnow)
    salary = db.Column(db.String(100))
    job_url = db.Column(db.String(500))
    notes = db.Column(db.Text)
