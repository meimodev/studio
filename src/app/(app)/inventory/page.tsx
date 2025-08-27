
"use client"

import { useState, useMemo } from "react";
import { formatDistanceToNow } from "date-fns";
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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


const inventoryData = [
  { id: 1, name: "Chairs", quantity: 150, condition: "Good", location: "Main Hall", lastUpdate: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), updatedBy: "Admin Bob", positions: ["Administrator"] },
  { id: 2, name: "Hymn Books", quantity: 25, condition: "Used", location: "Sanctuary", lastUpdate: new Date(new Date().setDate(new Date().getDate() - 10)).toISOString(), updatedBy: "Deacon Mary", positions: ["Deacon"] },
  { id: 3, name: "Communion Wafers", quantity: 500, condition: "New", location: "Storage Room A", lastUpdate: new Date(new Date().setHours(new Date().getHours() - 5)).toISOString(), updatedBy: "Pastor John", positions: ["Pastor", "Worship Leader"] },
  { id: 4, name: "Projector Bulbs", quantity: 0, condition: "N/A", location: "AV Booth", lastUpdate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString(), updatedBy: "Admin Bob", positions: ["Administrator"] },
  { id: 5, name: "Offering Envelopes", quantity: 1000, condition: "New", location: "Office", lastUpdate: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), updatedBy: "Admin Bob", positions: ["Administrator"] },
  { id: 6, name: "Bibles", quantity: 45, condition: "Used", location: "Library", lastUpdate: new Date(new Date().setMinutes(new Date().getMinutes() - 30)).toISOString(), updatedBy: "Deacon Mary", positions: ["Deacon", "Librarian"] },
  { id: 7, name: "Candles", quantity: 15, condition: "New", location: "Chapel", lastUpdate: new Date(new Date().setHours(new Date().getHours() - 1)).toISOString(), updatedBy: "Pastor John", positions: ["Pastor"] },
  { id: 8, name: "Microphones", quantity: 8, condition: "Good", location: "AV Booth", lastUpdate: new Date(new Date().setDate(new Date().getDate() - 7)).toISOString(), updatedBy: "Admin Bob", positions: ["Administrator", "AV Team"] },
];

export default function InventoryPage() {
    const [inventory] = useState(inventoryData);
    const [searchTerm, setSearchTerm] = useState("");
    const [pageSize, setPageSize] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);

    const filteredInventory = useMemo(() => {
        return inventory.filter(item =>
            Object.values(item).some(value => {
                if (Array.isArray(value)) {
                    return value.join(' ').toLowerCase().includes(searchTerm.toLowerCase());
                }
                return String(value).toLowerCase().includes(searchTerm.toLowerCase());
            })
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

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Inventory</h1>
                    <p className="text-muted-foreground">Track church assets and supplies.</p>
                </div>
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
                                <TableHead>Location</TableHead>
                                <TableHead>Condition</TableHead>
                                <TableHead className="text-center">Quantity</TableHead>
                                <TableHead>Last Update</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedInventory.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell>{item.location}</TableCell>
                                    <TableCell>
                                        <Badge variant={getConditionVariant(item.condition) as any}>{item.condition}</Badge>
                                    </TableCell>
                                    <TableCell className="text-center">{item.quantity}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col gap-1">
                                            <span>{formatDistanceToNow(new Date(item.lastUpdate), { addSuffix: true })}</span>
                                            <TooltipProvider>
                                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                  by
                                                  {item.positions.length > 0 && (
                                                    <Badge variant="secondary">{item.positions[0]}</Badge>
                                                  )}
                                                  {item.positions.length > 1 && (
                                                     <Tooltip>
                                                      <TooltipTrigger asChild>
                                                        <Badge variant="outline">+{item.positions.length - 1}</Badge>
                                                      </TooltipTrigger>
                                                      <TooltipContent>
                                                         <p className="font-semibold mb-2">Updated by: {item.updatedBy}</p>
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
                                        </div>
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
