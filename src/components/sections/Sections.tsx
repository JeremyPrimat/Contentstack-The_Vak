import { dayLabel, localizeHref, t, type Lang } from "@/lib/i18n";
import { Rte } from "@/lib/rte";
import { resolveSiteHref } from "@/lib/site";
import type { Cslp, Section } from "@/lib/types";
import { CtaButton, Media, ProductCard, SmartLink } from "../ui";

type SectionData<K extends string> = Section extends infer S ? (S extends Record<K, infer V> ? V : never) : never;
/** Edit tag for a field of this block, built from the block path when the entry has no value yet (new block). */
type Edit = (field: string) => Cslp;
type Props<K extends string> = { data: SectionData<K>; lang: Lang; edit?: Edit };

/** Field tag: the SDK's one when the field has a value, else one built from the block path (edit mode only). */
function tagOf(data: { $?: Record<string, Cslp> } | undefined, field: string, edit?: Edit, path = field): Cslp | undefined {
  return data?.$?.[field] ?? edit?.(path);
}

/**
 * Text field: its value, or, in edit mode, an empty tagged element showing a placeholder (CSS :empty::before),
 * so a block just added in Visual Builder looks like a template and the marketer can click and type in place.
 */
function Text({ as: Tag, value, tag, edit, placeholder, className }: { as: "h1" | "h2" | "h3" | "p" | "span"; value?: string; tag?: Cslp; edit?: Edit; placeholder: string; className?: string }) {
  if (value) return <Tag className={className} {...tag}>{value}</Tag>;
  if (!edit) return null;
  return <Tag className={[className, "vb-placeholder"].filter(Boolean).join(" ")} data-placeholder={placeholder} {...tag} />;
}

/** True when a rich text document has no visible text (Visual Builder creates new ones with one empty paragraph). */
function rteHasText(node: unknown): boolean {
  if (!node || typeof node !== "object") return false;
  const n = node as { text?: string; type?: string; children?: unknown[] };
  if (typeof n.text === "string") return n.text.trim().length > 0;
  if (n.type === "img" || n.type === "embed" || n.type === "reference") return true;
  return (n.children ?? []).some(rteHasText);
}

/** Empty reference/list field in edit mode: a dashed box that selects the field (Visual Builder opens its picker). */
function EmptyList({ edit, tag, label }: { edit?: Edit; tag?: Cslp; label: string }) {
  if (!edit) return null;
  return <div className="vb-placeholder-box" {...tag}>{label}</div>;
}

/** Button placeholder for an empty CTA label in edit mode. */
function CtaOrPlaceholder({ cta, lang, edit, path = "cta.label" }: { cta?: Parameters<typeof CtaButton>[0]["cta"]; lang: Lang; edit?: Edit; path?: string }) {
  if (cta?.label || !edit) return <CtaButton cta={cta} lang={lang} />;
  return <span className="btn btn-primary vb-placeholder" data-placeholder="Button label" {...(cta?.$?.label ?? edit(path))} />;
}

function HeroCarousel({ data, lang, edit }: Props<"hero_carousel">) {
  const slides = data.slides ?? [];
  if (!slides.length && edit)
    return (
      <section className="section container">
        <EmptyList edit={edit} tag={tagOf(data, "slides", edit)} label="Hero carousel: add a slide in the panel on the right →" />
      </section>
    );
  return (
    <section className="hero" {...data.$?.slides}>
      <div className="hero-track">
        {slides.map((s, i) => (
          <div key={i} className={`hero-slide activity-${s.activity ?? "all"}`} id={`slide-${i}`}>
            <Media asset={s.image} className="hero-media" tone="dark" label={edit && !s.image?.url ? "Add a background image" : undefined} cslp={tagOf(s, "image", edit, `slides.${i}.image`)} />
            <div className="hero-copy container">
              <Text as="p" className="eyebrow" value={s.eyebrow} tag={tagOf(s, "eyebrow", edit, `slides.${i}.eyebrow`)} edit={edit} placeholder="Eyebrow" />
              <Text as="h1" value={s.heading} tag={tagOf(s, "heading", edit, `slides.${i}.heading`)} edit={edit} placeholder="Add a headline" />
              <Text as="p" className="lede" value={s.subheading} tag={tagOf(s, "subheading", edit, `slides.${i}.subheading`)} edit={edit} placeholder="Add a subheading" />
              {/* Conversion metric of the hero A/B test (PersonalizeEvents). */}
              <span className="hero-cta" data-personalize-event="hero_cta_click">
                <CtaOrPlaceholder cta={s.cta} lang={lang} edit={edit} path={`slides.${i}.cta.label`} />
              </span>
            </div>
          </div>
        ))}
      </div>
      {slides.length > 1 ? (
        <nav className="hero-dots container" aria-label="Slides">
          {slides.map((s, i) => (
            <a key={i} href={`#slide-${i}`} aria-label={s.heading} />
          ))}
        </nav>
      ) : null}
    </section>
  );
}

function UniverseTiles({ data, lang, edit }: Props<"universe_tiles">) {
  return (
    <section className="section container">
      <Text as="h2" value={data.heading} tag={tagOf(data, "heading", edit)} edit={edit} placeholder="Add a heading" />
      {!data.tiles?.length ? <EmptyList edit={edit} tag={tagOf(data, "tiles", edit)} label="Brand tiles: add a tile in the panel on the right →" /> : null}
      <div className="grid grid-3">
        {(data.tiles ?? []).map((tile, i) => {
          const brand = tile.brand?.[0];
          return (
            <SmartLink key={i} href={tile.cta?.link?.href ?? brand?.site_url} lang={lang} className="universe-tile">
              <div className="universe-tile-inner" style={{ ["--tile" as string]: brand?.accent_color ?? "var(--accent)" }}>
                {tile.image?.url ? <Media asset={tile.image} className="universe-media" cslp={tile.$?.image} /> : null}
                <span className="universe-label" {...tile.$?.label}>{tile.label}</span>
                {brand ? <span className="universe-brand">{brand.title}</span> : null}
                {brand?.tagline ? <span className="universe-tagline">{brand.tagline}</span> : null}
              </div>
            </SmartLink>
          );
        })}
      </div>
    </section>
  );
}

function ProductCarousel({ data, lang, edit }: Props<"product_carousel">) {
  return (
    <section className="section container">
      <div className="section-head">
        <Text as="h2" value={data.heading} tag={tagOf(data, "heading", edit)} edit={edit} placeholder="Add a heading, e.g. Best sellers" />
        <CtaButton cta={data.cta} lang={lang} />
      </div>
      {!data.products?.length ? <EmptyList edit={edit} tag={tagOf(data, "products", edit)} label="Products: pick them in the panel on the right →" /> : null}
      <div className="rail" {...data.$?.products}>
        {(data.products ?? []).map((p) => (
          <ProductCard key={p.uid} product={p} lang={lang} />
        ))}
      </div>
    </section>
  );
}

function CampaignBanner({ data, lang, edit }: Props<"campaign_banner">) {
  const c = data.campaign?.[0];
  if (!c)
    return edit ? (
      <section className="section container">
        <EmptyList edit={edit} tag={tagOf(data, "campaign", edit)} label="Campaign banner: pick a campaign in the panel on the right →" />
      </section>
    ) : null;
  return (
    <section className={`campaign-banner layout-${data.layout ?? "full"}`}>
      <div className="container campaign-inner">
        <div className="campaign-copy">
          {c.eyebrow ? <p className="eyebrow" {...c.$?.eyebrow}>{c.eyebrow}</p> : null}
          <h2 {...c.$?.headline}>{c.headline}</h2>
          {c.summary ? <p className="lede" {...c.$?.summary}>{c.summary}</p> : null}
          <div className="actions">
            <CtaButton cta={c.cta} lang={lang} />
            {c.url ? (
              <SmartLink href={c.url} lang={lang} className="btn btn-ghost-light">
                {c.title} →
              </SmartLink>
            ) : null}
          </div>
        </div>
        <Media asset={c.hero_image} label={c.title} tone="dark" className="campaign-media" cslp={c.$?.hero_image} />
      </div>
    </section>
  );
}

function CategoryTiles({ data, lang, edit }: Props<"category_tiles">) {
  return (
    <section className="section container">
      <Text as="h2" value={data.heading} tag={tagOf(data, "heading", edit)} edit={edit} placeholder="Add a heading, e.g. Shop by category" />
      {!data.categories?.length ? <EmptyList edit={edit} tag={tagOf(data, "categories", edit)} label="Categories: pick them in the panel on the right →" /> : null}
      <div className="grid grid-2" {...data.$?.categories}>
        {(data.categories ?? []).map((cat) => (
          <SmartLink key={cat.uid} href={cat.url} lang={lang} className="category-tile">
            <Media asset={cat.image} tone="accent" className="category-media" />
            <div className="category-copy">
              <h3 {...cat.$?.title}>{cat.title}</h3>
              {cat.description ? <p {...cat.$?.description}>{cat.description}</p> : null}
            </div>
          </SmartLink>
        ))}
      </div>
    </section>
  );
}

function BrandGrid({ data, lang, edit }: Props<"brand_grid">) {
  return (
    <section className="section container" id="brands">
      <Text as="h2" value={data.heading} tag={tagOf(data, "heading", edit)} edit={edit} placeholder="Add a heading" />
      <Text as="p" className="lede narrow" value={data.intro} tag={tagOf(data, "intro", edit)} edit={edit} placeholder="Add an intro" />
      {!data.brands?.length ? <EmptyList edit={edit} tag={tagOf(data, "brands", edit)} label="Brands: pick them in the panel on the right →" /> : null}
      <div className="grid grid-3">
        {(data.brands ?? []).map((b) => (
          <div key={b.uid} className="brand-card" style={{ ["--brand" as string]: b.accent_color }}>
            <span className="brand-chip" />
            <h3 {...b.$?.title}>{b.url ? <a href={localizeHref(b.url, lang)}>{b.title}</a> : b.title}</h3>
            {b.tagline ? <p {...b.$?.tagline}>{b.tagline}</p> : null}
            <Rte doc={b.story} className="muted small" cslp={b.$?.story} />
            <p className="brand-links">
              {b.url ? <a href={localizeHref(b.url, lang)}>{t(lang).ourStory}</a> : null}
              {b.site_url ? <a href={resolveSiteHref(b.site_url, lang)}>{t(lang).visitSite} →</a> : null}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function StoryBlock({ data, lang, edit }: Props<"story_block">) {
  return (
    <section className={`section container story story-${data.image_position ?? "right"}`}>
      <div className="story-copy">
        <Text as="p" className="eyebrow" value={data.eyebrow} tag={tagOf(data, "eyebrow", edit)} edit={edit} placeholder="Eyebrow" />
        <Text as="h2" value={data.heading} tag={tagOf(data, "heading", edit)} edit={edit} placeholder="Add a heading" />
        {rteHasText(data.body) || !edit ? (
          <Rte doc={data.body} cslp={data.$?.body} />
        ) : (
          <div className="rte vb-placeholder" data-placeholder="Tell the story in a few sentences…" {...tagOf(data, "body", edit)} />
        )}
        <CtaOrPlaceholder cta={data.cta} lang={lang} edit={edit} />
      </div>
      <Media asset={data.image} tone="soft" className="story-media" label={edit && !data.image?.url ? "Add an image" : undefined} cslp={tagOf(data, "image", edit)} />
    </section>
  );
}

function StoreList({ data, lang, edit }: Props<"store_list">) {
  return (
    <section className="section container">
      <Text as="h2" value={data.heading} tag={tagOf(data, "heading", edit)} edit={edit} placeholder="Add a heading" />
      <Text as="p" className="lede narrow" value={data.intro} tag={tagOf(data, "intro", edit)} edit={edit} placeholder="Add an intro" />
      {!data.stores?.length ? <EmptyList edit={edit} tag={tagOf(data, "stores", edit)} label="Stores: pick them in the panel on the right →" /> : null}
      <div className="grid grid-2">
        {(data.stores ?? []).map((s) => (
          <article key={s.uid} className="store-card">
            <Media asset={s.image} label={s.city} tone="soft" className="store-media" cslp={s.$?.image} />
            <h3 {...s.$?.title}>{s.title}</h3>
            <p className="muted">
              {[s.address?.street, s.address?.postal_code, s.city, s.address?.country].filter(Boolean).join(", ")}
            </p>
            {s.opening_hours?.length ? (
              <dl className="hours">
                {s.opening_hours.map((h, i) => (
                  <div key={i}>
                    <dt>{dayLabel(h.day, lang)}</dt>
                    <dd>{h.opens && h.closes ? `${h.opens}–${h.closes}` : t(lang).closed}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {s.phone ? <p className="small">{s.phone}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}

/** Same value as VB_EmptyBlockParentClass in @contentstack/live-preview-utils (not imported: this is a server component). */
const VB_EMPTY_BLOCK_PARENT_CLASS = "visual-builder__empty-block-parent";

/**
 * Modular blocks → components. Unknown blocks are skipped so the model can grow ahead of the front end.
 * With edit tags (Live Preview, preview site), the list and every block get their own wrapper carrying
 * the block-level tags, so Visual Builder can select a block (also by its whitespace), move or delete it,
 * and show "+" before/after it, or in the empty list.
 */
export function Sections({ sections, lang, tags }: { sections?: Section[]; lang: Lang; tags?: Record<string, Cslp> }) {
  const list = sections ?? [];
  const blocks = list.map((section, i) => {
    const base = tags?.[`sections__${i}`]?.["data-cslp"];
    const type = Object.keys(section)[0];
    const edit: Edit | undefined = base ? (field) => ({ "data-cslp": `${base}.${type}.${field}` }) : undefined;
    const block = renderBlock(section, i, lang, edit);
    return tags ? (
      <div key={i} className="vb-block" {...tags[`sections__${i}`]}>
        {block}
      </div>
    ) : (
      block
    );
  });
  if (!tags) return <>{blocks}</>;
  return (
    <div {...tags.sections} data-add-direction="vertical" className={list.length ? "vb-blocks" : `vb-blocks ${VB_EMPTY_BLOCK_PARENT_CLASS}`}>
      {blocks}
    </div>
  );
}

function renderBlock(section: Section, i: number, lang: Lang, edit?: Edit) {
        const [type, data] = Object.entries(section)[0] ?? [];
        const key = `${type}-${i}`;
        switch (type) {
          case "hero_carousel":
            return <HeroCarousel key={key} data={data as never} lang={lang} edit={edit} />;
          case "universe_tiles":
            return <UniverseTiles key={key} data={data as never} lang={lang} edit={edit} />;
          case "product_carousel":
            return <ProductCarousel key={key} data={data as never} lang={lang} edit={edit} />;
          case "campaign_banner":
            return <CampaignBanner key={key} data={data as never} lang={lang} edit={edit} />;
          case "category_tiles":
            return <CategoryTiles key={key} data={data as never} lang={lang} edit={edit} />;
          case "brand_grid":
            return <BrandGrid key={key} data={data as never} lang={lang} edit={edit} />;
          case "story_block":
            return <StoryBlock key={key} data={data as never} lang={lang} edit={edit} />;
          case "store_list":
            return <StoreList key={key} data={data as never} lang={lang} edit={edit} />;
          default:
            return null;
        }
}
