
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
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


const expensesData = [
  { id: 1, date: "2024-05-03", amount: 450.00, accountId: "EXP-001", notes: "Utilities - Electricity bill", supervisor: "Admin Bob", positions: ["Administrator"] },
  { id: 2, date: "2024-05-05", amount: 120.75, accountId: "EXP-002", notes: "Supplies - Office supplies", supervisor: "Admin Bob", positions: ["Administrator"] },
  { id: 3, date: "2024-05-10", amount: 2500.00, accountId: "EXP-003", notes: "Salary - Pastor's salary", supervisor: "Pastor John", positions: ["Senior Pastor", "Finance Committee"] },
  { id: 4, date: "2024-05-12", amount: 300.00, accountId: "EXP-004", notes: "Maintenance - Plumbing repair", supervisor: "Deacon Mary", positions: ["Deacon"] },
  { id: 5, date: "2024-05-15", amount: 500.00, accountId: "EXP-005", notes: "Outreach - Community event supplies", supervisor: "Youth Leader", positions: ["Youth Leader"] },
  { id: 6, date: "2024-05-18", amount: 75.00, accountId: "EXP-002", notes: "Supplies - Sunday school materials", supervisor: "Admin Bob", positions: ["Administrator", "Sunday School Teacher"] },
  { id: 7, date: "2024-05-20", amount: 1200.00, accountId: "EXP-003", notes: "Salary - Admin staff salary", supervisor: "Pastor John", positions: ["Senior Pastor"] },
  { id: 8, date: "2024-05-22", amount: 85.50, accountId: "EXP-001", notes: "Utilities - Water bill", supervisor: "Admin Bob", positions: ["Administrator"] },
];

export default function ExpensesPage() {
  const [expenses] = useState(expensesData);
  const [searchTerm, setSearchTerm] = useState("");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense =>
        Object.values(expense).some(value => {
            if (Array.isArray(value)) {
                return value.join(' ').toLowerCase().includes(searchTerm.toLowerCase());
            }
            return String(value).toLowerCase().includes(searchTerm.toLowerCase());
        })
    );
  }, [expenses, searchTerm]);
  
  const totalPages = Math.ceil(filteredExpenses.length / pageSize);

  const paginatedExpenses = useMemo(() => {
      const startIndex = (currentPage - 1) * pageSize;
      return filteredExpenses.slice(startIndex, startIndex + pageSize);
  }, [filteredExpenses, currentPage, pageSize]);

  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value));
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold font-headline">Expenses</h1>
            <p className="text-muted-foreground">Track and manage all church expenses.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Expense Log</CardTitle>
            <CardDescription>A record of all logged expenses.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search expenses..."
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
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedExpenses.map((item) => (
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
                </TableRow>
              ))}
            </TableBody>
          </Table>
            <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-muted-foreground">
                    Showing {paginatedExpenses.length} of {filteredExpenses.length} expenses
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
