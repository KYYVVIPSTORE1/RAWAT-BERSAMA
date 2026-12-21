import {useEffect, useState} from 'react';
import type {FormEvent} from 'react';
import {supabase, isSupabaseConfigured} from './lib/supabase';
import type {Session} from '@supabase/supabase-js';
import type {FormEvent}
import {supabase, isSupabaseConfigured} from './lib/supabase';
import type {Session} from '@supabase/supabase-js'; 
'react';const petOptions=[{name:'Beruang',emoji:'🐻',desc:'Si manis yang suka dipeluk'},{name:'Kucing',emoji:'🐱',desc:'Si imut dan penuh rasa ingin tahu'},{name:'Anjing',emoji:'🐶',desc:'Sahabat setia yang ceria'},{name:'Kelinci',emoji:'🐰',desc:'Lembut dan suka wortel'},{name:'Panda',emoji:'🐼',desc:'Si santai pecinta bambu'},{name:'Rubah',emoji:'🦊',desc:'Cerdik dan menggemaskan'},{name:'Hamster',emoji:'🐹',desc:'Kecil, bulat, dan aktif'},{name:'Penguin',emoji:'🐧',desc:'Teman mungil dari kutub'}];
const boys=['Aren','Raka','Kio','Ren','Dio','Aksa','Niko','Ryo','Kai','Elio','Juno','Rafi','Zayn','Theo','Ari'];\const boys=['Aren','Raka','Kio','Ren','Dio','Aksa','Niko','Ryo','Kai','Elio','Juno','Rafi','Zayn','Theo','Ari'];const boys=['Aren','Raka','Kio','Ren','Dio','Aksa','Niko','Ryo','Kai','Elio','Juno','Rafi','Zayn','Theo','Ari'];
const girls=['Aira','Luna','Mika','Nara','Kira','Sora','Miu','Aluna','Runa','Celia','Yuna','Alya','Naya','Keira','Mila'];
const skins=['#f7d7bd','#e9b995','#d69a72','#b97854','#8d573e','#f2c9a7','#c98b67','#a66a4b','#70452f','#fbe0c9','#dfad89','#bd805c','#955d43','#794a35','#e8bea0'];
const hairs=['#34252b','#5a382e','#8b5138','#d69b55','#e7c47b','#b95e48','#9d6a9e','#7465b5','#d36f9b','#e9a5bd','#556d91','#5f8d75'];
const names=['Dashboard','Avatar','Kamar','Hadiah'];
function GameApp({onLogout}:{onLogout:()=>void}){
 const [pet,setPet]=useState(petOptions[0]); const [petName,setPetName]=useState('Mochi'); const [nameDraft,setNameDraft]=useState('Mochi'); const [gender,setGender]=useState<'Cowok'|'Cewek'>('Cewek'); const [character,setCharacter]=useState('Aira'); const [skin,setSkin]=useState(0); const [hair,setHair]=useState(0); const [tab,setTab]=useState('Dashboard');
 const [hunger,setHunger]=useState(72); const [happy,setHappy]=useState(88); const [energy,setEnergy]=useState(65); const [clean,setClean]=useState(80); const [xp,setXp]=useState(35); const [level,setLevel]=useState(3);
 const [feed,setFeed]=useState<string[]>(['Kalian mengadopsi Mochi bersama 💗','Aira memberi Mochi camilan']); const [chat,setChat]=useState(''); const [messages,setMessages]=useState(['Hai sayang! Jangan lupa rawat Mochi ya 🥰']); const [room,setRoom]=useState(0);
 const act=(kind:string)=>{if(kind==='Makan'){setHunger(v=>Math.min(100,v+25));setHappy(v=>Math.min(100,v+4))}if(kind==='Mandi')setClean(v=>Math.min(100,v+30));if(kind==='Main'){setHappy(v=>Math.min(100,v+18));setEnergy(v=>Math.max(0,v-10))}if(kind==='Tidur')setEnergy(v=>Math.min(100,v+30));setXp(v=>{if(v+10>=100){setLevel(l=>l+1);return v+10-100}return v+10});setFeed(v=>[`${kind} bersama Mochi ✨`,...v].slice(0,5))};
 const people=gender==='Cowok'?boys:girls;
 return <div className="app"><header><div className="brand"><div className="brandicon"><Heart fill="white" size={19}/></div><div><b>RAWAT BERSAMA</b><small>little things, together</small></div></div><div className="topright"><span className="streak"><Flame size={16}/> 7 hari</span><button className="profile logout" title="Keluar" onClick={onLogout}>A</button></div></header>
 <main><section className="welcome"><div><span className="eyebrow">YOUR LITTLE WORLD ✦</span><h1>Hai, pasangan! <span>♡</span></h1><p>Yuk rawat dunia kecil kalian hari ini.</p></div><div className="level"><Star size={17} fill="currentColor"/> LEVEL {level}<div className="xp"><i style={{width:`${xp}%`}}/></div><small>{xp}/100 XP</small></div></section>
 <div className="layout"><section className="left"><div className="petcard"><div className="cardtop"><div><span className="eyebrow">HEWAN PELIHARAAN KALIAN</span><h2>{petName || pet.name} <span>♡</span></h2><p>{pet.desc} · Si kecil lagi ingin dimanja!</p></div><span className="mood">✦ Bahagia</span></div><div className="petstage"><div className="spark s1">✦</div><div className="spark s2">♡</div><div className="pet">{pet.emoji}</div><div className="petname">{(petName || pet.name).toUpperCase()}</div><div className="ground"/></div><div className="needs">{[['Lapar',hunger,'🍓'],['Bahagia',happy,'💗'],['Energi',energy,'⚡'],['Bersih',clean,'🫧']].map(([n,v,ic]:any)=><div className="need" key={n}><div><span>{ic} {n}</span><b>{v}%</b></div><div className="bar"><i style={{width:`${v}%`}}/></div></div>)}</div><div className="actions">{[[Utensils,'Makan'],[Bath,'Mandi'],[Gamepad2,'Main'],[Moon,'Tidur']].map(([Icon,label]:any)=><button onClick={()=>act(label)} key={label}><Icon size={19}/><span>{label}</span></button>)}</div></div>
 <div className="sectionhead"><div><span className="eyebrow">GROW TOGETHER</span><h3>Aktivitas kalian</h3></div><button className="textbtn" onClick={()=>setFeed([])}>Bersihkan</button></div><div className="activity">{feed.length?feed.map((x,i)=><div className="activityrow" key={i}><span className="activityicon">♡</span><span>{x}</span><small>baru saja</small></div>):<p className="muted">Belum ada aktivitas.</p>}</div></section>
 <aside className="right"><div className="couple card"><div className="sectionhead"><h3>Ruang pasangan</h3><span className="online">● ONLINE</span></div><div className="pair"><div className="person"><div className="miniavatar">🧑🏻‍🎤</div><b>Kamu</b><small>Partner 1</small></div><div className="heartline"><Heart fill="#e88cb5" color="#e88cb5"/></div><div className="person"><div className="miniavatar">👩🏻‍🎤</div><b>Pasangan</b><small>Partner 2</small></div></div><div className="invite"><span>KODE UNDANGAN</span><b>MOCHI-LOVE</b><button onClick={()=>navigator.clipboard?.writeText('MOCHI-LOVE')}>Salin kode</button></div></div>
 <div className="card roomcard"><div className="sectionhead"><h3><House size={17}/> Kamar kalian</h3><button className="round" onClick={()=>setRoom(r=>r+1)}><Palette size={16}/></button></div><div className={`room room${room%3}`}><div className="window">☀</div><div className="plant">🌿</div><div className="sofa">🛋️</div><div className="roompet">🐻</div></div><p className="muted">Ubah suasana kamar dengan dekorasi lucu.</p></div>
 <div className="card chatcard"><div className="sectionhead"><h3><MessageCircle size={17}/> Pesan pasangan</h3><span className="tiny">DEMO LOKAL</span></div><div className="messages">{messages.map((m,i)=><div className="bubble" key={i}>{m}</div>)}</div><form onSubmit={e=>{e.preventDefault();if(chat.trim()){setMessages(v=>[...v,chat.trim()]);setChat('')}}}><input value={chat} onChange={e=>setChat(e.target.value)} placeholder="Tulis pesan manis..."/><button aria-label="Kirim"><Send size={17}/></button></form></div></aside></div>
 <section className="custom card petcustom"><div className="sectionhead"><div><span className="eyebrow">YOUR SHARED LITTLE FRIEND</span><h3>🐾 Pilih dan beri nama peliharaan</h3></div></div><div className="petpicker"><div className="petchoices">{petOptions.map(p=><button key={p.name} className={pet.name===p.name?'petchoice activepet':''} onClick={()=>{setPet(p);setFeed(v=>[`Kalian memilih ${p.name} sebagai peliharaan 💗`,...v].slice(0,5))}}><span>{p.emoji}</span><b>{p.name}</b></button>)}</div><form className="petnameform" onSubmit={e=>{e.preventDefault();setPetName(nameDraft.trim()||pet.name);setFeed(v=>[`Nama peliharaan kalian sekarang ${nameDraft.trim()||pet.name} 💗`,...v].slice(0,5))}}><label>Nama peliharaan kalian</label><div><input maxLength={18} value={nameDraft} onChange={e=>setNameDraft(e.target.value)} placeholder="Contoh: Mochi"/><button type="submit">Simpan nama</button></div></form></div></section>\n <section className="custom card"><div className="sectionhead"><div><span className="eyebrow">MAKE IT YOURS</span><h3><UserRound size={18}/> Kustomisasi avatar</h3></div><span className="tiny">PILIH GAYA KALIAN</span></div><div className="customgrid"><div className="preview"><div className="avatarart" style={{'--skin':skins[skin],'--hair':hairs[hair]} as any}><div className="haircap"/><div className="face"><i/><i/><em/></div><div className="body"/></div><b>{character}</b><small>Avatar kamu</small></div><div className="controls"><div className="control"><label>Karakter</label><div className="seg"><button className={gender==='Cowok'?'selected':''} onClick={()=>{setGender('Cowok');setCharacter('Aren')}}>♂ Cowok (15)</button><button className={gender==='Cewek'?'selected':''} onClick={()=>{setGender('Cewek');setCharacter('Aira')}}>♀ Cewek (15)</button></div><div className="choices">{people.map(n=><button className={character===n?'chosen':''} onClick={()=>setCharacter(n)} key={n}>{n}</button>)}</div></div><div className="control"><label>Warna kulit</label><div className="swatches">{skins.map((c,i)=><button key={c} style={{background:c}} className={skin===i?'active':''} onClick={()=>setSkin(i)}/>)}</div></div><div className="control"><label>Warna rambut</label><div className="swatches">{hairs.map((c,i)=><button key={c} style={{background:c}} className={hair===i?'active':''} onClick={()=>setHair(i)}/>)}</div></div><p className="note"><LockKeyhole size={14}/> Koleksi gaya rambut, pakaian, sepatu, mata, ekspresi, dan aksesori lengkap akan ditambahkan pada katalog aset berikutnya.</p></div></div></section>
 <nav className="bottomnav">{names.map((n,i)=>{const I=[House,UserRound,Palette,Gift][i];return <button className={tab===n?'navactive':''} onClick={()=>setTab(n)} key={n}><I size={18}/>{n}</button>})}</nav>
 <footer>Made with <Heart size={13} fill="#e88cb5" color="#e88cb5"/> for two people who care.</footer></main></div>
}

export default function App(){
 const [session,setSession]=useState<Session|null>(null);
 const [checking,setChecking]=useState(true);
 const [mode,setMode]=useState<'login'|'signup'>('login');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [busy,setBusy]=useState(false);
 const [notice,setNotice]=useState('');
 useEffect(()=>{
   if(!supabase){setChecking(false);return}
   supabase.auth.getSession().then(({data})=>{setSession(data.session);setChecking(false)});
   const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,next)=>setSession(next));
   return ()=>subscription.unsubscribe();
 },[]);
 const submit=async(e:FormEvent)=>{
   e.preventDefault(); setNotice('');
   if(!supabase){setNotice('Supabase belum disambungkan. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di Vercel.');return}
   if(password.length<6){setNotice('Kata sandi minimal 6 karakter.');return}
   setBusy(true);
   const result=mode==='login'
     ? await supabase.auth.signInWithPassword({email:email.trim(),password})
     : await supabase.auth.signUp({email:email.trim(),password});
   setBusy(false);
   if(result.error){setNotice(result.error.message);return}
   if(mode==='signup'&&!result.data.session){setNotice('Akun berhasil dibuat. Cek email untuk konfirmasi, lalu masuk.')}
   else setNotice('Berhasil! Selamat datang di RAWAT BERSAMA 💗');
 };
 const logout=async()=>{if(supabase)await supabase.auth.signOut();setSession(null)};
 if(checking)return <div className="authscreen"><div className="authbox">Menyiapkan dunia kecil kalian… ✨</div></div>;
 if(!session)return <div className="authscreen"><div className="authbox"><div className="authlogo">
  <img
    src="/logo.png"
    alt="RAWAT BERSAMA"
    style={{
      width: '130px',
      height: '130px',
      objectFit: 'contain'
    }}
  />
</div><span className="eyebrow">A LITTLE WORLD FOR TWO</span><h1>{mode==='login'?'Selamat datang kembali!':'Buat akun kalian'}</h1><p>Masuk untuk mulai merawat dunia kecil bersama.</p><form onSubmit={submit}><label>Email</label><input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="nama@email.com"/><label>Kata sandi</label><input type="password" autoComplete={mode==='login'?'current-password':'new-password'} required minLength={6} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Minimal 6 karakter"/><button className="authsubmit" disabled={busy}>{busy?'Memproses…':mode==='login'?'Masuk':'Daftar akun'}</button></form>{notice&&<div className="authnotice">{notice}</div>}<div className="authswitch">{mode==='login'?'Belum punya akun?':'Sudah punya akun?'} <button onClick={()=>{setMode(mode==='login'?'signup':'login');setNotice('')}}>{mode==='login'?'Daftar':'Masuk'}</button></div><small className="authsecure">🔒 Login aman menggunakan Supabase Auth</small></div></div>;
 return <GameApp onLogout={logout}/>;
}
