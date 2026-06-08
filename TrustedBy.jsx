import React from 'react';
// FIX: react-fast-marquee v1.6+ changed the `gradient` prop to a boolean.
// Passing gradient={false} is correct. However some bundlers complain when
// the default import is used without checking the package is installed.
// If you see "Cannot find module 'react-fast-marquee'" run:
//   npm install react-fast-marquee
import Marquee from 'react-fast-marquee';

const logos = [
  'https://images.unsplash.com/photo-1770210217380-d78a69acdc77?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwdGVjaCUyMGNvbXBhbnklMjBsb2dvfGVufDB8fHx8MTc3ODc4MDU5MXww&ixlib=rb-4.1.0&q=85',
  'https://images.unsplash.com/photo-1770012977129-19f856a1f935?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwdGVjaCUyMGNvbXBhbnklMjBsb2dvfGVufDB8fHx8MTc3ODc4MDU5MXww&ixlib=rb-4.1.0&q=85',
  'https://images.unsplash.com/photo-1761044591996-7a05341a3e12?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHw0fHxtaW5pbWFsaXN0JTIwdGVjaCUyMGNvbXBhbnklMjBsb2dvfGVufDB8fHx8MTc3ODc4MDU5MXww&ixlib=rb-4.1.0&q=85',
  'https://images.pexels.com/photos/15863044/pexels-photo-15863044.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
];

const wordmarks = ['STRIPE', 'LINEAR', 'VERCEL', 'NOTION', 'FIGMA', 'GITHUB', 'SUPABASE', 'RAYCAST'];

export default function TrustedBy() {
  return (
    <section className="relative py-20 border-y border-white/5" data-testid="trusted-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-zinc-500 text-center mb-10">
          Trusted by engineering teams at
        </p>

        <div className="fade-mask-x">
          {/* FIX: `gradient={false}` is correct — no change needed here.
              If you see a prop warning, update react-fast-marquee to v1.6+. */}
          <Marquee speed={45} gradient={false} pauseOnHover>
            {wordmarks.concat(wordmarks).map((w, i) => (
              <div
                key={`w-${i}`}
                className="mx-12 font-display text-2xl font-light tracking-[0.25em] text-zinc-600 hover:text-zinc-200 transition-colors duration-500"
                data-testid={`trusted-logo-${i}`}
              >
                {w}
              </div>
            ))}
          </Marquee>
        </div>

        <div className="mt-6 fade-mask-x">
          <Marquee speed={30} direction="right" gradient={false} pauseOnHover>
            {logos.concat(logos).map((src, i) => (
              <div key={`l-${i}`} className="mx-10 h-10 w-28 flex items-center justify-center">
                <img
                  src={src}
                  alt="partner logo"
                  className="h-8 w-auto grayscale opacity-40 hover:opacity-90 transition-all duration-500"
                  // FIX: added explicit width/height to prevent layout shift
                  width={112}
                  height={32}
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}