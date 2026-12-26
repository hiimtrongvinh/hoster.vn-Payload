import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  return [
    internetExplorerRedirect,
    {
      source: '/ten-mien/kiem-tra',
      destination: '/ten-mien#kiem-tra',
      permanent: true,
    },
    {
      source: '/ten-mien/bao-mat-thong-tin',
      destination: '/ten-mien#bao-mat-thong-tin',
      permanent: true,
    },
    {
      source: '/ten-mien/bao-ve-an-toan',
      destination: '/ten-mien#bao-ve-an-toan',
      permanent: true,
    },
    {
      source: '/dich-vu/tich-hop-he-thong',
      destination: '/giai-phap/tich-hop-he-thong',
      permanent: true,
    },
    {
      source: '/dai-ly',
      destination: '/giai-phap/dai-ly',
      permanent: true,
    },
    {
      source: '/chinh-sach/cam-ket',
      destination: '/cam-ket',
      permanent: true,
    },
    {
      source: '/chinh-sach/quy-dinh-su-dung',
      destination: '/quy-dinh-su-dung',
      permanent: true,
    },
    {
      source: '/chinh-sach/bao-mat',
      destination: '/chinh-sach-bao-mat',
      permanent: true,
    },
    {
      source: '/chinh-sach-va-quy-dinh-chung',
      destination: '/chinh-sach-su-dung',
      permanent: true,
    },
  ]
}
