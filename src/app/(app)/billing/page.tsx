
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
  { id: 1, bill: "Hosting Web", dueDate: "2024-06-01", amount: 25.00, status: "Dibayar" },
  { id: 2, bill: "Langganan Perangkat Lunak", dueDate: "2024-06-15", amount: 49.99, status: "Tertunda" },
  { id: 3, bill: "Premi Asuransi", dueDate: "2024-05-30", amount: 150.00, status: "Jatuh Tempo" },
  { id: 4, bill: "Layanan Telepon", dueDate: "2024-06-20", amount: 75.50, status: "Tertunda" },
  { id: 5, bill: "Tagihan Listrik", dueDate: "2024-06-25", amount: 120.00, status: "Tertunda" },
  { id: 6, bill: "Tagihan Air", dueDate: "2024-06-25", amount: 60.00, status: "Dibayar" },
  { id: 7, bill: "Layanan Internet", dueDate: "2024-07-01", amount: 80.00, status: "Tertunda" },
  { id: 8, bill: "Layanan Kebersihan", dueDate: "2024-06-30", amount: 200.00, status: "Jatuh Tempo" },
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
            case "Dibayar":
                return "default";
            case "Tertunda":
                return "secondary";
            case "Jatuh Tempo":
                return "destructive";
            default:
                return "outline";
        }
    };
    
    const translateStatus = (status: string) => {
        if (status === "Paid") return "Dibayar";
        if (status === "Pending") return "Tertunda";
        if (status === "Overdue") return "Jatuh Tempo";
        return status;
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Tagihan</h1>
                <p className="text-muted-foreground">Kelola dan bayar tagihan gereja Anda.</p>
            </div>

            <Card>
                 <CardHeader>
                    <CardTitle>Tagihan Saat Ini</CardTitle>
                    <CardDescription>Gambaran umum tagihan yang belum dibayar dan sudah dibayar.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Cari tagihan..."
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
                                <TableHead>Tagihan</TableHead>
                                <TableHead>Jatuh Tempo</TableHead>
                                <TableHead className="text-right">Jumlah</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Tindakan</span>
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
                                                    <span className="sr-only">Buka menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Tindakan</DropdownMenuLabel>
                                                <DropdownMenuItem>Bayar Sekarang</DropdownMenuItem>
                                                <DropdownMenuItem>Lihat Detail</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <div className="flex justify-between items-center mt-4">
                        <span className="text-sm text-muted-foreground">
                            Menampilkan {paginatedBills.length} dari {filteredBills.length} tagihan
                        </span>
                         <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm">Baris per halaman</span>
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
                                    <span className="text-sm">Halaman</span>
                                    <Select value={String(currentPage)} onValueChange={(value) => setCurrentPage(Number(value))}>
                                    <SelectTrigger className="w-16 h-8">
                                        <SelectValue placeholder="Halaman" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNumber => (
                                            <SelectItem key={pageNumber} value={String(pageNumber)}>{pageNumber}</SelectItem>
                                        ))}
                                    </SelectContent>
                                    </Select>
                                     <span className="text-sm text-muted-foreground">dari {totalPages}</span>
                                    </div>
                                }
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                >
                                    Sebelumnya
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                >
                                    Berikutnya
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
