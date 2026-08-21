// State -> City mapping used for the dependent Step 4 selects.
// Trimmed sample dataset covering major Indian states/cities; extend as needed.
export const LOCATIONS = {
  'Andhra Pradesh': ['Vijayawada', 'Visakhapatnam', 'Guntur', 'Tirupati'],
  Delhi: ['New Delhi', 'Dwarka', 'Rohini', 'Saket'],
  Karnataka: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem'],
  Telangana: ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar'],
  'Uttar Pradesh': ['Lucknow', 'Noida', 'Kanpur', 'Varanasi'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Siliguri'],
};

export const STATE_OPTIONS = Object.keys(LOCATIONS).map((state) => ({
  value: state,
  label: state,
}));

export function getCityOptions(state) {
  if (!state || !LOCATIONS[state]) return [];
  return LOCATIONS[state].map((city) => ({ value: city, label: city }));
}

export function isValidStateCity(state, city) {
  if (!state || !city) return false;
  return Boolean(LOCATIONS[state]?.includes(city));
}

export const PRONOUN_OPTIONS = [
  { value: 'he/him', label: 'He/Him' },
  { value: 'she/her', label: 'She/Her' },
  { value: 'they/them', label: 'They/Them' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say' },
];
