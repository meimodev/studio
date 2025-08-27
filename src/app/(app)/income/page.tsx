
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
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlusCircle, MoreHorizontal, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


const incomeData = [
  { id: 1, date: "2024-05-01", amount: 1200.00, accountId: "INC-001", notes: "Tithe - Weekly offering", supervisor: "John Doe", positions: ["Pastor"] },
  { id: 2, date: "2024-05-01", amount: 350.50, accountId: "INC-002", notes: "Donation - Building fund", supervisor: "Jane Smith", positions: ["Deacon", "Finance Committee"] },
  { id: 3, date: "2024-05-08", amount: 1350.00, accountId: "INC-001", notes: "Tithe - Weekly offering", supervisor: "John Doe", positions: ["Pastor"] },
  { id: 4, date: "2024-05-10", amount: 500.00, accountId: "INC-003", notes: "Fundraiser - Bake sale", supervisor: "Sam Wilson", positions: ["Elder"] },
  { id: 5, date: "2024-05-15", amount: 1250.00, accountId: "INC-001", notes: "Tithe - Weekly offering", supervisor: "John Doe", positions: ["Pastor"] },
  { id: 6, date: "2024-05-15", amount: 200.00, accountId: "INC-002", notes: "Donation - Mission trip support", supervisor: "Jane Smith", positions: ["Deacon", "Finance Committee"] },
  { id: 7, date: "2024-05-22", amount: 1400.00, accountId: "INC-001", notes: "Tithe - Weekly offering", supervisor: "John Doe", positions: ["Pastor", "Worship Leader"] },
  { id: 8, date: "2024-05-25", amount: 75.00, accountId: "INC-004", notes: "Other - Bookstore sales", supervisor: "Alice Johnson", positions: ["Member", "Volunteer"] },
];

export default function IncomePage() {
  const [income, setIncome] = useState(incomeData);
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  
  const filteredIncome = useMemo(() => {
    return income.filter(item =>
        Object.values(item).some(value => {
            if (Array.isArray(value)) {
                return value.join(' ').toLowerCase().includes(searchTerm.toLowerCase());
            }
            return String(value).toLowerCase().includes(searchTerm.toLowerCase())
        }
        )
    );
  }, [income, searchTerm]);
  
  const totalPages = Math.ceil(filteredIncome.length / pageSize);

  const paginatedIncome = useMemo(() => {
      const startIndex = (currentPage - 1) * pageSize;
      return filteredIncome.slice(startIndex, startIndex + pageSize);
  }, [filteredIncome, currentPage, pageSize]);

  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value));
    setCurrentPage(1);
  };
  
  const handleAddIncome = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newIncome = {
      id: income.length + 1,
      date: new Date().toISOString().split('T')[0],
      amount: parseFloat(formData.get("amount") as string),
      accountId: formData.get("accountId") as string,
      notes: formData.get("notes") as string,
      supervisor: "Admin User", // Or get from logged in user
      positions: ["Admin"]
    };
    setIncome([newIncome, ...income]);
    setOpen(false);
    event.currentTarget.reset();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold font-headline">Income</h1>
            <p className="text-muted-foreground">Track and manage all income sources.</p>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Income
            </Button>
          </SheetTrigger>
          <SheetContent>
            <form onSubmit={handleAddIncome}>
              <SheetHeader>
                <SheetTitle>Record New Income</SheetTitle>
              </SheetHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Input id="amount" name="amount" type="number" step="0.01" placeholder="0.00" required />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="accountId">Account ID</Label>
                  <Input id="accountId" name="accountId" placeholder="e.g., INC-001" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea id="notes" name="notes" placeholder="e.g., Weekly offering, building fund donation" />
                </div>
              </div>
              <SheetFooter>
                <Button type="submit">Save Income</Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Income Log</CardTitle>
            <CardDescription>A record of all logged income.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search income..."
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
                <TableHead>Account ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Supervisor</TableHead>
                <TableHead className="hidden md:table-cell">Notes</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedIncome.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.accountId}</TableCell>
                  <TableCell>{item.date}</TableCell>
                   <TableCell>
                      <TooltipProvider>
                        <div className="flex items-center gap-1">
                          {item.positions.length > 0 && (
                             <Tooltip>
                                <TooltipTrigger asChild>
                                    <Badge variant="secondary" className="cursor-pointer">{item.positions[0]}</Badge>
                                </TooltipTrigger>
                                <TooltipContent>{item.supervisor}</TooltipContent>
                            </Tooltip>
                          )}
                          {item.positions.length > 1 && (
                             <Tooltip>
                              <TooltipTrigger asChild>
                                <Badge variant="outline" className="cursor-pointer">+{item.positions.length - 1}</Badge>
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="flex flex-col gap-1">
                                  {item.positions.slice(1).map((pos) => (
                                    <div key={pos}>{pos}</div>
                                  ))}
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          )}
                        </div>
                      </TooltipProvider>
                   </TableCell>
                  <TableCell className="hidden md:table-cell">{item.notes}</TableCell>
                  <TableCell className="text-right font-semibold">${item.amount.toFixed(2)}</TableCell>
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
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
            <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-muted-foreground">
                    Showing {paginatedIncome.length} of {filteredIncome.length} records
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
