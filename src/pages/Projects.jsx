import { useState } from "react";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { projects as initialProjects } from "../data/projects";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: "", client: "", status: "", startDate: "", totalHours: 0 });
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", client: "", status: "Active", startDate: "", totalHours: 0 });

  const handleEditClick = (project) => {
    setEditingId(project.id);
    setEditFormData({ 
      name: project.name, 
      client: project.client, 
      status: project.status,
      startDate: project.startDate,
      totalHours: project.totalHours
    });
  };

  const handleSaveEdit = (id) => {
    setProjects(projects.map(p => 
      p.id === id ? { ...p, ...editFormData } : p
    ));
    setEditingId(null);
  };

  const handleDeleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const handleAddProject = () => {
    const id = `PRJ-${Math.floor(1000 + Math.random() * 9000)}`;
    setProjects([...projects, { id, ...newProject }]);
    setNewProject({ name: "", client: "", status: "Active", startDate: "", totalHours: 0 });
    setIsAddDialogOpen(false);
  };

  const getStatusStyles = (status) => {
    return status === "Active" 
      ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
      : "bg-slate-50 text-slate-600 border-slate-200";
  };

  const getClients = () => {
    return [...new Set(projects.map(p => p.client))];
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground mt-2">Manage your active and inactive projects.</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 h-12 px-8 rounded-lg font-bold">
              <Plus className="mr-2 h-4 w-4" /> New Project
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Project</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Project Name</label>
                <Input 
                  placeholder="e.g. Mobile App Redesign" 
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Client</label>
                <Input 
                  placeholder="Client name" 
                  value={newProject.client}
                  onChange={(e) => setNewProject({...newProject, client: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Start Date</label>
                <Input 
                  type="date"
                  value={newProject.startDate}
                  onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Status</label>
                <Select 
                  value={newProject.status} 
                  onValueChange={(v) => setNewProject({...newProject, status: v})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleAddProject}>Create Project</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-xl shadow-slate-100">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="h-14">
                <TableHead className="px-8 font-bold text-slate-400 uppercase text-xs tracking-wide">Project Name</TableHead>
                <TableHead className="font-bold text-slate-400 uppercase text-xs tracking-wide">Client</TableHead>
                <TableHead className="font-bold text-slate-400 uppercase text-xs tracking-wide">Start Date</TableHead>
                <TableHead className="text-right font-bold text-slate-400 uppercase text-xs tracking-wide">Hours</TableHead>
                <TableHead className="text-center font-bold text-slate-400 uppercase text-xs tracking-wide">Status</TableHead>
                <TableHead className="text-right px-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id} className="h-16 border-slate-50 group hover:bg-slate-50/30 transition-colors">
                  {editingId === project.id ? (
                    <>
                      <TableCell className="px-8">
                        <Input 
                          value={editFormData.name} 
                          onChange={(e) => setEditFormData({...editFormData, name: e.target.value})}
                          className="h-10 text-sm"
                        />
                      </TableCell>
                      <TableCell>
                        <Input 
                          value={editFormData.client} 
                          onChange={(e) => setEditFormData({...editFormData, client: e.target.value})}
                          className="h-10 text-sm"
                        />
                      </TableCell>
                      <TableCell>
                        <Input 
                          type="date"
                          value={editFormData.startDate} 
                          onChange={(e) => setEditFormData({...editFormData, startDate: e.target.value})}
                          className="h-10 text-sm"
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <Input 
                          type="number"
                          value={editFormData.totalHours} 
                          onChange={(e) => setEditFormData({...editFormData, totalHours: e.target.value})}
                          className="h-10 text-sm w-24 ml-auto"
                        />
                      </TableCell>
                      <TableCell className="text-center">
                        <Select 
                          value={editFormData.status} 
                          onValueChange={(v) => setEditFormData({...editFormData, status: v})}
                        >
                          <SelectTrigger className="h-10 w-28 mx-auto">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="Inactive">Inactive</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button size="sm" variant="ghost" onClick={() => handleSaveEdit(project.id)}>
                            <Check className="h-4 w-4 text-green-600" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                            <X className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell className="px-8 font-semibold text-slate-800">{project.name}</TableCell>
                      <TableCell className="text-slate-600">{project.client}</TableCell>
                      <TableCell className="text-slate-400 font-medium">{project.startDate}</TableCell>
                      <TableCell className="text-right text-slate-800 font-semibold">{project.totalHours}h</TableCell>
                      <TableCell className="text-center">
                        <Badge className={`font-bold text-xs border ${getStatusStyles(project.status)}`}>
                          {project.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" onClick={() => handleEditClick(project)} className="h-8 w-8">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Trash2 className="h-4 w-4 text-red-500" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will permanently delete <strong>{project.name}</strong> from your records.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  className="bg-red-600 hover:bg-red-700"
                                  onClick={() => handleDeleteProject(project.id)}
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
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
