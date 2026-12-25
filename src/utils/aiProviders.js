import * as higgsfield from './higgsfieldGenerate'

export function getActiveProvider() {
  return 'higgsfield'
}

export function setActiveProvider(provider) {
  // No-op since only higgsfield remains
}

export function isProviderConfigured() {
  return !!localStorage.getItem('higgsfield_api_key') || !!localStorage.getItem('hf_session')
}

// Pass-through generation functions
export async function generateVideo(...args) { return higgsfield.generateVideo(...args) }
export async function generateThreeImages(...args) { return higgsfield.generateThreeImages(...args) }
export async function generateNImages(...args) { return higgsfield.generateNImages(...args) }
export async function generatePosePreviews(...args) { return higgsfield.generatePosePreviews(...args) }
export async function generateSingleImage(...args) { return higgsfield.generateSingleImage(...args) }

// Session and Polling
export async function initSession() { return higgsfield.initSession() }
export async function pollAllJobs(...args) { return higgsfield.pollAllJobs(...args) }
export async function resumeVideoJob(...args) { return higgsfield.resumeVideoJob(...args) }

// Persistence mapping
export function savePendingGen(...args) { return higgsfield.savePendingGen(...args) }
export function clearPendingGen(...args) { return higgsfield.clearPendingGen(...args) }
export function getPendingGens(...args) { return higgsfield.getPendingGens(...args) }

export function markPhotoGenSession(...args) { return higgsfield.markPhotoGenSession(...args) }
export function hasPhotoGenSession(...args) { return higgsfield.hasPhotoGenSession(...args) }

export function savePendingVideo(...args) { return higgsfield.savePendingVideo(...args) }
export function clearPendingVideo(...args) { return higgsfield.clearPendingVideo(...args) }
export function getPendingVideo(...args) { return higgsfield.getPendingVideo(...args) }

export function savePendingPhoto(...args) { return higgsfield.savePendingPhoto(...args) }
export function clearPendingPhoto(...args) { return higgsfield.clearPendingPhoto(...args) }
export function getPendingPhoto(...args) { return higgsfield.getPendingPhoto(...args) }

