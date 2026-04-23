import React from 'react'
import { motion } from 'framer-motion'
const ThankYou = () => {
  return (
    <div className='flex items-center justify-center flex-col h-screen'>
          <motion.h1
          className="text-2xl font-bold tracking-wider"
          style={{
            fontFamily: "Instrument Serif, serif",
            color: "#D9B438",
          }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-sm">HU </span>GOLDEN VISA
        </motion.h1>
        <motion.p
          className="text-xl mb-12 text-gray-300 max-w-2xl mx-auto text-center mt-10"
          style={{
            fontFamily: "Inter, sans-serif",
            letterSpacing: "-0.02em",
          }}
        >
          Your Form has been submitted successfully. Our Team will contact you within 24 hours.
        </motion.p>
    </div>
  )
}

export default ThankYou