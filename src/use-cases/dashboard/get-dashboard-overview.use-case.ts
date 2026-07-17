export interface RsvpTimelinePoint {
  label: string;
  count: number;
}

export interface InviteSource {
  label: string;
  count: number;
}

export interface RecentActivityItem {
  userId: string;
  action: string;
  at: string;
}

export interface DashboardOverview {
  invited: number;
  going: number;
  maybe: number;
  revenue: number;
  ticketsSold: number;
  timeline: RsvpTimelinePoint[];
  funnel: { invited: number; viewed: number; going: number; checkedIn: number };
  sources: InviteSource[];
  recentActivity: RecentActivityItem[];
}

/**
 * DATA SOURCE: organizer-only aggregate over an event's RSVPs, views, and invite links
 * OUTPUT: the stats powering the dashboard Overview tab
 * SIDE EFFECTS: none
 */
import { getDashboardData } from "@/services/dashboard.service";

export async function getDashboardOverview(eventId: string): Promise<DashboardOverview> {
  const { overview } = await getDashboardData(eventId);
  return overview;
}
