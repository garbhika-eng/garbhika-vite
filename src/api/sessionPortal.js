export function sessionPortal(host,pathname,cached) {
 if(host==='admin.garbhika.com')return 'admin'
 if(host==='expert.garbhika.com')return 'expert'
 if(/^\/admin(?:-login)?(?:\/|$)/.test(pathname||''))return 'admin'
 if(/^\/expert(?:\/|$)/.test(pathname||''))return 'expert'
 if(['admin','superadmin','staff'].includes(cached?.role))return 'admin'
 return cached?.role==='expert'?'expert':'mother'
}
