export type Gender = 'ذكر' | 'أنثى';
export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-' | 'غير معروف';
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type TimeSlot = 'صباحاً' | 'ظهراً' | 'مساءً';

export interface EmergencyContact {
    name: string;
    phone: string;
    relationship?: string;
}

export type IntakeInstruction = 'قبل الأكل' | 'بعد الأكل' | 'لا يوجد تفضيل';

export interface Medication {
    id: string;
    name: string;
    dosage: string;
    timesPerDay: number;
    times: string[]; // e.g. ["08:00", "14:00"]
    instruction?: IntakeInstruction;
    isChronic?: boolean;
    durationDays?: number;
    startDate: string;
    endDate?: string;
    notes?: string;
    takenLog: {
        scheduledTime: string;
        takenAt: string;
        taken: boolean;
    }[];
}

export interface VitalSign {
    id: string;
    date: string;
    bloodPressure: {
        systolic: number;
        diastolic: number;
    };
    weight?: number;
    height?: number;
    glucose?: number;
    glucoseType?: 'صائم' | 'بعد الأكل' | 'عشوائي';
    temperature?: number;
    heartRate?: number;
    notes?: string;
}

export interface Appointment {
    id: string;
    patientId: string;
    type: string;
    specialty: string;
    preferredDate: string;
    preferredTimeSlot: TimeSlot;
    confirmedDateTime?: string;
    symptoms?: string;
    status: AppointmentStatus;
    doctor?: string;
    bookingNumber?: string;
    createdAt: string;
}

export interface LabResult {
    id: string;
    name: string;
    date: string;
    fileType: string;
    url?: string; // In real app, this would be a URL
}

export interface Visit {
    id: string;
    date: string;
    chiefComplaint: string;
    diagnosis: string;
    prescription: string[];
    notes?: string;
    nextAppointment?: string;
}

export interface Patient {
    id: string;
    patientId: string; // 8-digit number for QR/Manual Entry
    name: string;
    nationalId: string;
    dateOfBirth: string;
    gender: Gender;
    phone: string;
    email?: string;
    address?: string;
    bloodType: BloodType;
    emergencyContact: EmergencyContact;
    pin: string; // 4-digit string
    chronicDiseases?: string;
    currentMedicationsText?: string; // From registration form
    allergies?: string;
    profilePhoto?: string; // base64

    // Lists
    medications: Medication[];
    vitalSigns: VitalSign[];
    appointments: Appointment[];
    visits: Visit[];
    labResults: LabResult[];

    createdAt: string;
    lastVisit?: string;
}

export interface Admin {
    email: string;
    password: string; // Plain for demo
}

export interface Database {
    patients: Patient[];
    admin: Admin;
}
