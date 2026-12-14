import { firm, whatsappLink } from '../config.js'

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(`Hello ${firm.name}, I have an enquiry.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-navy shadow-lg hover:brightness-110"
    >
      Chat With Our Rep
    </a>
  )
}
