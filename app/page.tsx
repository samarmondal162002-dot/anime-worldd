"use client";
import { useMemo, useState } from "react";
const anime = [
  {id:"a1", title:"Attack on Titan", genre:"Action · Dark Fantasy", tag:"FEATURED", art:"🪽", color:"linear-gradient(135deg,#26384a,#111827)"},
  {id:"a2", title:"Demon Slayer", genre:"Action · Adventure", tag:"POPULAR", art:"⚔️", color:"linear-gradient(135deg,#693c38,#171827)"},
  {id:"a3", title:"Jujutsu Kaisen", genre:"Action · Supernatural", tag:"TRENDING", art:"👁️", color:"linear-gradient(135deg,#49336d,#141323)"},
  {id:"a4", title:"Spy x Family", genre:"Comedy · Slice of Life", tag:"FAN FAVORITE", art:"🕵️", color:"linear-gradient(135deg,#426b61,#172523)"},
  {id:"a5", title:"My Hero Academia", genre:"Action · School", tag:"COLLECTION", art:"✦", color:"linear-gradient(135deg,#476d82,#172432)"},
  {id:"a6", title:"Frieren", genre:"Fantasy · Drama", tag:"EDITOR'S PICK", art:"✨", color:"linear-gradient(135deg,#566b86,#1c2436)"}
];
export default function Home() {
 const [query,setQuery]=useState(""); const [selected,setSelected]=useState<string|null>(null);
 const filtered=useMemo(()=>anime.filter(a=>a.title.toLowerCase().includes(query.toLowerCase())),[query]);
 const active=anime.find(a=>a.id===selected);
 return <main>
  <nav><div className="brand">ANIME <span>WORLD</span></div><div className="navlinks"><a href="#discover">Discover</a><a href="#latest">Latest episodes</a><a href="#watchlist">My list</a></div><button className="login">Sign in</button></nav>
  <section className="hero"><div className="heroText"><div className="eyebrow">YOUR NEXT ADVENTURE STARTS HERE</div><h1>Stories beyond<br/><span>imagination.</span></h1><p>Explore anime, keep track of episodes, and find your next favorite story.</p><a className="cta" href="#discover">Explore anime <b>→</b></a><small>Availability depends on licensed providers in your region.</small></div><div className="heroArt"><div className="orb">界</div><div className="poster">アニメ<br/><strong>WORLD</strong><i>ANIME COLLECTION</i></div></div></section>
  <section id="discover" className="section"><div className="sectionHead"><div><div className="eyebrow">FIND YOUR NEXT FAVORITE</div><h2>Discover anime</h2></div><input aria-label="Search anime" placeholder="Search anime..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
   <div className="grid">{filtered.map(a=><button className="tile" key={a.id} onClick={()=>setSelected(a.id)}><div className="art" style={{background:a.color}}><span>{a.art}</span><label>{a.tag}</label></div><div className="tileInfo"><b>{a.title}</b><small>{a.genre}</small></div></button>)}</div>
  </section>
  <section id="latest" className="latest"><div><div className="eyebrow">KEEP YOUR PLACE</div><h2>Latest episodes</h2><p>Follow new releases from authorized catalogue feeds. Connect a licensed provider to show real release dates and play links here.</p></div><div className="release"><span className="pulse"></span><div><b>New episode updates</b><small>Provider feed not connected yet</small></div><span className="soon">SETUP REQUIRED</span></div></section>
  <footer><b>ANIME WORLD</b><span>Legal-first anime discovery · Streaming availability varies by region.</span><span>© 2026 ANIME WORLD</span></footer>
  {active && <div className="modal" onClick={()=>setSelected(null)}><div className="dialog" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button><div className="eyebrow">ANIME DETAILS</div><h2>{active.title}</h2><p>{active.genre}</p><div className="notice">Playback is not enabled in this starter. Connect a licensed streaming provider to show available episodes and HD playback.</div><h3>Episodes</h3><button className="episode" disabled>Episode 1 · Provider connection required</button></div></div>}
 </main>
}
