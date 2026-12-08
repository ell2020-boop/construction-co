import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type RoutePath =
  | '/'
  | '/people'
  | '/built'
  | `/built/${string}`
  | '/capabilities'
  | '/craft'
  | '/contact';

export interface InquiryPrefill {
  typology?: string;
  area?: number;
  location?: string;
  drawingsStatus?: string;
  features?: string[];
  timeline?: string;
}

interface RouterContextValue {
  path: string;
  navigate: (to: string, prefill?: InquiryPrefill | null) => void;
  prefill: InquiryPrefill | null;
  clearPrefill: () => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
  prefill: null,
  clearPrefill: () => {},
});

const VALID_STATIC_ROUTES = new Set(['/', '/people', '/built', '/capabilities', '/craft', '/contact']);

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (VALID_STATIC_ROUTES.has(clean) || clean.startsWith('/built/')) {
    return clean;
  }
  return '/';
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return normalizePath(window.location.pathname);
    }
    return '/';
  });
  const [prefill, setPrefill] = useState<InquiryPrefill | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, nextPrefill?: InquiryPrefill | null) => {
    const normalized = normalizePath(to);
    if (nextPrefill !== undefined) {
      setPrefill(nextPrefill);
    }
    if (normalized !== path) {
      window.history.pushState({}, '', normalized);
      setPath(normalized);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [path]);

  const clearPrefill = useCallback(() => setPrefill(null), []);

  return (
    <RouterContext.Provider value={{ path, navigate, prefill, clearPrefill }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);
