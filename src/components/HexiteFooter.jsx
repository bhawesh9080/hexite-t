import { useState, useEffect, useRef, Suspense } from 'react'
import { motion, useInView } from 'framer-motion'
import Spline from '@splinetool/react-spline'
import FooterLogo from './FooterLogo'
import FooterLinks from './FooterLinks'
import SocialIcons from './SocialIcons'

export default function HexiteFooter() {
  const [isDesktop, setIsDesktop] = useState(false)
  const [splineLoaded, setSplineLoaded] = useState(false)
  const footerRef = useRef(null)
  const isFooterInView = useInView(footerRef, { once: true, amount: 0.1 })

  // Once both conditions are met, mark spline as loaded permanently
  const shouldMount = isDesktop && isFooterInView
  useEffect(() => {
    if (shouldMount && !splineLoaded) {
      setSplineLoaded(true)
    }
  }, [shouldMount, splineLoaded])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')

    const updateVisibility = () => {
      setIsDesktop(mediaQuery.matches)
    }

    updateVisibility()

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateVisibility)
      return () => mediaQuery.removeEventListener('change', updateVisibility)
    }

    mediaQuery.addListener(updateVisibility)
    return () => mediaQuery.removeListener(updateVisibility)
  }, [])

  return (
    <motion.footer
      ref={footerRef}
      id="contact"
      className="relative overflow-hidden bg-[#0b0b0f]/35 text-white backdrop-blur-xl"
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0, ease: 'easeOut' }}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 relative lg:pr-[28rem] xl:pr-[15rem]">
        <div className="bg-white/3 backdrop-blur-xl rounded-2xl pt-8 pr-8 pb-12 pl-12 md:pt-12 md:pr-12 md:pb-16 md:pl-16 flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="flex-1">
            <FooterLogo />
            <div className="mt-8 text-base md:text-lg text-white/60">Launching 2026</div>
          </div>

          <div className="flex-1 md:flex md:flex-col md:items-end md:justify-start">
            <div className="md:mr-0">
              <FooterLinks />
            </div>
            <div className="mt-24 md:mt-24">
              <SocialIcons />
            </div>
          </div>
        </div>

        <div
          aria-hidden
          className="hidden lg:block absolute -right-80 xl:-right-96 2xl:-right-[24rem] top-1/2 -translate-y-1/2 w-[360px] h-[320px] xl:w-[650px] xl:h-[380px] 2xl:w-[600px] 2xl:h-[430px]"
        >
          {splineLoaded && (
            <div
              className="w-full h-full"
              style={{
                visibility: isDesktop ? 'visible' : 'hidden',
                opacity: isDesktop ? 1 : 0,
              }}
            >
              <Suspense fallback={<div className="w-full h-full animate-pulse bg-white/5 rounded-full blur-3xl" />}>
                <Spline
                  scene="https://prod.spline.design/kWMFs1Oox9Cg5eI4/scene.splinecode"
                  style={{ width: "130%", height: "100%" }}
                />
              </Suspense>
            </div>
          )}
        </div>

        <div className="h-px my-8 bg-white/15" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between text-sm text-white/60 gap-4">
          <div>© 2026 Hexite. All rights reserved.</div>
          <div>
            <a href="mailto:hexite8@gmail.com" className="text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 rounded-md px-1">hexite8@gmail.com</a>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}

