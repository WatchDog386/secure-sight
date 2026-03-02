import { useState } from "react";
import { users } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, UserPlus, MoreHorizontal, Edit, Trash2, Lock, Unlock } from "lucide-react";
import { motion } from "framer-motion";

const AdminUserManagement = () => {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);

  const filtered = users
    .filter((u) => roleFilter === "all" || u.role === roleFilter)
    .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  const toggleSelect = (id: number) => {
    setSelectedUsers((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  return (
    <div className="cyber-border rounded-lg p-5 glow-box">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3">
        <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">User Management</h3>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 h-8 text-sm bg-muted/30 border-border w-full sm:w-48"
            />
          </div>
          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1 h-8 text-xs font-display">
            <UserPlus className="w-3.5 h-3.5" /> Add User
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-1 mb-4">
        {["all", "admin", "analyst", "user"].map((r) => (
          <button
            key={r}
            onClick={() => setRoleFilter(r)}
            className={`px-2.5 py-1 rounded text-xs font-mono uppercase transition-colors ${
              roleFilter === r ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {r} {r !== "all" && `(${users.filter((u) => u.role === r).length})`}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground font-mono text-xs uppercase tracking-wider">
              <th className="pb-3 pr-3 w-8">
                <input
                  type="checkbox"
                  className="rounded border-border"
                  onChange={(e) => setSelectedUsers(e.target.checked ? filtered.map((u) => u.id) : [])}
                />
              </th>
              <th className="pb-3 pr-4">Name</th>
              <th className="pb-3 pr-4">Role</th>
              <th className="pb-3 pr-4 hidden sm:table-cell">Department</th>
              <th className="pb-3 pr-4 hidden md:table-cell">Last Login</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((u, i) => (
              <motion.tr
                key={u.id}
                className="hover:bg-muted/30 transition-colors"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <td className="py-2.5 pr-3">
                  <input
                    type="checkbox"
                    className="rounded border-border"
                    checked={selectedUsers.includes(u.id)}
                    onChange={() => toggleSelect(u.id)}
                  />
                </td>
                <td className="py-2.5 pr-4">
                  <div>
                    <p className="text-card-foreground font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{u.email}</p>
                  </div>
                </td>
                <td className="py-2.5 pr-4">
                  <Badge variant="outline" className="text-[10px] border-primary/30 text-primary capitalize">{u.role}</Badge>
                </td>
                <td className="py-2.5 pr-4 text-muted-foreground text-xs hidden sm:table-cell">{u.department}</td>
                <td className="py-2.5 pr-4 font-mono text-muted-foreground text-xs hidden md:table-cell">{u.lastLogin}</td>
                <td className="py-2.5 pr-4">
                  <Badge variant="outline" className={`text-[10px] ${
                    u.status === "active" ? "border-success/30 text-success" :
                    u.status === "inactive" ? "border-muted-foreground/30 text-muted-foreground" :
                    "border-destructive/30 text-destructive"
                  }`}>
                    {u.status}
                  </Badge>
                </td>
                <td className="py-2.5">
                  <div className="flex items-center gap-1">
                    <button className="p-1 rounded hover:bg-muted transition-colors" title="Edit">
                      <Edit className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground" />
                    </button>
                    <button className="p-1 rounded hover:bg-muted transition-colors" title={u.status === "locked" ? "Unlock" : "Lock"}>
                      {u.status === "locked" ?
                        <Unlock className="w-3.5 h-3.5 text-muted-foreground hover:text-success" /> :
                        <Lock className="w-3.5 h-3.5 text-muted-foreground hover:text-warning" />
                      }
                    </button>
                    <button className="p-1 rounded hover:bg-muted transition-colors" title="Delete">
                      <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedUsers.length > 0 && (
        <motion.div
          className="mt-4 p-3 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-between"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-sm text-primary font-mono">{selectedUsers.length} user(s) selected</span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="text-xs h-7 border-primary/30 text-primary">Bulk Edit</Button>
            <Button size="sm" variant="outline" className="text-xs h-7 border-destructive/30 text-destructive">Delete</Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default AdminUserManagement;
