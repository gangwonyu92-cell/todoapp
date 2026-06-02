import React, { useState } from 'react'

export default function Recipe() {
  const [saved, setSaved] = useState(false)
  const [selectedIngredients, setSelectedIngredients] = useState({})

  const toggleIngredientRing = (id) => {
    setSelectedIngredients((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const ingredients = [
    { id: 'ing-1', name: 'Mushrooms', status: 'Expires today', icon: '🍄', borderClass: 'border-error', statusClass: 'text-error' },
    { id: 'ing-2', name: 'Spinach', status: '1 day left', icon: '🌿', borderClass: 'border-error', statusClass: 'text-error' },
    { id: 'ing-3', name: 'Cream', status: '3 days left', icon: '🥛', borderClass: 'border-secondary-container', statusClass: 'text-secondary' },
    { id: 'ing-4', name: 'Penne', status: 'In Pantry', icon: '🥖', borderClass: 'border-primary', statusClass: 'text-on-surface-variant', opacityClass: 'opacity-60' }
  ]

  const instructions = [
    "Boil a large pot of salted water and cook the penne according to package instructions until al dente.",
    "While pasta boils, sauté sliced mushrooms in a large pan with a touch of olive oil and garlic until golden brown.",
    "Reduce heat, add the heavy cream and a handful of spinach. Stir until spinach wilts and the sauce thickens slightly.",
    "Toss the cooked pasta into the sauce. Season with salt, pepper, and a pinch of parmesan if available."
  ]

  return (
    <main className="animate-in fade-in duration-700 pb-32">
      {/* Hero Section */}
      <section className="relative h-[353px] w-full overflow-hidden">
        <img
          className="w-full h-full object-cover"
          alt="Creamy Spinach Pasta"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_GdmcPB1_jcnY99hhzc9oMG91lj-t9T8bQf8FPIaLeKPnhgnJ9CTHk1nqhxnelz4-LX0kuCuC9xz6N2v2C0CeQu9aWvmrJWWyWjnRb20S_F3C1zut0vop8CTLud_rhlpMYpsN_cHkM3jNfVMLuiiyrgOpO8rjN3wiApC1jP4h36IQb5EbbMT47BVTTcCt5yD9hhb6aWBc17SylfgX-I_0G6syrAi8v6hS-mGgTBG9NwvVwKktZnXIVjEsWnbvFz-zBZRkh44iTjYM"
        />
        <div className="absolute inset-0 recipe-gradient flex flex-col justify-end p-margin-mobile">
          <span className="inline-flex items-center gap-1 bg-secondary-container text-on-secondary-container font-label-bold text-label-bold px-3 py-1 rounded-full w-fit mb-2">
            <span className="material-symbols-outlined text-[14px]" data-icon="auto_awesome">
              auto_awesome
            </span>
            AI SELECTED FOR YOU
          </span>
          <h2 className="font-headline-xl text-headline-xl text-white drop-shadow-md">
            Creamy Spinach &amp; Mushroom Pasta
          </h2>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="px-margin-mobile -mt-6 relative z-10">
        <div className="glass-panel rounded-xl shadow-lg flex justify-around py-md px-sm">
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-primary mb-1" data-icon="schedule">
              schedule
            </span>
            <span className="font-label-bold text-label-bold text-on-surface-variant">25 MIN</span>
          </div>
          <div className="w-px h-8 bg-outline-variant opacity-30"></div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-primary mb-1" data-icon="speed">
              speed
            </span>
            <span className="font-label-bold text-label-bold text-on-surface-variant">EASY</span>
          </div>
          <div className="w-px h-8 bg-outline-variant opacity-30"></div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-primary mb-1" data-icon="local_fire_department">
              local_fire_department
            </span>
            <span className="font-label-bold text-label-bold text-on-surface-variant">420 KCAL</span>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="px-margin-mobile mt-lg space-y-lg">
        {/* Used Ingredients Section */}
        <section>
          <div className="flex justify-between items-center mb-md">
            <h3 className="font-title-md text-title-md text-on-surface">Used Ingredients</h3>
            <span className="text-label-sm text-primary font-medium">3 items expiring soon</span>
          </div>
          <div className="grid grid-cols-2 gap-sm">
            {ingredients.map((ing) => {
              const isRingActive = !!selectedIngredients[ing.id]
              return (
                <div
                  key={ing.id}
                  onClick={() => toggleIngredientRing(ing.id)}
                  className={`bg-surface-container-low p-sm rounded-xl flex items-center gap-md cursor-pointer transition-all ${
                    ing.borderClass
                  } ${ing.opacityClass || ''} ${isRingActive ? 'ring-2 ring-primary border-transparent' : 'border-l-4'}`}
                >
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl">
                    {ing.icon}
                  </div>
                  <div>
                    <p className="font-label-bold text-label-bold text-on-surface">{ing.name}</p>
                    <p className={`text-label-sm ${ing.statusClass}`}>{ing.status}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Instructions Section */}
        <section>
          <h3 className="font-title-md text-title-md text-on-surface mb-md">Instructions</h3>
          <div className="space-y-md">
            {instructions.map((step, index) => (
              <div key={index} className="flex gap-md">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold font-label-bold">
                  {index + 1}
                </div>
                <p className="text-body-md text-on-surface-variant pt-1">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Chef's Tip AI Box */}
        <section className="bg-secondary-fixed/30 border border-secondary-fixed p-md rounded-2xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10">
            <span className="material-symbols-outlined text-8xl" data-icon="restaurant">
              restaurant
            </span>
          </div>
          <div className="flex items-center gap-xs mb-2">
            <span className="material-symbols-outlined text-secondary" data-icon="auto_awesome">
              auto_awesome
            </span>
            <h4 className="font-label-bold text-label-bold text-secondary">CHEF'S AI TIP</h4>
          </div>
          <p className="text-body-md text-on-secondary-fixed italic leading-relaxed">
            "To elevate this dish, reserve half a cup of pasta water before draining. If the sauce feels too thick after adding the spinach, whisk in the pasta water 1 tablespoon at a time for a silkier restaurant-style finish!"
          </p>
        </section>

        {/* Actions */}
        <div className="flex gap-md pt-md">
          <button
            onClick={() => setSaved(!saved)}
            className={`flex-1 font-headline-lg-mobile text-headline-lg-mobile py-md rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-sm ${
              saved
                ? 'bg-on-primary-fixed-variant text-white'
                : 'bg-primary text-on-primary'
            }`}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0" }}>
              {saved ? 'bookmark_added' : 'bookmark'}
            </span>
            {saved ? 'Saved' : 'Save Recipe'}
          </button>
          <button className="w-16 bg-surface-container-high text-primary rounded-xl flex items-center justify-center active:scale-95 transition-transform">
            <span className="material-symbols-outlined" data-icon="share">
              share
            </span>
          </button>
        </div>
      </div>
    </main>
  )
}
