import { submitSignupToAirtable } from '../server/airtableSubmit.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, building, referral } = req.body ?? {}

  if (!name?.trim() || !email?.trim()) {
    return res.status(400).json({ error: 'Name and email are required' })
  }

  try {
    await submitSignupToAirtable({
      name: name.trim(),
      email: email.trim(),
      building: building?.trim() || '',
      referral: referral || '',
    })

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Signup submission failed:', err)
    return res.status(500).json({ error: 'Failed to save signup. Please try again.' })
  }
}
