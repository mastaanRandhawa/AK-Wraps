import fs from 'node:fs';
fs.mkdirSync('dist/services/car-wraps', { recursive:true });
fs.cpSync('vinyl-page','dist/vinyl-assets',{recursive:true});
fs.copyFileSync('vinyl-page/index.html','dist/services/car-wraps/index.html');
fs.unlinkSync('dist/vinyl-assets/index.html');
fs.writeFileSync('dist/vinyl-assets/booking-config.js', 'window.WRAP_FORM_KEY='+JSON.stringify(process.env.VITE_WEB3FORMS_KEY?.trim() || '')+';');
fs.mkdirSync('dist/services/vinyl-wraps',{recursive:true});
fs.writeFileSync('dist/services/vinyl-wraps/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/services/car-wraps/"><link rel="canonical" href="https://akwraps.ca/services/car-wraps/"><title>Vinyl Wraps | AK Wraps &amp; Customs</title></head><body><a href="/services/car-wraps/">Explore vinyl wraps</a></body></html>');
console.log('Built vinyl wraps page and booking integration.');
