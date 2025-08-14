
'use client';
import type { ReactNode } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  DollarSign,
  CreditCard,
  AreaChart,
  Archive,
  Menu,
  Church,
  ReceiptText,
  CircleUser,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/members', icon: Users, label: 'Members' },
    { href: '/income', icon: DollarSign, label: 'Income' },
    { href: '/expenses', icon: CreditCard, label: 'Expenses' },
    { href: '/reports', icon: AreaChart, label: 'Reports' },
    { href: '/inventory', icon: Archive, label: 'Inventory' },
  ];

  const accountMenuItems = [
    { href: '/billing', icon: ReceiptText, label: 'Billing' },
    { href: '/account', icon: CircleUser, label: 'Account' },
    { href: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-3">
            <Church className="w-8 h-8 text-sidebar-primary" />
            <h1 className="text-2xl font-semibold font-headline text-sidebar-foreground">Church Admin</h1>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-4">
          <SidebarMenu className="gap-2">
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  size="lg"
                  className="[&_svg]:size-5"
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>

          <SidebarSeparator className="my-4" />

          <SidebarMenu className="gap-2">
            {accountMenuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  size="lg"
                  className="[&_svg]:size-5"
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>

        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 bg-background border-b md:hidden">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Church className="w-6 h-6 text-primary" />
            <h1 className="text-lg font-bold font-headline">Church Admin</h1>
          </Link>
          <SidebarTrigger>
              <Menu/>
          </SidebarTrigger>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
