export const SLOTS = 9;

// Play numbers follow the order of the game, whichever phone recorded them.
export const initial = { phones: [[1, 2, 4], [3]], server: [], status: 'start', n: 0 };

export function reduce(state, action, phone) {
  const own = state.phones[phone];
  const setPhone = (plays) => state.phones.map((old, i) => (i === phone ? plays : old));
  switch (action) {
    case 'record': {
      const last = Math.max(0, ...state.phones.flat());
      if (last === SLOTS) return state;
      return { ...state, phones: setPhone([...own, last + 1]), status: 'recorded', n: phone + 1 };
    }
    case 'send': {
      const fresh = own.filter((play) => !state.server.includes(play));
      const server = [...state.server, ...fresh].sort((a, b) => a - b);
      return { phones: setPhone(server), server, status: fresh.length ? 'sent' : 'repeated', n: fresh.length };
    }
    case 'reset':
      return initial;
    default:
      return state;
  }
}
