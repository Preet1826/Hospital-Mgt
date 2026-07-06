import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Check, Star, ArrowRight, Users, Building, Zap } from "lucide-react"

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$99",
      period: "per month",
      description: "Perfect for small practices and solo practitioners",
      icon: Users,
      color: "sky",
      popular: false,
      features: [
        "Up to 3 providers",
        "500 patients",
        "Basic appointment scheduling",
        "Patient records management",
        "Email support",
        "Mobile app access",
        "Basic reporting",
        "HIPAA compliance",
      ],
    },
    {
      name: "Professional",
      price: "$249",
      period: "per month",
      description: "Ideal for growing practices with multiple providers",
      icon: Building,
      color: "emerald",
      popular: true,
      features: [
        "Up to 10 providers",
        "Unlimited patients",
        "Advanced scheduling & reminders",
        "Revenue analysis dashboard",
        "Pharmacy management",
        "Telehealth integration",
        "Priority phone support",
        "Custom reporting",
        "API access",
        "Staff management",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large healthcare organizations and hospitals",
      icon: Zap,
      color: "sky",
      popular: false,
      features: [
        "Unlimited providers",
        "Unlimited patients",
        "Multi-location support",
        "Advanced analytics & BI",
        "Custom integrations",
        "Dedicated account manager",
        "24/7 phone support",
        "Custom training",
        "White-label options",
        "Advanced security features",
      ],
    },
  ]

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
            <a href="/" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Home
            </a>
            <a href="#features" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Features
            </a>
            <a href="/pricing" className="text-emerald-600 font-medium">
              Pricing
            </a>
            <Button
              variant="outline"
              className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
            >
              Sign In
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">Get Started</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-white via-emerald-50/30 to-sky-50/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 mb-6">
              💰 30-Day Money Back Guarantee
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">
              Simple, Transparent
              <span className="text-emerald-600"> Pricing</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Choose the perfect plan for your healthcare practice. All plans include HIPAA compliance, mobile access,
              and our award-winning support team.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-emerald-600" />
                <span className="text-gray-600">No setup fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-emerald-600" />
                <span className="text-gray-600">Cancel anytime</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-emerald-600" />
                <span className="text-gray-600">Free migration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-white ${
                  plan.popular ? "ring-2 ring-emerald-500" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-emerald-500 text-white hover:bg-emerald-500 px-4 py-1">
                      <Star className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8 pt-8">
                  <div
                    className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${
                      plan.color === "emerald" ? "bg-emerald-100" : "bg-sky-100"
                    }`}
                  >
                    <plan.icon
                      className={`w-8 h-8 ${plan.color === "emerald" ? "text-emerald-600" : "text-sky-600"}`}
                    />
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-2">{plan.period}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{plan.description}</p>
                </CardHeader>

                <CardContent className="px-8 pb-8">
                  <Button
                    className={`w-full mb-8 ${
                      plan.popular
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                        : "bg-gray-900 hover:bg-gray-800 text-white"
                    }`}
                    size="lg"
                  >
                    {plan.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>

                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check
                          className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                            plan.color === "emerald" ? "text-emerald-500" : "text-sky-500"
                          }`}
                        />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about our pricing and plans.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            {[
              {
                question: "Can I change plans at any time?",
                answer:
                  "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing adjustments.",
              },
              {
                question: "Is there a free trial available?",
                answer:
                  "All plans come with a 30-day free trial. No credit card required to start, and you can cancel anytime during the trial period.",
              },
              {
                question: "What happens to my data if I cancel?",
                answer:
                  "Your data remains accessible for 90 days after cancellation. We provide easy export tools to download all your patient records and practice data.",
              },
              {
                question: "Do you offer discounts for annual billing?",
                answer:
                  "Yes! Save 20% when you choose annual billing. This discount applies to all Starter and Professional plans.",
              },
              {
                question: "Is training and onboarding included?",
                answer:
                  "Professional and Enterprise plans include comprehensive onboarding and training. Starter plans have access to our extensive help center and video tutorials.",
              },
            ].map((faq, index) => (
              <Card key={index} className="border border-gray-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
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
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              Join thousands of healthcare providers who trust Docpulse. Start your free trial today and see the
              difference our platform can make for your practice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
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
                  <a href="/" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="/pricing" className="hover:text-white transition-colors">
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
