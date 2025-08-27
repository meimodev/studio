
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
  { id: 1, name: "Chairs", quantity: 150, status: "In Stock", condition: "Good" },
  { id: 2, name: "Hymn Books", quantity: 25, status: "Low Stock", condition: "Used" },
  { id: 3, name: "Communion Wafers", quantity: 500, status: "In Stock", condition: "New" },
  { id: 4, name: "Projector Bulbs", quantity: 0, status: "Out of Stock", condition: "N/A" },
  { id: 5, name: "Offering Envelopes", quantity: 1000, status: "In Stock", condition: "New" },
  { id: 6, name: "Bibles", quantity: 45, status: "In Stock", condition: "Used" },
  { id: 7, name: "Candles", quantity: 15, status: "Low Stock", condition: "New" },
  { id: 8, name: "Microphones", quantity: 8, status: "In Stock", condition: "Good" },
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
            case "In Stock":
                return "default";
            case "Low Stock":
                return "secondary";
            case "Out of Stock":
                return "destructive";
            default:
                return "outline";
        }
    };
    
    const getConditionVariant = (condition: string) => {
        switch (condition) {
            case "New":
                return "default";
            case "Good":
                return "secondary";
            case "Used":
                return "outline";
            default:
                return "outline";
        }
    };

  const handleAddItem = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const quantity = parseInt(formData.get("quantity") as string);
    let status = "In Stock";
    if (quantity === 0) status = "Out of Stock";
    else if (quantity < 30) status = "Low Stock";

    const newItem = {
      id: inventory.length + 1,
      name: formData.get("name") as string,
      quantity,
      status,
      condition: formData.get("condition") as string,
    };
    setInventory([newItem, ...inventory]);
    setOpen(false);
    event.currentTarget.reset();
  };

    const translateStatus = (status: string) => {
        if (status === "In Stock") return "In Stock";
        if (status === "Low Stock") return "Low Stock";
        if (status === "Out of Stock") return "Out of Stock";
        return status;
    }


    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Inventory</h1>
                    <p className="text-muted-foreground">Track church assets and supplies.</p>
                </div>
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Item
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <form onSubmit={handleAddItem}>
                            <SheetHeader>
                                <SheetTitle>Add New Inventory Item</SheetTitle>
                            </SheetHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Item Name</Label>
                                    <Input id="name" name="name" placeholder="e.g., Chairs" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="quantity">Quantity</Label>
                                    <Input id="quantity" name="quantity" type="number" placeholder="0" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="condition">Condition</Label>
                                    <Input id="condition" name="condition" placeholder="e.g., New, Used, Good" required />
                                </div>
                            </div>
                            <SheetFooter>
                                <Button type="submit">Save Item</Button>
                            </SheetFooter>
                        </form>
                    </SheetContent>
                </Sheet>
            </div>

            <Card>
                 <CardHeader>
                    <CardTitle>Inventory List</CardTitle>
                    <CardDescription>All physical assets and supplies.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search inventory..."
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
                                <TableHead>Item Name</TableHead>
                                <TableHead>Condition</TableHead>
                                <TableHead className="text-center">Quantity</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedInventory.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell>
                                        <Badge variant={getConditionVariant(item.condition) as any}>{item.condition}</Badge>
                                    </TableCell>
                                    <TableCell className="text-center">{item.quantity}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusVariant(item.status) as any}>{translateStatus(item.status)}</Badge>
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
                                                <DropdownMenuItem>Update Quantity</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">Delete Item</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <div className="flex justify-between items-center mt-4">
                        <span className="text-sm text-muted-foreground">
                            Showing {paginatedInventory.length} of {filteredInventory.length} items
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
