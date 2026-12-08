"use client";

import React, { useState } from "react";
import {
  FileText,
  FileArchive,
  Search,
  Download,
  Eye,
  Upload,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const sampleDoctorDocuments = [
  {
    id: "doc-001",
    name: "Medical Practitioner License Certificate",
    date: "January 10, 2024",
    type: "PDF",
    size: "2.1 MB",
    category: "Credential",
    uploadedBy: "Medical Council",
  },
  {
    id: "doc-002",
    name: "Hospital Affiliation Agreement",
    date: "March 15, 2024",
    type: "PDF",
    size: "1.4 MB",
    category: "Contract",
    uploadedBy: "Hospital Admin",
  },
  {
    id: "doc-003",
    name: "Specialization Board Certification",
    date: "July 22, 2023",
    type: "PDF",
    size: "3.5 MB",
    category: "Credential",
    uploadedBy: "Board of Medicine",
  },
  {
    id: "doc-004",
    name: "Clinical Trial Guidelines & Protocols",
    date: "October 05, 2024",
    type: "PDF",
    size: "4.8 MB",
    category: "Guidelines",
    uploadedBy: "Department Head",
  },
];

export default function DoctorDocumentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(sampleDoctorDocuments.map((doc) => doc.category))),
  ];

  const filteredDocuments = sampleDoctorDocuments.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Doctor Documents
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Manage your medical licenses, certifications, and clinical guidelines.
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Upload className="w-4 h-4" /> Upload Document
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocuments.map((doc) => (
          <Card key={doc.id} className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">
                    {doc.name}
                  </CardTitle>
                  <p className="text-xs text-slate-400">{doc.date}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Size: {doc.size}</span>
                <Badge variant="secondary">{doc.category}</Badge>
              </div>
              <div className="text-xs text-slate-400">
                Uploaded by: {doc.uploadedBy}
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="w-full flex items-center gap-1.5">
                  <Eye className="w-4 h-4" /> View
                </Button>
                <Button variant="outline" size="sm" className="w-full flex items-center gap-1.5">
                  <Download className="w-4 h-4" /> Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
