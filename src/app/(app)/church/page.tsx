
"use client"

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { PlusCircle, MoreHorizontal, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


interface Column {
    id: number;
    number: number;
    name: string;
}

const initialColumns: Column[] = [
  { id: 1, number: 101, name: "Alpha" },
  { id: 2, number: 102, name: "Beta" },
  { id: 3, number: 103, name: "Gamma" },
  { id: 4, number: 201, name: "Delta" },
  { id: 5, number: 202, name: "Epsilon" },
  { id: 6, number: 203, name: "Zeta" },
  { id: 7, number: 301, name: "Eta" },
  { id: 8, number: 302, name: "Theta" },
];

interface Position {
  id: number;
  name: string;
}

const initialPositions: Position[] = [
    { id: 1, name: "Pastor" },
    { id: 2, name: "Deacon" },
    { id: 3, name: "Elder" },
    { id: 4, name: "Member" },
    { id: 5, name: "Choir Member" },
    { id: 6, name: "BPMS" },
    { id: 7, name: "Choir Leader" },
    { id: 8, name: "Sunday School Teacher" },
    { id: 9, name: "Youth Leader" },
];


export default function ChurchProfilePage() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [open, setOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [positions, setPositions] = useState<Position[]>(initialPositions);
  const [positionOpen, setPositionOpen] = useState(false);
  const [editingPosition, setEditingPosition] = useState<Position | null>(null);
  const [positionSearchTerm, setPositionSearchTerm] = useState("");

  const filteredColumns = useMemo(() => {
      return columns.filter(column =>
          column.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          String(column.number).includes(searchTerm)
      );
  }, [columns, searchTerm]);
  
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

  const filteredPositions = useMemo(() => {
      return positions.filter(position =>
          position.name.toLowerCase().includes(positionSearchTerm.toLowerCase())
      );
  }, [positions, positionSearchTerm]);
  
  const handleAddOrUpdatePosition = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const positionData = {
      name: formData.get("name") as string,
    };

    if (editingPosition) {
      setPositions(positions.map(p => p.id === editingPosition.id ? { ...p, ...positionData } : p));
    } else {
      const newPosition = {
        id: positions.length > 0 ? Math.max(...positions.map(p => p.id)) + 1 : 1,
        ...positionData,
      };
      setPositions([...positions, newPosition]);
    }

    setEditingPosition(null);
    setPositionOpen(false);
    event.currentTarget.reset();
  };
  
  const handleEditPosition = (position: Position) => {
    setEditingPosition(position);
    setPositionOpen(true);
  };
  
  const handleDeletePosition = (id: number) => {
    setPositions(positions.filter(p => p.id !== id));
  };

  const openPositionSheet = () => {
    setEditingPosition(null);
    setPositionOpen(true);
  }


  return (
    <div className="flex flex-col gap-6">
        <div>
            <h1 className="text-3xl font-bold font-headline">Church Profile</h1>
            <p className="text-muted-foreground">Manage your church's public information and columns.</p>
        </div>
        <Accordion type="multiple" defaultValue={["item-1", "item-2", "item-3"]} className="space-y-6">
          <AccordionItem value="item-1" className="border-none">
             <Card>
                <AccordionTrigger className="p-0 hover:no-underline [&>svg]:mr-6">
                  <CardHeader className="flex-1 text-left">
                    <CardTitle>Church Information</CardTitle>
                    <CardDescription>
                      Update the details for your church. This information may be visible to members.
                    </CardDescription>
                  </CardHeader>
                </AccordionTrigger>
                <AccordionContent>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="church-name">Church Name</Label>
                      <Input id="church-name" defaultValue="Grace Community Church" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input id="address" defaultValue="123 Blessing Ave, Faith City, FS 12345" />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input id="phone" defaultValue="(123) 456-7890" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" defaultValue="contact@gracecommunity.com" />
                        </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="about">About the Church</Label>
                      <Textarea
                        id="about"
                        rows={5}
                        defaultValue="Grace Community Church is a family of believers dedicated to knowing God and making Him known. We are committed to the teachings of the Bible and fostering a community of faith, hope, and love."
                      />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button>Save Changes</Button>
                  </CardFooter>
                </AccordionContent>
              </Card>
          </AccordionItem>
          
           <AccordionItem value="item-2" className="border-none">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <AccordionTrigger className="p-0 hover:no-underline flex-1 text-left">
                      <div>
                          <CardTitle>Column Management</CardTitle>
                          <CardDescription>Manage your church columns. Total columns: {columns.length}</CardDescription>
                      </div>
                    </AccordionTrigger>
                     <div className="pr-6">
                        <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button onClick={(e) => { e.stopPropagation(); openSheet(); }}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Column
                            </Button>
                        </SheetTrigger>
                        <SheetContent>
                            <form onSubmit={handleAddOrUpdateColumn}>
                            <SheetHeader>
                                <SheetTitle>{editingColumn ? 'Edit Column' : 'Add New Column'}</SheetTitle>
                            </SheetHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                <Label htmlFor="number">Column Number</Label>
                                <Input id="number" name="number" type="number" placeholder="e.g., 101" defaultValue={editingColumn?.number} required />
                                </div>
                                <div className="space-y-2">
                                <Label htmlFor="name">Column Name</Label>
                                <Input id="name" name="name" placeholder="e.g., Alpha" defaultValue={editingColumn?.name} required />
                                </div>
                            </div>
                            <SheetFooter>
                                <Button type="submit">{editingColumn ? 'Save Changes' : 'Save Column'}</Button>
                            </SheetFooter>
                            </form>
                        </SheetContent>
                        </Sheet>
                     </div>
                </CardHeader>
                <AccordionContent>
                  <CardContent>
                      <div className="mb-4">
                          <div className="relative">
                              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                              <Input
                                  type="search"
                                  placeholder="Search columns..."
                                  className="pl-8 w-full"
                                  value={searchTerm}
                                  onChange={(e) => {
                                      setSearchTerm(e.target.value);
                                  }}
                              />
                          </div>
                      </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="py-2">Number</TableHead>
                          <TableHead className="py-2">Name</TableHead>
                          <TableHead className="py-2">
                            <span className="sr-only">Actions</span>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredColumns.map((column) => (
                          <TableRow key={column.id}>
                            <TableCell className="font-medium py-2">{column.number}</TableCell>
                            <TableCell className="py-2">{column.name}</TableCell>
                            <TableCell className="text-right py-2">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button aria-haspopup="true" size="icon" variant="ghost">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Toggle menu</span>
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                  <DropdownMenuItem onClick={() => handleEdit(column)}>Edit</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(column.id)}>Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </AccordionContent>
              </Card>
          </AccordionItem>
          
           <AccordionItem value="item-3" className="border-none">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <AccordionTrigger className="p-0 hover:no-underline flex-1 text-left">
                      <div>
                          <CardTitle>Position Management</CardTitle>
                          <CardDescription>Manage member positions. Total positions: {positions.length}</CardDescription>
                      </div>
                    </AccordionTrigger>
                    <div className="pr-6">
                        <Sheet open={positionOpen} onOpenChange={setPositionOpen}>
                        <SheetTrigger asChild>
                            <Button onClick={(e) => { e.stopPropagation(); openPositionSheet(); }}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Position
                            </Button>
                        </SheetTrigger>
                        <SheetContent>
                            <form onSubmit={handleAddOrUpdatePosition}>
                            <SheetHeader>
                                <SheetTitle>{editingPosition ? 'Edit Position' : 'Add New Position'}</SheetTitle>
                            </SheetHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                <Label htmlFor="name">Position Name</Label>
                                <Input id="name" name="name" placeholder="e.g., Pastor" defaultValue={editingPosition?.name} required />
                                </div>
                            </div>
                            <SheetFooter>
                                <Button type="submit">{editingPosition ? 'Save Changes' : 'Save Position'}</Button>
                            </SheetFooter>
                            </form>
                        </SheetContent>
                        </Sheet>
                    </div>
                </CardHeader>
                <AccordionContent>
                  <CardContent>
                      <div className="mb-4">
                          <div className="relative">
                              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                              <Input
                                  type="search"
                                  placeholder="Search positions..."
                                  className="pl-8 w-full"
                                  value={positionSearchTerm}
                                  onChange={(e) => {
                                      setPositionSearchTerm(e.target.value);
                                  }}
                              />
                          </div>
                      </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="py-2">Name</TableHead>
                          <TableHead className="py-2">
                            <span className="sr-only">Actions</span>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredPositions.map((position) => (
                          <TableRow key={position.id}>
                            <TableCell className="font-medium py-2">{position.name}</TableCell>
                            <TableCell className="text-right py-2">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button aria-haspopup="true" size="icon" variant="ghost">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Toggle menu</span>
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                  <DropdownMenuItem onClick={() => handleEditPosition(position)}>Edit</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive" onClick={() => handleDeletePosition(position.id)}>Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </AccordionContent>
              </Card>
          </AccordionItem>
        </Accordion>
    </div>
  );
}

    