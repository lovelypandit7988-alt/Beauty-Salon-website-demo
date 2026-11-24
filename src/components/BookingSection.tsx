import React, { useEffect, useMemo, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';
import { MagneticButton } from './MagneticButton';

interface BookingSectionProps {
  preselectedService: string;
}

const TIME_SLOTS = [
  '10:00 AM – 11:30 AM',
  '11:30 AM – 01:00 PM',
  '02:00 PM – 03:30 PM',
  '04:00 PM – 05:30 PM',
  '06:00 PM – 07:30 PM',
  'Early Morning Bridal Slot (Flexible)',
];

export function BookingSection({ preselectedService }: BookingSectionProps) {
  const { config } = useBrandConfig();

  const serviceOptions = useMemo(() => {
    const names = [
      ...config.services.map((s) => `${s.name} (${s.priceDisplay})`),
      ...config.packages.map((p) => `Package: ${p.name} (${p.priceDisplay})`),
      'Personal Consultation',
    ];
    return names;
  }, [config.services, config.packages]);

  const [selectedService, setSelectedService] = useState(serviceOptions[0] ?? 'Bridal Makeup');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync preselected service whenever user clicks a service/bridal/package CTA
  useEffect(() => {
    if (!preselectedService) return;
    const match = serviceOptions.find((opt) =>
      opt.toLowerCase().includes(preselectedService.toLowerCase())
    );
    setSelectedService(match || preselectedService);
    setSubmittedPayload(null);
  }, [preselectedService, serviceOptions]);

  const minDate = useMemo(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanedName = guestName.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (cleanedName.length < 2) {
      setErrorMsg('Please enter your name so the studio can address your enquiry.');
      return;
    }
    if (cleanedPhone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit contact number.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please select a preferred date for your appointment enquiry.');
      return;
    }

    const messageLines = [
      `Hello ${config.brandName},`,
      `I would like to enquire about an appointment:`,
      ``,
      `• Service / Package: ${selectedService}`,
      `• Preferred Date: ${preferredDate}`,
      `• Preferred Time: ${preferredTime}`,
      `• Name: ${cleanedName}`,
      `• Contact Number: ${phone.trim()}`,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
      ``,
      `Please share availability and confirmation details. Thank you!`,
    ].filter(Boolean) as string[];

    const message = messageLines.join('\n');
    const digitsOnly = config.contact.whatsappNumber.replace(/\D/g, '') || '919800000000';
    const whatsappUrl = `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;

    setSubmittedPayload({ message, whatsappUrl });
  };

  const handleCopy = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="booking"
      className="border-t border-[var(--studio-champagne)]/45 bg-[var(--studio-ivory)] py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left studio concierge details */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              Appointment Enquiry
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2.3rem,4.4vw,3.75rem)] font-light leading-[1.04] text-[var(--studio-espresso)]">
              Begin Your Studio Experience
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.78] text-[var(--studio-espresso)]/75">
              Select your preferred service and timing below to prepare a direct WhatsApp enquiry.
              Appointment times are personally confirmed by the studio concierge.
            </p>

            {/* Studio contact & location block */}
            <div className="mt-10 space-y-6 border-t border-[var(--studio-champagne)]/50 pt-8 text-sm text-[var(--studio-espresso)]/82">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--studio-gold)]" />
                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--studio-gold)]">
                    Studio Location
                  </p>
                  <p className="mt-1 leading-relaxed">{config.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--studio-gold)]" />
                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--studio-gold)]">
                    Opening Hours
                  </p>
                  <p className="mt-1">{config.contact.openingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--studio-gold)]" />
                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--studio-gold)]">
                    Direct Concierge
                  </p>
                  <p className="mt-1">{config.contact.phoneDisplay}</p>
                  <p className="mt-0.5 text-[var(--studio-espresso)]/65">{config.contact.email}</p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-10 text-xs leading-relaxed text-[var(--studio-espresso)]/55">
            Demo enquiry flow: submitting composes a pre-filled WhatsApp message with your selected
            preferences. It does not confirm a live calendar slot automatically.
          </p>
        </div>

        {/* Right interactive booking enquiry form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-7 sm:p-10 lg:col-span-7"
        >
          {!submittedPayload ? (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)]/75"
                >
                  Desired Service or Package
                </label>
                <select
                  id="booking-service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="mt-2.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/45 px-4 py-3.5 text-sm text-[var(--studio-espresso)] transition-colors focus:border-[var(--studio-gold)] focus:bg-[var(--studio-white)]"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  {!serviceOptions.includes(selectedService) && (
                    <option value={selectedService}>{selectedService}</option>
                  )}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)]/75"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={minDate}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    required
                    className="mt-2.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/45 px-4 py-3.5 text-sm text-[var(--studio-espresso)] transition-colors focus:border-[var(--studio-gold)] focus:bg-[var(--studio-white)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)]/75"
                  >
                    Preferred Time
                  </label>
                  <select
                    id="booking-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="mt-2.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/45 px-4 py-3.5 text-sm text-[var(--studio-espresso)] transition-colors focus:border-[var(--studio-gold)] focus:bg-[var(--studio-white)]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)]/75"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    placeholder="e.g. Meera Sharma"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    required
                    className="mt-2.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/45 px-4 py-3.5 text-sm text-[var(--studio-espresso)] placeholder:text-[var(--studio-espresso)]/40 transition-colors focus:border-[var(--studio-gold)] focus:bg-[var(--studio-white)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)]/75"
                  >
                    Contact Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    placeholder="+91 98XXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="mt-2.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/45 px-4 py-3.5 text-sm text-[var(--studio-espresso)] placeholder:text-[var(--studio-espresso)]/40 transition-colors focus:border-[var(--studio-gold)] focus:bg-[var(--studio-white)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)]/75"
                >
                  Style Preferences or Occasion Notes (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  placeholder="Share outfit colours, makeup inspiration, or bridal event timing..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-2.5 w-full resize-none border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/45 px-4 py-3 text-sm text-[var(--studio-espresso)] placeholder:text-[var(--studio-espresso)]/40 transition-colors focus:border-[var(--studio-gold)] focus:bg-[var(--studio-white)]"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="border border-[#9A3412]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#9A3412]"
                >
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                <MagneticButton
                  type="submit"
                  className="w-full gap-2.5 border border-[var(--studio-espresso)] bg-[var(--studio-espresso)] px-8 py-4 text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--studio-ivory)] hover:border-[var(--studio-gold)] hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Prepare WhatsApp Enquiry</span>
                </MagneticButton>

                <span className="text-xs text-[var(--studio-espresso)]/55">
                  No advance payment required to enquire
                </span>
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--studio-champagne)]/45 pb-5">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[var(--studio-gold)]">
                    Enquiry Ready for WhatsApp
                  </p>
                  <h3 className="font-editorial mt-2 text-3xl text-[var(--studio-espresso)]">
                    Send Your Preferences to the Studio
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--studio-ivory)] text-[var(--studio-gold)]">
                  <Check className="h-5 w-5" />
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[var(--studio-espresso)]/75">
                Your appointment enquiry has been prepared below. Launch WhatsApp to send it
                directly—our studio will confirm availability and final details with you.
              </p>

              <pre className="whitespace-pre-wrap border border-[var(--studio-champagne)]/50 bg-[var(--studio-ivory)]/75 p-5 font-sans-ui text-xs leading-relaxed text-[var(--studio-espresso)]/85">
                {submittedPayload.message}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={submittedPayload.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="button"
                  className="inline-flex items-center gap-2.5 bg-[var(--studio-espresso)] px-7 py-4 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-ivory)] transition-colors hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Open in WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 border border-[var(--studio-espresso)]/30 px-5 py-4 text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--studio-espresso)] transition-colors hover:border-[var(--studio-espresso)]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[var(--studio-gold)]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied Summary' : 'Copy Enquiry'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubmittedPayload(null)}
                  className="px-3 py-3 text-xs tracking-[0.14em] uppercase text-[var(--studio-espresso)]/60 underline-offset-4 hover:text-[var(--studio-espresso)] hover:underline"
                >
                  Edit Details
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
