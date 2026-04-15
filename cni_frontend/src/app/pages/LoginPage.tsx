import { useState } from "react";
import { useNavigate } from "react-router";
import { Shield, Lock, Mail } from "lucide-react";
import Button from "../components/Button";
import Input from "../components/Input";
import { motion } from "motion/react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [showOTP, setShowOTP] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showOTP) {
      setShowOTP(true);
    } else {
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <nav className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl text-foreground">CNI System</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-card border border-border rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl text-foreground mb-2">Secure Access Portal</h1>
              <p className="text-muted-foreground">
                {!showOTP
                  ? "Enter your credentials to continue"
                  : "Enter the verification code sent to your email"}
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {!showOTP ? (
                <>
                  <div className="relative">
                    <Mail className="absolute left-3 top-[38px] w-5 h-5 text-muted-foreground" />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="admin@cni.gov"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3 top-[38px] w-5 h-5 text-muted-foreground" />
                    <Input
                      label="Password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-border" />
                      <span className="text-muted-foreground">Remember me</span>
                    </label>
                    <a href="#" className="text-primary hover:underline">
                      Forgot password?
                    </a>
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Input
                    label="Verification Code"
                    type="text"
                    placeholder="000000"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                    className="text-center text-2xl tracking-widest"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    Code expires in 5 minutes
                  </p>
                </motion.div>
              )}

              <Button type="submit" className="w-full" size="lg">
                {!showOTP ? "Continue" : "Verify & Login"}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>Protected by JWT authentication and 2FA</span>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Need access? Contact your system administrator
          </p>
        </motion.div>
      </div>
    </div>
  );
}
