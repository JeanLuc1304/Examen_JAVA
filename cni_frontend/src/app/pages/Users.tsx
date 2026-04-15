import { useState } from "react";
import { Search, Plus, Edit, Trash2, Shield, UserCheck, UserX } from "lucide-react";
import Card, { CardContent } from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input";
import Modal from "../components/Modal";

interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Agent" | "Validator" | "Supervisor";
  status: "Active" | "Inactive";
  lastLogin: string;
}

export default function Users() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Agent",
    password: "",
  });

  const users: User[] = [
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@cni.gov",
      role: "Admin",
      status: "Active",
      lastLogin: "2024-04-12 10:30",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane.smith@cni.gov",
      role: "Agent",
      status: "Active",
      lastLogin: "2024-04-12 09:15",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike.johnson@cni.gov",
      role: "Validator",
      status: "Active",
      lastLogin: "2024-04-11 16:45",
    },
    {
      id: "4",
      name: "Sarah Williams",
      email: "sarah.williams@cni.gov",
      role: "Supervisor",
      status: "Active",
      lastLogin: "2024-04-12 08:00",
    },
    {
      id: "5",
      name: "David Brown",
      email: "david.brown@cni.gov",
      role: "Agent",
      status: "Inactive",
      lastLogin: "2024-03-28 14:20",
    },
  ];

  const getRoleColor = (role: string) => {
    const colors = {
      Admin: "bg-destructive/10 text-destructive border-destructive/20",
      Agent: "bg-primary/10 text-primary border-primary/20",
      Validator: "bg-info/10 text-info border-info/20",
      Supervisor: "bg-warning/10 text-warning border-warning/20",
    };
    return colors[role as keyof typeof colors] || "bg-muted text-muted-foreground";
  };

  const handleOpenModal = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
        password: "",
      });
    } else {
      setEditingUser(null);
      setFormData({
        name: "",
        email: "",
        role: "Agent",
        password: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsModalOpen(false);
  };

  const filteredUsers = users.filter((user) => {
    return (
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl text-foreground mb-2">User Management</h1>
          <p className="text-muted-foreground">Manage system users and roles</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="gap-2">
          <Plus className="w-5 h-5" /> Add User
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by name, email, or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Email</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Role</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">
                    Last Login
                  </th>
                  <th className="text-right py-3 px-4 text-sm text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-muted/30">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                          {user.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <span className="text-sm text-foreground">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-foreground">{user.email}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs border ${getRoleColor(
                          user.role
                        )}`}
                      >
                        <Shield className="w-3 h-3" />
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          user.status === "Active"
                            ? "bg-success/10 text-success"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {user.status === "Active" ? (
                          <UserCheck className="w-3 h-3" />
                        ) : (
                          <UserX className="w-3 h-3" />
                        )}
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-foreground">{user.lastLogin}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2"
                          onClick={() => handleOpenModal(user)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="p-2 text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden space-y-4">
            {filteredUsers.map((user) => (
              <div key={user.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {user.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-foreground">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      user.status === "Active"
                        ? "bg-success/10 text-success"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {user.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm mb-3">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs border ${getRoleColor(
                      user.role
                    )}`}
                  >
                    <Shield className="w-3 h-3" />
                    {user.role}
                  </span>
                  <span className="text-muted-foreground">Last: {user.lastLogin}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-2"
                    onClick={() => handleOpenModal(user)}
                  >
                    <Edit className="w-4 h-4" /> Edit
                  </Button>
                  <Button variant="outline" size="sm" className="px-3">
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingUser ? "Edit User" : "Add New User"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          <div>
            <label className="block mb-2 text-sm text-foreground">Role</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-input bg-input-background text-foreground"
              required
            >
              <option value="Agent">Agent</option>
              <option value="Validator">Validator</option>
              <option value="Supervisor">Supervisor</option>
              <option value="Admin">Admin</option>
            </select>
            <p className="text-xs text-muted-foreground mt-2">
              Select the appropriate role for this user's responsibilities
            </p>
          </div>

          <Input
            label={editingUser ? "New Password (leave blank to keep current)" : "Password"}
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required={!editingUser}
          />

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              {editingUser ? "Update User" : "Add User"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
