import { useState } from "react";
import { QrCode, Shield, CheckCircle, XCircle, Camera, KeyRound } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input";

export default function QRVerification() {
  const [qrCode, setQrCode] = useState("");
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    data?: {
      nationalId: string;
      fullName: string;
      birthDate: string;
      issueDate: string;
      expiryDate: string;
      cardStatus: string;
    };
  } | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();

    if (qrCode.length < 10) {
      setVerificationResult({ success: false });
      return;
    }

    setTimeout(() => {
      setVerificationResult({
        success: true,
        data: {
          nationalId: "CNI2024001234",
          fullName: "Ahmed Ben Ali",
          birthDate: "1990-05-15",
          issueDate: "2024-01-10",
          expiryDate: "2034-01-10",
          cardStatus: "Valid",
        },
      });
    }, 800);
  };

  const handleReset = () => {
    setQrCode("");
    setVerificationResult(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-foreground mb-2">QR Code Verification</h1>
        <p className="text-muted-foreground">
          Verify national identity cards using QR code technology
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Verification Input */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <QrCode className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Scan or Enter QR Code</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="aspect-square bg-muted/30 rounded-lg border-2 border-dashed border-border flex items-center justify-center">
                <div className="text-center p-6">
                  <Camera className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">
                    Scan QR code from identity card
                  </p>
                  <Button type="button" variant="outline">
                    Open Camera
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-card text-muted-foreground">OR</span>
                </div>
              </div>

              <Input
                label="Manual QR Code Entry"
                type="text"
                placeholder="Enter QR code data..."
                value={qrCode}
                onChange={(e) => setQrCode(e.target.value)}
                className="font-mono"
              />

              <div className="flex gap-3">
                <Button type="submit" className="flex-1 gap-2">
                  <Shield className="w-5 h-5" /> Verify Identity
                </Button>
                {verificationResult && (
                  <Button type="button" variant="outline" onClick={handleReset}>
                    Reset
                  </Button>
                )}
              </div>
            </form>

            <div className="mt-6 p-4 bg-info/5 border border-info/20 rounded-lg">
              <div className="flex gap-3">
                <KeyRound className="w-5 h-5 text-info mt-0.5" />
                <div>
                  <h4 className="text-sm text-foreground mb-1">Security Note</h4>
                  <p className="text-sm text-muted-foreground">
                    All verification requests are encrypted and logged for security purposes.
                    Only authorized personnel can access verification results.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Verification Result */}
        <Card>
          <CardHeader>
            <CardTitle>Verification Result</CardTitle>
          </CardHeader>
          <CardContent>
            {!verificationResult ? (
              <div className="aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">
                    Scan or enter a QR code to verify identity
                  </p>
                </div>
              </div>
            ) : verificationResult.success && verificationResult.data ? (
              <div className="space-y-6">
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-12 h-12 text-success" />
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-xl text-success mb-2">Identity Verified</h3>
                  <p className="text-muted-foreground">
                    This identity card is valid and authentic
                  </p>
                </div>

                <div className="border border-border rounded-lg overflow-hidden">
                  <div className="bg-muted/30 px-4 py-2 border-b border-border">
                    <h4 className="text-sm text-foreground">Citizen Information</h4>
                  </div>
                  <div className="divide-y divide-border">
                    <div className="px-4 py-3 flex justify-between">
                      <span className="text-sm text-muted-foreground">National ID</span>
                      <span className="text-sm text-foreground font-mono">
                        {verificationResult.data.nationalId}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex justify-between">
                      <span className="text-sm text-muted-foreground">Full Name</span>
                      <span className="text-sm text-foreground">
                        {verificationResult.data.fullName}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex justify-between">
                      <span className="text-sm text-muted-foreground">Date of Birth</span>
                      <span className="text-sm text-foreground">
                        {verificationResult.data.birthDate}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex justify-between">
                      <span className="text-sm text-muted-foreground">Issue Date</span>
                      <span className="text-sm text-foreground">
                        {verificationResult.data.issueDate}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex justify-between">
                      <span className="text-sm text-muted-foreground">Expiry Date</span>
                      <span className="text-sm text-foreground">
                        {verificationResult.data.expiryDate}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex justify-between">
                      <span className="text-sm text-muted-foreground">Card Status</span>
                      <span className="inline-flex px-2 py-1 rounded-full text-xs bg-success/10 text-success">
                        {verificationResult.data.cardStatus}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex gap-3">
                    <Shield className="w-5 h-5 text-success mt-0.5" />
                    <div>
                      <h4 className="text-sm text-foreground mb-1">Secure Verification</h4>
                      <p className="text-sm text-muted-foreground">
                        This card has been verified against the national database and is
                        authentic.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center">
                    <XCircle className="w-12 h-12 text-destructive" />
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-xl text-destructive mb-2">Verification Failed</h3>
                  <p className="text-muted-foreground">
                    Unable to verify this identity card
                  </p>
                </div>

                <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                  <div className="flex gap-3">
                    <XCircle className="w-5 h-5 text-destructive mt-0.5" />
                    <div>
                      <h4 className="text-sm text-foreground mb-1">Possible Reasons</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                        <li>Invalid or corrupted QR code</li>
                        <li>Card has been reported lost or stolen</li>
                        <li>Card has expired</li>
                        <li>Not found in national database</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Verifications */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Verifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                time: "10:30 AM",
                name: "Ahmed Ben Ali",
                id: "CNI2024001234",
                status: "Verified",
              },
              {
                time: "10:15 AM",
                name: "Fatima Mansouri",
                id: "CNI2024001235",
                status: "Verified",
              },
              {
                time: "09:45 AM",
                name: "Unknown",
                id: "Invalid QR",
                status: "Failed",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/30"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      item.status === "Verified"
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {item.status === "Verified" ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <XCircle className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{item.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`text-sm ${
                      item.status === "Verified" ? "text-success" : "text-destructive"
                    }`}
                  >
                    {item.status}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
