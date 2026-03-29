"use client";

import AudienceForm from "@/components/audiences/AudienceForm";

const emptyAudience: {
  id: number;
  name: string;
  description: string;
  customerCount: number;
  campaignsSent: number;
  growthRate: number;
  lastCampaign: string;
  status: "active" | "inactive" | "draft";
  engagementRate: number;
  type: "custom" | "predefined";
} = {
  id: 0,
  name: "",
  description: "",
  customerCount: 0,
  campaignsSent: 0,
  growthRate: 0,
  lastCampaign: "",
  status: "draft",
  engagementRate: 0,
  type: "custom",
};

export default function NewAudiencePage() {
  return <AudienceForm mode="create" initialData={emptyAudience} />;
}
