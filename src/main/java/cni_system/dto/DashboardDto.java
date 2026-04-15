package cni_system.dto;

public class DashboardDto {

    private long totalCitizens;
    private long totalRequests;
    private long pendingRequests;
    private long approvedRequests;
    private long rejectedRequests;
    private double approvalRate;
    private double rejectionRate;

    public long getTotalCitizens() {
        return totalCitizens;
    }

    public void setTotalCitizens(long totalCitizens) {
        this.totalCitizens = totalCitizens;
    }

    public long getTotalRequests() {
        return totalRequests;
    }

    public void setTotalRequests(long totalRequests) {
        this.totalRequests = totalRequests;
    }

    public long getPendingRequests() {
        return pendingRequests;
    }

    public void setPendingRequests(long pendingRequests) {

        this.pendingRequests = pendingRequests;
    }

    public long getApprovedRequests() {

        return approvedRequests;
    }

    public void setApprovedRequests(long approvedRequests) {

        this.approvedRequests = approvedRequests;
    }

    public long getRejectedRequests() {

        return rejectedRequests;
    }

    public void setRejectedRequests(long rejectedRequests) {

        this.rejectedRequests = rejectedRequests;
    }

    public double getApprovalRate() {
        return approvalRate;
    }

    public void setApprovalRate(double approvalRate) {
        this.approvalRate = approvalRate;
    }

    public double getRejectionRate() {
        return rejectionRate;
    }

    public void setRejectionRate(double rejectionRate) {
        this.rejectionRate = rejectionRate;
    }
}