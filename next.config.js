const postRedirects = require('./postRedirects.json');

module.exports = {
  async redirects() {
    return Object.entries(postRedirects).map(([oldId, newId]) => ({
      source: `/posts/${oldId}`,
      destination: `/posts/${newId}`,
      statusCode: 308,
    }));
  },
};