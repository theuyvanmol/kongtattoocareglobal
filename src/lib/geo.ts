// Approximate coordinates [lat, lon] for placing GA realtime visitors on the map.
export const CITIES: Record<string, [number, number]> = {
  London: [51.5, -0.12], Manchester: [53.48, -2.24], Birmingham: [52.48, -1.9], Newcastle: [54.98, -1.62], 'Newcastle upon Tyne': [54.98, -1.62],
  Leeds: [53.8, -1.55], Liverpool: [53.4, -2.98], Glasgow: [55.86, -4.25], Edinburgh: [55.95, -3.19], Bristol: [51.45, -2.59], Sheffield: [53.38, -1.47],
  Nottingham: [52.95, -1.15], Cardiff: [51.48, -3.18], Belfast: [54.6, -5.93], Southampton: [50.9, -1.4], Brighton: [50.82, -0.14],
  Dublin: [53.35, -6.26], Paris: [48.86, 2.35], Berlin: [52.52, 13.4], Amsterdam: [52.37, 4.9], Madrid: [40.42, -3.7], Rome: [41.9, 12.5],
  'New York': [40.71, -74.0], 'Los Angeles': [34.05, -118.24], Chicago: [41.88, -87.63], Houston: [29.76, -95.37], Miami: [25.76, -80.19],
  Toronto: [43.65, -79.38], Vancouver: [49.28, -123.12], Sydney: [-33.87, 151.2], Melbourne: [-37.81, 144.96],
  Bangkok: [13.76, 100.5], Pattaya: [12.93, 100.88], Phuket: [7.88, 98.4], 'Chiang Mai': [18.79, 98.98], Singapore: [1.35, 103.82],
  Dubai: [25.2, 55.27], Tokyo: [35.68, 139.69], Mumbai: [19.08, 72.88],
}
export const COUNTRIES: Record<string, [number, number]> = {
  'United Kingdom': [54, -2], Ireland: [53.3, -8], 'United States': [39, -98], Canada: [56, -106], Mexico: [23, -102], Brazil: [-10, -52],
  Argentina: [-34, -64], Chile: [-33, -71], Colombia: [4, -73], Peru: [-9, -75],
  France: [46.6, 2.5], Germany: [51, 10], Netherlands: [52.2, 5.3], Belgium: [50.6, 4.6], Spain: [40, -4], Portugal: [39.5, -8], Italy: [42.8, 12.5],
  Switzerland: [46.8, 8.2], Austria: [47.6, 14.1], Sweden: [62, 15], Norway: [61, 9], Denmark: [56, 10], Finland: [64, 26], Poland: [52, 19],
  Czechia: [49.8, 15.5], Greece: [39, 22], Turkey: [39, 35], Ukraine: [49, 32], Russia: [60, 90], Romania: [46, 25],
  Thailand: [15, 101], Vietnam: [16, 107], Malaysia: [4, 102], Singapore: [1.35, 103.8], Indonesia: [-2, 117], Philippines: [13, 122], Cambodia: [12.5, 105],
  China: [35, 103], Japan: [36, 138], 'South Korea': [36, 128], 'Hong Kong': [22.3, 114.2], Taiwan: [23.7, 121], India: [21, 78], Pakistan: [30, 70],
  'United Arab Emirates': [24, 54], 'Saudi Arabia': [24, 45], Israel: [31, 35], Egypt: [27, 30], 'South Africa': [-29, 24], Nigeria: [9, 8], Kenya: [0, 38],
  Australia: [-25, 134], 'New Zealand': [-41, 174],
}
export function locate(country: string, city: string): [number, number] | null {
  return CITIES[city] || COUNTRIES[country] || null
}
// Rough land boxes [latMin, latMax, lonMin, lonMax], used only to draw a dot-matrix world map.
export const LAND: [number, number, number, number][] = [
  [50, 70, -168, -55], [70, 83, -125, -60], [25, 50, -125, -67], [15, 32, -117, -97], [8, 18, -92, -77], [60, 83, -55, -20], [20, 23, -85, -74],
  [-5, 12, -78, -50], [-20, -5, -80, -35], [-35, -20, -72, -40], [-55, -35, -74, -62],
  [36, 60, -10, 30], [50, 59, -6, 2], [56, 71, 5, 30], [63, 66, -24, -13], [50, 75, 30, 175],
  [15, 37, -17, 35], [-5, 15, -17, 50], [-35, -5, 10, 40], [-25, -12, 44, 50],
  [12, 38, 35, 60], [8, 30, 68, 90], [5, 28, 92, 110], [20, 50, 75, 125], [31, 45, 130, 145], [-9, 5, 95, 140], [6, 18, 119, 127], [36, 55, 50, 90],
  [-38, -12, 113, 153], [-47, -35, 166, 178],
]
export const LAND_HOLES: [number, number, number, number][] = [[55, 65, -95, -80], [12, 30, 35, 43], [40, 47, 50, 55], [32, 39, -4, 16], [31, 35, 17, 34], [54, 60, 15, 25], [41, 46, 28, 40], [8, 20, 82, 92], [60, 70, -168, -150]]
