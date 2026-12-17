'use strict';
const plans=[
 ['두 마디 가락을 만들고 악기로 연주하기','준비물 · 송 메이커, 이어폰, 실로폰 등 배운 악기, 1차시 학습지',
 ['5분','도입','도·레·미·솔·라 등 연주할 수 있는 음을 정하고, 한 마디를 들려준 뒤 다음에 올 가락을 흥얼거립니다.'],
 ['10분','칸 익히기','Settings에서 Length 2, Beats per bar 4, Split beats into 1, Scale Major, Start on Middle C, Range 1로 설정합니다. 아래 두 줄은 타악기입니다.'],
 ['15분','작곡과 연습','왼쪽부터 한 박에 한 음씩 넣습니다. 앞 네 박을 조금 바꾸어 뒷부분을 만들고, 끝을 도로 마쳐 봅니다. 어색한 부분을 수정한 뒤 악기로 연습합니다.'],
 ['10분','발표와 제출','모둠에서 돌아가며 연주합니다. Save → Copy Link로 얻은 작품 주소를 선생님이 지정한 곳에 제출합니다.']],
 ['음악의 특징과 분위기를 그림으로 표현하기','준비물 · 공통 감상곡 또는 친구의 송 메이커 작품, 이어폰, 2차시 학습지',
 ['5분','처음 듣기','화면을 가리고 같은 곡을 들려줍니다. 떠오른 장면과 느낌을 말해 봅니다.'],
 ['10분','다시 듣기','빠르기, 셈여림, 음의 높낮이, 악기 소리에 귀 기울입니다. 어느 부분에서 어떤 특징을 들었는지 학습지에 표시합니다.'],
 ['15분','그림으로 표현하기','원곡을 멈추고 Paint With Music의 배경과 악기를 고릅니다. 들은 특징을 선의 길이, 방향, 모양으로 표현합니다. 재생 버튼을 눌러 그림에서 나온 소리도 들어 봅니다.'],
 ['10분','비교와 제출','원곡과 내 그림의 소리가 닮거나 다른 점을 말합니다. 그림 왼쪽 위 공유 버튼 → 탭하여 링크 복사로 작품 링크를 받아 설명 한 문장과 함께 제출합니다.']]
];
function plan(n){const [title,info,...steps]=plans[n];$('#plan').innerHTML='<h3>'+title+'</h3><p>'+info+'</p><ol>'+steps.map(([t,k,s])=>'<li><strong>'+t+'</strong><div><b>'+k+'</b><br>'+s+'</div></li>').join('')+'</ol><a href="worksheets/'+tools[n][0]+'.pdf" download>'+(n+1)+'차시 학습지 받기 '+icon('download')+'</a>';document.querySelectorAll('[data-tab]').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))}
document.querySelectorAll('[data-tab]').forEach((b,i)=>b.onclick=()=>plan(i));plan(0);
$('.papers').innerHTML=[['song','1차시 · 1쪽','두 마디 가락 만들기','8칸 가락 악보와 연주 점검표'],['paint','2차시 · 1쪽','내 그림이 음악이 돼요','감상 기록과 그림 표현 활동'],['music','전체 · 2쪽','두 차시 모아 받기','창작과 감상 학습지를 한 번에']].map(([id,k,t,p])=>`<article class="paper"><small>${k}</small><h3>${t}</h3><p>${p}</p><div class="row"><a href="worksheets/${id}.pdf" target="_blank" rel="noopener">미리보기 ${icon('eye')}</a><a href="worksheets/${id}.pdf" download="소리팔레트-${t}.pdf">PDF 받기 ${icon('download')}</a></div></article>`).join('');
const dialog=$('dialog'),pop=$('#popup');
function show(html){pop.innerHTML=html;if(!dialog.open)dialog.showModal();$('#close').focus();dialog.scrollTop=0}
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog && !e.target.matches(':hover'))dialog.close()});
document.addEventListener('click',e=>{const k=e.target.closest('[data-qr]')?.dataset.qr;if(k==null)return;
const [id,,name,,url]=k==='site'?['site','','소리팔레트 수업 공유','','https://arthong1.github.io/music-palette/']:tools[k];
show(`<h2 id="dialogTitle">${name}</h2><p>${id==='padlet'?'교사용 홈페이지입니다. 학생에게는 별도 제출 링크를 주세요.':'카메라로 QR 코드를 스캔해 주세요.'}</p><img src="assets/${id}.svg" alt="${name} 접속 QR 코드"><div class="row"><a class="btn" href="${url}" target="_blank" rel="noopener">새 창 열기 ${icon('external-link')}</a><button class="primary" id="copy">링크 복사 ${icon('copy')}</button></div><div role="status" id="status"></div>`);
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('#status').textContent='링크를 복사했어요.'}catch{ $('#status').innerHTML='<input readonly aria-label="복사할 주소" value="'+url+'">';$('#status input').select()}}});
function lesson(n){const [id,tag,title,,url]=tools[n];
show(`<small>${tag}</small><h2 id="dialogTitle">${n?'음악을 그림으로 표현해요':'두 마디 가락을 만들어요'}</h2><p>${n?'선생님이 들려준 곡을 두 번 들어요. 게임 플레이를 누르고 악기를 골라, 곡의 느낌을 선으로 그려 보세요.':'Settings에서 Length 2, Split beats into 1, Range 1로 바꿔요. 한 칸에 한 음씩 찍고 악기로 연주해요.'}</p><img src="assets/${id}.svg" alt="${title} QR 코드"><a href="${url}" class="primary" target="_blank" rel="noopener">${title} 열기 ${icon('arrow-up-right')}</a><span class="tip">${n?'그림 왼쪽 위 공유 → 탭하여 링크 복사':'Save → Copy Link'} 후 선생님께 제출해요.</span><div class="row"><button id="prev">${n?'← 1차시':'닫기'}</button><button class="btn" id="next">${n?'수업 마치기':'2차시로 →'}</button></div>`);
$('#prev').onclick=()=>n?lesson(0):dialog.close();$('#next').onclick=()=>n?dialog.close():lesson(1)}
$('#start').onclick=()=>lesson(0);
