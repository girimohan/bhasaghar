const { PHASE_PRODUCTION_BUILD } = require('next/constants')

module.exports = phase => {
  // The database URL is read at request time on the server. Warn rather than fail so
  // CI can build without a database.
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.DATABASE_URL && !process.env.POSTGRES_URL) {
    console.warn('DATABASE_URL is not set. Set it to the Neon connection string before running the app.')
  }
  return {
    poweredByHeader: false,
    // These routes are account utilities (not public educational content).
    // Keep them crawlable so search engines can read the noindex response header;
    // all existing authentication and authorization checks still apply.
    async headers() {
      const accountRoutes = ['/admin/:path*', '/student/:path*', '/parent/:path*', '/teacher/:path*',
        '/login', '/register', '/forgot-password', '/reset-password', '/set-password', '/api/:path*']
      return accountRoutes.map(source => ({
        source, headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      }))
    },
    // The GK quiz first lived at /learn/quiz?quiz=gk: keep those links working.
    async redirects() {
      return ['learn', 'student'].map(area => ({
        source: `/${area}/quiz`,
        has: [{ type: 'query', key: 'quiz', value: 'gk' }],
        destination: `/${area}/gk`,
        permanent: false,
      }))
    },
  }
}
