import type { DeletionMetadata } from "./common";
import type { WorldDate } from "./world-date";

export type ArticleCategory =
  | "player-character"
  | "npc"
  | "location"
  | "organization"
  | "quest"
  | "item"
  | "session-log"
  | "lore"
  | "miscellaneous";

export type ArticleVisibility = "shared" | "gm-only";

export type QuestStatus =
  "not-started" | "in-progress" | "completed" | "failed" | "abandoned";

export interface BaseArticle {
  id: string;
  campaignId: string;
  category: ArticleCategory;
  title: string;
  summary: string;
  content: string;
  imageId?: string;
  tags: string[];
  visibility: ArticleVisibility;
  createdBy: string;
  createdAt: string;
  updatedBy: string;
  updatedAt: string;
  deletion: DeletionMetadata | null;
}

export interface NpcArticle extends BaseArticle {
  category: "npc";
  ancestry?: string;
  occupation?: string;
  status?: string;
  locationId?: string;
  organizationIds?: string[];
}

export interface QuestArticle extends BaseArticle {
  category: "quest";
  status: QuestStatus;
  questGiverId?: string;
  locationIds?: string[];
  deadline?: WorldDate;
}

export interface PlayerCharacterArticle extends BaseArticle {
  category: "player-character";
  playerId?: string;
  ancestry?: string;
  classOrProfession?: string;
  status?: string;
  organizationIds?: string[];
}

export interface LocationArticle extends BaseArticle {
  category: "location";
  locationType?: string;
  parentLocationId?: string;
  organizationIds?: string[];
}

export interface OrganizationArticle extends BaseArticle {
  category: "organization";
  organizationType?: string;
  leaderIds?: string[];
  headquartersId?: string;
  status?: string;
}

export interface ItemArticle extends BaseArticle {
  category: "item";
  itemType?: string;
  holderId?: string;
  origin?: string;
  status?: string;
}

export interface SessionLogArticle extends BaseArticle {
  category: "session-log";
  sessionNumber: number;
  realWorldDate?: string;
  worldStartDate?: WorldDate;
  worldEndDate?: WorldDate;
  participantIds?: string[];
}

export interface LoreArticle extends BaseArticle {
  category: "lore";
  loreType?: string;
  locationIds?: string[];
  organizationIds?: string[];
}

export interface MiscellaneousArticle extends BaseArticle {
  category: "miscellaneous";
}

export type Article =
  | PlayerCharacterArticle
  | NpcArticle
  | LocationArticle
  | OrganizationArticle
  | QuestArticle
  | ItemArticle
  | SessionLogArticle
  | LoreArticle
  | MiscellaneousArticle;
