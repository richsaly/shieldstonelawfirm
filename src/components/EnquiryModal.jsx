
import { useState } from "react";
import { practiceAreas } from "../config.js";

const WHATSAPP_NUMBER = "2348105506737"; 

export default function EnquiryModal() {
  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    interestedArea: "",
    remarks: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
SHIELDSTONE LAW FIRM - GENERAL ENQUIRY

Full Name: ${formData.fullName}
Email: ${formData.email}
Phone Number: ${formData.phone}
Interested Practice Area: ${formData.interestedArea}

Remarks / Additional Information:
${formData.remarks || "No additional remarks."}
    `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const closeModal = () => setIsOpen(false);

  return (
    <>
      {/* Open enquiry modal */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="cursor-pointer rounded-md bg-navy px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-900 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        More Enquiries
      </button>

      {/* Enquiry overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/75 px-4 py-6 backdrop-blur-sm sm:px-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-[enquiryIn_0.3s_ease-out]"
          >
            {/* Modal header */}
            <div className="relative bg-navy px-6 py-7 pr-16 text-white sm:px-9 sm:py-9">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
                Shieldstone Law Firm
              </p>

              <h2
                id="enquiry-title"
                className="mt-3 font-serif text-2xl font-bold sm:text-3xl"
              >
                How Much More Do You Want to Know About Us?
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300 sm:text-base">
                Tell us how much more you want to learn about us and our practice areas. Our team will be ready to
                receive your enquiry through WhatsApp.
              </p>

              {/* Close button */}
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close enquiry form"
                className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/15 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:top-6"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="max-h-[65vh] space-y-5 overflow-y-auto px-6 py-7 sm:px-9 sm:py-8"
            >
              <div>
                <label
                  htmlFor="enquiry-fullName"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full Name *
                </label>

                <input
                  id="enquiry-fullName"
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address *
                  </label>

                  <input
                    id="enquiry-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Phone Number *
                  </label>

                  <input
                    id="enquiry-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-area"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Interested Practice Area *
                </label>

                <select
                  id="enquiry-area"
                  name="interestedArea"
                  value={formData.interestedArea}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
                >
                  <option value="" disabled>
                    Select a practice area
                  </option>

                  {practiceAreas.map((area) => (
                    <option key={area.title} value={area.title}>
                      {area.title}
                    </option>
                  ))}

                  <option value="General Enquiry">
                    General Enquiry
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-remarks"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Remarks / Additional Information
                </label>

                <textarea
                  id="enquiry-remarks"
                  name="remarks"
                  rows={4}
                  placeholder="Briefly describe how we can assist you..."
                  value={formData.remarks}
                  onChange={handleChange}
                  className="w-full resize-y rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-blue-500 px-6 py-4 font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
              >
                

                Submit Your Enquiry... 
              </button>

              <p className="text-center text-xs leading-5 text-slate-500">
                Submitting opens WhatsApp with your enquiry prepared.
                You will still need to send the message in WhatsApp.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
