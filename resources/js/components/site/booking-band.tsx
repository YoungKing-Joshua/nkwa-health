import { Form } from '@inertiajs/react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import AppointmentRequestController from '@/actions/App/Http/Controllers/Site/AppointmentRequestController';
import { fieldClass, pill } from '@/components/site/ui';
import type { SiteProps } from '@/types';

function Field({
    id,
    label,
    error,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
                {label}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

type Props = Pick<
    SiteProps,
    'clinic' | 'services' | 'formToken' | 'minDate' | 'maxDate'
> & {
    service: string;
    onServiceChange: (value: string) => void;
};

export default function BookingBand({
    clinic,
    services,
    formToken,
    minDate,
    maxDate,
    service,
    onServiceChange,
}: Props) {
    // Bumping this remounts the form, giving a fresh one after a successful request.
    const [attempt, setAttempt] = useState(0);

    return (
        <section
            id="request"
            className="relative overflow-hidden bg-gradient-to-br from-brand to-forest px-5 py-20 sm:px-10 lg:py-24"
        >
            <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 size-[420px] rounded-full bg-lime/15 blur-2xl"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -bottom-32 -left-16 size-[360px] rounded-full bg-white/10 blur-2xl"
            />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                <div className="flex flex-col gap-5 text-white">
                    <h2 className="font-display text-3xl leading-[1.1] font-extrabold sm:text-4xl lg:text-[2.5rem]">
                        Your health comes first.{' '}
                        <span className="text-lime">
                            Let us take care of it.
                        </span>
                    </h2>
                    <p className="text-[17px] leading-relaxed text-[#E3F3EC]">
                        Whether you need a routine check-up, a consultation or
                        diagnostic services, we are here to support you.
                    </p>
                    <div className="flex gap-3 rounded-2xl bg-white/12 p-4 text-[15px] leading-relaxed backdrop-blur">
                        <ShieldAlert
                            aria-hidden
                            className="mt-0.5 size-5 shrink-0 text-lime"
                        />
                        <p>
                            Not for emergencies. If it is urgent, call{' '}
                            <strong>{clinic.emergency_number}</strong> or go to
                            the nearest hospital.
                        </p>
                    </div>
                </div>

                <div className="rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8">
                    <Form
                        key={attempt}
                        {...AppointmentRequestController.store.form()}
                        options={{ preserveScroll: true }}
                        className="relative flex flex-col gap-4"
                        noValidate
                    >
                        {({ processing, errors, wasSuccessful }) =>
                            wasSuccessful ? (
                                <div
                                    role="status"
                                    className="flex flex-col items-start gap-4 py-6"
                                >
                                    <span className="flex size-14 items-center justify-center rounded-full bg-sage text-brand">
                                        <CheckCircle2
                                            aria-hidden
                                            className="size-8"
                                        />
                                    </span>
                                    <h3 className="font-display text-2xl font-extrabold text-forest">
                                        Thank you, request received
                                    </h3>
                                    <p className="leading-relaxed text-soft-ink">
                                        We will contact you by phone or WhatsApp
                                        to confirm your visit. Until then your
                                        appointment is not yet booked.
                                    </p>
                                    <button
                                        type="button"
                                        className={pill.secondary}
                                        onClick={() => setAttempt((a) => a + 1)}
                                    >
                                        Send another request
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <input
                                        type="hidden"
                                        name="form_token"
                                        value={formToken}
                                    />

                                    {/* Honeypot: invisible to people, tempting to spam bots. */}
                                    <div
                                        aria-hidden="true"
                                        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                                    >
                                        <label>
                                            Leave this field empty
                                            <input
                                                type="text"
                                                name="website"
                                                tabIndex={-1}
                                                autoComplete="off"
                                            />
                                        </label>
                                    </div>

                                    <Field
                                        id="rq-name"
                                        label="Full name"
                                        error={errors.name}
                                    >
                                        <input
                                            id="rq-name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            placeholder="Your name"
                                            required
                                            maxLength={100}
                                            aria-invalid={!!errors.name}
                                            aria-describedby={
                                                errors.name
                                                    ? 'rq-name-error'
                                                    : undefined
                                            }
                                            className={fieldClass}
                                        />
                                    </Field>

                                    <Field
                                        id="rq-phone"
                                        label="Phone or WhatsApp number"
                                        error={errors.phone}
                                    >
                                        <input
                                            id="rq-phone"
                                            name="phone"
                                            type="tel"
                                            inputMode="tel"
                                            autoComplete="tel"
                                            placeholder="+233 00 000 0000"
                                            required
                                            maxLength={20}
                                            aria-invalid={!!errors.phone}
                                            aria-describedby={
                                                errors.phone
                                                    ? 'rq-phone-error'
                                                    : undefined
                                            }
                                            className={fieldClass}
                                        />
                                    </Field>

                                    <Field
                                        id="rq-service"
                                        label="Service"
                                        error={errors.service}
                                    >
                                        <select
                                            id="rq-service"
                                            name="service"
                                            value={service}
                                            onChange={(e) =>
                                                onServiceChange(e.target.value)
                                            }
                                            aria-invalid={!!errors.service}
                                            className={fieldClass}
                                        >
                                            {services.map((s) => (
                                                <option
                                                    key={s.value}
                                                    value={s.value}
                                                >
                                                    {s.label}
                                                </option>
                                            ))}
                                        </select>
                                    </Field>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Field
                                            id="rq-date"
                                            label="Preferred date (Mon to Fri)"
                                            error={errors.preferred_date}
                                        >
                                            <input
                                                id="rq-date"
                                                name="preferred_date"
                                                type="date"
                                                min={minDate}
                                                max={maxDate}
                                                required
                                                aria-invalid={
                                                    !!errors.preferred_date
                                                }
                                                aria-describedby={
                                                    errors.preferred_date
                                                        ? 'rq-date-error'
                                                        : undefined
                                                }
                                                className={fieldClass}
                                            />
                                        </Field>
                                        <Field
                                            id="rq-time"
                                            label="Preferred time"
                                            error={errors.preferred_time}
                                        >
                                            <select
                                                id="rq-time"
                                                name="preferred_time"
                                                defaultValue="morning"
                                                aria-invalid={
                                                    !!errors.preferred_time
                                                }
                                                className={fieldClass}
                                            >
                                                <option value="morning">
                                                    Morning
                                                </option>
                                                <option value="afternoon">
                                                    Afternoon
                                                </option>
                                            </select>
                                        </Field>
                                    </div>

                                    {(errors.form ||
                                        errors.website ||
                                        errors.form_token) && (
                                        <p
                                            role="alert"
                                            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
                                        >
                                            {errors.form ??
                                                errors.website ??
                                                errors.form_token}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className={`${pill.primary} w-full disabled:opacity-60`}
                                    >
                                        {processing
                                            ? 'Sending...'
                                            : 'Request appointment'}
                                    </button>
                                    <p className="text-[13px] leading-relaxed text-soft-ink">
                                        We reply by phone or WhatsApp to
                                        confirm. Your details are used only to
                                        arrange your visit.
                                    </p>
                                </>
                            )
                        }
                    </Form>
                </div>
            </div>
        </section>
    );
}
