import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function BottomNavbar() {
  const location = useLocation()
  const path = location.pathname

  const navItems = [
    { label: 'Home', icon: 'home', to: '/' },
    { label: 'Scan', icon: 'document_scanner', to: '/scan' },
    { label: 'Fridge', icon: 'fridge', to: '/fridge' },
    { label: 'Recipes', icon: 'menu_book', to: '/recipe' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-margin-mobile py-sm bg-surface-container-lowest shadow-[0_-4px_20px_0_rgba(0,0,0,0.05)] rounded-t-xl">
      {navItems.map((item) => {
        const isActive = path === item.to
        return (
          <Link
            key={item.to}
            to={item.to}
            className={
              isActive
                ? "flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 active:scale-95 transition-all duration-200"
                : "flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-95 transition-transform duration-200"
            }
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              {item.icon}
            </span>
            <span className="font-label-sm text-label-sm">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
