export type UserRole = 'FREE' | 'PRO' | 'ADVISORY' | 'ADMIN';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  dossierViewsCount: number;
  onboardingCompleted: boolean;
  investmentProfile?: {
    objective: string;
    ticket: string;
    region: string;
  };
  createdAt: string;
}

export interface Property {
  id: string;
  title: string;
  type: string;
  address: string;
  city: string;
  state: string;
  imageUrl: string;
  processNumber: string;
  court: string;
  startingBid: number;
  marketValue: number;
  auctionEndDate: string;
  status: 'OPEN' | 'CLOSED' | 'ANALYZED';
  strategicScore: number;
  sourceUrl?: string; // For automation tracking
  createdAt?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  entity: string;
  entityId?: string;
  userId?: string;
  details: any;
  timestamp: any;
  status: 'SUCCESS' | 'ERROR' | 'WARNING';
}

export interface Dossier {
  id: string;
  propertyId: string;
  summary: string;
  strategicScore: number;
  viabilityLabel: 'ALTO_RISCO' | 'ATENCAO' | 'VIAVEL' | 'ALTO_POTENCIAL';
  recommendedMaxBid: number;
  recommendationText: string;
  legalAnalysis: {
    nature: string;
    plaintiff: string;
    defendant: string;
    liens: string[];
    debts: string[];
    vacancyFeasibility: string;
  };
  riskAnalysis: {
    legal: number;
    occupancy: number;
    financial: number;
    overall: number;
  };
}
