import { useState } from 'react';
import { asset } from '../lib/asset';

/** Logo tile with a text fallback while (or if) the image is unavailable. */
export function Logo({ file, fallback }: { file?: string; fallback: string }) {
  const [ok, setOk] = useState(false);
  const [bad, setBad] = useState(false);
  return (
    <div className="logo">
      {!ok && <span>{fallback}</span>}
      {file && !bad && <img src={asset(file)} alt="" onLoad={() => setOk(true)} onError={() => setBad(true)} />}
    </div>
  );
}
