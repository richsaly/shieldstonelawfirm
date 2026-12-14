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
  { title: 'Corporate & Commercial', text: 'Company registration, contracts and business advisory.' },
  { title: 'Property & Real Estate', text: 'Title checks, conveyancing, leases and land matters.' },
  { title: 'Litigation & Dispute Resolution', text: 'Court representation, arbitration and mediation.' },
  { title: 'Family Law', text: 'Matrimonial matters, custody and related advice.' },
  { title: 'Employment & Labour', text: 'Employment contracts, policies and workplace disputes.' },
  { title: 'Wills & Estates', text: 'Wills, probate and estate administration.' },
]
