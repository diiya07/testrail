import React, { useState } from 'react';
import { X, Bug, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

interface BugReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaignId: string;
  onBugSubmitted: () => void;
}

export const BugReportModal: React.FC<BugReportModalProps> = ({
  isOpen,
  onClose,
  campaignId,
  onBugSubmitted
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');
  const [deviceModel, setDeviceModel] = useState('');
  const [osVersion, setOsVersion] = useState('Android 14');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createIssue(campaignId, {
        title,
        description,
        severity,
        issue_type: 'bug',
        device_model: deviceModel,
        os_version: osVersion
      });
      alert('Bug report submitted to the developer!');
      onBugSubmitted();
      onClose();
      setTitle('');
      setDescription('');
    } catch {
      alert('Error submitting report.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(3, 7, 18, 0.8)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
    }}>
      <div className="frost-card" style={{ width: '100%', maxWidth: '520px', padding: '26px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(244, 63, 94, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bug size={20} color="var(--status-rose)" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Report a Bug / Feedback</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Direct feedback submitted to the developer</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
              Summary / Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. App crashes when tapping Export ZIP"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
            />
          </div>

          <div>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
              Severity Level
            </label>
            <select 
              value={severity} 
              onChange={(e: any) => setSeverity(e.target.value)}
              className="form-select"
            >
              <option value="low">Low (Minor visual glitch, suggestion)</option>
              <option value="medium">Medium (Feature behavior issue)</option>
              <option value="high">High (Major function broken)</option>
              <option value="critical">Critical (Crash / freeze on startup)</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                Device Model
              </label>
              <input
                type="text"
                placeholder="Pixel 8, Samsung S23..."
                value={deviceModel}
                onChange={(e) => setDeviceModel(e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                Android Version
              </label>
              <input
                type="text"
                placeholder="Android 14, 13..."
                value={osVersion}
                onChange={(e) => setOsVersion(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
              Steps to Reproduce & Details *
            </label>
            <textarea
              rows={4}
              required
              placeholder="1. Open app&#10;2. Click on Select File&#10;3. Observe crash..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-textarea"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ background: 'var(--status-rose)' }}>
              <AlertCircle size={16} /> {loading ? 'Submitting...' : 'Send Bug Report'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
