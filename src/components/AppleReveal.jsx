import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const SPECS = [
  { label: 'Chip',    value: 'Chỉnh M4 Ultra',  sub: 'Neural Engine: 16 nhân, chuyên học bài lúc 2 giờ sáng' },
  { label: 'RAM',     value: '∞ GB',             sub: 'Từ vựng tiếng Anh chiếm dụng toàn bộ' },
  { label: 'Storage', value: '1 Exabyte',        sub: 'Đủ chứa Oxford Dictionary' },
  { label: 'Battery', value: '48h',              sub: 'Ngồi ôn thi suốt đêm, sáng ra vẫn đi học được' },
  { label: 'Camera',  value: '108 MP Main',      sub: 'Kiểu gì cũng đẹp, kể cả buổi sáng chưa rửa mặt' },
  { label: 'OS',      value: 'Chỉnh OS 17',      sub: 'Tương thích mọi thiết bị. Đặc biệt là iPhone.' },
]

function SpecRow({ spec, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      className="flex items-start gap-4 py-4 border-b border-mint-100 last:border-0"
      initial={{ opacity: 0, x: -24 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.55, ease: 'easeOut' }}
    >
      <span className="font-mono text-[10px] text-ink-400 w-16 flex-shrink-0 pt-1 uppercase tracking-wider font-bold">
        {spec.label}
      </span>
      <div className="flex-1">
        <p className="font-playfair font-bold text-ink-900 text-base leading-tight">{spec.value}</p>
        <p className="font-nunito text-ink-500 text-sm mt-0.5">{spec.sub}</p>
      </div>
    </motion.div>
  )
}

function StatCard({ number, unit, label, delay = 0, bg = 'card-mint' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      className={`${bg} rounded-3xl p-7 text-center hover-lift`}
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.6, ease: 'easeOut' }}
    >
      <p className="font-playfair font-bold text-ink-900 leading-none mb-1"
        style={{ fontSize: 'clamp(2.6rem, 7vw, 4rem)' }}>
        {number}
        {unit && <span className="text-mint-400 text-[0.45em]">{unit}</span>}
      </p>
      <p className="font-nunito text-xs text-ink-400 uppercase tracking-wider font-semibold mt-1">{label}</p>
    </motion.div>
  )
}

export default function AppleReveal() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 0.5], [60, -15])

  return (
    <section ref={containerRef} className="section-gap px-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 28 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="tag mb-4 inline-flex">
          <span className="live-dot" />
          Model Chỉnh · Since 2009
        </span>
        <h2
          className="display-section mt-5"
          style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}
        >
          Designed by Evolution,<br />
          <em className="text-accent">engineered to flex.</em>
        </h2>
        <p className="font-nunito text-ink-500 mt-3 text-base max-w-md mx-auto">
          Apple chưa làm được cái này đâu.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* iPhone mockup — pastel light */}
        <motion.div className="flex justify-center order-2 lg:order-1" style={{ y: phoneY }}>
          <motion.div
            className="relative animate-float"
          >
            {/* Soft glow behind */}
            <div className="absolute inset-4 rounded-[44px] blur-2xl opacity-50"
              style={{ background: 'radial-gradient(ellipse, #AADECA 0%, transparent 70%)' }} />

            {/* Phone shell */}
            <div
              className="relative w-52 h-[420px] rounded-[46px] overflow-hidden"
              style={{
                background: 'linear-gradient(150deg, #2C2820 0%, #1A1714 100%)',
                border: '2px solid rgba(255,255,255,0.1)',
                boxShadow: '0 30px 80px rgba(61,148,116,0.2), 0 8px 20px rgba(44,40,32,0.3)',
              }}
            >
              <div className="absolute inset-0 m-[3px] rounded-[43px] overflow-hidden flex flex-col"
                style={{ background: '#FEFCF5' }}>
                {/* Dynamic island */}
                <div className="flex justify-center pt-3 pb-1">
                  <motion.div
                    className="bg-ink-900 rounded-full flex items-center gap-1.5 px-2.5 py-1"
                    style={{ width: 90 }}
                    animate={{ width: [90, 130, 90] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 2, ease: 'easeInOut' }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-mint-400" />
                    <motion.span
                      className="font-nunito text-[8px] text-mint-300 overflow-hidden whitespace-nowrap font-bold"
                      animate={{ opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                    >
                      HPBD Chỉnh!
                    </motion.span>
                  </motion.div>
                </div>

                {/* Screen content */}
                <div className="flex-1 p-3 flex flex-col gap-2">
                  <div className="text-center mb-1">
                    <p className="font-playfair font-bold text-ink-900 text-2xl leading-none">17:00</p>
                    <p className="font-nunito text-[9px] text-ink-400 font-semibold">Thứ Năm, 8 tháng 5</p>
                  </div>

                  {[
                    { app: 'Trường', msg: 'Điểm thi: 10/10. Như mọi lần.' },
                    { app: 'App Store', msg: 'iPhone 17 Ultra ra rồi. Túi tiền ơi...' },
                    { app: 'Oxford Dict', msg: '+500 từ mới. Bro cần nhanh không?' },
                  ].map((n, i) => (
                    <motion.div
                      key={i}
                      className="card-mint rounded-2xl p-2.5"
                      style={{ borderRadius: 14 }}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.3 }}
                    >
                      <p className="font-nunito font-bold text-[8px] text-ink-600">{n.app}</p>
                      <p className="font-nunito text-[9px] text-ink-700 leading-tight mt-0.5">{n.msg}</p>
                    </motion.div>
                  ))}

                  <div className="mt-auto flex justify-center pb-1">
                    <div className="w-16 h-1 rounded-full bg-ink-200" />
                  </div>
                </div>
              </div>

              {/* Side buttons */}
              <div className="absolute -left-0.5 top-20 w-1 h-5 rounded-l-full bg-white/10" />
              <div className="absolute -left-0.5 top-28 w-1 h-10 rounded-l-full bg-white/10" />
              <div className="absolute -left-0.5 top-40 w-1 h-10 rounded-l-full bg-white/10" />
              <div className="absolute -right-0.5 top-24 w-1 h-14 rounded-r-full bg-white/10" />
            </div>
          </motion.div>
        </motion.div>

        {/* Specs */}
        <div className="order-1 lg:order-2">
          <div className="card p-7 mb-6">
            {SPECS.map((s, i) => <SpecRow key={i} spec={s} index={i} />)}
          </div>
          <p className="font-nunito text-xs text-ink-300 text-center italic">
            *Một vài thông số có thể hơi phóng đại. Nhưng không nhiều lắm.
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
        <StatCard number="17"   label="Năm tuổi. Chính thức."      delay={0}    bg="card-mint" />
        <StatCard number="6.2k" label="Ngày trên đời"              delay={0.08} bg="card" />
        <StatCard number="A+"   label="GPA mọi kỳ"                 delay={0.16} bg="card-beige" />
        <StatCard number="∞"    label="Từ vựng tiếng Anh"          delay={0.24} bg="card-mint" />
      </div>
    </section>
  )
}
