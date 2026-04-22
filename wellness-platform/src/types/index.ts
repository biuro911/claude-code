export type ServiceCategory =
  | 'fitness'
  | 'mental_health'
  | 'nutrition'
  | 'medical'
  | 'sport'
  | 'spa'
  | 'education';

export type PricingModel = 'per_employee' | 'points' | 'tiered';

export interface WellnessService {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  monthlyPrice: number;
  pointsCost: number;
  provider: string;
  logo: string;
  popular: boolean;
  features: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  monthlyBudget: number;
  pointsAllocation: number;
  color: string;
  description: string;
  recommendedFor: string;
}

export interface CompanyConfig {
  id: string;
  name: string;
  logo: string;
  employeeCount: number;
  pricingModel: PricingModel;
  budgetPerEmployee: number;
  pointsPerEmployee: number;
  enabledCategories: ServiceCategory[];
  selectedTier?: string;
  allowEmployeeChoice: boolean;
  mandatoryServices: string[];
}

export interface EmployeeProfile {
  id: string;
  name: string;
  email: string;
  department: string;
  companyId: string;
  selectedServices: string[];
  totalSpent: number;
  pointsUsed: number;
  tier: string;
}

export type AppView = 'landing' | 'admin' | 'employee' | 'pricing' | 'catalog';
