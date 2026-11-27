import { useState, useEffect } from "react";

export function useTyper(words: string[]): string {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const w = words[i];
    const delay = !del && n === w.length ? 1500 : del ? 28 : 65;
    const t = setTimeout(() => {
      if (!del && n < w.length) setN((c) => c + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN((c) => c - 1);
      else {
        setDel(false);
        setI((idx) => (idx + 1) % words.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [n, del, i, words]);

  return words[i].slice(0, n);
}
