/* التربية الدينية الإسلامية — الصف الأول الإعدادي — الترم الأول */
(function(){
  "use strict";

  var UNITS = [
    { n:1, id:"u1", title:"الإسلام دين الرحمة والسلام", sub:"العقيدة والقرآن والتجويد والعبادات والسير", lessons: window.UNIT1 },
    { n:2, id:"u2", title:"الحفاظ على البيئة والنظافة", sub:"من أسماء الله إلى رعاية الأرض", lessons: window.UNIT2 },
    { n:3, id:"u3", title:"من الآداب الإسلامية", sub:"الحكمة وسورة الطلاق وأحكام الصلاة والآداب", lessons: window.UNIT3 }
  ];

  var ALL = UNITS.reduce(function(a,u){ return a.concat(u.lessons); }, []);

  var SURAHS = [
    { n:66, name:"سورة التحريم", from:1, to:12, note:"مقررة كاملة في الترم الأول: الآيات ١–٥ في الوحدة الأولى، والآيات ٦–١٢ في الوحدة الثانية." },
    { n:65, name:"سورة الطلاق", from:1, to:7, note:"الآيات المقررة ١–٧ في الوحدة الثالثة." }
  ];

  /* ---------- state ---------- */
  var KEY = "rel1_state_v1";
  var state = { done:{}, best:{} };
  try { var raw = localStorage.getItem(KEY); if(raw){ var p=JSON.parse(raw); if(p&&p.done){ state=p; } } } catch(e){}
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }
  function isDone(id){ return !!state.done[id]; }
  function doneCount(){ return ALL.filter(function(l){ return isDone(l.id); }).length; }
  function pct(){ return Math.round(doneCount()/ALL.length*100); }
  function lessonById(id){ for(var i=0;i<ALL.length;i++){ if(ALL[i].id===id) return ALL[i]; } return null; }

  /* ---------- helpers ---------- */
  function ar(n){ return String(n).replace(/[0-9]/g, function(d){ return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function vkey(ref){ return ref; }

  function verseHTML(ref, note){
    var v = window.QURAN[ref];
    if(!v) return "";
    return '<div class="ayah" data-n="'+v.n+'">'
      + '<p class="txt">'+v.t+'</p>'
      + '<div class="bar">'
      + '<span class="num">'+ar(ref.split(":")[0])+' : '+ar(ref.split(":")[1])+'</span>'
      + (note?'<span class="note">'+esc(note)+'</span>':'')
      + '<button class="iconbtn play" data-n="'+v.n+'" type="button">▶ تلاوة</button>'
      + '</div></div>';
  }

  function hadithHTML(h){
    return '<div class="hadith"><p>'+h.text+'</p><span class="src">'+esc(h.src)+'</span></div>';
  }

  /* ---------- pages ---------- */
  function homeView(){
    var p = pct();
    var h = '<section class="hero">'
      + '<h1>التربية الدينية الإسلامية<br>الصف الأول الإعدادي — الفصل الدراسي الأول</h1>'
      + '<p>أهلاً يا مؤمن، منهج الترم الأول كاملًا: ثلاث وحدات، واحد وعشرون درسًا، مع الآيات والتجويد والنشاط والاختبار في كل درس.</p>'
      + '<div class="meta">'
      + '<span class="pill solid">'+ar(doneCount())+' من '+ar(ALL.length)+' درسًا</span>'
      + '<span class="pill">'+ar(p)+'٪ مكتمل</span>'
      + '<span class="pill">منهج مصر ٢٠٢٦ / ٢٠٢٧</span>'
      + '</div></section>';

    h += '<div class="sec-head"><h2>الوحدات</h2><span class="line"></span></div><div class="units">';
    UNITS.forEach(function(u){
      var d = u.lessons.filter(function(l){ return isDone(l.id); }).length;
      var pc = Math.round(d/u.lessons.length*100);
      h += '<a class="unit-card" href="#/unit/'+u.n+'">'
        + '<div class="u-top"><div class="u-num">'+u.n+'</div>'
        + '<div><div class="u-title">'+u.title+'</div><div class="u-sub">'+u.sub+'</div></div></div>'
        + '<div class="u-bar"><i style="width:'+pc+'%"></i></div>'
        + '<div class="u-sub" style="margin-top:8px">دروس مكتملة: '+ar(d)+' من '+ar(u.lessons.length)+'</div>'
        + '</a>';
    });
    h += '</div>';

    h += '<div class="sec-head"><h2>ابدأ بسرعة</h2><span class="line"></span></div>'
      + '<div class="card"><div class="btn-row" style="margin-top:0">'
      + '<a class="btn" href="#/quran">الآيات المقررة والتلاوة</a>'
      + '<a class="btn ghost" href="#/terms">مراجعة المصطلحات</a>'
      + '<a class="btn gold" href="#/exam">الاختبار الشامل</a>'
      + '</div></div>';

    h += '<div class="sec-head"><h2>خطة المذاكرة</h2><span class="line"></span></div>'
      + '<div class="card"><ul class="list">'
      + '<li>اقرأ شرح الدرس مرة واحدة بتركيز، ثم أغلق الصفحة وحاول أن تحكي ما فهمته.</li>'
      + '<li>احفظ الآيات بالتكرار مع الاستماع للتلاوة، ثم سمّعها بصوت مسموع.</li>'
      + '<li>راجع المصطلحات، ثم حلّ اختبار الدرس؛ لو أخطأت في سؤال اقرأ التفسير الذي يظهر تحته.</li>'
      + '<li>بعد كل وحدة، افتح «مراجعة المصطلحات» ثم «الاختبار الشامل».</li>'
      + '</ul></div>';

    h += '<div class="credit">إعداد <b>د. محمد حمدي</b></div>';
    return h;
  }

  function unitView(n){
    var u = UNITS[n-1];
    if(!u) return homeView();
    var h = '<div class="lesson-head">'      + '<span class="chip">الوحدة '+u.n+'</span>'
      + '<h1>'+u.title+'</h1>'
      + '<div class="goal">'+u.sub+'</div></div>';
    h += '<div class="sec-head"><h2>دروس الوحدة</h2><span class="line"></span></div>';
    u.lessons.forEach(function(l){
      h += '<a class="lesson-row '+(isDone(l.id)?'done':'')+'" href="#/lesson/'+l.id+'">'
        + '<span class="n">'+(isDone(l.id)?'✓':l.num)+'</span>'
        + '<span class="t"><b>'+l.title+'</b><span class="chip">'+l.branch+'</span></span>'
        + '<span class="go">‹</span></a>';
    });
    var idx = ALL.indexOf(u.lessons[0]);
    h += '<div class="btn-row"><a class="btn" href="#/lesson/'+u.lessons[0].id+'">ابدأ الدرس الأول</a>'
      + '<a class="btn ghost" href="#/">الرئيسية</a></div>';
    return h;
  }

  function lessonView(id){
    var l = lessonById(id);
    if(!l) return homeView();
    var u = UNITS[l.unit-1];
    var h = '<div class="lesson-head">'      + '<span class="chip">الوحدة '+l.unit+' · '+l.branch+'</span>'
      + '<h1>'+l.title+'</h1>'
      + '<div class="goal"><b>هدف الدرس:</b> '+l.goal+'</div></div>';

    h += '<div class="card"><h3>مقدمة</h3><p class="intro">'+l.intro+'</p></div>';

    l.sections.forEach(function(s){
      h += '<div class="card"><h3>'+s.h+'</h3><ul class="list">';
      s.items.forEach(function(it){ h += '<li>'+it+'</li>'; });
      h += '</ul></div>';
    });

    if(l.verses && l.verses.length){
      h += '<div class="card"><h3>الآيات المقررة</h3><div class="ayahs">';
      l.verses.forEach(function(v){ h += verseHTML(v.ref, v.note); });
      h += '</div><div class="btn-row"><button class="btn ghost" id="hideAyahs" type="button">وضع الحفظ (إخفاء النص)</button></div></div>';
    }

    if(l.hadiths && l.hadiths.length){
      h += '<div class="card"><h3>من السنة النبوية</h3>';
      l.hadiths.forEach(function(x){ h += hadithHTML(x); });
      h += '</div>';
    }

    if(l.terms && l.terms.length){
      h += '<div class="card"><h3>المصطلحات</h3><div class="terms">';
      l.terms.forEach(function(t){ h += '<div class="term"><b>'+t.t+'</b><span>'+t.d+'</span></div>'; });
      h += '</div></div>';
    }

    h += '<div class="card activity"><h3>'+l.activity.title+'</h3><ol>';
    l.activity.steps.forEach(function(s){ h += '<li>'+s+'</li>'; });
    h += '</ol></div>';

    h += '<div class="sec-head"><h2>اختبر نفسك</h2><span class="line"></span></div>'
      + '<div id="quiz"></div><div id="quizResult"></div>';

    h += '<div class="btn-row">'
      + '<a class="btn ghost" href="#/unit/'+l.unit+'">رجوع إلى الوحدة</a>';
    var i = ALL.indexOf(l);
    if(i < ALL.length-1){ h += '<a class="btn" href="#/lesson/'+ALL[i+1].id+'">الدرس التالي</a>'; }
    h += '</div>';
    return h;
  }

  function quranView(){
    var h = '<div class="lesson-head">'      + '<span class="chip">القرآن والتفسير</span><h1>الآيات المقررة — تلاوة وحفظ</h1>'
      + '<div class="goal">اضغط «تلاوة» لتستمع للآية، و«وضع الحفظ» لإخفاء النص واختبار حفظك.</div></div>';
    SURAHS.forEach(function(s, si){
      h += '<div class="card"><h3>'+s.name+'</h3><p class="intro" style="font-size:14px">'+s.note+'</p>'
        + '<div class="basmala">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>'
        + '<div class="btn-row" style="margin-top:0"><button class="btn ghost" type="button" data-hide="'+si+'">وضع الحفظ</button></div>'
        + '<div class="ayahs" id="surah'+si+'" style="margin-top:14px">';
      for(var a=s.from; a<=s.to; a++){
        var v = window.QURAN[s.n+":"+a];
        if(!v) continue;
        h += '<div class="ayah" data-n="'+v.n+'"><p class="txt">'+v.t+'</p>'
          + '<div class="bar"><span class="num">'+ar(s.n)+' : '+ar(a)+'</span>'
          + '<button class="iconbtn play" data-n="'+v.n+'" type="button">▶ تلاوة</button></div></div>';
      }
      h += '</div></div>';
    });
    return h;
  }

  function termsView(){
    var h = '<div class="lesson-head">'      + '<span class="chip">مراجعة</span><h1>مصطلحات المنهج كله</h1>'
      + '<div class="goal">كل مصطلح في المنهج في مكان واحد. اضغط على المصطلح لإخفاء تعريفه واختبار نفسك.</div></div>';
    UNITS.forEach(function(u){
      h += '<div class="sec-head"><h2>'+u.title+'</h2><span class="line"></span></div>';
      u.lessons.forEach(function(l){
        h += '<div class="card"><h3>'+l.title+'</h3><div class="terms">';
        (l.terms||[]).forEach(function(t){
          h += '<div class="term flip"><b>'+t.t+'</b><span>'+t.d+'</span></div>';
        });
        h += '</div></div>';
      });
    });
    return h;
  }

  function examView(){
    var h = '<div class="lesson-head">'      + '<span class="chip">اختبار</span><h1>الاختبار الشامل على الترم الأول</h1>'
      + '<div class="goal">٢٥ سؤالًا عشوائية من كل دروس المنهج. بعد كل سؤال يظهر التصحيح مع التفسير.</div></div>';
    h += '<div id="quiz"></div><div id="quizResult"></div>';
    return h;
  }

  /* ---------- quiz engine ---------- */
  var quizState = null;

  function startQuiz(questions, onFinish){
    quizState = { qs: questions, i:0, right:0, onFinish: onFinish };
    renderQuestion();
  }

  function renderQuestion(){
    var box = document.getElementById("quiz");
    if(!box || !quizState) return;
    var q = quizState.qs[quizState.i];
    var h = '<div class="q" id="qcard">'
      + '<div class="qt">سؤال '+ar(quizState.i+1)+' من '+ar(quizState.qs.length)+' — '+q.q+'</div>'
      + '<div class="opts">';
    q.o.forEach(function(o, idx){
      h += '<button class="opt" type="button" data-idx="'+idx+'">'+o+'</button>';
    });
    h += '</div><div class="why" id="why">'+q.why+'</div></div>';
    box.innerHTML = h;
    var card = document.getElementById("qcard");
    card.querySelectorAll(".opt").forEach(function(btn){
      btn.addEventListener("click", function(){
        var idx = parseInt(btn.getAttribute("data-idx"),10);
        var correct = q.a;
        card.querySelectorAll(".opt").forEach(function(b, bi){
          b.disabled = true;
          if(bi===correct) b.classList.add("right");
          if(bi===idx && idx!==correct) b.classList.add("wrong");
        });
        document.getElementById("why").classList.add("show");
        if(idx===correct) quizState.right++;
        setTimeout(function(){
          quizState.i++;
          if(quizState.i < quizState.qs.length){ renderQuestion(); }
          else { finishQuiz(); }
        }, 1100);
      });
    });
  }

  function finishQuiz(){
    var box = document.getElementById("quiz");
    var res = document.getElementById("quizResult");
    if(box) box.innerHTML = "";
    var total = quizState.qs.length, right = quizState.right;
    var p = Math.round(right/total*100);
    var msg = p===100 ? "ممتاز! أتقنت الدرس تمامًا." : p>=80 ? "جيد جدًا، راجع الأخطاء وستصل للكمال." : p>=50 ? "مقبول، راجع الدرس مرة أخرى ثم أعد الاختبار." : "لا تقلق؛ اقرأ الدرس بتركيز ثم أعد المحاولة.";
    if(res) res.innerHTML = '<div class="score-banner"><div class="big">'+ar(right)+' / '+ar(total)+'</div><p>'+msg+'</p></div>';
    if(quizState.onFinish) quizState.onFinish(right, total);
    quizState = null;
  }

  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

  /* ---------- mount ---------- */
  var audioEl = null;
  function playAyah(n){
    try{
      if(!audioEl) audioEl = new Audio();
      audioEl.src = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/"+n+".mp3";
      audioEl.play().catch(function(){});
    }catch(e){}
  }

  function bindCommon(){
    document.querySelectorAll(".play").forEach(function(b){
      b.addEventListener("click", function(){ playAyah(b.getAttribute("data-n")); });
    });
    document.querySelectorAll("[data-hide]").forEach(function(b){
      b.addEventListener("click", function(){
        var si = b.getAttribute("data-hide");
        var box = document.getElementById("surah"+si);
        if(!box) return;
        box.classList.toggle("hide-mode");
        b.classList.toggle("on");
        b.textContent = box.classList.contains("hide-mode") ? "إظهار النص" : "وضع الحفظ";
      });
    });
    var hb = document.getElementById("hideAyahs");
    if(hb){ hb.addEventListener("click", function(){
      var box = document.querySelector(".ayahs");
      if(!box) return;
      box.classList.toggle("hide-mode");
      hb.textContent = box.classList.contains("hide-mode") ? "إظهار النص" : "وضع الحفظ (إخفاء النص)";
    }); }
    document.querySelectorAll(".term.flip").forEach(function(t){
      t.addEventListener("click", function(){ t.classList.toggle("flipped"); t.querySelector("span").style.display = t.classList.contains("flipped") ? "none" : "block"; });
    });
  }

  function setNav(route){
    document.querySelectorAll(".nav a").forEach(function(a){
      a.classList.toggle("on", a.getAttribute("href") === "#" + route);
    });
  }

  function render(){
    var hash = location.hash.replace(/^#/, "") || "/";
    var view = document.getElementById("view");
    var m;

    if((m = hash.match(/^\/unit\/(\d)$/))){ view.innerHTML = unitView(parseInt(m[1],10)); setNav("/"); }
    else if((m = hash.match(/^\/lesson\/([a-z0-9]+)$/))){
      var l = lessonById(m[1]);
      view.innerHTML = lessonView(m[1]);
      if(l){
        setNav("/");
        startQuiz(l.quiz, function(right,total){
          state.done[l.id] = true;
          state.best[l.id] = Math.max(state.best[l.id]||0, right);
          save(); updateRing();
        });
      }
    }
    else if(hash === "/quran"){ view.innerHTML = quranView(); setNav("/quran"); }
    else if(hash === "/terms"){ view.innerHTML = termsView(); setNav("/terms"); }
    else if(hash === "/exam"){
      view.innerHTML = examView(); setNav("/exam");
      var pool = [];
      ALL.forEach(function(l){ l.quiz.forEach(function(q){ pool.push(q); }); });
      startQuiz(shuffle(pool).slice(0,25), null);
    }
    else { view.innerHTML = homeView(); setNav("/"); }

    bindCommon();
    updateRing();
    window.scrollTo(0,0);
  }

  function updateRing(){
    var r = document.getElementById("ring");
    if(r){ r.style.setProperty("--p", pct()); r.querySelector("i").textContent = ar(pct())+"٪"; }
  }

  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", render);
})();
