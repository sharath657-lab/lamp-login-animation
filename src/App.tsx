import { useState } from 'react'
import { motion } from 'framer-motion'
import Lamp from './components/Lamp'
import LoginCard from './components/LoginCard'

function App() {
  const [isLampOn, setIsLampOn] = useState(false)

  return (
    <main className={`room ${isLampOn ? 'lamp-is-on' : ''}`}>
      <div className="room-noise" aria-hidden="true" />
      <div className="wall-glow" aria-hidden="true" />
      <div className="floor-line" aria-hidden="true" />

      <motion.div
        className="brand"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25 }}
      >
        <span className="brand-mark" aria-hidden="true" />
        NOCTURNE
      </motion.div>

      <section className="scene" aria-label="Lamp controlled login">
        <motion.div
          className="lamp-stage"
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Lamp isOn={isLampOn} onToggle={() => setIsLampOn((on) => !on)} />
        </motion.div>

        <div className="login-stage">
          <div className="login-ambient" aria-hidden="true" />
          <LoginCard key={isLampOn ? 'lit' : 'dark'} isVisible={isLampOn} />
        </div>
      </section>

      <motion.p
        className="footer-note"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        A quiet place for bright ideas.
      </motion.p>
    </main>
  )
}

export default App
