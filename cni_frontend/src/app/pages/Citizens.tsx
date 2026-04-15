import { useState } from "react";
import { Search, Plus, Eye, Edit, Trash2, Filter, Download } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input";
import Modal from "../components/Modal";

interface Citizen {
  id: string;
  nationalId: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: string;
  region: string;
  status: string;
}

export default function Citizens() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCitizen, setEditingCitizen] = useState<Citizen | null>(null);
  const [formData, setFormData] = useState({
    nationalId: "",
    firstName: "",
    lastName: "",
    birthDate: "",
    birthPlace: "",
    gender: "male",
    address: "",
    profession: "",
    region: "",
  });

  const citizens: Citizen[] = [
    {
      id: "1",
      nationalId: "CNI2024001234",
      firstName: "Ahmed",
      lastName: "Ben Ali",
      birthDate: "1990-05-15",
      gender: "Male",
      region: "Tunis",
      status: "Active",
    },
    {
      id: "2",
      nationalId: "CNI2024001235",
      firstName: "Fatima",
      lastName: "Mansouri",
      birthDate: "1988-08-22",
      gender: "Female",
      region: "Sfax",
      status: "Active",
    },
    {
      id: "3",
      nationalId: "CNI2024001236",
      firstName: "Mohamed",
      lastName: "Trabelsi",
      birthDate: "1995-03-10",
      gender: "Male",
      region: "Sousse",
      status: "Active",
    },
    {
      id: "4",
      nationalId: "CNI2024001237",
      firstName: "Amira",
      lastName: "Khalil",
      birthDate: "1992-11-30",
      gender: "Female",
      region: "Tunis",
      status: "Active",
    },
    {
      id: "5",
      nationalId: "CNI2024001238",
      firstName: "Karim",
      lastName: "Jebali",
      birthDate: "1987-07-18",
      gender: "Male",
      region: "Monastir",
      status: "Inactive",
    },
  ];

  const regions = ["All Regions", "Tunis", "Sfax", "Sousse", "Monastir", "Bizerte"];

  const handleOpenModal = (citizen?: Citizen) => {
    if (citizen) {
      setEditingCitizen(citizen);
      setFormData({
        nationalId: citizen.nationalId,
        firstName: citizen.firstName,
        lastName: citizen.lastName,
        birthDate: citizen.birthDate,
        birthPlace: "",
        gender: citizen.gender.toLowerCase(),
        address: "",
        profession: "",
        region: citizen.region,
      });
    } else {
      setEditingCitizen(null);
      setFormData({
        nationalId: "",
        firstName: "",
        lastName: "",
        birthDate: "",
        birthPlace: "",
        gender: "male",
        address: "",
        profession: "",
        region: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsModalOpen(false);
  };

  const filteredCitizens = citizens.filter((citizen) => {
    const matchesSearch =
      citizen.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      citizen.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      citizen.nationalId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRegion =
      selectedRegion === "all" || selectedRegion === "All Regions"
        ? true
        : citizen.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl text-foreground mb-2">Citizens Management</h1>
          <p className="text-muted-foreground">Manage national identity records</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="gap-2">
          <Plus className="w-5 h-5" /> Add Citizen
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by name or national ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-2">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="pl-10 pr-10 py-2 rounded-lg border border-input bg-input-background text-foreground appearance-none cursor-pointer"
                >
                  {regions.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>

              <Button variant="outline" className="gap-2">
                <Download className="w-5 h-5" /> Export
              </Button>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">
                    National ID
                  </th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">
                    Birth Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Gender</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Region</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Status</th>
                  <th className="text-right py-3 px-4 text-sm text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCitizens.map((citizen) => (
                  <tr key={citizen.id} className="border-b border-border hover:bg-muted/30">
                    <td className="py-3 px-4 text-sm text-foreground">{citizen.nationalId}</td>
                    <td className="py-3 px-4 text-sm text-foreground">
                      {citizen.firstName} {citizen.lastName}
                    </td>
                    <td className="py-3 px-4 text-sm text-foreground">{citizen.birthDate}</td>
                    <td className="py-3 px-4 text-sm text-foreground">{citizen.gender}</td>
                    <td className="py-3 px-4 text-sm text-foreground">{citizen.region}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-xs ${
                          citizen.status === "Active"
                            ? "bg-success/10 text-success"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {citizen.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" className="p-2">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2"
                          onClick={() => handleOpenModal(citizen)}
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
            {filteredCitizens.map((citizen) => (
              <div key={citizen.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-foreground">
                      {citizen.firstName} {citizen.lastName}
                    </h3>
                    <p className="text-sm text-muted-foreground">{citizen.nationalId}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      citizen.status === "Active"
                        ? "bg-success/10 text-success"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {citizen.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div>
                    <span className="text-muted-foreground">Birth Date:</span>
                    <p className="text-foreground">{citizen.birthDate}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Gender:</span>
                    <p className="text-foreground">{citizen.gender}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Region:</span>
                    <p className="text-foreground">{citizen.region}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Eye className="w-4 h-4" /> View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-2"
                    onClick={() => handleOpenModal(citizen)}
                  >
                    <Edit className="w-4 h-4" /> Edit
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
        title={editingCitizen ? "Edit Citizen" : "Add New Citizen"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="National ID Number"
              value={formData.nationalId}
              onChange={(e) => setFormData({ ...formData, nationalId: e.target.value })}
              required
            />
            <Input
              label="First Name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              required
            />
            <Input
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              required
            />
            <Input
              label="Date of Birth"
              type="date"
              value={formData.birthDate}
              onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
              required
            />
            <Input
              label="Place of Birth"
              value={formData.birthPlace}
              onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
              required
            />
            <div>
              <label className="block mb-2 text-sm text-foreground">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-input bg-input-background text-foreground"
                required
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <Input
              label="Region"
              value={formData.region}
              onChange={(e) => setFormData({ ...formData, region: e.target.value })}
              required
            />
            <Input
              label="Profession"
              value={formData.profession}
              onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
            />
          </div>
          <Input
            label="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            required
          />
          <div>
            <label className="block mb-2 text-sm text-foreground">Photo Upload</label>
            <input
              type="file"
              accept="image/*"
              className="w-full px-4 py-2 rounded-lg border border-input bg-input-background text-foreground file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              {editingCitizen ? "Update Citizen" : "Add Citizen"}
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
