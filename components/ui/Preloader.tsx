'use client'

import { useEffect } from 'react'

export default function Preloader() {
  useEffect(() => {
    const preloader = document.getElementById('preloader')
    if (sessionStorage.getItem('visited_preloader')) {
      if (preloader) preloader.style.display = 'none'
      return
    }

    // Set visited tag in sessionStorage
    sessionStorage.setItem('visited_preloader', 'true')

    // Unlock scrolling and hide preloader after animation completes (1.5s total)
    const timer = setTimeout(() => {
      document.documentElement.style.overflow = ''
      if (preloader) preloader.style.display = 'none'
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Preloader Markup */}
      <div id="preloader" className="preloader-overlay">
        <div className="preloader-text">Hi there.</div>
      </div>

      {/* Inline blocking script to instantly hide preloader if already visited in this session */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              try {
                if (sessionStorage.getItem('visited_preloader')) {
                  var p = document.getElementById('preloader');
                  if (p) p.style.display = 'none';
                } else {
                  document.documentElement.style.overflow = 'hidden';
                }
              } catch (e) {}
            })();
          `,
        }}
      />
    </>
  )
}
