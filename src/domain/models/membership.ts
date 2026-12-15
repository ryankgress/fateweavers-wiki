export type CampaignRole = "gm" | "player";

export interface CampaignMembership {
  userId: string;
  campaignId: string;
  role: CampaignRole;
  joinedAt: string;
}
