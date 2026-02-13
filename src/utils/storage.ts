import { Patient, Database, Admin } from '../types';
import { mockPatients } from './mockData';

const DB_KEY = 'medicarePatientsDB';

const defaultAdmin: Admin = {
    email: 'admin@clinic.com',
    password: 'admin123'
};

const defaultDB: Database = {
    patients: mockPatients,
    admin: defaultAdmin
};

export const initializeDB = () => {
    const existingDB = localStorage.getItem(DB_KEY);
    if (!existingDB) {
        localStorage.setItem(DB_KEY, JSON.stringify(defaultDB));
    }
};

export const getDB = (): Database => {
    const dbStr = localStorage.getItem(DB_KEY);
    if (!dbStr) {
        initializeDB();
        return defaultDB;
    }
    return JSON.parse(dbStr);
};

export const saveDB = (db: Database) => {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
};

export const getPatients = (): Patient[] => {
    const db = getDB();
    return db.patients;
};

export const getPatientById = (id: string): Patient | undefined => {
    const db = getDB();
    return db.patients.find(p => p.id === id);
};

export const getPatientByPatientId = (patientId: string): Patient | undefined => {
    const db = getDB();
    return db.patients.find(p => p.patientId === patientId);
};

export const addPatient = (patient: Patient) => {
    const db = getDB();
    db.patients.push(patient);
    saveDB(db);
};

export const updatePatient = (updatedPatient: Patient) => {
    const db = getDB();
    const index = db.patients.findIndex(p => p.id === updatedPatient.id);
    if (index !== -1) {
        db.patients[index] = updatedPatient;
        saveDB(db);
    }
};

export const deletePatient = (id: string) => {
    const db = getDB();
    db.patients = db.patients.filter(p => p.id !== id);
    saveDB(db);
};

export const getAdmin = (): Admin => {
    const db = getDB();
    return db.admin;
};

// Alias for updatePatient for semantic clarity
export const savePatient = updatePatient;
