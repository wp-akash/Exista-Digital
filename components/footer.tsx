import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

const navigation = {
  services: [
    { name: "Branding & Design", href: "/services#branding" },
    { name: "Meta Ads Marketing", href: "/services#ppc" },
      { name: "Google Ads Marketing", href: "/services#Google-Ads-Marketing" },
     { name: "Social Media Marketing", href: "/services#smm" },
    { name: "Content Marketing", href: "/services#content" },
    { name: "SEO Services", href: "/services#seo" },
    { name: "Web Development", href: "/services#web-development" },
    
   
    
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Work", href: "/our-work" },
    // { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    { name: "Facebook", href: "https://www.facebook.com/exista.digital", icon: Facebook },
    // { name: "Twitter", href: "#", icon: Twitter },
    // { name: "Instagram", href: "#", icon: Instagram },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/exista-digital/", icon: Linkedin },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground pt-10 md:pt-0">
      <div className="mx-auto max-w-7xl px-6 py-16 pb-8 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-background">Exista</span>
                <span className="text-primary-foreground ml-2" style={{ color: '#4d8aff' }}>Digital</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-background/70 leading-relaxed">
              Elevating businesses in the digital world with innovative marketing strategies and cutting-edge solutions.
            </p>
            <div className="mt-6 flex gap-4">
              {navigation.social.map((item) => (
                <a
                  target="_blank"
                  rel="noreferrer"
                  key={item.name}
                  href={item.href}
                  className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors card-shadow"
                  aria-label={item.name}
                >
                  <item.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-background uppercase tracking-wider">Services</h3>
            <ul className="mt-4 space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-background uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-background uppercase tracking-wider">Contact</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: '#4d8aff' }} />
                <a href="mailto:info@existadigital.com" className="text-sm text-background/70 hover:text-background transition-colors">
                  contact@existadigital.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: '#4d8aff' }} />
                <a href="tel:+8801349240124" className="text-sm text-background/70 hover:text-background transition-colors">01349240124
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: '#4d8aff' }} />
                <span className="text-sm text-background/70">
                  
                Level 4, Building: 18/2 Ring Road,Mohammadpur, Dhaka - 1207
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10">
          <p className="text-center text-sm text-background/60">
            &copy; {new Date().getFullYear()} Exista Digital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
