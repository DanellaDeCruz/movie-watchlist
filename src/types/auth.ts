export interface Credentials {
  email: string
  password: string
}

export interface Session {
  token: string
  email: string
  /** Time the token stops being valid, in milliseconds (same format as Date.now()) */
  expiresAt: number
}
