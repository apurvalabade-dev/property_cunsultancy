export type UserRole = 'ADMIN' | 'AGENT';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

export type PropertyType = 'APARTMENT' | 'VILLA' | 'PLOT' | 'COMMERCIAL' | 'HOUSE';
export type PropertyStatus = 'AVAILABLE' | 'SOLD' | 'RENTED';
export type ClientType = 'BUYER' | 'SELLER';
export type InquiryStatus = 'NEW' | 'FOLLOW_UP' | 'CLOSED';
export type VisitStatus = 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
export type DealStatus = 'IN_PROGRESS' | 'CLOSED' | 'CANCELLED';
export type PaymentStatus = 'PENDING' | 'PAID';

export interface PropertyImage {
  id: number;
  imageUrl: string;
  isPrimary: boolean;
  uploadedAt: string;
}

export interface Property {
  id: number;
  title: string;
  description: string;
  type: PropertyType;
  price: number;
  city: string;
  locality: string;
  areaSqft: number;
  bedrooms: number;
  bathrooms: number;
  status: PropertyStatus;
  agentId: string;
  images: PropertyImage[];
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  clientType: ClientType;
  preferredCity: string;
  preferredPropertyType: string;
  budgetMin: number;
  budgetMax: number;
  notes: string;
  agentId: string;
  createdAt: string;
}

export interface Inquiry {
  id: number;
  propertyId: number;
  propertyTitle: string;
  propertyCity: string;
  clientId: number;
  clientName: string;
  clientPhone: string;
  agentId: string;
  message: string;
  status: InquiryStatus;
  followUpDate: string;
  followUpNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteVisit {
  id: number;
  propertyId: number;
  propertyTitle: string;
  clientId: number;
  clientName: string;
  agentId: string;
  visitDate: string;
  visitTime: string;
  status: VisitStatus;
  notes: string;
  createdAt: string;
}

export interface Commission {
  id: number;
  dealId: number;
  agentId: string;
  commissionRate: number;
  commissionAmount: number;
  paidStatus: PaymentStatus;
  createdAt: string;
}

export interface Deal {
  id: number;
  propertyId: number;
  propertyTitle: string;
  clientId: number;
  clientName: string;
  agentId: string;
  finalPrice: number;
  dealDate: string;
  status: DealStatus;
  notes: string;
  commission: Commission;
  createdAt: string;
}

export interface AdminDashboard {
  totalProperties: number;
  availableProperties: number;
  soldProperties: number;
  rentedProperties: number;
  totalClients: number;
  totalBuyers: number;
  totalSellers: number;
  activeInquiries: number;
  closedInquiries: number;
  visitsThisMonth: number;
  totalDeals: number;
  closedDeals: number;
  cancelledDeals: number;
  totalRevenue: number;
  totalCommissionPaid: number;
}

export interface AgentDashboard {
  myProperties: number;
  myClients: number;
  myActiveInquiries: number;
  myClosedInquiries: number;
  myVisitsThisMonth: number;
  myTotalDeals: number;
  myClosedDeals: number;
  myRevenue: number;
  myCommissionEarned: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
