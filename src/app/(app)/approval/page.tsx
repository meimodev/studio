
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
import { MoreHorizontal, Search, User, Check, X, Clock, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Sheet,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";


const approvalData = [
  {
    id: 1,
    description: "New sound system purchase",
    requester: "John Doe",
    date: "2024-05-18",
    status: "Pending",
    reason: "",
    type: "Expense",
    authorizers: [
      { name: "Pastor John", positions: ["Senior Pastor"], status: "Pending", statusDate: "2024-05-18" },
    ],
  },
  {
    id: 2,
    description: "Youth group event budget",
    requester: "Jane Smith",
    date: "2024-05-17",
    status: "Approved",
    reason: "",
    type: "Expense",
    authorizers: [
      { name: "Pastor John", positions: ["Senior Pastor"], status: "Approved", statusDate: "2024-05-17" },
      { name: "Deacon Mary", positions: ["Deacon", "Worship Leader"], status: "Approved", statusDate: "2024-05-17" },
    ],
  },
  {
    id: 3,
    description: "Building maintenance contract",
    requester: "Sam Wilson",
    date: "2024-05-16",
    status: "Rejected",
    reason: "Budget constraints",
    type: "Document",
    authorizers: [
      { name: "Pastor John", positions: ["Senior Pastor"], status: "Approved", statusDate: "2024-05-16" },
      { name: "Admin Bob", positions: ["Administrator"], status: "Rejected", statusDate: "2024-05-16" },
    ],
  },
  {
    id: 4,
    description: "Website redesign proposal",
    requester: "Alice Johnson",
    date: "2024-05-15",
    status: "Pending",
    reason: "",
    type: "Service",
    authorizers: [
      { name: "Deacon Mary", positions: ["Deacon", "Worship Leader"], status: "Pending", statusDate: "2024-05-15" },
    ],
  },
  {
    id: 5,
    description: "Mission trip funding",
    requester: "Chris Lee",
    date: "2024-05-14",
    status: "Approved",
    reason: "",
    type: "Income",
    authorizers: [
      { name: "Pastor John", positions: ["Senior Pastor"], status: "Approved", statusDate: "2024-05-14" },
    ],
  },
  {
    id: 6,
    description: "Community outreach event",
    requester: "Patricia Green",
    date: "2024-05-13",
    status: "Pending",
    reason: "",
    type: "Announcement",
    authorizers: [
      { name: "Deacon Mary", positions: ["Deacon", "Worship Leader"], status: "Pending", statusDate: "2024-05-13" },
      { name: "Admin Bob", positions: ["Administrator"], status: "Pending", statusDate: "2024-05-13" },
    ],
  },
  {
    id: 7,
    description: "New staff member hire",
    requester: "Michael Brown",
    date: "2024-05-12",
    status: "Rejected",
    reason: "Hiring freeze",
    type: "Service",
    authorizers: [
      { name: "Pastor John", positions: ["Senior Pastor"], status: "Rejected", statusDate: "2024-05-12" },
    ],
  },
  {
    id: 8,
    description: "Sunday school curriculum",
    requester: "Sarah Davis",
    date: "2024-05-11",
    status: "Approved",
    reason: "",
    type: "Document",
    authorizers: [
      { name: "Pastor John", positions: ["Senior Pastor"], status: "Approved", statusDate: "2024-05-11" },
    ],
  },
];

const initialApprovalRoutes = [
    { id: 1, type: "Income", positions: ["Senior Pastor", "Administrator"] },
    { id: 2, type: "Expense", positions: ["Senior Pastor", "Administrator", "Deacon"] },
    { id: 3, type: "Document", positions: ["Administrator"] },
    { id: 4, type: "Service", positions: ["Deacon", "Worship Leader"] },
    { id: 5, type: "Announcement", positions: ["Worship Leader", "Administrator"] },
]

export default function ApprovalPage() {
    const [approvals, setApprovals] = useState(approvalData);
    const [searchTerm, setSearchTerm] = useState("");
    const [pageSize, setPageSize] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [approvalRoutes, setApprovalRoutes] = useState(initialApprovalRoutes);

    const filteredApprovals = useMemo(() => {
        return approvals.filter(approval =>
            Object.values(approval).some(value => {
                if(typeof value === 'object' && value !== null) {
                    if(Array.isArray(value)) {
                       return value.some(item => 
                            Object.values(item).some(innerValue => 
                                String(innerValue).toLowerCase().includes(searchTerm.toLowerCase())
                            )
                        )
                    }
                    return Object.values(value).some(innerValue => 
                        String(innerValue).toLowerCase().includes(searchTerm.toLowerCase())
                    );
                }
                return String(value).toLowerCase().includes(searchTerm.toLowerCase())
            })
        );
    }, [approvals, searchTerm]);

    const totalPages = Math.ceil(filteredApprovals.length / pageSize);

    const paginatedApprovals = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;
        return filteredApprovals.slice(startIndex, startIndex + pageSize);
    }, [filteredApprovals, currentPage, pageSize]);

    const handlePageSizeChange = (value: string) => {
        setPageSize(Number(value));
        setCurrentPage(1);
    };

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
    
    const getStatusIcon = (status: string) => {
        switch (status) {
            case "Approved":
                return <Check className="h-4 w-4 text-green-500" />;
            case "Pending":
                return <Clock className="h-4 w-4 text-yellow-500" />;
            case "Rejected":
                return <X className="h-4 w-4 text-red-500" />;
            default:
                return null;
        }
    }

    const translateStatus = (status: string) => {
        if (status === "Pending") return "Pending";
        if (status === "Approved") return "Approved";
        if (status === "Rejected") return "Rejected";
        return status;
    }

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
                    <div className="mb-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search approvals..."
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
                            <TableHead>Date</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Requester</TableHead>
                                <TableHead>Authorizer</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedApprovals.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.date}</TableCell>
                                    <TableCell className="font-medium">{item.description}</TableCell>
                                    <TableCell><Badge variant="outline">{item.type}</Badge></TableCell>
                                    <TableCell>{item.requester}</TableCell>
                                    <TableCell>
                                        <TooltipProvider>
                                            <div className="flex flex-col flex-wrap gap-2">
                                                {item.authorizers.map((authorizer, index) => (
                                                     <Tooltip key={index}>
                                                        <TooltipTrigger asChild>
                                                            <Badge variant="outline" className="flex items-center gap-1 cursor-pointer">
                                                                <User className="h-3 w-3" />
                                                                <span>{authorizer.name}</span>
                                                                {getStatusIcon(authorizer.status)}
                                                            </Badge>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <div className="font-semibold">{authorizer.positions.join(", ")}</div>
                                                            <p>Status: <span className="font-medium">{authorizer.status}</span></p>
                                                            <p>Date: <span className="font-medium">{authorizer.statusDate}</span></p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                ))}
                                            </div>
                                        </TooltipProvider>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col items-start gap-1">
                                            <Badge variant={getStatusVariant(item.status) as any}>{translateStatus(item.status)}</Badge>
                                            {item.status === 'Rejected' && item.reason && (
                                                <p className="text-xs text-muted-foreground">{item.reason}</p>
                                            )}
                                        </div>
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
                    <div className="flex justify-between items-center mt-4">
                        <span className="text-sm text-muted-foreground">
                            Showing {paginatedApprovals.length} of {filteredApprovals.length} requests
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

            <Card>
                <CardHeader>
                    <CardTitle>Approval Routing</CardTitle>
                    <CardDescription>Map approval types to authorizer positions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Approval Type</TableHead>
                                <TableHead>Authorized Positions</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {approvalRoutes.map(route => (
                                <TableRow key={route.id}>
                                    <TableCell className="font-medium">{route.type}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {route.positions.map(pos => <Badge key={pos} variant="secondary">{pos}</Badge>)}
                                        </div>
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
                                                <DropdownMenuItem>Edit</DropdownMenuItem>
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
