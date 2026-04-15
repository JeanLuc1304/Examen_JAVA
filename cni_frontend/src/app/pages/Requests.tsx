import { useState } from "react";
import { Search, Filter, Eye, Download, FileText } from "lucide-react";
import Card, { CardContent } from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input";
import Modal from "../components/Modal";

interface Request {
  id: string;
  requestId: string;
  citizenName: string;
  type: "New" | "Renewal" | "Duplicate";
  status: "Pending" | "In Progress" | "Approved" | "Rejected" | "Printed";
  agent: string;
  date: string;
}

export default function Requests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const requests: Request[] = [
    {
      id: "1",
      requestId: "REQ2024004521",
      citizenName: "Ahmed Ben Ali",
      type: "New",
      status: "Pending",
      agent: "Agent Smith",
      date: "2024-04-10",
    },
    {
      id: "2",
      requestId: "REQ2024004522",
      citizenName: "Fatima Mansouri",
      type: "Renewal",
      status: "In Progress",
      agent: "Agent Johnson",
      date: "2024-04-09",
    },
    {
      id: "3",
      requestId: "REQ2024004523",
      citizenName: "Mohamed Trabelsi",
      type: "Duplicate",
      status: "Approved",
      agent: "Agent Williams",
      date: "2024-04-08",
    },
    {
      id: "4",
      requestId: "REQ2024004524",
      citizenName: "Amira Khalil",
      type: "New",
      status: "Printed",
      agent: "Agent Brown",
      date: "2024-04-07",
    },
    {
      id: "5",
      requestId: "REQ2024004525",
      citizenName: "Karim Jebali",
      type: "Renewal",
      status: "Rejected",
      agent: "Agent Davis",
      date: "2024-04-06",
    },
    {
      id: "6",
      requestId: "REQ2024004526",
      citizenName: "Sarah Ben Youssef",
      type: "New",
      status: "Pending",
      agent: "Agent Martinez",
      date: "2024-04-11",
    },
  ];

  const statuses = ["All Statuses", "Pending", "In Progress", "Approved", "Rejected", "Printed"];

  const getStatusColor = (status: string) => {
    const colors = {
      Pending: "bg-warning/10 text-warning border-warning/20",
      "In Progress": "bg-info/10 text-info border-info/20",
      Approved: "bg-success/10 text-success border-success/20",
      Rejected: "bg-destructive/10 text-destructive border-destructive/20",
      Printed: "bg-primary/10 text-primary border-primary/20",
    };
    return colors[status as keyof typeof colors] || "bg-muted text-muted-foreground";
  };

  const getTypeColor = (type: string) => {
    const colors = {
      New: "bg-primary/10 text-primary",
      Renewal: "bg-info/10 text-info",
      Duplicate: "bg-warning/10 text-warning",
    };
    return colors[type as keyof typeof colors] || "bg-muted text-muted-foreground";
  };

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.citizenName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.requestId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "all" || selectedStatus === "All Statuses"
        ? true
        : request.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = (request: Request) => {
    setSelectedRequest(request);
    setIsDetailModalOpen(true);
  };

  const handleUpdateStatus = (newStatus: string) => {
    console.log("Update status to:", newStatus);
    setIsDetailModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl text-foreground mb-2">Request Management</h1>
          <p className="text-muted-foreground">Track and process identity card requests</p>
        </div>
        <Button className="gap-2">
          <Download className="w-5 h-5" /> Export Report
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by citizen name or request ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="pl-10 pr-10 py-2 rounded-lg border border-input bg-input-background text-foreground appearance-none cursor-pointer"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">
                    Request ID
                  </th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Citizen</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Type</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Agent</th>
                  <th className="text-left py-3 px-4 text-sm text-muted-foreground">Date</th>
                  <th className="text-right py-3 px-4 text-sm text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((request) => (
                  <tr key={request.id} className="border-b border-border hover:bg-muted/30">
                    <td className="py-3 px-4 text-sm text-foreground">{request.requestId}</td>
                    <td className="py-3 px-4 text-sm text-foreground">{request.citizenName}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-xs ${getTypeColor(
                          request.type
                        )}`}
                      >
                        {request.type}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-xs border ${getStatusColor(
                          request.status
                        )}`}
                      >
                        {request.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-foreground">{request.agent}</td>
                    <td className="py-3 px-4 text-sm text-foreground">{request.date}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-1"
                          onClick={() => handleViewDetails(request)}
                        >
                          <Eye className="w-4 h-4" /> View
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
            {filteredRequests.map((request) => (
              <div key={request.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-foreground">{request.citizenName}</h3>
                    <p className="text-sm text-muted-foreground">{request.requestId}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(
                      request.status
                    )}`}
                  >
                    {request.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div>
                    <span className="text-muted-foreground">Type:</span>
                    <p className={`inline-flex ml-2 px-2 py-1 rounded-full text-xs ${getTypeColor(request.type)}`}>
                      {request.type}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Date:</span>
                    <p className="text-foreground">{request.date}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Agent:</span>
                    <p className="text-foreground">{request.agent}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2"
                  onClick={() => handleViewDetails(request)}
                >
                  <Eye className="w-4 h-4" /> View Details
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Request Details Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title="Request Details"
        size="md"
      >
        {selectedRequest && (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Request ID</label>
                <p className="text-foreground mt-1">{selectedRequest.requestId}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Citizen Name</label>
                <p className="text-foreground mt-1">{selectedRequest.citizenName}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Request Type</label>
                <p className="mt-1">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs ${getTypeColor(selectedRequest.type)}`}>
                    {selectedRequest.type}
                  </span>
                </p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Current Status</label>
                <p className="mt-1">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs border ${getStatusColor(selectedRequest.status)}`}>
                    {selectedRequest.status}
                  </span>
                </p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Assigned Agent</label>
                <p className="text-foreground mt-1">{selectedRequest.agent}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Submission Date</label>
                <p className="text-foreground mt-1">{selectedRequest.date}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <label className="text-sm text-muted-foreground mb-3 block">Update Status</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {["Pending", "In Progress", "Approved", "Rejected", "Printed"].map((status) => (
                  <Button
                    key={status}
                    variant={selectedRequest.status === status ? "primary" : "outline"}
                    size="sm"
                    onClick={() => handleUpdateStatus(status)}
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1 gap-2">
                <FileText className="w-4 h-4" /> Download Report
              </Button>
              <Button variant="outline" onClick={() => setIsDetailModalOpen(false)} className="flex-1">
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
