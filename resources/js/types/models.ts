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

export type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled';

export type Appointment = {
    id: number;
    date: string;
    time: string;
    end_time: string;
    duration_minutes: number;
    status: AppointmentStatus;
    reason: string | null;
    cancellation_reason: string | null;
    patient?: {
        id: number;
        full_name: string;
        patient_number: string;
        phone: string;
    };
    doctor?: { id: number; name: string };
    has_visit_note?: boolean;
    can: {
        reschedule: boolean;
        cancel: boolean;
        record_visit: boolean;
        view_visit: boolean;
    };
};

export type Doctor = { id: number; name: string };

/** A request submitted through the public website form. */
export type WebsiteRequest = {
    id: number;
    name: string;
    phone: string;
    service: string;
    preferred_date: string;
    preferred_time: string;
    received_at: string;
    status: 'pending' | 'confirmed' | 'declined';
};
