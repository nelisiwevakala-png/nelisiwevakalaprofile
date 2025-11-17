import { Mail, Phone } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import profileImage from 'figma:asset/2a453d4a0c33bb1a9df4c4b794ab7c5086d104eb.png';

export function LandingPage() {
  return (
    <section className="min-h-[calc(100vh-120px)] flex items-center justify-center py-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl">
        {/* Image Section */}
        <div className="flex justify-center lg:justify-end order-1 lg:order-2">
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl transform rotate-3" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(52, 211, 153, 0.2))' }}></div>
            <ImageWithFallback
              src={profileImage}
              alt="Nelisiwe Lucy Vakala"
              className="relative w-full max-w-md h-auto rounded-3xl shadow-2xl object-cover"
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="order-2 lg:order-1">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: 'var(--portfolio-green-light)' }}>
              UX/UI Designer & Graphic Designer
            </span>
          </div>

          <h1 className="mb-4" style={{ color: 'var(--portfolio-text)' }}>
            Hi, I'm <span style={{ color: 'var(--portfolio-green)' }}>Nelisiwe Lucy Vakala</span>
          </h1>

          <p className="mb-8 max-w-xl leading-relaxed" style={{ color: 'var(--portfolio-text-muted)' }}>
            I am an ambitious BBA graduate with a passion for business and creativity. I am a
            certified Graphic Designer with expertise in visual communication and brand identity,
            seeking to leverage my unique blend of business and design skills to drive innovation
            and growth.
          </p>

          {/* Skills Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="px-3 py-1.5 rounded-full border" style={{ backgroundColor: 'var(--portfolio-bg-light)', borderColor: 'var(--portfolio-border)', color: 'var(--portfolio-text)' }}>
              Business Strategy
            </span>
            <span className="px-3 py-1.5 rounded-full border" style={{ backgroundColor: 'var(--portfolio-bg-light)', borderColor: 'var(--portfolio-border)', color: 'var(--portfolio-text)' }}>
              Visual Communication
            </span>
            <span className="px-3 py-1.5 rounded-full border" style={{ backgroundColor: 'var(--portfolio-bg-light)', borderColor: 'var(--portfolio-border)', color: 'var(--portfolio-text)' }}>
              Brand Identity
            </span>
            <span className="px-3 py-1.5 rounded-full border" style={{ backgroundColor: 'var(--portfolio-bg-light)', borderColor: 'var(--portfolio-border)', color: 'var(--portfolio-text)' }}>
              UX/UI Design
            </span>
          </div>

          {/* Contact Information */}
          <div className="space-y-3">
            <a
              href="mailto:nelisiwelucyvakala@gmail.com"
              className="flex items-center gap-3 transition-colors hover-green"
              style={{ color: 'var(--portfolio-text-muted)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--portfolio-green)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--portfolio-text-muted)'}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center border" style={{ backgroundColor: 'var(--portfolio-bg-light)', borderColor: 'var(--portfolio-border)' }}>
                <Mail className="w-5 h-5" />
              </div>
              <span>nelisiwelucyvakala@gmail.com</span>
            </a>

            <a
              href="tel:+0680059390"
              className="flex items-center gap-3 transition-colors"
              style={{ color: 'var(--portfolio-text-muted)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--portfolio-green)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--portfolio-text-muted)'}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center border" style={{ backgroundColor: 'var(--portfolio-bg-light)', borderColor: 'var(--portfolio-border)' }}>
                <Phone className="w-5 h-5" />
              </div>
              <span>0680059390</span>
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 mt-8">
            <a
              href="#projects"
              className="inline-block text-white px-6 py-3 rounded-lg transition-colors"
              style={{ backgroundColor: 'var(--portfolio-green)' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--portfolio-green-light)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--portfolio-green)'}
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-block px-6 py-3 rounded-lg border transition-colors"
              style={{ color: 'var(--portfolio-text)', borderColor: 'var(--portfolio-border)', backgroundColor: 'transparent' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--portfolio-green)';
                e.currentTarget.style.color = 'var(--portfolio-green)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--portfolio-border)';
                e.currentTarget.style.color = 'var(--portfolio-text)';
              }}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
