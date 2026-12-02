'use client';

/* eslint-disable @next/next/no-img-element */
import {useEffect, useState} from 'react';
import {brand, formatPrice, products} from '../content';
import {bagCount, bagStore, useBag, useBagOpen, useFlash} from '../lib/bag';

/** Slide-in bag on the right, plus the small toast that confirms each add. */
export function BagDrawer() {
  const bag = useBag();
  const open = useBagOpen();
  const flash = useFlash();
  // The toast shows until its own add has been on screen for 2.6 s; a newer add re-arms it.
  const [dismissed, setDismissed] = useState(0);
  const flashed = flash ? products.find((x) => x.id === flash.id) : undefined;
  const toast = flash && flash.at !== dismissed ? (flashed ? flashed.name.join(' ') : 'The Deep End set') : null;

  useEffect(() => {
    if (!flash) return;
    const at = flash.at;
    const t = window.setTimeout(() => setDismissed(at), 2600);
    return () => window.clearTimeout(t);
  }, [flash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && bagStore.setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const lines = products.filter((p) => bag[p.id]);
  const subtotal = lines.reduce((a, p) => a + p.price * bag[p.id], 0);
  const count = bagCount(bag);

  // Same hand-off as the main site's bag: the atelier confirms the pieces on WhatsApp.
  const reserve = () => {
    const text = [
      `Hello ${brand.house}, I'd like to reserve from ${brand.collection}:`,
      ...lines.map((p) => `• ${p.name.join(' ')} × ${bag[p.id]} — ${formatPrice(p.price * bag[p.id])}`),
      `Total: ${formatPrice(subtotal)}`,
    ].join('\n');
    window.open(`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Toast */}
      <div
        role="status"
        className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-700 ease-silk ${
          toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <div className="flex items-center gap-4 rounded-full bg-ink-2/90 py-2 pr-2 pl-5 text-bone shadow-[0_20px_60px_-15px_rgb(43_240_238/0.35)] ring-1 ring-paraiba/25 backdrop-blur-md">
          <span className="size-1.5 rounded-full bg-paraiba shadow-[0_0_12px_2px_rgb(43_240_238/0.8)]" />
          <span className="text-[13px] whitespace-nowrap">
            <span className="text-bone/55">Added</span> {toast}
          </span>
          <button type="button" onClick={() => bagStore.setOpen(true)} className="label rounded-full bg-bone px-4 py-2 text-ink">
            View bag
          </button>
        </div>
      </div>

      {/* Scrim */}
      <div
        aria-hidden
        onClick={() => bagStore.setOpen(false)}
        className={`fixed inset-0 z-50 bg-ink/60 backdrop-blur-[2px] transition-opacity duration-700 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />

      <aside
        aria-label="Shopping bag"
        aria-hidden={!open}
        data-lenis-prevent
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[460px] flex-col bg-ink-2 text-bone transition-transform duration-[900ms] ease-drawer ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-bone/10 px-7 py-6">
          <p className="display text-[34px]">
            Your <em className="text-paraiba">bag</em>
          </p>
          <button type="button" onClick={() => bagStore.setOpen(false)} className="label text-bone/60 hover:text-bone">
            Close ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-4">
          {lines.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="display text-[40px] text-bone/80">
                  Still <em>water.</em>
                </p>
                <p className="mt-3 text-[13px] text-bone/45">Your bag is empty — scroll the film and add a piece.</p>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-bone/10">
              {lines.map((p) => (
                <li key={p.id} className="flex gap-4 py-5">
                  <div className="size-24 shrink-0 overflow-hidden rounded-2xl bg-[#cfcac5]">
                    <img src={p.image} alt="" className="h-full w-full scale-125 object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="label text-bone/40">N°{p.index}</p>
                    <p className="display mt-1 text-[24px]">
                      {p.name[0]} <em>{p.name[1]}</em>
                    </p>
                    <p className="mt-1 text-[12px] text-bone/45">{p.material}</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="label flex items-center rounded-full border border-bone/15 text-bone/70">
                        <button type="button" aria-label="Decrease" className="px-3 py-1.5" onClick={() => bagStore.set(p.id, bag[p.id] - 1)}>
                          −
                        </button>
                        <span className="w-4 text-center tabular-nums">{bag[p.id]}</span>
                        <button type="button" aria-label="Increase" className="px-3 py-1.5" onClick={() => bagStore.set(p.id, bag[p.id] + 1)}>
                          +
                        </button>
                      </div>
                      <p className="text-[14px] tabular-nums">{formatPrice(p.price * bag[p.id])}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-bone/10 px-7 pt-5 pb-7">
          <div className="flex items-baseline justify-between">
            <p className="label text-bone/50">
              Subtotal · {count} item{count === 1 ? '' : 's'}
            </p>
            <p className="display text-[30px] tabular-nums">{formatPrice(subtotal)}</p>
          </div>
          <p className="mt-1 text-[11.5px] text-bone/35">Complimentary insured delivery and engraving.</p>
          <button
            type="button"
            disabled={!lines.length}
            onClick={reserve}
            className="glint label mt-5 h-13 w-full rounded-full bg-paraiba py-4 text-ink transition-opacity disabled:opacity-30"
          >
            <span className="relative z-10">Reserve on WhatsApp</span>
          </button>
          <p className="mt-3 text-center text-[10.5px] text-bone/30">Our atelier confirms stones, size and price on WhatsApp.</p>
        </div>
      </aside>
    </>
  );
}
