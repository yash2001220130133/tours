import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Search,
  Mail,
  Map as MapIcon,
  Calendar,
  Shield,
  Leaf,
  Image as ImageIcon,
  Info,
  MousePointerClick,
  Phone,
  HelpCircle,
  MessageCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';

const FAQPage = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [activeCategory, setActiveCategory] = useState('visitor');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      id: 'visitor',
      title: 'Visitor Guidelines',
      tagline: 'Everything you need to know about your visit.',
      icon: <Info className="w-5 h-5" />,
      questions: [
        { q: "Who can join your tours?", a: "Guests of all ages are welcome, but children under 18 must be accompanied by a parent or legal guardian. Some activities may have physical requirements." },
        { q: "What types of tours do you offer?", a: "We offer shared tours, private tours, and customized experiences, ranging from day trips to multi-day adventures." },
        { q: "What if I have a medical condition?", a: "Please inform us before booking. Some tours may have physical requirements that cannot be modified." },
        { q: "Are the roads safe in winter?", a: "Yes, our tours are safe in snowy or icy conditions. Vehicles are equipped with winter tires and emergency gear, and guides plan routes based on current road conditions." },
        { q: "Is it legal to use a drone in national parks?", a: "Drones are not permitted in Canada's national parks unless you have an official permit from Parks Canada." },
        { q: "Are pets allowed on the tours?", a: "For safety and park regulations, pets cannot join the tours." },
        { q: "What is the ideal time to visit the national parks?", a: "Each season offers something special: summer – lush landscapes and hiking; fall – vibrant foliage; winter – snow activities; spring – wildlife and blooming flowers." },
        { q: "Do I need a Parks Canada Pass?", a: "All our day and multi-day tours include park access. Independent one-day passes are valid until 4 PM the day after purchase." },
        { q: "Are tips included?", a: "Tips are not included. If you enjoyed your experience, gratuities for guides are appreciated and can be given in cash or online." }
      ]
    },
    {
      id: 'booking',
      title: 'Booking & Prep',
      tagline: 'Planning your trip and managing your bookings.',
      icon: <Calendar className="w-5 h-5" />,
      questions: [
        { q: "How do I book a tour?", a: "You can book directly on our website or contact us via email or phone for personalized assistance." },
        { q: "Can I book a group or corporate tour?", a: "Yes! Contact us to discuss group packages, corporate options, and customized pricing." },
        { q: "What should I wear for a winter tour in Banff?", a: "Dress in layers (\"onion style\") with thermal clothes, a cozy jacket, insulated boots, gloves, and a hat. Even in summer, some stops can be chilly. Don't forget comfy walking shoes, sunscreen, a camera, and snacks." },
        { q: "Do you recommend travel insurance?", a: "Absolutely! We strongly recommend travel insurance to cover cancellations, delays, medical emergencies, and adventure activities." },
        { q: "Do you provide emergency support?", a: "Yes, all our guides are trained in first aid and emergency procedures." },
        { q: "Is there Wi-Fi on board?", a: "No, tours travel through areas without reliable internet." },
        { q: "Are tours suitable for children?", a: "Yes! Private tours can be adjusted for children of all ages. Car seats or boosters can be provided. Children 5 and under travel free with an adult." },
        { q: "Are your tours wheelchair accessible?", a: "Unfortunately, our tours are not wheelchair accessible at this time." }
      ]
    },
    {
      id: 'transport',
      title: 'Transportation',
      tagline: 'Details about pickups and our vehicle fleet.',
      icon: <MapIcon className="w-5 h-5" />,
      questions: [
        { q: "What is included in the tour price?", a: "Private SUV or van transportation, professional guide, hotel pickup/drop-off, bottled water, and park passes where applicable." },
        { q: "Do your tours include transportation from Calgary to Banff?", a: "Yes, transportation can be included for convenience." },
        { q: "Are your tours suitable for seniors or those with mobility issues?", a: "Yes, we offer tours at different activity levels. Contact us to choose the most suitable option." },
        { q: "Is hotel pickup available?", a: "Yes, from select locations in Banff, Canmore, Lake Louise, and Calgary. Shared tours have fixed pickup points." },
        { q: "Will my phone work during the tour?", a: "Cell service can be spotty, but you can still use your phone for photos." },
        { q: "Can I join a tour if I don't have a car?", a: "Absolutely! Shared tours include transportation from designated pick-up points." },
        { q: "How long are the tours?", a: "Full-day tours typically last 10–11 hours, though private tours can be customized." }
      ]
    },
    {
      id: 'safety',
      title: 'Safety Policies',
      tagline: 'Your safety is our priority in the wild.',
      icon: <Shield className="w-5 h-5" />,
      questions: [
        { q: "How do you ensure wildlife safety?", a: "Guides follow strict protocols to maintain safe distances and comply with regulations." },
        { q: "What happens in bad weather?", a: "Tours run in most weather conditions. If unsafe, we'll reschedule or offer a full refund. Some attractions may be closed seasonally." },
        { q: "How should I behave in the parks?", a: "Stay on trails, follow your guide, keep noise low, and respect the environment." },
        { q: "Can I hike or explore on my own?", a: "No, guests must stay with their guide for safety." },
        { q: "Can I consume alcohol or cannabis?", a: "No. We maintain a strict zero-tolerance policy. Intoxicated guests may be removed without refund." }
      ]
    },
    {
      id: 'environment',
      title: 'Eco & Ethics',
      tagline: 'Sustainable tourism and park preservation.',
      icon: <Leaf className="w-5 h-5" />,
      questions: [
        { q: "How do you protect the environment?", a: "We follow Leave No Trace principles, reduce waste, and educate guests on park preservation." },
        { q: "Can guests help protect the environment?", a: "Yes, follow park rules, minimize waste, and stay on designated trails." },
        { q: "Can I feed wildlife?", a: "No, feeding wildlife is strictly prohibited." },
        { q: "Do you support local communities?", a: "Yes, we use local hotels, eateries, and attractions to benefit the communities we visit." },
        { q: "Are tours designed to protect wildlife habitats?", a: "Yes, we carefully plan routes to avoid disturbing sensitive areas." }
      ]
    },
    {
      id: 'banff',
      title: 'Popular Banff Tours',
      tagline: 'Discover the must-see attractions and guided experiences.',
      icon: <ImageIcon className="w-5 h-5" />,
      questions: [
        { q: "What are must-see attractions in Banff?", a: "Lake Louise, Moraine Lake, Johnston Canyon, Banff Gondola, and the Icefields Parkway." },
        { q: "Can I book guided tours to Lake Louise and Moraine Lake?", a: "Yes, we provide guided tours to both locations." },
        { q: "What wildlife might I see?", a: "Grizzly bears, black bears, elk, moose, deer, and bighorn sheep—sightings aren't guaranteed." },
        { q: "Can I book a private tour in Banff?", a: "Yes, tours can be customized to your preferences." },
        { q: "Can I visit multiple parks in one day?", a: "Yes, 1–3 parks per day depending on your schedule. Many guests prefer 1–2 for a relaxed experience." }
      ]
    },
    {
      id: 'moraine',
      title: 'Moraine Lake Specific',
      tagline: 'Everything about the stunning Valley of the Ten Peaks.',
      icon: <MapIcon className="w-5 h-5" />,
      questions: [
        { q: "Can I drive to Moraine Lake?", a: "Parking is limited; guided tours are recommended." },
        { q: "When is the best time to visit?", a: "Summer (late June–early September) for clear water and hiking access." },
        { q: "Where is Moraine Lake?", a: "In Banff National Park near Lake Louise, in the Valley of the Ten Peaks. Personal vehicles are restricted." },
        { q: "Why is the lake so blue?", a: "Glacier rock flour reflects sunlight, creating its vibrant turquoise color." },
        { q: "Can I rent a canoe?", a: "Yes, mid-June to mid-September, 9 a.m.–5:30 p.m., first-come, first-served." },
        { q: "Is swimming allowed?", a: "Technically yes, but the water is very cold (~5°C/41°F). Canoeing or shoreline enjoyment is safer." },
        { q: "Are dogs allowed?", a: "Leashed dogs are welcome, but shuttles generally do not allow pets unless they are service animals." },
        { q: "Is Moraine Lake open year-round?", a: "The lake is accessible year-round, but roads close mid-October to early June due to avalanche risk." }
      ]
    },
    {
      id: 'media',
      title: 'Media & Marketing Consent',
      tagline: 'Your privacy and photo rights during tours.',
      icon: <ImageIcon className="w-5 h-5" />,
      questions: [
        { q: "Will I be photographed during the tour?", a: "Guides may take photos for marketing. You can opt out by notifying us." },
        { q: "Can you use my review or feedback?", a: "Yes, unless you request otherwise." },
        { q: "Do I retain rights to my photos?", a: "Yes, but we have a non-exclusive license to use them for marketing." }
      ]
    },
    {
      id: 'third-party',
      title: 'Third-Party Experiences',
      tagline: 'Information about partner-operated activities.',
      icon: <MousePointerClick className="w-5 h-5" />,
      questions: [
        { q: "Do you operate all activities?", a: "Some activities are provided by trusted partners; we act as a booking facilitator." },
        { q: "Who is responsible for safety on third-party tours?", a: "Third-party operators enforce their own safety policies." },
        { q: "Can I get a refund for partner activity cancellations?", a: "Refunds follow the partner's policy, not ours." }
      ]
    },
    {
      id: 'cancellation',
      title: 'Cancellations & Refunds',
      tagline: 'Understanding our cancellation and refund policies.',
      icon: <MessageCircle className="w-5 h-5" />,
      questions: [
        { q: "What is the cancellation policy for shared tours?", a: "Cancellations 72+ hours before departure receive a full refund. Late cancellations or no-shows are non-refundable." },
        { q: "What is the cancellation policy for private tours?", a: "Cancellations 7+ days in advance receive a full refund. Less than 7 days are non-refundable." },
        { q: "What if Wild Northern Journey cancels a tour?", a: "Guests can reschedule or receive a full refund." },
        { q: "Can I reschedule my tour?", a: "Shared tours – up to 72 hours before departure; private tours – at least 7 days in advance. Refunds are processed to the original payment method within 5–7 business days." }
      ]
    }
  ];

  const toggleQuestion = (categoryId, questionIndex) => {
    const key = `${categoryId}-${questionIndex}`;
    setActiveQuestion(activeQuestion === key ? null : key);
  };

  const currentCategoryData = categories.find(cat => cat.id === activeCategory);

  const filteredQuestions = categories.flatMap(cat =>
    cat.questions.map(q => ({ ...q, categoryId: cat.id, categoryTitle: cat.title }))
  ).filter(
    item => item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white selection:bg-[var(--color-primary)]/10 selection:text-[var(--color-primary)]">
      <PageHero
        tag="Knowledge Hub"
        heading={
          <>
            Clarity on <br />
            <span className="text-amber-500 italic font-medium lowercase">The Journey</span>
          </>
        }
        subheading="Every question answered for your perfect mountain adventure."
        image="https://res.cloudinary.com/df6zfllcw/image/upload/v1770459347/about3image_ohsq95.avif"
        Icon={HelpCircle}
      />

      {/* Search & Atmosphere Area */}
      <div className="relative py-10 -mt-10 z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/50 to-white pointer-events-none" />

        <div className="max-w-full mx-auto px-6 relative">


          {!searchQuery && (
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {categories.map((button) => (
                <button
                  key={button.id}
                  onClick={() => setActiveCategory(button.id)}
                  className={`px-5 py-2.5 rounded-full text-[15px] font-black uppercase tracking-widest transition-all duration-300 border ${activeCategory === button.id
                    ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-lg scale-105'
                    : 'bg-white text-gray-500 border-gray-100 hover:border-gray-200 hover:shadow-sm'
                    }`}
                >
                  {button.title}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <section className="bg-white pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {searchQuery ? (
            <div className="space-y-10">
              <div className="flex items-center justify-between border-b-2 border-gray-50 pb-8">
                <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] uppercase tracking-tighter">
                  Results for <span className="text-amber-500">"{searchQuery}"</span>
                </h2>
                <span className="bg-amber-100 text-amber-700 font-black text-[10px] px-4 py-1.5 rounded-full uppercase tracking-widest">
                  {filteredQuestions.length} Matches Found
                </span>
              </div>

              {filteredQuestions.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredQuestions.map((item, index) => (
                    <EnhancedFAQItem
                      key={`search-${index}`}
                      item={item}
                      isOpen={activeQuestion === `search-${index}`}
                      toggle={() => setActiveQuestion(activeQuestion === `search-${index}` ? null : `search-${index}`)}
                      categoryTitle={item.categoryTitle}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-32 bg-gray-50/50 rounded-[4rem] border-2 border-dashed border-gray-100">
                  <Sparkles className="mx-auto w-16 h-16 text-gray-200 mb-6" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 uppercase tracking-tight">No Discoveries Found</h3>
                  <p className="text-gray-400 text-sm max-w-xs mx-auto font-medium">Try refining your search terms or selecting a category above.</p>
                </div>
              )}
            </div>
          ) : (
           <div className="space-y-16">
        <div className="text-center mb-12 relative">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-100 -z-10" />
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block bg-white px-12"
          >
            <SectionHeading
              title={<><span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">{currentCategoryData.title}</span></>}
              subtitle={currentCategoryData.tagline}
              align="center"
            />
          </motion.div>
        </div>

        {/* Updated Grid Structure: Split into two independent columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 items-start">
          
          {/* Left Column */}
          <div className="flex flex-col gap-4 lg:gap-6">
            {currentCategoryData.questions
              .filter((_, idx) => idx % 2 === 0) // Takes 1st, 3rd, 5th...
              .map((q, idx) => (
                <EnhancedFAQItem
                  key={`${activeCategory}-left-${idx}`}
                  item={q}
                  isOpen={activeQuestion === `${activeCategory}-left-${idx}`}
                  toggle={() => setActiveQuestion(activeQuestion === `${activeCategory}-left-${idx}` ? null : `${activeCategory}-left-${idx}`)}
                />
              ))}
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4 lg:gap-6">
            {currentCategoryData.questions
              .filter((_, idx) => idx % 2 !== 0) // Takes 2nd, 4th, 6th...
              .map((q, idx) => (
                <EnhancedFAQItem
                  key={`${activeCategory}-right-${idx}`}
                  item={q}
                  isOpen={activeQuestion === `${activeCategory}-right-${idx}`}
                  toggle={() => setActiveQuestion(activeQuestion === `${activeCategory}-right-${idx}` ? null : `${activeCategory}-right-${idx}`)}
                />
              ))}
          </div>

        </div>
      </div>
          )}
        </div>
      </section>

    </div>
  );
};

// Enhanced FAQ Item with Premium Styling
const EnhancedFAQItem = ({ item, isOpen, toggle, categoryTitle }) => {
  return (
    <motion.div
      initial={false}
      className={`group transition-all duration-500 rounded-3xl border ${isOpen
        ? 'bg-white border-[var(--color-primary)]/20 shadow-xl scale-[1.02] z-10 relative'
        : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-md'
        }`}
    >
      <button
        onClick={toggle}
        className="w-full text-left p-5 md:p-6 flex justify-between items-center gap-4"
      >
        <div className="flex-1">
          {categoryTitle && (
            <span className="text-[10px] text-amber-600 font-black uppercase tracking-[0.3em] mb-3 block opacity-80 decoration-amber-200 underline underline-offset-4">
              {categoryTitle}
            </span>
          )}
          <h4 className={`text-base md:text-lg font-bold leading-tight transition-all duration-300 ${isOpen ? 'text-[var(--color-primary)]' : 'text-gray-900 group-hover:text-[var(--color-primary-light)]'
            }`}>
            {item.q}
          </h4>
        </div>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-[var(--color-primary)] text-white rotate-180 shadow-lg' : 'bg-gray-50 text-gray-400 group-hover:bg-gray-100 group-hover:text-gray-600'
          }`}>
          <ChevronDown size={20} className="transition-transform duration-500" />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-0">
              <div className="text-sm md:text-base text-gray-500 leading-relaxed font-medium border-t border-gray-50 pt-4">
                {item.a}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FAQPage;