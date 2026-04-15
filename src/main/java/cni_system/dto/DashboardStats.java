package cni_system.dto;

public class DashboardStats {

    private final long total;
    private final long enAttente;
    private final long enCours;
    private final long validee;
    private final long rejetee;
    private final long imprimee;
    private final long archivee;

    public DashboardStats(long total,
                          long enAttente,
                          long enCours,
                          long validee,
                          long rejetee,
                          long imprimee,
                          long archivee) {

        this.total = total;
        this.enAttente = enAttente;
        this.enCours = enCours;
        this.validee = validee;
        this.rejetee = rejetee;
        this.imprimee = imprimee;
        this.archivee = archivee;
    }

    public long getTotal() { return total; }
    public long getEnAttente() { return enAttente; }
    public long getEnCours() { return enCours; }
    public long getValidee() { return validee; }
    public long getRejetee() { return rejetee; }
    public long getImprimee() { return imprimee; }
    public long getArchivee() { return archivee; }
}