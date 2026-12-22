/* © 2026 Robert Potau Nuñez. Dibuixos de personatges propis. */
const SKIN=['#fbe0cc','#f2c6a0','#dca06f','#b97a4a','#8a5432','#5a3622'];
const HAIRC=['#1f1a1d','#4b2e20','#8b5328','#d9a441','#b8432f','#6d5bd0'];
const JACK=['#d6453d','#2f6fd0','#1b8f6b','#6a49c2','#e79a1f','#29363d'];
const HAIR=['curt','rinxols','afro','llarg','cua','monyo','trenes','hijab','gorra','rapat'];
const EXTRA=['res','ulleres','cascos','pigues'];
function face(o,s,sq){
 const k=SKIN[o.k%6],kd=`color-mix(in srgb,${k} 82%,#5a1e10)`,h=HAIRC[o.h%6],j=JACK[o.j%6],st=o.s;
 const front='<path d="M28 45C25 21 40 16 51 16c17 0 23 13 21 29-3-8-6-12-12-15-9 4-20 3-26 6-3 3-5 5-6 9z" fill="'+h+'"/>';
 const part='<path d="M28 46C27 24 40 18 50 18s23 6 22 28c-6-5-12-11-17-19-6 9-16 15-27 19z" fill="'+h+'"/>';
 let back='',top='';
 if(st=='curt')top=front;
 if(st=='rapat')top=`<path d="M29 42C28 22 41 18 50 18s22 4 21 24c-3-8-7-12-21-12s-18 4-21 12z" fill="${h}" opacity=".72"/>`;
 if(st=='rinxols')top=[[31,36,7],[34,27,8],[43,21,8],[53,20,8.5],[63,24,8],[69,33,7.5],[40,30,6],[52,28,6],[61,31,6]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${h}"/>`).join('');
 if(st=='afro'){back=`<circle cx="50" cy="36" r="29" fill="${h}"/>`;top=`<path d="M29 42c2-14 10-18 21-18s19 4 21 18c-6-7-12-9-21-9s-15 2-21 9z" fill="${h}"/>`}
 if(st=='llarg'){back=`<path d="M25 46C22 15 78 15 75 46l4 34c-9 5-17 3-19-6H40c-2 9-10 11-19 6z" fill="${h}"/>`;top=part}
 if(st=='cua'){back=`<path d="M68 26c18-4 24 14 17 30-2 7-6 11-10 12 3-12 1-24-10-30z" fill="${h}"/>`;top=front}
 if(st=='monyo'){back=`<circle cx="50" cy="12" r="10" fill="${h}"/>`;top=part}
 if(st=='trenes'){back=[24,76].map(x=>[50,59,68,77].map((y,i)=>`<ellipse cx="${x+(x<50?-1:1)*i}" cy="${y}" rx="6" ry="6.5" fill="${h}"/>`).join('')+`<rect x="${x-6+(x<50?-3:3)}" y="81" width="8" height="4" rx="2" fill="${j}"/>`).join('');top=part}
 if(st=='gorra'){back=`<path d="M29 40h42v18l-4 4V44H33v18l-4-4z" fill="${h}"/>`;top=`<path d="M28 36C28 20 39 14 50 14s22 6 22 22z" fill="${j}"/><path d="M26 35h52c6 0 7 6 1 6-16-3-34-3-53 0z" fill="color-mix(in srgb,${j} 72%,#000)"/>`}
 const ear=`<circle cx="30" cy="47" r="4.5" fill="${kd}"/><circle cx="70" cy="47" r="4.5" fill="${kd}"/>`;
 const hij=st=='hijab';
 const headg=hij?`<path d="M50 13c-23 0-29 19-27 40 1 15-2 24-8 33 20 12 50 12 70 0-6-9-9-18-8-33 2-21-4-40-27-40z" fill="${h}"/><path d="M31 74c12 9 28 8 40-3" stroke="#0003" stroke-width="2.5" fill="none"/><ellipse cx="50" cy="47" rx="18.5" ry="22" fill="${k}"/>`
  :`${ear}<path d="M30 42c0-16 8-22 20-22s20 6 20 22c0 17-9 27-20 27S30 59 30 42z" fill="${k}"/>`;
 const ex=(o.x=='ulleres'?'<g fill="#fff6" stroke="#20242c" stroke-width="2.2"><rect x="34" y="41" width="13" height="10" rx="4.5"/><rect x="53" y="41" width="13" height="10" rx="4.5"/><path d="M47 45h6"/></g>':'')
  +(o.x=='cascos'?`<path d="M28 46C26 12 74 12 72 46" fill="none" stroke="#20242c" stroke-width="4"/><rect x="23" y="41" width="9" height="15" rx="4.5" fill="#20242c"/><rect x="68" y="41" width="9" height="15" rx="4.5" fill="#20242c"/>`:'')
  +(o.x=='pigues'?`<g fill="${kd}"><circle cx="38" cy="53" r="1.1"/><circle cx="41" cy="55" r="1.1"/><circle cx="62" cy="53" r="1.1"/><circle cx="59" cy="55" r="1.1"/></g>`:'');
 return `<svg class="av${sq?' q':''}" width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="color-mix(in srgb,${j} 26%,#fff)"/>${back}
 <path d="M10 102c0-20 16-27 40-27s40 7 40 27z" fill="${j}"/><path d="M10 102c0-14 7-21 17-24l3 24zM90 102c0-14-7-21-17-24l-3 24z" fill="#fff" opacity=".88"/><path d="M42 62h16v13c-3 6-13 6-16 0z" fill="${kd}"/><path d="M39 75c3 8 19 8 22 0l4 2c-4 12-26 12-30 0z" fill="#fff"/>
 ${headg}<g fill="#20242c"><ellipse cx="41.500" cy="46" rx="2.300" ry="3"/><ellipse cx="58.500" cy="46" rx="2.300" ry="3"/></g><path d="M37.500 39.500q4-2.500 7.500-.5M55 39q4-2 7.500.5" stroke="#20242c" stroke-width="1.700" fill="none" stroke-linecap="round"/><path d="M43 56.500q7 6.500 14 0" stroke="#20242c" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M50 48.500v4" stroke="${kd}" stroke-width="2.200" stroke-linecap="round"/>${top}${ex}</svg>`}
const ANIM=['🦊','🐼','🦉','🐯','🐸','🦄','🐙','🐝','🦖','🐧','🦋','🐺'];
