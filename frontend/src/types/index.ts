export interface Application {
  id: string;
  name: string;
  description?: string;
  icon_url?: string;
  platform: 'android' | 'ios' | 'web';
  package_name: string;
  testing_url: string;
  created_at: string;
}

export interface Campaign {
  id: string;
  application_id: string;
  creator_id: string;
  name: string;
  template_type: string;
  target_testers: number;
  duration_days: number;
  start_date: string;
  end_date?: string;
  instructions?: string;
  status: 'draft' | 'recruiting' | 'active' | 'completed';
  reminder_frequency: string;
  created_at: string;
  application?: Application;
  total_invitations?: number;
  accepted_testers?: number;
  checkins_today?: number;
}

export interface TesterInvitation {
  id: string;
  campaign_id: string;
  email: string;
  token: string;
  display_name?: string;
  status: 'pending' | 'accepted' | 'declined' | 'revoked';
  invited_at: string;
  last_reminder_sent?: string;
  streak_count: number;
  checked_in_today: boolean;
}

export interface DayHeader {
  day_number: number;
  date_str: string;
  label: string;
}

export interface CheckInMatrixTester {
  member_id: string;
  email: string;
  display_name: string;
  total_checkins: number;
  checkin_map: Record<string, boolean>;
}

export interface CheckInMatrix {
  duration_days: number;
  days: DayHeader[];
  testers: CheckInMatrixTester[];
}

export interface Issue {
  id: string;
  campaign_id: string;
  reporter_email: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  issue_type: 'bug' | 'feedback' | 'suggestion';
  device_model?: string;
  os_version?: string;
  status: 'new' | 'investigating' | 'resolved' | 'closed';
  created_at: string;
}

export interface Message {
  id: string;
  campaign_id: string;
  sender_email: string;
  sender_name: string;
  is_developer: boolean;
  recipient_email?: string;
  content: string;
  created_at: string;
}

export interface CommunityTester {
  id: string;
  display_name: string;
  email: string;
  devices: string;
  os_versions: string;
  is_available: boolean;
  test_for_test: boolean;
  bio?: string;
  joined_at: string;
}

export interface PublicTesterPortalData {
  token: string;
  email: string;
  status: string;
  campaign_id: string;
  campaign_name: string;
  app_name: string;
  app_icon?: string;
  platform: string;
  package_name: string;
  testing_url: string;
  instructions?: string;
  duration_days: number;
  target_testers: number;
  has_accepted: boolean;
  checked_in_today: boolean;
  streak_count: number;
  total_checkins: number;
}
