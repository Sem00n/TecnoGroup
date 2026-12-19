// Web3Forms configuration shared by the contact form and the footer newsletter form.
// The key below is public (it ships in the browser bundle). Override it per
// environment with NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY, see .env.example.

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit"

export const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "2e92862d-c106-4923-b2e8-01ead21a98d6"
