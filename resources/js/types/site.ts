/** Contact details for the public site. Values come from config/clinic.php (placeholders by default). */
export type Clinic = {
    phone: string;
    email: string;
    address: string;
    emergency_number: string;
    hours: string;
    request_window_days: number;
};

export type ServiceOption = {
    value: string;
    label: string;
    description: string;
};

export type SiteProps = {
    clinic: Clinic;
    services: ServiceOption[];
    formToken: string;
    minDate: string;
    maxDate: string;
};
