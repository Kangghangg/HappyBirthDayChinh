import { useRef, useEffect, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

function Confetti({ index }) {
  const colors = ['#7DC9AD', '#AADECA', '#D6F0E5', '#F5EDDB', '#EBD9B8', '#3D9474', '#FAF0D4']
  const color  = colors[index % colors.length]
  const x      = Math.random() * 100
  const rot    = Math.random() * 720 - 360
  const dur    = Math.random() * 3 + 2.5
  const delay  = Math.random() * 2
  const size   = Math.random() * 8 + 4
  const shape  = index % 3 === 0 ? '50%' : index % 3 === 1 ? '3px' : '2px'

  return (
    <motion.div
      className="absolute top-0 pointer-events-none"
      style={{ left: `${x}%`, width: size, height: size * (shape === '3px' ? 2.5 : 1), background: color, borderRadius: shape, opacity: 0.85 }}
      animate={{ y: ['0vh', '110vh'], rotate: [0, rot], opacity: [0, 0.9, 0.9, 0] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: 'linear', repeatDelay: Math.random() * 1.5 }}
    />
  )
}

function LiveClock() {
  const [t, setT] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const hh = String(t.getHours()).padStart(2, '0')
  const mm = String(t.getMinutes()).padStart(2, '0')
  const ss = String(t.getSeconds()).padStart(2, '0')
  const age = t.getFullYear() - 2009

  return (
    <div className="text-center">
      <p className="font-nunito text-xs text-ink-400 uppercase tracking-wider mb-2 font-bold">
        Đồng hồ sinh nhật · Live
      </p>
      <div className="flex items-center justify-center gap-1">
        {[hh, ':', mm, ':', ss].map((seg, i) => (
          <AnimatePresence key={i} mode="popLayout">
            <motion.span
              key={`${i}-${seg}`}
              className={`font-playfair font-bold ${seg === ':' ? 'text-mint-300 text-4xl' : 'text-ink-900 text-4xl md:text-5xl'}`}
              initial={seg !== ':' ? { opacity: 0, y: -8 } : {}}
              animate={{ opacity: 1, y: 0 }}
              exit={seg !== ':' ? { opacity: 0, y: 8 } : {}}
              transition={{ duration: 0.18 }}
            >
              {seg}
            </motion.span>
          </AnimatePresence>
        ))}
      </div>
      <p className="font-nunito text-ink-400 text-sm mt-2">
        08 / 05 / {t.getFullYear()} · {age} tuổi và đang ngầu hơn từng giây
      </p>
    </div>
  )
}

function OrbitItem({ angle, radius, emoji, duration }) {
  return (
    <motion.div
      className="absolute"
      style={{
        width: radius * 2,
        height: radius * 2,
        top: '50%',
        left: '50%',
        marginTop: -radius,
        marginLeft: -radius,
        borderRadius: '50%',
      }}
      animate={{ rotate: [0, 360] }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      <div
        className="absolute text-xl card-mint w-9 h-9 rounded-2xl flex items-center justify-center"
        style={{
          top: '50%',
          left: '50%',
          transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg) translate(-50%, -50%)`,
        }}
      >
        {emoji}
      </div>
    </motion.div>
  )
}

export default function Finale() {
  const containerRef = useRef(null)
  const isInView     = useInView(containerRef, { once: true, margin: '-80px' })
  const [party, setParty] = useState(false)

  return (
    <section ref={containerRef} className="section-gap px-6 max-w-6xl mx-auto relative">
      {/* Confetti */}
      {party && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 55 }, (_, i) => <Confetti key={i} index={i} />)}
        </div>
      )}

      {/* Orbit decoration */}
      <div className="flex justify-center mb-20">
        <div className="relative w-60 h-60 flex items-center justify-center">
          {/* Center */}
          <motion.div
            className="card-mint w-28 h-28 rounded-full flex items-center justify-center relative z-10"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
            animate={{ y: [0, -6, 0] }}
          >
            <span style={{ fontSize: '3.5rem' }}>🎂</span>
          </motion.div>

          {/* Orbit ring visual */}
          <div className="absolute w-[200px] h-[200px] rounded-full border border-dashed border-mint-200" />

          {[
            { angle: 0,   emoji: '🍎', duration: 9  },
            { angle: 90,  emoji: '🏆', duration: 9  },
            { angle: 180, emoji: '📚', duration: 9  },
            { angle: 270, emoji: '🌟', duration: 9  },
          ].map((item, i) => (
            <OrbitItem key={i} {...item} radius={100} />
          ))}
        </div>
      </div>

      {/* Main text */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9 }}
      >
        <span className="tag mb-6 inline-flex">
          <span className="live-dot" />
          Lời cuối · từ Kang
        </span>

        <h2
          className="display-section mt-4 mb-6"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
        >
          To Chỉnh,{' '}
          <em className="text-accent">with respect.</em>
        </h2>

        {/* Letter */}
        <motion.div
          className="card p-8 md:p-12 text-left max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="wavy-divider mb-6" />
          <div className="space-y-4 font-nunito text-ink-600 leading-relaxed text-base">
            <p>
              Chỉnh ơi, chúc mừng sinh nhật lần thứ{' '}
              <strong className="font-playfair text-ink-900 text-2xl">17</strong>.
            </p>
            <p>
              17 tuổi — đủ lớn để biết mình muốn gì, đủ trẻ để đổi hết nếu muốn.
              Và nhìn vào những gì mày đã làm được đến giờ —{' '}
              <em className="text-mint-600 not-italic font-bold">damn, Chỉnh. Thật sự ấn tượng.</em>
            </p>
            <p>
              Mày học giỏi không phải vì áp lực, mà vì mày thật sự thích.
              Mày học tiếng Anh không phải để flex, mà vì mày muốn hiểu thế giới thêm một chút.
              Và mày cuồng Apple không phải vì trend — mà vì mày tin vào những gì Apple làm.
              Mà thôi, tao chỉ nói vậy để mày bớt bị chê xài tiền không hợp lý 😂
            </p>
            <p>
              Nhưng thật ra, những thứ đó không phải ai cũng có đâu Chỉnh.
              Giữ lấy cái nhiệt tình đó. Đừng để nó mất đi.
            </p>
            <p className="text-mint-600 font-bold">
              Happy Birthday, man. Vũ trụ may mắn vì có một Chỉnh trong đó. 🌿
            </p>
          </div>
          <div className="mt-6 pt-5 border-t border-mint-100 flex items-center justify-between">
            <div>
              <p className="font-playfair font-bold text-ink-900">Kang</p>
              <p className="font-nunito text-xs text-ink-400">08.05.2026 · Bạn của Chỉnh</p>
            </div>
            <span className="text-3xl animate-sway inline-block">🍃</span>
          </div>
        </motion.div>

        {/* Live clock */}
        <motion.div
          className="card p-8 max-w-md mx-auto mb-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <LiveClock />
        </motion.div>

        {/* Party button */}
        <motion.button
          className="card-mint border border-mint-300 rounded-3xl px-10 py-5 hover-lift relative overflow-hidden group"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.7, type: 'spring', stiffness: 280 }}
          onClick={() => setParty(!party)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <p className="font-playfair font-bold text-mint-700 text-xl">
            {party ? '🎉 Đang party rồi... bấm để dừng' : '🎂 Bấm để celebrate!'}
          </p>
          <p className="font-nunito text-xs text-mint-500 mt-1">
            {party ? 'Confetti mode: ON' : 'Warning: may cause extreme joy'}
          </p>
        </motion.button>

        {/* Footer */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          <div className="wavy-divider mx-auto mb-5" />
          <p className="font-nunito text-xs text-ink-300 text-center">
            HPBDChỉnh · Làm bằng React + Framer Motion + Tình bạn thật sự
          </p>
          <p className="font-nunito text-xs text-ink-200 text-center mt-1">
            © 2026 Kang · Free to screenshot và flex
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
