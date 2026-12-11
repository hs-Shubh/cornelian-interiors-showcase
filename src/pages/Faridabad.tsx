import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Home, Ruler, Wrench } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { LeadInquiryForm } from "@/components/LeadInquiryForm";
import { motionSection, motionStagger } from "@/components/PageTransition";

/**
 * The Faridabad page.
 *
 * The studio is in Faridabad and search already puts it near the top for corporate interiors there,
 * but every page spoke about Noida, so anyone arriving on a Faridabad search found a site that
 * seemed to be about somewhere else and left. This page answers those searches directly, in the
 * studio's own words, and links on to the work that proves it.
 */

const work = [
  {
    icon: Building2,
    title: "Corporate and office interiors",
    text: "Workplaces fitted out end to end: layout, partitions, services and furniture, handed over working.",
  },
  {
    icon: Home,
    title: "Turnkey home interiors",
    text: "One team from drawings to handover, so there is one person answerable for the whole job.",
  },
  {
    icon: Ruler,
    title: "Bespoke furniture",
    text: "Made to your dimensions in our own workshop rather than bought in and adjusted.",
  },
  {
    icon: Wrench,
    title: "Renovation and services",
    text: "Electrical, plumbing, HVAC and firefighting coordinated as one scope, not separate trades.",
  },
];

const Faridabad = () => (
  <>
    <SeoHead
      title="Interior Designers in Faridabad | Cornelian Executive Interiors"
      description="Interior designers based in Faridabad, Haryana. Corporate fit outs, turnkey homes and bespoke furniture across Faridabad, Ballabgarh and Greater Faridabad. Call +91 97201 30734."
      canonical="https://www.cornelianinteriors.com/faridabad"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Cornelian Executive Interiors",
        url: "https://www.cornelianinteriors.com/faridabad",
        telephone: "+91 97201 30734",
        email: "cornelianexecutiveinteriors@gmail.com",
        foundingDate: "2020",
        founder: { "@type": "Person", name: "Vikas Pundir" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Faridabad",
          addressRegion: "Haryana",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Faridabad" },
          { "@type": "City", name: "Ballabgarh" },
          { "@type": "City", name: "Noida" },
          { "@type": "City", name: "Greater Noida" },
        ],
      }}
    />

    <section className="relative pt-32 pb-20 bg-charcoal">
      <div className="container mx-auto px-6">
        <motion.div {...motionSection} className="max-w-3xl">
          <p className="text-sm tracking-[0.2em] text-light-grey uppercase mb-4">Faridabad, Haryana</p>
          <h1 className="font-heading text-4xl md:text-6xl text-cream mb-6">
            Interior designers in Faridabad
          </h1>
          <p className="text-lg text-light-grey mb-8">
            Cornelian Executive Interiors is based in Faridabad. We design and build corporate
            interiors, turnkey homes and bespoke furniture here and across the wider NCR, with one
            team answerable from the first drawing to handover.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-cream text-charcoal px-6 py-3 text-sm tracking-wide"
            >
              Talk to us <ArrowRight size={16} />
            </Link>
            <a
              href="tel:+919720130734"
              className="inline-flex items-center gap-2 border border-light-grey/40 text-cream px-6 py-3 text-sm tracking-wide"
            >
              +91 97201 30734
            </a>
          </div>
        </motion.div>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div {...motionStagger} className="grid md:grid-cols-2 gap-10 max-w-5xl">
          {work.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <Icon size={24} className="flex-shrink-0 mt-1" />
              <div>
                <h2 className="font-heading text-xl mb-2">{title}</h2>
                <p className="text-sm leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>

    <section className="py-16 border-t border-light-grey/20">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="font-heading text-2xl mb-6">Where we work</h2>
        <p className="text-sm leading-relaxed mb-4">
          Our studio is in Faridabad, Haryana, so Faridabad, Ballabgarh and the sectors around them
          are the sites we reach quickest. We also work across Noida, Greater Noida and Delhi NCR.
        </p>
        <p className="text-sm leading-relaxed">
          Founded in 2020 by Vikas Pundir, Founder and Principal Designer. See the{" "}
          <Link to="/projects" className="underline">
            projects we have completed
          </Link>
          , the{" "}
          <Link to="/services" className="underline">
            services we offer
          </Link>
          , or read{" "}
          <Link to="/blog/corporate-interior-design-faridabad" className="underline">
            what a corporate fit out in Faridabad involves
          </Link>
          .
        </p>
      </div>
    </section>

    <section className="py-20 bg-charcoal/5">
      <div className="container mx-auto px-6 max-w-2xl">
        <h2 className="font-heading text-2xl mb-6">Start a project in Faridabad</h2>
        <LeadInquiryForm variant="general" source="faridabad" pagePath="/faridabad" />
      </div>
    </section>
  </>
);

export default Faridabad;
