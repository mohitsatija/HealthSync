"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Bell,
  Lock,
  User,
  Shield,
  Clock,
  Video,
  Save,
  Users,
  CreditCard,
  Gauge,
  Sliders,
  Plus,
  Trash2,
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

export default function DoctorSettingsPage() {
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
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [autoAcceptVirtual, setAutoAcceptVirtual] = useState(false);
  const [consultationBuffer, setConsultationBuffer] = useState("15");

  // Team tab states
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: "Nurse Anjali Sharma", role: "Head Clinic Nurse", email: "anjali@clinic.com" },
    { id: 2, name: "Rahul Verma", role: "Receptionist / OPD Coordinator", email: "rahul@clinic.com" },
  ]);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberRole, setNewMemberRole] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");

  const handleAddTeamMember = () => {
    if (!newMemberName || !newMemberEmail) {
      toast.error("Please fill in name and email");
      return;
    }
    setTeamMembers([
      ...teamMembers,
      {
        id: Date.now(),
        name: newMemberName,
        role: newMemberRole || "Assistant",
        email: newMemberEmail,
      },
    ]);
    setNewMemberName("");
    setNewMemberRole("");
    setNewMemberEmail("");
    toast.success("Team member added");
  };

  const handleRemoveMember = (id: number) => {
    setTeamMembers(teamMembers.filter((m) => m.id !== id));
    toast.success("Team member removed");
  };

  // Billing tab states
  const [consultationFee, setConsultationFee] = useState("500");
  const [followupFee, setFollowupFee] = useState("300");
  const [payoutBank, setPayoutBank] = useState("HDFC Bank **** 4812");

  // Limits tab states
  const [maxPatientsPerDay, setMaxPatientsPerDay] = useState("25");
  const [maxOpdQueue, setMaxOpdQueue] = useState("40");
  const [emergencySlots, setEmergencySlots] = useState("5");

  const handleSave = () => {
    toast.success("Settings updated successfully!");
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Account & Practice Settings
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Configure your consultation preferences, team members, billing, and patient limits.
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
                <Video className="w-5 h-5 text-indigo-500" />
                <CardTitle>Consultation Preferences</CardTitle>
              </div>
              <CardDescription>
                Manage your appointment availability and virtual meet controls.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Auto-confirm Virtual Appointments</Label>
                  <p className="text-xs text-slate-500">
                    Automatically confirm patient bookings when slots are available.
                  </p>
                </div>
                <Switch
                  checked={autoAcceptVirtual}
                  onCheckedChange={setAutoAcceptVirtual}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Buffer Time Between Appointments</Label>
                  <p className="text-xs text-slate-500">
                    Minimum break minutes required between consecutive patient consultations.
                  </p>
                </div>
                <Input
                  type="number"
                  value={consultationBuffer}
                  onChange={(e) => setConsultationBuffer(e.target.value)}
                  className="w-24"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-500" />
                <CardTitle>Notifications</CardTitle>
              </div>
              <CardDescription>
                Choose how and when you want to receive patient consultation alerts.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Email Alerts</Label>
                  <p className="text-xs text-slate-500">
                    Receive new booking notices and appointment cancellations via email.
                  </p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">SMS Alerts</Label>
                  <p className="text-xs text-slate-500">
                    Receive urgent OPD queue updates and emergency requests via SMS.
                  </p>
                </div>
                <Switch
                  checked={smsNotifications}
                  onCheckedChange={setSmsNotifications}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-500" />
                <CardTitle>Security & Password</CardTitle>
              </div>
              <CardDescription>
                Update password and practice security credentials.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" placeholder="••••••••" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" placeholder="••••••••" />
                </div>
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
                <CardTitle>Clinic Team & Staff</CardTitle>
              </div>
              <CardDescription>
                Add staff, nurses, and receptionists to coordinate OPD patient queues and appointments.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {teamMembers.map((member) => (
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
                      onClick={() => handleRemoveMember(member.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="p-4 border border-dashed rounded-lg space-y-4 bg-slate-50/30 dark:bg-slate-900/30">
                <h4 className="text-sm font-semibold">Add New Team Member</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Input
                    placeholder="Full Name"
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                  />
                  <Input
                    placeholder="Role (e.g. Nurse, Assistant)"
                    value={newMemberRole}
                    onChange={(e) => setNewMemberRole(e.target.value)}
                  />
                  <Input
                    placeholder="Email Address"
                    value={newMemberEmail}
                    onChange={(e) => setNewMemberEmail(e.target.value)}
                  />
                </div>
                <Button size="sm" onClick={handleAddTeamMember} className="flex items-center gap-1.5">
                  <Plus className="w-4 h-4" /> Add Member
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
                <CardTitle>Consultation Fees & Payouts</CardTitle>
              </div>
              <CardDescription>
                Configure consultation charges and payout banking details.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Standard Online Consultation Fee (₹)</Label>
                  <Input
                    type="number"
                    value={consultationFee}
                    onChange={(e) => setConsultationFee(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Follow-up Consultation Fee (₹)</Label>
                  <Input
                    type="number"
                    value={followupFee}
                    onChange={(e) => setFollowupFee(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <Label>Linked Payout Account</Label>
                <Input
                  value={payoutBank}
                  onChange={(e) => setPayoutBank(e.target.value)}
                />
                <p className="text-xs text-slate-500">
                  Patient online payments are deposited directly via Razorpay settlements.
                </p>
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
                <CardTitle>Daily Capacity & OPD Limits</CardTitle>
              </div>
              <CardDescription>
                Prevent overbooking by setting maximum patient capacity per day.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Max Virtual Consults / Day</Label>
                  <Input
                    type="number"
                    value={maxPatientsPerDay}
                    onChange={(e) => setMaxPatientsPerDay(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Max Physical OPD Queue</Label>
                  <Input
                    type="number"
                    value={maxOpdQueue}
                    onChange={(e) => setMaxOpdQueue(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Reserved Emergency Slots</Label>
                  <Input
                    type="number"
                    value={emergencySlots}
                    onChange={(e) => setEmergencySlots(e.target.value)}
                  />
                </div>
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
