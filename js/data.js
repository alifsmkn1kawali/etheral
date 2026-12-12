/* ====== EDIT DATA DI SINI ====== */
const CFG={name:'Ethereal SMP',ip:'business.astrixhost3.web.id',port:5005,bport:5005,ver:'',mc:'Bedrock Edition',webStatus:'online',webNote:''};
const LINKS={group:'https://chat.whatsapp.com/HHF5Jouq1Do7oOGiqlBspX?s=cl&p=a&iam=2',discord:'https://discord.gg/bWpFEw3Qq'};
/* Kontak owner disimpan tersandi supaya nomor tidak terbaca langsung. Nomor tidak ditampilkan di website. */
const KONTAK='NTY4MDg2Mzk3NTgyNg==';
const OWNER={nama:'SatzCraft02'};
/* MEDIA: nama, keterangan, ajakan, ikon, warna, link */
const MEDIA=[
['Discord','Server komunitas Ethereal','Gabung','headset','#8f8cff','https://discord.gg/bWpFEw3Qq'],
['TikTok','@ethereal_smp7','Follow','phone','#ff6fae','https://tiktok.com/@ethereal_smp7']
];
/* RANK, urut dari terendah.
   h = harga: 0 berarti gratis, null berarti belum diisi (tampil "Tanya harga ke owner").
   b = daftar benefit.
   Kalkulator upgrade muncul otomatis setelah semua harga diisi. */
const RANKS=[
{n:'VIP',h:10000,b:['Clear','Jump','Slowfall','Speed'],c:'#8fb4ff',g:['#cfe0ff','#6b8cff']},
{n:'VIP+',h:15000,b:['Clear','Strength','Resistance','Absorb','Speed'],c:'#5aa6ff',g:['#9fd4ff','#3f6cf0']},
{n:'VVIP',h:20000,b:['Clear','Fly','Fly off','Strength','Speed','Jump','Resistance'],c:'#35e0d8',g:['#a2ffd9','#27d3e6','#2b86e0']},
{n:'MVP',h:30000,b:['Clear','Fly','Fly off','Jump','Speed','Resistance','Strength','Night Vision'],c:'#ffc233',g:['#fff27a','#ffb52e','#ff6f6f']},
{n:'MVP+',h:35000,b:['Clear','Fly','Fly off','Speed','Jump','Night Vision','Resistance','Regen','Strength'],c:'#ff8a5b',g:['#ffd08a','#ff8a5b','#ff5b5b']},
{n:'Thor',h:40000,b:['Clear','Fly','Fly off','Speed','Strength','Jump','Resistance','Regen','Absorb','Night Vision'],c:'#f0b429',g:['#ffe08a','#f0b429','#d97706']},
{n:'Nebula',h:55000,b:['Clear','Fly','Fly off','Strength','Resistance','Invisibility','Regen','Speed','Jump','Slowfall'],c:'#ff5fc4',g:['#ffd75e','#ff5fc4','#a45bff','#4f86ff']},
{n:'Royal',h:60000,b:['Clear','Fly','Fly off','Strength','Resistance','Fire Resistance','Absorb','Speed','Jump','Night Vision','Money 5k'],c:'#c08bff',g:['#ffd37a','#c08bff','#5b4bff']},
{n:'Neko',h:70000,b:['Clear','Fly','Fly off','Strength','Resistance','Speed','Jump','Regen','Night Vision','Absorb','XP','Land Claim 20jt x 20jt blok','Sethome maks 9','Money 15k','Full Diamond Armor','Anti Ban 2'],c:'#ff8fd8',g:['#ffd3e4','#ff8fd8','#ff5fa2']},
{n:'Monarch',h:85000,b:['Clear','Fly','Fly off','Strength','Jump','Speed','Vanish','Dark','Night Vision','Resistance','Heal','Regen','Slowfall','Fire Resistance','Land Claim 30jt x 30jt blok','Sethome maks 9','Money 20k','Full Diamond Armor & Tools','Anti Ban 3'],c:'#ff6b6b',g:['#ffd37a','#ff6b6b','#9b1c4b']},
{n:'Clover',h:95000,b:['Clear','Fly','Fly off','Speed','Strength','Resistance','Fire Resistance','Night Vision','Invisibility','XP','Regen','Land Claim 30jt x 30jt blok','Sethome maks 13','Money 28k','Full Diamond Armor Enchant & Tools No Enchant','Anti Ban 3'],c:'#4fe08a',g:['#b6ffcf','#4fe08a','#128a4c']},
{n:'Glitch',h:100000,b:['Clear','Fly','Fly off','Strength','Night Vision','Invisibility','Speed','Resistance','Fire Resistance','Jump','Land Claim 50jt x 50jt blok','Sethome maks 17','Money 34k','Key Gacha 7','Full Diamond Armor & Tools Full Enchant','Anti Ban 3'],c:'#a46bff',g:['#ff4d6d','#a46bff','#3fd6ff']},
{n:'Stellar',h:110000,b:['Clear','Fly','Fly off','Strength','Speed','Jump','Night Vision','Vanish','Resistance','Fire Resistance','XP','Regen','Heal','Slowfall','Absorb','Land Claim 60jt x 60jt blok','Sethome maks 20','Money 40k','Full Netherite Armor','Anti Ban 4'],c:'#3fe3ff',g:['#e0fbff','#3fe3ff','#2b6bff']},
{n:'Heavenly',h:130000,b:['Clear','Feed','Fly','Fly off','Day','Strength','Resistance','Night Vision','Vanish','Regen','Heal','XP','Fire Resistance','Land Claim 70jt x 70jt blok','Sethome maks 25','Money 45k','Full Netherite Armor Enchant & Tools No Enchant','Mace 1 Enchant','Anti Ban 5'],c:'#ffe45e',g:['#fff9c4','#ffe45e','#ffb300']},
{n:'Netro',h:150000,b:['Clear','Feed','Fly','Fly off','Night Vision','Vanish','Weather','Haste','Day','Strength','Resistance','Fire Resistance','Healing','Land Claim 80jt x 80jt blok','Sethome maks 27','Money 50k','Full Netherite Armor & Tools Enchant','Mace + Spear 2 Enchant','Anti Ban 6'],c:'#ff9f1c',g:['#ffd08a','#ff9f1c','#ff4d00']},
{n:'Emperor',h:180000,b:['Clear','Feed','Fly','Fly off','Strength','Resistance','Absorb','Day','Weather','Rain','Night Vision','Vanish','Speed','Jump','XP','Land Claim 90jt x 90jt blok','Sethome maks 30','Money 65k','Full Netherite Armor & Tools Enchant','Mace + Speed 1-3 Enchant','Totem 5','Anti Ban 7'],c:'#e63946',g:['#ffb3ba','#e63946','#7a0b14']},
{n:'TheGood',h:230000,b:['Feed','Clear','Fly','Fly off','Strength','Resistance','Fire Resistance','Speed','Jump','Regen','Healing','Night Vision','Vanish','TP Random Player','Day','Night','Weather','Rain','Thunder','Absorb','Slowfall','XP','Haste','Speed V2','Land Claim 100jt x 100jt blok','Sethome maks 35','Money 80k','Full Netherite Armor & Tools Enchant','Mace + Spear 1-5 Enchant','Totem 10','Bow 1-5 Enchant','Trident 1-3 Enchant','Anti Ban 10'],c:'#b388ff',g:['#ffffff','#b388ff','#5b2ea6','#ffd37a']}
];
const STAFF=[['SatzCraft02','Owner','#ffd37a','Pemilik dan pengendali arah Ethereal SMP.'],['Randcraft02','Builder','#c18bff','Membangun dan mendesain dunia server.'],['Kaisorasan','Admin','#3fe3ff','Menjaga ketertiban dan membantu pemain.']];
const JOIN=[['Bedrock Edition',['Buka Minecraft Bedrock Edition.','Masuk ke tab Servers, lalu pilih Add Server.','Isi Server Address dengan {ip} dan Port dengan {port}.','Simpan, pilih server, lalu tekan Play.']]];
/* RULES sesuai deskripsi grup WhatsApp */
const RULES=[
['Chat dan komunitas','book',['Tidak promosi server atau grup lain','Tidak membahas server lain','Tidak toxic berlebihan','Tidak SARA atau rasis','Tidak membully pemain lain','Tidak berbau pornografi atau mesum','Tidak jomok atau bahas 18+','No spam']],
['Sesama pemain','team',['Tidak rusuh','Tidak menghancurkan base orang lain tanpa izin']],
['Jual beli','coin',['Tidak boleh menjual barang dengan uang asli']],
['Anti curang','shield',['Tidak cheating','Tidak abuse','Tidak virtex']]
];
const RULE_NOTE='Toxic berlebihan tetap kena sanksi.';
const SANKSI='Melanggar aturan dikenakan ban 3 hari hingga permanen.';
const FAQ=[['Server ini gratis?','Gratis. Semua pemain bisa main tanpa membeli rank. Rank hanya menambah fitur dan kenyamanan.'],['Bisa main dari HP?','Bisa. Ethereal SMP berbasis Bedrock Edition, jadi bisa dimainkan dari HP, tablet, maupun PC.'],['Bagaimana cara beli rank?','Buka halaman Rank, pilih rank, isi nick Minecraft, lalu tekan tombol beli. WhatsApp owner akan terbuka dengan pesan yang sudah terisi.'],['Apa itu Anti Ban di rank?','Anti Ban adalah batas peringatan sebelum akun terkena sanksi ban. Semakin tinggi rank, semakin besar batasnya.'],['Bagaimana kalau kena ban?','Hubungi owner lewat WhatsApp dengan nick Minecraft kamu. Setiap laporan akan dicek ulang.']];

const STATS=[['Pilihan rank',RANKS.length],['Anggota tim',STAFF.length],['Media sosial',MEDIA.length]];
const ANN=['Ethereal SMP - main bareng di {ip}','Gabung grup WhatsApp dan Discord untuk info terbaru','Rank VIP sampai TheGood bisa dibeli lewat WhatsApp owner','Ikuti TikTok Ethereal SMP untuk konten terbaru'];
const FEATS=[['Sethome','Simpan lokasi rumah dan kembali kapan saja.','#ffd37a'],['Dungeon','Jelajahi dungeon dan lawan mob untuk hadiah.','#c18bff'],['RPG dan Quest','Naik level, kerjakan quest, dan dapat reward.','#3fe3ff'],['Land Claim','Klaim area base supaya aman dari griefer.','#4fe08a'],['Clan','Buat clan dan main bareng teman satu tim.','#ff8fd8'],['TPA','Teleport ke pemain lain dengan izin.','#4aa8ff'],['Shop dan Ekonomi','Jual beli item dengan pemain lewat shop in-game.','#ffb52e'],['Boss dan PVP','Hadapi boss dan uji kemampuan PVP.','#ff6b6b'],['Jobs','Kerjakan pekerjaan untuk menambah uang.','#ffd37a'],['Custom Enchant','Enchant dan item khusus yang tidak ada di vanilla.','#a46bff'],['Custom Biome','Jelajahi biome dan dunia custom.','#2ee6b0'],['Armor dan Tools Baru','Pakai armor dan tools baru di luar vanilla.','#9fb0cc']];

const LURL='/assets/etherial.jpeg';
const BADGE={};
const EMB={};
/* =============================== */
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),hs=s=>{let x=0;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return x},fmt=n=>n.toLocaleString('id-ID');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ====== IKON PIXEL ====== */
const COL={k:'#03121f',w:'#ffffff',c:'#4ee3ff',b:'#1c8cff',d:'#0f56b8',y:'#ffd65c',o:'#f09a14',g:'#4fe08a',G:'#1d9d57',r:'#ff6b6b',n:'#c08a47',N:'#7c5027',s:'#d5e4f2',S:'#8aa4bd',p:'#c490ff'};
const ART={
headset:['....kkkk....','..kkwwwwkk..','.kwwkkkkwwk.','.kwk....kwk.','kwk......kwk','kkkk....kkkk','kccck..kccck','kcwck..kcwck','kccck..kccck','kbbbk..kbbbk','kkkkk..kkkkk','............'],
phone:['..kkkkkkkk..','..kssssssk..','..kddddddk..','..kdwddddk..','..kdwwdddk..','..kdwwwddk..','..kdwwwwdk..','..kdwwwddk..','..kdwwdddk..','..kdwddddk..','..ksskkssk..','..kkkkkkkk..'],
clap:['kkkkkkkkkkkk','kwwkkwwkkwwk','kkwwkkwwkkwk','kkkkkkkkkkkk','kssssssssssk','kskkkkkkkksk','kssssssssssk','kskkkkkssssk','kssssssssssk','kssssssssssk','kkkkkkkkkkkk','............'],
coin:['....kkkk....','..kkyyyykk..','.kyyywwyyyk.','.kyywyyyyok.','kyywyyooyyok','kyyyyoyyyyok','kyyyyyooyyok','kyyyyyyyoyok','.kyyyooyyok.','.kyyyyyyook.','..kkooookk..','....kkkk....'],
chest:['............','.kkkkkkkkkk.','knnnnnnnnnnk','kNNNNyyNNNNk','kyyyykkyyyyk','knnnkyyknnnk','knnnnkknnnnk','kNNNNNNNNNNk','knnnnnnnnnnk','knnnnnnnnnnk','kkkkkkkkkkkk','............'],
home:['.....kk.....','....krrk....','...krrrrk...','..krrrrrrk..','.krrrrrrrrk.','kkkkkkkkkkkk','.kssssssssk.','.ksccssNNsk.','.ksccssNNsk.','.kssssssNNk.','.kssssssNNk.','.kkkkkkkkkk.'],
sword:['.........kkk','........kcwk','.......kcwck','......kcwck.','.....kcwck..','.kk.kcwck...','.kykcwck....','..kycck.....','..kyyk......','.knkkyk.....','knk..kk.....','kk..........'],
devices:['kkkkkkkk....','kccccccck...','kcwccccck...','kcccckkkkkk.','kccccksssskk','kccccksbbsk.','kkkkkksbbsk.','..kk.ksbbsk.','.kkkkksbbsk.','.....kssssk.','.....kskksk.','.....kkkkkk.'],
shield:['.kkkkkkkkkk.','kcccccbbbbbk','kcwcccbbbbbk','kcwcccbbbbbk','kccccybbbbbk','kcccyyybbbbk','kccccybbbbbk','.kcccbbbbbk.','.kcccbbbbbk.','..kccbbbbk..','...kcbbbk...','....kkkk....'],
crown:['............','.....kk.....','.....kyk....','.k..kyyk..k.','kyk.kyyk.kyk','kyykyyyykyyk','kyyyyrryyyyk','kyyyyrryyyyk','.kyyyyyyyyk.','.koooooooo k','.kkkkkkkkkk.','............'],
door:['..kkkkkkkk..','..knnnnnnk..','..knccccnk..','..knccccnk..','..knnnnnnk..','..knnnnnnk..','..knnnnyyk..','..knnnnyyk..','..knnnnnnk..','..knnnnnnk..','..knnnnnnk..','kkkkkkkkkkkk'],
team:['............','..kkkk......','.knnnnk.kkkk','.ksssskkNNNN','.kskskkksssk','..kssk.kskssk','.kkkkkk.kssk','kbbbbbbkkkkk','kbbbbbbkgggg','kbbbbbbkgggg','kkkkkkkkkkkk','............'],
book:['.kkkkkkkkk..','.krrrrrrrkk.','.kryyyyyrksk','.krrrrrrrksk','.kryyyrrrksk','.krrrrrrrksk','.krrrrrrrksk','.krrrrrrrksk','.krrrrrrrksk','.kkkkkkkkksk','..ksssssssk.','...kkkkkkk..'],
server:['kkkkkkkkkkkk','kccccccccwck','kcccccccwwck','kccckkkccwck','kcckwwwkccck','kggggggggggk','kgGgggGggggk','kNnnNnnnNnnk','knnNnnNnnnNk','knNnnnnNnnnk','knnnNnnnnNnk','kkkkkkkkkkkk'],
no:['....kkkk....','..kkrrrrkk..','.krrrrrrrrk.','.krwrrrrwrk.','krrwwrrwwrrk','krrrwwwwrrrk','krrrrwwrrrrk','krrrwwwwrrrk','.krwwrrwwrk.','.krrrrrrrrk.','..kkrrrrkk..','....kkkk....']
};
function pix(name,cls=''){const m=ART[name],w=Math.max(...m.map(r=>r.length));let o='';m.forEach((r,y)=>[...r].forEach((ch,x)=>{if(COL[ch])o+=`<rect x="${x}" y="${y}" width="1.04" height="1.04" fill="${COL[ch]}"/>`}));return`<svg class="ic ${cls}" viewBox="0 0 ${w} ${m.length}" aria-hidden="true">${o}</svg>`}
/* ikon menu satu warna */
const MONO={beranda:['.....#.....','....###....','...#####...','..#######..','.#########.','###########','.##.....##.','.##.###.##.','.##.###.##.','.##.###.##.','.##.###.##.'],fitur:['.....#.....','....###....','....###....','###########','.#########.','..#######..','...#####...','..#######..','..###.###..','.###...###.','.#.......#.'],rank:['...........','.....#.....','#....#....#','##..###..##','###.###.###','###########','###########','###########','...........','###########','###########'],join:['..#########','..#.......#','..#.......#','....#.....#','....##....#','#######...#','....##....#','....#.....#','..#.......#','..#.......#','..#########'],tim:['..###......','.#####.###.','.#####.###.','..###..###.','...........','.#####.....','#######.##.','########.##','########.##','########.##','########.##'],aturan:['.#########.','.#.......#.','.#.#####.#.','.#.......#.','.#.#####.#.','.#.......#.','.#.####..#.','.#.......#.','.#.......#.','.#########.','...........']};
MONO.more=['...........','...........','...........','.##..##..##','.##..##..##','...........','...........','...........','...........','...........','...........'];
const mono=n=>{let o='';MONO[n].forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch=='#')o+=`M${x} ${y}h1v1h-1z`}));return`<svg class="ic" width="22" height="22" viewBox="0 0 11 11" fill="currentColor" aria-hidden="true"><path d="${o}"/></svg>`};
const MENU=[['beranda','Beranda'],['rank','Rank'],['join','Join'],['tim','Tim'],['aturan','Aturan']];
/* 4 tab bawah khusus mobile + isi sheet "Lainnya" */
const TABS=[['beranda','Beranda'],['rank','Rank'],['join','Join'],['tim','Tim']];
const SHEET=[['tim','Tim','Staf di balik server'],['aturan','Aturan','Tata tertib dan FAQ']];
$$('.nav').forEach(n=>{
  if(n.classList.contains('tabbar')){
    n.innerHTML=TABS.map(m=>`<a href="/${m[0]}" data-nav>${mono(m[0])}<span>${m[1]}</span></a>`).join('')
      +`<button type="button" class="tabmore" id="tabmore" aria-expanded="false" aria-controls="more-sheet" aria-haspopup="dialog">${mono('more')}<span>Lainnya</span></button>`;
  }else if(n.classList.contains('sheet-nav')){
    n.innerHTML=SHEET.map(m=>`<a href="/${m[0]}" data-nav>${mono(m[0])}<span><b>${m[1]}</b><small>${m[2]}</small></span></a>`).join('');
  }else{
    n.innerHTML=MENU.map(m=>`<a href="/${m[0]}" data-nav>${mono(m[0])}<span>${m[1]}</span></a>`).join('');
  }
});
function av(n){const x=hs(n),hu=x%360,sk=['#c68e6b','#e0ac82','#8d5a3b','#f1c9a5'][x%4],hr=`hsl(${hu} 45% 28%)`,ey=`hsl(${(hu+120)%360} 70% 55%)`;let r='';for(let i=0;i<8;i++)for(let j=0;j<8;j++){let c=i<2?hr:sk;if(i==2&&(j<1||j>6))c=hr;if(i==4&&(j==1||j==6))c='#fff';if(i==4&&(j==2||j==5))c=ey;if(i==6&&j>2&&j<5)c='#6b3a2a';r+=`<rect x="${j}" y="${i}" width="1.03" height="1.03" fill="${c}"/>`}return`<svg viewBox="0 0 8 8" role="img" aria-label="Avatar ${n}">${r}</svg>`}

/* ====== isi halaman ====== */
$$('.lgi').forEach(i=>i.src=LURL);
$('#h1').innerHTML=CFG.name.split(' ').map((w,wi,a)=>[...w].map((c,i)=>`<span style="--i:${i+wi*7}">${c}</span>`).join('')).join(' ');
/* IP hanya boleh patah sebelum titik atau titik dua, tidak di tanda hubung */
const nb=s=>`<i class="nb">${s}</i>`,ipSeg=()=>CFG.ip.replace(/^([^.]+)(\..+)$/,(m,x,y)=>nb(x)+'<wbr>'+nb(y));
function renderAddr(){const set=(s,h)=>{const e=$(s);if(e)e.innerHTML=h},txt=(s,t)=>{const e=$(s);if(e)e.textContent=t};set('#ip',ipSeg());txt('#port',CFG.bport);set('#jip',ipSeg()+'<wbr>'+nb(':'+CFG.port));txt('#ver',CFG.ver);set('#fjip',ipSeg()+'<wbr>'+nb(':'+CFG.port));set('#fbip',ipSeg());txt('#fbport',CFG.bport);txt('#mc',CFG.mc)}
renderAddr();
$('#srvico').outerHTML=pix('server');
$$('.cpi').forEach(e=>e.innerHTML='<svg width="20" height="20" viewBox="0 0 10 10" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M3 0h7v7H8V6h1V1H4v1H3zM0 3h7v7H0zm1 1v5h5V4z" fill-rule="evenodd"/></svg>');
function toast(t){const e=$('#toast');e.innerHTML=t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(CFG.ip+':'+CFG.port,()=>ipSeg()+'<wbr>'+nb(':'+CFG.port)).replace(CFG.ip,ipSeg);e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),3200)}
function copyOld(v){const a=document.createElement('textarea');a.value=v;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}
async function copy(v){let ok=false;try{await navigator.clipboard.writeText(v);ok=true}catch(e){ok=copyOld(v)}toast(ok?'Disalin: '+v:'Salin manual: '+v)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;const k=b.dataset.copy;copy(k=='j'?CFG.ip+':'+CFG.port:k=='p'?String(CFG.bport):CFG.ip)});
/* pilih edisi di kartu server */
$$('[data-ed]').forEach(b=>b.onclick=()=>{$$('[data-ed]').forEach(x=>x.setAttribute('aria-selected',x==b));$$('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!=b.dataset.ed)});
$$('[data-ln]').forEach(a=>a.href=LINKS[a.dataset.ln]);
/* WhatsApp: pesan terisi otomatis, pengunjung tinggal menekan kirim */
let NICK='';/* tombol WhatsApp = link biasa supaya jalan di semua browser dan penampil; nomornya tidak ditulis sebagai teks */
const waLink=t=>`https://wa.me/${[...atob(KONTAK)].reverse().join('')}?text=${encodeURIComponent(t)}`;
function refreshWA(){$$('[data-wa]').forEach(a=>a.href=waLink(pesanWA(a.dataset.wa)))}
function pesanWA(k){const n=NICK||'(belum diisi)',sapa=`Halo Kak ${OWNER.nama}`;if(k=='join')return`${sapa}, aku ${n} baru buka website ${CFG.name} dan mau join server.`;if(k.startsWith('rank')){const r=RANKS[+k.slice(4)];return`${sapa}, aku mau beli rank ${r.n} di ${CFG.name}${r.h?` (Rp${fmt(r.h)})`:'. Harganya berapa?'} Nick Minecraft: ${n}`}return`${sapa}, aku mau tanya soal ${CFG.name}.`}
document.addEventListener('input',e=>{if(e.target.matches('.nick')){NICK=e.target.value.trim();$$('.nick').forEach(i=>{if(i!==e.target)i.value=e.target.value});refreshWA()}});

/* ====== rank ====== */
const key=r=>r.n.toLowerCase(),grad=r=>`linear-gradient(110deg,${r.g.join(',')})`;
const badge=(r,cls='')=>{const b=BADGE[key(r)];return b?`<img class="bdg ${cls}" src="${b.src}" alt="${r.n}" style="--w:${b.w};--h:${b.h}">`:`<span class="bdg bdg-text ${cls}" style="--c:${r.c}">${r.n}</span>`};
const emblem=r=>{const src=EMB[key(r)];return src?`<img class="emb" src="${src}" alt="" width="32" height="32">`:`<span class="emb emb-text" style="--c:${r.c}" aria-hidden="true">${r.n.slice(0,1)}</span>`};
const price=r=>r.h===0?'Gratis':r.h?'Rp'+fmt(r.h):'Tanya harga';
const sparks=(r,i)=>Array.from({length:i*3},(_,k)=>`<i style="left:${(k*37+i*13)%96+2}%;top:${(k*53+i*29)%88+4}%;background:${r.g[k%r.g.length]};animation-delay:${(k*.37%2.4).toFixed(2)}s"></i>`).join('');
let curR=0,priceRun=0;
function showR(i,dir=0){curR=i;const r=RANKS[i],p=$('#rpanel');$$('.rtab').forEach((b,j)=>{b.setAttribute('aria-selected',j==i);b.tabIndex=j==i?0:-1});p.classList.remove('swap');void p.offsetWidth;p.classList.add('swap');p.style.setProperty('--c',r.c);p.style.setProperty('--g',grad(r));p.style.setProperty('--from',(dir<0?-24:24)+'px');p.dataset.tier=i;const prev=RANKS[i-1],next=RANKS[i+1];
const list=r.b.length?`<h4>Benefit</h4><ul class="bn">${r.b.map(b=>`<li>${b}</li>`).join('')}</ul>`:`<p class="nobn">${r.h===0?'Rank gratis untuk semua pemain. Tinggal masuk ke server dan mulai main.':`Detail benefit rank ${r.n} bisa ditanyakan langsung ke owner.`}</p>`;
const act=r.h===0?`<div class="buy free"><a class="btn" href="/join">Lihat cara join</a></div>`:`<div class="buy"><input type="text" class="nick" placeholder="Nick Minecraft kamu" maxlength="16" aria-label="Nick Minecraft" autocomplete="off" value="${NICK.replace(/[^\w .]/g,'')}"><a class="btn gold" data-wa="rank${i}" target="_blank" rel="noopener">Beli ${r.n} lewat WhatsApp</a><p class="fine">Tombol membuka WhatsApp owner dengan pesan terisi. Pembayaran diatur langsung dengan owner.</p></div>`;
p.innerHTML=`<div class="rhead"><div class="sparks" aria-hidden="true">${sparks(r,i)}</div><div class="emw">${emblem(r)}</div><div class="rinfo"><h3>${badge(r,'big')}</h3><div class="rpr ${r.h===null?'ask':''}">${r.h===null?'Tanya harga ke owner':price(r)}</div><div class="pips" role="img" aria-label="Tingkat ${i+1} dari ${RANKS.length}">${RANKS.map((x,j)=>`<i class="${j<=i?'on':''}" style="--p:${x.c}"></i>`).join('')}</div></div></div><div class="rbody">${list}${act}<div class="pager"><button type="button" class="btn ghost" data-go="${i-1}" ${prev?'':'disabled'}>&lsaquo; ${prev?prev.n:'Awal'}</button><button type="button" class="btn ghost" data-go="${i+1}" ${next?'':'disabled'}>${next?next.n:'Akhir'} &rsaquo;</button></div></div>`;
refreshWA();const e=p.querySelector('.rpr'),run=++priceRun;if(!r.h)return;let t0=null;const f=t=>{if(run!==priceRun)return;t0=t0||t;const k=Math.min((t-t0)/600,1);e.textContent='Rp'+fmt(Math.round(r.h*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
$('#rtabs').innerHTML=RANKS.map((r,i)=>`<button type="button" class="rtab" role="tab" style="--c:${r.c};--g:${grad(r)}" data-i="${i}">${emblem(r)}<span>${badge(r)}<small>${price(r)}</small></span></button>`).join('');showR(0);
function goRank(i){if(i<0||i>=RANKS.length||i===curR)return;showR(i,i>curR?1:-1);const t=$$('.rtab')[i],box=$('#rtabs');if(box.scrollWidth>box.clientWidth)box.scrollTo({left:t.offsetLeft-box.offsetLeft-(box.clientWidth-t.offsetWidth)/2,behavior:'smooth'})}
/* tombol sebelum/berikutnya dan geser jari di panel */
$('#rpanel').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;goRank(+b.dataset.go);$('#rpanel').scrollIntoView({block:'start',behavior:'smooth'})});
let sx=null,sy=0;
$('#rpanel').addEventListener('touchstart',e=>{if(e.target.closest('input'))return sx=null;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
$('#rpanel').addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.8)goRank(curR+(dx<0?1:-1))},{passive:true});
$('#rtabs').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();goRank(curR+d);$$('.rtab')[curR].focus()});
if(RANKS.every(r=>r.h!==null)){$('#calc').hidden=false;$('#c1').innerHTML=$('#c2').innerHTML=RANKS.map((r,i)=>`<option value="${i}">${r.n}</option>`).join('');$('#c2').value=1;
const calc=()=>{const d=RANKS[+$('#c2').value].h-RANKS[+$('#c1').value].h;$('#cr').textContent=d>0?`Selisih harga: Rp${fmt(d)}`:'Pilih rank tujuan yang lebih tinggi.'};$('#c1').onchange=$('#c2').onchange=calc;calc()}

/* ====== tim, join, aturan, fitur ====== */
$('#staffg').innerHTML=STAFF.map(s=>`<div class="st slab${s[1]==='Best Developer'?' best-dev':''}" style="--c:${s[2]}">${av(s[1]==='Best Developer'?'nabil':s[0])}<h3>${s[0]}</h3><span class="role">${s[1]}</span><p>${s[3]}</p></div>`).join('');
function renderSteps(){$('#steps').innerHTML=JOIN.map((j,i)=>`<div class="step slab" data-step="${i}" ${i?'hidden':''}><h3>${pix(i?'devices':'server')}${j[0]}</h3><ol>${j[1].map(t=>`<li>${t.replace('{ip}:{port}.',`<code class="full" data-copy="j"><span>${CFG.ip}</span><wbr><span>:${CFG.port}</span></code>`).replace('{ip}',`<code data-copy="b">${CFG.ip}</code>`).replace('{port}',`<code data-copy="p">${CFG.bport}</code>`)}</li>`).join('')}</ol></div>`).join('')}
renderSteps();
$$('[data-j]').forEach(b=>b.onclick=()=>{$$('[data-j]').forEach(x=>x.setAttribute('aria-selected',x==b));$$('[data-step]').forEach(s=>s.hidden=s.dataset.step!=b.dataset.j)});
$('#rules').innerHTML=RULES.map(g=>`<div class="rg slab"><h3>${pix(g[1])}${g[0]}</h3><ul>${g[2].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
$('#toxic').textContent=RULE_NOTE;$('#sanksi').textContent=SANKSI;
$('#ownico').outerHTML=av(STAFF[0][0]);$('#ownname').textContent=`Owner (${OWNER.nama})`;
$('#faq').innerHTML=FAQ.map(f=>`<details class="job slab"><summary><h3>${f[0]}</h3></summary><div class="body"><p>${f[1]}</p></div></details>`).join('');
function renderTicker(){$('#tk').innerHTML=(a=>a+a+a+a)(ANN.map(t=>`<span>${t.replace('{ip}',CFG.ip)}</span>`).join(''))}
renderTicker();
const FI={'Sethome':'home','Dungeon':'server','RPG dan Quest':'book','Land Claim':'shield','Clan':'team','TPA':'door','Shop dan Ekonomi':'coin','Boss dan PVP':'sword','Jobs':'coin','Custom Enchant':'chest','Custom Biome':'devices','Armor dan Tools Baru':'shield'};
$('#feat').innerHTML=FEATS.map(f=>`<div class="ft slab" style="--c:${f[2]}"><span class="well">${pix(FI[f[0]]||'server')}</span><div><h3>${f[0]}${f[1].startsWith('Masih disiapkan')?'<span class="soon">Segera</span>':''}</h3><p>${f[1]}</p></div></div>`).join('');
const TILES=[['rank','crown','Rank','VIP sampai TheGood'],['join','door','Cara Join','Panduan Bedrock Edition'],['tim','team','Tim','Staff di balik server'],['aturan','book','Aturan','Peraturan dan pertanyaan umum']];
$('#tiles').innerHTML=TILES.map(t=>`<a class="tile slab" href="/${t[0]}">${pix(t[1])}<b>${t[2]}</b><small>${t[3]}</small></a>`).join('');
const luar='target="_blank" rel="noopener noreferrer"';
$('#media').innerHTML=MEDIA.map(m=>`<a class="med slab" style="--c:${m[4]}" href="${m[5]}" ${luar}><span class="well">${pix(m[3])}</span><span class="mt"><b>${m[0]}</b><small>${m[1]}</small></span><em>${m[2]}</em></a>`).join('');
$('#fmedia').innerHTML=MEDIA.map(m=>`<a href="${m[5]}" ${luar}>${m[0]}</a>`).join('');
$('#stats').innerHTML=STATS.map(x=>`<div class="stat"><b data-to="${x[1]}">0</b><small>${x[0]}</small></div>`).join('');
$$('#stats b').forEach(e=>{const to=+e.dataset.to;let t0=null;const f=t=>{t0=t0||t;const k=Math.min((t-t0)/1600,1);e.textContent=fmt(Math.round(to*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
/* ====== status server (data asli, tanpa angka karangan) ====== */
function setStatus(k,t,n){$('#srv').dataset.s=k;$('#stxt').textContent=t;const c=$('#srvchip');if(c){c.dataset.s=k;const l=$('#chipstxt');if(l)l.textContent=k==='on'?(n==null?'Online':`Online · ${n}`):k==='off'?'Offline':k==='na'?'N/A':'Cek server'}}
function checkServer(){const c=new AbortController(),to=setTimeout(()=>c.abort(),8000);fetch('https://api.mcsrvstat.us/bedrock/3/'+CFG.ip+':'+CFG.bport,{signal:c.signal}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{if(!d||typeof d.online!='boolean')throw 0;if(!d.online)return setStatus('off','Server sedang offline');const n=d.players&&Number.isFinite(d.players.online)?d.players.online:null;setStatus('on',n===null?'Server online':`Online, ${n} pemain`,n)}).catch(()=>setStatus('na','Status belum bisa dicek')).finally(()=>clearTimeout(to))}
checkServer();setInterval(()=>{if(!document.hidden)checkServer()},60000);

/* ====== status website statis ====== */
function renderWebStatus(){const bar=$('#webbar'),off=CFG.webStatus==='offline';document.body.classList.toggle('web-offline',off);if(!bar)return;bar.hidden=!off;const note=$('#webbar-note');if(note&&off)note.textContent=CFG.webNote||'Kami sedang melakukan perbaikan. Coba lagi nanti.'}
renderWebStatus();

/* logo miring mengikuti mouse */
const st=$('#stage'),lg=$('#logo');st.onmousemove=e=>{if(calm)return;const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;lg.style.transform=`perspective(800px) rotateY(${x*18}deg) rotateX(${-y*18}deg)`};st.onmouseleave=()=>lg.style.transform='';
/* partikel latar */
const cv=$('#fx'),cx=cv.getContext('2d');let W,H,PT=[];
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
for(let i=0,n=innerWidth<700?22:42;i<n;i++)PT.push({x:Math.random()*W,y:Math.random()*H,s:2+Math.random()*3|0,v:.15+Math.random()*.45,p:Math.random()*6,g:Math.random()<.2});
(function t(){cx.clearRect(0,0,W,H);for(const q of PT){if(!calm){q.y-=q.v;q.p+=.02}if(q.y<-10){q.y=H+10;q.x=Math.random()*W}cx.globalAlpha=.22+.22*Math.sin(q.p*3);cx.fillStyle=q.g?'#ffcf5c':'#4ee3ff';cx.fillRect(Math.round(q.x+Math.sin(q.p)*14),Math.round(q.y),q.s,q.s)}if(!calm)requestAnimationFrame(t)})();

