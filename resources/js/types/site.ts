/** Contact details for the public site. Values come from config/clinic.php (placeholders by default). */
export type Clinic = {
    phone: string;
    email: string;
    address: string;
    emergency_number: string;
    hours: string;
    request_window_days: number;
    social: Record<'facebook' | 'x' | 'youtube' | 'linkedin', string>;
};

export type ServiceOption = {
    value: string;
    label: string;
    description: string;
};

/** Props every public page receives (the header and footer read them). */
export type SiteProps = {
    clinic: Clinic;
    services: ServiceOption[];
};

/** Extra props on pages that show the appointment-request form. */
export type RequestFormProps = {
    services: ServiceOption[];
    formToken: string;
    minDate: string;
    maxDate: string;
};
