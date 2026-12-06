/* ========== 題庫（之後把你的題目換進來即可）==========
   每題 2~4 個選項。每個選項用 s 寫它在 A/B/C/D 的配分：
   大寫字母 = +2 分，小寫字母 = +1 分，沒寫 = 0 分。
   例：s:"ABd" → A+2、B+2、C+0、D+1 */
const CONFIG = {
  title: "人格小測驗",
  intro: "共 8 題，憑直覺選出最接近你的答案。結果只會留在你的手機或電腦裡。",
  // 各類別的結果說明（可選）
  results: {
    A: "你喜歡追求刺激與快感，你不受禮教的框架束縛，別人的想法不是你首首要的考量",
    B: "你還在尋找自己在這個世界中的定位，尋找自己的過程或許也造成了你不少困擾吧",
    C: "你傾向表現出你的豐富想法，把自己的情緒用較誇張的方式呈現，成為大家的焦點",
    D: "你內心的自己是一個很厲害的人，你傾向於去追求更高的境界，有時卻也迷失其中"
  },
  questions: [
    { q: "第 1 題的題目文字？", options: [
      {s:"ABd", text:"第 1 題選項 1 的內容"}, {s:"Bc", text:"第 1 題選項 2 的內容"}, {s:"aCD", text:"第 1 題選項 3 的內容"}, {s:"D", text:"第 1 題選項 4 的內容"} ]},
    { q: "第 2 題的題目文字？", options: [
      {s:"Ab", text:"第 2 題選項 1 的內容"}, {s:"cD", text:"第 2 題選項 2 的內容"}, {s:"Bd", text:"第 2 題選項 3 的內容"} ]},
    { q: "第 3 題的題目文字？", options: [
      {s:"aB", text:"第 3 題選項 1 的內容"}, {s:"Cd", text:"第 3 題選項 2 的內容"} ]},
    { q: "第 4 題的題目文字？", options: [
      {s:"Ab", text:"第 4 題選項 1 的內容"}, {s:"BC", text:"第 4 題選項 2 的內容"}, {s:"cD", text:"第 4 題選項 3 的內容"}, {s:"Da", text:"第 4 題選項 4 的內容"} ]},
    { q: "第 5 題的題目文字？", options: [
      {s:"Ac", text:"第 5 題選項 1 的內容"}, {s:"bD", text:"第 5 題選項 2 的內容"}, {s:"Cd", text:"第 5 題選項 3 的內容"} ]},
    { q: "第 6 題的題目文字？", options: [
      {s:"Ab", text:"第 6 題選項 1 的內容"}, {s:"Bc", text:"第 6 題選項 2 的內容"}, {s:"CD", text:"第 6 題選項 3 的內容"}, {s:"dA", text:"第 6 題選項 4 的內容"} ]},
    { q: "第 7 題的題目文字？", options: [
      {s:"Bc", text:"第 7 題選項 1 的內容"}, {s:"Cd", text:"第 7 題選項 2 的內容"} ]},
    { q: "第 8 題的題目文字？", options: [
      {s:"ABd", text:"第 8 題選項 1 的內容"}, {s:"Cc", text:"第 8 題選項 2 的內容"}, {s:"dD", text:"第 8 題選項 3 的內容"}, {s:"aB", text:"第 8 題選項 4 的內容"} ]}
  ]
};

/* ========== 邏輯 ========== */
const app = document.getElementById("app");
const STORE_KEY = "quiz-last-result";
const TYPES = {
  A: { code: "APD", name: "反社會人格" },
  B: { code: "BPD", name: "邊緣型人格" },
  C: { code: "HPD", name: "表演型人格" },
  D: { code: "NPD", name: "自戀型人格" }
};
const KEYS = ["A","B","C","D"];
function parseScore(str){
  const r = {A:0,B:0,C:0,D:0};
  for(const ch of str){
    const k = ch.toUpperCase();
    if(k in r) r[k] += (ch === k ? 2 : 1);
  }
  return r;
}
let idx = 0, scores = {};

function safeSave(data){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(data)); }catch(e){} }
function safeLoad(){ try{ return JSON.parse(localStorage.getItem(STORE_KEY)); }catch(e){ return null; } }

function start(){
  idx = 0; scores = Object.fromEntries(KEYS.map(k => [k, 0]));
  render();
}

function home(){
  const last = safeLoad();
  app.innerHTML = `
    <h1>${CONFIG.title}</h1>
    <p class="lead">${CONFIG.intro}</p>
    <div><button class="primary" id="go">開始遊戲</button></div>
    ${last ? `<p class="lead" style="margin-top:24px">上次結果：<b>${last.top}</b>
      <button class="ghost" id="last" style="margin-left:8px;padding:6px 14px">查看</button></p>` : ""}`;
  document.getElementById("go").onclick = start;
  if(last) document.getElementById("last").onclick = () => showResult(last.scores, false);
}

function render(){
  const total = CONFIG.questions.length, item = CONFIG.questions[idx];
  app.innerHTML = `
    <div class="progress"><i style="width:${(idx/total)*100}%"></i></div>
    <div class="count">第 ${idx+1} 題／共 ${total} 題</div>
    <h2 class="q">${item.q}</h2>
    <div class="opts">${item.options.map((o,i)=>
      `<button class="opt" data-i="${i}"><b>${i+1}</b><span>${o.text}</span></button>`).join("")}</div>`;
  app.querySelectorAll(".opt").forEach(btn => btn.onclick = () => answer(+btn.dataset.i));
}

function answer(i){
  const o = CONFIG.questions[idx].options[i];
  const add = parseScore(o.s);
  KEYS.forEach(k => scores[k] += add[k]);
  idx++;
  idx < CONFIG.questions.length ? render() : showResult(scores, true);
}

const LOADING_MS = 2300;
function showLoading(next){
  app.innerHTML = `<div class="loading"><div class="dots">…</div><div class="text">LOADING</div></div>`;
  setTimeout(next, LOADING_MS);
}
function showResult(sc, save){ showLoading(() => renderResult(sc, save)); }

function renderResult(sc, save){
  const sum = Object.values(sc).reduce((a,b)=>a+b,0) || 1;
  const pct = Object.fromEntries(Object.entries(sc).map(([k,v]) => [k, Math.round(v/sum*1000)/10]));
  const max = Math.max(...Object.values(sc));
  const tops = Object.keys(sc).filter(k => sc[k] === max);   // 同分時會有多個
  const topLabel = tops.map(k => TYPES[k].code).join(" / ");
  const topName  = tops.map(k => TYPES[k].name).join(" / ");
  if(save) safeSave({scores: sc, top: topLabel, time: Date.now()});

  app.innerHTML = `
    <p class="title">你的結果是</p>
    <div class="big ${tops.length>1?'multi':''}">${topLabel}</div>
    <p class="name">${topName}</p>
    <p class="desc">${tops.length===1 ? (CONFIG.results[tops[0]]||"") : "你有多個並列最高的類型。"}</p>
    ${Object.keys(sc).filter(k=>KEYS.includes(k)).map(k => `
      <div class="row ${tops.includes(k)?'top':''}">
        <b>${TYPES[k].code}</b><div class="track"><div class="fill" data-w="${pct[k]}"></div></div><span>${pct[k]}%</span>
      </div>`).join("")}
    <div class="actions">
      <button class="primary" id="again">再玩一次</button>
      <button class="ghost" id="back">回首頁</button>
    </div>`;
  requestAnimationFrame(() => requestAnimationFrame(() =>
    app.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.w + "%")));
  document.getElementById("again").onclick = start;
  document.getElementById("back").onclick = home;
}

showLoading(home);   // 開啟網頁時也先跑 Loading（不想要就改回 home();）
