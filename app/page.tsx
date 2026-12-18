"use client";

import { useState } from "react";

const content = {
  Gujarati: {
    nav: ["હોમ", "પરિચય", "સેવાઓ", "સંપર્ક"],
    tag: "વૈદિક જ્યોતિષ અને આધ્યાત્મિક માર્ગદર્શન",
    title: "આપનું સ્વાગત છે",
    name: "આચાર્ય હાર્દિક દવે",
    intro: "વૈદિક જ્યોતિષ, ધાર્મિક વિધિઓ અને આધ્યાત્મિક માર્ગદર્શન દ્વારા જીવનમાં નવી દિશા તરફ આગળ વધો.",
    book: "પૂજા અથવા પરામર્શ બુક કરો",
    about: "આચાર્ય હાર્દિક દવે વિશે",
    aboutText: "6+ વર્ષના અનુભવ સાથે વૈદિક જ્યોતિષ, પરંપરાગત પૂજા અને ધાર્મિક વિધિઓના ક્ષેત્રમાં માર્ગદર્શન.",
    services: "અમારી સેવાઓ",
    serviceList: [
      ["જન્મકુંડળી વિશ્લેષણ", "જન્મવિગતોના આધારે ગ્રહોની સ્થિતિ અને કુંડળીનું વિશ્લેષણ."],
      ["વાસ્તુ માર્ગદર્શન", "ઘર અને કાર્યસ્થળ માટે પરંપરાગત વાસ્તુ માર્ગદર્શન."],
      ["કારકિર્દી માર્ગદર્શન", "કારકિર્દી અને જીવનના મહત્વપૂર્ણ નિર્ણયો માટે જ્યોતિષીય પરામર્શ."],
      ["વૈદિક પૂજા અને કર્મકાંડ", "પરંપરાગત વૈદિક વિધિ અનુસાર પૂજા અને ધાર્મિક અનુષ્ઠાન."],
      ["નવગ્રહ શાંતિ પૂજા", "પરંપરા અને વિધિ અનુસાર નવગ્રહ શાંતિ અનુષ્ઠાન."],
      ["લગ્ન અને ધાર્મિક વિધિઓ", "લગ્ન સંબંધિત ધાર્મિક વિધિઓ અને અન્ય શુભ પ્રસંગો."],
    ],
    international: "ભારતથી વિશ્વ સુધી આધ્યાત્મિક સેવા",
    internationalText: "વિદેશમાં રહેતા લોકો માટે ઓનલાઈન પૂજા, વિડિયો પરામર્શ અને ઉપલબ્ધતા મુજબ સ્થાનિક પૂજા વ્યવસ્થાની સુવિધા.",
    online: "ઓનલાઈન પૂજા",
    abroad: "વિદેશમાં પૂજા આયોજન",
    consultation: "વિડિયો પરામર્શ",
    booking: "બુકિંગ માટે વિનંતી કરો",
    formText: "તમારી વિગતો ભરો. તમારી વિનંતી WhatsApp દ્વારા મોકલી શકશો.",
    fullName: "તમારું નામ",
    country: "દેશ",
    service: "સેવા પસંદ કરો",
    date: "પસંદગીની તારીખ",
    message: "વધુ માહિતી",
    submit: "WhatsApp દ્વારા બુકિંગ મોકલો",
    contact: "સંપર્ક કરો",
    footer: "વૈદિક પરંપરા, શ્રદ્ધા અને જ્ઞાન સાથે.",
    choose: "સેવા પસંદ કરો",
  },
  Hindi: {
    nav: ["होम", "परिचय", "सेवाएँ", "संपर्क"],
    tag: "वैदिक ज्योतिष और आध्यात्मिक मार्गदर्शन",
    title: "आपका स्वागत है",
    name: "आचार्य हार्दिक दवे",
    intro: "वैदिक ज्योतिष, धार्मिक अनुष्ठानों और आध्यात्मिक मार्गदर्शन के माध्यम से जीवन को नई दिशा दें।",
    book: "पूजा या परामर्श बुक करें",
    about: "आचार्य हार्दिक दवे के बारे में",
    aboutText: "6+ वर्षों के अनुभव के साथ वैदिक ज्योतिष, पारंपरिक पूजा और धार्मिक अनुष्ठानों के क्षेत्र में मार्गदर्शन।",
    services: "हमारी सेवाएँ",
    serviceList: [
      ["जन्म कुंडली विश्लेषण", "जन्म विवरण के आधार पर ग्रहों और कुंडली का विश्लेषण।"],
      ["वास्तु मार्गदर्शन", "घर और कार्यस्थल के लिए पारंपरिक वास्तु मार्गदर्शन।"],
      ["करियर मार्गदर्शन", "करियर और जीवन के महत्वपूर्ण निर्णयों के लिए ज्योतिषीय परामर्श।"],
      ["वैदिक पूजा और कर्मकांड", "पारंपरिक वैदिक विधि के अनुसार पूजा और धार्मिक अनुष्ठान।"],
      ["नवग्रह शांति पूजा", "परंपरा और विधि के अनुसार नवग्रह शांति अनुष्ठान।"],
      ["विवाह एवं धार्मिक विधियाँ", "विवाह से संबंधित धार्मिक विधियाँ और शुभ अवसरों के अनुष्ठान।"],
    ],
    international: "भारत से विश्व तक आध्यात्मिक सेवा",
    internationalText: "विदेश में रहने वाले लोगों के लिए ऑनलाइन पूजा, वीडियो परामर्श और उपलब्धता के अनुसार स्थानीय पूजा व्यवस्था।",
    online: "ऑनलाइन पूजा",
    abroad: "विदेश में पूजा आयोजन",
    consultation: "वीडियो परामर्श",
    booking: "बुकिंग के लिए अनुरोध करें",
    formText: "अपनी जानकारी भरें। आप अपना अनुरोध WhatsApp के माध्यम से भेज सकते हैं।",
    fullName: "आपका नाम",
    country: "देश",
    service: "सेवा चुनें",
    date: "पसंदीदा तारीख",
    message: "अधिक जानकारी",
    submit: "WhatsApp से बुकिंग भेजें",
    contact: "संपर्क करें",
    footer: "वैदिक परंपरा, श्रद्धा और ज्ञान के साथ।",
    choose: "सेवा चुनें",
  },
  English: {
    nav: ["Home", "About", "Services", "Contact"],
    tag: "VEDIC ASTROLOGY & SPIRITUAL GUIDANCE",
    title: "Welcome to",
    name: "Jyotish Acharya Hardik Dave",
    intro: "Explore traditional Vedic astrology, sacred rituals and spiritual guidance with a thoughtful approach.",
    book: "Book a Puja or Consultation",
    about: "About Jyotish Acharya Hardik Dave",
    aboutText: "Offering guidance in Vedic astrology, traditional puja and religious rituals with 6+ years of experience.",
    services: "Our Services",
    serviceList: [
      ["Birth Chart Analysis", "Birth chart and planetary position analysis based on birth details."],
      ["Vastu Guidance", "Traditional Vastu guidance for homes and workplaces."],
      ["Career Guidance", "Astrological consultation for career and important life decisions."],
      ["Vedic Puja & Rituals", "Traditional puja and religious ceremonies following Vedic practices."],
      ["Navgraha Shanti Puja", "Navgraha Shanti rituals according to traditional practices."],
      ["Marriage & Religious Ceremonies", "Religious ceremonies for weddings and other auspicious occasions."],
    ],
    international: "Spiritual Services from India to the World",
    internationalText: "Online puja, video consultations and locally arranged ceremonies abroad, subject to availability.",
    online: "Online Puja",
    abroad: "International Puja Arrangements",
    consultation: "Video Consultation",
    booking: "Request an Appointment",
    formText: "Fill in your details. Your request can be sent through WhatsApp.",
    fullName: "Your Name",
    country: "Country",
    service: "Choose a Service",
    date: "Preferred Date",
    message: "Additional Details",
    submit: "Send Booking via WhatsApp",
    contact: "Contact",
    footer: "Rooted in Vedic tradition, faith and knowledge.",
    choose: "Select a service",
  },
};

export default function Home() {
  const [language, setLanguage] = useState<"Gujarati" | "Hindi" | "English">("Gujarati");
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const t = content[language];

  function sendBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Replace this example number with your WhatsApp number.
    const phone = "919265273119";

    const text = `Booking Request
Name: ${name}
Country: ${country}
Service: ${service}
Preferred Date: ${date}
Details: ${message}`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }

  return (
    <main style={{ background: "#F5EBDD", color: "#f7f0df", minHeight: "100vh", fontFamily: "Georgia, serif" }}>
      <header style={{ padding: "18px 6%", borderBottom: "1px solid #b99a54", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 15 }}>
        <div style={{ color: "#315B45", fontSize: 21, fontWeight: "bold" }}>✦ Jyotish Acharya Hardik Dave</div>
        <select value={language} onChange={(e) => setLanguage(e.target.value as "Gujarati" | "Hindi" | "English")} style={{ padding: 10, borderRadius: 7, background: "#FFFCF6", color: "#f5d98e", border: "1px solid #b99a54" }}>
          <option value="Gujarati">ગુજરાતી</option>
          <option value="Hindi">हिन्दी</option>
          <option value="English">English</option>
        </select>
      </header>

      <nav style={{ display: "flex", justifyContent: "center", gap: 30, flexWrap: "wrap", padding: 18, color: "#315B45" }}>
        {t.nav.map((item, i) => (
          <a key={item} href={["#home", "#about", "#services", "#contact"][i]} style={{ color: "inherit", textDecoration: "none" }}>{item}</a>
        ))}
      </nav>

      <section id="home" style={{ textAlign: "center", padding: "100px 7% 110px", background: "radial-gradient(ellipse at center, #183451 0%, #F5EBDD 70%)" }}>
        <div style={{ color: "#e5c477", letterSpacing: 3, fontSize: 13 }}>{t.tag}</div>
        <p style={{ fontSize: 24, marginTop: 30 }}>{t.title}</p>
        <h1 style={{ fontSize: "clamp(38px, 7vw, 68px)", color: "#315B45", margin: "15px 0" }}>{t.name}</h1>
        <div style={{ width: 100, height: 2, background: "#c9a65b", margin: "25px auto" }} />
        <p style={{ maxWidth: 760, margin: "auto", color: "#d4d8df", fontSize: 18, lineHeight: 1.9 }}>{t.intro}</p>
        <a href="#contact" style={{ display: "inline-block", marginTop: 35, background: "#3E7658", color: "#F5EBDD", padding: "16px 28px", borderRadius: 5, textDecoration: "none", fontWeight: "bold" }}>{t.book}</a>
      </section>

      <section id="about" style={{ padding: "75px 8%", textAlign: "center", background: "#E8DDCC" }}>
        <div style={{ color: "#3E7658", fontSize: 13, letterSpacing: 2 }}>✦ ABOUT ✦</div>
        <h2 style={{ color: "#315B45", fontSize: 32 }}>{t.about}</h2>
        <p style={{ maxWidth: 760, margin: "auto", color: "#d4d8df", lineHeight: 2, fontSize: 18 }}>{t.aboutText}</p>
      </section>

      <section id="services" style={{ padding: "75px 7%", textAlign: "center" }}>
        <div style={{ color: "#3E7658", letterSpacing: 2, fontSize: 13 }}>✦ OUR OFFERINGS ✦</div>
        <h2 style={{ color: "#315B45", fontSize: 34 }}>{t.services}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 22, marginTop: 35 }}>
          {t.serviceList.map(([title, description]) => (
            <article key={title} style={{ background: "#FFFCF6", border: "1px solid #78936A", borderRadius: 10, padding: 28, textAlign: "center" }}>
              <div style={{ color: "#315B45", fontSize: 27 }}>✧</div>
              <h3 style={{ color: "#315B45" }}>{title}</h3>
              <p style={{ color: "#d4d8df", lineHeight: 1.8 }}>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ padding: "70px 8%", textAlign: "center", background: "#E8DDCC" }}>
        <div style={{ color: "#3E7658", fontSize: 13, letterSpacing: 2 }}>✦ INTERNATIONAL SERVICES ✦</div>
        <h2 style={{ color: "#315B45", fontSize: 32 }}>{t.international}</h2>
        <p style={{ maxWidth: 760, margin: "auto", color: "#d4d8df", lineHeight: 1.9 }}>{t.internationalText}</p>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 18, marginTop: 30 }}>
          {[t.online, t.abroad, t.consultation].map((item) => (
            <div key={item} style={{ border: "1px solid #b99a54", padding: 20, borderRadius: 8, color: "#315B45" }}>✦ {item}</div>
          ))}
        </div>
      </section>

      <section id="contact" style={{ padding: "75px 7%", textAlign: "center" }}>
        <div style={{ color: "#3E7658", letterSpacing: 2, fontSize: 13 }}>✦ CONNECT WITH US ✦</div>
        <h2 style={{ color: "#315B45", fontSize: 34 }}>{t.booking}</h2>
        <p style={{ color: "#d4d8df" }}>{t.formText}</p>

        <form onSubmit={sendBooking} style={{ maxWidth: 550, margin: "30px auto", display: "grid", gap: 15, textAlign: "left" }}>
          <input required placeholder={t.fullName} value={name} onChange={(e) => setName(e.target.value)} style={fieldStyle} />
          <input required placeholder={t.country} value={country} onChange={(e) => setCountry(e.target.value)} style={fieldStyle} />
          <select required value={service} onChange={(e) => setService(e.target.value)} style={fieldStyle}>
            <option value="">{t.choose}</option>
            {t.serviceList.map(([title]) => <option key={title} value={title}>{title}</option>)}
          </select>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={fieldStyle} />
          <textarea placeholder={t.message} value={message} onChange={(e) => setMessage(e.target.value)} rows={4} style={fieldStyle} />
          <button type="submit" style={{ background: "#3E7658", color: "#F5EBDD", border: 0, padding: 16, borderRadius: 6, fontWeight: "bold", cursor: "pointer" }}>{t.submit}</button>
        </form>
      </section>

      <footer style={{ padding: 35, background: "#050e19", textAlign: "center", borderTop: "1px solid #78936A" }}>
        <h3 style={{ color: "#315B45" }}>✦ Jyotish Acharya Hardik Dave ✦</h3>
        <p style={{ color: "#c8cbd1" }}>{t.footer}</p>
        <p style={{ color: "#a8adb6", fontSize: 13 }}>© 2026 Jyotish Acharya Hardik Dave</p>
      </footer>
    </main>
  );
}

const fieldStyle: React.CSSProperties = {
  width: "100%",
  padding: 14,
  borderRadius: 6,
  border: "1px solid #b99a54",
  background: "#FFFCF6",
  color: "#24372C",
  fontSize: 15,
  boxSizing: "border-box",
};