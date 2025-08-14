
"use client"

import { useState } from "react";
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
import { PlusCircle, MoreHorizontal } from "lucide-react";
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
  { id: 1, number: 101, name: "Alpha" },
  { id: 2, number: 102, name: "Beta" },
  { id: 3, number: 103, name: "Gamma" },
];

export default function ColumnManagementPage() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [open, setOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);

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
            <h1 className="text-3xl font-bold font-headline">Column Management</h1>
            <p className="text-muted-foreground">Manage your church's columns.</p>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button onClick={openSheet}>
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

      <Card>
        <CardHeader>
            <CardTitle>Column List</CardTitle>
            <CardDescription>Total columns: {columns.length}</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Number</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {columns.map((column) => (
                <TableRow key={column.id}>
                  <TableCell className="font-medium">{column.number}</TableCell>
                  <TableCell>{column.name}</TableCell>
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
      </Card>
    </div>
  );
}
