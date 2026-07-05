import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { FolderOpen, Plus, Copy, Trash2, Check, Pencil } from "lucide-react";
import { toast } from "sonner";
import {
  SavedResume,
  listResumes,
  createResume,
  duplicateResume,
  renameResume,
  deleteResume,
  setCurrentId,
} from "@/lib/resumeLibrary";

interface Props {
  currentId: string | null;
  currentName: string;
  onLoad: (r: SavedResume) => void;
  onNew: (r: SavedResume) => void;
  onRenameCurrent: (name: string) => void;
}

export const ResumeLibraryButton = ({ currentId, currentName, onLoad, onNew, onRenameCurrent }: Props) => {
  const [open, setOpen] = useState(false);
  const [resumes, setResumes] = useState<SavedResume[]>([]);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const refresh = () => setResumes(listResumes());

  useEffect(() => {
    if (open) refresh();
  }, [open]);

  const handleNew = () => {
    const r = createResume(newName.trim() || "Untitled Resume");
    setNewName("");
    onNew(r);
    setOpen(false);
    toast.success("New resume created");
  };

  const handleLoad = (r: SavedResume) => {
    setCurrentId(r.id);
    onLoad(r);
    setOpen(false);
  };

  const handleDuplicate = (id: string) => {
    const copy = duplicateResume(id);
    if (copy) { refresh(); toast.success("Duplicated"); }
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this resume? This cannot be undone.")) return;
    deleteResume(id);
    refresh();
    toast.success("Deleted");
  };

  const startRename = (r: SavedResume) => { setEditingId(r.id); setEditValue(r.name); };
  const commitRename = (id: string) => {
    renameResume(id, editValue.trim() || "Untitled Resume");
    if (id === currentId) onRenameCurrent(editValue.trim() || "Untitled Resume");
    setEditingId(null);
    refresh();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 max-w-[200px]">
          <FolderOpen className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{currentName || "My Resumes"}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>My Resumes</DialogTitle>
          <DialogDescription>Store multiple versions locally in this browser. Duplicate to A/B test formats or tailor for each role.</DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 items-center">
          <Input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New resume name (e.g. Frontend Roles)"
            onKeyDown={(e) => { if (e.key === "Enter") handleNew(); }}
          />
          <Button onClick={handleNew} className="gap-2 shrink-0"><Plus className="h-4 w-4" /> New</Button>
        </div>

        <div className="max-h-[420px] overflow-y-auto space-y-2 mt-2">
          {resumes.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">No saved resumes yet.</p>
          )}
          {resumes.map((r) => {
            const active = r.id === currentId;
            return (
              <div key={r.id} className={`flex items-center gap-2 p-3 rounded-md border ${active ? "border-primary bg-primary/5" : "border-border"}`}>
                {active && <Check className="h-4 w-4 text-primary shrink-0" />}
                <div className="flex-1 min-w-0">
                  {editingId === r.id ? (
                    <Input
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") commitRename(r.id); }}
                      onBlur={() => commitRename(r.id)}
                      autoFocus
                      className="h-8"
                    />
                  ) : (
                    <>
                      <div className="font-medium truncate">{r.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {r.template} · Updated {new Date(r.updatedAt).toLocaleDateString()}
                      </div>
                    </>
                  )}
                </div>
                <Button variant="ghost" size="icon" onClick={() => startRename(r)} className="h-8 w-8"><Pencil className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="icon" onClick={() => handleDuplicate(r.id)} className="h-8 w-8"><Copy className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(r.id)} className="h-8 w-8 text-destructive hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
                {!active && (
                  <Button size="sm" onClick={() => handleLoad(r)}>Open</Button>
                )}
              </div>
            );
          })}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
