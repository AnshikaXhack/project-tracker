import { useState } from "react";

export function useVirtualScroll(total: number, rowHeight: number) {
  const [scrollTop, setScrollTop] = useState(0);

  const visible = 10;
  const start = Math.floor(scrollTop / rowHeight);

  return {
    start,
    end: start + visible + 5,
    offset: start * rowHeight,
    totalHeight: total * rowHeight,
    setScrollTop,
  };
}