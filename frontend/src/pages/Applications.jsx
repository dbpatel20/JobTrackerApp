import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Plus, Edit2, Trash2, ExternalLink, XCircle, ListTodo } from 'lucide-react';
import AppForm from '../components/AppForm';

function Applications() {
  const [apps, setApps] = useState([]);
  const [filteredApps, setFilteredApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [currentApp, setCurrentApp] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortOrder, setSortOrder] = useState('date-desc');

  const fetchApps = async () => {
    try {
      const res = await axios.get('/applications');
      setApps(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  useEffect(() => {
    let result = apps;
    
    if (searchTerm) {
      result = result.filter(a => 
        a.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
        a.job_title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'All') {
      result = result.filter(a => a.status === filterStatus);
    }

    result.sort((a, b) => {
      if (sortOrder === 'date-desc') return new Date(b.date_applied) - new Date(a.date_applied);
      if (sortOrder === 'date-asc') return new Date(a.date_applied) - new Date(b.date_applied);
      if (sortOrder === 'company-asc') return a.company.localeCompare(b.company);
      return 0;
    });

    setFilteredApps([...result]);
  }, [apps, searchTerm, filterStatus, sortOrder]);

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this application?')) {
      try {
        await axios.delete(`/applications/${id}`);
        fetchApps();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const openForm = (app = null) => {
    setCurrentApp(app);
    setShowForm(true);
  };

  const closeForm = (shouldRefresh = false) => {
    setShowForm(false);
    setCurrentApp(null);
    if(shouldRefresh) fetchApps();
  };

  const getBadgeClass = (status) => {
    switch(status) {
      case 'Offer': return 'badge-offer';
      case 'Rejected': return 'badge-rejected';
      case 'Assessment': 
      case 'Interview Scheduled':
      case 'Interview Completed':
      case 'Final Round': return 'badge-assessment';
      default: return 'badge-applied';
    }
  };

  return (
    <div className="container layout-wrapper animate-fade-in">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'24px', flexWrap:'wrap', gap:'16px'}}>
        <h1 style={{fontSize: '2rem'}}>Job Applications</h1>
        <button className="btn btn-primary" onClick={() => openForm()}>
          <Plus size={18} /> New Application
        </button>
      </div>

      <div className="card" style={{marginBottom: '24px'}}>
        <div className="filters-bar">
          <div style={{flex: '1 1 auto', position: 'relative'}}>
            <Search size={18} style={{position:'absolute', top:'14px', left:'14px', color:'var(--text-secondary)'}} />
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search company or job title..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{paddingLeft: '40px'}}
            />
          </div>
          <select className="form-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{flex: '1 1 auto'}}>
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Assessment">Assessment</option>
            <option value="Interview Scheduled">Interview Scheduled</option>
            <option value="Interview Completed">Interview Completed</option>
            <option value="Final Round">Final Round</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select className="form-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} style={{flex: '1 1 auto'}}>
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="company-asc">Company A-Z</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div style={{textAlign: 'center', padding: '40px'}}>Loading applications...</div>
      ) : filteredApps.length === 0 ? (
        <div className="card empty-state">
          <ListTodo size={48} style={{margin:'0 auto 16px', display:'block'}} />
          <h3>No applications found</h3>
          <p>Get out there and start applying! Keep track of everything right here.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Date Applied</th>
                <th>Status</th>
                <th>Details</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.map(app => (
                <tr key={app.id}>
                  <td style={{fontWeight: '500'}}>{app.company}</td>
                  <td>{app.job_title}</td>
                  <td style={{color: 'var(--text-secondary)'}}>{app.date_applied}</td>
                  <td><span className={`badge ${getBadgeClass(app.status)}`}>{app.status}</span></td>
                  <td>
                    {app.job_type && <span style={{display:'block', fontSize:'0.85rem', color:'var(--text-secondary)'}}>{app.job_type} • {app.work_mode}</span>}
                    {app.job_url && <a href={app.job_url} target="_blank" rel="noreferrer" style={{fontSize:'0.85rem', display:'inline-flex', alignItems:'center', gap:'4px'}}><ExternalLink size={12}/> Link</a>}
                  </td>
                  <td>
                    <div style={{display:'flex', gap:'8px'}}>
                      <button className="btn btn-secondary" style={{padding:'6px'}} title="Edit" onClick={() => openForm(app)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="btn btn-danger" style={{padding:'6px'}} title="Delete" onClick={() => handleDelete(app.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="modal-overlay" onClick={() => closeForm()}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{currentApp ? 'Edit Application' : 'New Application'}</h3>
              <button className="modal-close" onClick={() => closeForm()}><XCircle size={24}/></button>
            </div>
            <AppForm appData={currentApp} onSuccess={() => closeForm(true)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Applications;
