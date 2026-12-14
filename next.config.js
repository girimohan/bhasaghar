const { PHASE_PRODUCTION_BUILD } = require('next/constants')

module.exports = phase => {
  // The database URL is read at request time on the server. Warn rather than fail so
  // CI can build without a database.
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.DATABASE_URL && !process.env.POSTGRES_URL) {
    console.warn('DATABASE_URL is not set. Set it to the Neon connection string before running the app.')
  }
  return {
    poweredByHeader: false,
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
