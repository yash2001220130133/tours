import React from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Users,
  ShieldCheck,
  Ban,
  CloudSun,
  Users2,
  RefreshCcw,
  CreditCard,
  DollarSign,
  AlertCircle,
  Baby,
  Accessibility,
  ShieldAlert,
  Mail,
  Phone,
  CheckCircle,
  FileSignature
} from 'lucide-react';
import PageHero from '../components/PageHero';

const CancellationPolicy = () => {
  return (
    <div className="min-h-screen bg-[#fbfdfc] relative overflow-hidden font-primary text-left">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden text-left">
        <div className="absolute -top-20 -right-20 w-[800px] h-[800px] bg-[var(--color-primary-light)] rounded-full mix-blend-multiply filter blur-[100px] opacity-40" />
        <div className="absolute top-40 -left-20 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-[120px] opacity-10" />
        <div className="absolute bottom-40 right-40 w-[500px] h-[500px] bg-amber-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-20" />
      </div>

      <PageHero
        tag="Wild Northern Journey Inc."
        heading={
          <>
            Cancellation, Refund <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500   font-serif font-light lowercase">
              & Rescheduling Policy
            </span>
          </>
        }
        subheading="Official policies regarding tour bookings, refunds, and rescheduling."
        image="https://res.cloudinary.com/df6zfllcw/image/upload/v1770459347/about3image_ohsq95.avif"
        Icon={ShieldCheck}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 py-24 text-left">
        <div className="grid lg:grid-cols-12 gap-8 items-start text-left">

          {/* Main Content Area (Left) */}
          <div className="lg:col-span-8 space-y-12 text-left">

            {/* Payment Terms */}
            <section className="bg-white p-10 md:p-12 rounded-[3.5rem] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.05)] border border-white/50 text-left">
              <h2 className="text-3xl font-black text-[var(--color-primary)]   mb-10 lowercase   font-serif text-left">payment terms</h2>
              <div className="space-y-12 text-left">
                {/* Shared Tours */}
                <div className="space-y-4 text-left">
                  <h3 className="font-black text-lg uppercase   text-[var(--color-primary)] text-left">shared tours</h3>
                  <div className="pl-6 text-gray-500 space-y-2 text-left">
                    <p>• Full payment is required at the time of booking to secure your reservation.</p>
                    <p>• Cancellations made 72 hours or more prior to the tour departure time are eligible for a full refund.</p>
                    <p>• Cancellations made less than 72 hours before departure are non-refundable.</p>
                  </div>
                </div>

                {/* Private & Custom Tours - 1-6 Guests + All Private Transfers */}
                <div className="space-y-4 text-left">
                  <h3 className="font-black text-lg uppercase   text-[var(--color-primary)] text-left">private & custom tours (1–6 guests) & all private transfers</h3>
                  <div className="pl-6 text-gray-500 space-y-2 text-left">
                    <p>• Full payment is required at the time of booking.</p>
                    <p>• Cancellations made 7 days or more before departure are eligible for a full refund.</p>
                    <p>• Cancellations made within 7 days of the tour or transfer date are non-refundable.</p>
                    <p>• Rescheduling requests must be made at least 7 days in advance and are subject to availability.</p>
                  </div>
                </div>

                {/* Private & Custom Tours - 7-14 Guests */}
                <div className="space-y-4 text-left border-t border-gray-100 pt-8">
                  <h3 className="font-black text-lg uppercase   text-[var(--color-primary)] text-left">private & custom tours - groups of 7–14 guests</h3>
                  <div className="pl-6 text-gray-500 space-y-2 text-left">
                    <p>• A 25% non-refundable deposit is required at the time of booking.</p>
                    <p>• The remaining balance must be paid 14 days prior to the tour date.</p>
                    <p>• If booking is made within 14 days of departure, full payment is required at the time of booking.</p>
                    <p>• Cancellations made 10 days or more before departure are eligible for a partial refund (total amount paid minus the 25% non-refundable deposit).</p>
                    <p>• Cancellations made within 10 days of the tour date are non-refundable.</p>
                  </div>
                  <p className="text-gray-400 text-sm   mt-4 pl-6 text-left">This policy allows us to manage fleet availability, staffing, and operational planning—especially for large group bookings.</p>
                </div>
              </div>
            </section>

            {/* No-Shows & Late Arrivals */}
            <section className="bg-gray-50 p-10 md:p-12 rounded-[3.5rem] border border-gray-100 text-left">
              <h2 className="text-3xl font-black text-[var(--color-primary)]   mb-8 lowercase   font-serif text-left">no-shows & late arrivals</h2>
              <ul className="space-y-4 text-gray-500 font-medium text-left">
                <li>• Guests who fail to arrive at the designated pickup location on time will be considered no-shows and are not eligible for a refund.</li>
                <li>• Guests must arrive at least 10 minutes before the scheduled departure time.</li>
                <li>• Missing the departure due to late arrival will be treated as a no-show.</li>
                <li>• If a guest returns 10–15 minutes late at any tour stop, the tour will proceed for other participants. The late guest will be responsible for arranging their own return transportation.</li>
              </ul>
            </section>

            {/* Rescheduling Policy */}
            <section className="bg-white p-10 md:p-12 rounded-[3.5rem] border border-gray-100 text-left">
              <h2 className="text-3xl font-black text-[var(--color-primary)]   mb-8 lowercase   font-serif text-left">rescheduling policy</h2>
              <ul className="space-y-4 text-gray-500 font-medium text-left">
                <li>• Shared tours may be rescheduled if requested at least 72 hours prior to departure.</li>
                <li>• Private and custom tours must be rescheduled at least 7 days prior to departure.</li>
                <li>• All rescheduling requests are subject to availability and confirmation.</li>
              </ul>
            </section>

            {/* Cancellations by WNJ */}
            <section className="bg-[var(--color-primary)] p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-full transform translate-x-20 -translate-y-20 text-left" />
              <h2 className="text-3xl font-black   mb-8 lowercase   font-serif text-amber-400 text-left">cancellations by wild northern journey inc.</h2>
              <p className="text-white/70 mb-8 font-medium text-left">Tours may occasionally be cancelled due to:</p>
              <ul className="space-y-3 mb-8 text-left">
                {[
                  "Severe weather conditions",
                  "Unsafe road conditions",
                  "Operational or safety concerns",
                  "Minimum guest requirements not being met"
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 text-left">
                    <CheckCircle size={20} className="text-amber-400 flex-shrink-0" />
                    <span className="text-white/80 text-left">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-white/70 mb-6 font-medium text-left">In such cases, guests will be offered:</p>
              <ul className="space-y-3 text-left">
                {[
                  "A full refund, or",
                  "The option to reschedule at no additional cost, subject to availability."
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 text-left">
                    <CheckCircle size={20} className="text-amber-400 flex-shrink-0" />
                    <span className="text-white/80 text-left">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-white/60 text-sm   text-left">Tours typically operate in most weather conditions; however, Wild Northern Journey Inc. reserves the right to cancel for safety or unforeseen circumstances.</p>
            </section>

            {/* Third-Party Platform Bookings */}
            <section className="bg-white p-10 md:p-12 rounded-[3.5rem] border border-gray-100 text-left">
              <h2 className="text-3xl font-black text-[var(--color-primary)]   mb-8 lowercase   font-serif text-left">third-party platform bookings, services & attractions</h2>
              <ul className="space-y-4 text-gray-500 font-medium text-left">
                <li>• Bookings made through third-party platforms (including but not limited to TripAdvisor or GetYourGuide) are subject to the respective platform's cancellation and refund policies.</li>
                <li>• Guests must contact the booking platform directly for changes, cancellations, or refund requests.</li>
                <li>• Third-party experiences (such as gondolas or lake cruises), including those booked in advance, are operated under the provider's own terms and policies, and Wild Northern Journey Inc. is not responsible for their availability, changes, or refund decisions.</li>
              </ul>
            </section>

            {/* Waivers & Safety Requirements */}
            <section className="bg-amber-50 p-10 md:p-12 rounded-[3.5rem] border border-amber-100 text-left">
              <h2 className="text-3xl font-black text-[var(--color-primary)]   mb-8 lowercase   font-serif text-left">waivers & safety requirements</h2>
              <ul className="space-y-4 text-gray-600 font-medium text-left">
                <li>• Certain activities (including hiking or adventure experiences) require a signed liability waiver.</li>
                <li>• Failure to complete required documentation may result in cancellation without refund.</li>
              </ul>
            </section>

            {/* Refund Processing */}
            <section className="bg-white p-10 md:p-12 rounded-[3.5rem] border border-gray-100 text-left">
              <h2 className="text-3xl font-black text-[var(--color-primary)]   mb-8 lowercase   font-serif text-left">refund processing</h2>
              <ul className="space-y-4 text-gray-500 font-medium text-left">
                <li>• Approved refunds are issued to the original payment method within 5–7 business days.</li>
                <li>• Refund timelines for third-party platforms may vary.</li>
                <li>• All prices and refunds are processed in Canadian Dollars (CAD).</li>
                <li>• International transactions may be subject to exchange rate differences or additional bank fees.</li>
              </ul>
            </section>

            {/* Children & Ticketing */}
            <section className="bg-gray-50 p-10 md:p-12 rounded-[3.5rem] border border-gray-100 text-left">
              <h2 className="text-3xl font-black text-[var(--color-primary)]   mb-8 lowercase   font-serif text-left">children & ticketing</h2>
              <ul className="space-y-4 text-gray-500 font-medium text-left">
                <li>• Children are considered individual passengers and require a separate ticket.</li>
                <li>• All guests, regardless of age, must be included at the time of booking.</li>
              </ul>
            </section>

            {/* Accessibility & Special Requirements */}
            <section className="bg-white p-10 md:p-12 rounded-[3.5rem] border border-gray-100 text-left">
              <h2 className="text-3xl font-black text-[var(--color-primary)]   mb-8 lowercase   font-serif text-left">accessibility & special requirements</h2>
              <p className="text-gray-500 font-medium text-left">Guests with mobility limitations or special requirements must notify us in advance so appropriate arrangements can be made where possible.</p>
            </section>

            {/* Force Majeure & Liability */}
            <div className="space-y-8 text-left">
              <section className="p-10 rounded-[3rem] bg-gray-900 text-white text-left">
                <h3 className="text-xl font-black mb-4 uppercase  er text-amber-400 text-left">force majeure</h3>
                <p className="text-gray-300 text-sm leading-relaxed text-left">Wild Northern Journey Inc. is not responsible for delays, cancellations, or changes resulting from events beyond our control, including but not limited to:</p>
                <ul className="mt-4 space-y-2 text-gray-300 text-sm pl-6 text-left">
                  <li>• Natural disasters</li>
                  <li>• Government regulations or travel restrictions</li>
                  <li>• Health emergencies</li>
                  <li>• Other unforeseen circumstances</li>
                </ul>
                <p className="mt-4 text-gray-400 text-sm   text-left">In such cases, rescheduling may be offered subject to availability.</p>
              </section>
              <section className="p-10 rounded-[3rem] bg-gray-50 border border-gray-200 text-left">
                <h3 className="text-xl font-black text-[var(--color-primary)] mb-4 uppercase  er text-left">liability disclaimer</h3>
                <p className="text-gray-500 text-sm font-medium leading-relaxed text-left">Wild Northern Journey Inc. is not liable for injuries, losses, damages, delays, or additional expenses resulting from tour cancellations, itinerary adjustments, or circumstances beyond our control.</p>
              </section>
            </div>
          </div>

          {/* Right Sidebar (Contact & Info) */}
          <div className="lg:col-span-4 space-y-10 text-left">
            {/* Contact Us Sticky */}
            <div className="bg-amber-50 p-10 rounded-[2.5rem] border border-amber-100 text-left sticky top-8">
              <h3 className="text-2xl font-black text-[var(--color-primary)]   mb-6 uppercase text-left">contact us</h3>
              <p className="text-gray-500 text-sm font-medium mb-6 text-left">For questions regarding bookings, cancellations, or rescheduling:</p>
              <div className="flex flex-col gap-4 text-left">
                <a href="mailto:info@wildnorthernjourney.com" className="flex items-center gap-3 px-6 py-4 bg-[var(--color-primary)] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all text-left">
                  <Mail size={16} /> info@wildnorthernjourney.com
                </a>
                <a href="tel:+15878975970" className="flex items-center gap-3 px-6 py-4 bg-white border border-gray-200 text-[var(--color-primary)] rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all text-left">
                  <Phone size={16} /> (587) 897-5970
                </a>
              </div>
            </div>

            {/* Policy Summary Cards */}
            <div className="space-y-6 text-left">
              <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm text-left">
                <h4 className="font-black text-[var(--color-primary)] uppercase tracking-widest text-[10px] mb-3 text-left">shared tours</h4>
                <p className="text-gray-400 text-[11px] font-medium leading-relaxed text-left">72+ hours: Full refund. Less than 72 hours: Non-refundable.</p>
              </div>

              <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm text-left">
                <h4 className="font-black text-[var(--color-primary)] uppercase tracking-widest text-[10px] mb-3 text-left">private tours (1–6) & transfers</h4>
                <p className="text-gray-400 text-[11px] font-medium leading-relaxed text-left">7+ days: Full refund. Less than 7 days: Non-refundable.</p>
              </div>

              <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm text-left">
                <h4 className="font-black text-[var(--color-primary)] uppercase tracking-widest text-[10px] mb-3 text-left">group tours (7–14 guests)</h4>
                <p className="text-gray-400 text-[11px] font-medium leading-relaxed text-left">25% non-refundable deposit. Partial refund (minus deposit) if cancelled 10+ days before.</p>
              </div>

              <div className="p-8 rounded-[2rem] bg-amber-50 border border-amber-100 shadow-sm text-left">
                <h4 className="font-black text-[var(--color-primary)] uppercase tracking-widest text-[10px] mb-3 text-left">refund processing</h4>
                <p className="text-gray-600 text-[11px] font-medium leading-relaxed text-left">5–7 business days to original payment method. All prices in CAD.</p>
              </div>

              <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm text-left">
                <h4 className="font-black text-[var(--color-primary)] uppercase tracking-widest text-[10px] mb-3 text-left">no-shows</h4>
                <p className="text-gray-400 text-[11px] font-medium leading-relaxed text-left">Arrive 10 minutes early. Late arrivals treated as no-shows—non-refundable.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-gray-100 flex flex-col items-center gap-4 text-left">
          <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 text-left">
            <AlertCircle size={20} />
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 text-center">Protected Booking Management by Wild Northern Journey Inc.</p>
        </div>
      </div>
    </div>
  );
};

export default CancellationPolicy;