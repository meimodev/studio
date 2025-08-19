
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
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  DollarSign,
  CreditCard,
  Archive,
  Menu,
  Church,
  ReceiptText,
  FileText,
  CircleUser,
  CheckSquare,
  AreaChart,
  Hash,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'bg-chart-1/20 text-chart-1' },
    { href: '/members', icon: Users, label: 'Members', color: 'bg-chart-2/20 text-chart-2' },
    { href: '/approval', icon: CheckSquare, label: 'Approvals', color: 'bg-cyan-500/20 text-cyan-500' },
  ];
   
  const accountMenuItems = [
    { href: '/column', icon: Hash, label: 'Columns', color: 'bg-green-500/20 text-green-500' },
    { href: '/billing', icon: ReceiptText, label: 'Billing', color: 'bg-blue-500/20 text-blue-500' },
  ];

  const churchMenuItem = { href: '/church', icon: Church, label: 'Church', color: 'bg-red-500/20 text-red-500' };

  const reportMenuItems = [
    { href: '/income', icon: DollarSign, label: 'Income', color: 'bg-chart-3/20 text-chart-3' },
    { href: '/expenses', icon: CreditCard, label: 'Expenses', color: 'bg-chart-4/20 text-chart-4' },
    { href: '/inventory', icon: Archive, label: 'Inventory', color: 'bg-purple-500/20 text-purple-500' },
    { href: '/reports', icon: FileText, label: 'Reports', color: 'bg-orange-500/20 text-orange-500' },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <Church className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-semibold font-headline text-sidebar-foreground">Church Admin</h1>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-4">
          <SidebarMenu className="gap-2">
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  size="lg"
                  className="[&_svg]:size-5"
                >
                  <Link href={item.href}>
                     <div className={`flex h-8 w-8 items-center justify-center rounded-md group-data-[active=true]:bg-primary group-data-[active=true]:text-primary-foreground ${!pathname.startsWith(item.href) ? item.color : ''}`}>
                        <item.icon className="h-5 w-5" />
                    </div>
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>

          <SidebarSeparator className="my-4" />
          <div className="px-4 text-sm font-medium text-muted-foreground mb-2">
            Reports
          </div>
           <SidebarMenu className="gap-2">
             {reportMenuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  size="lg"
                  className="[&_svg]:size-5"
                >
                  <Link href={item.href}>
                     <div className={`flex h-8 w-8 items-center justify-center rounded-md group-data-[active=true]:bg-primary group-data-[active=true]:text-primary-foreground ${!pathname.startsWith(item.href) ? item.color : ''}`}>
                        <item.icon className="h-5 w-5" />
                    </div>
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>

          <SidebarSeparator className="my-4" />
          <div className="px-4 text-sm font-medium text-muted-foreground mb-2">
            Administration
          </div>
          <SidebarMenu className="gap-2">
            <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(churchMenuItem.href)}
                  size="lg"
                  className="[&_svg]:size-5"
                >
                  <Link href={churchMenuItem.href}>
                     <div className={`flex h-8 w-8 items-center justify-center rounded-md group-data-[active=true]:bg-primary group-data-[active=true]:text-primary-foreground ${!pathname.startsWith(churchMenuItem.href) ? churchMenuItem.color : ''}`}>
                        <churchMenuItem.icon className="h-5 w-5" />
                    </div>
                    <span>{churchMenuItem.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            {accountMenuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  size="lg"
                  className="[&_svg]:size-5"
                >
                  <Link href={item.href}>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-md group-data-[active=true]:bg-primary group-data-[active=true]:text-primary-foreground ${!pathname.startsWith(item.href) ? item.color : ''}`}>
                        <item.icon className="h-5 w-5" />
                    </div>
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith('/document')}
                  size="lg"
                  className="[&_svg]:size-5"
                >
                  <Link href={'/document'}>
                     <div className={`flex h-8 w-8 items-center justify-center rounded-md group-data-[active=true]:bg-primary group-data-[active=true]:text-primary-foreground ${!pathname.startsWith('/document') ? 'bg-orange-500/20 text-orange-500' : ''}`}>
                        <FileText className="h-5 w-5" />
                    </div>
                    <span>Document</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
          </SidebarMenu>

        </SidebarContent>
        <SidebarFooter>
           <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center justify-start gap-3 w-full h-auto p-3">
                   <Avatar className="h-10 w-10">
                    <AvatarImage src="https://placehold.co/100x100.png" alt="User" data-ai-hint="user avatar" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <div className="font-semibold text-sidebar-foreground">Admin User</div>
                    <div className="text-xs text-muted-foreground">admin@church.com</div>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Admin User</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      admin@church.com
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href="/account">
                        <CircleUser className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </SidebarFooter>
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
