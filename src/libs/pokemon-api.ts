import type {
  ExpansionCardDatum,
  ExpansionCardResponse
} from "@/features/expansions/types/expansion-card-response"
import type {
  ExpansionsDatum,
  ExpansionsReponse
} from "@/features/expansions/types/expansions"
import type { PokemonCardResponse } from "@/features/cards/types/pokemon-card-response"

const API_URL = "https://api.pokemontcg.io/v2"
const MAX_ATTEMPTS = 6

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * The API answers with 5xx HTML pages from time to time, so every request is
 * retried with a growing pause. Returns `null` when the resource doesn't exist.
 */
async function request<T>(path: string): Promise<T | null> {
  let lastError = ""

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(`${API_URL}${path}`)
      if (response.status === 404) return null
      if (response.ok) return (await response.json()) as T
      lastError = `HTTP ${response.status}`
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error)
    }
    if (attempt < MAX_ATTEMPTS) await wait(attempt * 750)
  }

  throw new Error(`Pokémon TCG API: ${path} failed (${lastError})`)
}

export async function getExpansions(): Promise<ExpansionsDatum[]> {
  const response = await request<ExpansionsReponse>("/sets")
  return response?.data ?? []
}

export async function getExpansion(
  id: string
): Promise<ExpansionsDatum | null> {
  const response = await request<{ data: ExpansionsDatum }>(
    `/sets/${encodeURIComponent(id)}`
  )
  return response?.data ?? null
}

export async function getExpansionCards(
  id: string
): Promise<ExpansionCardDatum[]> {
  const response = await request<ExpansionCardResponse>(
    `/cards?q=set.id:${encodeURIComponent(id)}`
  )
  return response?.data ?? []
}

export async function getCard(
  id: string
): Promise<PokemonCardResponse["data"] | null> {
  const response = await request<PokemonCardResponse>(
    `/cards/${encodeURIComponent(id)}`
  )
  return response?.data ?? null
}
