
"use client"

import { useState, useMemo } from "react";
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
import { MoreHorizontal, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

const billingData = [
  { id: 1, bill: "Web Hosting", dueDate: "2024-06-01", amount: 25.00, status: "Paid" },
  { id: 2, bill: "Software Subscription", dueDate: "2024-06-15", amount: 49.99, status: "Pending" },
  { id: 3, bill: "Insurance Premium", dueDate: "2024-05-30", amount: 150.00, status: "Overdue" },
  { id: 4, bill: "Phone Service", dueDate: "2024-06-20", amount: 75.50, status: "Pending" },
  { id: 5, bill: "Electricity Bill", dueDate: "2024-06-25", amount: 120.00, status: "Pending" },
  { id: 6, bill: "Water Bill", dueDate: "2024-06-25", amount: 60.00, status: "Paid" },
  { id: 7, bill: "Internet Service", dueDate: "2024-07-01", amount: 80.00, status: "Pending" },
  { id: 8, bill: "Cleaning Service", dueDate: "2024-06-30", amount: 200.00, status: "Overdue" },
];

export default function BillingPage() {
    const [bills, setBills] = useState(billingData);
    const [searchTerm, setSearchTerm] = useState("");
    const [pageSize, setPageSize] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);

    const filteredBills = useMemo(() => {
        return bills.filter(bill =>
            Object.values(bill).some(value =>
                String(value).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }, [bills, searchTerm]);
    
    const totalPages = Math.ceil(filteredBills.length / pageSize);

    const paginatedBills = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;
        return filteredBills.slice(startIndex, startIndex + pageSize);
    }, [filteredBills, currentPage, pageSize]);

    const handlePageSizeChange = (value: string) => {
        setPageSize(Number(value));
        setCurrentPage(1);
    };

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
    
    const translateStatus = (status: string) => {
        if (status === "Paid") return "Paid";
        if (status === "Pending") return "Pending";
        if (status === "Overdue") return "Overdue";
        return status;
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Billing</h1>
                <p className="text-muted-foreground">Manage and pay your church's bills.</p>
            </div>

            <Card>
                 <CardHeader>
                    <CardTitle>Current Bills</CardTitle>
                    <CardDescription>An overview of unpaid and paid bills.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search bills..."
                                className="pl-8 w-full"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        </div>
                    </div>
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
                            {paginatedBills.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.bill}</TableCell>
                                    <TableCell>{item.dueDate}</TableCell>
                                    <TableCell className="text-right font-semibold">${item.amount.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusVariant(item.status) as any}>{translateStatus(item.status)}</Badge>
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
                    <div className="flex justify-between items-center mt-4">
                        <span className="text-sm text-muted-foreground">
                            Showing {paginatedBills.length} of {filteredBills.length} bills
                        </span>
                         <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm">Rows per page</span>
                                <Select value={String(pageSize)} onValueChange={handlePageSizeChange}>
                                    <SelectTrigger className="w-20 h-8">
                                        <SelectValue placeholder={pageSize} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {[5, 10, 20, 50].map(size => (
                                            <SelectItem key={size} value={String(size)}>{size}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center gap-2">
                                {totalPages > 1 &&
                                    <div className="flex items-center gap-2">
                                    <span className="text-sm">Page</span>
                                    <Select value={String(currentPage)} onValueChange={(value) => setCurrentPage(Number(value))}>
                                    <SelectTrigger className="w-16 h-8">
                                        <SelectValue placeholder="Page" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNumber => (
                                            <SelectItem key={pageNumber} value={String(pageNumber)}>{pageNumber}</SelectItem>
                                        ))}
                                    </SelectContent>
                                    </Select>
                                     <span className="text-sm text-muted-foreground">of {totalPages}</span>
                                    </div>
                                }
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                >
                                    Previous
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                >
                                    Next
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
