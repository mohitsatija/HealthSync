"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  PhoneCall,
  Ambulance,
  AlertTriangle,
  Hospital,
  MapPin,
  Clock,
  Bot,
  ArrowLeft,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const emergencyHelplines = [
  { name: "National Emergency", number: "112", desc: "Police, Fire & Medical" },
  { name: "Ambulance Service", number: "108", desc: "24x7 Emergency Medical Response" },
  { name: "Maternity Ambulance", number: "102", desc: "Maternal & Infant Transport" },
  { name: "Health Helpline", number: "1075", desc: "24x7 Medical Guidance" },
];

const emergencyHospitals = [
  {
    name: "Apollo Spectra Hospital",
    city: "Jaipur, Rajasthan",
    address: "Plot No. 1, Tonk Road, Near Gopalpura Flyover",
    phone: "+91 141-2720000",
    icu: "ICU & Trauma Ready",
  },
  {
    name: "Max Super Speciality Hospital",
    city: "New Delhi, Delhi",
    address: "1, 2, Press Enclave Marg, Saket Institutional Area",
    phone: "+91 11-26515050",
    icu: "24x7 Emergency & Cardiac Care",
  },
  {
    name: "Manipal Hospital Bengaluru",
    city: "Bengaluru, Karnataka",
    address: "98, HAL Old Airport Road, Kodihalli",
    phone: "+91 80-25024444",
    icu: "Quaternary Emergency & ICU",
  },
];

export default function EmergencyPage() {
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleEmergencyRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim() || !symptoms.trim()) {
      toast.error("Please fill in your name, phone number, and emergency details.");
      return;
    }
    setSubmitted(true);
    toast.success("Emergency request logged! An on-call coordinator will contact you immediately.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-red-50/60 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-8 space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center text-sm text-slate-600 hover:text-red-600 dark:text-slate-400 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
          </Link>

          <div className="rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 text-white p-6 md:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
                <ShieldAlert className="w-4 h-4" />
                24x7 Emergency Services (No Login Required)
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">
                Immediate Medical Assistance
              </h1>
              <p className="text-red-100 max-w-2xl text-sm md:text-base">
                If this is a life-threatening emergency, call 108 or 112 immediately. You can also request an urgent doctor callback or check 24x7 emergency hospitals below.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Button
                asChild
                size="lg"
                className="bg-white text-red-600 hover:bg-red-50 font-bold"
              >
                <a href="tel:108">
                  <Ambulance className="w-5 h-5 mr-2" /> Call 108 Ambulance
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white bg-white/10 hover:bg-white/20"
              >
                <Link href="/curoAi">
                  <Bot className="w-5 h-5 mr-2" /> CuroAI First Aid
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* National Helplines */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {emergencyHelplines.map((h) => (
            <Card key={h.number} className="border-red-100 dark:border-red-900/40 shadow-sm">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {h.name}
                  </p>
                  <p className="text-2xl font-extrabold text-red-600 dark:text-red-400">
                    {h.number}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{h.desc}</p>
                </div>
                <a
                  href={`tel:${h.number}`}
                  className="p-3 rounded-full bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 transition-colors"
                >
                  <PhoneCall className="w-5 h-5" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Urgent Callback Form */}
          <Card className="shadow-md border-red-100 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600 dark:text-red-400">
                <AlertTriangle className="w-5 h-5" />
                Request Urgent Emergency Callback
              </CardTitle>
              <CardDescription>
                Bypass login during emergencies. Extra priority charges may apply for emergency dispatch.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                    Emergency Request Submitted
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Our emergency desk has received your request for{" "}
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {patientName}
                    </span>{" "}
                    ({phone}). Keep your phone reachable.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setPatientName("");
                      setPhone("");
                      setLocation("");
                      setSymptoms("");
                    }}
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleEmergencyRequest} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="em-name">Patient Name *</Label>
                      <Input
                        id="em-name"
                        placeholder="e.g. Aarav Sharma"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="em-phone">Contact Number *</Label>
                      <Input
                        id="em-phone"
                        placeholder="+91 98XXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="em-loc">Current City / Address</Label>
                    <Input
                      id="em-loc"
                      placeholder="e.g. Malviya Nagar, Jaipur"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="em-symp">Emergency Details / Symptoms *</Label>
                    <Textarea
                      id="em-symp"
                      placeholder="Describe the emergency (e.g. chest pain, severe injury, breathing difficulty)..."
                      rows={3}
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="destructive"
                    className="w-full font-semibold"
                    size="lg"
                  >
                    <PhoneCall className="w-4 h-4 mr-2" /> Request Immediate Assistance
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* 24x7 Partner Hospitals */}
          <Card className="shadow-md border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hospital className="w-5 h-5 text-teal-600" />
                24x7 Emergency Partner Hospitals
              </CardTitle>
              <CardDescription>
                Direct emergency desk numbers for immediate admission and ICU support.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {emergencyHospitals.map((hosp, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border bg-slate-50/70 dark:bg-slate-800/50 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                        {hosp.name}
                      </h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-teal-500" />
                        {hosp.address}, {hosp.city}
                      </p>
                    </div>
                    <Badge variant="secondary" className="shrink-0">
                      <Clock className="w-3 h-3 mr-1" /> 24x7
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {hosp.icu}
                    </span>
                    <Button asChild size="sm" variant="outline">
                      <a href={`tel:${hosp.phone}`}>
                        <PhoneCall className="w-3.5 h-3.5 mr-1.5 text-red-500" />
                        {hosp.phone}
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
