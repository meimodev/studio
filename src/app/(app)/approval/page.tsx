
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

const approvalData = [
  { id: 1, item: "New sound system purchase", requester: "John Doe", date: "2024-05-18", status: "Pending" },
  { id: 2, item: "Youth group event budget", requester: "Jane Smith", date: "2024-05-17", status: "Approved" },
  { id: 3, item: "Building maintenance contract", requester: "Sam Wilson", date: "2024-05-16", status: "Rejected" },
  { id: 4, item: "Website redesign proposal", requester: "Alice Johnson", date: "2024-05-15", status: "Pending" },
];

export default function ApprovalPage() {
    const [approvals, setApprovals] = useState(approvalData);

    const getStatusVariant = (status: string) => {
        switch (status) {
            case "Approved":
                return "default";
            case "Pending":
                return "secondary";
            case "Rejected":
                return "destructive";
            default:
                return "outline";
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Approvals</h1>
                    <p className="text-muted-foreground">Manage approvals for church operations.</p>
                </div>
            </div>

            <Card>
                 <CardHeader>
                    <CardTitle>Approval Requests</CardTitle>
                    <CardDescription>Review and act on pending requests.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Item</TableHead>
                                <TableHead>Requester</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {approvals.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.item}</TableCell>
                                    <TableCell>{item.requester}</TableCell>
                                    <TableCell>{item.date}</TableCell>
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
                                                <DropdownMenuItem>Approve</DropdownMenuItem>
                                                <DropdownMenuItem>Reject</DropdownMenuItem>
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

