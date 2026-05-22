export type PropertyType = "HDB" | "Condo" | "Landed" | "Commercial";
export type UserRole = "homeowner" | "id" | "admin";
export type RequestStatus = "draft" | "active" | "shortlisted" | "accepted" | "completed" | "closed";
export type QuoteStatus = "submitted" | "shortlisted" | "accepted" | "rejected";
export type IDStatus = "pending" | "approved" | "suspended";

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  phone?: string;
  createdAt: string;
}

export interface HomeownerProfile {
  userId: string;
  partnerId?: string;
  partnerEmail?: string;
  partnerName?: string;
}

export interface IDProfile {
  userId: string;
  companyName: string;
  uen: string;
  yearsExperience: number;
  projectsCompleted: number;
  rating: number;
  reviewCount: number;
  specialties: string[];
  certifications: string[];
  portfolioUrls: string[];
  bio: string;
  status: IDStatus;
  joinedAt: string;
}

export interface RenovationRequest {
  id: string;
  anonymousId: string;
  homeownerId: string;
  propertyType: PropertyType;
  propertySize: number;
  budgetMin: number;
  budgetMax: number;
  preferredStyles: string[];
  renovationScope: string[];
  timeline: string;
  specialRequirements: string;
  floorPlanUrls: string[];
  status: RequestStatus;
  quotesCount: number;
  shortlistedIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Quote {
  id: string;
  requestId: string;
  idProfileId: string;
  idCompanyName: string;
  idRating: number;
  idReviewCount: number;
  totalPrice: number;
  timelineWeeks: number;
  designStyle: string;
  conceptDescription: string;
  includedWorks: string[];
  exclusions: string[];
  warrantyMonths: number;
  moodboardUrls: string[];
  packageDetails: PackageDetail[];
  status: QuoteStatus;
  submittedAt: string;
  homeownerNote?: string;
  partnerNote?: string;
}

export interface PackageDetail {
  category: string;
  items: string[];
  price: number;
}

export interface ChatMessage {
  id: string;
  requestId: string;
  senderId: string;
  senderType: "homeowner" | "partner" | "id";
  senderAlias: string;
  content: string;
  flagged: boolean;
  flagReason?: string;
  sentAt: string;
  isSystem?: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: "new_quote" | "message" | "shortlisted" | "accepted" | "system";
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  linkTo?: string;
}
