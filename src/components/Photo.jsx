import { Utensils } from 'lucide-react';
import { useState } from 'react';

// A cropped photo with a loading state, and a neutral panel if the file is missing.
// Size and shape come from `className` on the wrapper.
export default function Photo({ src, alt, className = '', imgClassName = '', eager = false }) {
  const [status, setStatus] = useState('loading');

  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      {status === 'loading' && <div className="absolute inset-0 animate-pulse bg-orange-100" />}
      {status === 'error' ? (
        <div role="img" aria-label={alt} className="absolute inset-0 grid place-items-center text-brand-dark">
          <Utensils aria-hidden="true" className="size-10" />
        </div>
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}${src}`}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
          className={`absolute inset-0 size-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
