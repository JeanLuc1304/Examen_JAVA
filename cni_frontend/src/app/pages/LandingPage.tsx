import { useNavigate } from "react-router";
import { Shield, Users, QrCode, FileCheck, ChevronRight, Lock, Database, Fingerprint } from "lucide-react";
import Button from "../components/Button";
import { motion } from "motion/react";

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "High Security",
      description: "Military-grade encryption and JWT authentication for maximum data protection",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Citizen Management",
      description: "Comprehensive citizen database with advanced search and filtering capabilities",
    },
    {
      icon: <QrCode className="w-8 h-8" />,
      title: "QR Verification",
      description: "Instant identity verification using secure QR code technology",
    },
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: "Request Processing",
      description: "Streamlined workflow for new cards, renewals, and duplicates",
    },
  ];

  const stats = [
    { value: "2.5M+", label: "Citizens Registered" },
    { value: "1.8M+", label: "Cards Issued" },
    { value: "45K+", label: "Monthly Requests" },
    { value: "99.9%", label: "System Uptime" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl text-foreground">CNI System</span>
            </div>
            <Button onClick={() => navigate("/login")} variant="outline">
              Login
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
                National Identity Management System
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Secure, efficient, and comprehensive platform for managing national identity cards
                with advanced authentication and verification capabilities.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => navigate("/login")} size="lg" className="gap-2">
                  Access Portal <ChevronRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
                    <Lock className="w-8 h-8 text-primary mb-3" />
                    <p className="text-sm text-muted-foreground">Encrypted Storage</p>
                  </div>
                  <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
                    <Database className="w-8 h-8 text-accent mb-3" />
                    <p className="text-sm text-muted-foreground">Secure Database</p>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
                    <Fingerprint className="w-8 h-8 text-success mb-3" />
                    <p className="text-sm text-muted-foreground">Biometric Auth</p>
                  </div>
                  <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
                    <Shield className="w-8 h-8 text-warning mb-3" />
                    <p className="text-sm text-muted-foreground">Role-Based Access</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl text-foreground mb-4">Core Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade tools designed for government identity management
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg text-card-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl mb-4">Trusted Nationwide</h2>
              <p className="text-lg opacity-90">
                Serving millions of citizens with reliability and security
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-4xl sm:text-5xl mb-2">{stat.value}</div>
                  <div className="text-sm opacity-90">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-lg text-foreground">CNI System</span>
              </div>
              <p className="text-sm text-muted-foreground">
                National Identity Management Platform
              </p>
            </div>
            <div>
              <h4 className="text-sm text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Identity Verification</li>
                <li>Card Issuance</li>
                <li>Citizen Registration</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Documentation</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Security</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} National Identity Management System. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
