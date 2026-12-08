import {
    Activity,
    Baby,
    FlaskConical,
    ShieldCheck,
    Stethoscope,
    Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/** Icon for each service, keyed by the service value sent from App\Enums\Service. */
export const serviceIcons: Record<string, LucideIcon> = {
    'general-consultation': Stethoscope,
    laboratory: FlaskConical,
    preventive: ShieldCheck,
    'maternal-child': Baby,
    specialist: Activity,
    family: Users,
};

/** The four highlights in the strip that overlaps the bottom of the hero. */
export const heroStrip = [
    {
        service: 'general-consultation',
        title: 'General consultation',
        text: 'Expert care for every stage of life.',
    },
    {
        service: 'laboratory',
        title: 'Laboratory services',
        text: 'Accurate and timely results.',
    },
    {
        service: 'preventive',
        title: 'Preventive healthcare',
        text: 'Stay healthy, live longer.',
    },
    {
        service: 'maternal-child',
        title: 'Maternal and child care',
        text: 'Healthy beginnings, brighter future.',
    },
];

export const aboutPoints = [
    'Compassionate patient care',
    'A qualified, professional team',
    'Convenient appointment scheduling',
    'A calm, welcoming environment',
];

export const steps = [
    {
        title: 'Choose your service',
        text: 'Select the healthcare service you need.',
    },
    {
        title: 'Schedule your visit',
        text: 'Pick the date and time of day that suits you.',
    },
    {
        title: 'Receive your care',
        text: 'We confirm by phone, then you visit the clinic.',
    },
];

/** SAMPLE doctors - fictional names and placeholder illustrations, not real staff. */
export const doctors: {
    name: string;
    role: string;
    variant: 0 | 1 | 2;
}[] = [
    { name: 'Dr. Esi Quaye', role: 'General practitioner', variant: 0 },
    { name: 'Dr. Kojo Appiah', role: 'Family medicine', variant: 1 },
    {
        name: 'Dr. Abena Sarpong',
        role: 'Maternal and child health',
        variant: 2,
    },
];

export const navLinks = [
    { id: 'top', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Our Services' },
    { id: 'doctors', label: 'Our Doctors' },
    { id: 'contact', label: 'Contact' },
];
