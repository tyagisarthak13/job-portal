import React from "react";
import {
  Globe,
  Users,
  Briefcase,
  CheckCircle2,
  Building2,
  Rocket,
  Shield,
  Target,
} from "lucide-react";
import aboutUs2 from "../assets/aboutUs.avif";
import world2 from "../assets/world2.png";

const About = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* ---------------------------------------------------------------------- */}
      {/* HERO SECTION */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full bg-indigo-700 text-white py-16 flex justify-center">
        <div className="w-[92%] max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <p className="text-xs tracking-[0.15em] text-indigo-200 font-semibold uppercase">
              IMTC Global Manpower
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Connecting Talent.
              <span className="text-yellow-300"> Powering Industries.</span>
            </h1>

            <p className="text-sm sm:text-base text-indigo-100 max-w-lg">
              Your trusted global recruitment partner, delivering skilled
              manpower, ethical hiring, and world-class staffing solutions
              across India, Gulf, Europe, Africa & Asia.
            </p>
          </div>

          {/* HERO IMAGE */}
          <div className="hidden md:flex h-64 rounded-3xl overflow-hidden border border-indigo-500/40 shadow-2xl">
            <img
              src={aboutUs2}
              alt="IMTC Global Manpower – About Us"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------- */}
      {/* COMPANY OVERVIEW */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full py-14 flex justify-center">
        <div className="w-[92%] max-w-6xl grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold">Company Overview</h2>
            <p className="text-gray-700 leading-relaxed">
              IMTC Global Manpower, a dedicated division of IMTC Payment
              Solution LLP, is a global recruitment, staffing, and workforce
              management company delivering high-quality manpower solutions to
              organizations across India and international markets. With a firm
              presence in the GCC, Europe, and Southeast Asia, we specialize in
              connecting skilled, semi-skilled, and professional talent with
              reputable employers worldwide.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Over the years, we have built an extensive talent ecosystem
              powered by technology, verified databases, and a strong network of
              industry recruitment experts. Our recruitment approach integrates
              precision screening, ethical practices, and transparent processes
              to deliver workforce solutions that align with international
              standards.
            </p>
            <p className="text-gray-700 leading-relaxed">
              IMTC Global Manpower operates on a simple principle:
              <span className="font-semibold">
                {" "}
                &quot;Right Talent. Right Opportunity. Right Time.&quot;
              </span>
            </p>
            <p className="text-gray-700 leading-relaxed">
              We cater to a wide spectrum of industries including IT,
              Engineering, Construction, Oil &amp; Gas, Healthcare, Hospitality,
              Retail, Manufacturing, Logistics, Education, Facility Management,
              Security Services, Aviation, and more. Whether you need a single
              candidate or a full workforce team, IMTC Global Manpower is
              equipped to deliver scalable, reliable, and cost-effective
              manpower solutions.
            </p>
          </div>

          <div className="flex items-center justify-center md:-mt-10 -mt-2">
            <img
              src={world2}
              alt="Global Network"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------- */}
      {/* MISSION • VISION • VALUES */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full py-16 bg-white flex justify-center">
        <div className="w-[92%] max-w-6xl space-y-14">
          <h2 className="text-3xl font-bold text-center">
            Mission • Vision • Core Values
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="bg-gray-50 rounded-2xl p-8 shadow-sm border">
              <Target className="h-10 w-10 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">MISSION</h3>
              <p className="text-gray-700 leading-relaxed">
                To empower companies and job seekers by providing transparent,
                ethical, and technologically advanced manpower solutions that
                bridge the global talent gap.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gray-50 rounded-2xl p-8 shadow-sm border">
              <Rocket className="h-10 w-10 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">VISION</h3>
              <p className="text-gray-700 leading-relaxed">
                To be recognized as a global leader in recruitment and workforce
                outsourcing by offering innovative, compliant, and sustainable
                manpower solutions that shape the future of work.
              </p>
            </div>

            {/* Values */}
            <div className="bg-gray-50 rounded-2xl p-8 shadow-sm border">
              <Shield className="h-10 w-10 text-emerald-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">CORE VALUES</h3>
              <ul className="space-y-2 text-gray-700">
                <li>
                  • Integrity &amp; Ethics – Legal and ethical recruitment
                </li>
                <li>• Transparency – No hidden charges, clear communication</li>
                <li>• Quality &amp; Compliance – Multi-level screening</li>
                <li>
                  • Global Standards – Aligned with labour laws &amp; norms
                </li>
                <li>
                  • Innovation – AI-based sourcing &amp; digital onboarding
                </li>
                <li>• Long-Term Commitment – Relationships built on trust</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------- */}
      {/* WHY CHOOSE US */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full py-16 flex justify-center">
        <div className="w-[92%] max-w-6xl text-center">
          <h2 className="text-3xl font-bold">
            Why Choose IMTC Global Manpower?
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            We combine domain expertise, technology and global presence to
            deliver recruitment solutions that are reliable, efficient and fully
            compliant.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {[
              {
                icon: Globe,
                title: "Global Talent Network",
                desc: "Access to verified talent pools across India, GCC, Europe & Asia via hubs, partners and digital sourcing.",
              },
              {
                icon: Users,
                title: "Specialized Recruiters",
                desc: "Each sector is handled by industry-savvy recruiters who understand technical roles & compliance.",
              },
              {
                icon: Rocket,
                title: "Fast Turnaround",
                desc: "Efficient sourcing and screening allow deployment within days, not weeks.",
              },
              {
                icon: Briefcase,
                title: "Cost-Effective Hiring",
                desc: "Transparent pricing with optimized manpower solutions for every project size.",
              },
              {
                icon: CheckCircle2,
                title: "Compliance & Documentation",
                desc: "We handle medicals, trade tests, PCC, visa, emigration, ticketing & onboarding.",
              },
              {
                icon: Shield,
                title: "High Retention & Support",
                desc: "Pre-deployment orientation and post-deployment assistance to ensure performance & stability.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white border rounded-2xl p-8 shadow hover:shadow-xl transition"
              >
                <item.icon className="h-10 w-10 text-indigo-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------- */}
      {/* INDUSTRIES WE SERVE (EXTENDED) */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full py-16 bg-white flex justify-center">
        <div className="w-[92%] max-w-6xl">
          <h2 className="text-3xl font-bold text-center">
            Industries We Serve
          </h2>
          <p className="text-gray-600 text-center mt-2 max-w-2xl mx-auto">
            From core industrial sectors to emerging service industries, IMTC
            Global Manpower supports a wide range of domains.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 text-gray-700">
            {[
              "Information Technology (IT)",
              "Engineering & Technical",
              "Construction & Infrastructure",
              "Oil & Gas / Energy",
              "Healthcare",
              "Hospitality & Catering",
              "Logistics & Transport",
              "Manufacturing & Industrial",
              "Security Services",
              "Retail & Customer Service",
              "Facility Management",
              "Education & Training",
            ].map((sector, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-xl border">
                {sector}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------- */}
      {/* OUR SERVICES */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full py-16 flex justify-center">
        <div className="w-[92%] max-w-6xl space-y-8">
          <h2 className="text-3xl font-bold text-center">Our Services</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-gray-700">
            <div className="bg-white rounded-2xl border p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Overseas Recruitment
              </h3>
              <p className="text-sm leading-relaxed">
                Complete hiring cycle for GCC, Europe, Africa & Asia – sourcing,
                testing, medicals, contracts, visa, travel & deployment.
              </p>
            </div>

            <div className="bg-white rounded-2xl border p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Domestic Recruitment
              </h3>
              <p className="text-sm leading-relaxed">
                Permanent, contract and project-based hiring across India for IT
                &amp; Non-IT roles.
              </p>
            </div>

            <div className="bg-white rounded-2xl border p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Manpower Outsourcing
              </h3>
              <p className="text-sm leading-relaxed">
                End-to-end workforce outsourcing including recruitment, payroll,
                compliance and HR administration.
              </p>
            </div>

            <div className="bg-white rounded-2xl border p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Technical &amp; IT Staffing
              </h3>
              <p className="text-sm leading-relaxed">
                Specialized hiring for software, cloud, DevOps, cybersecurity,
                engineering, R&amp;D and support functions.
              </p>
            </div>

            <div className="bg-white rounded-2xl border p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Skilled, Semi-Skilled &amp; Unskilled Manpower
              </h3>
              <p className="text-sm leading-relaxed">
                Certified and non-certified candidates to meet project,
                industrial and service requirements.
              </p>
            </div>

            <div className="bg-white rounded-2xl border p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Visa &amp; Documentation Support
              </h3>
              <p className="text-sm leading-relaxed">
                Visa stamping, PCC, medicals, attestation, travel and
                pre-departure orientation for overseas deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------- */}
      {/* RECRUITMENT PROCESS */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full py-16 bg-white flex justify-center">
        <div className="w-[92%] max-w-6xl space-y-8">
          <h2 className="text-3xl font-bold text-center">
            Our Recruitment Process
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto">
            A structured, transparent and compliant hiring lifecycle designed to
            deliver the right workforce at the right time.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 text-sm text-gray-700">
            {[
              {
                step: "1. Requirement Analysis",
                desc: "Understanding job roles, headcount, salary and qualification expectations.",
              },
              {
                step: "2. Sourcing Talent",
                desc: "Using job portals, social media, IMTC database, local hubs and partner agencies.",
              },
              {
                step: "3. Screening & Testing",
                desc: "Multi-level shortlisting, interviews, trade tests and background checks.",
              },
              {
                step: "4. Documentation & Visa",
                desc: "Offer letters, contracts, document verification, medicals and visa processing.",
              },
              {
                step: "5. Deployment & Support",
                desc: "Pre-departure orientation, travel, onboarding and post-deployment assistance.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-2xl border p-5 h-full flex flex-col"
              >
                <h3 className="font-semibold mb-2 text-indigo-700">
                  {item.step}
                </h3>
                <p className="leading-relaxed flex-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------- */}
      {/* FOR EMPLOYERS & JOBSEEKERS */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full py-16 flex justify-center">
        <div className="w-[92%] max-w-6xl grid md:grid-cols-2 gap-8">
          {/* Employers */}
          <div className="bg-white rounded-2xl border p-8 shadow-sm">
            <h2 className="text-2xl font-bold mb-3">For Employers</h2>
            <p className="text-gray-700 mb-4">
              Partner with IMTC Global Manpower for reliable, compliant and
              scalable hiring solutions.
            </p>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li>• Quick mobilization and large verified database</li>
              <li>• Zero compliance risk and replacement guarantees*</li>
              <li>• Multi-stage screening and trade test coordination</li>
              <li>• Dedicated recruitment manager and weekly updates</li>
              <li>• Seamless documentation and onboarding support</li>
            </ul>
          </div>

          {/* Jobseekers */}
          <div className="bg-white rounded-2xl border p-8 shadow-sm">
            <h2 className="text-2xl font-bold mb-3">For Jobseekers</h2>
            <p className="text-gray-700 mb-4">
              IMTC Global Manpower connects you with verified, compliant and
              genuine job opportunities in India and overseas.
            </p>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li>• 100% free candidate registration</li>
              <li>• No hidden or illegal charges</li>
              <li>• Verified overseas and domestic job openings</li>
              <li>• Support with resume, interviews &amp; training</li>
              <li>• Transparent process and faster deployment</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------- */}
      {/* FINAL STATEMENT */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full pb-10 flex justify-center">
        <div className="w-[92%] max-w-4xl text-center space-y-3">
          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
            At IMTC Global Manpower, we are committed to delivering recruitment
            excellence founded on trust, compliance and professionalism. Whether
            you are a business looking for reliable talent or a candidate
            searching for a better opportunity, IMTC Global Manpower is your
            gateway to a brighter future.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------------- */}
      {/* CONTACT CTA */}
      {/* ---------------------------------------------------------------------- */}
      <section className="w-full py-16 flex justify-center bg-indigo-700 text-white">
        <div className="w-[92%] max-w-5xl text-center space-y-6">
          <h2 className="text-3xl font-bold">
            Ready to Hire with IMTC Global Manpower?
          </h2>
          <p className="text-indigo-200 max-w-xl mx-auto">
            We provide skilled, semi-skilled, and unskilled manpower for
            domestic and overseas recruitment.
          </p>

          <div className="text-center text-lg font-semibold">
            📍 Mumbai, India <br />
            📞 +91 XXXXXXXXXX <br />
            📧 info@imtcglobalmanpower.com <br />
            🌐 www.imtcglobalmanpower.com
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
