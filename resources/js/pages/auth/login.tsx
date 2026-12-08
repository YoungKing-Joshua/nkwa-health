import { Form, Head } from '@inertiajs/react';
import { login as demoLogin } from '@/routes/demo';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import PasskeyVerify from '@/components/passkey-verify';

type DemoAccount = { role: string; label: string; description: string };

type Props = {
    status?: string;
    canResetPassword: boolean;
    demoAccounts?: DemoAccount[] | null;
};

export default function Login({
    status,
    canResetPassword,
    demoAccounts,
}: Props) {
    return (
        <>
            <Head title="Log in" />

            <PasskeyVerify />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-6"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="email@example.com"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-sm"
                                            tabIndex={5}
                                        >
                                            Forgot your password?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Password"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center space-x-3">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                />
                                <Label htmlFor="remember">Remember me</Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-4 w-full"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner />}
                                Log in
                            </Button>
                        </div>
                    </>
                )}
            </Form>

            {demoAccounts && demoAccounts.length > 0 && (
                <section
                    aria-labelledby="demo-heading"
                    className="rounded-xl border border-dashed bg-muted/40 p-4"
                >
                    <h2 id="demo-heading" className="text-sm font-semibold">
                        Try a demo
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Sample data only. Sign in as a role to look around; no
                        password needed.
                    </p>
                    <div className="mt-3 grid gap-2">
                        {demoAccounts.map((a) => (
                            <Form
                                key={a.role}
                                {...demoLogin.form(a.role)}
                                className="contents"
                            >
                                {({ processing }) => (
                                    <Button
                                        type="submit"
                                        variant="outline"
                                        disabled={processing}
                                        className="h-auto justify-start gap-3 py-2 text-left whitespace-normal"
                                        data-test={`demo-login-${a.role}`}
                                    >
                                        {processing && <Spinner />}
                                        <span className="flex flex-col">
                                            <span className="font-medium">
                                                Continue as {a.label}
                                            </span>
                                            <span className="text-xs font-normal text-muted-foreground">
                                                {a.description}
                                            </span>
                                        </span>
                                    </Button>
                                )}
                            </Form>
                        ))}
                    </div>
                </section>
            )}
            {status && (
                <div className="mb-4 text-center text-sm font-medium text-green-600">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Log in to your account',
    description: 'Enter your email and password below to log in',
};
