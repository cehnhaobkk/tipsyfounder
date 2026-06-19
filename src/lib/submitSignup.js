export async function submitSignup({ name, email, building, referral }) {
  const response = await fetch('/api/submit-signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, building, referral }),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || 'Failed to submit signup')
  }

  return data
}
