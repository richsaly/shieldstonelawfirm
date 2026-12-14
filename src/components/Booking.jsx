import { practiceAreas, whatsappLink } from "../config.js";

const field = "mt-1 w-full rounded border border-slate-300 bg-white p-3";

export default function Booking() {
  function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const message = [
      "Hello Shieldstone, I would like to book a consultation.",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Matter: ${data.area}`,
      `Preferred date: ${data.date}`,
      // `Preferred time: ${data.time}`,
      `Preferred time: ${data.hour}:${data.minute} ${data.period}`,
    ].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="booking" className="bg-white px-4 py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-sanserif text-4xl font-bold sm:text-4xl">
          Book a consultation
        </h2>
        <p className="mt-3 text-slate-700">
          Your request opens in WhatsApp for you to send. The booking is
          confirmed only when the firm replies.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-4 sm:grid-cols-2"
        >
          <label>
            Full name
            <input name="name" required className={field} />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" required className={field} />
          </label>
          <label className="sm:col-span-2">
            Type of matter
            <select name="area" className={field}>
              {practiceAreas.map((a) => (
                <option key={a.title}>{a.title}</option>
              ))}
              <option>Other</option>
            </select>
          </label>
          <label>
            Preferred date
            <input name="date" type="date" required className={field} />
          </label>

          <label>
            Preferred time
            <div className="mt-1 grid grid-cols-3 gap-2">
              <select name="hour" required defaultValue="" className={field}>
                <option value="" disabled>
                  Hour
                </option>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((hour) => (
                  <option key={hour} value={hour}>
                    {hour}
                  </option>
                ))}
              </select>

              {/* Minute: 00–59 */}
              <select name="minute" required defaultValue="" className={field}>
                <option value="" disabled>
                  Minute
                </option>
                {Array.from({ length: 60 }, (_, i) =>
                  String(i).padStart(2, "0"),
                ).map((minute) => (
                  <option key={minute} value={minute}>
                    {minute}
                  </option>
                ))}
              </select>

              <select name="period" required defaultValue="" className={field}>
                <option value="" disabled>
                  AM/PM
                </option>
                <option value="AM">AM</option>
                <option value="PM">PM</option>
              </select>
            </div>
          </label>

          <button className="rounded bg-navy px-6 py-3 font-semibold text-white sm:col-span-2 hover:bg-blue-900 hover:shadow-lg transition-all duration-300 cursor-pointer">
            Request booking on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
