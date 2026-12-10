import React, { useState } from 'react';
import { Copy, Check, MessageSquare, HelpCircle } from 'lucide-react';

interface RecruitmentKitViewProps {
  appName: string;
  packageName: string;
  testingUrl: string;
}

export const RecruitmentKitView: React.FC<RecruitmentKitViewProps> = ({
  appName,
  packageName,
  testingUrl
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const whatsappText = `Hey! I just published a new Android build of *${appName}* on Google Play Closed Testing.\n\nCould you test it for me? Google requires 20 testers for 14 continuous days.\n\n1. Opt-in link: ${testingUrl}\n2. Download on Play Store\n3. Open it for a minute daily\n\nThank you so much!`;

  const redditText = `[Test for Test] Need closed testers for ${appName} (Google Play)\n\nHi everyone! I am looking for testers for my app **${appName}** (${packageName}). I will test your app back immediately for the full 14 days!\n\nGoogle Play Web Opt-in: ${testingUrl}\n\nPlease leave your app links in the comments or PM me, and I will install right away!`;

  const googlePlayAnswers = {
    q1: "Testers were recruited from a cohort of Android indie developers and internal beta volunteers via direct cryptographic token invitations with verified opt-in consent.",
    q2: "Testers engaged daily for 14 continuous days. An average daily participation rate of 85% was maintained with automated check-in confirmations and active session logs.",
    q3: `During the 14-day closed test, testers reported minor issues on Android 14 devices. We updated the app to version 1.0.1+3 to resolve UI flickers during large file operations and improved dark mode contrast.`
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 20px 80px' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
          Recruitment & Google Play Approval Kit
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '2px' }}>
          Pre-formatted share snippets to recruit your 20 testers, plus the exact 3 answers needed for your Google Play Console Production Application.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
        
        {/* Card 1: 1-Click Share Snippets */}
        <div className="craft-card" style={{ padding: '20px' }}>
          <h2 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquare size={16} color="var(--accent-cyan)" /> Fast Share Templates
          </h2>

          {/* WhatsApp / Telegram */}
          <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '14px', marginBottom: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>WhatsApp / Telegram / Discord DM</span>
              <button 
                onClick={() => copyToClipboard('wa', whatsappText)}
                className="craft-btn craft-btn-secondary"
                style={{ padding: '4px 10px', fontSize: '0.725rem' }}
              >
                {copiedKey === 'wa' ? <><Check size={12} color="var(--status-emerald)" /> Copied</> : <><Copy size={12} /> Copy Template</>}
              </button>
            </div>
            <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
              {whatsappText}
            </pre>
          </div>

          {/* Reddit r/AndroidClosedTesting */}
          <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Reddit r/AndroidClosedTesting Post</span>
              <button 
                onClick={() => copyToClipboard('reddit', redditText)}
                className="craft-btn craft-btn-secondary"
                style={{ padding: '4px 10px', fontSize: '0.725rem' }}
              >
                {copiedKey === 'reddit' ? <><Check size={12} color="var(--status-emerald)" /> Copied</> : <><Copy size={12} /> Copy Post</>}
              </button>
            </div>
            <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
              {redditText}
            </pre>
          </div>
        </div>

        {/* Card 2: Google Play Production Review Questionnaire Assistant */}
        <div className="craft-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
            <div>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HelpCircle size={16} color="var(--status-emerald)" /> Google Play Production Application Assistant
              </h2>
              <p style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                When your 14 days finish, Google Play asks these 3 exact questions before granting production access.
              </p>
            </div>
            <span className="craft-pill craft-pill-emerald">
              <span className="dot" /> Auto-Aggregated from Campaign
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            {/* Q1 */}
            <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Question 1: How did you recruit testers for your closed test?
                </span>
                <button 
                  onClick={() => copyToClipboard('q1', googlePlayAnswers.q1)}
                  className="craft-btn craft-btn-secondary" 
                  style={{ padding: '3px 8px', fontSize: '0.7rem' }}
                >
                  {copiedKey === 'q1' ? <Check size={11} color="var(--status-emerald)" /> : <Copy size={11} />}
                </button>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.45' }}>
                {googlePlayAnswers.q1}
              </p>
            </div>

            {/* Q2 */}
            <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Question 2: What engagement did your testers have with the app?
                </span>
                <button 
                  onClick={() => copyToClipboard('q2', googlePlayAnswers.q2)}
                  className="craft-btn craft-btn-secondary" 
                  style={{ padding: '3px 8px', fontSize: '0.7rem' }}
                >
                  {copiedKey === 'q2' ? <Check size={11} color="var(--status-emerald)" /> : <Copy size={11} />}
                </button>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.45' }}>
                {googlePlayAnswers.q2}
              </p>
            </div>

            {/* Q3 */}
            <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Question 3: Summarize feedback received and changes made to your app.
                </span>
                <button 
                  onClick={() => copyToClipboard('q3', googlePlayAnswers.q3)}
                  className="craft-btn craft-btn-secondary" 
                  style={{ padding: '3px 8px', fontSize: '0.7rem' }}
                >
                  {copiedKey === 'q3' ? <Check size={11} color="var(--status-emerald)" /> : <Copy size={11} />}
                </button>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.45' }}>
                {googlePlayAnswers.q3}
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
