import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const IDIOMS = [
  {
    idiom: '"Hit the nail on the head"',
    eng: 'Nói/làm đúng trúng vào vấn đề.',
    vi: 'Chỉnh làm bài thi. Điểm 10. Đúng cả nghĩa bóng lẫn nghĩa đen.',
    color: '#3D9474',
    bg: 'bg-mint-50',
    border: 'border-mint-200',
  },
  {
    idiom: '"Bite off more than you can chew"',
    eng: 'Nhận nhiệm vụ quá sức mình.',
    vi: 'Không apply với Chỉnh. Bro chew hết, còn xin thêm dessert.',
    color: '#567B5A',
    bg: 'bg-sage-50',
    border: 'border-sage-200',
  },
  {
    idiom: '"Burn the midnight oil"',
    eng: 'Làm việc/học thâu đêm.',
    vi: 'Chỉnh burn midnight oil, dawn oil, lunch oil. Mọi loại oil.',
    color: '#7A6040',
    bg: 'bg-beige-50',
    border: 'border-beige-200',
  },
  {
    idiom: '"The ball is in your court"',
    eng: 'Quyết định giờ là của bạn.',
    vi: 'Bạn muốn thi tiếng Anh với Chỉnh không? Ball is NOT in your court. Sorry.',
    color: '#3D9474',
    bg: 'bg-mint-50',
    border: 'border-mint-200',
  },
  {
    idiom: '"Once in a blue moon"',
    eng: 'Rất hiếm khi xảy ra.',
    vi: 'Khi nào Chỉnh bị dưới 9? Once in a blue moon. Hay là: never.',
    color: '#567B5A',
    bg: 'bg-sage-50',
    border: 'border-sage-200',
  },
]

const VOCAB_CARDS = [
  {
    word: 'Prodigious',
    phonetic: '/prəˈdɪdʒəs/',
    meaning: 'Phi thường, xuất chúng',
    example: 'Chỉnh has a prodigious talent for English and making others feel dumb.',
  },
  {
    word: 'Erudite',
    phonetic: '/ˈɛrjʊdaɪt/',
    meaning: 'Uyên bác, học rộng biết nhiều',
    example: 'The erudite student politely corrected the teacher — again.',
  },
  {
    word: 'Indefatigable',
    phonetic: '/ˌɪndɪˈfætɪɡəbəl/',
    meaning: 'Không biết mệt mỏi',
    example: 'His indefatigable pursuit of A+ is both inspiring and slightly terrifying.',
  },
  {
    word: 'Perspicacious',
    phonetic: '/ˌpɜːspɪˈkeɪʃəs/',
    meaning: 'Tinh nhạy, sáng suốt',
    example: 'Being perspicacious, Chỉnh solved the exam before finishing reading it.',
  },
]

function IdiomCard({ item, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      className={`card hover-lift p-5 ${item.bg} border ${item.border}`}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.55, ease: 'easeOut' }}
    >
      <p className="font-playfair font-bold text-ink-900 text-base mb-1">{item.idiom}</p>
      <p className="font-nunito text-xs text-ink-400 mb-3 font-semibold uppercase tracking-wider">{item.eng}</p>
      <p className="font-nunito text-sm text-ink-600 leading-relaxed">
      </p>
    </motion.div>
  )
}

function VocabCard({ card, index }) {
  const [flipped, setFlipped] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      className="relative h-48"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.55 }}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`flip-card-inner w-full h-full relative ${flipped ? 'flipped' : ''}`}
      >
        {/* Front */}
        <div className="flip-front absolute inset-0 card p-5 flex flex-col justify-between">
          <div>
            <span className="tag-beige text-[10px] mb-2 inline-block">nhấn để lật ↩</span>
            <h3 className="font-playfair font-bold text-ink-900 text-xl mt-2">{card.word}</h3>
            <p className="font-mono text-mint-500 text-xs mt-1">{card.phonetic}</p>
          </div>
          <div className="flex items-center justify-between">
            <span className="tag text-[10px]">C2 · Oxford</span>
          </div>
        </div>

        {/* Back */}
        <div className="flip-back absolute inset-0 card-mint p-5 flex flex-col justify-between rounded-[20px] border border-mint-200">
          <div>
            <p className="font-playfair font-bold text-mint-600 text-base mb-2">{card.meaning}</p>
            <p className="font-nunito text-ink-600 text-xs leading-relaxed italic">"{card.example}"</p>
          </div>
          <p className="font-nunito text-xs text-ink-300 italic">— HPBD Chỉnh Dictionary, 2026</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function EnglishSection() {
  const titleRef = useRef(null)
  const isInView = useInView(titleRef, { once: true })

  return (
    <section className="section-gap px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div ref={titleRef} className="text-center mb-16">
        <motion.span
          className="tag mb-4 inline-flex"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          🇬🇧 English Level · Native+
        </motion.span>

        <motion.h2
          className="display-section mt-5"
          style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          Tiếng Anh của Chỉnh hay đến mức<br />
          <em className="text-accent">từ điển ghi chép lại Chỉnh.</em>
        </motion.h2>

        <motion.p
          className="font-nunito text-ink-500 mt-3 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Không phóng đại. Chỉ là sự thật.
        </motion.p>
      </div>

      {/* Idioms */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
        {IDIOMS.map((item, i) => <IdiomCard key={i} item={item} index={i} />)}
      </div>

      {/* Vocab flip cards */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="font-playfair font-bold text-ink-900 text-2xl mb-1">
          Từ Chỉnh biết mà bạn có thể chưa biết.
        </p>
        <p className="font-nunito text-ink-400 text-sm mb-6">
          (Nhấn để lật thẻ).
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {VOCAB_CARDS.map((card, i) => <VocabCard key={i} card={card} index={i} />)}
      </div>

      {/* Quote callout */}
      <motion.div
        className="mt-14 card-beige rounded-3xl p-10 text-center relative overflow-hidden"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="absolute inset-0 stripe-pattern rounded-3xl opacity-50" />
        <p className="font-playfair font-bold text-ink-900 text-2xl md:text-3xl mb-3 relative italic">
          "The limits of my language mean the limits of my world."
        </p>
        <p className="font-nunito text-ink-400 text-sm relative">
          — Wittgenstein. Được Chỉnh quote thường xuyên hơn mức cần thiết —
        </p>
      </motion.div>
    </section>
  )
}
