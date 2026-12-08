import { Form } from '@inertiajs/react';
import AppointmentRequestController from '@/actions/App/Http/Controllers/Staff/AppointmentRequestController';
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
import type { WebsiteRequest } from '@/types';

export default function DeclineRequestDialog({
    request,
}: {
    request: WebsiteRequest;
}) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-red-600">
                    Decline
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>Decline this request?</DialogTitle>
                <DialogDescription>
                    {request.name} asked for {request.service} on{' '}
                    {request.preferred_date}. Remember to let them know by
                    phone.
                </DialogDescription>

                <Form
                    {...AppointmentRequestController.decline.form(request.id)}
                    className="space-y-4"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor={`decline-${request.id}`}>
                                    Reason (optional, for our records)
                                </Label>
                                <Input
                                    id={`decline-${request.id}`}
                                    name="decline_reason"
                                />
                                <InputError message={errors.decline_reason} />
                            </div>
                            <DialogFooter className="gap-2">
                                <DialogClose asChild>
                                    <Button type="button" variant="secondary">
                                        Keep request
                                    </Button>
                                </DialogClose>
                                <Button
                                    variant="destructive"
                                    disabled={processing}
                                >
                                    Decline request
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
