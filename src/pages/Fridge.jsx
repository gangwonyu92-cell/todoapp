import React, { useState } from 'react'

const initialIngredients = [
  {
    id: 'item-1',
    name: 'Baby Spinach',
    quantity: '250g',
    location: 'Crisper Drawer',
    daysLeft: 2,
    category: 'Veggie',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbCylAakn_OcuMsAyTjULWoA0PIzhs0DuItJoobrD1n-l8xivCPPLvM3Je-YFLrrtyryhD6ROWHhHdxxdzs5CdgB2UiOQz6YaaLvSYrQaq6nOmd0dGCLE93d-cV-_7TD67uIc3X7AYzQ8umyr70B5NLC-5AqD61KkmB8m9xvlXAY3SAFcYNjjMBW9pAxojFtFi8yQ_9MfjFCOGey1lLo1sjQus8L7ex70MKWtqh201c9pq0Sx1CWZWZKMgup0UYlTkKBI7LrCG-R6O',
    colorClass: 'border-error',
    badgeClass: 'bg-error-container text-on-error-container',
  },
  {
    id: 'item-2',
    name: 'Chicken Breast',
    quantity: '500g',
    location: 'Top Shelf',
    daysLeft: 5,
    category: 'Meat',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkp54jju7xgi5muGsbUeBJX4rfomPDZEGo_wvmsKtIaCoUzLCNKKb5x_qOqO33n3XNLtC0hq5tC1UKWekl3sMXSP6JTgOjaikH-KnWq_xbueaX26FJuD3IosGROgoQE1EsfU_rtQC1VpzhEKnQ6T8ym2WfRuCPO_RcxazIJWfOPUxgimFxIOiPTwBVnszHTHu_FoVnm2fzNL3XoKnjEovwQ9H1KrDG_a7P_uI1y-KiAJWA8OnLz8N7NcH8uovEqLG1Wc3L0TyWW62m',
    colorClass: 'border-secondary',
    badgeClass: 'bg-secondary-fixed text-on-secondary-fixed-variant',
  },
  {
    id: 'item-3',
    name: 'Whole Milk',
    quantity: '1L',
    location: 'Door',
    daysLeft: 12,
    category: 'Dairy',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5hp1W7BwUN-a-lzScaYZlzDwgzXQS7zCC6eDNTHu7ldNnNap8MK4ClwsM2r0Cq5jfmQ5yDqtEa5ZndBDCTWVoIyAYJC99aOMc1QAdpI0J-wzHuWr3Vm2GOAXFRxZw1_zK9X4hKH6H5sRg2ixWPCQxVSIPm-XpH9z7PAJGQmzskUn9ZWjNvY1ymvJGiZNwTYWsDaRUBKtRyyhE1-CkF2LjVfDMDhliUasgmTb3S-yql1c7JuJ35tIsEt3Fe1TyWw_DOHqXchWNeZ_t',
    colorClass: 'border-primary',
    badgeClass: 'bg-primary-container text-on-primary-container',
  },
  {
    id: 'item-4',
    name: 'Cheddar Cheese',
    quantity: '200g',
    location: 'Middle Shelf',
    daysLeft: 18,
    category: 'Dairy',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUk9mxy_IasCVDOPc1zKXJpRuZc5UJkgV3O55sYr7mP5rj8FcSVOL5vgWYBjHP1ze9n7L5uTTqlcAAInGw0imlZ5UeiF1U3ytGrq8QTes3wDZumWKDQruCSFQJ81OD9W--j0KfrjnKD98eQJvqWtFdRVgnHB0VNc8fImDxv_zLjeeCmt0iR_X-zgpSF2kocdBGQt1ILn_smnvafSjQPrBVFtw6r7N0semxKGkrLlUj06G6ziiu5iEW2f4DntLZlbDXj2J3ySeU3ZLI',
    colorClass: 'border-primary',
    badgeClass: 'bg-primary-container text-on-primary-container',
  },
  {
    id: 'item-5',
    name: 'Greek Yogurt',
    quantity: '500g',
    location: 'Top Shelf',
    daysLeft: 1,
    category: 'Dairy',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCZxbG7u4TORgvydtCbrk96r12d7vRmK3KP1cMZQm5cCeoO-bY4IZFvhJNpNdiKFA-3uCttTlsC3zoPiGbIOVTG6reyYE5ousGESWZpVvzvRUCrO-N7_PHIAvETd_vAlGLY7zRuktvJXl_uzDwB-XShhsz_5wNt-cMWAnchuwq8TAiMcTGPJuVJlYToscsf7208LCq9XNtLaxH4QdT4cj_6nF9QyurRtXLoFvBxGk0eB2-pHbllBkCxli9wKRxWz2oLWXahAnOt7i8',
    colorClass: 'border-error',
    badgeClass: 'bg-error-container text-on-error-container',
  },
]

export default function Fridge() {
  const [ingredients, setIngredients] = useState(initialIngredients)
  const [selectedIds, setSelectedIds] = useState({})
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const toggleSelect = (id) => {
    setSelectedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const handleCardClick = (e, id) => {
    if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'LABEL' && e.target.tagName !== 'SPAN') {
      toggleSelect(id)
    }
  }

  const categories = ['All', 'Meat', 'Veggie', 'Dairy', 'Fruits']

  // Filter logic
  const filteredIngredients = ingredients.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const hasAnySelected = Object.values(selectedIds).some((val) => val === true)

  return (
    <div className="min-h-screen pb-32">
      {/* Search & Filters (Header part) */}
      <div className="px-margin-mobile pt-4 pb-md space-y-md sticky top-16 bg-background/95 backdrop-blur-md z-30">
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline" data-icon="search">
            search
          </span>
          <input
            className="w-full pl-xl pr-md py-sm bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md"
            placeholder="Search your fridge..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-xs overflow-x-auto hide-scrollbar pb-xs">
          {categories.map((cat) => {
            const isCatActive = selectedCategory === cat
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-md py-xs rounded-full font-label-bold text-label-bold whitespace-nowrap transition-colors ${
                  isCatActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-primary-container'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      <main className="px-margin-mobile space-y-sm mt-md">
        {/* AI Insight Chip */}
        <div className="flex items-center gap-xs bg-secondary-container/10 p-sm rounded-xl border border-secondary-container/20">
          <span className="material-symbols-outlined text-secondary text-lg" data-icon="auto_awesome">
            auto_awesome
          </span>
          <p className="text-label-sm font-label-sm text-on-secondary-container">
            3 items expiring soon. Let's make a stir-fry!
          </p>
        </div>

        {/* Ingredient List */}
        <div className="space-y-sm" id="ingredient-list">
          {filteredIngredients.map((item) => {
            const isSelected = !!selectedIds[item.id]
            return (
              <div
                key={item.id}
                onClick={(e) => handleCardClick(e, item.id)}
                className={`inventory-card flex items-center p-sm rounded-xl shadow-[0_4px_20px_0_rgba(0,0,0,0.05)] border-l-4 ${
                  item.colorClass
                } ${isSelected ? 'bg-primary-container/20' : 'bg-surface-container-lowest'}`}
              >
                <div className="relative mr-md">
                  <input
                    type="checkbox"
                    id={item.id}
                    className="hidden custom-checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelect(item.id)}
                  />
                  <label
                    className="w-6 h-6 border-2 border-outline-variant rounded-md flex items-center justify-center cursor-pointer bg-white"
                    htmlFor={item.id}
                  >
                    <span
                      className={`material-symbols-outlined text-primary text-sm transition-opacity ${
                        isSelected ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check
                    </span>
                  </label>
                </div>
                <div className="w-12 h-12 rounded-lg bg-surface-container overflow-hidden mr-md">
                  <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
                </div>
                <div className="flex-1">
                  <h3 className="font-title-md text-title-md text-on-surface">{item.name}</h3>
                  <p className="text-label-sm font-label-sm text-on-surface-variant">
                    {item.quantity} • {item.location}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`px-xs py-1 rounded-full text-[10px] font-bold ${item.badgeClass}`}>
                    {item.daysLeft} {item.daysLeft === 1 ? 'DAY' : 'DAYS'} LEFT
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </main>

      {/* Floating Action Button */}
      {hasAnySelected && (
        <button className="fixed bottom-24 right-margin-mobile z-50 flex items-center gap-xs px-lg py-md bg-primary text-on-primary rounded-full shadow-lg active:scale-95 transition-all fab-animation">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            auto_awesome
          </span>
          <span className="font-label-bold text-label-bold uppercase tracking-wider">Get AI Recipe</span>
        </button>
      )}
    </div>
  )
}
