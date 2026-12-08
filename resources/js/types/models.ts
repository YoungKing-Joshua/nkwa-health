export type Patient = {
    id: number;
    patient_number: string;
    first_name: string;
    last_name: string;
    full_name: string;
    age: number;
    date_of_birth: string;
    sex: 'female' | 'male' | 'other';
    phone: string;
    email: string | null;
    address: string | null;
    city: string | null;
    emergency_contact_name: string | null;
    emergency_contact_phone: string | null;
    blood_group: string | null;
    allergies: string | null;
    medical_history: string | null;
};

export type Option = { value: string; label: string };
