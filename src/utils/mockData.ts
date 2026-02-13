import { Patient } from '../types';

export const mockPatients: Patient[] = [
    {
        id: 'p1',
        patientId: '10000001',
        name: 'أحمد محمد علي',
        nationalId: '29001011234567',
        dateOfBirth: '1990-01-01',
        gender: 'ذكر',
        phone: '+201001234567',
        email: 'ahmed@example.com',
        address: '12 شارع التحرير، القاهرة',
        bloodType: 'A+',
        emergencyContact: {
            name: 'محمد علي',
            phone: '+201112223334',
            relationship: 'أب'
        },
        pin: '1234',
        chronicDiseases: 'ارتفاع ضغط الدم، السكري',
        currentMedicationsText: 'كونكور 5ملجم، ميتفورمين 1000ملجم',
        allergies: 'بنسلين',
        medications: [
            {
                id: 'm1',
                name: 'Concor',
                dosage: '5mg',
                timesPerDay: 1,
                times: ['08:00'],
                startDate: '2023-01-01',
                takenLog: []
            }
        ],
        vitalSigns: [
            {
                id: 'v1',
                date: '2023-10-01T08:00:00.000Z',
                bloodPressure: { systolic: 130, diastolic: 85 },
                heartRate: 75,
                notes: 'تحت السيطرة'
            },
            {
                id: 'v2',
                date: '2023-10-15T09:30:00.000Z',
                bloodPressure: { systolic: 125, diastolic: 82 },
                heartRate: 72
            }
        ],
        appointments: [],
        visits: [
            {
                id: 'vis1',
                date: '2023-09-15',
                chiefComplaint: 'صداع مستمر',
                diagnosis: 'صداع توتري',
                prescription: ['Panadol Extra'],
                notes: 'راحة لمدة يومين'
            }
        ],
        labResults: [],
        createdAt: '2023-01-01T10:00:00.000Z',
        lastVisit: '2023-09-15T12:00:00.000Z'
    },
    {
        id: 'p2',
        patientId: '10000002',
        name: 'سارة أحمد حسن',
        nationalId: '29505051234567',
        dateOfBirth: '1995-05-05',
        gender: 'أنثى',
        phone: '+201209876543',
        email: 'sara@example.com',
        address: '5 شارع الهرم، الجيزة',
        bloodType: 'O+',
        emergencyContact: {
            name: 'أحمد حسن',
            phone: '+201005556667',
            relationship: 'أب'
        },
        pin: '5678',
        chronicDiseases: 'لا يوجد',
        currentMedicationsText: '',
        allergies: 'لا يوجد',
        medications: [],
        vitalSigns: [],
        appointments: [
            {
                id: 'a1',
                patientId: '10000002',
                type: 'كشف عادي',
                specialty: 'نساء وتوليد',
                preferredDate: '2023-11-20',
                preferredTimeSlot: 'صباحاً',
                status: 'pending',
                createdAt: '2023-11-15T14:00:00.000Z'
            }
        ],
        visits: [],
        labResults: [],
        createdAt: '2023-06-01T09:00:00.000Z'
    },
    {
        id: 'p3',
        patientId: '10000003',
        name: 'محمود إبراهيم',
        nationalId: '28012121234567',
        dateOfBirth: '1980-12-12',
        gender: 'ذكر',
        phone: '+201113334445',
        bloodType: 'B-',
        emergencyContact: {
            name: 'إبراهيم محمود',
            phone: '+201224445556',
            relationship: 'أخ'
        },
        pin: '0000',
        chronicDiseases: 'سكري النوع الثاني، كوليسترول',
        allergies: 'لا يوجد',
        medications: [
            {
                id: 'm2',
                name: 'Metformin',
                dosage: '1000mg',
                timesPerDay: 2,
                times: ['08:00', '20:00'],
                startDate: '2022-05-01',
                takenLog: []
            }
        ],
        vitalSigns: [
            {
                id: 'v3',
                date: '2023-11-01T08:00:00.000Z',
                bloodPressure: { systolic: 120, diastolic: 80 },
                glucose: 140,
                notes: 'صائم'
            }
        ],
        appointments: [],
        visits: [],
        labResults: [],
        createdAt: '2022-05-01T11:00:00.000Z'
    },
    {
        id: 'p4',
        patientId: '24527891',
        name: 'كريم خالد',
        nationalId: '28012121234568',
        dateOfBirth: '1985-05-15',
        gender: 'ذكر',
        phone: '+201113334446',
        bloodType: 'A+',
        emergencyContact: {
            name: 'خالد كريم',
            phone: '+201224445557',
            relationship: 'أب'
        },
        pin: '1234',
        chronicDiseases: 'لا يوجد',
        allergies: 'لا يوجد',
        medications: [],
        vitalSigns: [],
        appointments: [],
        visits: [],
        labResults: [],
        createdAt: '2024-01-01T11:00:00.000Z'
    }
];
