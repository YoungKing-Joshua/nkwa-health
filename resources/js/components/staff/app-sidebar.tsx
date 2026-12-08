import { Link, usePage } from '@inertiajs/react';
import {
    CalendarDays,
    History,
    LayoutGrid,
    UserCog,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/staff/app-logo';
import { NavMain } from '@/components/staff/nav-main';
import { NavUser } from '@/components/staff/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { index as appointmentsIndex } from '@/routes/appointments';
import { index as auditLogIndex } from '@/routes/audit-log';
import { index as patientsIndex } from '@/routes/patients';
import { index as staffIndex } from '@/routes/staff';
import type { NavItem, Role } from '@/types';

// `roles` limits who sees a menu item; no `roles` means everyone.
// The server enforces access too (policies + role middleware) - this only tidies the menu.
type RoleNavItem = NavItem & { roles?: Role[] };

const mainNavItems: RoleNavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Appointments',
        href: appointmentsIndex(),
        icon: CalendarDays,
    },
    {
        title: 'Patients',
        href: patientsIndex(),
        icon: Users,
    },
    {
        title: 'Staff',
        href: staffIndex(),
        icon: UserCog,
        roles: ['admin'],
    },
    {
        title: 'Audit log',
        href: auditLogIndex(),
        icon: History,
        roles: ['admin'],
    },
];

export function AppSidebar() {
    const { auth } = usePage().props;
    const visibleItems = mainNavItems.filter(
        (item) => !item.roles || item.roles.includes(auth.user.role),
    );

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={visibleItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
