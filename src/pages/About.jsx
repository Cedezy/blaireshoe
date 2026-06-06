import { motion } from 'framer-motion'
import { Target, Users, Globe, ArrowUpRight } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To make premium footwear accessible to everyone while delivering an exceptional shopping experience.',
    accent: '#8B6F14',
  },
  {
    icon: Users,
    title: 'Our Team',
    text: 'A passionate group of sneaker enthusiasts dedicated to curating the best collections for our customers.',
    accent: '#1A5FA8',
  },
  {
    icon: Globe,
    title: 'Our Reach',
    text: 'Serving customers worldwide with fast shipping and authentic products from top brands.',
    accent: '#1A7A4A',
  },
]

const stats = [
  { value: '50K+', label: 'Happy Customers' },
  { value: '200+', label: 'Brand Partners' },
  { value: '98%', label: 'Satisfaction Rate' },
]

const border = '1px solid #E8E8E8'

export default function About() {
  return (
    <div
      style={{
        fontFamily: "'Syne', sans-serif",
        background: '#FFFFFF',
        color: '#0A0A0A',
        minHeight: '100vh',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
      `}</style>

      {/* HERO */}
      <section style={{ padding: '120px 0 80px', borderBottom: border }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Eyebrow */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 48 }}>
              <div style={{ width: 40, height: 1, background: '#BBBBBB' }} />
              <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999' }}>
                Est. 2024 · Premium Footwear
              </span>
            </div>

            {/* Giant headline */}
            <div style={{ position: 'relative' }}>
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(64px, 10vw, 140px)',
                  fontWeight: 700,
                  lineHeight: 0.9,
                  letterSpacing: '-0.03em',
                  margin: 0,
                  color: '#0A0A0A',
                }}
              >
                Shoe
                <br />
                <em style={{ fontStyle: 'italic', color: '#8B6F14' }}>Hub.</em>
              </motion.h1>

              {/* Floating tag */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 0,
                  background: '#F7F7F7',
                  border: border,
                  padding: '12px 20px',
                  maxWidth: 240,
                }}
              >
                <p style={{ fontSize: 12, color: '#777', lineHeight: 1.6, margin: 0 }}>
                  Founded with a passion for sneakers, grown into a trusted destination for premium footwear.
                </p>
              </motion.div>
            </div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{
                display: 'flex',
                gap: 0,
                marginTop: 80,
                borderTop: border,
                borderLeft: border,
              }}
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  style={{
                    flex: 1,
                    padding: '28px 32px',
                    borderRight: border,
                    borderBottom: border,
                  }}
                >
                  <p style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 40,
                    fontWeight: 700,
                    color: '#8B6F14',
                    margin: '0 0 4px',
                    lineHeight: 1,
                  }}>
                    {s.value}
                  </p>
                  <p style={{ fontSize: 11, color: '#999', letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* STORY */}
      <section style={{ borderBottom: border }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              style={{
                borderRight: border,
                overflow: 'hidden',
                minHeight: 480,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700&h=600&fit=crop"
                alt="About ShoeHub"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'grayscale(20%)',
                  transition: 'filter 0.6s',
                }}
                onMouseEnter={e => e.target.style.filter = 'grayscale(0%)'}
                onMouseLeave={e => e.target.style.filter = 'grayscale(20%)'}
              />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{
                padding: '80px 60px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <span style={{
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#999',
                marginBottom: 32,
                display: 'block',
              }}>
                Our Story
              </span>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 44,
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#0A0A0A',
                margin: '0 0 32px',
                letterSpacing: '-0.02em',
              }}>
                Built from a<br /><em style={{ fontStyle: 'italic', color: '#8B6F14' }}>dream.</em>
              </h2>
              <p style={{ fontSize: 14, color: '#666', lineHeight: 1.9, margin: '0 0 16px' }}>
                ShoeHub started as a school project with a big dream — to create an online shoe store that rivals the best in the industry. What began as a learning exercise became a showcase of modern web development and design.
              </p>
              <p style={{ fontSize: 14, color: '#666', lineHeight: 1.9, margin: 0 }}>
                Today, we offer a curated selection of running shoes, basketball sneakers, casual footwear, and limited edition drops from the world's most trusted brands.
              </p>

              <div style={{ marginTop: 48, paddingTop: 32, borderTop: border }}>
                <a
                  href="/shop"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 12,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: '#8B6F14',
                    textDecoration: 'none',
                    transition: 'gap 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.gap = '16px'}
                  onMouseLeave={e => e.currentTarget.style.gap = '8px'}
                >
                  Shop the collection <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>

          {/* Section label */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '24px 0',
            borderBottom: border,
          }}>
            <div style={{ width: 40, height: 1, background: '#BBB' }} />
            <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999' }}>
              What We Stand For
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {values.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  padding: '52px 40px',
                  borderRight: i < 2 ? border : 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'default',
                }}
              >
                <span style={{
                  fontSize: 11,
                  letterSpacing: '0.15em',
                  color: '#CCC',
                  display: 'block',
                  marginBottom: 40,
                }}>
                  0{i + 1}
                </span>

                <item.icon size={22} style={{ color: item.accent, marginBottom: 20, display: 'block' }} />

                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 22,
                  fontWeight: 400,
                  color: '#0A0A0A',
                  margin: '0 0 16px',
                  letterSpacing: '-0.01em',
                }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 13, color: '#888', lineHeight: 1.8, margin: 0 }}>
                  {item.text}
                </p>

                <motion.div
                  whileHover={{ scaleX: 1 }}
                  initial={{ scaleX: 0 }}
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: item.accent,
                    transformOrigin: 'left',
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}