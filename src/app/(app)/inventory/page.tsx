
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, MoreHorizontal, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const inventoryData = [
  { id: 1, name: "Kursi", quantity: 150, status: "Tersedia" },
  { id: 2, name: "Buku Nyanyian", quantity: 25, status: "Stok Rendah" },
  { id: 3, name: "Roti Perjamuan", quantity: 500, status: "Tersedia" },
  { id: 4, name: "Lampu Proyektor", quantity: 0, status: "Habis" },
  { id: 5, name: "Amplop Persembahan", quantity: 1000, status: "Tersedia" },
  { id: 6, name: "Alkitab", quantity: 45, status: "Tersedia" },
  { id: 7, name: "Lilin", quantity: 15, status: "Stok Rendah" },
  { id: 8, name: "Mikrofon", quantity: 8, status: "Tersedia" },
];

export default function InventoryPage() {
    const [inventory, setInventory] = useState(inventoryData);
    const [open, setOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [pageSize, setPageSize] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);

    const filteredInventory = useMemo(() => {
        return inventory.filter(item =>
            Object.values(item).some(value =>
                String(value).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }, [inventory, searchTerm]);
    
    const totalPages = Math.ceil(filteredInventory.length / pageSize);

    const paginatedInventory = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;
        return filteredInventory.slice(startIndex, startIndex + pageSize);
    }, [filteredInventory, currentPage, pageSize]);

    const handlePageSizeChange = (value: string) => {
        setPageSize(Number(value));
        setCurrentPage(1);
    };

    const getStatusVariant = (status: string) => {
        switch (status) {
            case "Tersedia":
                return "default";
            case "Stok Rendah":
                return "secondary";
            case "Habis":
                return "destructive";
            default:
                return "outline";
        }
    };

  const handleAddItem = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const quantity = parseInt(formData.get("quantity") as string);
    let status = "Tersedia";
    if (quantity === 0) status = "Habis";
    else if (quantity < 30) status = "Stok Rendah";

    const newItem = {
      id: inventory.length + 1,
      name: formData.get("name") as string,
      quantity,
      status,
    };
    setInventory([newItem, ...inventory]);
    setOpen(false);
    event.currentTarget.reset();
  };

    const translateStatus = (status: string) => {
        if (status === "In Stock") return "Tersedia";
        if (status === "Low Stock") return "Stok Rendah";
        if (status === "Out of Stock") return "Habis";
        return status;
    }


    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Inventaris</h1>
                    <p className="text-muted-foreground">Lacak aset dan persediaan gereja.</p>
                </div>
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Tambah Barang
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <form onSubmit={handleAddItem}>
                            <SheetHeader>
                                <SheetTitle>Tambah Barang Inventaris Baru</SheetTitle>
                            </SheetHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nama Barang</Label>
                                    <Input id="name" name="name" placeholder="misalnya, Kursi" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="quantity">Kuantitas</Label>
                                    <Input id="quantity" name="quantity" type="number" placeholder="0" required />
                                </div>
                            </div>
                            <SheetFooter>
                                <Button type="submit">Simpan Barang</Button>
                            </SheetFooter>
                        </form>
                    </SheetContent>
                </Sheet>
            </div>

            <Card>
                 <CardHeader>
                    <CardTitle>Daftar Inventaris</CardTitle>
                    <CardDescription>Semua aset fisik dan persediaan.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Cari inventaris..."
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
                                <TableHead>Nama Barang</TableHead>
                                <TableHead className="text-center">Kuantitas</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Tindakan</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedInventory.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell className="text-center">{item.quantity}</TableCell>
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
                                                <DropdownMenuItem>Perbarui Kuantitas</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">Hapus Barang</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <div className="flex justify-between items-center mt-4">
                        <span className="text-sm text-muted-foreground">
                            Menampilkan {paginatedInventory.length} dari {filteredInventory.length} barang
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
