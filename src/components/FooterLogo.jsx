import React from 'react'
import { motion } from 'framer-motion'
import iconSvg from './images/icon.svg'
import iconText from './images/icon_text.png'

export default function FooterLogo() {
  return (
    <motion.div
      className="flex flex-col"
      initial={{ opacity: 0.9 }}
      animate={{ opacity: [0.9, 1, 0.9] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="inline-flex items-center whitespace-nowrap gap-[3px]">
        <img src={iconSvg} alt="Hexite icon" className="w-10 h-10 shrink-0 object-contain" />
        <img src={iconText} alt="Hexite" className="h-6 w-auto shrink-0 object-contain" />
      </div>
      <div className="text-sm text-white/70 mt-6">Build the Future</div>
    </motion.div>
  )
}
