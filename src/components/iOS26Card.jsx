import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

function Notif({ icon, app, body, delay }) {
  const [gone, setGone] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref}>
      <AnimatePresence>
        {!gone && (
          <motion.div
            className="card hover-lift p-4 flex items-start gap-3 max-w-sm"
            initial={{ opacity: 0, x: 48, scale: 0.95 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            exit={{ opacity: 0, x: 48, scale: 0.92, transition: { duration: 0.25 } }}
            transition={{ delay, duration: 0.5 }}
          >
            <div className="card-mint w-10 h-10 rounded-2xl flex items-center justify-center text-xl flex-shrink-0">
              {icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-nunito font-bold text-ink-800 text-sm leading-tight">{app}</p>
              <p className="font-nunito text-ink-500 text-xs mt-0.5 leading-snug">{body}</p>
            </div>
            <button
              className="font-nunito text-[10px] text-ink-300 hover:text-ink-500 flex-shrink-0 font-bold"
              onClick={() => setGone(true)}
            >✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const NOTIFS = [
  { icon: '📚', app: 'Nhà Trường',     body: 'Điểm thi lại: 10/10. Bro thật sự không thể bị điểm thấp.', delay: 0.1 },
  { icon: '🍎', app: 'Apple Store',    body: 'iPhone 17 Pro Max Ultra ra mắt. Túi tiền khóc thầm.', delay: 0.3 },
  { icon: '🎂', app: 'Kang',           body: 'Sinh nhật mày rồi đó. Tao làm cái website này từ tối hôm qua. No cap.', delay: 0.5 },
  { icon: '📖', app: 'Oxford English', body: 'Xin lỗi vì đã hết từ mới để dạy bạn. Chúng tôi đang tuyển nhân viên viết thêm.', delay: 0.7 },
]

const CC_ITEMS = [
  { icon: '📶', label: 'WiFi',       key: 'wifi',    defaultOn: true  },
  { icon: '📡', label: 'Bluetooth',  key: 'bt',      defaultOn: true  },
  { icon: '📖', label: 'Study Mode', key: 'study',   defaultOn: true  },
  { icon: '🍎', label: 'Apple Fan',  key: 'apple',   defaultOn: true  },
  { icon: '🇬🇧', label: 'English',   key: 'en',      defaultOn: true  },
  { icon: '🌙', label: 'Dark Mode',  key: 'dark',    defaultOn: false },
]

const MOODS = [
  { e: '🧑‍💻', label: 'Scholar Mode' },
  { e: '🍎',  label: 'Apple Fan' },
  { e: '🏆',  label: 'Champion' },
  { e: '📚',  label: 'Bookworm' },
  { e: '🌟',  label: 'Top Student' },
  { e: '🎉',  label: 'Birthday Boy' },
]

export default function iOS26Card() {
  const titleRef = useRef(null)
  const isInView = useInView(titleRef, { once: true })
  const [toggles, setToggles] = useState(() =>
    Object.fromEntries(CC_ITEMS.map(i => [i.key, i.defaultOn]))
  )
  const [mood, setMood] = useState(5)

  const toggle = (key) => {
    if (key === 'study') return // cannot disable, lol
    setToggles(p => ({ ...p, [key]: !p[key] }))
  }

  return (
    <section className="section-gap px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div ref={titleRef} className="text-center mb-16">
        <motion.span
          className="tag mb-4 inline-flex"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          🍎 iOS 26 · Chỉnh Edition
        </motion.span>
        <motion.h2
          className="display-section mt-5"
          style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          Introducing <em className="text-accent">Chỉnh OS 17.</em><br />
          <span className="font-nunito font-normal text-ink-400 not-italic"
            style={{ fontSize: '0.45em', letterSpacing: '0' }}>
            The most advanced human OS. Available since 08.05.2009.
          </span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Notifications */}
        <div>
          <p className="font-playfair font-bold text-ink-900 text-xl mb-2">Thông báo hôm nay</p>
          <p className="font-nunito text-ink-400 text-sm mb-5">(nhấn X để đóng từng cái)</p>
          <div className="space-y-3">
            {NOTIFS.map((n, i) => <Notif key={i} {...n} />)}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Control Centre */}
          <motion.div
            className="card p-6"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-playfair font-bold text-ink-900 text-lg mb-4">Control Centre</p>
            <div className="grid grid-cols-3 gap-2.5">
              {CC_ITEMS.map((item) => (
                <motion.button
                  key={item.key}
                  className={`aspect-square rounded-2xl p-3 flex flex-col items-center justify-center gap-1 transition-all ${
                    toggles[item.key]
                      ? 'bg-mint-400 border border-mint-500'
                      : 'card-beige border border-beige-200'
                  }`}
                  onClick={() => toggle(item.key)}
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.04 }}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className={`font-nunito text-[9px] font-bold ${toggles[item.key] ? 'text-white' : 'text-ink-500'}`}>
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </div>
            {!toggles.study &&
              <motion.p className="font-nunito text-xs text-mint-600 mt-3 text-center font-semibold"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                Bro, Study Mode không thể tắt được đâu 😂
              </motion.p>
            }
          </motion.div>

          {/* Mood picker */}
          <motion.div
            className="card p-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <p className="font-playfair font-bold text-ink-900 text-lg mb-1">Mood của Chỉnh hôm nay</p>
            <p className="font-nunito text-ink-400 text-xs mb-4">Bấm chọn:</p>

            <motion.div
              className="card-mint rounded-3xl p-5 mb-4 flex items-center justify-center"
              key={mood}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 18 }}
            >
              <span style={{ fontSize: '3.5rem' }}>{MOODS[mood].e}</span>
            </motion.div>

            <motion.p
              className="text-center font-playfair font-bold text-mint-600 text-lg mb-4"
              key={`lbl-${mood}`}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {MOODS[mood].label}
            </motion.p>

            <div className="grid grid-cols-6 gap-2">
              {MOODS.map((m, i) => (
                <motion.button
                  key={i}
                  className={`aspect-square rounded-xl flex items-center justify-center text-xl transition-all ${
                    mood === i ? 'card-mint border border-mint-300' : 'bg-cream-100 hover:bg-cream-200'
                  }`}
                  onClick={() => setMood(i)}
                  whileTap={{ scale: 0.85 }}
                >
                  {m.e}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Terminal mockup — casual vibes */}
      <motion.div
        className="mt-10 card overflow-hidden"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center px-5 py-3 border-b border-mint-100 bg-cream-50 gap-3">
          <div className="flex gap-1.5">
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => (
              <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
            ))}
          </div>
          <p className="font-nunito text-xs text-ink-400 mx-auto">
            <strong className="text-ink-700">chỉnh@macbook</strong> — happy-birthday
          </p>
        </div>
        <div className="p-6 font-mono text-sm space-y-2 bg-ink-900">
          <p className="text-mint-400">$ chỉnh --status</p>
          <p className="text-cream-100">Chỉnh v17.0.0 — Status: <span className="text-mint-300">THRIVING ✓</span></p>
          <p className="text-ink-300">Age: 17  |  GPA: 9.7  |  English: NATIVE+  |  Apple Fan: CERTIFIED</p>
          <p className="text-mint-400">$ chỉnh --birthday</p>
          <p className="text-cream-100">
            🎉 Happy 17th, Chỉnh! Running on{' '}
            <span className="text-mint-300">ChỉnhOS 17.0</span>
            {' '}— codename: "Still Taller Than Yesterday"
          </p>
          <p className="text-ink-300">New features: +1 năm khôn hơn, Apple obsession vẫn y chang, vocab vẫn expanding...</p>
          <p className="text-mint-400">
            ${' '}
            <motion.span
              className="inline-block w-2 h-4 bg-mint-400 align-middle"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </p>
        </div>
      </motion.div>
    </section>
  )
}
