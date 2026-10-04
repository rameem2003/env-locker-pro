export interface TeamType {
  id: string;
  name: string;
  slug: string;
}

export interface ProjectType {
  id: string;
  name: string;
  description: string | null;
  slug: string;
  team_id: string;
  env_store: EnvVariableType[];
}

export interface EnvVariableType {
  id: string;
  value: string;
  project_id: string;
  mode: "DEV" | "PREVIEW" | "PRODUCTION";
}

export interface TeamMemberType {
  id: string;
  user_id: string;
  team_id: string;
  role: "OWNER" | "MEMBER";
  User: {
    id: string;
    name: string;
    email: string;
    image: string | null;
    emailVerified: boolean;
  };
}

export interface SubscriptionType {
  id: string;
  userId: string;
  planType: "FREE" | "PRO" | "ENTERPRISE";
  status: "ACTIVE" | "CANCELED" | "EXPIRED" | "PAST_DUE";
  createdAt: Date;
  expiredAt: Date | null;
  updatedAt: Date;
}
