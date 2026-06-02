import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Scan() {
  const navigate = useNavigate()
  const [showToast, setShowToast] = useState(false)
  const [isFlashing, setIsFlashing] = useState(false)

  useEffect(() => {
    // Delayed Suggestion Toast (show after 2s, hide after 7s total)
    const showTimeout = setTimeout(() => {
      setShowToast(true)
    }, 2000)

    const hideTimeout = setTimeout(() => {
      setShowToast(false)
    }, 7000)

    return () => {
      clearTimeout(showTimeout)
      clearTimeout(hideTimeout)
    }
  }, [])

  const handleCapture = () => {
    setIsFlashing(true)
    setTimeout(() => {
      setIsFlashing(false)
    }, 150)
  }

  const showManualInput = () => {
    alert("Switching to manual entry mode...")
  }

  return (
    <div className="bg-on-background h-screen w-screen overflow-hidden font-body-md text-on-surface select-none relative">
      {/* Camera Viewport Layer */}
      <div className="fixed inset-0 z-0">
        <img
          alt="Camera view"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVDNRgDQ_MWzsj91A1Me8B_vVUzDlie6lgmMCvEM_qdYZOQ2xI53_J5MyxKStrPfawQd9g9QoHl2FLS-VGsXDCwOZWMktu-ull6iyi7AnKjpCeGM8FNHhZBmKQ_Ygg6n5DDZ68GrGV7Mjr3JxL91OzjwGVhN5BwkrrSJGcBiBP5feE2uj6764_JG9s84rjzbkmoOD4ydHlalSYi_cdPBEn_tRILMVGAArkSrVzBfYkJBP5TaS2Vp6bCBLQckrFXf4XRnYe0-6qh8M3"
        />
        {/* AR Scanning Animation Overlay */}
        <div className="absolute inset-x-margin-mobile inset-y-xl border-2 border-primary-container/30 rounded-xl pointer-events-none">
          <div className="scan-line absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-container to-transparent shadow-[0_0_15px_#2dd4bf]"></div>
          {/* Corner Brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary-container rounded-tl-lg"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary-container rounded-tr-lg"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary-container rounded-bl-lg"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary-container rounded-br-lg"></div>
        </div>
      </div>

      {/* UI Interaction Layer */}
      <div className="relative z-10 flex flex-col h-full justify-between p-margin-mobile">
        {/* Header */}
        <div className="flex justify-between items-center w-full">
          <button
            className="w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-md rounded-full text-white active:scale-95 transition-all"
            onClick={() => navigate(-1)}
          >
            <span className="material-symbols-outlined" data-icon="close">close</span>
          </button>
          <div className="glass-panel px-md py-xs rounded-full">
            <span className="text-white font-label-bold text-label-bold flex items-center gap-xs uppercase tracking-widest">
              <span className="material-symbols-outlined text-[14px]" data-icon="sensors">sensors</span>
              Live Scanning
            </span>
          </div>
          <button className="w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-md rounded-full text-white active:scale-95 transition-all">
            <span className="material-symbols-outlined" data-icon="flash_on">flash_on</span>
          </button>
        </div>

        {/* Detected Object Overlays (Dynamic AR Labels) */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Tomato Label */}
          <div className="absolute top-[35%] left-[25%] animate-pulse">
            <div className="relative">
              <div className="absolute -left-1 top-1/2 w-4 h-[1px] bg-primary-container"></div>
              <div className="glass-panel px-sm py-xs rounded-lg border-l-4 border-primary-container ar-glow">
                <p className="text-white font-label-bold text-label-bold">Tomato</p>
                <p className="text-primary-container font-label-sm text-label-sm">98% Match</p>
              </div>
            </div>
          </div>

          {/* Bell Pepper Label */}
          <div className="absolute bottom-[40%] right-[30%] animate-pulse" style={{ animationDelay: '0.5s' }}>
            <div className="relative">
              <div className="absolute -left-1 top-1/2 w-4 h-[1px] bg-primary-container"></div>
              <div className="glass-panel px-sm py-xs rounded-lg border-l-4 border-primary-container ar-glow">
                <p className="text-white font-label-bold text-label-bold">Bell Pepper</p>
                <p className="text-primary-container font-label-sm text-label-sm">95% Match</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="flex flex-col items-center gap-lg pb-32">
          {/* Detection Feedback Chip */}
          <div className="bg-secondary-container text-on-secondary-container px-md py-xs rounded-full flex items-center gap-xs shadow-lg animate-bounce">
            <span className="material-symbols-outlined text-[18px]" data-icon="auto_awesome">auto_awesome</span>
            <span className="font-label-bold text-label-bold">2 Ingredients Identified</span>
          </div>

          {/* Main Controls Row */}
          <div className="flex items-center justify-between w-full">
            {/* Gallery Preview */}
            <div className="w-14 h-14 rounded-xl border-2 border-white/50 overflow-hidden active:scale-95 transition-all">
              <img
                alt="Gallery preview"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM9p_bR069qEmHb05ULKaXskohiXQYx5b0ZM-EGEQTDFoHj-AQt9mEx8kPAUIrGQe90dmKluWFXgn8xgFBi4wiu6p6CJSp4-z-kY97hEoJVbncTsBXgOBukgNPTTQXDOBZevv2HDV7NF5XAEPXvKJZvewtiYCWFX8Iq4H6tnzJwU532Eb3dt600hnqCB-3TPn0qvNzpWpkhey5lO4TBVIpMcGIoJFE_nnS5koXCKbB3GN_K-FZXrEhUZn6q_kpuvEK26bG7PKVmSkI"
              />
            </div>

            {/* Capture Button */}
            <button className="group relative flex items-center justify-center" onClick={handleCapture}>
              <div className="absolute inset-0 bg-primary-container/20 rounded-full scale-125 animate-ping"></div>
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-2 shadow-2xl active:scale-90 transition-transform">
                <div className="w-full h-full border-4 border-on-background rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-background text-[32px]" data-icon="photo_camera">photo_camera</span>
                </div>
              </div>
            </button>

            {/* Add Manually */}
            <button className="flex flex-col items-center gap-1 active:scale-95 transition-all" onClick={showManualInput}>
              <div className="w-14 h-14 glass-panel rounded-full flex items-center justify-center text-white">
                <span className="material-symbols-outlined" data-icon="keyboard">keyboard</span>
              </div>
              <span className="text-white font-label-sm text-[10px] uppercase tracking-wider">Manual</span>
            </button>
          </div>
        </div>
      </div>

      {/* AI Suggestion Toast */}
      <div
        id="ai-toast"
        className={`fixed top-24 left-margin-mobile right-margin-mobile glass-panel p-md rounded-xl transition-all duration-500 z-50 ${
          showToast ? 'translate-y-0 opacity-100' : 'translate-y-[-200%] opacity-0'
        }`}
      >
        <div className="flex items-start gap-md">
          <div className="bg-secondary-container p-xs rounded-lg">
            <span className="material-symbols-outlined text-white" data-icon="temp_preferences_custom">
              temp_preferences_custom
            </span>
          </div>
          <div>
            <h3 className="text-white font-title-md text-title-md">Smart Suggestion</h3>
            <p className="text-white/80 text-body-md">Looks like you're making a salad. Want to add cucumbers too?</p>
          </div>
        </div>
      </div>

      {/* Camera Capture Flash Screen Overlay */}
      {isFlashing && (
        <div className="fixed inset-0 bg-white z-[100] transition-opacity duration-150 opacity-100" />
      )}
    </div>
  )
}
