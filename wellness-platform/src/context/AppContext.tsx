import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { AppView, CompanyConfig, EmployeeProfile, ServiceCategory } from '../types';

interface AppContextType {
  view: AppView;
  setView: (v: AppView) => void;
  company: CompanyConfig;
  setCompany: (c: CompanyConfig) => void;
  employee: EmployeeProfile;
  setEmployee: (e: EmployeeProfile) => void;
  toggleEmployeeService: (serviceId: string, cost: number) => void;
  toggleCategory: (cat: ServiceCategory) => void;
}

const defaultCompany: CompanyConfig = {
  id: 'demo-corp',
  name: 'TechCorp Polska',
  logo: '🏢',
  employeeCount: 120,
  pricingModel: 'points',
  budgetPerEmployee: 300,
  pointsPerEmployee: 300,
  enabledCategories: ['fitness', 'mental_health', 'medical', 'nutrition', 'sport', 'spa', 'education'],
  allowEmployeeChoice: true,
  mandatoryServices: ['prywatna_opieka'],
};

const defaultEmployee: EmployeeProfile = {
  id: 'emp-001',
  name: 'Anna Kowalska',
  email: 'anna.kowalska@techcorp.pl',
  department: 'Inżynieria',
  companyId: 'demo-corp',
  selectedServices: ['prywatna_opieka'],
  totalSpent: 160,
  pointsUsed: 160,
  tier: 'standard',
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<AppView>('landing');
  const [company, setCompany] = useState<CompanyConfig>(defaultCompany);
  const [employee, setEmployee] = useState<EmployeeProfile>(defaultEmployee);

  function toggleEmployeeService(serviceId: string, cost: number) {
    setEmployee(prev => {
      const has = prev.selectedServices.includes(serviceId);
      if (has) {
        return {
          ...prev,
          selectedServices: prev.selectedServices.filter(s => s !== serviceId),
          pointsUsed: prev.pointsUsed - cost,
          totalSpent: prev.totalSpent - cost,
        };
      }
      return {
        ...prev,
        selectedServices: [...prev.selectedServices, serviceId],
        pointsUsed: prev.pointsUsed + cost,
        totalSpent: prev.totalSpent + cost,
      };
    });
  }

  function toggleCategory(cat: ServiceCategory) {
    setCompany(prev => {
      const has = prev.enabledCategories.includes(cat);
      return {
        ...prev,
        enabledCategories: has
          ? prev.enabledCategories.filter(c => c !== cat)
          : [...prev.enabledCategories, cat],
      };
    });
  }

  return (
    <AppContext.Provider value={{ view, setView, company, setCompany, employee, setEmployee, toggleEmployeeService, toggleCategory }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
