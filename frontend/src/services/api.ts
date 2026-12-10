import type {
  Application, Campaign, TesterInvitation,
  CheckInMatrix, Issue, Message, CommunityTester, PublicTesterPortalData,
  DayHeader, CheckInMatrixTester
} from '../types';

const API_BASE = 'http://localhost:8001/api';

let mockApplications: Application[] = [
  {
    id: 'app-1',
    name: 'ZipShift 64',
    description: 'Direct high-speed streaming ZIP extraction and archive manager',
    icon_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    platform: 'android',
    package_name: 'com.diya.zipshift',
    testing_url: 'https://play.google.com/apps/testing/com.diya.zipshift',
    created_at: new Date().toISOString()
  }
];

let mockCampaigns: Campaign[] = [
  {
    id: 'camp-1',
    application_id: 'app-1',
    creator_id: 'dev-1',
    name: 'Google Play 20-Tester Closed Testing',
    template_type: 'google_play_closed',
    target_testers: 20,
    duration_days: 14,
    start_date: new Date(Date.now() - 4 * 86400000).toISOString(),
    instructions: 'Please install from the Google Play testing link. Open the app for 1-2 minutes daily, explore ZIP streaming, and tap Daily Check-in here.',
    status: 'active',
    reminder_frequency: 'daily',
    created_at: new Date(Date.now() - 4 * 86400000).toISOString(),
    application: mockApplications[0],
    total_invitations: 22,
    accepted_testers: 20,
    checkins_today: 17
  }
];

let mockTesters: TesterInvitation[] = [
  { id: 't-1', campaign_id: 'camp-1', email: 'alex.dev@gmail.com', token: 'demo-token-1', display_name: 'Alex Developer', status: 'accepted', invited_at: new Date().toISOString(), streak_count: 4, checked_in_today: true },
  { id: 't-2', campaign_id: 'camp-1', email: 'samantha.tester@yahoo.com', token: 'demo-token-2', display_name: 'Samantha T.', status: 'accepted', invited_at: new Date().toISOString(), streak_count: 4, checked_in_today: true },
  { id: 't-3', campaign_id: 'camp-1', email: 'vikram.android@gmail.com', token: 'demo-token-3', display_name: 'Vikram A.', status: 'accepted', invited_at: new Date().toISOString(), streak_count: 3, checked_in_today: false },
  { id: 't-4', campaign_id: 'camp-1', email: 'sarah.k@outlook.com', token: 'demo-token-4', display_name: 'Sarah K.', status: 'accepted', invited_at: new Date().toISOString(), streak_count: 4, checked_in_today: true },
  { id: 't-5', campaign_id: 'camp-1', email: 'chen.beta@gmail.com', token: 'demo-token-5', display_name: 'Chen W.', status: 'pending', invited_at: new Date().toISOString(), streak_count: 0, checked_in_today: false }
];

let mockIssues: Issue[] = [
  {
    id: 'iss-1',
    campaign_id: 'camp-1',
    reporter_email: 'alex.dev@gmail.com',
    title: 'Archive progress bar flickers during 1GB file extract',
    description: 'When extracting a multi-part ZIP, the progress text jumps from 45% to 52% and flickers briefly on Pixel 8 Pro.',
    severity: 'medium',
    issue_type: 'bug',
    device_model: 'Google Pixel 8 Pro',
    os_version: 'Android 14',
    status: 'investigating',
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'iss-2',
    campaign_id: 'camp-1',
    reporter_email: 'samantha.tester@yahoo.com',
    title: 'Dark mode contrast is crisp and smooth',
    description: 'Love the new dark slate palette. Buttons are very easy to tap on smaller screens.',
    severity: 'low',
    issue_type: 'feedback',
    device_model: 'Samsung Galaxy S23',
    os_version: 'Android 14',
    status: 'resolved',
    created_at: new Date(Date.now() - 2 * 86400000).toISOString()
  }
];

let mockMessages: Message[] = [
  {
    id: 'msg-1',
    campaign_id: 'camp-1',
    sender_email: 'developer@example.com',
    sender_name: 'Developer (You)',
    is_developer: true,
    content: 'Welcome everyone! We have just uploaded build 1.0.1+3 to Google Play. Please update and confirm your daily check-in!',
    created_at: new Date(Date.now() - 3 * 86400000).toISOString()
  },
  {
    id: 'msg-2',
    campaign_id: 'camp-1',
    sender_email: 'sarah.k@outlook.com',
    sender_name: 'Sarah K.',
    is_developer: false,
    content: 'Just updated and tested on Moto G84. Works like a charm!',
    created_at: new Date(Date.now() - 86400000).toISOString()
  }
];

export const api = {
  async getApplications(): Promise<Application[]> {
    try {
      const res = await fetch(`${API_BASE}/applications/`);
      if (res.ok) return await res.json();
    } catch {}
    return mockApplications;
  },

  async createApplication(data: Partial<Application>): Promise<Application> {
    try {
      const res = await fetch(`${API_BASE}/applications/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    } catch {}
    const newApp: Application = {
      id: 'app-' + Date.now(),
      name: data.name || 'New App',
      description: data.description,
      icon_url: data.icon_url,
      platform: data.platform || 'android',
      package_name: data.package_name || 'com.example.app',
      testing_url: data.testing_url || 'https://play.google.com/apps/testing',
      created_at: new Date().toISOString()
    };
    mockApplications.push(newApp);
    return newApp;
  },

  async getCampaigns(): Promise<Campaign[]> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/`);
      if (res.ok) return await res.json();
    } catch {}
    return mockCampaigns;
  },

  async createCampaign(data: Partial<Campaign>): Promise<Campaign> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    } catch {}
    const newCamp: Campaign = {
      id: 'camp-' + Date.now(),
      application_id: data.application_id || mockApplications[0].id,
      creator_id: 'dev-1',
      name: data.name || 'Closed Testing Campaign',
      template_type: data.template_type || 'google_play_closed',
      target_testers: data.target_testers || 20,
      duration_days: data.duration_days || 14,
      start_date: new Date().toISOString(),
      instructions: data.instructions,
      status: 'active',
      reminder_frequency: 'daily',
      created_at: new Date().toISOString(),
      application: mockApplications.find(a => a.id === data.application_id) || mockApplications[0],
      total_invitations: 0,
      accepted_testers: 0,
      checkins_today: 0
    };
    mockCampaigns.unshift(newCamp);
    return newCamp;
  },

  async getTesters(campaignId: string): Promise<TesterInvitation[]> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/${campaignId}/testers/`);
      if (res.ok) return await res.json();
    } catch {}
    return mockTesters;
  },

  async inviteSingleTester(campaignId: string, email: string, displayName?: string): Promise<TesterInvitation> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/${campaignId}/testers/single`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, display_name: displayName })
      });
      if (res.ok) return await res.json();
    } catch {}
    const newTester: TesterInvitation = {
      id: 't-' + Date.now(),
      campaign_id: campaignId,
      email,
      token: 'tok-' + Math.random().toString(36).substring(7),
      display_name: displayName || email.split('@')[0],
      status: 'pending',
      invited_at: new Date().toISOString(),
      streak_count: 0,
      checked_in_today: false
    };
    mockTesters.push(newTester);
    return newTester;
  },

  async inviteBulkTesters(campaignId: string, emailsText: string): Promise<{ added: number; skipped: number }> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/${campaignId}/testers/bulk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emails_text: emailsText })
      });
      if (res.ok) return await res.json();
    } catch {}
    const emails = emailsText.split(/[,\n\s]+/).filter(e => e.includes('@'));
    emails.forEach(email => {
      mockTesters.push({
        id: 't-' + Math.random().toString(36).substring(7),
        campaign_id: campaignId,
        email: email.trim(),
        token: 'tok-' + Math.random().toString(36).substring(7),
        display_name: email.split('@')[0],
        status: 'pending',
        invited_at: new Date().toISOString(),
        streak_count: 0,
        checked_in_today: false
      });
    });
    return { added: emails.length, skipped: 0 };
  },

  async resendInvite(campaignId: string, invitationId: string): Promise<void> {
    try {
      await fetch(`${API_BASE}/campaigns/${campaignId}/testers/${invitationId}/resend`, { method: 'POST' });
    } catch {}
  },

  async revokeInvite(campaignId: string, invitationId: string): Promise<void> {
    try {
      await fetch(`${API_BASE}/campaigns/${campaignId}/testers/${invitationId}`, { method: 'DELETE' });
    } catch {}
    mockTesters = mockTesters.filter(t => t.id !== invitationId);
  },

  async getCheckinMatrix(campaignId: string): Promise<CheckInMatrix> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/${campaignId}/checkins/matrix`);
      if (res.ok) return await res.json();
    } catch {}

    const days: DayHeader[] = Array.from({ length: 14 }, (_, i) => ({
      day_number: i + 1,
      date_str: `Day ${i + 1}`,
      label: `D${i + 1}`
    }));

    const testers: CheckInMatrixTester[] = mockTesters.filter(t => t.status === 'accepted').map(t => {
      const checkin_map: Record<string, boolean> = {};
      days.forEach((d, idx) => {
        checkin_map[d.date_str] = idx < t.streak_count;
      });
      return {
        member_id: t.id,
        email: t.email,
        display_name: t.display_name || t.email.split('@')[0],
        total_checkins: t.streak_count,
        checkin_map
      };
    });

    return { duration_days: 14, days, testers };
  },

  async getIssues(campaignId: string): Promise<Issue[]> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/${campaignId}/feedback/`);
      if (res.ok) return await res.json();
    } catch {}
    return mockIssues;
  },

  async createIssue(campaignId: string, data: Partial<Issue>): Promise<Issue> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/${campaignId}/feedback/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    } catch {}
    const newIssue: Issue = {
      id: 'iss-' + Date.now(),
      campaign_id: campaignId,
      reporter_email: 'tester@example.com',
      title: data.title || 'New feedback',
      description: data.description || '',
      severity: data.severity || 'medium',
      issue_type: data.issue_type || 'bug',
      device_model: data.device_model || 'Android Device',
      os_version: data.os_version || 'Android 14',
      status: 'new',
      created_at: new Date().toISOString()
    };
    mockIssues.unshift(newIssue);
    return newIssue;
  },

  async getMessages(campaignId: string): Promise<Message[]> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/${campaignId}/messages/`);
      if (res.ok) return await res.json();
    } catch {}
    return mockMessages;
  },

  async sendMessage(campaignId: string, content: string, recipientEmail?: string): Promise<Message> {
    try {
      const res = await fetch(`${API_BASE}/campaigns/${campaignId}/messages/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, recipient_email: recipientEmail })
      });
      if (res.ok) return await res.json();
    } catch {}
    const newMsg: Message = {
      id: 'msg-' + Date.now(),
      campaign_id: campaignId,
      sender_email: 'developer@example.com',
      sender_name: 'Developer (You)',
      is_developer: true,
      recipient_email: recipientEmail,
      content,
      created_at: new Date().toISOString()
    };
    mockMessages.push(newMsg);
    return newMsg;
  },

  async getCommunityTesters(deviceFilter?: string): Promise<CommunityTester[]> {
    try {
      const q = deviceFilter ? `?device_filter=${encodeURIComponent(deviceFilter)}` : '';
      const res = await fetch(`${API_BASE}/community/testers${q}`);
      if (res.ok) return await res.json();
    } catch {}
    return [
      { id: 'ct-1', display_name: 'Alex R.', email: 'alex.r.tester@gmail.com', devices: 'Google Pixel 8, Samsung S23', os_versions: 'Android 14, Android 13', is_available: true, test_for_test: true, bio: 'Android indie dev. Happy to test for test!', joined_at: new Date().toISOString() },
      { id: 'ct-2', display_name: 'Elena V.', email: 'elena.testing.hub@gmail.com', devices: 'Samsung Galaxy Tab S9, OnePlus 11', os_versions: 'Android 14', is_available: true, test_for_test: true, bio: 'Tablet & phone tester. Reliable daily check-ins.', joined_at: new Date().toISOString() },
      { id: 'ct-3', display_name: 'Priya M.', email: 'priya.testersquad@gmail.com', devices: 'Xiaomi 13 Pro, Moto G84', os_versions: 'Android 13, Android 12', is_available: true, test_for_test: true, bio: 'Testing enthusiast. Looking for closed testing partners.', joined_at: new Date().toISOString() },
      { id: 'ct-4', display_name: 'Liam K.', email: 'liam.k.beta@gmail.com', devices: 'Pixel 7a, Nothing Phone (2)', os_versions: 'Android 14', is_available: true, test_for_test: true, bio: 'Active indie developer. Will test your app daily for 14 days.', joined_at: new Date().toISOString() }
    ];
  },

  async verifyInviteToken(token: string): Promise<PublicTesterPortalData> {
    try {
      const res = await fetch(`${API_BASE}/invite/${token}`);
      if (res.ok) return await res.json();
    } catch {}
    return {
      token,
      email: 'invited.tester@example.com',
      status: 'accepted',
      campaign_id: 'camp-1',
      campaign_name: 'Google Play 20-Tester Closed Testing',
      app_name: 'ZipShift 64',
      app_icon: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      platform: 'android',
      package_name: 'com.diya.zipshift',
      testing_url: 'https://play.google.com/apps/testing/com.diya.zipshift',
      instructions: 'Please install from Google Play testing link. Open the app for 1-2 minutes daily and confirm your check-in.',
      duration_days: 14,
      target_testers: 20,
      has_accepted: true,
      checked_in_today: false,
      streak_count: 5,
      total_checkins: 5
    };
  },

  async submitCheckinViaToken(token: string, note?: string): Promise<{ success: boolean }> {
    try {
      const res = await fetch(`${API_BASE}/invite/${token}/checkin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note })
      });
      if (res.ok) return { success: true };
    } catch {}
    return { success: true };
  }
};
