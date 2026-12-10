import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, MapPin, Phone, Plane, Train, Bus, Home as HomeIcon, UtensilsCrossed, Store, ChefHat, PartyPopper, Check } from "lucide-react";
import { BrochureDownload } from "@/components/brochure-download";
import { CourseApplication } from "@/components/course-application";
import { ContactForm } from "@/components/contact-form";
import { InnerPage } from "@/components/inner-page";
import { JsonLd } from "@/components/json-ld";
import { callLink, phoneDisplay, siteUrl, whatsappNumber } from "@/lib/site";
import { breadcrumbSchema, organizationId, postalAddress } from "@/lib/schema";

const path = "/courses/shawarma-shawai";
const title = "Shawarma & Shawai Making Course in Kerala | Entrain Academy";
const description = "5-day hands-on shawarma, shawai & Al Faham course in Malappuram, Kerala, open to students from across India. Learn 11 recipes with fully hands-on training. Enroll today.";

export const metadata = {
  title: { absolute: title },
  description,
  keywords: ["shawarma making course Kerala", "shawai course Malappuram", "Al Faham training India", "Arabic grill course Kerala"],
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: `${siteUrl}${path}`,
    images: [{ url: "/images/shawarmastand.jpg", alt: "Fresh shawarma, shawai and Al Faham spread" }],
  },
};

const enquiryLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to know more about the Shawarma & Shawai Making Course.")}`;
const enrollLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to enroll in the Shawarma & Shawai Making Course.")}`;

const curriculum = [
  ["Shawarma Making — 4 Varieties", "Marination, skewering, grilling and assembly for 4 signature shawarma recipes, plus the sauces and sides that make them sell."],
  ["Shawai Specialities — 3 Varieties", "Step-by-step technique for 3 shawai recipes — seasoning, cooking method and plating, built for restaurant and catering service."],
  ["Al Faham Grilling — 4 Varieties", "Charcoal-grilled Al Faham across 4 varieties — spice blends, grill timing and the finishing touches customers remember."],
];

const audience = [
  [ChefHat, "Aspiring Food Entrepreneurs", "Planning to start your own shawarma or Arabic grill outlet."],
  [Store, "Restaurant & Cloud Kitchen Owners", "Adding shawarma, shawai and Al Faham to an existing menu."],
  [UtensilsCrossed, "Home Chefs & Enthusiasts", "Serious about mastering restaurant-grade technique at home."],
  [PartyPopper, "Catering Business Owners", "Expanding event menus with grilled and rolled specialities."],
];

const whyUs = [
  ["Fully Hands-On, Not Just Demonstration", "You cook every recipe yourself, at your own station, under guidance."],
  ["Chef-Led Training", "Courses are structured and taught by experienced culinary chefs."],
  ["Business-Ready Skills", "Recipes and techniques built for commercial, sellable results — not just home cooking."],
  ["Easy to Reach From Anywhere in India", "Manjeri is well connected by air and rail, with students regularly travelling here from other states to attend."],
];

const steps = [
  ["Enquire on WhatsApp", "Share your name, phone and city."],
  ["Get the Brochure", "Receive full course details and batch dates."],
  ["Confirm Your Seat", "Seats are limited to keep classes hands-on."],
  ["Attend the 5-Day Class", "Cook every recipe yourself, start to finish."],
];

const outstation = [
  [Plane, "By Air", "Calicut International Airport (CCJ) is the nearest airport, around 25 km from Manjeri, with regular domestic flights connecting major Indian cities."],
  [Train, "By Rail", "Tirur Railway Station is the nearest major railhead, well connected to Kozhikode, Kochi, Thiruvananthapuram and other major cities across India."],
  [Bus, "By Bus", "Manjeri is well connected by KSRTC and private buses to Kozhikode, Kochi and other major towns across Kerala."],
  [HomeIcon, "Where to Stay", "We provide accommodation with all facilities near the academy, for ladies and gents separately. Message or call us before your batch starts and we'll help you with the arrangements."],
];

const faqs = [
  ["What will I learn in this shawarma making course?", "You'll learn 4 shawarma recipes, 3 shawai specialities and 4 Al Faham varieties, with hands-on practice at every step — marination, grilling, assembly and plating."],
  ["How many days is the course, and is it hands-on?", "It's a 5-day intensive class, and training is fully hands-on — every student cooks every recipe themselves rather than only watching a demonstration."],
  ["Do I need prior cooking experience to join?", "No. The course is built for both beginners and existing food-business owners who want to add shawarma, shawai and Al Faham to their menu."],
  ["What is Al Faham?", "Al Faham is a charcoal-grilled, spice-marinated chicken dish popular across Kerala's Gulf-style food stalls and restaurants — this course covers 4 varieties of it."],
  ["Where is the academy located?", "Entrain Culinary Academy is at Veemboor - Mariyad School Road, Manjeri, Malappuram, Kerala 676122."],
  ["Can students from outside Kerala join this course?", "Yes — students travel from across India to attend. Calicut International Airport, Tirur Railway Station and regular bus services are all well connected, and we can help you plan your visit."],
  ["Is accommodation available for outstation students?", "Yes. We provide accommodation with all facilities near the academy for both ladies and gents, separately. Message or call us before your batch starts and we'll help you with the arrangements."],
];

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "@id": `${siteUrl}${path}`,
  url: `${siteUrl}${path}`,
  name: "Professional Shawarma & Shawai Making Course",
  description,
  image: `${siteUrl}/images/shawarmastand.jpg`,
  provider: { "@id": organizationId },
  teaches: curriculum.map(([heading]) => heading),
  educationalCredentialAwarded: "Certificate",
  inLanguage: ["en", "ml"],
  timeRequired: "P5D",
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "Onsite",
    courseWorkload: "5 days",
    location: { "@type": "Place", name: "Entrain Culinary Academy", address: postalAddress },
  },
};

export default function ShawarmaShawaiCoursePage() {
  return (
    <InnerPage>
      <JsonLd data={courseSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Courses", path: "/courses" }, { name: "Shawarma & Shawai Making Course", path }])} />

      <section className="relative overflow-hidden bg-[#f2ece3] pt-28 text-primary md:pt-32">
        <div className="pointer-events-none absolute -left-24 bottom-0 size-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="container-shell relative grid min-h-[570px] items-center gap-10 py-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16 lg:py-20">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[clamp(2.65rem,5.5vw,5.15rem)] leading-[1.08] tracking-[-.045em]">Professional Shawarma &amp; Shawai Making <span className="text-accent">Course</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted md:text-lg">Learn to make 4 shawarma recipes, 3 shawai specialities and 4 Al Faham varieties through fully hands-on training — a 5-day intensive class in Kerala, open to students from anywhere in India who want to start or upgrade a shawarma business.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={enrollLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-3 rounded-full bg-accent px-6 text-sm font-bold text-dark-section transition hover:bg-[#c39653] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Enroll now on WhatsApp <ArrowRight className="size-4" /></a>
              <Link href="#enquire" className="inline-flex min-h-13 items-center rounded-full border border-primary/40 px-6 text-sm font-bold text-primary transition hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Enquire now</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-muted">
              <span>✓ 100% Hands-On Training</span>
              <span>✓ 11 Recipes Taught</span>
              <span>✓ Students Welcome From All Over India</span>
            </div>
          </div>
          <div className="relative min-h-[380px] overflow-hidden rounded-xl border border-border-subtle shadow-[0_25px_65px_rgba(27,58,92,.15)] sm:min-h-[500px] lg:h-full">
            <Image src="/images/shawarmastand.jpg" alt="Fresh shawarma, shawai and Al Faham spread" fill sizes="(max-width: 1024px) 100vw, 45vw" priority className="object-cover object-center" />
          </div>
        </div>
      </section>

      <section id="curriculum" className="py-20 md:py-28">
        <div className="container-shell">
          <div className="max-w-3xl">
            <h2 className="display-title text-3xl sm:text-4xl md:text-5xl">What You'll Master in the Shawarma &amp; Shawai Course</h2>
            <p className="mt-6 text-sm leading-7 text-muted md:text-base">A complete, practical curriculum covering shawarma, shawai and Al Faham — taught start to finish with your own hands on the station.</p>
          </div>
          <div className="mt-11 grid gap-8 lg:grid-cols-[.78fr_1.22fr] lg:gap-14">
            <div className="relative min-h-[360px] overflow-hidden rounded-xl lg:min-h-full">
              <Image src="/images/arabic_cusinie.jpg" alt="Arabic cuisine grill spread showing shawarma and Al Faham technique" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-center" />
            </div>
            <div className="border-t border-border-subtle">
              {curriculum.map(([heading, copy], index) => (
                <div key={heading} className="grid grid-cols-[3rem_1fr] gap-5 border-b border-border-subtle py-6 sm:grid-cols-[4rem_1fr] sm:gap-7 sm:py-7">
                  <span className="font-serif text-3xl leading-none text-accent sm:text-4xl">{String(index + 1).padStart(2, "0")}</span>
                  <div><h3 className="font-serif text-xl font-bold text-primary sm:text-2xl">{heading}</h3><p className="mt-2 text-sm leading-7 text-muted">{copy}</p></div>
                </div>
              ))}
              <p className="pt-6 text-sm italic leading-7 text-muted">11 recipes in total — taught over the full 5-day batch.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f2ece3] py-20 md:py-28">
        <div className="container-shell">
          <div className="max-w-3xl"><h2 className="display-title text-3xl sm:text-4xl md:text-5xl">Who Should Join This Course</h2><p className="mt-5 text-sm leading-7 text-muted md:text-base">Built for anyone who wants restaurant-grade shawarma, shawai and Al Faham skills.</p></div>
          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audience.map(([Icon, heading, copy]) => (
              <div key={heading} className="rounded-xl bg-background p-7 text-center shadow-[0_10px_30px_rgba(15,31,48,.06)]">
                <Icon aria-hidden="true" strokeWidth={1.25} className="mx-auto mb-5 size-9 text-accent" />
                <h3 className="font-serif text-lg font-bold text-primary">{heading}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-shell grid gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-16">
          <div className="relative min-h-[320px] overflow-hidden rounded-xl sm:min-h-[420px] lg:min-h-full">
            <Image src="/images/shawarmacls.png" alt="Hands-on training inside the academy kitchen" fill sizes="(max-width: 1024px) 100vw, 46vw" className="object-cover object-center" />
          </div>
          <div>
            <h2 className="display-title text-3xl sm:text-4xl md:text-5xl">Why Learn With Entrain Culinary Academy</h2>
            <div className="mt-9 space-y-7">
              {whyUs.map(([heading, copy]) => (
                <div key={heading} className="flex gap-4">
                  <Check className="mt-1 size-5 shrink-0 text-accent" />
                  <div><h3 className="font-serif text-lg font-bold text-primary">{heading}</h3><p className="mt-2 text-sm leading-7 text-muted">{copy}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f2ece3] py-20 md:py-28">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center"><p className="eyebrow mx-auto">Enrollment Process</p><h2 className="display-title mt-4 text-3xl sm:text-4xl md:text-5xl">How to Enroll</h2></div>
          <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([heading, copy], index) => (
              <div key={heading} className="relative rounded-xl border border-border-subtle bg-background p-7 shadow-[0_10px_30px_rgba(15,31,48,.06)]">
                <span className="font-serif text-4xl leading-none text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 font-serif text-lg font-bold text-primary">{heading}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
                {index < steps.length - 1 && (
                  <ArrowRight className="absolute top-9 -right-3 z-10 hidden size-6 rounded-full bg-accent p-1 text-dark-section lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="outstation" className="py-20 md:py-28">
        <div className="container-shell">
          <div className="max-w-2xl text-center mx-auto"><h2 className="display-title text-3xl sm:text-4xl md:text-5xl">Joining From Outside Kerala</h2><p className="mt-5 text-sm leading-7 text-muted md:text-base">Students travel from across India for this course. Here's how to plan your visit to Manjeri.</p></div>
          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {outstation.map(([Icon, heading, copy]) => (
              <div key={heading} className="rounded-xl border border-border-subtle bg-[#f2ece3] p-7">
                <Icon aria-hidden="true" strokeWidth={1.25} className="mb-5 size-9 text-accent" />
                <h3 className="font-serif text-lg font-bold text-primary">{heading}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" className="bg-[#e8dfd0] py-20 md:py-28">
        <div className="container-shell grid overflow-hidden rounded-xl border border-border-subtle shadow-[0_20px_65px_rgba(15,31,48,.08)] lg:grid-cols-[.82fr_1.18fr]">
          <div className="bg-[#ead9bd] p-8 text-primary sm:p-12 lg:p-14">
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">Reserve Your Seat</h2>
            <p className="mt-5 text-sm leading-7 text-primary/75">Message us your name, phone and city to get the full brochure and the next batch dates. Seats are limited every batch.</p>
            <a href={enquiryLink} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-background transition hover:bg-dark-section">Enquire on WhatsApp <ArrowRight className="size-4" /></a>
            <div className="mt-6 flex flex-wrap gap-3">
              <CourseApplication courseTitle="Professional Shawarma & Shawai Making Course" />
              <BrochureDownload courseTitle="Shawarma & Shawai Making Course" brochureUrl="/brochures/shawarma-shawai-brochure.pdf" />
            </div>
            <div className="mt-9 border-t border-primary/20 pt-7">
              <a href={callLink} className="inline-flex items-center gap-3 text-lg font-bold hover:text-dark-section"><Phone className="size-5 text-accent" />{phoneDisplay}</a>
              <p className="mt-4 flex items-center gap-2 text-sm text-primary/70"><MapPin className="size-4 text-accent" />Manjeri, Malappuram, Kerala 676122</p>
            </div>
          </div>
          <div className="bg-[#f5efe6] p-7 sm:p-10 lg:p-14">
            <h3 className="mb-7 font-serif text-2xl text-primary">Ask us about this course</h3>
            <ContactForm defaultCourse="Professional Shawarma & Shawai Making Course" lightFields />
          </div>
        </div>
      </section>

      <section className="bg-[#e8dfd0] py-20 md:py-28">
        <div className="container-shell">
          <h2 className="display-title mx-auto max-w-3xl text-center text-3xl sm:text-4xl md:text-5xl">Frequently asked questions</h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-sm leading-7 text-muted">Need help with batch dates or fees? Our team can confirm the current details for this course.</p>
              <a href={callLink} className="mt-7 inline-flex items-center gap-2 font-bold text-primary hover:text-accent"><Phone className="size-4" />{phoneDisplay}</a>
            </div>
            <div className="space-y-3">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group rounded-xl border border-border-subtle bg-background px-5 sm:px-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-primary [&::-webkit-details-marker]:hidden"><span>{question}</span><ChevronDown className="size-5 shrink-0 text-accent transition-transform group-open:rotate-180" /></summary>
                  <p className="max-w-2xl pb-6 text-sm leading-7 text-muted">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dark-section py-16 text-background md:py-20">
        <div className="container-shell flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div><h2 className="max-w-2xl font-serif text-3xl leading-tight sm:text-4xl">Limited seats every batch — reserve yours today.</h2><p className="mt-3 text-sm text-background/70">Cook every recipe yourself across the 5-day class.</p></div>
          <Link href="#enquire" className="inline-flex min-h-12 items-center gap-2 self-start bg-accent px-6 text-sm font-bold text-dark-section transition hover:bg-[#c39653] md:self-auto">Enquire now <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </InnerPage>
  );
}
