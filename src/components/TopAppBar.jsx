import React from 'react'

export default function TopAppBar() {
  return (
    <header className="flex justify-between items-center w-full px-margin-mobile py-md bg-surface sticky top-0 z-40">
      <div className="flex items-center gap-sm">
        <span className="material-symbols-outlined text-primary text-3xl" data-icon="temp_preferences_custom">
          temp_preferences_custom
        </span>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary">
          FreshSmart
        </h1>
      </div>
      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
        <img
          alt="User Profile"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcGYh9RjeEzZ4Bgyxrv15L5fUEeWvOFGXX7K6mlp2GN7NlpxhzorC9Y_fIS28soMRh_FOn6r3zlQSklqjlbcr_9oeajcC_IW3zYktyE-_7yT6AXwpR_ikjksryhzRuYor82UTDltsIDztyh76e1k5IEzHsUc_gJm8Z3Yv4-DouoXvR52hE4GD2AKoABK9NcFei8yZy5PWZIrEPbHviUojgL63q9WA8oBpY_ArN8yGHTLhfe3fW-I9A2rARs6Jgvsm20_Xs5BZ--M75"
        />
      </div>
    </header>
  )
}
