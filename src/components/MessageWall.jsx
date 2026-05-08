import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const MESSAGES = [
  {
    from: 'Khang',
    role: 'Tác giả website này',
    text: `"Ê Chỉnh, Anh làm cái trang này để chúc m sinh nhật theo cách không ai làm. Không phải vì tao rảnh — mà vì mày xứng đáng được nhận. Happy 17th"`,
    color: 'card-mint',
    border: 'border-mint-200',
  },
  {
    from: 'Giáo viên chủ nhiệm',
    role: 'Người bị Chỉnh vượt mặt mỗi kỳ',
    text: `"Chỉnh, em là học sinh khiến thầy/cô phải tự hỏi: mình có xứng đáng đứng trên bục giảng không? Sinh nhật vui nhé. Và please ngừng raise hand trước khi thầy/cô hỏi xong câu."`,
    color: 'card',
    border: 'border-ink-100',
  },
  {
    from: 'Apple Inc.',
    role: 'Unofficial. Rất unofficial.',
    text: `"Dear Chỉnh, we've been watching. The way you talk about our products... it's beautiful. We're offering you the role of Chief Fanboy Officer. Respond in English only, please. We know you can."`,
    color: 'card-beige',
    border: 'border-beige-200',
  },
  {
    from: 'Oxford Dictionary',
    role: 'Đã hết từ để dạy Chỉnh',
    text: `"Chúng tôi đã thêm 'Chỉnh' vào từ điển. Nghĩa: (adj.) Xuất chúng đến mức đáng ngờ. Ví dụ: His score was absolutely Chỉnh. Chúc sinh nhật và xin lỗi vì đã chạy hết từ mới."`,
    color: 'card',
    border: 'border-ink-100',
  },
  {
    from: 'Bạn thân của Chỉnh',
    role: 'Chứng nhân bất đắc dĩ của mọi điểm 10',
    text: `"You're the kind of friend who makes everyone study harder just by existing. Not sure if that's a compliment or a threat. Probably both. Happy Birthday, you absolute menace."`,
    color: 'card-mint',
    border: 'border-mint-200',
  },
  {
    from: 'Vũ trụ',
    role: '13.8 tỷ tuổi, vẫn còn ấn tượng',
    text: `"We have seen galaxies collide and stars explode. And yet, watching Chỉnh ace another exam is somehow still impressive. Happy 17th. Don't stop."`,
    color: 'card-beige',
    border: 'border-beige-200',
  },
]

function MsgCard({ msg, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [liked, setLiked] = useState(false)
  const [likes] = useState(() => Math.floor(Math.random() * 180) + 60)

  return (
    <motion.div
      ref={ref}
      className={`card hover-lift p-6 ${msg.color} border ${msg.border}`}
      initial={{ opacity: 0, y: 28, x: index % 2 === 0 ? -20 : 20 }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ delay: (index % 3) * 0.09, duration: 0.6, ease: 'easeOut' }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="card w-10 h-10 rounded-2xl flex items-center justify-center text-xl flex-shrink-0">
          {msg.avatar}
        </div>
        <div className="flex-1">
          <p className="font-playfair font-bold text-ink-900 text-sm">{msg.from}</p>
          <p className="font-nunito text-ink-400 text-xs">{msg.role}</p>
        </div>
        <span className="text-base">{msg.lang}</span>
      </div>

      {/* Body */}
      <p className="font-nunito text-ink-700 text-sm leading-relaxed italic mb-4">{msg.text}</p>

      {/* Like */}
      <div className="flex items-center gap-2">
        <motion.button
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-nunito font-bold transition-all ${
            liked ? 'bg-mint-100 border border-mint-300 text-mint-600' : 'bg-cream-100 border border-cream-300 text-ink-400'
          }`}
          onClick={() => setLiked(!liked)}
          whileTap={{ scale: 0.88 }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={liked ? 'y' : 'n'}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 500 }}
            >
              {liked ? '💚' : '🤍'}
            </motion.span>
          </AnimatePresence>
          {liked ? likes + 1 : likes}
        </motion.button>
        <span className="font-nunito text-xs text-ink-300">· Hôm nay</span>
      </div>
    </motion.div>
  )
}

export default function MessageWall() {
  const titleRef = useRef(null)
  const isInView = useInView(titleRef, { once: true })

  return (
    <section className="section-gap px-6 max-w-6xl mx-auto">
      <div ref={titleRef} className="text-center mb-16">
        <motion.span
          className="tag mb-4 inline-flex"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          <span className="live-dot" />
          Birthday Wall · 08.05.2026
        </motion.span>
        <motion.h2
          className="display-section mt-5"
          style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          Mọi người nói gì<br />
          <em className="text-accent">về Chỉnh?</em>
        </motion.h2>
        <motion.p
          className="font-nunito text-ink-400 mt-3"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Tất cả đều là thật.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {MESSAGES.map((msg, i) => <MsgCard key={i} msg={msg} index={i} />)}
      </div>
    </section>
  )
}
