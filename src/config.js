// Edit the firm's details here. Replace every placeholder before going live.
export const firm = {
  name: 'Shieldstone',
  city: 'Lagos, Nigeria',
  address: 'Edward Hotonu Street, Lekki Phase 1, Lekki,, Lagos, Nigeria',
  email: 'info@example.com',
  phone: '+234 913 378 2871',
  // WhatsApp number: country code then number, digits only (e.g. 234XXXXXXXXXX)
  whatsapp: '2348105506737',
}

export const whatsappLink = (message) =>
  `https://wa.me/${firm.whatsapp}?text=${encodeURIComponent(message)}`

// Sample practice areas: confirm with the firm.
export const practiceAreas = [
  { title: 'Due Diligence', text: 'Comprehensive legal, title, and background investigations.' },
  { title: 'Dispute Prevention and Avoidance', text: 'Proactive advice to prevent conflicts before they arise.' },
  { title: 'Alternative Dispute Resolution (ADR)', text: 'Mediation, arbitration, and negotiation, etc.' },
  { title: 'Litigation', text: 'Representation in courts and tribunals.' },
  { title: 'Contracts and Commercial Transactions', text: 'Drafting, review, and negotiation of commercial agreements.' },
  { title: 'Corporate Registration, Governance and Compliance', text: 'Company formation, regulatory filings, and corporate governance.' },

  { title: 'Real Estate, Property and Construction Law', text: 'Title verification, conveyancing, deeds, leases, and construction matters' },
  { title: 'Debt Recovery', text: 'Recovery of debts and enforcement of judgments.' },
  { title: 'Election Petition and Electoral Disputes', text: 'Pre-election, election, and post-election litigation.' },
  { title: 'Wealth Management and Estate Planning', text: 'Wills, trusts, succession, and family wealth protection.' },
  { title: 'Rights Protection', text: 'Protection of fundamental rights, international human rights, civil liberties, and access to justice.' },
  { title: 'International Expert Reports and Legal Opinions', text: 'Expert opinions and reports on domestic and foreign issues.' },

  { title: 'Foreign Counsel Support and Cross-Border Legal Assistance', text: 'Support for foreign firms with clients in Nigeria' },
  { title: 'Intellectual Property and Innovation Protection', text: 'Trademarks, copyright, patents, and brand protection.' },
  { title: 'Emerging Technologies and Digital Law', text: 'Fintech, data protection, AI, and digital regulation' },
  { title: 'Sovereignty and Strategic Legal Advisory', text: 'Strategic advisory on sovereignty and national interest matters.' },
  { title: 'Agency Engagements', text: 'Legal representation, advisory, and engagement services for government agencies, institutions, and corporate bodies.' },
]
