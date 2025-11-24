export type InspectionStatus = 'pending' | 'ok' | 'attention' | 'critical';

export interface InspectionItem {
  id: string;
  label: string;
  description?: string; // Technical guidance
  status: InspectionStatus;
  notes: string;
}

export interface InspectionCategory {
  id: string;
  title: string;
  icon: string; // Icon name reference
  items: InspectionItem[];
}

export interface VehicleData {
  plate: string;
  vin: string;
  make: string;
  model: string;
  year: string;
  odometer: string;
  clientName: string;
}

export enum ReportType {
    TECHNICAL = 'TECHNICAL',
    CLIENT_FRIENDLY = 'CLIENT_FRIENDLY'
}