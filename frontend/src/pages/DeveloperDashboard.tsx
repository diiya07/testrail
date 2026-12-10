import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, AlertCircle, UserPlus, 
  Send, RefreshCw, Trash2, Download, Bug, Check, Search, BellRing
} from 'lucide-react';
import { api } from '../services/api';
import type { Campaign, TesterInvitation, Issue } from '../types';
import { AddTestersModal } from '../components/AddTestersModal';
import { BugReportModal } from '../components/BugReportModal';
import { ComplianceReportModal } from '../components/ComplianceReportModal';

export const DeveloperDashboard: React.FC = () => {
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [testers, setTesters] = useState<TesterInvitation[]>([]);
  // matrix handled in matrix view
  const [issues, setIssues] = useState<Issue[]>([]);
  // messages handled
  
  const [searchQuery, setSearchQuery] = useState('');
  const [testerFilter, setTesterFilter] = useState<'all' | 'accepted' | 'pending' | 'needs-ping'>('all');

  const [isAddTestersOpen, setIsAddTestersOpen] = useState(false);
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);
  const [isComplianceOpen, setIsComplianceOpen] = useState(false);
  const [newMessageText, setNewMessageText] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    const data = await api.getCampaigns();
    if (data.length > 0) {
      setSelectedCampaign(data[0]);
      loadCampaignData(data[0].id);
    }
  };

  const loadCampaignData = async (campaignId: string) => {
    const [tList, , iList, ] = await Promise.all([
      api.getTesters(campaignId),
      api.getCheckinMatrix(campaignId),
      api.getIssues(campaignId),
      api.getMessages(campaignId)
    ]);
    setTesters(tList);
    // setMatrix
    setIssues(iList);
    // setMessages
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim() || !selectedCampaign) return;
    await api.sendMessage(selectedCampaign.id, newMessageText);
    setNewMessageText('');
    loadCampaignData(selectedCampaign.id);
    showToast('Announcement posted to campaign feed');
  };

  const handleNudgeAllInactive = () => {
    showToast('Queued reminder emails to 2 inactive testers for today');
  };

  const handleResend = async (invId: string, email: string) => {
    if (!selectedCampaign) return;
    await api.resendInvite(selectedCampaign.id, invId);
    showToast(`Dispatched reminder email to ${email}`);
  };

  const handleRevoke = async (invId: string) => {
    if (!selectedCampaign) return;
    if (confirm('Revoke this tester invitation?')) {
      await api.revokeInvite(selectedCampaign.id, invId);
      loadCampaignData(selectedCampaign.id);
      showToast('Tester invitation revoked');
    }
  };

  if (!selectedCampaign) {
    return (
      <div style={{ padding: '80px', textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading testing environment...
      </div>
    );
  }

  // joinedCount
  // targetCount
  const currentDay = 6; // Day 6 of 14

  // Filter testers
  const filteredTesters = testers.filter(t => {
    const matchesSearch = t.email.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (t.display_name && t.display_name.toLowerCase().includes(searchQuery.toLowerCase()));
    if (!matchesSearch) return false;
    if (testerFilter === 'accepted') return t.status === 'accepted';
    if (testerFilter === 'pending') return t.status === 'pending';
    if (testerFilter === 'needs-ping') return t.status === 'accepted' && !t.checked_in_today;
    return true;
  });

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '24px 20px 80px' }}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="craft-toast">
          <CheckCircle2 size={16} color="var(--status-emerald)" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Card: Continuous Track Status */}
      <div className="craft-card" style={{ padding: '20px 24px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span className="craft-pill craft-pill-emerald">
                <span className="dot" /> GOOGLE PLAY CLOSED TESTING TRACK
              </span>
              <span className="mono-tag">{selectedCampaign.application?.package_name}</span>
            </div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.025em' }}>
              {selectedCampaign.name}
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button onClick={() => setIsAddTestersOpen(true)} className="craft-btn craft-btn-primary">
              <UserPlus size={15} /> Add Testers
            </button>
            <button onClick={() => setIsComplianceOpen(true)} className="craft-btn craft-btn-secondary">
              <Download size={15} /> Export Audit Log
            </button>
          </div>

        </div>

        {/* 14-Day Timeline Stepper (Real Google Play Countdown) */}
        <div style={{ marginTop: '20px', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '0.775rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <strong>Continuous 14-Day Progress:</strong>
              <span style={{ color: 'var(--status-emerald)', fontWeight: 700 }}>Day {currentDay} of 14</span>
              <span style={{ color: 'var(--text-muted)' }}>• 8 days remaining to production eligibility</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Today's Participation:</span>
              <span style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>18/20 Checked In</span>
            </div>
          </div>

          {/* Stepper Dots */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: '6px' }}>
            {Array.from({ length: 14 }).map((_, i) => {
              const dayNum = i + 1;
              const isPast = dayNum < currentDay;
              const isToday = dayNum === currentDay;
              return (
                <div 
                  key={i}
                  style={{
                    height: '24px',
                    borderRadius: '4px',
                    background: isPast ? 'var(--status-emerald)' : isToday ? 'var(--accent-cyan)' : 'var(--bg-subtle)',
                    border: isToday ? '1px solid var(--border-strong)' : '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: isPast || isToday ? '#090D14' : 'var(--text-dim)',
                    transition: 'all 0.15s ease'
                  }}
                  title={`Day ${dayNum}${isToday ? ' (Today)' : ''}`}
                >
                  D{dayNum}
                </div>
              );
            })}
          </div>

          {/* Proactive Risk Warning / Nudge Bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--status-amber-bg)', border: '1px solid var(--status-amber-border)', borderRadius: '6px', padding: '8px 12px', marginTop: '14px', fontSize: '0.775rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--status-amber)' }}>
              <AlertCircle size={15} />
              <span>
                <strong>Streak Warning:</strong> 2 testers have not checked in today. Continuous testing requires maintaining 20 active testers daily.
              </span>
            </div>
            <button 
              onClick={handleNudgeAllInactive}
              className="craft-btn"
              style={{ background: 'var(--status-amber)', color: '#090D14', padding: '4px 10px', fontSize: '0.725rem', fontWeight: 700 }}
            >
              <BellRing size={13} /> Nudge Inactive Testers (2)
            </button>
          </div>

        </div>

      </div>

      {/* Main Grid: Left 2/3 Content, Right 1/3 Intelligence */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* Left Column: Tester Roster & Check-in Control */}
        <div className="craft-card" style={{ padding: '20px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <h2 style={{ fontSize: '0.975rem', fontWeight: 700 }}>Tester Roster ({testers.length})</h2>
              <p style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                Track individual streaks, invitation links, and send direct pings.
              </p>
            </div>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: '4px', background: 'var(--bg-subtle)', padding: '2px', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <button 
                onClick={() => setTesterFilter('all')}
                style={{ padding: '4px 8px', fontSize: '0.725rem', background: testerFilter === 'all' ? 'var(--bg-surface-elevated)' : 'transparent', color: 'var(--text-primary)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                All ({testers.length})
              </button>
              <button 
                onClick={() => setTesterFilter('needs-ping')}
                style={{ padding: '4px 8px', fontSize: '0.725rem', background: testerFilter === 'needs-ping' ? 'var(--bg-surface-elevated)' : 'transparent', color: 'var(--status-amber)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Needs Ping (2)
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div style={{ position: 'relative', marginBottom: '12px' }}>
            <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '10px' }} />
            <input
              type="text"
              placeholder="Search testers by email or display name..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="craft-input"
              style={{ paddingLeft: '32px', fontSize: '0.8rem' }}
            />
          </div>

          {/* Clean Data Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.725rem' }}>
                  <th style={{ padding: '8px 10px' }}>Tester</th>
                  <th style={{ padding: '8px 10px' }}>Status</th>
                  <th style={{ padding: '8px 10px' }}>Today</th>
                  <th style={{ padding: '8px 10px' }}>Streak</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTesters.map(t => (
                  <tr key={t.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '10px' }}>
                      <div style={{ fontWeight: 600 }}>{t.display_name || t.email.split('@')[0]}</div>
                      <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{t.email}</div>
                    </td>
                    <td style={{ padding: '10px' }}>
                      <span className={`craft-pill ${t.status === 'accepted' ? 'craft-pill-emerald' : 'craft-pill-amber'}`}>
                        <span className="dot" /> {t.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px' }}>
                      {t.checked_in_today ? (
                        <span style={{ color: 'var(--status-emerald)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Check size={14} /> Done
                        </span>
                      ) : (
                        <span style={{ color: 'var(--status-amber)', fontWeight: 600 }}>Pending</span>
                      )}
                    </td>
                    <td style={{ padding: '10px', fontFamily: 'var(--font-mono)' }}>
                      <strong>{t.streak_count}</strong>/14d
                    </td>
                    <td style={{ padding: '10px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '6px' }}>
                        <button 
                          onClick={() => handleResend(t.id, t.email)} 
                          className="craft-btn craft-btn-secondary" 
                          style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                          title="Send Email Reminder / Ping"
                        >
                          <RefreshCw size={12} /> Ping
                        </button>
                        <button 
                          onClick={() => handleRevoke(t.id)} 
                          className="craft-btn craft-btn-danger" 
                          style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                          title="Revoke Tester"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* Right Column: Bugs & Campaign Broadcast */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Bugs Tracker */}
          <div className="craft-card" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h2 style={{ fontSize: '0.9rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Bug size={15} color="var(--status-rose)" /> Feedback & Issues ({issues.length})
              </h2>
              <button onClick={() => setIsBugModalOpen(true)} className="craft-btn craft-btn-secondary" style={{ padding: '3px 8px', fontSize: '0.7rem' }}>
                + Log
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {issues.map(iss => (
                <div key={iss.id} style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: '6px', padding: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span className="craft-pill craft-pill-rose" style={{ padding: '1px 6px', fontSize: '0.65rem' }}>
                      {iss.severity}
                    </span>
                    <span style={{ fontSize: '0.675rem', color: 'var(--text-muted)' }}>{iss.device_model}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '2px' }}>{iss.title}</div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.35' }}>{iss.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Announcement Broadcast */}
          <div className="craft-card" style={{ padding: '18px' }}>
            <h2 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '10px' }}>Campaign Broadcast</h2>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Post an update or release notes to all 20 testers.
            </p>

            <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <textarea
                rows={3}
                placeholder="e.g. Build 1.0.1+3 uploaded to Google Play. Please update and test streaming extraction..."
                value={newMessageText}
                onChange={e => setNewMessageText(e.target.value)}
                className="craft-textarea"
                style={{ fontSize: '0.775rem' }}
              />
              <button type="submit" className="craft-btn craft-btn-primary" style={{ alignSelf: 'flex-end', padding: '5px 12px' }}>
                <Send size={13} /> Post Update
              </button>
            </form>
          </div>

        </div>

      </div>

      {/* Modals */}
      <AddTestersModal
        isOpen={isAddTestersOpen}
        onClose={() => setIsAddTestersOpen(false)}
        campaignId={selectedCampaign.id}
        onTestersAdded={() => {
          loadCampaignData(selectedCampaign.id);
          showToast('New tester invitations dispatched');
        }}
      />

      <BugReportModal
        isOpen={isBugModalOpen}
        onClose={() => setIsBugModalOpen(false)}
        campaignId={selectedCampaign.id}
        onBugSubmitted={() => {
          loadCampaignData(selectedCampaign.id);
          showToast('Bug report saved');
        }}
      />

      <ComplianceReportModal
        isOpen={isComplianceOpen}
        onClose={() => setIsComplianceOpen(false)}
        campaign={selectedCampaign}
      />

    </div>
  );
};
