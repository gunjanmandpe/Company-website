import Link from 'next/link'
import PageBanner from '../../../components/PageBanner'

const quickTips = [
  {
    title: 'स्मार्ट संदेश नियोजन',
    description: 'प्रत्येक संदेशात एक मुख्य मुद्दा, एक सहज CTA आणि एक स्थानिक संदर्भ असावा.'
  },
  {
    title: 'व्हिडिओसाठी छोटा प्रारूप',
    description: '१५–३० सेकंदांच्या व्हिडिओमध्ये फक्त महत्त्वाची माहिती दाखवा.'
  },
  {
    title: 'बूथ-स्तरीय संपर्क',
    description: 'प्रत्येक बूथवर कार्यकर्त्यांचा सक्रिय संपर्क आणि तातडीची प्रतिक्रिया ठेवणे महत्त्वाचे आहे.'
  },
  {
    title: 'माहितीचा सतत प्रवाह',
    description: 'रोजच्या घडामोडी आणि कामांची माहिती लोकांपर्यंत पोहोचवा.'
  }
]

const detailedTips = [
  {
    title: 'मतदारांचा डेटा विश्लेषण',
    icon: '📊',
    bullets: [
      'मतदारसंघाचे सखोल विश्लेषण करा.',
      'वयोगट, व्यवसाय आणि स्थानिक गरजा समजून घ्या.',
      'डेटावर आधारित प्रचार नियोजन करा.',
      'प्रत्येक बूथसाठी स्वतंत्र रणनीती तयार करा.'
    ]
  },
  {
    title: 'सोशल मीडिया व्यवस्थापन',
    icon: '📱',
    bullets: [
      'नियमित पोस्ट आणि अपडेट्स प्रकाशित करा.',
      'लाईव्ह कार्यक्रमांचे प्रसारण करा.',
      'रील्स आणि शॉर्ट्सद्वारे जास्तीत जास्त पोहोच वाढवा.',
      'जनतेच्या प्रतिक्रियांना त्वरित उत्तर द्या.'
    ]
  },
  {
    title: 'सकारात्मक प्रतिमा निर्माण',
    icon: '⭐',
    bullets: [
      'केलेल्या विकासकामांची माहिती द्या.',
      'यशस्वी उपक्रमांचे व्हिडिओ तयार करा.',
      'नागरिकांच्या अनुभवांना प्राधान्य द्या.',
      'विश्वासार्ह आणि पारदर्शक नेतृत्व दाखवा.'
    ]
  },
  {
    title: 'बूथ स्तरावरील नियोजन',
    icon: '🗳️',
    bullets: [
      'प्रत्येक बूथसाठी स्वतंत्र टीम तयार करा.',
      'कार्यकर्त्यांचे योग्य नियोजन करा.',
      'मतदारांशी सातत्याने संपर्क ठेवा.',
      'स्थानिक समस्यांवर त्वरित काम करा.'
    ]
  },
  {
    title: 'WhatsApp प्रचार',
    icon: '💬',
    bullets: [
      'अधिकृत WhatsApp Channel तयार करा.',
      'दैनिक अपडेट्स आणि पत्रके पाठवा.',
      'स्थानिक गटांमध्ये माहिती पोहोचवा.',
      'फेक न्यूजला वेळेत उत्तर द्या.'
    ]
  },
  {
    title: 'प्रचार साहित्य',
    icon: '🎨',
    bullets: [
      'आकर्षक पोस्टर आणि बॅनर तयार करा.',
      'सोशल मीडिया क्रिएटिव्ह नियमित प्रकाशित करा.',
      'इन्फोग्राफिक्सद्वारे माहिती सोप्या भाषेत द्या.',
      'एकसारखी ब्रँड ओळख (Brand Identity) ठेवा.'
    ]
  },
  {
    title: 'निवडणूक दिवस नियोजन',
    icon: '🚩',
    bullets: [
      'बूथनिहाय नियंत्रण कक्ष तयार करा.',
      'मतदारांना वेळेवर सूचना द्या.',
      'वाहतूक व स्वयंसेवकांचे नियोजन करा.',
      'दिवसभर डिजिटल अपडेट्स द्या.'
    ]
  },
  {
    title: 'निवडणुकीनंतरही संपर्क ठेवा',
    icon: '🤝',
    bullets: [
      'नागरिकांशी नियमित संवाद ठेवा.',
      'विकासकामांचे अपडेट्स शेअर करा.',
      'तक्रारींवर त्वरित प्रतिसाद द्या.',
      'विश्वास आणि दीर्घकालीन नाते निर्माण करा.'
    ]
  }
]

export default function PoliticalTipsPage() {
  return (
    <main className="pol-strategy-page">
      <PageBanner
        title="Political Tips"
        breadcrumbs={[{ label: 'Political', path: '/political' }, { label: 'Tips' }]}
        backgroundImage="/political-hero.png"
        mobileBackgroundImage="/political-hero-mobile.png"
        bannerClass="political-banner"
      />

      <section className="political-tips-section">
        <div className="container">
          <div className="tips-section-heading" style={{ paddingTop: '20px', textAlign: 'center' }}>
            <h2>राजकीय यशासाठी अधिक मार्गदर्शन</h2>
            <p>या टिप्सचा वापर करून तुमची मोहीम अधिक प्रभावी बनवा.</p>
          </div>

          <div className="tips-mini-cards tips-quick-list" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            {quickTips.map((tip) => (
              <article key={tip.title} className="tips-mini-card tips-quick-card">
                <h4>{tip.title}</h4>
                <p>{tip.description}</p>
              </article>
            ))}
          </div>

          <div className="tips-section-heading" style={{ marginTop: '42px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '24px', marginBottom: '8px', color: '#142b4f' }}>अधिक सखोल रणनीती</h3>
            <p>खालील कार्ड्समध्ये निवडणूक मोहीमसाठी अधिक तपशीलवार उपाय दिलेले आहेत.</p>
          </div>

          <div className="marketing-grid tips-detail-grid">
            {detailedTips.map((tip) => (
              <article key={tip.title} className="marketing-card tips-detail-card">
                <div className="card-icon">{tip.icon}</div>
                <h3>{tip.title}</h3>
                <ul>
                  {tip.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '24px' }}>
            {/* <Link href="/political" className="tips-btn">Back to Political Page</Link> */}
          </div>
        </div>
      </section>
    </main>
  )
}
