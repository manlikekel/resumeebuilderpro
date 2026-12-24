import { useCallback, useReducer } from "react";

interface State<T> { past: T[]; present: T; future: T[]; changedAt: number }
type Action<T> =
  | { type: "set"; update: (v: T) => T; now: number; separate: boolean }
  | { type: "undo" } | { type: "redo" } | { type: "reset"; value: T };

const LIMIT = 100;
const GROUP_MS = 800;

const reducer = <T,>(s: State<T>, a: Action<T>): State<T> => {
  switch (a.type) {
    case "set": {
      const next = a.update(s.present);
      if (next === s.present) return s;
      // Quick successive edits (typing) count as one undo step
      const grouped = !a.separate && s.past.length > 0 && !s.future.length && a.now - s.changedAt < GROUP_MS;
      return {
        past: grouped ? s.past : [...s.past, s.present].slice(-LIMIT),
        present: next,
        future: [],
        changedAt: a.separate ? 0 : a.now,
      };
    }
    case "undo":
      return s.past.length ? { past: s.past.slice(0, -1), present: s.past[s.past.length - 1], future: [s.present, ...s.future], changedAt: 0 } : s;
    case "redo":
      return s.future.length ? { past: [...s.past, s.present], present: s.future[0], future: s.future.slice(1), changedAt: 0 } : s;
    case "reset":
      return { past: [], present: a.value, future: [], changedAt: 0 };
  }
};

/** State with undo and redo. `set(fn, true)` always makes its own undo step. */
export const useHistory = <T,>(initial: () => T) => {
  const [s, dispatch] = useReducer(reducer<T>, undefined, () => ({ past: [], present: initial(), future: [], changedAt: 0 }));
  return {
    value: s.present,
    set: useCallback((update: (v: T) => T, separate = false) => dispatch({ type: "set", update, now: Date.now(), separate }), []),
    undo: useCallback(() => dispatch({ type: "undo" }), []),
    redo: useCallback(() => dispatch({ type: "redo" }), []),
    reset: useCallback((value: T) => dispatch({ type: "reset", value }), []),
    canUndo: s.past.length > 0,
    canRedo: s.future.length > 0,
  };
};
