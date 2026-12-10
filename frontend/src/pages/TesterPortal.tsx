import React, { useState, useEffect } from 'react';
import { CheckCircle2, ExternalLink, Bug, Shield } from 'lucide-react';
import { api } from '../services/api';
import type { PublicTesterPortalData } from '../types';
import { BugReportModal } from '../components/BugReportModal';

export const TesterPortal: React.FC = () => {
  const [data, setData] = useState<PublicTesterPortalData | null>(null);
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);
  const [streak, setStreak] = useState(5);
  const [checkinNote, setCheckinNote] = useState('');
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.verifyInviteToken('demo-token-1').then(res => {
      setData(res);
      setStreak(res.streak_count);
      setHasCheckedInToday(res.checked_in_today);
    });
  }, []);

  const handleCheckin = async () => {
    setLoading(true);
    try {
      await api.submitCheckinViaToken('demo-token-1', checkinNote);
      setHasCheckedInToday(true);
      setStreak(prev => prev + 1);
    } finally {
      setLoading(false);
    }
  };

  if (!data) return null;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '32px 16px 80px' }}>
      
      {/* App Header */}
      <div className="craft-card" style={{ padding: '24px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img 
            src={data.app_icon || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80'} 
            alt={data.app_name}
            style={{ width: '56px', height: '56px', borderRadius: '12px', border: '1px solid var(--border-medium)', objectFit: 'cover' }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{data.app_name}</h1>
              <span className="craft-pill craft-pill-cyan" style={{ fontSize: '0.65rem' }}>CLOSED BETA</span>
            </div>
            <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              {data.package_name}
            </div>
          </div>
        </div>
      </div>

      {/* 3 Step Card for Testers */}
      <div className="craft-card" style={{ padding: '24px', marginBottom: '16px' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Shield size={16} color="var(--accent-cyan)" /> 3-Step Daily Testing Workflow
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Step 1 */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>
              1
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Opt-in on Google Play</div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                Join the closed testing track on the Play Store if you haven't yet.
              </p>
              <a 
                href={data.testing_url} 
                target="_blank" 
                rel="noreferrer" 
                className="craft-btn craft-btn-secondary"
                style={{ fontSize: '0.75rem', padding: '5px 10px' }}
              >
                <ExternalLink size={13} /> Open Play Store Opt-in
              </a>
            </div>
          </div>

          <div style={{ height: '1px', background: 'var(--border-subtle)' }} />

          {/* Step 2 */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>
              2
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Open & Test the App for 1-2 Minutes</div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                Test ZIP streaming, file browsing, or background extraction.
              </p>
            </div>
          </div>

          <div style={{ height: '1px', background: 'var(--border-subtle)' }} />

          {/* Step 3: Checkin Confirmation */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: hasCheckedInToday ? 'var(--status-emerald)' : 'var(--bg-subtle)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: hasCheckedInToday ? '#090D14' : 'var(--text-primary)' }}>
              3
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>Confirm Today's Test</div>
              
              {hasCheckedInToday ? (
                <div style={{ background: 'var(--status-emerald-bg)', border: '1px solid var(--status-emerald-border)', borderRadius: '8px', padding: '12px', marginTop: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--status-emerald)', fontWeight: 700, fontSize: '0.85rem' }}>
                    <CheckCircle2 size={16} /> Day {streak} Confirmed!
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    You have kept your daily streak active. Come back tomorrow!
                  </p>
                </div>
              ) : (
                <div style={{ marginTop: '8px' }}>
                  <input
                    type="text"
                    placeholder="Optional note: (e.g. Tested ZIP stream on Pixel 8, smooth)"
                    value={checkinNote}
                    onChange={e => setCheckinNote(e.target.value)}
                    className="craft-input"
                    style={{ fontSize: '0.775rem', marginBottom: '8px' }}
                  />
                  <button 
                    onClick={handleCheckin} 
                    disabled={loading}
                    className="craft-btn craft-btn-success"
                    style={{ width: '100%', padding: '10px' }}
                  >
                    <CheckCircle2 size={16} /> {loading ? 'Saving...' : 'I Tested Today (1-Tap Check-in)'}
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Streak Tracker */}
      <div className="craft-card" style={{ padding: '18px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.775rem', fontWeight: 600, marginBottom: '8px' }}>
          <span>Your 14-Day Streak</span>
          <span style={{ color: 'var(--status-emerald)' }}>{streak}/14 Days Completed</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: '4px' }}>
          {Array.from({ length: 14 }).map((_, i) => (
            <div 
              key={i} 
              style={{
                height: '18px',
                borderRadius: '3px',
                background: i < streak ? 'var(--status-emerald)' : 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.65rem', fontWeight: 700,
                color: i < streak ? '#042F2E' : 'var(--text-dim)'
              }}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Report Bug button */}
      <button 
        onClick={() => setIsBugModalOpen(true)}
        className="craft-btn craft-btn-secondary"
        style={{ width: '100%', padding: '10px' }}
      >
        <Bug size={15} color="var(--status-rose)" /> Report a Problem / Send Feedback
      </button>

      <BugReportModal
        isOpen={isBugModalOpen}
        onClose={() => setIsBugModalOpen(false)}
        campaignId={data.campaign_id}
        onBugSubmitted={() => alert('Feedback submitted to developer!')}
      />

    </div>
  );
};
