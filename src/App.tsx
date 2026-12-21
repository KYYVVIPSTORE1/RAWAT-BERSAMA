import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  Heart, Sparkles, Utensils, Bath, Gamepad2, Moon, Gift, House,
  UserRound, Star, Flame, LogOut, Send, Plus, PawPrint, Smile
} from "lucide-react";
import { supabase, isSupabaseConfigured } from "./lib/supabase";

type Pet = { name: string; emoji: string; desc: string };
const pets: Pet[] = [
  { name: "Beruang", emoji: "🐻", desc: "Si manis yang suka dipeluk" },
  { name: "Kucing", emoji: "🐱", desc: "Si imut penuh rasa ingin tahu" },
  { name: "Anjing", emoji: "🐶", desc: "Sahabat setia yang ceria" },
  { name: "Kelinci", emoji: "🐰", desc: "Lembut dan suka wortel" },
  { name: "Panda", emoji: "🐼", desc: "Si santai pecinta bambu" },
  { name: "Rubah", emoji: "🦊", desc: "Cerdik dan menggemaskan" },
  { name: "Hamster", emoji: "🐹", desc: "Kecil, bulat, dan aktif" },
  { name: "Penguin", emoji: "🐧", desc: "Teman mungil dari kutub" }
];
const boys = ["Aren", "Raka", "Kio", "Ren", "Dio", "Aksa", "Niko", "Ryo", "Kai", "Elio", "Juno", "Rafi", "Zayn", "Theo", "Ari"];
const girls = ["Aira", "Luna", "Mika", "Nara", "Kira", "Sora", "Miu", "Aluna", "Runa", "Celia", "Yuna", "Alya", "Naya", "Keira", "Mila"];

type Needs = { hunger: number; happy: number; energy: number; clean: number };
const initialNeeds: Needs = { hunger: 78, happy: 84, energy: 72, clean: 88 };

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");
  const [authMessage, setAuthMessage] = useState("");
  const [pet, setPet] = useState<Pet>(pets[0]);
  const [petName, setPetName] = useState("Mochi");
  const [character, setCharacter] = useState("Aira");
  const [characterType, setCharacterType] = useState<"cewek" | "cowok">("cewek");
  const [needs, setNeeds] = useState<Needs>(initialNeeds);
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(25);
  const [toast, setToast] = useState("Hai! Yuk rawat teman kecil kalian 💗");
  const [chatText, setChatText] = useState("");
  const [messages, setMessages] = useState<string[]>(["Selamat datang di kamar kecil kalian! 💕"]);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthMessage("");
    if (!supabase) {
      setAuthMessage("Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.");
      return;
    }
    const result = authMode === "signup"
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) setAuthMessage(result.error.message);
    else if (authMode === "signup" && !result.data.session) {
      setAuthMessage("Akun berhasil dibuat. Cek email untuk konfirmasi, lalu masuk.");
    } else setAuthMessage("Berhasil! Selamat datang 💗");
  }

  async function logout() {
    if (supabase) await supabase.auth.signOut();
  }

  function care(action: keyof Needs, amount: number, label: string) {
    setNeeds(current => ({ ...current, [action]: Math.min(100, current[action] + amount) }));
    setXp(current => {
      const next = current + 10;
      if (next >= 100) {
        setLevel(levelNow => levelNow + 1);
        return next - 100;
      }
      return next;
    });
    setToast(label);
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = chatText.trim();
    if (!trimmed) return;
    setMessages(current => [...current, `Kamu: ${trimmed}`]);
    setChatText("");
  }

  if (loading) return <main className="loading-screen"><div className="loader-heart">💗</div><p>Menyiapkan kamar kalian...</p></main>;

  if (!session) {
    return (
      <main className="auth-page">
        <div className="auth-card">
          <div className="logo-mark"><span>🐻</span><Heart size={22} fill="currentColor" /></div>
          <p className="eyebrow">A LITTLE WORLD FOR TWO</p>
          <h1>RAWAT <span>BERSAMA</span></h1>
          <p className="auth-copy">Satu kamar, satu teman kecil, dan banyak cerita manis.</p>
          <div className="auth-tabs">
            <button className={authMode === "signup" ? "active" : ""} onClick={() => setAuthMode("signup")}>Buat akun</button>
            <button className={authMode === "login" ? "active" : ""} onClick={() => setAuthMode("login")}>Masuk</button>
          </div>
          <form onSubmit={handleAuth} className="auth-form">
            <label>Email<input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" /></label>
            <label>Password<input type="password" required minLength={6} value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimal 6 karakter" /></label>
            <button className="primary-btn" type="submit">{authMode === "signup" ? "Mulai perjalanan" : "Masuk ke kamar"} <Heart size={17} fill="currentColor" /></button>
          </form>
          {authMessage && <p className="auth-message">{authMessage}</p>}
          {!isSupabaseConfigured && <p className="setup-note">Mode demo belum aktif: tambahkan konfigurasi Supabase melalui environment variables Vercel.</p>}
          <p className="tiny-note">Akun kalian aman dan pribadi ✨</p>
        </div>
      </main>
    );
  }

  const nameList = characterType === "cewek" ? girls : boys;
  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-icon">💗</span><span>RAWAT <b>BERSAMA</b><small>your tiny shared world</small></span></a>
        <div className="top-actions"><span className="online-pill"><i /> online bersama</span><button className="icon-btn" onClick={logout} aria-label="Keluar"><LogOut size={18} /></button></div>
      </header>

      <section className="welcome-row">
        <div><p className="eyebrow">MONDAY, LOVE DAY ✨</p><h2>Halo, pasangan kecil! <span>♡</span></h2><p className="muted">Kamar mungil kalian menunggu untuk dirawat.</p></div>
        <div className="streak-card"><Flame size={20} fill="#ff9c78" /><div><b>1 hari</b><small>Couple streak</small></div></div>
      </section>

      <section className="dashboard-grid">
        <div className="main-column">
          <article className="room-card">
            <div className="room-head"><div><span className="eyebrow">OUR LITTLE HOME</span><h3>Kamar penuh cinta</h3></div><span className="room-tag"><House size={14} /> Level {level}</span></div>
            <div className="room-scene">
              <div className="window"><div className="sun" /><div className="cloud cloud-one" /><div className="cloud cloud-two" /></div>
              <div className="shelf"><span>🌷</span><span>📚</span><span>🪴</span></div>
              <div className="avatar avatar-one"><span>😊</span><b>{character}</b></div>
              <div className="pet-figure"><span>{pet.emoji}</span><b>{petName}</b><i>♡</i></div>
              <div className="avatar avatar-two"><span>🥰</span><b>Partner</b></div>
              <div className="rug" />
            </div>
            <div className="room-footer"><span><Sparkles size={15} /> Rumah kecil, bahagia besar.</span><span>{xp}/100 XP</span></div>
            <div className="xp-track"><i style={{ width: `${xp}%` }} /></div>
          </article>

          <article className="care-card">
            <div className="section-title"><div><span className="eyebrow">DAILY CARE</span><h3>Waktunya merawat {petName}!</h3></div><span className="smile-badge"><Smile size={17} /></span></div>
            <div className="needs-grid">
              {([["Lapar", "hunger", "🍓"], ["Bahagia", "happy", "💖"], ["Energi", "energy", "⚡"], ["Kebersihan", "clean", "🫧"]] as const).map(([label, key, emoji]) => (
                <div className="need-item" key={key}><div className="need-top"><span>{emoji} {label}</span><b>{needs[key]}%</b></div><div className="need-track"><i style={{ width: `${needs[key]}%` }} /></div></div>
              ))}
            </div>
            <div className="care-actions">
              <button onClick={() => care("hunger", 22, `${petName} kenyang! 🍓`)}><Utensils />Kasih makan</button>
              <button onClick={() => care("clean", 24, `${petName} sudah wangi! 🫧`)}><Bath />Mandikan</button>
              <button onClick={() => care("happy", 20, `${petName} senang bermain! 🎾`)}><Gamepad2 />Ajak main</button>
              <button onClick={() => care("energy", 25, `${petName} sudah istirahat! 🌙`)}><Moon />Tidurkan</button>
            </div>
            <p className="toast-line">{toast}</p>
          </article>

          <article className="chat-card">
            <div className="section-title"><div><span className="eyebrow">LITTLE NOTES</span><h3>Pesan untuk pasangan</h3></div><span className="chat-heart">💌</span></div>
            <div className="message-list">{messages.map((message, index) => <p key={index}>{message}</p>)}</div>
            <form className="chat-form" onSubmit={sendMessage}><input value={chatText} onChange={e => setChatText(e.target.value)} placeholder="Tulis pesan manis..." /><button aria-label="Kirim pesan"><Send size={17} /></button></form>
            <small className="muted">Catatan ini masih tersimpan di perangkat ini, belum tersinkron dengan pasangan.</small>
          </article>
        </div>

        <aside className="side-column">
          <article className="custom-card">
            <div className="section-title"><div><span className="eyebrow">MAKE IT YOURS</span><h3>Teman kecil kalian</h3></div><PawPrint className="pink-icon" /></div>
            <label className="field-label">Nama peliharaan<input value={petName} maxLength={18} onChange={e => setPetName(e.target.value)} /></label>
            <div className="pet-picker">{pets.map(item => <button key={item.name} className={pet.name === item.name ? "pet-option selected" : "pet-option"} onClick={() => setPet(item)}><span>{item.emoji}</span><b>{item.name}</b></button>)}</div>
            <p className="pet-description">{pet.desc}</p>
          </article>

          <article className="custom-card avatar-card">
            <div className="section-title"><div><span className="eyebrow">YOUR AVATAR</span><h3>Pilih karakter</h3></div><UserRound className="pink-icon" /></div>
            <div className="segmented"><button className={characterType === "cewek" ? "selected" : ""} onClick={() => { setCharacterType("cewek"); setCharacter("Aira"); }}>Cewek</button><button className={characterType === "cowok" ? "selected" : ""} onClick={() => { setCharacterType("cowok"); setCharacter("Aren"); }}>Cowok</button></div>
            <div className="character-grid">{nameList.map(name => <button key={name} className={character === name ? "character selected" : "character"} onClick={() => setCharacter(name)}><span>{characterType === "cewek" ? "👧🏻" : "👦🏻"}</span><b>{name}</b></button>)}</div>
            <p className="pet-description">Pilih satu karakter untuk profil kamu. Kustomisasi detail akan ditambahkan bertahap.</p>
          </article>

          <article className="mini-card"><div className="mini-icon"><Gift /></div><div><b>Misi hari ini</b><p>Rawat teman kecil dan kumpulkan XP bersama.</p><span><Star size={13} fill="currentColor" /> +10 XP per aktivitas</span></div></article>
        </aside>
      </section>
      <footer className="footer-note">Dibuat dengan banyak cinta <Heart size={13} fill="currentColor" /> RAWAT BERSAMA</footer>
    </main>
  );
}