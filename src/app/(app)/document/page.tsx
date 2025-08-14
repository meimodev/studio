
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
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";

const recentDocuments = [
  { id: 1, name: "Financial Report Q1 2024", identityNumber: "FR-2024-Q1-001" },
  { id: 2, name: "Youth Camp Proposal", identityNumber: "PRO-YC-2024-003" },
  { id: 3, name: "Building Maintenance Contract", identityNumber: "CTR-BM-2024-015" },
  { id: 4, name: "Annual General Meeting Minutes", identityNumber: "AGM-2024-M-001" },
  { id: 5, name: "Charity Event Plan", identityNumber: "PRO-CE-2024-005" },
  { id: 6, name: "Volunteer Registration Forms", identityNumber: "FORM-VR-2024-010" },
  { id: 7, name: "Sermon Series Outline", identityNumber: "DOC-SS-2024-002" },
  { id: 8, name: "Pastoral Council Election Results", identityNumber: "RPT-PC-2024-001" },
];

export default function DocumentPage() {
  const [identityNumber, setIdentityNumber] = useState("DOC-2024-001");
  const [documents] = useState(recentDocuments);
  const [searchTerm, setSearchTerm] = useState("");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredDocuments = useMemo(() => {
    return documents.filter(doc =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.identityNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [documents, searchTerm]);
  
  const totalPages = Math.ceil(filteredDocuments.length / pageSize);

  const paginatedDocuments = useMemo(() => {
      const startIndex = (currentPage - 1) * pageSize;
      return filteredDocuments.slice(startIndex, startIndex + pageSize);
  }, [filteredDocuments, currentPage, pageSize]);

  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value));
    setCurrentPage(1);
  };


  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Document Settings</h1>
        <p className="text-muted-foreground">Manage document identity numbers and view recent approvals.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Identity Number Configuration</CardTitle>
          <CardDescription>Set the template for new document identity numbers.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="identity-number">Current Identity Number Template</Label>
                <Input id="identity-number" value={identityNumber} onChange={(e) => setIdentityNumber(e.target.value)} />
            </div>
            <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recently Approved Documents</CardTitle>
          <CardDescription>A list of the most recently approved documents.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
              <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                      type="search"
                      placeholder="Search documents..."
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
                <TableHead>Document Name</TableHead>
                <TableHead>Identity Number</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="font-medium">{doc.name}</TableCell>
                  <TableCell>{doc.identityNumber}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-muted-foreground">
                    Showing {paginatedDocuments.length} of {filteredDocuments.length} documents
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
