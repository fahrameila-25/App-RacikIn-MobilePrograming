const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// FIX: Supabase JS (lewat @supabase/realtime-js) menggunakan package "ws" yang
// memakai Node.js package-exports field ("stream", "http", dll). Metro secara
// default mencoba resolusi lewat "exports" field itu, padahal React Native
// runtime tidak punya modul Node bawaan. Menonaktifkan unstable_enablePackageExports
// membuat Metro kembali ke resolusi "main"/"browser" field biasa yang aman untuk RN.
config.resolver.unstable_enablePackageExports = false;

module.exports = config;