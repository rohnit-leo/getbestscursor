import type { Metadata } from "next"
import { Shield, FileText, Users, Clock, AlertTriangle, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Terms & Conditions - GetBestSMM",
  description: "Terms and conditions for GetBestSMM services. Read our policies, rights, and obligations.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 to-red-500/10" />
        <div className="relative container mx-auto px-4 md:px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Legal Information
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Terms & Conditions
            </h1>
            <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Please read these terms and conditions carefully before using our services. 
              By engaging with GetBestSMM, you agree to be bound by these terms.
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Last updated: {new Date().toLocaleDateString()}
              </div>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Version 1.0
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-12">
              
              {/* Acceptance of Terms */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-rose-500/10">
                    <CheckCircle className="h-6 w-6 text-rose-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">1. Acceptance of Terms</h2>
                </div>
                <div className="space-y-4 text-slate-300">
                  <p>
                    By accessing and using GetBestSMM services, you acknowledge that you have read, understood, 
                    and agree to be bound by these Terms and Conditions. If you do not agree with any part of 
                    these terms, please do not use our services.
                  </p>
                  <p>
                    These terms apply to all services provided by GetBestSMM, including but not limited to 
                    social media management, branding, content creation, paid advertising, and influencer marketing.
                  </p>
                </div>
              </div>

              {/* Services Description */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-blue-500/10">
                    <Users className="h-6 w-6 text-blue-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">2. Services Description</h2>
                </div>
                <div className="space-y-4 text-slate-300">
                  <p>
                    GetBestSMM provides comprehensive digital marketing services including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Social Media Management and Strategy</li>
                    <li>Brand Identity and Logo Design</li>
                    <li>Content Creation and Curation</li>
                    <li>Paid Advertising Campaigns</li>
                    <li>Influencer Marketing</li>
                    <li>Analytics and Performance Reporting</li>
                  </ul>
                  <p>
                    We reserve the right to modify, suspend, or discontinue any service at any time 
                    with reasonable notice to clients.
                  </p>
                </div>
              </div>

              {/* Client Responsibilities */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-green-500/10">
                    <Users className="h-6 w-6 text-green-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">3. Client Responsibilities</h2>
                </div>
                <div className="space-y-4 text-slate-300">
                  <p>As a client, you agree to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Provide accurate and complete information about your business and requirements</li>
                    <li>Grant necessary access to social media accounts and platforms</li>
                    <li>Review and approve content within agreed timeframes</li>
                    <li>Maintain appropriate insurance and legal compliance</li>
                    <li>Not engage in any illegal or unethical activities</li>
                    <li>Respect intellectual property rights</li>
                  </ul>
                </div>
              </div>

              {/* Payment Terms */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-yellow-500/10">
                    <FileText className="h-6 w-6 text-yellow-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">4. Payment Terms</h2>
                </div>
                <div className="space-y-4 text-slate-300">
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>All fees are quoted in Indian Rupees (INR) unless otherwise specified</li>
                    <li>Payment is due within 7 days of invoice issuance</li>
                    <li>Late payments may result in service suspension or termination</li>
                    <li>Refunds are provided according to our refund policy</li>
                    <li>Additional services may incur extra charges</li>
                  </ul>
                </div>
              </div>

              {/* Intellectual Property */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-purple-500/10">
                    <Shield className="h-6 w-6 text-purple-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">5. Intellectual Property</h2>
                </div>
                <div className="space-y-4 text-slate-300">
                  <p>
                    <strong>Client Content:</strong> You retain ownership of your original content and grant us 
                    a license to use it for service delivery.
                  </p>
                  <p>
                    <strong>Our Work:</strong> We retain ownership of our proprietary tools, templates, and 
                    methodologies. Final deliverables become your property upon full payment.
                  </p>
                  <p>
                    <strong>Third-party Content:</strong> We ensure proper licensing for any third-party 
                    content used in your projects.
                  </p>
                </div>
              </div>

              {/* Confidentiality */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-indigo-500/10">
                    <Shield className="h-6 w-6 text-indigo-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">6. Confidentiality</h2>
                </div>
                <div className="space-y-4 text-slate-300">
                  <p>
                    We maintain strict confidentiality regarding your business information, strategies, 
                    and proprietary data. We will not disclose confidential information to third parties 
                    without your explicit consent, except as required by law.
                  </p>
                </div>
              </div>

              {/* Limitation of Liability */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-red-500/10">
                    <AlertTriangle className="h-6 w-6 text-red-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">7. Limitation of Liability</h2>
                </div>
                <div className="space-y-4 text-slate-300">
                  <p>
                    GetBestSMM's liability is limited to the amount paid for services in the 12 months 
                    preceding any claim. We are not liable for indirect, incidental, or consequential damages.
                  </p>
                  <p>
                    We do not guarantee specific results, as digital marketing outcomes depend on various 
                    factors beyond our control.
                  </p>
                </div>
              </div>

              {/* Termination */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-orange-500/10">
                    <Clock className="h-6 w-6 text-orange-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">8. Termination</h2>
                </div>
                <div className="space-y-4 text-slate-300">
                  <p>
                    Either party may terminate services with 30 days written notice. Upon termination:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>We will complete work in progress</li>
                    <li>You will pay for completed services</li>
                    <li>We will transfer account access and deliverables</li>
                    <li>Confidentiality obligations remain in effect</li>
                  </ul>
                </div>
              </div>

              {/* Governing Law */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-teal-500/10">
                    <FileText className="h-6 w-6 text-teal-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">9. Governing Law</h2>
                </div>
                <div className="space-y-4 text-slate-300">
                  <p>
                    These terms are governed by the laws of India. Any disputes will be resolved through 
                    arbitration in Delhi, India, in accordance with the Arbitration and Conciliation Act, 1996.
                  </p>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gradient-to-r from-rose-500/10 to-red-500/10 rounded-2xl p-8 border border-rose-500/20">
                <h2 className="text-2xl font-bold text-white mb-6">Contact Us</h2>
                <div className="space-y-4 text-slate-300">
                  <p>
                    If you have any questions about these Terms and Conditions, please contact us:
                  </p>
                  <div className="space-y-2">
                    <p><strong>Email:</strong> info@getbestsmm.com</p>
                    <p><strong>Phone:</strong> +91 8920558773</p>
                    <p><strong>Address:</strong> Delhi NCR, India</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
