import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: 'Dịch vụ Web Hosting tốc độ cao, VPS, Máy chủ riêng, Email doanh nghiệp và Tên miền uy tín từ Hoster Việt Nam.',
  images: [
    {
      url: `${getServerSideURL()}/website-template-OG.webp`,
    },
  ],
  siteName: 'Hoster.vn',
  title: 'Hoster.vn – Web Hosting, VPS & Tên Miền',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
