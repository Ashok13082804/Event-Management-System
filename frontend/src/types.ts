export interface User {
  id: number;
  email: string;
  full_name: string;
  role: string;
  department?: string;
  college?: string;
  avatar_url?: string;
  skills?: string;
  experience?: string;
  achievements?: string;
  ai_score: number;
}

export interface EventItem {
  id: number;
  title: string;
  description?: string;
  category: string;
  subcategory?: string;
  start_time: string;
  end_time: string;
  venue_id?: number;
  organizer_id?: number;
  organizer_name?: string;
  capacity: number;
  status: string;
  priority: string;
  visibility: string;
  poster_url?: string;
  gallery_json?: string[];
  schedule_json?: any[];
  budget_json?: any;
  created_at: string;
}

export interface RegistrationItem {
  id: number;
  event_id: number;
  user_id: number;
  status: string;
  ticket_code: string;
  qr_code_url?: string;
  seat_number?: string;
  checked_in: boolean;
  check_in_time?: string;
  registered_at: string;
}

export interface VenueItem {
  id: number;
  name: string;
  building?: string;
  room_number?: string;
  capacity: number;
  equipment_json?: string[];
  seating_layout_json?: any;
  available: boolean;
}

export interface SponsorItem {
  id: number;
  event_id: number;
  name: string;
  package_tier: string;
  amount: number;
  contract_status: string;
}

export interface CertificateItem {
  id: number;
  certificate_number: string;
  event_title: string;
  recipient_name: string;
  issue_date: string;
  digital_signature: string;
}

export interface RAGDocumentItem {
  id: number;
  title: string;
  filename: string;
  file_path: string;
  document_type: string;
  uploaded_at: string;
}

export interface AuditLogItem {
  id: number;
  user_email?: string;
  action: string;
  details?: string;
  timestamp: string;
}
