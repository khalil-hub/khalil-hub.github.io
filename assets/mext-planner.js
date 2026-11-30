(function(){
  "use strict";
  var TOPICS = {
    mext: { label: "MEXT guidance", focusTitle: "Deep dive: your MEXT route", focus: "Which route fits you, and the weak points to fix first.", bring: ["Your grades or transcripts", "The MEXT route you're aiming for", "Any drafts you have"], questions: ["Which route fits me best?", "Where is my application weakest?", "What should I do in the next 30 days?"] },
    study: { label: "Studying in Japan", focusTitle: "Deep dive: studying in Japan", focus: "Programs, language, and what daily life is really like.", bring: ["Programs you're considering", "Your Japanese level", "Your budget and timeline"], questions: ["What is student life really like?", "How much Japanese do I need?", "What do people underestimate?"] },
    applications: { label: "Applications & research", focusTitle: "Deep dive: universities & research", focus: "Your shortlist, professors, and your research plan.", bring: ["Your university / lab shortlist", "Your draft research plan", "Emails from professors, if any"], questions: ["How do I approach a professor?", "Does my research plan read well?", "How do I choose between options?"] },
    living: { label: "Living in Japan", focusTitle: "Deep dive: life in Japan", focus: "Housing, paperwork, and settling in smoothly.", bring: ["Your move date, if known", "Where you'll live", "Your biggest worries"], questions: ["What do I sort out first?", "What mistakes do new arrivals make?", "How do I build a life beyond campus?"] },
    career: { label: "Career & jobs", focusTitle: "Deep dive: work in Japan", focus: "Part-time work, internships, and job hunting — what's realistic.", bring: ["Your CV or experience summary", "The work you're aiming for", "Your visa status, if known"], questions: ["What work can I realistically get?", "How is job hunting different in Japan?", "What should I do now to be employable?"] },
    mentorship: { label: "A decision", focusTitle: "Deep dive: your decision", focus: "Your options, the trade-offs, and what to weigh up.", bring: ["A short summary of your decision", "The options you're choosing between", "Your deadline"], questions: ["What am I not seeing?", "What should I check before committing?", "What would you do first?"] }
  };
  var STAGES = {
    starting: { label: "Just starting", extra: "Why Japan, why MEXT — in your own words" },
    choosing: { label: "Choosing a university", extra: "Your grades and field of study" },
    documents: { label: "Writing documents", extra: "Your latest drafts — rough is fine" },
    interview: { label: "Interview prep", extra: "Your application summary" },
    accepted: { label: "Accepted — moving", extra: "Your acceptance details and location" },
    injapan: { label: "Already in Japan", extra: "A summary of your current situation" }
  };
  var state = { stage: "starting", topic: "mext" };
  var planSub = document.getElementById("plan-sub");
  var focusTitle = document.getElementById("agenda-focus-title");
  var focusText = document.getElementById("agenda-focus-text");
  var bringList = document.getElementById("bring-list");
  var questionList = document.getElementById("question-list");
  var copyMsg = document.getElementById("copy-msg");
  function fillList(ul, items){ ul.innerHTML=""; items.forEach(function(t){ var li=document.createElement("li"); li.textContent=t; ul.appendChild(li); }); }
  function render(){
    var t=TOPICS[state.topic], s=STAGES[state.stage];
    planSub.textContent = s.label + " · " + t.label;
    focusTitle.textContent = t.focusTitle;
    focusText.textContent = t.focus;
    fillList(bringList, t.bring.concat([s.extra]));
    fillList(questionList, t.questions);
    copyMsg.textContent = "";
  }
  function wireRow(rowId, key){
    var row=document.getElementById(rowId); if(!row) return;
    row.addEventListener("click", function(e){
      var btn=e.target.closest("button"); if(!btn) return;
      state[key]=btn.dataset[key];
      row.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-pressed", b===btn?"true":"false"); });
      render();
    });
  }
  wireRow("stage-row","stage"); wireRow("topic-row","topic");
  document.getElementById("copy-btn").addEventListener("click", function(){
    var t=TOPICS[state.topic], s=STAGES[state.stage];
    var bring=t.bring.concat([s.extra]);
    var lines=["My MEXT consultation prep notes","Stage: "+s.label,"Focus: "+t.label,"","Bring with me:"].concat(bring.map(function(x){return "- "+x;})).concat(["","Questions to ask:"]).concat(t.questions.map(function(x){return "- "+x;})).concat(["","Session: MEXT mentorship with Khalil"]);
    var text=lines.join("\n");
    function done(ok){ copyMsg.textContent = ok ? "Copied — paste it into your notes." : "Copy didn't work here — your plan is on screen."; }
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(function(){done(true);}, function(){fallback();}); } else { fallback(); }
    function fallback(){ var ta=document.createElement("textarea"); ta.value=text; ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select(); var ok=false; try{ ok=document.execCommand("copy"); }catch(e){ ok=false; } document.body.removeChild(ta); done(ok); }
  });
  render();
})();
