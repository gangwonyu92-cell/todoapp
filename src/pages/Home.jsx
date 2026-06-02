import React, { useEffect, useRef, useState } from 'react'

export default function Home() {
  const scrollRef = useRef(null)
  const [fadeIn, setFadeIn] = useState(false)

  useEffect(() => {
    // Atmospheric Fade-in for sections
    setFadeIn(true)

    // Touch/drag scroll interaction for urgent items
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let isDown = false
    let startX
    let scrollLeft

    const handleMouseDown = (e) => {
      isDown = true
      startX = e.pageX - scrollContainer.offsetLeft
      scrollLeft = scrollContainer.scrollLeft
    }

    const handleMouseLeave = () => {
      isDown = false
    }

    const handleMouseUp = () => {
      isDown = false
    }

    const handleMouseMove = (e) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - scrollContainer.offsetLeft
      const walk = (x - startX) * 2
      scrollContainer.scrollLeft = scrollLeft - walk
    }

    scrollContainer.addEventListener('mousedown', handleMouseDown)
    scrollContainer.addEventListener('mouseleave', handleMouseLeave)
    scrollContainer.addEventListener('mouseup', handleMouseUp)
    scrollContainer.addEventListener('mousemove', handleMouseMove)

    return () => {
      scrollContainer.removeEventListener('mousedown', handleMouseDown)
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave)
      scrollContainer.removeEventListener('mouseup', handleMouseUp)
      scrollContainer.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <main className={`px-margin-mobile space-y-lg mt-sm pb-32 transition-all duration-700 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'}`}>
      {/* Welcome Section */}
      <section className="transition-all duration-500">
        <h2 className="font-headline-xl text-headline-xl text-on-surface leading-tight">Hello, Stitch!</h2>
        <p className="text-on-surface-variant text-body-lg">What's for dinner today?</p>
      </section>

      {/* Quick Stats Bento-lite Grid */}
      <section className="grid grid-cols-2 gap-sm transition-all duration-500 delay-75">
        <div className="bg-surface-container-lowest p-md rounded-xl shadow-[0_4px_20px_0_rgba(0,0,0,0.05)] border-l-4 border-primary">
          <p className="text-on-surface-variant text-label-sm uppercase">Total Items</p>
          <p className="font-headline-lg text-headline-lg text-on-surface mt-xs">42</p>
        </div>
        <div className="bg-surface-container-lowest p-md rounded-xl shadow-[0_4px_20px_0_rgba(0,0,0,0.05)] border-l-4 border-secondary">
          <p className="text-on-surface-variant text-label-sm uppercase">Saved</p>
          <p className="font-headline-lg text-headline-lg text-on-surface mt-xs">18</p>
        </div>
        <div className="col-span-2 bg-primary-container/10 p-md rounded-xl flex items-center justify-between border-l-4 border-error">
          <div>
            <p className="text-on-surface-variant text-label-sm uppercase">Expiring Soon</p>
            <p className="font-headline-lg text-headline-lg text-error mt-xs">5 Items</p>
          </div>
          <span className="material-symbols-outlined text-error text-4xl" data-icon="warning">warning</span>
        </div>
      </section>

      {/* Urgent Items Section */}
      <section className="space-y-sm transition-all duration-500 delay-150">
        <div className="flex justify-between items-end">
          <h3 className="font-title-md text-title-md text-on-surface">Urgent Items</h3>
          <button className="text-primary font-label-bold text-label-sm">View All</button>
        </div>
        <div
          ref={scrollRef}
          className="flex gap-md overflow-x-auto hide-scrollbar pb-xs -mx-margin-mobile px-margin-mobile cursor-grab active:cursor-grabbing"
        >
          {/* Milk */}
          <div className="flex-shrink-0 w-36 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden">
            <div className="h-24 bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                alt="Milk"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwlsMqXgqgxMlLLts4iTaOTpW5r3Jf3JLIoOSMZSXMzMbMJJFJ47tphQq9lXMMnZYVwaz7uIhfQKQYwuTXWt1Qx47n1aOBOFnK_Xs2xnQnSgso4srrpQPa4LfN2NudglMsMSCs2VEz_-TtT4qj7eCs10O3dX-bIC_DxPf_BicUmx84eEWBX7daKXvgk8cwRncf2tfrW1rJD2t5iJerZ09ONVijq1GZJ12-zH1Y0wX_UR2KhWs4J8oqA5CkiioEbVXNGYa8ScutEJRC"
              />
            </div>
            <div className="p-sm relative">
              <span className="absolute -top-3 right-sm bg-error text-white text-[10px] px-2 py-0.5 rounded-full font-bold">URGENT</span>
              <p className="font-label-bold text-on-surface">Milk</p>
              <p className="text-error text-label-sm">1 day left</p>
            </div>
          </div>

          {/* Spinach */}
          <div className="flex-shrink-0 w-36 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden">
            <div className="h-24 bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                alt="Spinach"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4eNVil4yK3NaqHDx2JvWufU2XQRG4MOXpSEZdE5LeadPCHnQ9W8T2eJrjUXquWxG48pgPRA_YhbtEqO1we5OImBEs2kmtP7W_8R77ctOA6ILhaU6iVk-WWdOKB2jR3TcLDuJiOKInunsBLPpMs03BVQs0SU5-DAAUnjg0yh0wQft6iLewRLUSgZr1p0axoFVV1T3c_qDiKXP1Qo_h3HarGAry1Gh8T9YUN_aXeYyR7uXyR37D0dSRvt8EfQhh9H30eihWBI7uw96b"
              />
            </div>
            <div className="p-sm relative">
              <span className="absolute -top-3 right-sm bg-error text-white text-[10px] px-2 py-0.5 rounded-full font-bold">URGENT</span>
              <p className="font-label-bold text-on-surface">Spinach</p>
              <p className="text-error text-label-sm">1 day left</p>
            </div>
          </div>

          {/* Tofu */}
          <div className="flex-shrink-0 w-36 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden">
            <div className="h-24 bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                alt="Tofu"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXXydUFqgc18EjHY3DDeiOgJi7tcbUMrLvIboPeCJqnv7XBhBsZ9rHTjBTjwhWy8A63etf1QRa8GjnLP545tWiIofUvJJ_7n-gn0bzHJyMBKtqfkTtfFxYGe_qVt9FPIKiC8e7E-HmCiZlLIcut1FxagHN5xtJuBLDCVmN-r6eSZHu_JLnwyBsdKZ3NN3BJ0ARL777R3mXNaR1aQWKtv0X3etBYbR2zNGv9emmUOzsiU8IFPCvDpAF2bQLHifH83is1LXlkWSdXcxG"
              />
            </div>
            <div className="p-sm relative">
              <span class="absolute -top-3 right-sm bg-error text-white text-[10px] px-2 py-0.5 rounded-full font-bold">URGENT</span>
              <p className="font-label-bold text-on-surface">Tofu</p>
              <p className="text-error text-label-sm">2 days left</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Recommendation Banner */}
      <section className="relative rounded-2xl overflow-hidden h-56 group shadow-xl transition-all duration-500 delay-225">
        <img
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          alt="Salmon Dish"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD73MIz9VyAtx1pu5U5vdshPRFnaMJtn4KmkvjKhDbH0kaFheRkAqCQDaRnesTiX0Ch5OhTmA-csxp5xC2wmHIHahKiZslQrek-g6Ea7FvcR_FBdIXyYNNOUqAmv4oKT6D3TSTOKl8huBDwTKXJaT3MnuqBpyNh6ByvBuuHCwUBHBQmQ5P6jDTllisstDNHJ4uVAh9JyG8-ydnn41BRkX9lqZzRrzwU-U2cjBLk5oI0b2x9NzNXVaoMIbMrYpErBcGb_WyiE-WsOJX3"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-on-background/90 via-on-background/40 to-transparent"></div>
        <div className="absolute inset-0 p-lg flex flex-col justify-end">
          <div className="flex items-center gap-xs mb-xs">
            <div className="bg-secondary-container/90 px-xs py-1 rounded-full flex items-center gap-1 glass-card">
              <span className="material-symbols-outlined text-on-secondary-container text-sm" data-icon="auto_awesome" style={{ fontVariationSettings: "'FILL' 1" }}>
                auto_awesome
              </span>
              <span className="text-[10px] font-bold text-on-secondary-container uppercase tracking-wider">AI Suggestion</span>
            </div>
          </div>
          <h4 className="font-headline-lg text-headline-lg text-white mb-xs">Creamy Spinach &amp; Salmon</h4>
          <div className="flex justify-between items-center">
            <p className="text-white/80 text-body-md">Uses 3 expiring items</p>
            <button className="bg-primary text-white font-label-bold text-label-sm px-md py-sm rounded-full active:scale-95 transition-transform shadow-lg">
              Cook Now
            </button>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="space-y-sm transition-all duration-500 delay-300">
        <h3 className="font-title-md text-title-md text-on-surface">Recent Activity</h3>
        <div className="space-y-xs">
          <div className="flex items-center gap-md p-sm bg-surface-container-low rounded-xl">
            <div className="w-12 h-12 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
            </div>
            <div className="flex-1">
              <p className="font-label-bold text-on-surface">Added 12 new items</p>
              <p className="text-on-surface-variant text-[12px]">2 hours ago from Grocery Scan</p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant" data-icon="chevron_right">chevron_right</span>
          </div>
        </div>
      </section>

      {/* Floating Action Button Contextual */}
      <div className="fixed bottom-24 right-margin-mobile z-40">
        <button className="w-14 h-14 bg-primary text-on-primary rounded-full shadow-xl flex items-center justify-center active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-2xl" data-icon="add">add</span>
        </button>
      </div>
    </main>
  )
}
