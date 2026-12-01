import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/layout/PageHero";
import TrialBookingForm from "@/components/contact/TrialBookingForm";
import { Phone, Mail, MapPin, Clock, Navigation, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Book Free Trial & Contact Us | Bangalore Super Strikers FC",
  description:
    "Book a free football trial in Bangalore with BSSFC. Pick your age group and centre — name, phone, age group and centre only.",
  alternates: { canonical: "https://www.bangaloresuperstrikersfc.com/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Book Free Trial & Contact"
        crumbs={[{ label: "Contact" }]}
      />
      <section id="book-trial" className="section-py">
        <div className="container-site max-w-6xl">
          <div className="text-center mb-12">
            <p className="section-subheading">Quick Trial Booking</p>
            <h2 className="section-heading">BOOK A FREE TRIAL OR CONTACT BSSFC</h2>
            <p className="text-sm text-gray-500 max-w-xl mx-auto mt-2">
              Fill in your name, phone, age group and centre. Email and message are optional — we will call you back with batch timings and fee details.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Streamlined Form */}
            <div className="lg:col-span-7 bg-white p-8 md:p-10 shadow-sm border border-gray-100 rounded-xl">
              <h3
                className="text-xl font-bold uppercase mb-6"
                style={{
                  fontFamily: "var(--font-montserrat, Montserrat, sans-serif)",
                  color: "var(--bssfc-navy)",
                }}
              >
                Free Trial &amp; Enquiry Form
              </h3>

              <Suspense fallback={<div className="py-10 text-sm text-gray-500">Loading trial form...</div>}>
                <TrialBookingForm />
              </Suspense>
            </div>

            {/* Contact details & Map */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div
                className="p-8 text-white flex flex-col gap-6 rounded-lg shadow-sm"
                style={{ background: "var(--bssfc-navy)" }}
              >
                <h3
                  className="text-lg font-bold uppercase tracking-wide border-b border-white/20 pb-4"
                  style={{ fontFamily: "var(--font-montserrat, Montserrat, sans-serif)" }}
                >
                  Direct Contact
                </h3>

                <div className="flex items-start gap-4">
                  <Phone size={18} className="shrink-0 mt-1 text-[#e9d319]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-0.5">Direct Line</p>
                    <a href="tel:+919591069293" className="block text-sm font-semibold hover:text-[#e9d319] transition-colors">
                      (+91) 95910 69293
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail size={18} className="shrink-0 mt-1 text-[#e9d319]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-0.5">Email Inquiries</p>
                    <a
                      href="mailto:ram@bssfc.in"
                      className="block text-sm font-semibold hover:text-[#e9d319] break-all transition-colors"
                    >
                      ram@bssfc.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin size={18} className="shrink-0 mt-1 text-[#e9d319]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-0.5">Headquarters & Ground</p>
                    <p className="text-sm leading-relaxed text-white/90">
                      Bangalore Super Strikers Centre of Excellence & Football Club, Thirumagondanahalli Rd, Attibele, Tirumagondanahalli, Karnataka 562107
                    </p>
                    <div className="flex items-center gap-4 mt-2 flex-wrap">
                      <a
                        href="https://maps.app.goo.gl/4ozrhvkpGEaU4ZKV7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e9d319] hover:underline transition-colors"
                        title="View on Google Maps"
                      >
                        <ExternalLink size={13} />
                        <span>View Location</span>
                      </a>
                      <a
                        href="https://maps.app.goo.gl/4ozrhvkpGEaU4ZKV7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00B8E0] hover:underline transition-colors"
                        title="Get Directions"
                      >
                        <Navigation size={13} />
                        <span>Get Directions →</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock size={18} className="shrink-0 mt-1 text-[#e9d319]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-0.5">Training Hours</p>
                    <p className="text-sm text-white/80">
                      Tuesday – Sunday: 6:00 AM – 8:30 PM<br />
                      Mondays: Rest / Recovery Day
                    </p>
                  </div>
                </div>
              </div>

              {/* Map embed / facility banner */}
              <div className="border border-gray-200 rounded-lg overflow-hidden bg-gray-100 flex flex-col shadow-sm">
                <div className="aspect-video relative w-full overflow-hidden">
                  <iframe
                    title="Bangalore Super Strikers Centre of Excellence and Football Club"
                    src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d2018.5990992301456!2d77.71483379562527!3d12.78491027794008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x3bae6b91330700b7%3A0xa68d133acea77c5a!2sBangalore%20Super%20Strikers%20Centre%20of%20excellence%20and%20football%20club%2C%20Thirumagondanahalli%20Rd%2C%20Thirumagondanahalli%2C%20Attibele%2C%20Tirumagondanahalli%2C%20Karnataka%20562166!3m2!1d12.784804!2d77.7156889!4m5!1s0x3bae6b91330700b7%3A0xa68d133acea77c5a!2sBangalore%20Super%20Strikers%20Centre%20of%20excellence%20and%20football%20club%2C%20Thirumagondanahalli%20Rd%2C%20Thirumagondanahalli%2C%20Attibele%2C%20Tirumagondanahalli%2C%20Karnataka%20562166!3m2!1d12.784804!2d77.7156889!5e1!3m2!1sen!2sin!4v1795858487591!5m2!1sen!2sin"
                    className="w-full h-full border-0 absolute inset-0"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-3 bg-white border-t border-gray-100 flex items-center justify-between gap-3 flex-wrap">
                  <a
                    href="https://maps.app.goo.gl/4ozrhvkpGEaU4ZKV7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4193] hover:text-[#e9d319] transition-colors"
                  >
                    <ExternalLink size={13} />
                    <span>Open in Google Maps</span>
                  </a>
                  <a
                    href="https://maps.app.goo.gl/4ozrhvkpGEaU4ZKV7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#11123c] bg-[#e9d319] hover:bg-[#1B4193] hover:text-white px-3 py-1.5 rounded transition-colors"
                  >
                    <Navigation size={13} />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

