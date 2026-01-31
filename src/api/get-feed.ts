import { api } from '@/lib/axios'
import type { GetFeedResponse, GetFeedParams } from '@/schemas/feed'

export async function getFeed({ startDate, endDate }: GetFeedParams) {
  const response = await api.get<GetFeedResponse>('/feed', {
    params: {
      start_date: startDate,
      end_date: endDate,
      api_key: import.meta.env.VITE_NASA_API_KEY
    }
  })

  return response.data
}