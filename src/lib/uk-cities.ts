export interface City {
  slug: string
  name: string
  council: string
  nation: 'England' | 'Scotland' | 'Wales'
  region: string
  tier: 'London' | 'Major city' | 'City'
}

export const CITIES: City[] = [
  { slug: 'newcastle', name: 'Newcastle', council: 'Newcastle City Council', nation: 'England', region: 'North East', tier: 'City' },
  { slug: 'london', name: 'London', council: 'your local London borough council', nation: 'England', region: 'Greater London', tier: 'London' },
  { slug: 'manchester', name: 'Manchester', council: 'Manchester City Council', nation: 'England', region: 'North West', tier: 'Major city' },
  { slug: 'birmingham', name: 'Birmingham', council: 'Birmingham City Council', nation: 'England', region: 'West Midlands', tier: 'Major city' },
  { slug: 'leeds', name: 'Leeds', council: 'Leeds City Council', nation: 'England', region: 'Yorkshire', tier: 'Major city' },
  { slug: 'liverpool', name: 'Liverpool', council: 'Liverpool City Council', nation: 'England', region: 'North West', tier: 'City' },
  { slug: 'sheffield', name: 'Sheffield', council: 'Sheffield City Council', nation: 'England', region: 'Yorkshire', tier: 'City' },
  { slug: 'bristol', name: 'Bristol', council: 'Bristol City Council', nation: 'England', region: 'South West', tier: 'City' },
  { slug: 'nottingham', name: 'Nottingham', council: 'Nottingham City Council', nation: 'England', region: 'East Midlands', tier: 'City' },
  { slug: 'glasgow', name: 'Glasgow', council: 'Glasgow City Council', nation: 'Scotland', region: 'Scotland', tier: 'Major city' },
  { slug: 'edinburgh', name: 'Edinburgh', council: 'the City of Edinburgh Council', nation: 'Scotland', region: 'Scotland', tier: 'Major city' },
  { slug: 'cardiff', name: 'Cardiff', council: 'Cardiff Council', nation: 'Wales', region: 'Wales', tier: 'City' },
]

export const getCity = (slug: string) => CITIES.find((c) => c.slug === slug)
