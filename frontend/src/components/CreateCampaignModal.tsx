import React, { useState } from 'react';
import { X, Sparkles, Rocket } from 'lucide-react';
import { api } from '../services/api';
import type { Campaign } from '../types';

interface CreateCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (campaign: Campaign) => void;
  applications?: any[];
}

export const CreateCampaignModal: React.FC<CreateCampaignModalProps> = ({
  isOpen,
  onClose,
  onCreated
}) => {
  const [appName, setAppName] = useState('');
  const [packageName, setPackageName] = useState('');
  const [testingUrl, setTestingUrl] = useState('');
  const [targetTesters, setTargetTesters] = useState(20);
  const [durationDays, setDurationDays] = useState(14);
  const [instructions, setInstructions] = useState('Open the app for 1-2 minutes daily. Explore core features and report bugs or confirm daily check-in.');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const app = await api.createApplication({
        name: appName,
        package_name: packageName,
        testing_url: testingUrl,
        platform: 'android'
      });

      const campaign = await api.createCampaign({
        application_id: app.id,
        name: `${appName} - Google Play Closed Testing`,
        target_testers: targetTesters,
        duration_days: durationDays,
        instructions
      });

      onCreated(campaign);
      onClose();
    } catch {
      alert('Error creating campaign. Please try again.');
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
      <div className="frost-card" style={{ width: '100%', maxWidth: '580px', padding: '28px', maxHeight: '90vh', overflowY: 'auto' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(129, 140, 248, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Rocket size={20} color="var(--accent-primary)" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Launch Testing Campaign</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Pre-configured Google Play 20-Tester / 14-Day Blueprint</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Application Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. ZipShift 64 or ExpenseFlow"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              className="form-input"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Package Name / ID *
              </label>
              <input
                type="text"
                required
                placeholder="com.example.app"
                value={packageName}
                onChange={(e) => setPackageName(e.target.value)}
                className="form-input"
              />
            </div>

            <div>
              <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Platform
              </label>
              <select className="form-select">
                <option value="android">Android (Google Play)</option>
                <option value="ios">iOS (TestFlight)</option>
                <option value="web">Web Application</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Google Play Closed Testing URL *
            </label>
            <input
              type="url"
              required
              placeholder="https://play.google.com/apps/testing/com.your.package"
              value={testingUrl}
              onChange={(e) => setTestingUrl(e.target.value)}
              className="form-input"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', background: 'rgba(11, 17, 32, 0.4)', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-frost)' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Target Testers
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={targetTesters}
                onChange={(e) => setTargetTesters(parseInt(e.target.value) || 20)}
                className="form-input"
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Duration (Days)
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={durationDays}
                onChange={(e) => setDurationDays(parseInt(e.target.value) || 14)}
                className="form-input"
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Testing Instructions
            </label>
            <textarea
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="form-textarea"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary">
              <Sparkles size={16} /> {loading ? 'Launching...' : 'Create Campaign'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
