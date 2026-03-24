import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Briefcase, Activity, CheckCircle, XCircle } from 'lucide-react';

function Dashboard() {
  const [stats, setStats] = useState({ total: 0, interviews: 0, offers: 0, rejections: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/dashboard');
        setStats(res.data);
      } catch (error) {
        console.error("Failed to load dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="container" style={{paddingTop: '40px', textAlign: 'center'}}>Loading dashboard...</div>;

  return (
    <div className="container layout-wrapper animate-fade-in">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'30px'}}>
        <div>
          <h1 style={{fontSize: '2rem'}}>Overview</h1>
          <p style={{color: 'var(--text-secondary)'}}>Welcome back. Here's a summary of your job applications.</p>
        </div>
        <Link to="/applications" className="btn btn-primary">View All Applications</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Briefcase size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Applications</p>
          </div>
        </div>
        
        <div className="stat-card warning">
          <div className="stat-icon" style={{background: 'rgba(210, 153, 34, 0.1)', color: 'var(--warning)'}}>
            <Activity size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.interviews}</h3>
            <p>Interviews Set</p>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon" style={{background: 'rgba(46, 160, 67, 0.1)', color: 'var(--success)'}}>
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.offers}</h3>
            <p>Offers Received</p>
          </div>
        </div>

        <div className="stat-card danger">
          <div className="stat-icon" style={{background: 'rgba(248, 81, 73, 0.1)', color: 'var(--danger)'}}>
            <XCircle size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.rejections}</h3>
            <p>Rejections</p>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h2 style={{marginBottom: '16px'}}>Job Application Strategy</h2>
        <p style={{color: 'var(--text-secondary)'}}>
          Keep pushing! Networking and tailoring your resume to the job description increases your callback rate. 
          Use this tracker to follow up efficiently.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
