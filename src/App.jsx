import { motion } from "framer-motion";
import {
  ArrowDown, BriefcaseBusiness, CalendarDays, Check, ChevronRight,
  Clock3, GraduationCap, Heart, Home, MapPin, Phone, Printer,
  Users, UserRound, Droplets, Flower2, Sparkles
} from "lucide-react";

const profile = {
  name: "Shilpa Chandrakant Khedgaonkar",
  birthDate: "09 April 1988",
  birthTime: "5:35 PM",
  birthPlace: "Nashik, Maharashtra",
  height: "5 ft 3 in",
  bloodGroup: "O Negative (O-ve)",
  clan: "Vadnere",
  education: "B.E. Mechanical",
  company: "PACCAR India Limited",
  workLocation: "Balewadi, Pune",
  income: "₹35 lakh per annum",
  father: "Mr. Chandrakant Vishnu Khedgaonkar",
  fatherOccupation: "Retired — Indian Oil",
  mother: "Mrs. Rajni Khedgoankar",
  motherOccupation: "Homemaker",
  nativePlace: "Nashik",
  sisters: "3",
  uncle: "Mr. Arun Baburao Chaudhari",
  uncleLocation: "Kalwa, Mumbai",
  address: "N 42, J. C. 2/1/5, Raigad Chowk, Pawan Nagar, CIDCO, Nashik – 422008.",
  contactPerson: "Mr. Sunil Baviskar",
  phone: "+91 98815 29001",
  preference: "A well-educated, compatible groom from a well-educated family."
};

const inLaws = [
  { name: "Mr. Santosh Sharad Dhodapkar", location: "Nashik" },
  { name: "Mr. Sunil Ganpat Baviskar", location: "Pimpalgaon Baswant, Nashik" },
  { name: "Mr. Vishal Rajendra Bhamare", location: "Nashik" }
];

function Section({ number, eyebrow, title, icon: Icon, children, className = "" }) {
  return (
    <motion.section
      className={`section-card ${className}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="section-heading">
        <span className="section-number">{number}</span>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <span className="section-icon"><Icon size={20} strokeWidth={1.7} /></span>
      </div>
      <div className="section-content">{children}</div>
    </motion.section>
  );
}

function Detail({ label, value, icon: Icon }) {
  return (
    <div className="detail-row">
      <span className="detail-icon">{Icon ? <Icon size={16} /> : <span className="detail-dot" />}</span>
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value}</span>
    </div>
  );
}

function PortraitArtwork() {
  return (
    <div className="portrait-art" aria-label="Decorative floral portrait illustration">
      <div className="portrait-orbit orbit-one" />
      <div className="portrait-orbit orbit-two" />
      <div className="portrait-sun" />
      <Flower2 className="flower flower-a" size={38} strokeWidth={1} />
      <Flower2 className="flower flower-b" size={27} strokeWidth={1} />
      <Sparkles className="sparkle sparkle-a" size={24} strokeWidth={1.2} />
      <Sparkles className="sparkle sparkle-b" size={18} strokeWidth={1.2} />
      <svg className="portrait-person" viewBox="0 0 340 390" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="hair" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#392b2c" />
            <stop offset="1" stopColor="#76504a" />
          </linearGradient>
          <linearGradient id="skin" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f4c7a6" />
            <stop offset="1" stopColor="#d99a78" />
          </linearGradient>
          <linearGradient id="dress" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#8d9a78" />
            <stop offset="1" stopColor="#596c57" />
          </linearGradient>
        </defs>
        <path d="M45 390c7-88 47-130 125-130s118 42 125 130" fill="url(#dress)" />
        <path d="M89 165c-10-81 26-139 84-139 66 0 94 52 81 139l-10 82c-10 43-40 66-73 66s-65-23-76-66z" fill="url(#hair)" />
        <ellipse cx="172" cy="157" rx="70" ry="91" fill="url(#skin)" />
        <path d="M102 148c-8-87 33-119 82-119 59 0 92 45 81 122-15-18-27-39-31-68-33 28-82 38-132 31z" fill="url(#hair)" />
        <path d="M109 145c-5 54 0 107 23 135-35-9-50-42-49-88 0-24 7-39 26-47z" fill="url(#hair)" />
        <path d="M236 141c15 36 17 99-10 130 34-10 49-45 43-89-3-22-14-35-33-41z" fill="url(#hair)" />
        <path d="M143 163c8-5 17-5 25 0M183 163c8-5 17-5 25 0" fill="none" stroke="#69473d" strokeWidth="4" strokeLinecap="round" />
        <path d="M167 195c5 5 12 5 17 0" fill="none" stroke="#a96958" strokeWidth="3" strokeLinecap="round" />
        <path d="M151 220c13 13 31 13 44 0" fill="none" stroke="#a64f50" strokeWidth="4" strokeLinecap="round" />
        <path d="M128 259c13 24 30 35 45 35 18 0 35-11 48-35" fill="none" stroke="#d58f70" strokeWidth="7" strokeLinecap="round" />
        <path d="M148 284c-4 31 4 49 24 49s28-18 24-49" fill="#d99a78" />
        <path d="M45 390c13-63 45-96 97-105l30 42 31-42c54 9 84 42 92 105" fill="url(#dress)" />
        <path d="M139 288l33 39 33-39" fill="none" stroke="#d6c39a" strokeWidth="5" />
      </svg>
      <div className="portrait-caption"><span>PROFILE</span><i /> <span>EST. WITH GRACE</span></div>
    </div>
  );
}

export default function App() {
  const printPage = () => window.print();
  return (
    <main>
      <div className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">S</span><span>SHILPA <b>KHEDGAONKAR</b></span></a>
        <div className="top-actions">
          <span className="availability"><i /> Matrimonial Profile</span>
          <button className="print-button" onClick={printPage}><Printer size={16} /> <span>Print profile</span></button>
        </div>
      </div>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> A PERSONAL INTRODUCTION</p>
          <h1>Shilpa<br /><em>Chandrakant</em><br />Khedgaonkar<span className="period">.</span></h1>
          <p className="hero-description">A thoughtful introduction to her background, family, education and professional journey.</p>
          <div className="hero-tags">
            <span><MapPin size={15} /> Nashik · Pune</span>
            <span><GraduationCap size={15} /> B.E. Mechanical</span>
            <span><BriefcaseBusiness size={15} /> PACCAR India Limited</span>
          </div>
          <a className="discover-link" href="#profile">Explore profile <ArrowDown size={16} /></a>
        </div>
        <div className="hero-visual">
          <div className="visual-label label-top">PERSONAL PROFILE <span>01 / 04</span></div>
          <PortraitArtwork />
          <div className="visual-note"><span className="note-line" /> <span>ROOTED IN FAMILY. FOCUSED ON THE FUTURE.</span></div>
        </div>
        <div className="hero-watermark">SHILPA</div>
      </section>

      <section className="quick-facts" aria-label="Profile highlights">
        <div><span className="fact-label">DATE OF BIRTH</span><strong>{profile.birthDate}</strong></div>
        <div><span className="fact-label">HEIGHT</span><strong>{profile.height}</strong></div>
        <div><span className="fact-label">EDUCATION</span><strong>{profile.education}</strong></div>
        <div><span className="fact-label">ANNUAL INCOME</span><strong>{profile.income}</strong></div>
      </section>

      <div className="content-wrap" id="profile">
        <div className="content-intro">
          <p className="eyebrow">THE DETAILS</p>
          <h2>A little more about<br /><em>Shilpa.</em></h2>
          <p>Every detail, thoughtfully presented — from personal background to family connections and professional life.</p>
        </div>

        <div className="sections-grid">
          <Section number="01" eyebrow="AT A GLANCE" title="Personal details" icon={UserRound}>
            <Detail label="Date of birth" value={profile.birthDate} icon={CalendarDays} />
            <Detail label="Time of birth" value={profile.birthTime} icon={Clock3} />
            <Detail label="Birthplace" value={profile.birthPlace} icon={MapPin} />
            <Detail label="Height" value={profile.height} icon={UserRound} />
            <Detail label="Blood group" value={profile.bloodGroup} icon={Droplets} />
            <Detail label="Clan / Kul" value={profile.clan} icon={Flower2} />
            <Detail label="Native place" value={profile.nativePlace} icon={Home} />
          </Section>

          <Section number="02" eyebrow="EDUCATION & WORK" title="Professional journey" icon={BriefcaseBusiness}>
            <Detail label="Qualification" value={profile.education} icon={GraduationCap} />
            <Detail label="Organization" value={profile.company} icon={BriefcaseBusiness} />
            <Detail label="Work location" value={profile.workLocation} icon={MapPin} />
            <Detail label="Annual income" value={profile.income} icon={Check} />
            <div className="career-note"><span className="career-note-icon"><Sparkles size={18} /></span><p>Engineering education, professional experience and a career based in Pune.</p></div>
          </Section>

          <Section number="03" eyebrow="FAMILY BACKGROUND" title="Immediate family" icon={Users}>
            <Detail label="Father" value={profile.father} />
            <Detail label="Father's occupation" value={profile.fatherOccupation} />
            <Detail label="Mother" value={profile.mother} />
            <Detail label="Mother's occupation" value={profile.motherOccupation} />
            <Detail label="Sisters" value={profile.sisters} />
            <Detail label="Maternal uncle" value={profile.uncle} />
            <Detail label="Uncle's location" value={profile.uncleLocation} />
          </Section>

          <Section number="04" eyebrow="EXTENDED FAMILY" title="Family connections" icon={Heart}>
            <p className="family-intro">Three sisters and their families:</p>
            <div className="inlaw-list">
              {inLaws.map((person, index) => (
                <div className="inlaw-item" key={person.name}>
                  <span className="inlaw-index">0{index + 1}</span>
                  <div><strong>{person.name}</strong><span><MapPin size={13} /> {person.location}</span></div>
                  <ChevronRight size={17} className="inlaw-arrow" />
                </div>
              ))}
            </div>
          </Section>
        </div>

        <div className="bottom-grid">
          <section className="address-card">
            <div className="address-top"><span className="eyebrow">FAMILY RESIDENCE</span><MapPin size={21} /></div>
            <h3>Rooted in<br /><em>Nashik.</em></h3>
            <p>{profile.address}</p>
            <div className="address-rule" />
            <span className="address-foot">NASHIK · MAHARASHTRA · INDIA</span>
          </section>
          <section className="contact-card">
            <p className="eyebrow">GET IN TOUCH</p>
            <h3>For family<br /><em>enquiries.</em></h3>
            <p className="contact-name">{profile.contactPerson}</p>
            <a className="phone-link" href="tel:+919881529001"><Phone size={17} /> {profile.phone}</a>
            <span className="contact-foot">PLEASE CONTACT THE FAMILY REPRESENTATIVE</span>
          </section>
        </div>

        <section className="preference">
          <div className="preference-icon"><Heart size={22} /></div>
          <div><p className="eyebrow">PARTNER PREFERENCE</p><h2>Looking for a meaningful <em>partnership.</em></h2><p>{profile.preference}</p></div>
          <span className="preference-flower">✳</span>
        </section>
      </div>

      <footer>
        <a className="footer-brand" href="#top">S<span>.</span></a>
        <p>SHILPA CHANDRAKANT KHEDGAONKAR <span>·</span> MATRIMONIAL PROFILE</p>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}