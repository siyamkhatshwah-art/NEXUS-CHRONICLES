import {
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";

export function SlidingPills({
  children,
  className = "",
  activeKey,
  id,
}: {
  children: ReactNode;
  className?: string;
  activeKey: string;
  id?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const pill = pillRef.current;
    if (!wrap || !pill) return;

    const place = () => {
      const active = wrap.querySelector<HTMLElement>(
        "[aria-selected='true'], [aria-current='page'], .active",
      );
      if (!active || (wrap.offsetParent === null && wrap.clientWidth === 0)) {
        pill.style.opacity = "0";
        return;
      }
      const wrapRect = wrap.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      pill.style.width = `${activeRect.width}px`;
      pill.style.height = `${activeRect.height}px`;
      pill.style.transform = `translate(${activeRect.left - wrapRect.left}px, ${activeRect.top - wrapRect.top}px)`;
      pill.style.opacity = "1";
    };

    place();
    const observer = new ResizeObserver(place);
    observer.observe(wrap);
    window.addEventListener("resize", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [activeKey, children]);

  return (
    <div ref={wrapRef} id={id} className={`sliding-pills ${className}`.trim()}>
      <span ref={pillRef} className="sliding-pill" aria-hidden="true" />
      {children}
    </div>
  );
}
