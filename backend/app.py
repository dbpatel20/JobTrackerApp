from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, User, Application
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
import datetime

app = Flask(__name__)
# Configure SQLite DB
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///jobtracker.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
# Configure JWT
app.config['JWT_SECRET_KEY'] = 'super-secret-key-change-in-production' 
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = datetime.timedelta(days=1)

db.init_app(app)
CORS(app)
jwt = JWTManager(app)

# Create tables
with app.app_context():
    db.create_all()

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({"msg": "Missing username or password"}), 400

    if User.query.filter_by(username=username).first():
        return jsonify({"msg": "Username already exists"}), 400

    hashed_password = generate_password_hash(password)
    new_user = User(username=username, password_hash=hashed_password)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "User created successfully"}), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    user = User.query.filter_by(username=username).first()
    if user and check_password_hash(user.password_hash, password):
        access_token = create_access_token(identity=str(user.id))
        return jsonify(access_token=access_token, username=user.username), 200

    return jsonify({"msg": "Invalid username or password"}), 401

@app.route('/api/applications', methods=['GET'])
@jwt_required()
def get_applications():
    current_user_id = get_jwt_identity()
    apps = Application.query.filter_by(user_id=current_user_id).all()
    
    result = []
    for app in apps:
        result.append({
            "id": app.id,
            "job_title": app.job_title,
            "company": app.company,
            "location": app.location,
            "job_type": app.job_type,
            "work_mode": app.work_mode,
            "status": app.status,
            "date_applied": app.date_applied.strftime('%Y-%m-%d') if app.date_applied else None,
            "salary": app.salary,
            "job_url": app.job_url,
            "notes": app.notes
        })
    return jsonify(result), 200

@app.route('/api/applications', methods=['POST'])
@jwt_required()
def create_application():
    current_user_id = get_jwt_identity()
    data = request.json

    try:
        date_applied = datetime.datetime.strptime(data.get('date_applied', ''), '%Y-%m-%d').date() if data.get('date_applied') else datetime.datetime.utcnow().date()
        
        new_app = Application(
            user_id=current_user_id,
            job_title=data.get('job_title'),
            company=data.get('company'),
            location=data.get('location'),
            job_type=data.get('job_type'),
            work_mode=data.get('work_mode'),
            status=data.get('status', 'Applied'),
            date_applied=date_applied,
            salary=data.get('salary'),
            job_url=data.get('job_url'),
            notes=data.get('notes')
        )
        db.session.add(new_app)
        db.session.commit()
        return jsonify({"msg": "Application added successfully", "id": new_app.id}), 201
    except Exception as e:
        return jsonify({"msg": str(e)}), 400

@app.route('/api/applications/<int:id>', methods=['PUT', 'DELETE'])
@jwt_required()
def update_delete_application(id):
    current_user_id = int(get_jwt_identity())
    app = Application.query.get(id)

    if not app or app.user_id != current_user_id:
        return jsonify({"msg": "Application not found"}), 404

    if request.method == 'DELETE':
        db.session.delete(app)
        db.session.commit()
        return jsonify({"msg": "Application deleted successfully"}), 200

    if request.method == 'PUT':
        data = request.json
        app.job_title = data.get('job_title', app.job_title)
        app.company = data.get('company', app.company)
        app.location = data.get('location', app.location)
        app.job_type = data.get('job_type', app.job_type)
        app.work_mode = data.get('work_mode', app.work_mode)
        app.status = data.get('status', app.status)
        if data.get('date_applied'):
            app.date_applied = datetime.datetime.strptime(data.get('date_applied'), '%Y-%m-%d').date()
        app.salary = data.get('salary', app.salary)
        app.job_url = data.get('job_url', app.job_url)
        app.notes = data.get('notes', app.notes)

        db.session.commit()
        return jsonify({"msg": "Application updated successfully"}), 200

@app.route('/api/dashboard', methods=['GET'])
@jwt_required()
def dashboard_stats():
    current_user_id = get_jwt_identity()
    apps = Application.query.filter_by(user_id=current_user_id).all()
    
    total = len(apps)
    interviews = sum(1 for a in apps if a.status in ['Assessment', 'Interview Scheduled', 'Interview Completed', 'Final Round'])
    offers = sum(1 for a in apps if a.status == 'Offer')
    rejections = sum(1 for a in apps if a.status == 'Rejected')

    return jsonify({
        "total": total,
        "interviews": interviews,
        "offers": offers,
        "rejections": rejections
    }), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
