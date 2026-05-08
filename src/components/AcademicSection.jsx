import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function AnimCounter({ target, suffix = '', prefix = '' }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    const duration = 1400
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(2, -10 * p)
      setVal(Math.floor(ease * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [isInView, target])

  return <span ref={ref}>{prefix}{val}{suffix}</span>
}

function GradeBar({ subject, grade, delay, note }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const pct = (grade / 10) * 100

  return (
    <motion.div
      ref={ref}
      className="mb-5"
      initial={{ opacity: 0, y: 8 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-1.5">
        <div className="flex items-center gap-2">
          <span className="font-nunito text-sm text-ink-700 font-semibold">{subject}</span>
          {note && <span className="font-nunito text-[10px] text-ink-400 italic">{note}</span>}
        </div>
        <span
          className="font-playfair font-bold text-sm"
          style={{ color: grade >= 9.5 ? '#3D9474' : '#7A6040' }}
        >
          {grade.toFixed(1)}<span className="text-ink-300">/10</span>
        </span>
      </div>
      <div className="h-2.5 bg-mint-100 rounded-full overflow-hidden">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${pct}%` } : {}}
          transition={{ delay: delay + 0.15, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>
    </motion.div>
  )
}

const GRADES = [
  { subject: 'Tiếng Anh',     grade: 10,  note: '(dĩ nhiên)' },
  { subject: 'Toán',          grade: 9.5, note: '' },
  { subject: 'Văn',           grade: 9.0, note: '' },
  { subject: 'Vật lý',        grade: 9.5, note: '' },
  { subject: 'Hóa',           grade: 9.0, note: '' },
  { subject: 'Lịch sử',       grade: 8.8, note: '' },
  { subject: 'Môn Khiêm Tốn', grade: 3.5, note: '(điểm thật nhất)' },
]

const ACHIEVEMENTS = [
  { icon: '🏆', title: 'Học Sinh Xuất Sắc', sub: '17 năm liên tiếp, kể từ hồi mẫu giáo.', badge: 'All time' },
  { icon: '📜', title: 'IELTS Band Kịch Đỉnh', sub: 'Điểm cao đến mức thầy chấm thi phải tra lại từ điển.', badge: 'Top 1%' },
  { icon: '🍎', title: 'Apple Fanboy Cấp Độ MAX', sub: 'Tự phong. Không ai phản đối. Mà cũng không dám.', badge: 'Self-certified' },
  { icon: '🎯', title: 'Số 1 Trong Lớp', sub: 'Giơ tay phản đối đi nếu sai. Yeah, thought so.', badge: 'Unanimous' },
]

const LEADERBOARD = [
  { rank: 1,  name: 'Chỉnh',          score: '10.0', note: 'Không bàn cãi' },
  { rank: 2,  name: 'Chỉnh lúc mệt',  score: '9.8',  note: 'Vẫn top' },
  { rank: 3,  name: 'Mấy bạn còn lại',score: '8.5', note: '...' },
  { rank: 99, name: 'Người bình thường', score: '6.9', note: '...' },
]

export default function AcademicSection() {
  const titleRef = useRef(null)
  const isInView = useInView(titleRef, { once: true, margin: '-60px' })

  return (
    <section className="section-gap px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div ref={titleRef} className="text-center mb-16">
        <motion.span
          className="tag mb-4 inline-flex"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          <span className="live-dot" />
          Học bạ · Từ hồi học mẫu giáo
        </motion.span>
        <motion.h2
          className="display-section mt-5"
          style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          Straight A's.<br />
          <em className="text-accent">Mọi kỳ. Mọi môn. Cứ thế.</em>
        </motion.h2>
        <motion.p
          className="font-nunito text-ink-500 mt-3"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Curve không uốn theo Chỉnh. Chỉnh là cái curve.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
        {/* GPA Dashboard */}
        <motion.div
          className="card p-8"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="font-nunito text-xs text-ink-400 uppercase tracking-wider font-bold mb-1">Điểm trung bình</p>
              <p className="font-playfair font-bold text-ink-900 text-xl">Performance Dashboard</p>
            </div>
            <motion.div
              className="text-right"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <p className="font-playfair font-bold text-mint-500" style={{ fontSize: '3.5rem', lineHeight: 1 }}>
                <AnimCounter target={9} suffix=".7" />
              </p>
              <p className="font-nunito text-xs text-ink-400">GPA / 10.0</p>
            </motion.div>
          </div>

          {GRADES.map((g, i) => (
            <GradeBar key={i} {...g} delay={i * 0.07} />
          ))}

          <p className="font-nunito text-[11px] text-ink-300 mt-3 text-center italic">
            *Điểm môn Khiêm Tốn được xác nhận bởi toàn bộ giáo viên chủ nhiệm.
          </p>
        </motion.div>

        {/* Achievements */}
        <div className="flex flex-col gap-3">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={i}
              className="card hover-lift p-5 flex items-center gap-4"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09, duration: 0.55 }}
            >
              <div className="card-mint w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                {a.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-playfair font-bold text-ink-900 text-sm leading-tight">{a.title}</p>
                <p className="font-nunito text-ink-500 text-xs mt-0.5 leading-snug">{a.sub}</p>
              </div>
              <span className="tag text-[10px] flex-shrink-0">{a.badge}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Leaderboard */}
      <motion.div
        className="card p-8"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <p className="font-playfair font-bold text-ink-900 text-xl">Bảng Xếp Hạng Lớp</p>
          <span className="tag"><span className="live-dot" />Live</span>
        </div>

        <div className="space-y-3">
          {LEADERBOARD.map((e, i) => (
            <motion.div
              key={i}
              className={`flex items-center gap-4 p-4 rounded-2xl ${
                e.rank === 1 ? 'card-mint border border-mint-200' : 'bg-cream-50 border border-cream-200'
              }`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <span className="font-mono font-bold text-sm w-7 text-center"
                style={{ color: e.rank === 1 ? '#3D9474' : '#B8B2A6' }}>
                #{e.rank}
              </span>
              <span className="text-lg">{e.badge}</span>
              <span className="font-playfair font-bold text-ink-900 flex-1">{e.name}</span>
              <span className="font-nunito text-ink-400 text-xs flex-1 hidden md:block italic">{e.note}</span>
              <span className="font-playfair font-bold text-sm" style={{ color: '#3D9474' }}>{e.score}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Callout */}
      <motion.div
        className="mt-8 card-beige rounded-3xl p-6 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <p className="font-nunito text-ink-600">
          Chỉnh không học để đạt điểm cao.{' '}
          <strong className="text-ink-900">Điểm cao học để được Chỉnh đạt.</strong>{' '}
          <span className="text-ink-400">— Triết học Chỉnh, chương 17, trang 1.</span>
        </p>
      </motion.div>
    </section>
  )
}
