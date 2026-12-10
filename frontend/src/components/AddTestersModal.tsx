import React, { useState } from 'react';
import { X, Mail, Upload, UserPlus } from 'lucide-react';
import { api } from '../services/api';

interface AddTestersModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaignId: string;
  onTestersAdded: () => void;
}

export const AddTestersModal: React.FC<AddTestersModalProps> = ({
  isOpen,
  onClose,
  campaignId,
  onTestersAdded
}) => {
  const [emailsText, setEmailsText] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailsText.trim()) return;
    setLoading(true);
    try {
      const res = await api.inviteBulkTesters(campaignId, emailsText);
      alert(`Success! Dispatched invitations to ${res.added} tester(s).`);
      onTestersAdded();
      onClose();
      setEmailsText('');
    } catch {
      alert('Error sending invitations.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) setEmailsText(content);
    };
    reader.readAsText(file);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(3, 7, 18, 0.8)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
    }}>
      <div className="frost-card" style={{ width: '100%', maxWidth: '540px', padding: '26px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserPlus size={20} color="var(--accent-cyan)" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Invite Testers</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Bulk Paste or Upload CSV with Automatic Deduplication</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Paste Email Addresses (Comma, space, or newline separated)
            </label>
            <textarea
              rows={6}
              required
              placeholder="tester1@gmail.com, tester2@yahoo.com&#10;tester3@domain.org"
              value={emailsText}
              onChange={(e) => setEmailsText(e.target.value)}
              className="form-textarea"
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(11, 17, 32, 0.5)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-frost)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
              <Upload size={16} color="var(--accent-cyan)" /> Or import from CSV file
            </div>
            <label className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem', cursor: 'pointer' }}>
              Choose File
              <input type="file" accept=".csv,.txt" onChange={handleFileUpload} style={{ display: 'none' }} />
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary">
              <Mail size={16} /> {loading ? 'Sending Invites...' : 'Dispatch Invitations'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
