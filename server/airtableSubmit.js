const AIRTABLE_API_URL = 'https://api.airtable.com/v0'

function getAirtableConfig(env = process.env) {
  const apiKey = env.AIRTABLE_API_KEY
  const baseId = env.AIRTABLE_BASE_ID
  const tableName = env.AIRTABLE_TABLE_NAME || 'Signups'

  if (!apiKey || !baseId) {
    throw new Error('Airtable is not configured')
  }

  return { apiKey, baseId, tableName }
}

export async function submitSignupToAirtable(
  { name, email, building, referral },
  env = process.env
) {
  const { apiKey, baseId, tableName } = getAirtableConfig(env)

  const response = await fetch(
    `${AIRTABLE_API_URL}/${baseId}/${encodeURIComponent(tableName)}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        records: [
          {
            fields: {
              Name: name,
              Email: email,
              'What are you building?': building || '',
              'How did you hear about us?': referral || '',
              'Submitted At': new Date().toISOString(),
            },
          },
        ],
      }),
    }
  )

  if (!response.ok) {
    const detail = await response.text()
    console.error('Airtable error:', response.status, detail)
    throw new Error('Failed to save signup')
  }

  return response.json()
}
