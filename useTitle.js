import { useEffect } from 'react';

export default function useTitle(title) {
  useEffect(() => {
    document.title = `${title} | Saptashwa Ray`;
  }, [title]);
}
