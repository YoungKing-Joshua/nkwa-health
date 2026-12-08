import {
    Activity,
    Baby,
    FlaskConical,
    ShieldCheck,
    Stethoscope,
    Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { home } from '@/routes';
import { contact, doctors, services } from '@/routes/site';

/** Icon for each service, keyed by the service value sent from App\Enums\Service. */
export const serviceIcons: Record<string, LucideIcon> = {
    'general-consultation': Stethoscope,
    laboratory: FlaskConical,
    preventive: ShieldCheck,
    'maternal-child': Baby,
    specialist: Activity,
    family: Users,
};

/** The four highlights in the strip that floats over the bottom of the hero. */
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
    'Caring, qualified doctors and nurses',
    'Clear explanations and fair, honest advice',
    'Simple appointment requests, confirmed by phone',
];

export const steps = [
    {
        title: 'Choose a service',
        text: 'Tell us what kind of care you need.',
    },
    {
        title: 'Request a visit',
        text: 'Pick a day and time of day that suits you.',
    },
    {
        title: 'Visit the clinic',
        text: 'We confirm by phone, then you come in.',
    },
];

/** Longer text for the Services page, keyed by service value. */
export const serviceDetails: Record<
    string,
    { summary: string; points: string[] }
> = {
    'general-consultation': {
        summary:
            'See a doctor for everyday health concerns, from a persistent cough to a long-running condition that needs review. We listen first, examine carefully and explain your options in plain language.',
        points: [
            'Assessment of new symptoms',
            'Follow-up for ongoing conditions',
            'Referrals when you need a specialist',
        ],
    },
    laboratory: {
        summary:
            'On-site testing so you can get answers without travelling between facilities. Samples are handled carefully and results are explained by your doctor.',
        points: [
            'Common blood and urine tests',
            'Results reviewed with your doctor',
            'Clear guidance on any preparation',
        ],
    },
    preventive: {
        summary:
            'Catch problems early and stay well. Regular check-ups and screening help you and your doctor spot changes before they become serious.',
        points: [
            'Routine health checks',
            'Blood pressure and sugar screening',
            'Advice on diet, activity and vaccines',
        ],
    },
    'maternal-child': {
        summary:
            'Support for mothers and children, from antenatal visits to growth checks and childhood illness. A calm setting for the whole family.',
        points: [
            'Antenatal and postnatal visits',
            'Child growth and development checks',
            'Care for common childhood illnesses',
        ],
    },
    specialist: {
        summary:
            'Specialist consultations where available. Tell us what you need when you request an appointment and we will confirm what we can offer.',
        points: [
            'Consultations by arrangement',
            'Coordination with your regular doctor',
            'Referral letters when needed',
        ],
    },
    family: {
        summary:
            'One clinic for the whole household. Keep your family’s records together and see doctors who get to know you over time.',
        points: [
            'Care for adults, children and older relatives',
            'Familiar faces at every visit',
            'Appointments for several family members',
        ],
    },
};

/**
 * SAMPLE team: fictional names with stock-photo portraits (see public/images/site/CREDITS.md).
 * Replace with the real team and real photos before launch.
 * The first four are shown on the homepage.
 */
export const team = [
    {
        name: 'Dr. Daniel Mensah',
        role: 'General practitioner',
        slug: 'daniel-mensah',
        focus: '50% 20%',
        bio: 'Everyday family medicine and long-term condition care.',
    },
    {
        name: 'Dr. Ama Serwaa',
        role: 'Paediatrician',
        slug: 'ama-serwaa',
        focus: '50% 20%',
        bio: 'Care for babies, children and teenagers.',
    },
    {
        name: 'Dr. Kwame Asante',
        role: 'Internal medicine',
        slug: 'kwame-asante',
        focus: '50% 20%',
        bio: 'Diagnosis and treatment of adult illness.',
    },
    {
        name: 'Dr. Abena Owusu',
        role: 'Obstetrics and gynaecology',
        slug: 'abena-owusu',
        focus: '50% 20%',
        bio: 'Women’s health, pregnancy and childbirth.',
    },
    {
        name: 'Dr. Efua Boateng',
        role: 'Laboratory medicine',
        slug: 'efua-boateng',
        focus: '50% 20%',
        bio: 'Oversees testing and reports results with care.',
    },
    {
        name: 'Dr. Yaw Darko',
        role: 'Family medicine',
        slug: 'yaw-darko',
        focus: '50% 20%',
        bio: 'Preventive care and health screening for all ages.',
    },
];

export const navLinks = [
    { label: 'Home', href: home().url, match: 'exact' },
    { label: 'About us', href: `${home().url}#about`, match: 'none' },
    { label: 'Our services', href: services().url, match: 'prefix' },
    { label: 'Our doctors', href: doctors().url, match: 'prefix' },
    { label: 'Contact', href: contact().url, match: 'prefix' },
] as const;
