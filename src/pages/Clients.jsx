import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  Search,
} from "lucide-react";

import { clients as initialClients } from "../data/clients";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function Clients() {
  const [clients, setClients] = useState(initialClients);

  const [editingId, setEditingId] = useState(null);

  const [editFormData, setEditFormData] = useState({
    name: "",
    email: "",
  });

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [newClient, setNewClient] = useState({
    name: "",
    email: "",
  });

  // SEARCH STATE
  const [searchQuery, setSearchQuery] = useState("");

  // FILTERED CLIENTS
  const filteredClients = clients.filter((client) => {
    const query = searchQuery.toLowerCase();

    return (
      client.name.toLowerCase().includes(query) ||
      client.email.toLowerCase().includes(query)
    );
  });

  const handleEditClick = (client) => {
    setEditingId(client.id);

    setEditFormData({
      name: client.name,
      email: client.email,
    });
  };

  const handleSaveEdit = (id) => {
    setClients((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              ...editFormData,
            }
          : c
      )
    );

    setEditingId(null);
  };

  const handleDeleteClient = (id) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAddClient = () => {
    if (!newClient.name || !newClient.email) return;

    const id = `CLT-${Math.floor(1000 + Math.random() * 9000)}`;

    setClients((prev) => [
      ...prev,
      {
        id,
        ...newClient,
      },
    ]);

    setNewClient({
      name: "",
      email: "",
    });

    setIsAddDialogOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Clients
          </h1>

          <p className="text-muted-foreground mt-2">
            Manage your customers and their information.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          {/* SEARCH */}
          <div className="relative w-full sm:w-[320px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />

            <Input
              placeholder="Search clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 rounded-xl border-slate-200 bg-white shadow-sm focus-visible:ring-blue-500"
            />
          </div>

          {/* ADD CLIENT */}
          <Dialog
            open={isAddDialogOpen}
            onOpenChange={setIsAddDialogOpen}
          >
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 h-12 px-8 rounded-xl font-bold shadow-lg shadow-blue-100">
                <Plus className="mr-2 h-4 w-4" />
                Add Client
              </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[420px] rounded-2xl border-none">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">
                  Add New Client
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-5 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">
                    Full Name
                  </label>

                  <Input
                    placeholder="John Doe"
                    value={newClient.name}
                    onChange={(e) =>
                      setNewClient({
                        ...newClient,
                        name: e.target.value,
                      })
                    }
                    className="h-12 rounded-xl border-slate-200"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">
                    Email Address
                  </label>

                  <Input
                    placeholder="john@example.com"
                    value={newClient.email}
                    onChange={(e) =>
                      setNewClient({
                        ...newClient,
                        email: e.target.value,
                      })
                    }
                    className="h-12 rounded-xl border-slate-200"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsAddDialogOpen(false)}
                  className="rounded-xl"
                >
                  Cancel
                </Button>

                <Button
                  onClick={handleAddClient}
                  className="bg-blue-600 hover:bg-blue-700 rounded-xl"
                >
                  Create Client
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* TABLE */}
      <Card className="border-none shadow-xl shadow-slate-100 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/70">
              <TableRow className="h-14">
                <TableHead className="px-8 font-bold text-slate-400 uppercase text-xs tracking-wide">
                  Client
                </TableHead>

                <TableHead className="font-bold text-slate-400 uppercase text-xs tracking-wide">
                  Email
                </TableHead>

                <TableHead className="text-right px-8"></TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredClients.length > 0 ? (
                filteredClients.map((client) => (
                  <TableRow
                    key={client.id}
                    className="h-16 border-slate-50 hover:bg-slate-50/40 transition-colors"
                  >
                    {editingId === client.id ? (
                      <>
                        <TableCell className="px-8">
                          <Input
                            value={editFormData.name}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                name: e.target.value,
                              })
                            }
                            className="h-10 rounded-lg"
                          />
                        </TableCell>

                        <TableCell>
                          <Input
                            value={editFormData.email}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                email: e.target.value,
                              })
                            }
                            className="h-10 rounded-lg"
                          />
                        </TableCell>

                        <TableCell className="text-right pr-8">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() =>
                                handleSaveEdit(client.id)
                              }
                              className="hover:bg-green-50"
                            >
                              <Check className="h-4 w-4 text-green-600" />
                            </Button>

                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setEditingId(null)}
                              className="hover:bg-red-50"
                            >
                              <X className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell className="px-8">
                          <div className="flex items-center gap-4">
                            {/* AVATAR */}
                            <div className="h-11 w-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                              {client.name
                                ?.split(" ")
                                .map((word) => word[0])
                                .join("")
                                .slice(0, 2)
                                .toUpperCase()}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-800">
                                {client.name}
                              </p>

                              <p className="text-xs text-slate-400 mt-1">
                                {client.id}
                              </p>
                            </div>
                          </div>
                        </TableCell>

                        <TableCell className="text-slate-600">
                          {client.email}
                        </TableCell>

                        <TableCell className="text-right pr-8">
                          <div className="flex justify-end gap-2 opacity-70 hover:opacity-100 transition-opacity">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                handleEditClick(client)
                              }
                              className="h-9 w-9 rounded-lg hover:bg-slate-100"
                            >
                              <Pencil className="h-4 w-4 text-slate-600" />
                            </Button>

                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-9 w-9 rounded-lg hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                              </AlertDialogTrigger>

                              <AlertDialogContent className="rounded-2xl">
                                <AlertDialogHeader>
                                  <AlertDialogTitle>
                                    Delete Client?
                                  </AlertDialogTitle>

                                  <AlertDialogDescription>
                                    This will permanently delete{" "}
                                    <strong>{client.name}</strong>{" "}
                                    from your records.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>

                                <AlertDialogFooter>
                                  <AlertDialogCancel>
                                    Cancel
                                  </AlertDialogCancel>

                                  <AlertDialogAction
                                    className="bg-red-600 hover:bg-red-700"
                                    onClick={() =>
                                      handleDeleteClient(client.id)
                                    }
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="h-40 text-center"
                  >
                    <div className="flex flex-col items-center justify-center gap-2">
                      <p className="text-lg font-semibold text-slate-700">
                        No clients found
                      </p>

                      <p className="text-sm text-slate-400">
                        Try searching with a different name or email
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}