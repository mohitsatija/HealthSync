"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Bell,
  Shield,
  Save,
  Users,
  CreditCard,
  Gauge,
  Sliders,
  Plus,
  Trash2,
  Building2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function HospitalSettingsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentTab = searchParams.get("tab") || "general";
  const [activeTab, setActiveTab] = useState(currentTab);

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleTabChange = (val: string) => {
    setActiveTab(val);
    router.replace(`?tab=${val}`, { scroll: false });
  };

  // General tab states
  const [emergency24x7, setEmergency24x7] = useState(true);
  const [autoRoomSync, setAutoRoomSync] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [opdHours, setOpdHours] = useState("08:00 AM - 08:00 PM");

  // Team tab states
  const [staffMembers, setStaffMembers] = useState([
    { id: 1, name: "Dr. Rajeshwar Sharma", role: "Chief Medical Officer", email: "rajeshwar.sharma@healthsync.in" },
    { id: 2, name: "Sunita Deshmukh", role: "Hospital Operations Admin", email: "ops@hospital.in" },
  ]);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newEmail, setNewEmail] = useState("");

  const handleAddStaff = () => {
    if (!newName || !newEmail) {
      toast.error("Please enter name and email");
      return;
    }
    setStaffMembers([
      ...staffMembers,
      {
        id: Date.now(),
        name: newName,
        role: newRole || "Administrator",
        email: newEmail,
      },
    ]);
    setNewName("");
    setNewRole("");
    setNewEmail("");
    toast.success("Staff member added");
  };

  const handleRemoveStaff = (id: number) => {
    setStaffMembers(staffMembers.filter((m) => m.id !== id));
    toast.success("Staff member removed");
  };

  // Billing tab states
  const [singleRoomRate, setSingleRoomRate] = useState("3500");
  const [icuRate, setIcuRate] = useState("8500");
  const [settlementBank, setSettlementBank] = useState("ICICI Bank Corporate **** 9021");

  // Limits tab states
  const [maxOpdPerDept, setMaxOpdPerDept] = useState("60");
  const [reservedIcuBeds, setReservedIcuBeds] = useState("2");
  const [maxEmergencyAdmissions, setMaxEmergencyAdmissions] = useState("15");

  const handleSave = () => {
    toast.success("Hospital settings saved successfully!");
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Hospital Administration Settings
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Manage hospital operations, staff access, room billing rates, and capacity limits.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full space-y-6">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Sliders className="w-4 h-4" /> General
          </TabsTrigger>
          <TabsTrigger value="team" className="flex items-center gap-2">
            <Users className="w-4 h-4" /> Team
          </TabsTrigger>
          <TabsTrigger value="billing" className="flex items-center gap-2">
            <CreditCard className="w-4 h-4" /> Billing
          </TabsTrigger>
          <TabsTrigger value="limits" className="flex items-center gap-2">
            <Gauge className="w-4 h-4" /> Limits
          </TabsTrigger>
        </TabsList>

        {/* 1. GENERAL TAB */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-teal-500" />
                <CardTitle>Hospital Operations</CardTitle>
              </div>
              <CardDescription>
                Configure emergency availability, room tracking, and OPD timings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">24x7 Emergency & Trauma Desk</Label>
                  <p className="text-xs text-slate-500">
                    Display hospital as open for 24x7 emergency admissions.
                  </p>
                </div>
                <Switch checked={emergency24x7} onCheckedChange={setEmergency24x7} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Real-time Bed & Room Sync</Label>
                  <p className="text-xs text-slate-500">
                    Broadcast live bed availability updates via Pusher.
                  </p>
                </div>
                <Switch checked={autoRoomSync} onCheckedChange={setAutoRoomSync} />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Standard OPD Hours</Label>
                  <p className="text-xs text-slate-500">
                    Displayed to patients searching for in-person appointments.
                  </p>
                </div>
                <Input
                  value={opdHours}
                  onChange={(e) => setOpdHours(e.target.value)}
                  className="w-56"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-500" />
                <CardTitle>Admin Notifications</CardTitle>
              </div>
              <CardDescription>
                Alerts for room bookings, checkouts, and new department registrations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Email Notifications</Label>
                  <p className="text-xs text-slate-500">
                    Send daily bed occupancy & appointment summaries to hospital email.
                  </p>
                </div>
                <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-500" />
                <CardTitle>Security & Credentials</CardTitle>
              </div>
              <CardDescription>
                Update your hospital portal password.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hosp-current-pw">Current Password</Label>
                <Input id="hosp-current-pw" type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hosp-new-pw">New Password</Label>
                <Input id="hosp-new-pw" type="password" placeholder="••••••••" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 2. TEAM TAB */}
        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                <CardTitle>Hospital Administration Team</CardTitle>
              </div>
              <CardDescription>
                Manage hospital coordinators, department heads, and admission desk staff.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {staffMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-3 rounded-lg border bg-slate-50/50 dark:bg-slate-800/40"
                  >
                    <div>
                      <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        {member.name}
                      </div>
                      <div className="text-xs text-slate-500 flex items-center gap-2">
                        <Badge variant="outline">{member.role}</Badge>
                        <span>{member.email}</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveStaff(member.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="p-4 border border-dashed rounded-lg space-y-4 bg-slate-50/30 dark:bg-slate-900/30">
                <h4 className="text-sm font-semibold">Add Staff Member</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Input
                    placeholder="Full Name"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                  />
                  <Input
                    placeholder="Role (e.g. Admission Desk)"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                  />
                  <Input
                    placeholder="Email Address"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                  />
                </div>
                <Button size="sm" onClick={handleAddStaff} className="flex items-center gap-1.5">
                  <Plus className="w-4 h-4" /> Add Staff
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 3. BILLING TAB */}
        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-500" />
                <CardTitle>Room Tariffs & Razorpay Settlements</CardTitle>
              </div>
              <CardDescription>
                Configure base daily room tariffs and hospital payout account.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Single Room Daily Rate (₹)</Label>
                  <Input
                    type="number"
                    value={singleRoomRate}
                    onChange={(e) => setSingleRoomRate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>ICU Bed Daily Rate (₹)</Label>
                  <Input
                    type="number"
                    value={icuRate}
                    onChange={(e) => setIcuRate(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2 pt-2">
                <Label>Corporate Settlement Bank Account</Label>
                <Input
                  value={settlementBank}
                  onChange={(e) => setSettlementBank(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 4. LIMITS TAB */}
        <TabsContent value="limits" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Gauge className="w-5 h-5 text-purple-500" />
                <CardTitle>Department & Bed Capacity Limits</CardTitle>
              </div>
              <CardDescription>
                Set daily OPD caps and reserved emergency bed thresholds.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Max OPD / Dept / Day</Label>
                <Input
                  type="number"
                  value={maxOpdPerDept}
                  onChange={(e) => setMaxOpdPerDept(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Reserved ICU Beds</Label>
                <Input
                  type="number"
                  value={reservedIcuBeds}
                  onChange={(e) => setReservedIcuBeds(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Max Emergency Admissions</Label>
                <Input
                  type="number"
                  value={maxEmergencyAdmissions}
                  onChange={(e) => setMaxEmergencyAdmissions(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end pt-2">
        <Button onClick={handleSave} className="flex items-center gap-2">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      </div>
    </div>
  );
}
