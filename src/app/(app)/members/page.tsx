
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
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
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

const membersData = [
  { id: 1, name: "John Doe", email: "john.doe@example.com", phone: "123-456-7890", joined: "2023-01-15" },
  { id: 2, name: "Jane Smith", email: "jane.smith@example.com", phone: "234-567-8901", joined: "2023-02-20" },
  { id: 3, name: "Sam Wilson", email: "sam.wilson@example.com", phone: "345-678-9012", joined: "2023-03-10" },
  { id: 4, name: "Alice Johnson", email: "alice.j@example.com", phone: "456-789-0123", joined: "2023-04-01" },
  { id: 5, name: "Michael Brown", email: "michael.b@example.com", phone: "567-890-1234", joined: "2023-05-12" },
  { id: 6, name: "Emily Davis", email: "emily.d@example.com", phone: "678-901-2345", joined: "2023-06-18" },
  { id: 7, name: "David Garcia", email: "david.g@example.com", phone: "789-012-3456", joined: "2023-07-22" },
  { id: 8, name: "Sarah Miller", email: "sarah.m@example.com", phone: "890-123-4567", joined: "2023-08-30" },
];

export default function MembersPage() {
  const [members, setMembers] = useState(membersData);
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  
  const filteredMembers = useMemo(() => {
    return members.filter(member =>
        Object.values(member).some(value =>
            String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );
  }, [members, searchTerm]);

  const totalPages = Math.ceil(filteredMembers.length / pageSize);

  const paginatedMembers = useMemo(() => {
      const startIndex = (currentPage - 1) * pageSize;
      return filteredMembers.slice(startIndex, startIndex + pageSize);
  }, [filteredMembers, currentPage, pageSize]);

  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value));
    setCurrentPage(1);
  };

  const handleAddMember = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newMember = {
      id: members.length + 1,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      joined: new Date().toISOString().split('T')[0],
    };
    setMembers([...members, newMember]);
    setOpen(false);
    event.currentTarget.reset();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold font-headline">Anggota</h1>
            <p className="text-muted-foreground">Kelola direktori anggota gereja Anda.</p>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Tambah Anggota
            </Button>
          </SheetTrigger>
          <SheetContent>
            <form onSubmit={handleAddMember}>
              <SheetHeader>
                <SheetTitle>Tambah Anggota Baru</SheetTitle>
                <SheetDescription>
                  Isi detail di bawah ini untuk menambahkan anggota baru ke direktori.
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input id="name" name="name" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Alamat Email</Label>
                  <Input id="email" name="email" type="email" placeholder="nama@contoh.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Nomor Telepon</Label>
                  <Input id="phone" name="phone" placeholder="123-456-7890" />
                </div>
              </div>
              <SheetFooter>
                <Button type="submit">Simpan Anggota</Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Daftar Anggota</CardTitle>
            <CardDescription>Daftar semua anggota di gereja Anda.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Cari anggota..."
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
                <TableHead>Nama</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead className="hidden md:table-cell">Telepon</TableHead>
                <TableHead>Tanggal Bergabung</TableHead>
                <TableHead>
                  <span className="sr-only">Tindakan</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-medium">{member.name}</TableCell>
                  <TableCell className="hidden md:table-cell">{member.email}</TableCell>
                  <TableCell className="hidden md:table-cell">{member.phone}</TableCell>
                  <TableCell>{member.joined}</TableCell>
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
                        <DropdownMenuItem>Ubah</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Hapus</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
            <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-muted-foreground">
                    Menampilkan {paginatedMembers.length} dari {filteredMembers.length} anggota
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
