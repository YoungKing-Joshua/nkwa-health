import { Form } from '@inertiajs/react';
import AppointmentController from '@/actions/App/Http/Controllers/Staff/AppointmentController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Appointment } from '@/types';

export default function CancelAppointmentDialog({
    appointment,
}: {
    appointment: Appointment;
}) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-red-600">
                    Cancel
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>Cancel this appointment?</DialogTitle>
                <DialogDescription>
                    {appointment.patient?.full_name} at {appointment.time} on{' '}
                    {appointment.date}.
                </DialogDescription>

                <Form
                    {...AppointmentController.cancel.form(appointment.id)}
                    className="space-y-4"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor={`reason-${appointment.id}`}>
                                    Reason (optional)
                                </Label>
                                <Input
                                    id={`reason-${appointment.id}`}
                                    name="cancellation_reason"
                                />
                                <InputError
                                    message={errors.cancellation_reason}
                                />
                            </div>
                            <DialogFooter className="gap-2">
                                <DialogClose asChild>
                                    <Button type="button" variant="secondary">
                                        Keep appointment
                                    </Button>
                                </DialogClose>
                                <Button
                                    variant="destructive"
                                    disabled={processing}
                                >
                                    Cancel appointment
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
