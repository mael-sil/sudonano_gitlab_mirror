export function loadSalonFromLocalStorage() {
  const data = localStorage.getItem('salon')
  if (!data) return null

  try {
    return JSON.parse(data)
  } catch (e) {
    console.error('Erreur parsing localStorage user:', e)
    return null
  }
}
