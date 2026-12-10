import React, { useState, useEffect } from 'react';
import { Check, Download } from 'lucide-react';
import { api } from '../services/api';
import type { CheckInMatrix } from '../types';

export const CheckinMatrixView: React.FC = () => {
  const [matrix, setMatrix] = useState<CheckInMatrix | null>(null);

  useEffect(() => {
    api.getCheckinMatrix('camp-1').then(setMatrix);
  }, []);

  if (!matrix) return <div style={{ padding: '60px', textAlign: 'center' }}>Loading matrix...</div>;

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '24px 20px 80px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Continuous 14-Day Check-in Grid
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '2px' }}>
            Detailed audit log of daily self-reported sessions per tester. Required proof for Google Play closed testing compliance.
          </p>
        </div>

        <button 
          onClick={() => window.open('http://localhost:8001/api/campaigns/camp-1/report/csv', '_blank')} 
          className="craft-btn craft-btn-secondary"
        >
          <Download size={14} /> Download Matrix CSV
        </button>
      </div>

      <div className="craft-card" style={{ padding: '20px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-medium)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '10px 14px', width: '220px' }}>Tester</th>
              {matrix.days.map(d => (
                <th key={d.day_number} style={{ padding: '10px 4px', textAlign: 'center', fontSize: '0.725rem' }}>
                  {d.label}
                </th>
              ))}
              <th style={{ padding: '10px 14px', textAlign: 'center', width: '80px' }}>Streak</th>
              <th style={{ padding: '10px 14px', textAlign: 'right', width: '90px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {matrix.testers.map(t => {
              const isCompliant = t.total_checkins >= 3;
              return (
                <tr key={t.member_id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ fontWeight: 600 }}>{t.display_name}</div>
                    <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{t.email}</div>
                  </td>
                  {matrix.days.map(d => {
                    const checked = t.checkin_map[d.date_str];
                    return (
                      <td key={d.day_number} style={{ padding: '12px 4px', textAlign: 'center' }}>
                        <div style={{
                          width: '22px', height: '22px', margin: '0 auto', borderRadius: '4px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: checked ? 'var(--status-emerald-bg)' : 'var(--bg-subtle)',
                          border: checked ? '1px solid var(--status-emerald-border)' : '1px solid var(--border-subtle)'
                        }}>
                          {checked && <Check size={13} color="var(--status-emerald)" strokeWidth={3} />}
                        </div>
                      </td>
                    );
                  })}
                  <td style={{ padding: '12px 14px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                    {t.total_checkins}d
                  </td>
                  <td style={{ padding: '12px 14px', textAlign: 'right' }}>
                    <span className={`craft-pill ${isCompliant ? 'craft-pill-emerald' : 'craft-pill-amber'}`}>
                      <span className="dot" /> {isCompliant ? 'Healthy' : 'Nudge'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};
