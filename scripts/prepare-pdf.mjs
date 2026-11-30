import {mkdir,cp} from 'node:fs/promises';
const dest='frontend/vendor/pdfjs';await mkdir(dest,{recursive:true});for(const f of ['pdf.mjs','pdf.worker.mjs'])await cp('node_modules/pdfjs-dist/legacy/build/'+f,dest+'/'+f);for(const f of ['standard_fonts','cmaps','LICENSE'])await cp('node_modules/pdfjs-dist/'+f,dest+'/'+f,{recursive:true});console.log('Lector PDF local preparado.');
