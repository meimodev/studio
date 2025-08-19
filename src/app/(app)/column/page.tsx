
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
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Column {
    id: number;
    number: number;
    name: string;
}

const initialColumns: Column[] = [
  { id: 1, number: 101, name: "Alfa" },
  { id: 2, number: 102, name: "Beta" },
  { id: 3, number: 103, name: "Gamma" },
  { id: 4, number: 201, name: "Delta" },
  { id: 5, number: 202, name: "Epsilon" },
  { id: 6, number: 203, name: "Zeta" },
  { id: 7, number: 301, name: "Eta" },
  { id: 8, number: 302, name: "Theta" },
];

export default function ColumnManagementPage() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [open, setOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredColumns = useMemo(() => {
      return columns.filter(column =>
          column.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          String(column.number).includes(searchTerm)
      );
  }, [columns, searchTerm]);
  
  const totalPages = Math.ceil(filteredColumns.length / pageSize);

  const paginatedColumns = useMemo(() => {
      const startIndex = (currentPage - 1) * pageSize;
      return filteredColumns.slice(startIndex, startIndex + pageSize);
  }, [filteredColumns, currentPage, pageSize]);

  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value));
    setCurrentPage(1);
  };

  const handleAddOrUpdateColumn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const columnData = {
      number: parseInt(formData.get("number") as string, 10),
      name: formData.get("name") as string,
    };

    if (editingColumn) {
      setColumns(columns.map(c => c.id === editingColumn.id ? { ...c, ...columnData } : c));
    } else {
      const newColumn = {
        id: columns.length > 0 ? Math.max(...columns.map(c => c.id)) + 1 : 1,
        ...columnData,
      };
      setColumns([...columns, newColumn]);
    }

    setEditingColumn(null);
    setOpen(false);
    event.currentTarget.reset();
  };

  const handleEdit = (column: Column) => {
    setEditingColumn(column);
    setOpen(true);
  };
  
  const handleDelete = (id: number) => {
    setColumns(columns.filter(c => c.id !== id));
  };

  const openSheet = () => {
    setEditingColumn(null);
    setOpen(true);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold font-headline">Manajemen Kolom</h1>
            <p className="text-muted-foreground">Kelola kolom gereja Anda.</p>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button onClick={openSheet}>
              <PlusCircle className="mr-2 h-4 w-4" /> Tambah Kolom
            </Button>
          </SheetTrigger>
          <SheetContent>
            <form onSubmit={handleAddOrUpdateColumn}>
              <SheetHeader>
                <SheetTitle>{editingColumn ? 'Ubah Kolom' : 'Tambah Kolom Baru'}</SheetTitle>
              </SheetHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="number">Nomor Kolom</Label>
                  <Input id="number" name="number" type="number" placeholder="misalnya, 101" defaultValue={editingColumn?.number} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Kolom</Label>
                  <Input id="name" name="name" placeholder="misalnya, Alfa" defaultValue={editingColumn?.name} required />
                </div>
              </div>
              <SheetFooter>
                <Button type="submit">{editingColumn ? 'Simpan Perubahan' : 'Simpan Kolom'}</Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Daftar Kolom</CardTitle>
            <CardDescription>Total kolom: {columns.length}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Cari kolom..."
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
                <TableHead>Nomor</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>
                  <span className="sr-only">Tindakan</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedColumns.map((column) => (
                <TableRow key={column.id}>
                  <TableCell className="font-medium">{column.number}</TableCell>
                  <TableCell>{column.name}</TableCell>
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
                        <DropdownMenuItem onClick={() => handleEdit(column)}>Ubah</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(column.id)}>Hapus</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
            <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-muted-foreground">
                    Menampilkan {paginatedColumns.length} dari {filteredColumns.length} kolom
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
