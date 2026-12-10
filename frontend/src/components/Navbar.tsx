import React from 'react';
import { Shield, Layers, Users, Smartphone, Plus, Sun, Moon, Share2, FileCheck } from 'lucide-react';

interface NavbarProps {
  currentView: 'dashboard' | 'matrix' | 'community' | 'share' | 'tester-portal';
  onNavigate: (view: 'dashboard' | 'matrix' | 'community' | 'share' | 'tester-portal') => void;
  onOpenNewCampaign: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenNewCampaign,
  theme,
  onToggleTheme
}) => {
  return (
    <header style={{ 
      height: '56px', 
      background: 'var(--bg-surface)', 
      borderBottom: '1px solid var(--border-subtle)', 
      position: 'sticky', 
      top: 0, 
      zIndex: 50,
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{ maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Left: Brand & Active Context */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div 
            onClick={() => onNavigate('dashboard')} 
            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
          >
            <div style={{
              width: '28px', height: '28px', borderRadius: '6px',
              background: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Shield size={16} color="#090D14" strokeWidth={2.5} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.02em' }}>TestRail</span>
              <span className="mono-tag" style={{ fontSize: '0.65rem' }}>v1.0</span>
            </div>
          </div>

          <div style={{ height: '18px', width: '1px', background: 'var(--border-medium)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--text-muted)' }}>App:</span>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>ZipShift 64</span>
            <span className="craft-pill craft-pill-emerald" style={{ padding: '1px 6px', fontSize: '0.65rem' }}>
              <span className="dot" /> 20/20 Testers
            </span>
          </div>
        </div>

        {/* Center: Tactile Segmented Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-subtle)', padding: '3px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
          <button
            onClick={() => onNavigate('dashboard')}
            className="craft-btn"
            style={{
              padding: '6px 12px',
              fontSize: '0.775rem',
              background: currentView === 'dashboard' ? 'var(--bg-surface-elevated)' : 'transparent',
              color: currentView === 'dashboard' ? 'var(--text-primary)' : 'var(--text-muted)',
              border: currentView === 'dashboard' ? '1px solid var(--border-medium)' : '1px solid transparent'
            }}
          >
            <Layers size={14} /> Overview
          </button>

          <button
            onClick={() => onNavigate('matrix')}
            className="craft-btn"
            style={{
              padding: '6px 12px',
              fontSize: '0.775rem',
              background: currentView === 'matrix' ? 'var(--bg-surface-elevated)' : 'transparent',
              color: currentView === 'matrix' ? 'var(--text-primary)' : 'var(--text-muted)',
              border: currentView === 'matrix' ? '1px solid var(--border-medium)' : '1px solid transparent'
            }}
          >
            <FileCheck size={14} /> 14-Day Matrix
          </button>

          <button
            onClick={() => onNavigate('share')}
            className="craft-btn"
            style={{
              padding: '6px 12px',
              fontSize: '0.775rem',
              background: currentView === 'share' ? 'var(--bg-surface-elevated)' : 'transparent',
              color: currentView === 'share' ? 'var(--text-primary)' : 'var(--text-muted)',
              border: currentView === 'share' ? '1px solid var(--border-medium)' : '1px solid transparent'
            }}
          >
            <Share2 size={14} /> Recruitment Kit
          </button>

          <button
            onClick={() => onNavigate('community')}
            className="craft-btn"
            style={{
              padding: '6px 12px',
              fontSize: '0.775rem',
              background: currentView === 'community' ? 'var(--bg-surface-elevated)' : 'transparent',
              color: currentView === 'community' ? 'var(--text-primary)' : 'var(--text-muted)',
              border: currentView === 'community' ? '1px solid var(--border-medium)' : '1px solid transparent'
            }}
          >
            <Users size={14} /> Community Testers
          </button>

          <button
            onClick={() => onNavigate('tester-portal')}
            className="craft-btn"
            style={{
              padding: '6px 12px',
              fontSize: '0.775rem',
              background: currentView === 'tester-portal' ? 'var(--accent-cyan-bg)' : 'transparent',
              color: currentView === 'tester-portal' ? 'var(--accent-cyan)' : 'var(--text-muted)',
              border: currentView === 'tester-portal' ? '1px solid var(--accent-cyan-border)' : '1px solid transparent'
            }}
          >
            <Smartphone size={14} /> Tester Experience
          </button>
        </nav>

        {/* Right: Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button 
            onClick={onToggleTheme} 
            className="craft-btn craft-btn-secondary" 
            style={{ padding: '6px 9px' }}
            title="Toggle Light/Dark Theme"
          >
            {theme === 'dark' ? <Sun size={15} color="#FBBF24" /> : <Moon size={15} color="#6366F1" />}
          </button>

          <button 
            onClick={onOpenNewCampaign} 
            className="craft-btn craft-btn-primary"
            style={{ padding: '6px 13px' }}
          >
            <Plus size={15} /> New Campaign
          </button>
        </div>

      </div>
    </header>
  );
};
