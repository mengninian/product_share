const { decodeShare } = require('./api');

const SHARE_PATTERN = /￥([A-Za-z0-9_-]+)￥/;

function extractCodeFromText(text) {
  const match = text.match(SHARE_PATTERN);
  return match ? match[1] : null;
}

module.exports = { extractCodeFromText, SHARE_PATTERN };
