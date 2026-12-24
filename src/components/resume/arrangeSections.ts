import { Children, Fragment, ReactElement, ReactNode, cloneElement, isValidElement } from "react";

type El = ReactElement<Record<string, unknown>>;
type Style = Record<string, string | number | undefined>;

const isHost = (n: ReactNode): n is El => isValidElement(n) && typeof n.type === "string";
const kidsOf = (el: El) => Children.toArray(el.props.children as ReactNode);
const keyOf = (n: ReactNode): string | undefined => (isHost(n) ? (n.props["data-section"] as string | undefined) : undefined);

/** The sections found at or below a node. */
const within = (n: ReactNode): string[] => {
  const own = keyOf(n);
  if (own) return [own];
  return isHost(n) || (isValidElement(n) && n.type === Fragment) ? kidsOf(n as El).flatMap(within) : [];
};

const px = (v: unknown) => parseFloat(String(v ?? 0)) || 0;
const gapOf = (n: ReactNode): number => {
  if (!isHost(n)) return 0;
  const s = (n.props.style ?? {}) as Style;
  return keyOf(n) ? Math.max(px(s.marginTop), px(s.marginBottom)) : Math.max(0, ...kidsOf(n).map(gapOf));
};

const sideBySide = (el: El) => {
  const s = (el.props.style ?? {}) as Style;
  return s.display === "grid" || (s.display === "flex" && s.flexDirection !== "column");
};

/**
 * Puts a template's sections in the user's order. Sections move within their own column;
 * a side-by-side block moves as one, led by whichever of its sections comes first.
 */
export const arrangeSections = (root: ReactElement, order: string[] | undefined, evenSpacing: boolean): ReactElement => {
  const gap = evenSpacing ? gapOf(root) : 0;
  const rank = (n: ReactNode) => {
    const ranks = within(n).map((k) => order?.indexOf(k) ?? -1).map((i) => (i < 0 ? (order?.length ?? 0) : i));
    return Math.min(...ranks);
  };

  const visit = (n: ReactNode): ReactNode => {
    if (!isHost(n)) return n;
    if (keyOf(n)) {
      return gap ? cloneElement(n, { style: { ...(n.props.style as Style), marginTop: 0, marginBottom: gap } }) : n;
    }
    if (!within(n).length) return n;
    const kids = kidsOf(n);
    let next = kids;
    if (order?.length && !sideBySide(n)) {
      const movable = kids.filter((k) => within(k).length);
      const sorted = movable.map((k, i) => ({ k, i, r: rank(k) })).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.k);
      let at = 0;
      next = kids.map((k) => (within(k).length ? sorted[at++] : k));
    }
    return cloneElement(n, {}, ...next.map(visit));
  };
  return visit(root) as ReactElement;
};
