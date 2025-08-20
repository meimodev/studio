
"use client"

import * as React from "react";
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
import { PlusCircle, MoreHorizontal, Search, Droplet, FileText, Smartphone, AlertCircle, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


const membersData = [
  { id: 1, account: { name: "John Doe", email: "john.doe@example.com", phone: "123-456-7890", positions: ["Pastor"] }, column: { name: "Alpha" }, baptize: "Yes", sidi: "", married: "Yes", hasAppAccess: true, createdAt: "2023-01-15" },
  { id: 2, account: { name: "Jane Smith", email: "jane.smith@example.com", phone: "234-567-8901", positions: ["Deacon"] }, column: { name: "Beta" }, baptize: "", sidi: "Yes", married: "", hasAppAccess: false, createdAt: "2023-02-20" },
  { id: 3, account: { name: "Sam Wilson", email: "sam.wilson@example.com", phone: "345-678-9012", positions: ["Elder"] }, column: { name: "Alpha" }, baptize: "Yes", sidi: "Yes", married: "Yes", hasAppAccess: true, createdAt: "2023-03-10" },
  { id: 4, account: { name: "Alice Johnson", email: "alice.j@example.com", phone: "456-789-0123", positions: ["Member"] }, column: { name: "Gamma" }, baptize: "", sidi: "", married: "", hasAppAccess: false, createdAt: "2023-04-01" },
  { id: 5, account: { name: "Michael Brown", email: "michael.b@example.com", phone: "567-890-1234", positions: ["Member", "Choir Member", "Elder","BPMS"] }, column: { name: "Beta" }, baptize: "Yes", sidi: "Yes", married: "", hasAppAccess: true, createdAt: "2023-05-12" },
  { id: 6, account: { name: "Emily Davis", email: "emily.d@example.com", phone: "678-901-2345", positions: ["Choir Leader"] }, column: { name: "Gamma" }, baptize: "", sidi: "", married: "Yes", hasAppAccess: false, createdAt: "2023-06-18" },
  { id: 7, account: { name: "David Garcia", email: "david.g@example.com", phone: "789-012-3456", positions: ["Member"] }, column: { name: "Alpha" }, baptize: "Yes", sidi: "Yes", married: "", hasAppAccess: false, createdAt: "2023-07-22" },
  { id: 8, account: { name: "Sarah Miller", email: "sarah.m@example.com", phone: "890-123-4567", positions: ["Sunday School Teacher", "Youth Leader"] }, column: { name: "Beta" }, baptize: "", sidi: "", married: "Yes", hasAppAccess: true, createdAt: "2023-08-30" },
];

type Member = typeof membersData[0];

const EditMemberSheet = ({
    open,
    onOpenChange,
    editingMember,
    members,
    setMembers,
    availablePositions
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingMember: Member | null;
    members: Member[];
    setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
    availablePositions: string[];
}) => {
    const [positions, setPositions] = React.useState<string[]>([]);

    React.useEffect(() => {
        if (editingMember) {
            setPositions(editingMember.account.positions);
        } else {
            setPositions([]);
        }
    }, [editingMember]);

    const handleAddPositionFromSelect = (position: string) => {
        if (position && !positions.includes(position)) {
            setPositions([...positions, position]);
        }
    };
    
    const handleRemovePosition = (positionToRemove: string) => {
        setPositions(positions.filter(p => p !== positionToRemove));
    };

    const handleAddOrUpdateMember = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
       
        const memberData = {
          account: {
            name: formData.get("name") as string,
            email: formData.get("email") as string,
            phone: formData.get("phone") as string,
            positions: positions,
          },
          column: { name: formData.get("column") as string },
          baptize: formData.get("baptize") as string,
          sidi: formData.get("sidi") as string,
          married: formData.get("married") as string,
          hasAppAccess: (formData.get("hasAppAccess") as string) === "on",
        };

        if (editingMember) {
            setMembers(members.map(m => m.id === editingMember.id ? { ...editingMember, ...memberData } : m));
        } else {
            const newMember = {
                id: members.length > 0 ? Math.max(...members.map(c => c.id)) + 1 : 1,
                ...memberData,
                createdAt: new Date().toISOString().split('T')[0],
            };
            setMembers([...members, newMember]);
        }

        onOpenChange(false);
        event.currentTarget.reset();
        setPositions([]);
      };

    return (
        <Sheet open={open} onOpenChange={(isOpen) => {
            if (!isOpen) {
                setPositions([]);
            }
            onOpenChange(isOpen);
        }}>
          <SheetTrigger asChild>
            <Button onClick={() => onOpenChange(true)}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Member
            </Button>
          </SheetTrigger>
          <SheetContent>
            <form onSubmit={handleAddOrUpdateMember}>
              <SheetHeader>
                <SheetTitle>{editingMember ? 'Edit Member' : 'Add New Member'}</SheetTitle>
                <SheetDescription>
                  {editingMember ? 'Update the details for this member.' : 'Fill in the details below to add a new member.'}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" placeholder="John Doe" defaultValue={editingMember?.account.name} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" placeholder="name@example.com" defaultValue={editingMember?.account.email} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" placeholder="123-456-7890" defaultValue={editingMember?.account.phone} />
                </div>
                <div className="space-y-2">
                  <Label>Positions</Label>
                  <div className="flex flex-wrap gap-2">
                      {positions.map(pos => (
                          <Badge key={pos} variant="secondary" className="flex items-center gap-1">
                              {pos}
                              <button type="button" onClick={() => handleRemovePosition(pos)} className="rounded-full hover:bg-muted-foreground/20 p-0.5">
                                <X className="h-3 w-3" />
                              </button>
                          </Badge>
                      ))}
                  </div>
                   <Select onValueChange={handleAddPositionFromSelect}>
                        <SelectTrigger>
                            <SelectValue placeholder="Add from existing positions..." />
                        </SelectTrigger>
                        <SelectContent>
                            {availablePositions.filter(p => p !== "All" && !positions.includes(p)).map(pos => (
                                <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="column">Column</Label>
                    <Select name="column" defaultValue={editingMember?.column.name}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a column" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Alpha">Alpha</SelectItem>
                            <SelectItem value="Beta">Beta</SelectItem>
                            <SelectItem value="Gamma">Gamma</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="baptize">Baptized</Label>
                    <Input id="baptize" name="baptize" placeholder="input document registration number" defaultValue={editingMember?.baptize} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="sidi">Sidi</Label>
                    <Input id="sidi" name="sidi" placeholder="input document registration number" defaultValue={editingMember?.sidi} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="married">Married</Label>
                    <Input id="married" name="married" placeholder="input document registration number" defaultValue={editingMember?.married} />
                </div>
                 <div className="flex items-center space-x-2">
                    <Checkbox id="hasAppAccess" name="hasAppAccess" defaultChecked={editingMember?.hasAppAccess} />
                    <Label htmlFor="hasAppAccess">Has App Access</Label>
                </div>
              </div>
              <SheetFooter>
                <Button type="submit">{editingMember ? 'Save Changes' : 'Save Member'}</Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
    )
}

export default function MembersPage() {
  const [members, setMembers] = useState(membersData);
  const [open, setOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [columnFilter, setColumnFilter] = useState("All");
  const [positionFilter, setPositionFilter] = useState("All");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const availableColumns = useMemo(() => ["All", ...Array.from(new Set(membersData.map(m => m.column.name)))], []);
  const availablePositions = useMemo(() => {
    const allPositions = membersData.flatMap(m => m.account.positions);
    return ["All", ...Array.from(new Set(allPositions))];
  }, []);
  
  const filteredMembers = useMemo(() => {
    return members.filter(member => {
        const searchMatch = Object.values(member.account).some(value =>
            Array.isArray(value) ? value.join(' ').toLowerCase().includes(searchTerm.toLowerCase()) : String(value).toLowerCase().includes(searchTerm.toLowerCase())
        ) || member.column.name.toLowerCase().includes(searchTerm.toLowerCase());

        const columnMatch = columnFilter === "All" || member.column.name === columnFilter;

        const positionMatch = positionFilter === "All" || member.account.positions.includes(positionFilter);

        return searchMatch && columnMatch && positionMatch;
    });
  }, [members, searchTerm, columnFilter, positionFilter]);

  const totalPages = Math.ceil(filteredMembers.length / pageSize);

  const paginatedMembers = useMemo(() => {
      const startIndex = (currentPage - 1) * pageSize;
      return filteredMembers.slice(startIndex, startIndex + pageSize);
  }, [filteredMembers, currentPage, pageSize]);

  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value));
    setCurrentPage(1);
  };
  
  const handleDelete = (id: number) => {
    setMembers(members.filter(m => m.id !== id));
  };

  const openSheet = (member: Member | null = null) => {
    setEditingMember(member);
    setOpen(true);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold font-headline">Members</h1>
            <p className="text-muted-foreground">Manage your church's member directory.</p>
        </div>
        <EditMemberSheet 
            open={open}
            onOpenChange={(isOpen) => {
                if (!isOpen) setEditingMember(null);
                setOpen(isOpen);
            }}
            editingMember={editingMember}
            members={members}
            setMembers={setMembers}
            availablePositions={availablePositions}
        />
      </div>

       <Card>
          <CardContent className="p-4">
               <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Information</AlertTitle>
                  <AlertDescription>
                    This page allows you to manage church members. You can add, edit, and filter members.
                  </AlertDescription>
                </Alert>
          </CardContent>
        </Card>

      <Card>
        <CardHeader>
            <CardTitle>Member List</CardTitle>
            <CardDescription>A list of all members in your church.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex gap-4 mb-4">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search members..."
                        className="pl-8 w-full"
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
                <Select value={columnFilter} onValueChange={(value) => {
                    setColumnFilter(value);
                    setCurrentPage(1);
                }}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by column" />
                    </SelectTrigger>
                    <SelectContent>
                        {availableColumns.map(col => (
                            <SelectItem key={col} value={col}>{col}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Select value={positionFilter} onValueChange={(value) => {
                    setPositionFilter(value);
                    setCurrentPage(1);
                }}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by position" />
                    </SelectTrigger>
                    <SelectContent>
                        {availablePositions.map(pos => (
                            <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <span>{member.account.name}</span>
                      {member.baptize && <TooltipProvider><Tooltip><TooltipTrigger><Droplet className="h-4 w-4 text-blue-500" /></TooltipTrigger><TooltipContent>Baptized</TooltipContent></Tooltip></TooltipProvider>}
                      {member.sidi && <TooltipProvider><Tooltip><TooltipTrigger><FileText className="h-4 w-4 text-green-500" /></TooltipTrigger><TooltipContent>Sidi</TooltipContent></Tooltip></TooltipProvider>}
                      {member.hasAppAccess && <TooltipProvider><Tooltip><TooltipTrigger><Smartphone className="h-4 w-4 text-gray-500" /></TooltipTrigger><TooltipContent>Has App Access</TooltipContent></Tooltip></TooltipProvider>}
                    </div>
                    <div className="text-xs text-muted-foreground">Column {member.column.name}</div>
                  </TableCell>
                  <TableCell>{member.account.phone}</TableCell>
                   <TableCell>
                      <TooltipProvider>
                        <div className="flex items-center gap-1">
                          {member.account.positions.length > 0 && (
                            <Badge variant="secondary">{member.account.positions[0]}</Badge>
                          )}
                          {member.account.positions.length > 1 && (
                             <Tooltip>
                              <TooltipTrigger asChild>
                                <Badge variant="outline">+{member.account.positions.length - 1}</Badge>
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="flex flex-col gap-1">
                                  {member.account.positions.slice(1).map((pos) => (
                                    <div key={pos}>{pos}</div>
                                  ))}
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          )}
                        </div>
                      </TooltipProvider>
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
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => openSheet(member)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(member.id)}>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
            <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-muted-foreground">
                    Showing {paginatedMembers.length} of {filteredMembers.length} members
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

    