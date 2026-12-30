/* Cities on the home page globe and map. The first is the hub that the routes start from.
   side: where the label sits, so neighbouring cities do not overlap. office: id in offices.js.
   Only offices listed on the firm's live site; the full office list still needs confirming. */
export const heroCities = [
  { name: 'Kolkata', office: 'Kolkata', at: [22.57, 88.36], side: 'top' },
  { name: 'Delhi', office: 'Delhi', at: [28.61, 77.21], side: 'left' },
  { name: 'Mumbai', office: 'Mumbai', at: [19.08, 72.88], side: 'left' },
  { name: 'Hyderabad', office: 'Hyderabad', at: [17.39, 78.49], side: 'bottom' },
  { name: 'London', office: 'London', at: [51.51, -0.13], side: 'top', abroad: true },
  { name: 'New York', office: 'NewYork', at: [40.71, -74.01], side: 'top', abroad: true },
];
