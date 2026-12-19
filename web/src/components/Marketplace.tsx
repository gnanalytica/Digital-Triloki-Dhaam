'use client';
import { useState } from 'react';
import { LOCALE, tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import type { WebsitePujaItem, WebsitePujaPreview } from '@/lib/website-community';

export function Marketplace({ lang, site, items, previews }: { lang: Lang; site: Site; items: WebsitePujaItem[]; previews: WebsitePujaPreview[] }) {
  const T = tr(lang), [query, setQuery] = useState('');
  const preview = !items.length;
  const products = (preview ? previews : items).filter(item => T.L(item.name).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  return <div className="marketplace" id="products">
    <div className="marketplace-toolbar"><label><span>{T.t('catalogue_search')}</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>{preview && <p className="marketplace-note">{T.t('catalogue_preview')}</p>}</div>
    <div className="marketplace-grid">{products.map(product => {
      const item = !preview ? items.find(item => item.id === product.id) : undefined;
      return <article className="market-product" key={product.id}>
        <div className="market-product-image">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={product.image} alt={T.L(product.name)} loading="lazy" />{preview && <span>{T.t('catalogue_example')}</span>}</div>
        <div className="market-product-copy"><h3>{T.L(product.name)}</h3>{item && <><p>{T.L(item.description)}</p><p className="market-price">{new Intl.NumberFormat(LOCALE[lang], { style: 'currency', currency: item.currency }).format(item.price)}<small>{T.t(item.available ? 'puja_available' : 'puja_unavailable')}</small></p></>}
        <a href={`https://wa.me/${site.temple.tel.replace('+', '')}?text=${encodeURIComponent(`${T.t('shop_msg')} ${T.L(product.name)}`)}`} target="_blank" rel="noopener noreferrer">{T.t('catalogue_ask')}<span aria-hidden="true">↗</span></a></div>
      </article>;
    })}</div>
    {!products.length && <p role="status" className="marketplace-empty">{T.t('catalogue_empty')}</p>}
  </div>;
}
