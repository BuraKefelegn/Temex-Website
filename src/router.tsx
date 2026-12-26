import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  hash: '',
  navigate: () => {},
});

function parseLocation() {
  const rawPath = window.location.pathname || '/';
  const cleanPath = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : '/';
  return {
    pathname: cleanPath,
    hash: window.location.hash || '',
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [loc, setLoc] = useState(parseLocation);

  useEffect(() => {
    const onPopState = () => setLoc(parseLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const [rawPath, rawHash] = to.split('#');
    const targetPath = rawPath
      ? rawPath.length > 1
        ? rawPath.replace(/\/+$/, '')
        : '/'
      : window.location.pathname || '/';
    const targetHash = rawHash ? `#${rawHash}` : '';
    const fullUrl = `${targetPath}${targetHash}`;

    if (options?.replace) {
      window.history.replaceState({}, '', fullUrl);
    } else if (`${window.location.pathname}${window.location.hash}` !== fullUrl) {
      window.history.pushState({}, '', fullUrl);
    }

    setLoc({ pathname: targetPath, hash: targetHash });

    if (targetHash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(targetHash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname: loc.pathname, hash: loc.hash, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
}

export function Link({ to, replace, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      to.startsWith('http') ||
      to.startsWith('mailto:') ||
      to.startsWith('tel:')
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, { replace });
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
