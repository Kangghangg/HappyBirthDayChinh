import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

// Loading checklist — tone bạn bè, lầy nhẹ
const CHECK_ITEMS = [
  { text: 'Đang chuẩn bị mấy thứ hay ho cho Chỉnh', done: false },
  { text: 'Tất cả sự lầy của Chỉnh... đã load xong 100%', done: false },
  { text: 'Học bá? ✓  (như hàng xóm thấy là bình thường)', done: false },
  { text: 'Cuồng Apple? ✓', done: false },
  { text: 'Tiếng Anh accent hơn người Anh? ✓', done: false },
  { text: 'Khiêm tốn?  ...vẫn đang load...', done: false },
  { text: 'Mở ra đi bro ', done: false },
]

function LoadingScreen() {
  const [checkedCount, setCheckedCount] = useState(0)
  const [typedText, setTypedText]       = useState('')
  const [typing, setTyping]             = useState(true)

  useEffect(() => {
    if (checkedCount >= CHECK_ITEMS.length) return
    const line = CHECK_ITEMS[checkedCount].text
    let idx = 0
    setTypedText('')
    setTyping(true)

    const t = setInterval(() => {
      if (idx <= line.length) {
        setTypedText(line.slice(0, idx))
        idx++
      } else {
        clearInterval(t)
        setTyping(false)
        setTimeout(() => setCheckedCount(c => c + 1), checkedCount === CHECK_ITEMS.length - 1 ? 600 : 250)
      }
    }, 22)

    return () => clearInterval(t)
  }, [checkedCount])

  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center px-6">
      {/* Dot pattern background */}
      <div className="absolute inset-0 dot-pattern opacity-60" />

      <motion.div
        className="relative card max-w-lg w-full p-8"
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Decorative corner */}
        <div className="absolute top-4 right-4 text-2xl animate-sway">🍃</div>

        <div className="flex items-center gap-2 mb-6">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-mint-400" />
          <span className="ml-2 font-nunito text-xs text-ink-400 font-semibold">
            loading_chỉnh.txt
          </span>
        </div>

        <div className="space-y-3 min-h-[220px]">
          {CHECK_ITEMS.slice(0, checkedCount).map((item, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-2.5"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-5 h-5 rounded-full bg-mint-100 border-2 border-mint-400 flex items-center justify-center flex-shrink-0 mt-0.5"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <span className="text-[10px]">✓</span>
              </motion.div>
              <p className="font-nunito text-sm text-ink-700 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}

          {checkedCount < CHECK_ITEMS.length && (
            <div className="flex items-start gap-2.5">
              <div className="w-5 h-5 rounded-full border-2 border-mint-300 flex-shrink-0 mt-0.5">
                <motion.div
                  className="w-full h-full rounded-full bg-mint-200"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              </div>
              <p className="font-nunito text-sm text-ink-500 leading-relaxed">
                {typedText}
                {typing && (
                  <motion.span
                    className="inline-block w-[2px] h-3.5 bg-mint-500 ml-0.5 align-middle"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                )}
              </p>
            </div>
          )}
        </div>

        {checkedCount >= CHECK_ITEMS.length && (
          <motion.div
            className="mt-4 pt-4 border-t border-mint-100 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="font-nunito text-xs text-ink-400">Xong rồi, kéo xuống xem nha 👇</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const [showMain, setShowMain]       = useState(false)
  const [loadDone, setLoadDone]       = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const y       = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  // Sau khi loading screen chạy xong (khoảng 7 dòng × ~400ms + typing) → show main
  useEffect(() => {
    const total = CHECK_ITEMS.reduce((acc, item) => acc + item.text.length * 22 + 250, 0) + 1200
    const t = setTimeout(() => {
      setLoadDone(true)
      setTimeout(() => setShowMain(true), 600)
    }, Math.min(total, 9000))
    return () => clearTimeout(t)
  }, [])

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-cream-50">
      {/* Background blobs (pastel, light) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #D6F0E5 0%, transparent 70%)' }} />
        <div className="absolute bottom-10 left-0 w-96 h-96 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F5EDDB 0%, transparent 70%)' }} />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #AADECA 0%, transparent 70%)' }} />
      </div>

      <AnimatePresence mode="wait">
        {!loadDone ? (
          <motion.div key="loading" exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.6 } }}>
            <LoadingScreen />
          </motion.div>
        ) : showMain ? (
          <motion.div
            key="main"
            className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6"
            style={{ y, opacity }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Date tag */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="tag">
                <span className="live-dot" />
                08 tháng 05, 2009 — 08 tháng 05, 2026
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              className="display-hero mb-5"
              style={{ fontSize: 'clamp(3.2rem, 11vw, 8.5rem)' }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.85 }}
            >
              Happy{' '}
              <span
                className="italic"
                style={{
                  background: 'linear-gradient(135deg, #3D9474, #7DC9AD)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Birthday,
              </span>
              <br />
              <motion.span
                className="inline-block"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                Chỉnh.
              </motion.span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              className="font-nunito text-ink-500 text-lg md:text-xl mb-12 leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              17 tuổi rồi đó bro. Vẫn học giỏi vô đối, vẫn cuồng
              Apple hết tiền,{' '}
              <em className="text-mint-500 not-italic font-bold">vẫn ngầu như mọi khi.</em>
            </motion.p>

            {/* Scroll indicator */}
            <motion.div
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <span className="font-nunito text-xs text-ink-300 uppercase tracking-widest">
                kéo xuống xem nè
              </span>
              <motion.div
                className="w-6 h-9 rounded-full border-2 border-mint-300 flex items-start justify-center pt-1.5"
              >
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-mint-400"
                  animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
