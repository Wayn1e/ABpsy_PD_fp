/* ========== 題庫（之後把你的題目換進來即可）==========
   每題 2~4 個選項。每個選項用 s 寫它在 A/B/C/D 的配分：
   大寫字母 = +2 分，小寫字母 = +1 分，沒寫 = 0 分。
   例：s:"ABd" → A+2、B+2、C+0、D+1 */
const CONFIG = {
  title: "神祕水晶球的人格測驗",
  intro: "共 11 題，請選出你有興趣的答案",
  // 各類別的結果說明（可選）
  results: {
    A: "你喜歡追求刺激與快感，你不受禮教的框架束縛，別人的想法不是你首首要的考量",
    B: "你還在尋找自己在這個世界中的定位，尋找自己的過程或許也造成了你不少困擾吧",
    C: "你傾向表現出你的豐富想法，把自己的情緒用較誇張的方式呈現，成為大家的焦點",
    D: "你內心的自己是一個很厲害的人，你傾向於去追求更高的境界，有時卻也迷失其中"
  },
  /*
  1. 以下配分調整和新增選項是因為平均配分，可能有沒註記的地方，請指正
  2. 目前的配分：
                              A       B       C      D
        ------------------------------------------------------
        配分總和              24       22      23     24
        隨機作答第一名率       24%      27%     22%    27%
        隨機作答的平均占比     25%      25%     25%    26%  
        ------------------------------------------------------
  */
  questions: [
    { q: "你來到了一個陌生的聚會，此時有一個你不熟識的人上前向你攀談，你的想法是？", options: [ // 此題有改文字
      {s:"CD", text:"哎呦？不錯喔！！等了這麼久終於來了一個有品味的人"},
      {s:"B", text:"他該不會只是看我落單，出於禮貌才來敷衍一下吧？聊沒兩句大概就走掉了吧………"}
    ]}, 
    { q: "你傳了一則對你重要的訊息給某位親近的朋友，結果過了三小時對方都已讀不回，你會？", options: [ // 此題有改文字
      {s:"Bc", text:"「他是不是討厭我了？我剛是不是說錯話了？」都是我太爛了！該怎麼辨！"}, 
      {s:"Da", text:"這麼久才回是怎樣？連基本的尊重都不懂嗎？你以為你是誰啊！"}, 
      {s:"aC", text:"不跟我講話是不是？算了，以後你也自己看著辦了吧！"} 
    ]}, 
    { q: "夜深人靜只有你一個人在房間滑手機時，最常出現哪種感受？", options: [
      {s:"B", text:"突然湧上一股說不上來的空虛或失落感，覺得好像沒有人真正懂自己，不想吃東西也不想出門。"}, 
      {s:"d", text:"腦中還在回想白天某個人講的話，越想越覺得不服氣，「總有一天我要證明給他們看！」"}, // 配分: D -> d
      {s:"AC", text:"覺得待在房間好悶，發個限動說「來去騎車夜衝！！」"} // 配分: Ac -> AC
    ]},
    { q: "你最近因為報告和考試壓力比較大，變得比較忙。你發現你的朋友開始比較少找你聊天、打遊戲，你會覺得：", options: [ // 此題有新增選項
      {s:"B", text:"「會不會其實我們已經不是朋友了？」"}, 
      {s:"D", text:"「啊我就很忙了，你們會不會來關心我一下啊」"}, 
      {s:"A", text:"「你們是想怎樣啊？打遊戲不揪，我去檢舉你們！」"}, 
      {s:"C", text:"在朋友的群組裡面說：「最近有夠忙的！！快掛了！」"} 
    ]}, 
    { q: "期末報告迫在眉睫，組員沒有一個人要動作，你會？", options: [
      {s:"A", text:"「他們不在乎，我在乎幹嘛？要爛一起爛」"}, 
      {s:"CD", text:"「哎，怎麼能力這麼差啊！沒有我這組會倒欸！」"}, 
      {s:"B", text:"「想當初我以為你們會做事，才跟你們一組的」"} 
    ]},
    { q: "某天，你和伴侶發生了爭執，雙方都鬧得不太愉快。隔天早上，對方和你說：「你昨天那樣說話，讓我有點受傷。」你會？", options: [
      {s:"Ad", text:"「是你太小題大作吧？我只是實話實說罷了！」"}, 
      {s:"B", text:"「對啦！都是我的錯啊！我消失算了！」"}, 
      {s:"C", text:"「哎呀你不要那麼認真嘛～～你這樣說我心都要碎了ಥ_ಥ」"}, 
      {s:"D", text:"「我會那樣說，還不是因為你有錯在先！你怎麼好意思還反過來檢討我？」"} 
    ]},
    { q: "你跟剛開始瞹昧的對象原本約好週末出去，結果前一天晚上對方傳訊息說「臨時有事，下次再約。」你會？", options: [
      {s:"B", text:"「剛開始還很熱情，現在就想把我甩了？」傳了長文質問對方"}, 
      {s:"AD", text:"敢放我鴿子？你以為你是誰？既然不懂得珍惜我，那就封鎖再見下一位"},
      {s:"Cd", text:"沒關係，反正我再約其他人去玩，順便發限動給他嫉妒我玩得多麼爽"}  // 配分: CD -> Cd
    ]},
    { q: "你和三個室友合租，其中一位曾有小過節的室友提出一些不合理的要求，強求所有人遵守。你認為：", options: [
      {s:"B", text:"很不安，覺得室友聯合起來霸凌我，覺得大家在孤立我"}, 
      {s:"ACD", text:"是我生活過得太好讓他們嫉妒我，他們根本是在針對我"}, 
      {s:"AD", text:"可能是由愛生恨才不想讓我過得好。那我也不要讓你好過"}
    ]},
    { q: "結束了一天的奔波，終於回到宿舍的你收到了朋友的訊息，問你要不要一起吃山腳貓。你答應了，結果趕到了山腳貓時他告訴你「我講爽的啦，呵呵。」你會：", options: [
      {s:"D", text:"「他一定是特別找藉口，就為了多傳一句訊息給我！」"}, 
      {s:"A", text:"怎麼會有這麼惡劣的人，他得遭受報應。這是他自找的"}, 
      {s:"BC", text:"為什麼要丟下我一個人，我就這麼一文不值？"} 
    ]},
    { q: "朋友答應了幫你一個忙，結果他忘了，你只好自己處理。你覺得：", options: [
      // {s:"Ad", text:"下次換他找我幫忙，我也不用特地為了他把自己的事往後排了"}, 
      {s:"B", text:"我本來一直覺得他是我最能信任的人，還是從一開始就看錯他了"}, 
      {s:"D", text:"我平常很少開口請他幫忙，他既然知道這件事對我很重要，答應了就應該多放一點心思吧？"}, 
      {s:"AC", text:"跟別人講說「這個人不守信，交代事情很不可靠，以後請他幫忙要小心一點！」"} // 新增選項, 第一個選項因為配分目前拿掉
    ]},
    { q: "你上了一堂嚴禁AI的課，但作業截止前才發現還沒做。所以你使用了AI來完成作業。結果後來你在課堂上被單獨點名，並被教授說你因為使用AI所以作業0分。你會：", options: [
      {s:"A", text:"明明其他教授都可以，就你不行！你等著上Dcard吧"}, 
      {s:"BC", text:"在教授面前聲嘶力竭大哭，墾求可以寬恕自己"}, 
      {s:"Ad", text:"我就是用了怎樣，我就沒時間啊。其他人不用是因為他們笨吧"}
    ]}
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
  let picked = null;
  app.innerHTML = `
    <div class="progress"><i style="width:${(idx/total)*100}%"></i></div>
    <div class="count">第 ${idx+1} 題／共 ${total} 題</div>
    <h2 class="q">${item.q}</h2>
    <div class="opts">${item.options.map((o,i)=>
      `<button class="opt" data-i="${i}" aria-pressed="false"><b>${i+1}</b><span>${o.text}</span></button>`).join("")}</div>
    <div class="actions">
      <button class="primary" id="next" disabled>${idx+1 < total ? "下一題" : "看結果"}</button>
    </div>`;
  const next = document.getElementById("next");
  const opts = app.querySelectorAll(".opt");
  opts.forEach(btn => btn.onclick = () => {
    picked = +btn.dataset.i;
    opts.forEach(b => {
      const on = b === btn;
      b.classList.toggle("selected", on);
      b.setAttribute("aria-pressed", on);
    });
    next.disabled = false;
  });
  next.onclick = () => { if(picked !== null) answer(picked); };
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
