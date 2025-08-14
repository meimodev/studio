
"use client"

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const billingData = [
  { id: 1, bill: "Web Hosting", dueDate: "2024-06-01", amount: 25.00, status: "Paid" },
  { id: 2, bill: "Software Subscription", dueDate: "2024-06-15", amount: 49.99, status: "Pending" },
  { id: 3, bill: "Insurance Premium", dueDate: "2024-05-30", amount: 150.00, status: "Overdue" },
  { id: 4, bill: "Phone Service", dueDate: "2024-06-20", amount: 75.50, status: "Pending" },
];

export default function BillingPage() {
    const [bills, setBills] = useState(billingData);

    const getStatusVariant = (status: string) => {
        switch (status) {
            case "Paid":
                return "default";
            case "Pending":
                return "secondary";
            case "Overdue":
                return "destructive";
            default:
                return "outline";
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Billing</h1>
                <p className="text-muted-foreground">Manage and pay your church's bills.</p>
            </div>

            <Card>
                 <CardHeader>
                    <CardTitle>Current Bills</CardTitle>
                    <CardDescription>An overview of outstanding and paid bills.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Bill</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {bills.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.bill}</TableCell>
                                    <TableCell>{item.dueDate}</TableCell>
                                    <TableCell className="text-right font-semibold">${item.amount.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusVariant(item.status) as any}>{item.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>Pay Now</DropdownMenuItem>
                                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
