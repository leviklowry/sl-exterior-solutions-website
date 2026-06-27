/**
 * SL Exterior Solutions — FAQ Data
 * Comprehensive FAQ array for DFW exterior cleaning company
 * Phone: 682-377-3610
 *
 * Usage:
 *   import { faqData, getFAQsByCategory, schemaFAQs } from './faqs.js';
 *
 * Or in a <script type="module">:
 *   import { faqData } from '../data/faqs.js';
 *   window.renderFAQs(faqData, 'faq-list');
 */

export const faqData = [

  // ============================================================
  // PRICING
  // ============================================================
  {
    id: 1,
    category: 'pricing',
    question: 'How much does pressure washing cost?',
    answer: 'Our pricing depends on the type of service, the size of the area, and the condition of the surface. As a general starting point, residential driveway cleaning typically ranges from $150 to $250, house washing starts around $250 to $450 depending on square footage, and concrete cleaning runs $0.10 to $0.20 per square foot. Commercial jobs are quoted individually based on scope and frequency. We never charge hidden fees — you receive a transparent, itemized quote before any work begins. Call or text us at 682-377-3610 for a free, no-obligation estimate tailored to your property.',
    schema: true
  },
  {
    id: 2,
    category: 'pricing',
    question: 'Do you give free quotes?',
    answer: 'Yes, absolutely! Every estimate from SL Exterior Solutions is completely free with no obligation. You can request a quote by calling or texting us at 682-377-3610, filling out our online quote form, or booking a walkthrough on our scheduling calendar. For most standard residential services, we can provide an accurate quote over the phone or after reviewing a few photos you send us. For larger commercial projects, we\'ll schedule an on-site walkthrough at no cost to you.',
    schema: true
  },
  {
    id: 3,
    category: 'pricing',
    question: 'How do I pay?',
    answer: 'We accept a variety of payment methods for your convenience: cash, personal or business checks, Zelle, Venmo, PayPal, and all major credit and debit cards including Visa, Mastercard, American Express, and Discover. Payment is due upon satisfactory completion of the service. For recurring commercial contracts, we offer monthly invoicing options. We do not require payment upfront for standard residential jobs — we earn your trust by delivering results first.',
    schema: true
  },

  // ============================================================
  // GENERAL
  // ============================================================
  {
    id: 4,
    category: 'general',
    question: 'How long does a typical job take?',
    answer: 'Job duration varies depending on the service type and size of the area. A standard driveway cleaning typically takes 45 minutes to 1.5 hours. A full house wash (including siding, gutters, and walkways) generally takes 2 to 4 hours. Commercial parking lots and larger commercial properties may require 4 to 8 hours or more, sometimes scheduled in stages. We always give you a realistic time estimate before we begin so you can plan accordingly.',
    schema: true
  },
  {
    id: 5,
    category: 'general',
    question: 'Do I need to be home during the service?',
    answer: 'In most cases, no — you do not need to be home. As long as we have access to the exterior areas being cleaned (gate codes, access to a hose bib for water, etc.) and your vehicle has been moved from the driveway if needed, our team can complete most jobs without you present. We\'ll send you a text or email when we arrive and again when the job is complete, along with before-and-after photos. However, if you\'d like to be present, you\'re always welcome!',
    schema: true
  },
  {
    id: 6,
    category: 'general',
    question: 'Are you insured?',
    answer: 'Yes, SL Exterior Solutions is fully insured. We carry general liability insurance to protect your property in the unlikely event of accidental damage. Our team is also trained to follow safe operating procedures with all equipment. We are happy to provide proof of insurance upon request before any work begins. Your peace of mind is important to us, and we stand behind every job we do.',
    schema: true
  },
  {
    id: 7,
    category: 'general',
    question: 'Do you offer any guarantees?',
    answer: 'Yes! We stand behind our work with a 100% satisfaction guarantee. If you are not completely happy with the results, contact us within 48 hours and we will return to re-clean the affected area at no additional cost. We take pride in doing the job right the first time, but if something doesn\'t meet your expectations, we want to make it right. Our reputation in the DFW community is built on delivering results our customers are proud of.',
    schema: true
  },
  {
    id: 8,
    category: 'general',
    question: 'What areas do you serve?',
    answer: 'We proudly serve the entire DFW Metroplex with a focus on the mid-cities and surrounding suburbs. Our primary service areas include Southlake, Colleyville, Grapevine, Keller, Westlake, North Richland Hills, Trophy Club, Roanoke, Euless, Hurst, Bedford, and Fort Worth. We also service surrounding communities — if you\'re unsure whether we serve your area, just give us a call or text at 682-377-3610 and we\'ll let you know right away.',
    schema: true
  },
  {
    id: 9,
    category: 'general',
    question: 'What if it rains on the day of my appointment?',
    answer: 'Light to moderate rain rarely affects the outcome of pressure washing, since we\'re using water anyway! However, if severe thunderstorms or lightning are in the forecast, we will proactively contact you to reschedule your appointment at no charge. Safety is our top priority for both our team and your property. We monitor weather forecasts closely and will reach out as soon as possible if a rescheduling is necessary. We work hard to minimize any inconvenience.',
    schema: true
  },

  // ============================================================
  // SERVICES
  // ============================================================
  {
    id: 10,
    category: 'services',
    question: 'What is the difference between soft washing and pressure washing?',
    answer: 'Pressure washing uses high-pressure water (typically 1,500–4,000 PSI) to blast away dirt, grime, and debris from hard surfaces like concrete, brick, and stone. It\'s highly effective on driveways, sidewalks, parking lots, and patios. Soft washing, on the other hand, uses low-pressure water (under 500 PSI) combined with professional-grade biodegradable cleaning solutions. Soft washing is the preferred method for roofs, painted siding, stucco, wood, and other delicate surfaces where high pressure could cause damage. We assess every surface before choosing the right method to protect your property while delivering the best results.',
    schema: true
  },
  {
    id: 11,
    category: 'services',
    question: 'Can you remove oil and grease stains from concrete?',
    answer: 'Yes! Oil and grease stains are one of our specialties. We use commercial-grade degreasers and hot water pressure washing to break down and extract petroleum-based stains from concrete, asphalt, and pavers. While very old or deeply set stains may not come out 100%, our process significantly reduces or eliminates them in most cases. We\'ll give you an honest assessment before we start so you know what to expect. Dumpster pads, parking lots, restaurant back-of-house areas, and residential garages all benefit greatly from our degreasing service.',
    schema: true
  },
  {
    id: 12,
    category: 'services',
    question: 'Do you clean roofs?',
    answer: 'Yes, we offer roof soft washing as a safe and effective alternative to pressure washing roofs. Algae, moss, lichen, and black streaks (caused by Gloeocapsa magma bacteria) are common in the DFW area and can shorten the life of your shingles significantly. Our low-pressure soft wash system applies a professional algaecide and cleaning solution that kills and removes these organisms without damaging your shingles, tiles, or flashing. Roof cleaning also helps maintain your home\'s curb appeal and can extend the life of your roof by years.',
    schema: true
  },
  {
    id: 13,
    category: 'services',
    question: 'Can you clean brick and stone surfaces?',
    answer: 'Absolutely. Brick, natural stone, and pavers respond beautifully to professional cleaning. We use appropriate pressure levels and cleaning solutions specific to the material to remove dirt, mildew, efflorescence (white mineral deposits), and biological growth without damaging the surface or mortar joints. Whether it\'s a brick exterior, limestone retaining wall, flagstone patio, or paver driveway, we have the experience and equipment to restore it safely.',
    schema: true
  },
  {
    id: 14,
    category: 'services',
    question: 'Do you clean windows?',
    answer: 'We offer exterior window cleaning as an add-on service to many of our packages. Our window cleaning removes water spots, mineral deposits, and grime from exterior glass using professional squeegees and window-safe cleaning solutions. This is especially popular when combined with a full house wash. For interior window cleaning, please ask about availability when you contact us. Sparkling clean windows make a dramatic difference in your home\'s overall appearance.',
    schema: true
  },
  {
    id: 15,
    category: 'services',
    question: 'Do you offer irrigation services?',
    answer: 'Yes, we offer basic irrigation inspection and maintenance services in addition to our exterior cleaning. This includes checking sprinkler heads, adjusting coverage zones, and identifying leaks or broken heads. For full irrigation system installation or major repairs, we can refer you to a trusted partner in our network. Ask about bundling irrigation maintenance with your regular exterior cleaning for added convenience and value.',
    schema: true
  },
  {
    id: 16,
    category: 'services',
    question: 'Can you remove rust stains from concrete or stone?',
    answer: 'Yes! Rust stains from metal furniture, pipes, irrigation water, or fertilizer are a common challenge in Texas. We use specialized rust-removing treatments that are applied directly to the stain and allowed to dwell before rinsing. These treatments dissolve the iron oxide that causes the staining. Results depend on how long the stain has been there and how deep it has penetrated, but in most cases we achieve significant improvement or full removal. We\'ll let you know what to expect before we begin.',
    schema: true
  },
  {
    id: 17,
    category: 'services',
    question: 'Can you clean fences?',
    answer: 'Yes, we clean all types of fences including wood, vinyl, aluminum, and chain link. Wood fences benefit greatly from pressure washing to remove mildew, dirt, and weathering — and a clean fence is an ideal canvas for staining or sealing (which we also offer). Vinyl fences are cleaned with soft washing to remove green algae and oxidation without cracking or yellowing the material. Regular fence cleaning adds years to the life of your fence and significantly improves curb appeal.',
    schema: true
  },
  {
    id: 18,
    category: 'services',
    question: 'Do you clean pool decks?',
    answer: 'Absolutely! Pool decks are one of our most popular residential services. We remove algae, mold, mildew, calcium deposits, and general grime from concrete, travertine, pavers, and other pool deck materials. We use appropriate cleaning solutions and pressure levels for each surface type to prevent etching or damage. A clean pool deck is not only more attractive but also safer — it reduces slippery algae growth that can cause falls. We recommend annual or semi-annual cleaning for most pool decks in the DFW area.',
    schema: true
  },
  {
    id: 19,
    category: 'services',
    question: 'What chemicals do you use, and are they safe?',
    answer: 'We use professional-grade, EPA-compliant cleaning solutions that are biodegradable and environmentally responsible. Our primary cleaning agents include sodium hypochlorite (diluted bleach) for killing algae, mold, and bacteria, as well as commercial surfactants and degreasers for heavy soiling. All solutions are properly diluted and applied at safe concentrations. We take precautions to protect surrounding plants, grass, and landscaping by pre-wetting, using plant-safe neutralizers, and rinsing thoroughly. We\'re happy to discuss the specific products used for your job if you have concerns about sensitive areas.',
    schema: true
  },
  {
    id: 20,
    category: 'services',
    question: 'Are your chemicals safe for pets and plants?',
    answer: 'Yes, when used and rinsed correctly. We pre-wet surrounding vegetation and landscaping before applying any chemical solutions, and we rinse thoroughly after the job to dilute and neutralize any residual product. We recommend keeping pets indoors during the cleaning process and for 30 to 60 minutes afterward while surfaces dry. If you have particularly sensitive plants, koi ponds, or specific concerns, let us know in advance and we\'ll take extra precautions. Your family\'s safety — including your four-legged members — matters to us.',
    schema: true
  },

  // ============================================================
  // RESIDENTIAL
  // ============================================================
  {
    id: 21,
    category: 'residential',
    question: 'How often should I pressure wash my driveway?',
    answer: 'For most DFW homeowners, we recommend pressure washing your driveway once a year. However, if you have heavy tree coverage causing leaf stains, significant vehicle traffic leaving oil drips, or you notice discoloration or biological growth (mold, algae, moss), cleaning every 6 months may be more appropriate. Regular cleaning not only keeps your home looking great but also prevents dirt and organic matter from breaking down your concrete over time. Many of our customers sign up for annual or biannual maintenance packages for added convenience and savings.',
    schema: true
  },
  {
    id: 22,
    category: 'residential',
    question: 'Will pressure washing damage my home or surfaces?',
    answer: 'When performed by trained professionals using the correct equipment and techniques, pressure washing is completely safe for your home. We assess every surface before we begin and adjust our pressure, nozzle type, and cleaning solution accordingly. We never use high pressure on painted wood siding, stucco, window screens, or other delicate surfaces — instead, we use soft washing techniques for those areas. Our team is experienced in protecting plants, windows, outdoor fixtures, and electrical components during the cleaning process. Inexperienced DIY pressure washing is where damage typically occurs; professional service protects your investment.',
    schema: true
  },
  {
    id: 23,
    category: 'residential',
    question: 'How do I prepare for a pressure washing appointment?',
    answer: 'Preparing for your appointment is easy and only takes a few minutes. Before we arrive, please: remove any outdoor furniture, potted plants, or decorations from the area to be cleaned; close all windows and doors; move vehicles from the driveway; ensure we have access to an outdoor water spigot (we supply the hose); let us know if there are any areas to avoid (such as newly seeded grass or a fresh paint job); and if you have a gate code or need to unlock a side gate, please let us know ahead of time. That\'s it — we handle everything else!',
    schema: true
  },

  // ============================================================
  // COMMERCIAL
  // ============================================================
  {
    id: 24,
    category: 'commercial',
    question: 'Do you service commercial properties?',
    answer: 'Yes, commercial pressure washing is a major part of our business. We work with restaurants, retail centers, office buildings, apartment complexes, HOAs, auto dealers, medical facilities, and industrial properties throughout DFW. Commercial properties face unique cleaning challenges including heavy foot traffic, grease accumulation, gum removal, and compliance with health department standards. We have the industrial-grade equipment and experience to handle properties of any size, and we can schedule work during off-hours or overnight to avoid disrupting your business operations.',
    schema: true
  },
  {
    id: 25,
    category: 'commercial',
    question: 'What commercial services do you offer?',
    answer: 'Our commercial service menu includes: building exterior washing (storefronts, facades, awnings), parking lot and parking garage cleaning, dumpster pad cleaning and degreasing, sidewalk and entryway cleaning, drive-through lane cleaning, graffiti removal, fleet vehicle washing, restaurant grease trap area cleaning, loading dock cleaning, and commercial window cleaning. We also offer monthly and quarterly maintenance programs so your property stays clean year-round without you having to think about it. Contact us for a commercial walkthrough and customized service plan.',
    schema: true
  },
  {
    id: 26,
    category: 'commercial',
    question: 'Do you clean dumpster pads?',
    answer: 'Yes, dumpster pad cleaning is one of our most in-demand commercial services. Dumpster areas accumulate grease, food waste, bacteria, and foul odors that can create health code violations and drive customers away. We use hot water pressure washing combined with heavy-duty degreasers and disinfectants to clean and sanitize dumpster pads thoroughly. We recommend monthly cleaning for restaurant and food service clients, and quarterly cleaning for retail and office clients. Regular dumpster pad maintenance keeps you in compliance with local health codes and eliminates pest attraction.',
    schema: true
  },
  {
    id: 27,
    category: 'commercial',
    question: 'Do you offer monthly maintenance contracts?',
    answer: 'Absolutely — recurring maintenance contracts are a cornerstone of our commercial business. We offer weekly, biweekly, and monthly service programs tailored to your property\'s needs and budget. Maintenance contracts include priority scheduling, locked-in rates, consolidated monthly billing, and a dedicated account contact. Our commercial clients include restaurants, shopping centers, apartment communities, and office parks that depend on us to keep their properties consistently clean and presentable. Contact us to schedule a free commercial walkthrough and we\'ll build a custom maintenance plan for you.',
    schema: true
  },
  {
    id: 28,
    category: 'commercial',
    question: 'How do you clean parking lots?',
    answer: 'Parking lot cleaning involves a combination of pressure washing, sweeping, and degreasing depending on the level of soiling. We remove oil and fluid stains, rubber tire marks, gum, litter residue, biological growth, and general grime from asphalt and concrete lots. For large lots, we use surface cleaner attachments that cover wide areas efficiently and deliver consistent results. We can also treat parking bumpers, curbs, and median islands. Parking lot cleaning is typically scheduled after business hours or early morning to avoid disrupting customers. A clean, well-maintained lot makes a strong first impression and demonstrates professional pride.',
    schema: true
  },
  {
    id: 29,
    category: 'commercial',
    question: 'What is a commercial walkthrough?',
    answer: 'A commercial walkthrough is a free, no-obligation site visit where one of our team members comes to your property to assess your cleaning needs and develop a customized service proposal. During the walkthrough, we evaluate the size and condition of all areas to be cleaned, identify any challenging spots such as heavy grease accumulation or delicate materials, discuss your scheduling preferences and access requirements, and answer any questions you have. The walkthrough typically takes 20 to 45 minutes and results in a detailed written proposal. Call or text us at 682-377-3610 to schedule yours.',
    schema: true
  },

  // ============================================================
  // SCHEDULING
  // ============================================================
  {
    id: 30,
    category: 'scheduling',
    question: 'How quickly can you schedule an appointment?',
    answer: 'We work hard to accommodate your schedule as quickly as possible. For most residential services, we can typically schedule within 2 to 5 business days. For commercial clients with urgent needs, we often have same-week availability. Emergency commercial cleaning (such as spill cleanup or pre-inspection cleanup) can sometimes be arranged on a same-day or next-day basis. Call or text us at 682-377-3610 to check current availability, or fill out our online booking form and we\'ll get back to you within a few hours during business hours.',
    schema: true
  }

];

// ============================================================
// HELPER: Get FAQs by category
// ============================================================
export function getFAQsByCategory(category) {
  if (!category || category === 'all') return faqData;
  return faqData.filter(function (faq) { return faq.category === category; });
}

// ============================================================
// HELPER: Get FAQs marked for schema (SEO structured data)
// ============================================================
export const schemaFAQs = faqData.filter(function (faq) { return faq.schema === true; });

// ============================================================
// HELPER: Generate JSON-LD FAQ Schema markup
// Paste the output into a <script type="application/ld+json"> tag
// ============================================================
export function generateFAQSchema(items) {
  const faqs = items || schemaFAQs;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(function (faq) {
      return {
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': faq.answer
        }
      };
    })
  };
}

// ============================================================
// CATEGORIES reference
// ============================================================
export const faqCategories = [
  { id: 'all',         label: 'All Questions' },
  { id: 'pricing',     label: 'Pricing' },
  { id: 'general',     label: 'General' },
  { id: 'services',    label: 'Services' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial',  label: 'Commercial' },
  { id: 'scheduling',  label: 'Scheduling' }
];

export default faqData;
