"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Activity,
  Calendar,
  Pill,
  TrendingUp,
  Users,
  Shield,
  Clock,
  CheckCircle,
  Star,
  ArrowRight,
  Play,
} from "lucide-react"

export default function DocpulseLanding() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Docpulse</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Features
            </a>
            <a href="#modules" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Modules
            </a>
            <a href="/pricing" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Pricing
            </a>
            <Button
              variant="outline"
              className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
              onClick={() => (window.location.href = "/signin")}
            >
              Sign In
            </Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
              onClick={() => (window.location.href = "/get-started")}
            >
              Get Started
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-emerald-50/30 to-sky-50/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                  🚀 Trusted by 10,000+ Healthcare Providers
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">
                  Complete Healthcare
                  <span className="text-emerald-600"> Software Solution</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed text-pretty">
                  Streamline your practice with our comprehensive healthcare management platform. From appointments to
                  revenue analysis, manage everything in one place.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg"
                  onClick={() => (window.location.href = "/get-started")}
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-lg bg-transparent"
                >
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 bg-emerald-100 rounded-full border-2 border-white flex items-center justify-center"
                      >
                        <span className="text-xs text-emerald-700">👨‍⚕️</span>
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">10,000+ doctors trust us</span>
                </div>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">4.9/5 rating</span>
                </div>
              </div>
            </div>

            {/* Right Content - Doctor with Laptop */}
            <div className="relative">
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                {/* Doctor Image Placeholder */}
                <div className="w-full h-96 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
                  <div className="text-8xl">👨‍⚕️</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
                  {/* Laptop */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-20 bg-gray-800 rounded-lg flex items-center justify-center">
                    <div className="w-28 h-16 bg-emerald-400 rounded-sm flex items-center justify-center">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Floating Module Icons */}
                <div className="absolute -top-4 -right-4 bg-emerald-500 text-white p-3 rounded-xl shadow-lg animate-bounce">
                  <TrendingUp className="w-6 h-6" />
                  <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 whitespace-nowrap">
                    Revenue Analysis
                  </span>
                </div>

                <div className="absolute top-1/3 -left-4 bg-sky-500 text-white p-3 rounded-xl shadow-lg animate-pulse">
                  <Calendar className="w-6 h-6" />
                  <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 whitespace-nowrap">
                    Appointments
                  </span>
                </div>

                <div className="absolute bottom-1/3 -right-4 bg-emerald-400 text-white p-3 rounded-xl shadow-lg animate-bounce delay-300">
                  <Pill className="w-6 h-6" />
                  <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 whitespace-nowrap">
                    Pharmacy
                  </span>
                </div>
              </div>

              {/* Background Decorative Elements */}
              <div className="absolute -top-8 -left-8 w-24 h-24 bg-emerald-200 rounded-full opacity-60"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-sky-200 rounded-full opacity-40"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Docpulse?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built specifically for healthcare providers, our platform combines powerful features with intuitive design
              to streamline your practice operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "HIPAA Compliant",
                description: "Enterprise-grade security ensuring patient data protection and regulatory compliance.",
                color: "emerald",
              },
              {
                icon: Clock,
                title: "Save 5+ Hours Daily",
                description: "Automate routine tasks and streamline workflows to focus more on patient care.",
                color: "sky",
              },
              {
                icon: Users,
                title: "Multi-Provider Support",
                description: "Manage multiple doctors, staff, and locations from a single unified platform.",
                color: "emerald",
              },
              {
                icon: Activity,
                title: "Real-time Analytics",
                description: "Get instant insights into practice performance with comprehensive reporting.",
                color: "sky",
              },
              {
                icon: CheckCircle,
                title: "Easy Integration",
                description: "Seamlessly connect with existing systems and third-party applications.",
                color: "emerald",
              },
              {
                icon: Star,
                title: "24/7 Support",
                description: "Dedicated customer success team available around the clock for assistance.",
                color: "sky",
              },
            ].map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white">
                <CardContent className="p-8">
                  <div
                    className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center ${
                      feature.color === "emerald" ? "bg-emerald-100" : "bg-sky-100"
                    }`}
                  >
                    <feature.icon
                      className={`w-6 h-6 ${feature.color === "emerald" ? "text-emerald-600" : "text-sky-600"}`}
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Healthcare Modules</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to run a modern healthcare practice, integrated into one powerful platform.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Revenue Analysis",
                description:
                  "Track financial performance, analyze revenue streams, and optimize billing processes with detailed reporting.",
                features: ["Financial Dashboards", "Revenue Tracking", "Billing Analytics", "Payment Processing"],
                color: "emerald",
              },
              {
                icon: Calendar,
                title: "Appointment Booking",
                description: "Streamline scheduling with online booking, automated reminders, and calendar management.",
                features: ["Online Scheduling", "SMS Reminders", "Calendar Sync", "Waitlist Management"],
                color: "sky",
              },
              {
                icon: Pill,
                title: "Pharmacy Management",
                description: "Manage prescriptions, inventory, and drug interactions with integrated pharmacy tools.",
                features: ["E-Prescriptions", "Drug Database", "Inventory Tracking", "Interaction Alerts"],
                color: "emerald",
              },
            ].map((module, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-white"
              >
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center ${
                      module.color === "emerald" ? "bg-emerald-100" : "bg-sky-100"
                    }`}
                  >
                    <module.icon
                      className={`w-8 h-8 ${module.color === "emerald" ? "text-emerald-600" : "text-sky-600"}`}
                    />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">{module.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{module.description}</p>
                  <ul className="space-y-2">
                    {module.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle
                          className={`w-4 h-4 mr-3 ${module.color === "emerald" ? "text-emerald-500" : "text-sky-500"}`}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-sky-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Healthcare Practice?</h2>
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              Join thousands of healthcare providers who trust Docpulse to streamline their operations and improve
              patient care. Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
                onClick={() => (window.location.href = "/get-started")}
              >
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg bg-transparent"
              >
                Schedule Demo
              </Button>
            </div>
            <p className="text-emerald-100 text-sm mt-4">
              No credit card required • 30-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Docpulse</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Empowering healthcare providers with innovative software solutions for better patient care.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Modules
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Training
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    API Docs
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Docpulse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
