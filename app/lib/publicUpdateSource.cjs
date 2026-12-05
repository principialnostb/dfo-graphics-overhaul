'use strict';

const publicUpdateSources = Object.freeze({
  legacy: 'principialnostb/daggerfall-js-source',
  standalone: 'principialnostb/dfo-graphics-overhaul',
});

function publicUpdateSource(value, repository) {
  if (typeof value === 'string' && Object.hasOwn(publicUpdateSources, value)) return value;
  return repository === publicUpdateSources.standalone ? 'standalone' : 'legacy';
}

module.exports = { publicUpdateSource, publicUpdateSources };
