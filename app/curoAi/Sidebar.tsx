"use client";

import React, { useState } from "react";
import {
  Menu,
  Home,
  Plus,
  ChevronDown,
  Clock,
  Settings,
  LogOut,
  Bot,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DarkModeToggle from "@/components/DarkModeToggle";
import { logout } from "@/app/(main)/patient-auth/auth.actions";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

// Types
type ModelType = "curo-beat" | "curo-flash";
type ChatHistoryItem = {
  id: string;
  title: string;
  date: string;
  model: ModelType;
};

const SidebarComponent = ({setSelectedModel,selectedModel}:any) => {
  const router = useRouter();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [saveHistory, setSaveHistory] = useState(true);

  const handleSignOut = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success("Signed out successfully");
      router.push("/patient-auth");
    } catch (error) {
      console.error("Error signing out:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };
  

  // Dummy chat history data
  const [chatHistory, setChatHistory] = useState<ChatHistoryItem[]>([
    {
      id: "chat-1",
      title: "Headache Symptoms",
      date: "Today",
      model: "curo-beat",
    },
    {
      id: "chat-2",
      title: "Back Pain Questions",
      date: "Yesterday",
      model: "curo-flash",
    },
    {
      id: "chat-3",
      title: "Dietary Recommendations",
      date: "Feb 25, 2025",
      model: "curo-beat",
    },
    {
      id: "chat-4",
      title: "Sleep Issues",
      date: "Feb 22, 2025",
      model: "curo-flash",
    },
    {
      id: "chat-5",
      title: "Allergy Management",
      date: "Feb 20, 2025",
      model: "curo-beat",
    },
  ]);

  // Function to start a new chat (dummy functionality)
  const startNewChat = () => {
    console.log("Starting new chat with model:", selectedModel);

    // Add dummy chat to history for demonstration
    const newChat = {
      id: `chat-${chatHistory.length + 1}`,
      title: "New Conversation",
      date: "Just now",
      model: selectedModel,
    };

    setChatHistory([newChat, ...chatHistory]);
  };

  // Function to select a chat (dummy functionality)
  const selectChat = (chatId: string) => {
    console.log("Selected chat:", chatId);
  };

  // Sidebar content component to avoid duplication
  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex flex-col h-full">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
        <div className="flex items-center w-full justify-between">
          <h2 className="text-xl font-bold bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
            CuroAI
          </h2>
          <DarkModeToggle />
        </div>
      </div>

      {/* Model Selection and Actions */}
      <div className="p-4 space-y-4">
        {/* Model dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-violet-500" />
                <span className="font-medium">
                  {selectedModel === "curo-beat" ? "Curo Beat" : "Curo Flash"}
                </span>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuItem onClick={() => setSelectedModel("curo-beat")}>
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-violet-600" />
                <div className="flex flex-col">
                  <span className="font-medium">Curo Beat</span>
                  <span className="text-xs text-slate-500">
                    Comprehensive health analysis
                  </span>
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedModel("curo-flash")}>
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-fuchsia-600" />
                <div className="flex flex-col">
                  <span className="font-medium">Curo Flash</span>
                  <span className="text-xs text-slate-500">
                    Quick health responses
                  </span>
                </div>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* New Chat Button */}
        <Button
          className="w-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600"
          onClick={startNewChat}
        >
          <Plus className="h-4 w-4 mr-2" /> New Chat
        </Button>

        {/* Home Button */}
        <Button
          variant="outline"
          className="w-full justify-start border-slate-200 dark:border-slate-700"
          asChild
        >
          <Link href="/">
            <Home className="h-4 w-4 mr-2 text-slate-500" /> Home
          </Link>
        </Button>
      </div>

      {/* Chat History */}
      <div className="px-4 py-2 flex items-center text-sm text-slate-500 dark:text-slate-400">
        <Clock className="h-4 w-4 mr-2" /> Recent Chats
      </div>

      {/* Chat List with Scroll Area */}
      <ScrollArea className="flex-1 px-2">
        <div className="space-y-1 py-2">
          {chatHistory.map((chat) => {
            const ChatItem = (
              <Button
                key={chat.id}
                variant="ghost"
                className="w-full justify-start px-3 py-2 h-auto text-left"
                onClick={() => selectChat(chat.id)}
              >
                <div className="flex items-start gap-3 w-full">
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full mt-1.5",
                      chat.model === "curo-beat"
                        ? "bg-violet-500"
                        : "bg-fuchsia-500"
                    )}
                  />
                  <div className="flex flex-col w-full">
                    <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                      {chat.title}
                    </span>
                    <div className="flex justify-between items-center w-full">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {chat.date}
                      </span>
                      <span className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 dark:text-slate-400">
                        {chat.model === "curo-beat" ? "Beat" : "Flash"}
                      </span>
                    </div>
                  </div>
                </div>
              </Button>
            );
            
            return isMobile ? (
              <SheetClose key={chat.id} asChild>
                {ChatItem}
              </SheetClose>
            ) : (
              ChatItem
            );
          })}
        </div>
      </ScrollArea>

      {/* Footer Settings */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={() => setSettingsOpen(true)}
        >
          <Settings className="h-4 w-4 mr-2 text-slate-500" />
          <span>Settings</span>
        </Button>

        <Button
          variant="ghost"
          disabled={isLoggingOut}
          onClick={handleSignOut}
          className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <LogOut className="h-4 w-4 mr-2" />
          <span>{isLoggingOut ? "Signing Out..." : "Sign Out"}</span>
        </Button>
      </div>
    </div>
  );

  // Mobile Sidebar with Sheet
  const MobileSidebar = () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="fixed z-50 top-4 left-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full shadow-md"
        >
          <Menu className="h-5 w-5 text-slate-700 dark:text-slate-200" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-72">
        <SidebarContent isMobile={true} />
      </SheetContent>
    </Sheet>
  );

  // Desktop Sidebar
  const DesktopSidebar = () => (
    <div className="fixed top-0 left-0 z-40 h-full w-72 bg-white dark:bg-slate-900 shadow-xl border-r border-slate-200 dark:border-slate-700 flex flex-col">
      <SidebarContent isMobile={false} />
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <MobileSidebar />
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <DesktopSidebar />
      </div>

      {/* CuroAI Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>CuroAI Settings</DialogTitle>
            <DialogDescription>
              Customize your CuroAI Health Assistant preferences.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Default AI Model</Label>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Switch between structured Beat or fast Flash mode.
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={selectedModel === "curo-beat" ? "default" : "outline"}
                  onClick={() => {
                    setSelectedModel("curo-beat");
                    toast.success("Switched to Curo Beat");
                  }}
                >
                  Beat
                </Button>
                <Button
                  size="sm"
                  variant={selectedModel === "curo-flash" ? "default" : "outline"}
                  onClick={() => {
                    setSelectedModel("curo-flash");
                    toast.success("Switched to Curo Flash");
                  }}
                >
                  Flash
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Theme</Label>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Toggle light or dark appearance.
                </p>
              </div>
              <DarkModeToggle />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Save Recent Chats</Label>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Keep recent conversations in the sidebar.
                </p>
              </div>
              <Switch checked={saveHistory} onCheckedChange={setSaveHistory} />
            </div>

            <div className="pt-2 border-t flex justify-between items-center">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => {
                  setChatHistory([]);
                  toast.success("Recent chat history cleared");
                }}
              >
                Clear History
              </Button>
              <Button size="sm" onClick={() => setSettingsOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SidebarComponent;