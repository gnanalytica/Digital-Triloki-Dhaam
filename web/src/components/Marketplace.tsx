'use client';
import { useRef, useState } from 'react';
import { LOCALE, tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import type { WebsitePujaItem, WebsitePujaPreview } from '@/lib/website-community';

export function Marketplace({ lang, site, items, previews }: { lang: Lang; site: Site; items: WebsitePujaItem[]; previews: WebsitePujaPreview[] }) {
  const T = tr(lang), [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | 'murtis' | 'mala'>('all');
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<WebsitePujaItem | WebsitePujaPreview | null>(null);
  const [photo, setPhoto] = useState(0);
  const selectedPhotos = selected ? [...new Set([selected.image, ...('images' in selected ? selected.images ?? [] : [])])] : [];
  const price = (item: WebsitePujaItem) => {
    const format = new Intl.NumberFormat(LOCALE[lang], { style: 'currency', currency: item.currency, minimumFractionDigits: 0, maximumFractionDigits: 2 });
    return item.priceMax !== undefined && item.priceMax !== item.price ? `${format.format(item.price)}–${format.format(item.priceMax)}` : format.format(item.price);
  };
  const preview = !items.length;
  const products = (preview ? previews : items).filter(item => (category === 'all' || (category === 'mala' ? item.id === 'mala' : item.id !== 'mala')) && [item.name.nl, item.name.en ?? '', item.name.hi ?? ''].some(name => name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())));
  return <div className="marketplace" id="products">
    <div className="store-section-heading"><div><h2>{T.t('shop_h')}</h2><p>{T.t('store_product_note')}</p></div><span className="store-item-count" role="status">{products.length} {T.t('store_items')}</span></div>
    <div className="marketplace-toolbar">
      {!preview && <div className="marketplace-filters" role="group" aria-label={T.t('store_categories')}>{(['all', 'murtis', 'mala'] as const).map(value => <button type="button" key={value} aria-pressed={value === category} onClick={() => setCategory(value)}>{T.t(`store_filter_${value}`)}</button>)}</div>}
      <label className="marketplace-search"><span>{T.t('catalogue_search')}</span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></svg><input type="search" value={query} onChange={event => setQuery(event.target.value)} /></span></label>
      {preview && <p className="marketplace-note">{T.t('catalogue_preview')}</p>}
    </div>
    <div className="marketplace-grid">{products.map(product => {
      const item = !preview ? items.find(item => item.id === product.id) : undefined;
      return <article className="market-product" key={product.id}>
        <button type="button" className="market-product-image" aria-label={`${T.t('photo_enlarge')}: ${T.L(product.name)}`} onClick={() => { setPhoto(0); setSelected(product); dialog.current?.showModal(); }}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={product.image} alt={T.L(product.name)} loading="lazy" />{preview && <span>{T.t('catalogue_example')}</span>}</button>
        <div className="market-product-copy"><div className="market-product-title"><h3 translate="no">{T.L(product.name)}</h3>{item && <p className="market-price">{price(item)}</p>}</div>{item && <><p className="market-product-description">{T.L(item.description)}</p><small className="market-availability">{T.t(item.available ? 'puja_available' : 'puja_unavailable')}</small></>}
        <a href={`https://wa.me/${site.temple.tel.replace('+', '')}?text=${encodeURIComponent(`${T.t('shop_msg')} ${T.L(product.name)}`)}`} target="_blank" rel="noopener noreferrer">{T.t('catalogue_ask')}<span aria-hidden="true">↗</span></a></div>
      </article>;
    })}</div>
    <dialog ref={dialog} className="market-product-dialog" aria-labelledby="product-preview-title" onClose={() => setSelected(null)} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
    }}>
      <form method="dialog"><button className="photo-dialog-close" aria-label={T.t('photo_close')}><span aria-hidden="true">×</span></button></form>
      {selected && <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={selectedPhotos[photo]} alt={T.L(selected.name)} />
        <figcaption id="product-preview-title" translate="no">{T.L(selected.name)}</figcaption>
        {selectedPhotos.length > 1 && <div className="product-photo-options" role="group" aria-label={T.t('product_photos')}>
          {selectedPhotos.map((src, index) => <button key={src} type="button" aria-pressed={photo === index} aria-label={`${T.t('product_photo')} ${index + 1}`} onClick={() => setPhoto(index)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" />
          </button>)}
        </div>}
      </figure>}
    </dialog>
    {!products.length && <div role="status" className="marketplace-empty"><p>{T.t('catalogue_empty')}</p><button type="button" onClick={() => { setQuery(''); setCategory('all'); }}>{T.t('store_reset')}</button></div>}
  </div>;
}
