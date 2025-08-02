import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  MapPin,
  Calendar,
  Users,
  TrendingUp,
  Shield,
  Calculator,
  PiggyBank,
  Phone,
  Mail,
  Clock,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-emerald-600" />
              <span className="text-xl font-bold text-gray-900">SAS Financial Services</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Home
              </a>
              <a href="#about" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                About
              </a>
              <a href="#services" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Services
              </a>
              <a href="#contact" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Contact
              </a>
            </div>
            <div className="md:hidden">
              <Button variant="ghost" size="sm">
                <span className="sr-only">Open menu</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4 bg-emerald-100 text-emerald-800">
            Established 2020 • Micro Enterprise
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">SAS Financial Services</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Your trusted partner for comprehensive financial services. Providing expert financial solutions and guidance
            to help you achieve your financial goals since 2020.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
              <Calculator className="mr-2 h-5 w-5" />
              Get Started
            </Button>
            <Button variant="outline" size="lg">
              <Phone className="mr-2 h-5 w-5" />
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About SAS Financial Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A trusted proprietorship firm delivering exceptional financial services with integrity and expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-6 w-6 text-emerald-600" />
                    Company Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-emerald-600 mt-1" />
                    <div>
                      <p className="font-semibold">Incorporated</p>
                      <p className="text-gray-600">October 18, 2020</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-emerald-600 mt-1" />
                    <div>
                      <p className="font-semibold">Organization Type</p>
                      <p className="text-gray-600">Proprietorship Firm</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-5 w-5 text-emerald-600 mt-1" />
                    <div>
                      <p className="font-semibold">Classification</p>
                      <p className="text-gray-600">Micro Enterprise (2024-25)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-emerald-600 mt-1" />
                    <div>
                      <p className="font-semibold">Business Commencement</p>
                      <p className="text-gray-600">October 1, 2020</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-6 w-6 text-emerald-600" />
                    Our Expertise
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    SAS Financial Services specializes in comprehensive financial service activities, excluding
                    insurance and pension funding. We are primarily engaged in providing other financial service
                    activities that support your financial well-being.
                  </p>
                  <div className="space-y-2">
                    <Badge variant="outline" className="mr-2">
                      Financial Planning
                    </Badge>
                    <Badge variant="outline" className="mr-2">
                      Investment Advisory
                    </Badge>
                    <Badge variant="outline" className="mr-2">
                      Financial Consulting
                    </Badge>
                    <Badge variant="outline" className="mr-2">
                      Wealth Management
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive financial solutions tailored to meet your unique needs and goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calculator className="h-12 w-12 text-emerald-600 mb-4" />
                <CardTitle>Financial Planning</CardTitle>
                <CardDescription>
                  Strategic financial planning to help you achieve your short and long-term financial objectives.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Personal financial assessment</li>
                  <li>• Goal-based planning</li>
                  <li>• Risk assessment and management</li>
                  <li>• Financial roadmap creation</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-emerald-600 mb-4" />
                <CardTitle>Investment Advisory</CardTitle>
                <CardDescription>
                  Expert guidance on investment opportunities and portfolio management strategies.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Investment strategy development</li>
                  <li>• Portfolio diversification</li>
                  <li>• Market analysis and insights</li>
                  <li>• Performance monitoring</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <PiggyBank className="h-12 w-12 text-emerald-600 mb-4" />
                <CardTitle>Wealth Management</CardTitle>
                <CardDescription>
                  Comprehensive wealth management services to preserve and grow your financial assets.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Asset allocation strategies</li>
                  <li>• Tax optimization planning</li>
                  <li>• Estate planning guidance</li>
                  <li>• Retirement planning</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get in touch with our team of financial experts. We're here to help you achieve your financial goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-emerald-600" />
                  Our Office
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-900">SAS Financial Services</p>
                  <p className="text-gray-600">Flat No 509, Antriksh Bhawan</p>
                  <p className="text-gray-600">5th Floor, 22 KG Marg</p>
                  <p className="text-gray-600">New Delhi, Delhi 110001</p>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500">
                    <strong>Branch:</strong> New Delhi, Central, Delhi
                  </p>
                  <p className="text-sm text-gray-500">
                    <strong>State:</strong> Delhi
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-6 w-6 text-emerald-600" />
                  Get In Touch
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Us Now
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </Button>
                </div>
                <div className="text-sm text-gray-600">
                  <p className="mb-2">
                    <strong>Business Hours:</strong>
                  </p>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 9:00 AM - 2:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="h-8 w-8 text-emerald-400" />
                <span className="text-xl font-bold">SAS Financial Services</span>
              </div>
              <p className="text-gray-400 text-sm">
                Your trusted partner for comprehensive financial services since 2020.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#home" className="hover:text-emerald-400 transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-emerald-400 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-emerald-400 transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-emerald-400 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Flat No 509, Antriksh Bhawan</p>
                <p>5th Floor, 22 KG Marg</p>
                <p>New Delhi, Delhi 110001</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 SAS Financial Services. All rights reserved. | Proprietorship Firm | Est. 2020</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
