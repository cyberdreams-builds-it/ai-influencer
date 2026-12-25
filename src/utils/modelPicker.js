// ── Shared model definitions ─────────────────────────────────────
// Single source of truth for the four Higgsfield generation models.
// Import MODELS and MODEL_PREF_KEY in any component that needs a picker.

export const MODELS = [
  {
    id: 'soul_2',
    name: 'Higgsfield Soul',
    tag: 'Influencer-Native',
    tagColor: '#D4AF70',
    provider: 'higgsfield',
    desc: 'Native model for fashion and UGC.',
    maxRefs: 1,
  },
  {
    id: 'gpt_image_2',
    name: 'GPT Image 2',
    tag: 'Max Quality',
    tagColor: '#10B981',
    provider: 'openai',
    desc: 'Highest quality output, maximum realism.',
    maxRefs: 2,
  },
  {
    id: 'nano_banana_2',
    name: 'Nano Banana Pro',
    tag: 'Sharpest Detail',
    tagColor: '#D4AF70',
    provider: 'banana',
    version: 'Pro',
    desc: 'Maximum detail and portrait precision.',
    maxRefs: 2,
  },
  {
    id: 'nano_banana_flash',
    name: 'Nano Banana 2',
    tag: 'Fastest',
    tagColor: '#0EA5E9',
    provider: 'banana',
    version: '2',
    desc: 'Rapid results, still premium quality.',
    maxRefs: 2,
  },
]

export const MODEL_PREF_KEY = 'aiis_model_pref'

/** Returns the persisted model id, or 'gpt_image_2' as the safe default. */
export function getStoredModel() {
  const saved = localStorage.getItem(MODEL_PREF_KEY)
  return MODELS.find(m => m.id === saved) ? saved : 'gpt_image_2'
}

/** Persists the chosen model id. */
export function setStoredModel(id) {
  localStorage.setItem(MODEL_PREF_KEY, id)
}
