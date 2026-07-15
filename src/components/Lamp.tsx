import { motion, useAnimation } from 'framer-motion'

type LampProps = {
  isOn: boolean
  onToggle: () => void
}

function Lamp({ isOn, onToggle }: LampProps) {
  const chainControls = useAnimation()
  const knobControls = useAnimation()

  const handlePull = () => {
    onToggle()
    void chainControls.start({
      y: [0, 13, 5, 0],
      rotate: [0, 7, -5, 3, -1, 0],
      transition: { duration: 0.82, times: [0, 0.14, 0.34, 0.55, 0.76, 1], ease: 'easeOut' },
    })
    void knobControls.start({
      rotate: [0, -10, 9, -5, 2, 0],
      scaleY: [1, 1.06, 0.98, 1.02, 1, 1],
      transition: { duration: 0.88, ease: 'easeOut' },
    })
  }

  return (
    <div className="lamp-wrap">
      <motion.div
        className="light-rig"
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isOn ? 1 : 0,
          scaleY: isOn ? 1 : 0.08,
          scaleX: isOn ? 1 : 0.16,
        }}
        transition={{
          duration: isOn ? 0.82 : 0.38,
          delay: isOn ? 0.1 : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <svg className="light-beam-svg" viewBox="0 0 820 480" preserveAspectRatio="none">
          <defs>
            <linearGradient id="beamWideGradient" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0" stopColor="#ffe8ad" stopOpacity="0.34" />
              <stop offset="0.28" stopColor="#ffd17e" stopOpacity="0.16" />
              <stop offset="0.7" stopColor="#e6a94c" stopOpacity="0.055" />
              <stop offset="1" stopColor="#c98525" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beamInnerGradient" x1="0" y1="0" x2="0.94" y2="1">
              <stop offset="0" stopColor="#fff0c7" stopOpacity="0.42" />
              <stop offset="0.3" stopColor="#ffd58c" stopOpacity="0.17" />
              <stop offset="0.78" stopColor="#d99836" stopOpacity="0.025" />
              <stop offset="1" stopColor="#d99836" stopOpacity="0" />
            </linearGradient>
            <filter id="beamWideBlur" x="-20%" y="-20%" width="145%" height="150%">
              <feGaussianBlur stdDeviation="23" />
            </filter>
            <filter id="beamInnerBlur" x="-20%" y="-20%" width="145%" height="150%">
              <feGaussianBlur stdDeviation="11" />
            </filter>
            <filter id="dustBlur" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="1.5" />
            </filter>
          </defs>
          <path
            className="beam-volume beam-volume-wide"
            d="M 0 0 C 132 112 340 230 812 382 C 724 455 446 509 160 468 C 91 356 37 198 0 0 Z"
            fill="url(#beamWideGradient)"
            filter="url(#beamWideBlur)"
          />
          <path
            className="beam-volume beam-volume-inner"
            d="M 0 0 C 118 122 292 238 670 354 C 570 417 354 458 170 420 C 91 305 38 161 0 0 Z"
            fill="url(#beamInnerGradient)"
            filter="url(#beamInnerBlur)"
          />
          <g className="light-dust" fill="#ffe7b0" filter="url(#dustBlur)">
            <circle className="dust-mote dust-one" cx="168" cy="207" r="2.2" />
            <circle className="dust-mote dust-two" cx="258" cy="284" r="1.6" />
            <circle className="dust-mote dust-three" cx="372" cy="309" r="2" />
            <circle className="dust-mote dust-four" cx="475" cy="371" r="1.4" />
            <circle className="dust-mote dust-five" cx="312" cy="358" r="1.2" />
          </g>
        </svg>
        <span className="light-aperture-glow" />
      </motion.div>

      <motion.div
        className="floor-glow"
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isOn ? 1 : 0, scaleX: isOn ? 1 : 0.35, scaleY: isOn ? 1 : 0.7 }}
        transition={{ duration: isOn ? 0.9 : 0.35, delay: isOn ? 0.22 : 0, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="lamp-fixture">
        <div className="lamp-shade">
          <div className="shade-rim" />
          <motion.div
            className="lamp-bulb"
            animate={{ opacity: isOn ? 1 : 0.13, scale: isOn ? 1.12 : 0.96 }}
            transition={{ duration: isOn ? 0.24 : 0.3, delay: isOn ? 0 : 0.16, ease: 'easeOut' }}
          />
        </div>

        <div className="lamp-neck" />
        <div className="lamp-pole" />
        <div className="lamp-base" />

        <motion.button
          type="button"
          className="pull-chain"
          aria-label={isOn ? 'Turn lamp off' : 'Pull the string to turn on the lamp'}
          aria-pressed={isOn}
          onClick={handlePull}
          whileHover={{ scale: 1.035 }}
          whileTap={{ scale: 0.98 }}
          animate={chainControls}
        >
          <span className="chain-line" />
          <motion.span className="chain-pull" animate={knobControls} />
        </motion.button>
      </div>

      <motion.div
        className="lamp-hint"
        animate={{ opacity: isOn ? 0.55 : 1, y: isOn ? 3 : 0 }}
        transition={{ duration: 0.35 }}
      >
        <span className="hint-line" />
        <p>{isOn ? 'Pull again to dim the room' : 'Pull the string to login'}</p>
      </motion.div>
    </div>
  )
}

export default Lamp
