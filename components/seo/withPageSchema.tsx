import { type PageParams, type PageProps, type PageSeo, readPageSeo } from '@/lib/seo/page-seo'
import { buildPageGraph, type SchemaNode, serializeJsonLd } from '@/lib/seo/structured-data'
import type { Metadata } from 'next'
import type { ComponentType, ReactNode } from 'react'

type PageComponent<P extends PageParams> =
  | ComponentType<PageProps<P>>
  | ((props: PageProps<P>) => ReactNode | Promise<ReactNode>)

type ExtraNodes<P extends PageParams> = (props: PageProps<P>, seo: PageSeo) => SchemaNode[] | Promise<SchemaNode[]>

async function PageSchema<P extends PageParams>({
  props,
  generateMetadata,
  extra,
}: {
  props: PageProps<P>
  generateMetadata: (props: PageProps<P>) => Promise<Metadata>
  extra?: ExtraNodes<P>
}) {
  const [params, metadata] = await Promise.all([props.params, generateMetadata(props)])
  let seo = readPageSeo(metadata, params)
  let source = props
  // An untranslated page names the English one as its original, so it must describe it with exactly the same data.
  if (seo.locale !== params.locale) {
    const original = { ...params, locale: seo.locale }
    source = { ...props, params: Promise.resolve(original) }
    seo = readPageSeo(await generateMetadata(source), original)
  }
  const nodes = buildPageGraph(seo, extra ? await extra(source, seo) : [])
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(nodes) }} />
}

/** Adds server-rendered JSON-LD after a page. Its text comes from the page's own metadata, so they always agree. */
export function withPageSchema<P extends PageParams = PageParams>(
  Page: PageComponent<P>,
  generateMetadata: (props: PageProps<P>) => Promise<Metadata>,
  extra?: ExtraNodes<P>,
) {
  const Component = Page as ComponentType<PageProps<P>>
  return function PageWithSchema(props: PageProps<P>) {
    return (
      <>
        <Component {...props} />
        <PageSchema props={props} generateMetadata={generateMetadata} extra={extra} />
      </>
    )
  }
}
