import { useState } from 'react';
import axios from 'axios';
import { Save } from 'lucide-react';

function AppForm({ appData, onSuccess }) {
  const [formData, setFormData] = useState({
    job_title: appData?.job_title || '',
    company: appData?.company || '',
    location: appData?.location || '',
    job_type: appData?.job_type || 'Full-time',
    work_mode: appData?.work_mode || 'Hybrid',
    status: appData?.status || 'Applied',
    date_applied: appData?.date_applied || new Date().toISOString().split('T')[0],
    salary: appData?.salary || '',
    job_url: appData?.job_url || '',
    notes: appData?.notes || ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      if (appData?.id) {
        await axios.put(`/applications/${appData.id}`, formData);
      } else {
        await axios.post('/applications', formData);
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.msg || 'An error occurred while saving.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error-msg">{error}</div>}
      
      <div className="grid-cols-2">
        <div className="form-group">
          <label className="form-label">Job Title *</label>
          <input type="text" className="form-input" name="job_title" value={formData.job_title} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label className="form-label">Company *</label>
          <input type="text" className="form-input" name="company" value={formData.company} onChange={handleChange} required />
        </div>
      </div>

      <div className="grid-cols-2">
        <div className="form-group">
          <label className="form-label">Location</label>
          <input type="text" className="form-input" name="location" value={formData.location} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Date Applied</label>
          <input type="date" className="form-input" name="date_applied" value={formData.date_applied} onChange={handleChange} required />
        </div>
      </div>

      <div className="grid-cols-2">
        <div className="form-group">
          <label className="form-label">Job Type</label>
          <select className="form-select" name="job_type" value={formData.job_type} onChange={handleChange}>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Work Mode</label>
          <select className="form-select" name="work_mode" value={formData.work_mode} onChange={handleChange}>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>
      </div>

      <div className="grid-cols-2">
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-select" name="status" value={formData.status} onChange={handleChange}>
            <option value="Applied">Applied</option>
            <option value="Assessment">Assessment</option>
            <option value="Interview Scheduled">Interview Scheduled</option>
            <option value="Interview Completed">Interview Completed</option>
            <option value="Final Round">Final Round</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Salary Expectation</label>
          <input type="text" className="form-input" name="salary" placeholder="e.g. $100k - $120k" value={formData.salary} onChange={handleChange} />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Job Posting URL</label>
        <input type="url" className="form-input" name="job_url" placeholder="https://..." value={formData.job_url} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label className="form-label">Notes</label>
        <textarea className="form-textarea" name="notes" rows="4" value={formData.notes} onChange={handleChange} placeholder="Interview notes, contacts, things to remember..."></textarea>
      </div>

      <div style={{display:'flex', justifyContent:'flex-end', marginTop:'24px'}}>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          <Save size={18} /> {loading ? 'Saving...' : 'Save Application'}
        </button>
      </div>
    </form>
  );
}

export default AppForm;
