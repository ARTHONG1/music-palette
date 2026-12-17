'use strict';
const $=s=>document.querySelector(s),icon=k=>icons[k];
const tools=[
 ['song','1차시 · 창작','송 메이커','색깔 칸을 눌러 두 마디 가락을 만들고 악기로 연주해 보세요.','https://musiclab.chromeexperiments.com/Song-Maker/','#ede6ff','#6037bf'],
 ['paint','2차시 · 감상','Paint With Music','들은 음악을 선으로 표현하고 그림이 어떤 소리로 바뀌는지 들어 보세요.','https://artsandculture.google.com/experiment/paint-with-music/YAGuJyDB-XbbWg?hl=ko','#d6f6ed','#086c60'],
 ['padlet','작품 제출','패들렛','선생님이 제출 양식을 만들어요. 학생은 따로 받은 제출 링크로 작품을 보내세요.','https://padlet.com/','#fff0c5','#824807'],
 ['kandinsky','도입 활동','칸딘스키','여러 모양을 그려 소리의 차이를 찾아보세요. 소리까지 남기려면 화면 녹화가 필요해요.','https://musiclab.chromeexperiments.com/Kandinsky/','#ffe4e8','#902a52'],
 ['draw','더 해 보기','Draw.Audio','격자에 별이나 하트를 그려 보세요. Share로 곡을 들을 수 있는 링크를 만들어요.','https://draw.audio/simple','#e1edff','#284c9d'],
 ['canvas','교사 시연','Musical Canvas','그림을 보고 AI가 만든 배경 음악과 직접 그린 선의 소리를 비교해 보세요.','https://artsandculture.google.com/experiment/musical-canvas/6AF2kMdrQhI4tQ?hl=ko','#ffe6d4','#8b380d']
];
const art=[
'<g transform="rotate(-6 180 96)"><rect x="85" y="36" width="195" height="116" rx="14" fill="#9172ec"/><rect x="81" y="31" width="195" height="116" rx="14" fill="white"/>'+Array.from({length:32},(_,i)=>'<rect rx="2" stroke="none" x="'+(93+i%8*22)+'" y="'+(42+Math.floor(i/8)*18)+'" width="20" height="16" fill="'+([3,2,1,2,0,1,2,3][i%8]==Math.floor(i/8)?['#ed74a7','#9574ea','#54ceb3','#ffb84f'][Math.floor(i/8)]:'#f1eefb')+'"/>').join('')+'<circle cx="104" cy="132" r="8" fill="#7153db" stroke="none"/><path d="M102 128v8l6 -4" fill="white" stroke="none"/><path d="M132 132h100" stroke="#cecaee"/><circle cx="193" cy="132" r="5" fill="#6746df" stroke="none"/></g>',
'<g fill="none" stroke-width="15"><path d="M61 112 Q97 49 133 99T210 105" stroke="#936bee"/><path d="M65 130 Q97 70 133 118T221 116" stroke="#ff836d"/><path d="M77 90Q99 43 134 77T197 91" stroke="#ffcb46"/></g><g transform="rotate(39 218 87)"><path d="M209 93L210 12Q216 -6 225 12L228 93" fill="#ffaf54"/><path d="M206 78h24v23h-24Z" fill="#fff"/><path d="M206 101Q195 110 197 122T190 145Q254 133 230 101Z" fill="#7050e1"/><path d="M206 101Q196 110 197 122Q213 111 220 121T238 120Q239 109 230 101Z" fill="#ff887e"/></g>',
'<g transform="rotate(5 180 88)"><rect x="92" y="37" width="188" height="113" rx="13" fill="#d69d33"/><rect x="88" y="32" width="188" height="113" rx="13" fill="#fff"/><path d="M89 53H275"/><path d="M101 43h1m8 0h1m8 0h1" stroke-width="5"/><g stroke-width="2"><rect x="101" y="65" width="47" height="62" rx="5" fill="#b09af9"/><rect x="158" y="65" width="47" height="51" rx="5" fill="#ffc653"/><rect x="215" y="65" width="47" height="68" rx="5" fill="#69debb"/></g><path d="M128 104V82l9 4" fill="none"/><ellipse cx="122" cy="104" rx="6" ry="5" fill="#292442"/><path d="M170 85l9 9 15 -16M227 82h22m-22 10h13m-13 10h19" fill="none"/></g>',
'<circle cx="131" cy="97" r="48" fill="#ff8182"/><path d="M166 128L222 29L282 128Z" fill="#9869fd"/><path d="M104 91q10 -18 18 0m18 0q10 -18 18 0m-39 17q13 17 25 0" fill="none"/>',
'<g transform="translate(120 28)">'+Array.from({length:49},(_,i)=>'<rect width="14" height="14" x="'+i%7*17+'" y="'+Math.floor(i/7)*17+'" rx="3" stroke="none" fill="'+('0110110111111111111110111110001110000010000000000'[i]=='1'?'#ff6982':'white')+'"/>').join('')+'</g>',
'<rect x="100" y="33" width="160" height="110" rx="10" fill="#fff"/><circle cx="202" cy="72" r="19" fill="#ffcc42"/><path d="M112 129l45 -60 38 40 24 -20 29 40Z" fill="#5ad5b1"/>'
];
function drawing(i){return '<svg aria-hidden="true" viewBox="0 0 360 165"><g stroke="#30274d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+art[i]+'<path d="M45 92q2 12 11 13 -10 3 -11 14 -2 -12 -11 -14 10 -2 11 -13M302 106q1 9 9 11 -7 1 -9 10 -2 -9 -9 -10 8 -2 9 -11" fill="#fff" stroke-width="2"/><path d="M300 55v-25q9 7 16 4v10l-8 -1v18c-2 13 -25 10 -21 0q2 -6 13 -6" fill="#7959de" transform="rotate(14 302 50)" stroke-width="2.4"/></g></svg>'}
function card([id,tag,title,desc,url,bg,fg],i){return `<article class="card" style="--bg:${bg};--fg:${fg}"><div class="cover">${drawing(i)}<span class="badge">${tag}</span></div><div class="cardbody"><h3>${title}</h3><p>${desc}</p><div class="row"><a class="go" href="${url}" target="_blank" rel="noopener" aria-label="${title} 새 창에서 열기">${i==2?'교사용 패들렛 열기':'바로가기'} ${icon('arrow-up-right')}</a><button class="qr" aria-label="${title} QR 코드" data-qr="${i}">${icon('qr-code')}</button></div></div></article>`}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const cards=tools.map(card);
$('#mainTools').innerHTML=cards.slice(0,3).join('');
$('#extra').innerHTML=cards.slice(3).join('');
$('.more').onclick=function(){const el=$('#extra');el.hidden=!el.hidden;this.setAttribute('aria-expanded',!el.hidden);this.innerHTML=el.hidden?'도구 더 보기 '+icon('plus'):'접기 '+icon('minus')};
