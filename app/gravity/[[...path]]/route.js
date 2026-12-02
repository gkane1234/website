// The portfolio iframe loads /gravity/* from gkane1234/gravity `website/`.
// That folder is what the Vercel project gravity-website deploys. Framing the
// vercel.app hostname fails (Deployment Protection + X-Frame-Options: DENY),
// so this route serves the same files same-origin under the portfolio banner.
const UPSTREAM_ROOT =
  'https://raw.githubusercontent.com/gkane1234/gravity/main/website'

const CONTENT_TYPES = {
  css: 'text/css; charset=utf-8',
  gif: 'image/gif',
  html: 'text/html; charset=utf-8',
  ico: 'image/x-icon',
  jpeg: 'image/jpeg',
  jpg: 'image/jpeg',
  js: 'text/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8',
  map: 'application/json; charset=utf-8',
  md: 'text/plain; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  mp4: 'video/mp4',
  png: 'image/png',
  svg: 'image/svg+xml',
  txt: 'text/plain; charset=utf-8',
  wasm: 'application/wasm',
  webm: 'video/webm',
  webp: 'image/webp',
  woff: 'font/woff',
  woff2: 'font/woff2',
}

const RESPONSE_HEADERS = {
  'Cache-Control': 'private, no-store, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Cloudflare-CDN-Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
}

export const dynamic = 'force-dynamic'
export const revalidate = 0
export const fetchCache = 'force-no-store'

function upstreamPath(segments) {
  const parts = segments?.length ? segments : ['index.html']
  if (parts.length > 16) return null
  for (const part of parts) {
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(part)) return null
  }
  return parts.map((part) => encodeURIComponent(part)).join('/')
}

function contentTypeFor(filename) {
  const extension = filename.includes('.')
    ? filename.slice(filename.lastIndexOf('.') + 1).toLowerCase()
    : ''
  return CONTENT_TYPES[extension] || 'application/octet-stream'
}

function withExternalLinksInNewTab(html) {
  // GitHub refuses to load inside the portfolio iframe (X-Frame-Options).
  // Source / Releases and other absolute links must leave the frame.
  return html.replace(/<a\b([^>]*)>/gi, (tag, attrs) => {
    if (!/\bhref\s*=\s*(["'])https?:\/\//i.test(attrs)) return tag
    if (/\btarget\s*=/i.test(attrs)) return tag

    let next = attrs
    if (/\brel\s*=\s*(["'])(.*?)\1/i.test(next)) {
      next = next.replace(/\brel\s*=\s*(["'])(.*?)\1/i, (_, quote, value) => {
        const parts = new Set(value.split(/\s+/).filter(Boolean))
        parts.add('noopener')
        parts.add('noreferrer')
        return `rel=${quote}${[...parts].join(' ')}${quote}`
      })
    } else {
      next += ' rel="noopener noreferrer"'
    }
    next += ' target="_blank"'
    return `<a${next}>`
  })
}

function withFreshAssetUrls(text, contentType, version) {
  if (contentType.startsWith('text/html')) {
    const versioned = text.replace(
      /(\s(?:src|href)=["'])(?!(?:[a-z][a-z0-9+.-]*:|\/\/|#|data:))([^"'?#]+)(["'])/gi,
      `$1$2?v=${version}$3`,
    )
    return withExternalLinksInNewTab(versioned)
  }
  if (contentType.includes('javascript')) {
    return text
      .replace(
        /((?:from|import)\s*["'])(\.\.?\/[^"'?#]+)(["'])/g,
        `$1$2?v=${version}$3`,
      )
      .replace(
        /(new URL\(\s*["'])(\.\.?\/[^"'?#]+)(["'])/g,
        `$1$2?v=${version}$3`,
      )
  }
  return text
}

export async function GET(request, { params }) {
  const relativePath = upstreamPath(params.path)
  if (!relativePath) {
    return new Response('Not found', { status: 404, headers: RESPONSE_HEADERS })
  }

  const upstreamHeaders = {}
  const range = request.headers.get('range')
  if (range) upstreamHeaders.Range = range

  let source
  try {
    source = await fetch(`${UPSTREAM_ROOT}/${relativePath}`, {
      cache: 'no-store',
      headers: upstreamHeaders,
    })
  } catch {
    return new Response('GravityChunk source is unavailable.', {
      status: 502,
      headers: RESPONSE_HEADERS,
    })
  }

  if (source.status === 404) {
    return new Response('Not found', { status: 404, headers: RESPONSE_HEADERS })
  }
  if (!source.ok && source.status !== 206) {
    return new Response('GravityChunk source is unavailable.', {
      status: 502,
      headers: RESPONSE_HEADERS,
    })
  }

  const filename = decodeURIComponent(
    relativePath.slice(relativePath.lastIndexOf('/') + 1),
  )
  const contentType = contentTypeFor(filename)
  const version = Date.now().toString(36)
  const headers = {
    ...RESPONSE_HEADERS,
    'Content-Type': contentType,
  }
  for (const h of ['accept-ranges', 'content-range', 'content-length']) {
    const val = source.headers.get(h)
    if (val) headers[h] = val
  }

  let body
  if (
    contentType.startsWith('text/') ||
    contentType.includes('javascript') ||
    contentType.includes('json')
  ) {
    const text = await source.text()
    body = withFreshAssetUrls(text, contentType, version)
    delete headers['content-length']
  } else {
    body = await source.arrayBuffer()
  }

  return new Response(body, {
    status: source.status === 206 ? 206 : 200,
    headers,
  })
}
