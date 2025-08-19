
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const approvalData = [
  { id: 1, item: "Pembelian sistem suara baru", requester: "John Doe", date: "2024-05-18", status: "Tertunda" },
  { id: 2, item: "Anggaran acara kelompok pemuda", requester: "Jane Smith", date: "2024-05-17", status: "Disetujui" },
  { id: 3, item: "Kontrak pemeliharaan gedung", requester: "Sam Wilson", date: "2024-05-16", status: "Ditolak" },
  { id: 4, item: "Proposal desain ulang situs web", requester: "Alice Johnson", date: "2024-05-15", status: "Tertunda" },
  { id: 5, item: "Pendanaan perjalanan misi", requester: "Chris Lee", date: "2024-05-14", status: "Disetujui" },
  { id: 6, item: "Acara penjangkauan komunitas", requester: "Patricia Green", date: "2024-05-13", status: "Tertunda" },
  { id: 7, item: "Perekrutan anggota staf baru", requester: "Michael Brown", date: "2024-05-12", status: "Ditolak" },
  { id: 8, item: "Kurikulum sekolah minggu", requester: "Sarah Davis", date: "2024-05-11", status: "Disetujui" },
];

export default function ApprovalPage() {
    const [approvals, setApprovals] = useState(approvalData);
    const [searchTerm, setSearchTerm] = useState("");
    const [pageSize, setPageSize] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);

    const filteredApprovals = useMemo(() => {
        return approvals.filter(approval =>
            Object.values(approval).some(value =>
                String(value).toLowerCase().includes(searchTerm.toLowerCase())
            )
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
            case "Disetujui":
                return "default";
            case "Tertunda":
                return "secondary";
            case "Ditolak":
                return "destructive";
            default:
                return "outline";
        }
    };
    
    const translateStatus = (status: string) => {
        if (status === "Pending") return "Tertunda";
        if (status === "Approved") return "Disetujui";
        if (status === "Rejected") return "Ditolak";
        return status;
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Persetujuan</h1>
                    <p className="text-muted-foreground">Kelola persetujuan untuk operasional gereja.</p>
                </div>
            </div>

            <Card>
                 <CardHeader>
                    <CardTitle>Permintaan Persetujuan</CardTitle>
                    <CardDescription>Tinjau dan tindak lanjuti permintaan yang tertunda.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Cari persetujuan..."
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
                                <TableHead>Item</TableHead>
                                <TableHead>Pemohon</TableHead>
                                <TableHead>Tanggal</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Tindakan</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedApprovals.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.item}</TableCell>
                                    <TableCell>{item.requester}</TableCell>
                                    <TableCell>{item.date}</TableCell>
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
                                                <DropdownMenuItem>Setujui</DropdownMenuItem>
                                                <DropdownMenuItem>Tolak</DropdownMenuItem>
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
                            Menampilkan {paginatedApprovals.length} dari {filteredApprovals.length} permintaan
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
