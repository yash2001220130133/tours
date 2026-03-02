import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Map as MapIcon,
  Users,
  Leaf,
  Camera,
  Calendar,
  CheckCircle,
  Award,
  Heart,
  MousePointerClick,
  Star,
  Compass,
  Mountain,
  Car,
  Shield,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import PageHero from "../../components/PageHero";
import SectionHeading from "../../components/SectionHeading";

// Images generated for the UI
const HERO_IMAGE = "https://res.cloudinary.com/df6zfllcw/image/upload/v1770459239/aboutusbanner_vhtaax.avif";
const SERVICE_IMAGE_1 = "https://res.cloudinary.com/df6zfllcw/image/upload/v1770459239/aboutusbanner_vhtaax.avif"; // Using as placeholder or generated ones if I had URLs

const WhyChooseUs = () => {
  const features = [
    {
      icon: MapIcon,
      title: 'Seamless National Park Access',
      description: 'From tour timing to permits and Parks Canada entry requirements, we manage all logistics carefully allowing you to experience the Canadian Rockies without planning stress or last-minute complications.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585409/yoho-national-park-emerald-lake_q2dvos.jpg"
    },
    {
      icon: Car,
      title: 'Professional & Comfortable Transportation',
      description: 'Our modern, well-maintained SUVs and shuttles are designed for mountain conditions. Clean interiors, small group seating, and smooth rides ensure comfort throughout your journey.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/morants-curve-train-view_qnzs2p.jpg"
    },
    {
      icon: ShieldCheck,
      title: 'Fully Licensed, Insured & Park-Compliant',
      description: 'Wild Northern Journey operates with proper commercial permits, insurance coverage, and adherence to Parks Canada regulations—so you can travel with complete confidence.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585407/wild-northern-journey-castle-mountain_mmqbfg.jpg"
    },
    {
      icon: Users,
      title: 'Knowledgeable Local Guides',
      description: 'Our guides are Rocky Mountain locals with in-depth knowledge of Banff and surrounding national parks. Expect insightful storytelling, wildlife awareness, scenic viewpoints, and thoughtful photo guidance.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/abraham-lake-winter-tour-wild-northern-journey_kcmqjd.jpg"
    },
    {
      icon: Calendar,
      title: 'Thoughtfully Planned Itineraries',
      description: 'Our routes are designed with weather conditions, seasonal access, and peak visitation times in mind—maximizing scenic value while avoiding unnecessary congestion.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585407/wild-northern-journey-banff-avenue_hiv3tl.jpg"
    },
    {
      icon: Heart,
      title: 'Small Groups for a Better Experience',
      description: 'We intentionally limit group sizes to avoid crowds, allow flexible pacing, and provide guests with more meaningful time at each destination.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/moraine-lake-wild-northern-journey_pjzzsy.jpg"
    },
    {
      icon: Leaf,
      title: 'Eco-Responsible Travel Practices',
      description: 'By prioritizing shared transportation, small groups, and respectful wildlife practices, we help protect fragile park environments and promote sustainable tourism.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585404/rocky-mountains-wildlife-experience_kdwums.jpg"
    },
    {
      icon: Shield,
      title: 'Safety-First Operations',
      description: 'Experienced drivers, route planning for mountain terrain, and constant awareness of weather and road conditions ensure a safe and reliable experience in all seasons.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/columbia-icefield-skywalk_exu8hc.jpg"
    },
    {
      icon: MousePointerClick,
      title: 'Easy & Secure Booking Process',
      description: 'Our booking system offers secure payments, instant confirmations, and clear cancellation policies—providing transparency and peace of mind from start to finish.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585405/takakkaw-falls-wild-northern-journey_vcpzns.jpg"
    },
    {
      icon: Star,
      title: 'Designed for First-Time & Returning Visitors',
      description: 'Whether you’re visiting Banff for the first time or returning to explore deeper, our tours are curated to deliver iconic highlights without rushing the experience.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585407/lake-louise-wild-northern-journey_uvq7my.jpg"
    },
    {
      icon: Award,
      title: 'Built on Quality, Not Quantity',
      description: 'As a focused tour operator, we prioritize personalized service, attention to detail, and consistently high standards—rather than high-volume, rushed tours.',
      image: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585408/wild-northern-journey-peyto-lake_vibgqn.jpg"
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }
  };

  return (
    <div className="min-h-screen relative overflow-hidden font-['Nirmala_UI',_sans-serif]">
      {/* Background Atmosphere */}


      <PageHero
        tag="Elevated Standards"
        heading={
          <span className="font-impact uppercase tracking-tight">
            Why Choose <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 italic font-serif font-light lowercase">
              Wild Northern Journey
            </span>
          </span>
        }
        image={HERO_IMAGE}
        Icon={Sparkles}
      />

      {/* Features Section */}
      <section className="py-12 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* <SectionHeading
            align="center"
            tag="Our Unique Value"
            title={<span className="">Crafting Every <br className="hidden md:block" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Mile With Care</span></span>}
            subtitle="We don't just provide tours; we create seamless mountain escapes built on safety, expertise, and a deep respect for nature."
          /> */}
          <SectionHeading
            tag="Our Unique Value"
            title={<>Crafting Every <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Mile With Care</span></>}
            align="center"
          />

          <div className="mt-20 space-y-24">
            {features.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}
              >
                {/* Text Content */}
                <div className="flex-1 space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-xl border border-gray-100 text-[var(--color-primary)] mb-4">
                    <item.icon size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-impact text-3xl md:text-4xl uppercase text-[var(--color-primary)] tracking-tight leading-tight">
                    {item.title}
                  </h3>
                  <div className="w-20 h-1 bg-gradient-to-r from-[var(--color-primary)] to-transparent rounded-full" />
                  <p className="text-gray-600 text-lg leading-relaxed font-['Nirmala_UI',_sans-serif] max-w-xl">
                    {item.description}
                  </p>
                </div>

                {/* Image Section */}
                <div className="flex-1 w-full relative group">
                  <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                  </div>

                  {/* Decorative Elements */}
                  <div className={`absolute -z-10 w-full h-full rounded-[2rem] bg-[var(--color-primary)]/10 blur-3xl -bottom-6 ${idx % 2 === 0 ? '-right-6' : '-left-6'}`} />
                </div>
              </motion.div>
            ))}

            {/* Special CTA Card - Redesigned as a full-width section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-[3rem] bg-[var(--color-primary)] text-white overflow-hidden shadow-2xl mt-32"
            >
              <div className="absolute inset-0">
                <img
                  src="https://res.cloudinary.com/df6zfllcw/image/upload/v1770459347/about3image_ohsq95.avif"
                  alt="CTA Background"
                  className="w-full h-full object-cover opacity-20 scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary)]/90 to-transparent" />
              </div>

              <div className="relative z-10 px-8 py-16 md:py-24 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="max-w-2xl text-center md:text-left">
                  <Compass className="w-16 h-16 text-white/90 mb-8 mx-auto md:mx-0 animate-float" strokeWidth={1} />
                  <h4 className="font-impact text-4xl md:text-5xl uppercase mb-6 leading-tight">
                    Experience The <br />
                    Rockies Differently
                  </h4>
                  <p className="text-white/80 text-lg font-['Nirmala_UI',_sans-serif] max-w-md">
                    Your premium mountain journey starts with a single click. Join us for a seamless, expertly guided exploration of Canada's most iconic landscapes.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-6 bg-white text-[var(--color-primary)] font-black rounded-2xl text-[14px] uppercase tracking-[0.4em] shadow-xl transition-all font-impact shrink-0"
                >
                  Book Now
                </motion.button>
              </div>
            </motion.div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default WhyChooseUs;