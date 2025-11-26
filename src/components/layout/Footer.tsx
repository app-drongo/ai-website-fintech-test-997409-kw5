'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Circleee, Mail, Phone } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'FinTech Test',
  tagline: 'Revolutionizing financial services through innovative technology and smart solutions',

  // Navigation Links
  links: [
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ],

  // Social Media
  social: [{ platform: 'LinkedIn', href: 'https://linkedin.com/company/fintech-test' }],

  // Contact Information
  contactEmail: 'hello@fintechtest.com',
  contactPhone: '+1 (555) 123-4567',

  // Legal
  copyright: '© 2024 FinTech Test. All rights reserved.',
  disclaimer:
    'FinTech Test is a registered financial services provider. All investments carry risk.',

  // Additional Links
  privacyPolicy: '/privacy',
  termsOfService: '/terms',

  // Address
  address: '123 Financial District, New York, NY 10004',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleSocialClick = (href: string) => {
    if (typeof window !== 'undefined') {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              <span data-editable="tagline">{config.tagline}</span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="contactEmail">{config.contactEmail}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="contactPhone">{config.contactPhone}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <nav className="space-y-3">
              {config.links.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 justify-start text-muted-foreground hover:text-foreground"
                  onClick={() => handleLinkClick(link.href)}
                  data-editable-href={`links[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`links[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>
          </div>

          {/* Legal & Social */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Connect</h4>

            {/* Social Links */}
            <div className="flex gap-3 mb-6">
              {config.social.map((social, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="icon"
                  className="h-10 w-10"
                  onClick={() => handleSocialClick(social.href)}
                  data-editable-href={`social[${idx}].href`}
                  data-href={social.href}
                  aria-label={`Follow us on ${social.platform}`}
                >
                  <Circleee className="h-4 w-4" />
                </Button>
              ))}
            </div>

            {/* Legal Links */}
            <div className="space-y-3">
              <Button
                variant="ghost"
                className="h-auto p-0 justify-start text-sm text-muted-foreground hover:text-foreground"
                onClick={() => handleLinkClick(config.privacyPolicy)}
                data-editable-href="privacyPolicy"
                data-href={config.privacyPolicy}
              >
                Privacy Policy
              </Button>
              <Button
                variant="ghost"
                className="h-auto p-0 justify-start text-sm text-muted-foreground hover:text-foreground"
                onClick={() => handleLinkClick(config.termsOfService)}
                data-editable-href="termsOfService"
                data-href={config.termsOfService}
              >
                Terms of Service
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyright">{config.copyright}</span>
            </p>
            <p className="text-xs text-muted-foreground">
              <span data-editable="address">{config.address}</span>
            </p>
          </div>

          <div className="max-w-md">
            <p className="text-xs text-muted-foreground">
              <span data-editable="disclaimer">{config.disclaimer}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
