export const SLOTS = 9;

export const initial = { online: false, recorded: 3, synced: 0 };

export function reduce(state, action) {
  switch (action) {
    case 'record': {
      const recorded = Math.min(state.recorded + 1, SLOTS);
      return { ...state, recorded, synced: state.online ? recorded : state.synced };
    }
    case 'toggle': {
      const online = !state.online;
      return { ...state, online, synced: online ? state.recorded : state.synced };
    }
    case 'reset':
      return { ...state, recorded: 0, synced: 0 };
    default:
      return state;
  }
}

export function statusOf({ online, recorded, synced }) {
  if (recorded === 0) return 'empty';
  if (recorded > synced) return 'pending';
  return online ? 'synced' : 'offline';
}
