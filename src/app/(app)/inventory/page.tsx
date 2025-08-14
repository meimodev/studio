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
import { Badge } from "@/components/ui/badge";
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const inventoryData = [
  { id: 1, name: "Chairs", quantity: 150, status: "In Stock" },
  { id: 2, name: "Hymn Books", quantity: 25, status: "Low Stock" },
  { id: 3, name: "Communion Wafers", quantity: 500, status: "In Stock" },
  { id: 4, name: "Projector Bulbs", quantity: 0, status: "Out of Stock" },
];

export default function InventoryPage() {
    const [inventory, setInventory] = useState(inventoryData);
    const [open, setOpen] = useState(false);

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
    };
    setInventory([newItem, ...inventory]);
    setOpen(false);
    event.currentTarget.reset();
  };


    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Inventory</h1>
                    <p className="text-muted-foreground">Keep track of church assets and supplies.</p>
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
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Item Name</TableHead>
                                <TableHead className="text-center">Quantity</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {inventory.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell className="text-center">{item.quantity}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusVariant(item.status) as any}>{item.status}</Badge>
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
                                                <DropdownMenuItem className="text-destructive">Remove Item</DropdownMenuItem>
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
