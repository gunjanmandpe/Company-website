"use client";
import { useState } from 'react'

export default function FloatingWidgets() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)

  const handleWhatsAppClick = () => {
    const phoneNumber = '917385594572'
    const message = encodeURIComponent('Hello! I want to inquire about your services.')
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  return (
    <>
      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="floating-whatsapp-button"
        title="Chat with us on WhatsApp"
        aria-label="Open WhatsApp chat"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12c0 1.69.45 3.28 1.24 4.68L2 22l5.4-1.42A9.95 9.95 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2Zm0 17.4a8.39 8.39 0 01-4.18-1.1l-.3-.17-3.19.83.85-3.11-.2-.32A8.43 8.43 0 013.6 12c0-4.67 3.8-8.47 8.47-8.47s8.47 3.8 8.47 8.47-3.8 8.47-8.47 8.47Zm4.61-6.37c-.25-.12-1.47-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.24-.62.8-.76.96-.14.16-.28.18-.53.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.76-1.8-.2-.47-.41-.41-.55-.42-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.69 2.58 4.11 3.63.57.25 1.02.39 1.37.5.58.18 1.1.15 1.52.09.46-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      </button>

      {/* Inquiry Form Toggle Button */}
      <button
        onClick={() => setIsInquiryOpen(!isInquiryOpen)}
        className="floating-inquiry-toggle"
        title="Send us an inquiry"
        aria-label="Open inquiry form"
        aria-expanded={isInquiryOpen}
      >
        {isInquiryOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" />
          </svg>
        )}
      </button>

      {/* Inquiry Form Panel */}
      <div className={`floating-inquiry-panel ${isInquiryOpen ? 'is-open' : ''}`}>
        <h3 style={{ marginTop: 0, marginBottom: '0.8rem', fontSize: '1.1rem', color: '#1a1a1a' }}>
          Quick Inquiry
        </h3>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const formData = new FormData(e.currentTarget)
            const data = {
              name: formData.get('name'),
              email: formData.get('email'),
              company: formData.get('company'),
              phone: formData.get('phone'),
              interest: formData.get('interest'),
              message: formData.get('message'),
            }
            
            fetch('/api/contact', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(data),
            })
              .then((res) => {
                if (res.ok) {
                  alert('Thank you! We will get back to you soon.')
                  setIsInquiryOpen(false)
                  ;(e.target as HTMLFormElement).reset()
                } else {
                  alert('Error submitting form. Please try again.')
                }
              })
              .catch(() => alert('Error. Please try again.'))
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxHeight: '60vh', overflowY: 'auto', paddingRight: '4px' }}
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name *"
            required
            style={{
              padding: '0.6rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontFamily: 'inherit',
            }}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address *"
            required
            style={{
              padding: '0.6rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontFamily: 'inherit',
            }}
          />
          <input
            type="text"
            name="company"
            placeholder="Company"
            style={{
              padding: '0.6rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontFamily: 'inherit',
            }}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            style={{
              padding: '0.6rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontFamily: 'inherit',
            }}
          />
          <select
            name="interest"
            style={{
              padding: '0.6rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontFamily: 'inherit',
              backgroundColor: '#fff',
            }}
          >
            <option value="">I'm interested in...</option>
            <option value="seo">SEO & Growth</option>
            <option value="social">Social Media</option>
            <option value="branding">Branding & Design</option>
            <option value="content">Content Creation</option>
            <option value="web">Web Development</option>
            <option value="performance">Performance Marketing</option>
          </select>
          <textarea
            name="message"
            placeholder="Your Message"
            rows={3}
            required
            style={{
              padding: '0.6rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontFamily: 'inherit',
              resize: 'none',
            }}
          />
          <button
            type="submit"
            style={{
              padding: '0.7rem',
              background: 'linear-gradient(135deg, #00bfa6, #00897b)',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontWeight: '600',
              transition: 'opacity 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </>
  )
}

