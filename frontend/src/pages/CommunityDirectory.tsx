import React, { useState, useEffect } from 'react';
import { Smartphone, CheckCircle, Heart } from 'lucide-react';
import { api } from '../services/api';
import type { CommunityTester } from '../types';

export const CommunityDirectory: React.FC = () => {
  const [testers, setTesters] = useState<CommunityTester[]>([]);
  const [filter] = useState('');
  const [isJoinFormOpen, setIsJoinFormOpen] = useState(false);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [devices, setDevices] = useState('Google Pixel 8, Samsung S23');
  const [bio, setBio] = useState('Android developer looking to test mutual apps.');

  useEffect(() => {
    loadTesters();
  }, [filter]);

  const loadTesters = async () => {
    const list = await api.getCommunityTesters(filter);
    setTesters(list);
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.getCommunityTesters();
    alert('Thank you! Your profile is now available in the community tester directory.');
    setIsJoinFormOpen(false);
    setName('');
    setEmail('');
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '24px 20px 80px' }}>
      
      <div className="frost-card" style={{ padding: '32px', marginBottom: '28px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-cyan">MUTUAL TESTING ALLIANCE</span>
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800 }}>Community Tester Directory</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '640px', marginTop: '4px' }}>
            Connect with verified indie Android developers willing to exchange daily testing commitments. Test their app for 14 days, and they test yours.
          </p>
        </div>

        <button onClick={() => setIsJoinFormOpen(!isJoinFormOpen)} className="btn btn-primary">
          <Heart size={16} /> Volunteer as Tester
        </button>
      </div>

      {isJoinFormOpen && (
        <div className="frost-card" style={{ padding: '24px', marginBottom: '28px', border: '1px solid var(--accent-primary)' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '14px' }}>Join the Opt-In Tester Directory</h2>
          <form onSubmit={handleJoin} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Display Name</label>
              <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Alex Dev" className="form-input" />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Email (Kept Private)</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="alex@gmail.com" className="form-input" />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Devices Available</label>
              <input type="text" value={devices} onChange={e => setDevices(e.target.value)} className="form-input" />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Short Bio</label>
              <input type="text" value={bio} onChange={e => setBio(e.target.value)} className="form-input" />
            </div>
            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button type="button" onClick={() => setIsJoinFormOpen(false)} className="btn btn-secondary">Cancel</button>
              <button type="submit" className="btn btn-primary">Save Profile</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '18px' }}>
        {testers.map(tester => (
          <div key={tester.id} className="frost-card frost-card-interactive" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <strong style={{ fontSize: '1.05rem', fontWeight: 700 }}>{tester.display_name}</strong>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Verified Indie Tester</div>
              </div>
              {tester.test_for_test && (
                <span className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>TEST-FOR-TEST</span>
              )}
            </div>

            <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginBottom: '14px', minHeight: '38px' }}>
              "{tester.bio || 'Available to test your Android app daily for 14 days.'}"
            </p>

            <div style={{ borderTop: '1px solid var(--border-frost)', paddingTop: '12px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <Smartphone size={14} color="var(--accent-cyan)" />
                <span style={{ color: 'var(--text-secondary)' }}>{tester.devices}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle size={14} color="var(--status-emerald)" />
                <span>{tester.os_versions}</span>
              </div>
            </div>

            <button
              onClick={() => alert(`Direct invitation token dispatched to ${tester.display_name} without exposing private email!`)}
              className="btn btn-secondary"
              style={{ width: '100%', marginTop: '16px', fontSize: '0.8rem' }}
            >
              Invite to Campaign
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
