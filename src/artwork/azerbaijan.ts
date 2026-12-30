/**
 * Azerbaijan on a grid of 48 rows, made from Natural Earth borders (public domain).
 * Every string is one row; "12:5" means five dots starting at column 12.
 */
const ROWS = [
  '17:2',
  '17:4 40:1',
  '15:8 39:3',
  '15:8 39:4',
  '16:9 38:5',
  '16:9 36:8',
  '5:2 18:8 34:11',
  '3:6 19:7 34:12',
  '2:8 20:7 33:13',
  '3:8 20:9 30:1 33:13',
  '5:11 20:27',
  '2:45',
  '4:1 7:40',
  '8:40',
  '9:40',
  '8:42',
  '7:43',
  '6:1 8:43',
  '7:49',
  '8:50',
  '8:52',
  '10:44 55:1 58:1',
  '11:42',
  '13:38',
  '12:38',
  '12:37',
  '9:41',
  '11:38',
  '11:38',
  '13:36',
  '0:4 13:36',
  '1:3 15:16 35:13',
  '1:5 9:2 19:11 36:12',
  '2:9 18:10 37:11',
  '3:8 17:10 38:11',
  '3:8 18:7 36:13',
  '4:9 19:5 35:12',
  '6:6 17:1 19:5 36:11',
  '6:7 18:4 37:7 46:1',
  '7:6 18:3 37:7 46:1',
  '8:6 18:2 37:7 45:1',
  '13:1 18:1 34:10',
  '34:9',
  '36:7',
  '37:6',
  '37:1 39:4',
  '39:4',
  '40:3',
]

export const mapColumns = 62
export const mapRows = ROWS.length

/** All dots as [column, row]. */
export const mapDots: [number, number][] = ROWS.flatMap((runs, row) =>
  runs.split(' ').flatMap((run) => {
    const [start, length] = run.split(':').map(Number)
    return Array.from({ length }, (_, index): [number, number] => [start + index, row])
  }),
)

// The same projection as the grid: longitude is narrowed by the cosine of the latitude.
const WEST = 44.77545
const NORTH = 41.89078
const NARROW = Math.cos((40.2 * Math.PI) / 180)
const STEP = ((50.62551 - WEST) * NARROW) / mapColumns

/** Place on the map from its coordinates, in the same units as `mapDots`. */
export const mapPoint = (longitude: number, latitude: number): [number, number] => [
  ((longitude - WEST) * NARROW) / STEP - 0.5,
  (NORTH - latitude) / STEP - 0.5,
]
