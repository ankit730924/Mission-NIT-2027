/* ======================= DATA ======================= */
const EXAM_DATE = new Date('2027-06-06T09:00:00'); // tentative — confirm on official NIMCET notification
const START_DATE = new Date('2026-08-01T00:00:00');

const MONTHS = [
  {m:'August 2026', phase:'Phase 1 — Foundations', done:false, desc:'Build core concepts across Mathematics (Sets, Relations, Functions), start Reasoning fundamentals, English grammar basics, and Computer Awareness fundamentals.', tags:['Math basics','Reasoning intro','Grammar']},
  {m:'September 2026', phase:'Phase 1 — Foundations', done:false, desc:'Continue Algebra & Trigonometry, verbal + non-verbal reasoning, vocabulary building, and OS/Networking basics in Computer Awareness.', tags:['Algebra','Verbal reasoning','OS basics']},
  {m:'October 2026', phase:'Phase 2 — Core Concepts', done:false, desc:'Calculus fundamentals, coding-decoding & puzzles, reading comprehension, and DBMS/data structures overview.', tags:['Calculus','Puzzles','DBMS']},
  {m:'November 2026', phase:'Phase 2 — Core Concepts', done:false, desc:'Coordinate geometry, statistics & probability, blood relations & syllogisms, English error spotting.', tags:['Probability','Syllogisms']},
  {m:'December 2026', phase:'Phase 2 — Core Concepts', done:false, desc:'Vectors & 3D geometry, complex numbers, analytical reasoning, first full-length mock test.', tags:['Vectors','Mock #1']},
  {m:'January 2027', phase:'Phase 3 — Speed & Accuracy', done:false, desc:'Topic-wise timed practice across all subjects, PYQ solving begins, weak-area diagnostics.', tags:['PYQs','Timed drills']},
  {m:'February 2027', phase:'Phase 3 — Speed & Accuracy', done:false, desc:'Sectional mocks twice a week, formula revision sheets, start Data Analytics track in parallel (Excel + SQL basics).', tags:['Sectional mocks','Excel + SQL']},
  {m:'March 2027', phase:'Phase 4 — Advanced Prep', done:false, desc:'Full-length mocks weekly, error-log review, advanced problem sets, Python + Pandas for Data Analytics track.', tags:['Weekly mocks','Python']},
  {m:'April 2027', phase:'Phase 4 — Advanced Prep', done:false, desc:'Rank-improvement drills, previous 5 years PYQ analysis, Power BI + first data project.', tags:['PYQ analysis','Power BI']},
  {m:'May 2027', phase:'Phase 5 — Final Revision', done:false, desc:'Daily revision cycles, formula flashcards, full mocks every 2 days, resume + portfolio polish.', tags:['Revision','Resume']},
  {m:'June 2027', phase:'Phase 6 — Launch', done:false, desc:'Light revision only, exam-day logistics, NIMCET 2027 (tentative), then counseling prep.', tags:['NIMCET exam','Counseling']},
];

const NIMCET_SUBJECTS = [
  {name:'Mathematics', hrsPerDay:2.5, topics:[
    {n:'Sets, Relations & Functions', d:'Medium', h:10},
    {n:'Algebra & Complex Numbers', d:'Medium', h:12},
    {n:'Matrices & Determinants', d:'Medium', h:8},
    {n:'Trigonometry', d:'Easy', h:8},
    {n:'Coordinate Geometry', d:'Medium', h:10},
    {n:'Calculus (Limits, Derivatives, Integrals)', d:'Hard', h:16},
    {n:'Vectors & 3D Geometry', d:'Hard', h:10},
    {n:'Probability & Statistics', d:'Medium', h:10},
  ]},
  {name:'Reasoning', hrsPerDay:1, topics:[
    {n:'Verbal Reasoning', d:'Easy', h:6},
    {n:'Non-verbal / Series & Patterns', d:'Medium', h:6},
    {n:'Coding-Decoding', d:'Easy', h:4},
    {n:'Blood Relations & Direction Sense', d:'Easy', h:4},
    {n:'Syllogisms & Analytical Reasoning', d:'Hard', h:8},
    {n:'Puzzles & Seating Arrangement', d:'Hard', h:8},
  ]},
  {name:'English', hrsPerDay:0.5, topics:[
    {n:'Vocabulary & Synonyms/Antonyms', d:'Easy', h:5},
    {n:'Grammar & Error Spotting', d:'Medium', h:6},
    {n:'Reading Comprehension', d:'Medium', h:6},
    {n:'Sentence Correction & Fill-ups', d:'Easy', h:4},
  ]},
  {name:'Computer Awareness', hrsPerDay:1, topics:[
    {n:'Computer Fundamentals & Number Systems', d:'Easy', h:6},
    {n:'Operating Systems', d:'Medium', h:6},
    {n:'Data Structures Basics', d:'Medium', h:8},
    {n:'DBMS Fundamentals', d:'Medium', h:6},
    {n:'Networking Basics', d:'Easy', h:5},
    {n:'C Programming Fundamentals', d:'Hard', h:9},
  ]},
];

const DA_SUBJECTS = [
  {name:'Excel', hrsPerDay:'-', topics:[
    {n:'Formulas & Functions', d:'Easy', h:6},
    {n:'Pivot Tables & Dashboards', d:'Medium', h:8},
    {n:'Data Cleaning in Excel', d:'Easy', h:5},
  ]},
  {name:'SQL', hrsPerDay:'-', topics:[
    {n:'Joins & Aggregations', d:'Medium', h:8},
    {n:'Window Functions', d:'Hard', h:8},
    {n:'Query Optimization Basics', d:'Medium', h:5},
  ]},
  {name:'Python (NumPy & Pandas)', hrsPerDay:'-', topics:[
    {n:'Python Fundamentals', d:'Easy', h:8},
    {n:'NumPy for Numerical Work', d:'Medium', h:6},
    {n:'Pandas for Data Wrangling', d:'Medium', h:10},
  ]},
  {name:'Statistics & EDA', hrsPerDay:'-', topics:[
    {n:'Descriptive Statistics', d:'Easy', h:6},
    {n:'Probability Distributions', d:'Medium', h:6},
    {n:'Exploratory Data Analysis', d:'Medium', h:8},
  ]},
  {name:'Power BI & Visualization', hrsPerDay:'-', topics:[
    {n:'Power BI Fundamentals', d:'Easy', h:6},
    {n:'DAX Essentials', d:'Hard', h:8},
    {n:'Storytelling with Data', d:'Medium', h:5},
  ]},
  {name:'Projects & Career', hrsPerDay:'-', topics:[
    {n:'2 Case Study Projects', d:'Hard', h:20},
    {n:'ATS Resume Build', d:'Medium', h:4},
    {n:'GitHub Portfolio Setup', d:'Easy', h:3},
    {n:'Mock Interviews', d:'Hard', h:6},
  ]},
];

const GOALS = [
  'Crack NIMCET',
  'Get admission in a top NIT (MCA)',
  'Become job-ready Data Analyst',
  'Complete 15+ projects',
  'Build ATS resume',
  'Build GitHub portfolio',
  'Optimize LinkedIn',
  'Get an internship',
  'Become financially independent'
];

const HABITS = [
  'Wake up on time',
  'Exercise',
  'Study session',
  'Revision',
  'Reading',
  'Meditation',
  'Sleep 7h+'
];


/* ======================= STORAGE HELPERS ======================= */

async function sget(key, fallback){
  try{
    const r = await window.storage.get(key);
    return r ? JSON.parse(r.value) : fallback;
  }
  catch(e){
    return fallback;
  }
}

async function sset(key, val){
  try{
    await window.storage.set(key, JSON.stringify(val));
  }
  catch(e){}
}


/* ======================= NAV ======================= */

const pageTitles = {
  home:['Mission Control','Your launch dashboard for NIMCET 2027'],
  dashboard:['Dashboard','Progress at a glance'],
  timeline:['Timeline','August 2026 → June 2027'],
  nimcet:['NIMCET Roadmap','Mathematics · Reasoning · English · Computer Awareness'],
  dataanalytics:['Data Analytics Roadmap','Excel to portfolio-ready analyst'],
  calendar:['Calendar','Deadlines, mocks & revision days'],
  habits:['Habit Tracker','Small daily wins compound'],
  notes:['Notes','Your second brain'],
  settings:['Settings','Make it yours'],
};

document.querySelectorAll('.navlink').forEach(el=>{
  el.addEventListener('click', ()=>goPage(el.dataset.page));
});

document.querySelectorAll('[data-goto]').forEach(el=>{
  el.addEventListener('click', ()=>goPage(el.dataset.goto));
});

function goPage(id){
  document.querySelectorAll('.navlink').forEach(n=>
    n.classList.toggle('active', n.dataset.page===id)
  );

  document.querySelectorAll('.page').forEach(p=>
    p.classList.remove('active')
  );

  document.getElementById('page-'+id).classList.add('active');

  document.getElementById('pageTitle').textContent =
    pageTitles[id][0];

  document.getElementById('pageSub').textContent =
    pageTitles[id][1];

  window.scrollTo({
    top:0,
    behavior:'smooth'
  });
}


/* ======================= DATE / COUNTDOWN ======================= */

function renderDates(){

  const now = new Date();

  document.getElementById('todayDate').textContent =
    now.toLocaleDateString('en-IN',{
      weekday:'short',
      day:'numeric',
      month:'short',
      year:'numeric'
    });

  const msLeft = EXAM_DATE - now;

  const daysLeft =
    Math.max(0, Math.ceil(msLeft/86400000));

  document.getElementById('daysLeft').textContent =
    daysLeft;

  const totalSpan =
    EXAM_DATE - START_DATE;

  const elapsed =
    Math.min(
      1,
      Math.max(
        0,
        (now-START_DATE)/totalSpan
      )
    );

  document.getElementById('orbitPct').textContent =
    Math.round(elapsed*100)+'% of mission elapsed';

  const r = 100;
  const circ = 2*Math.PI*r;

  const ring =
    document.getElementById('orbitProg');

  ring.style.strokeDasharray = circ;
  ring.style.strokeDashoffset =
    circ*(1-elapsed);
}

renderDates();

setInterval(renderDates, 60000);


/* ======================= HOME GOALS ======================= */

(function(){

  const wrap =
    document.getElementById('goalsList');

  GOALS.forEach(g=>{

    const d =
      document.createElement('div');

    d.className='goal-row';

    d.innerHTML = `
      <svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2">
        <circle cx="12" cy="12" r="9"/>
        <path d="M8 12l3 3 5-6"/>
      </svg>
      <span>${g}</span>
    `;

    wrap.appendChild(d);

  });

})();


/* ======================= TIMELINE ======================= */

function monthIndexNow(){

  const now = new Date();

  const idx =
    (now.getFullYear()-2026)*12 +
    (now.getMonth() - 7);

  return idx;
}

(function renderTimeline(){

  const wrap =
    document.getElementById('timelineList');

  const curIdx =
    monthIndexNow();

  MONTHS.forEach((mo,i)=>{

    const item =
      document.createElement('div');

    item.className =
      't-item card' +
      (i===0?' open':'');

    item.style.marginBottom='14px';
    item.style.padding='0';

    const dotClass =
      i<curIdx
        ? 'done'
        : (i===curIdx?'now':'');

    item.innerHTML = `
      <div class="t-dot ${dotClass}"></div>

      <div class="t-head">

        <div>
          <h4>${mo.m}</h4>
          <div class="phase">${mo.phase}</div>
        </div>

        <div class="t-chev">▾</div>

      </div>

      <div class="t-body">

        <div class="t-body-in">

          ${mo.desc}

          <div class="t-tags">

            ${mo.tags.map(t=>
              `<span class="tag accent">${t}</span>`
            ).join('')}

          </div>

        </div>

      </div>
    `;

    item
      .querySelector('.t-head')
      .addEventListener(
        'click',
        ()=>item.classList.toggle('open')
      );

    wrap.appendChild(item);

  });

})();


/* ======================= ROADMAP RENDER ======================= */

function diffClass(d){

  return d==='Easy'
    ? 'diff-easy'
    : d==='Hard'
      ? 'diff-hard'
      : 'diff-med';

}

async function renderRoadmap(
  containerId,
  subjects,
  storeKey,
  overallId
){

  const container =
    document.getElementById(containerId);

  const checked =
    await sget(storeKey, {});

  container.innerHTML='';

  subjects.forEach((subj, si)=>{

    const totalTopics =
      subj.topics.length;

    const doneCount =
      subj.topics.filter(
        (t,ti)=>checked[si+'-'+ti]
      ).length;

    const pct =
      Math.round(
        (doneCount/totalTopics)*100
      );

    const wrap =
      document.createElement('div');

    wrap.className='subject card';
    wrap.style.padding='0';

    const circ =
      2*Math.PI*18;

    wrap.innerHTML = `

      <div class="subject-head">

        <svg class="subject-ring"
          viewBox="0 0 46 46">

          <circle
            cx="23"
            cy="23"
            r="18"
            fill="none"
            stroke="rgba(255,255,255,.08)"
            stroke-width="4"/>

          <circle
            cx="23"
            cy="23"
            r="18"
            fill="none"
            stroke="url(#orbitGrad)"
            stroke-width="4"
            stroke-linecap="round"
            stroke-dasharray="${circ}"
            stroke-dashoffset="${circ*(1-pct/100)}"
            transform="rotate(-90 23 23)"/>

        </svg>

        <div>

          <div class="subject-name">
            ${subj.name}
          </div>

          <div class="subject-meta">
            ${doneCount}/${totalTopics} topics ·
            ${
              subj.hrsPerDay!=='-'
              ? subj.hrsPerDay+'h/day planned'
              : 'self-paced'
            }
            · ${pct}%
          </div>

        </div>

        <div class="subject-chev">▾</div>

      </div>

      <div class="subject-body">

        ${subj.topics.map((t,ti)=>{

          const isChecked =
            !!checked[si+'-'+ti];

          return `

            <div class="topic-row">

              <div
                class="topic-check ${
                  isChecked?'checked':''
                }"
                data-si="${si}"
                data-ti="${ti}">

                ${
                  isChecked
                  ? `
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="3">

                      <path d="M5 13l4 4L19 7"/>

                    </svg>
                  `
                  : ''
                }

              </div>

              <div class="topic-name">
                ${t.n}
              </div>

              <div class="topic-diff ${diffClass(t.d)}">
                ${t.d}
              </div>

              <div class="topic-hrs">
                ${t.h}h
              </div>

            </div>

          `;

        }).join('')}

      </div>

    `;

    wrap
      .querySelector('.subject-head')
      .addEventListener('click', ()=>{
        wrap.classList.toggle('open');
      });

    wrap
      .querySelectorAll('.topic-check')
      .forEach(cb=>{

        cb.addEventListener(
          'click',
          async (e)=>{

            e.stopPropagation();

            const key =
              cb.dataset.si+'-'+cb.dataset.ti;

            checked[key] =
              !checked[key];

            await sset(
              storeKey,
              checked
            );

            renderRoadmap(
              containerId,
              subjects,
              storeKey,
              overallId
            );

          }
        );

      });

    container.appendChild(wrap);

  });


  // Overall progress

  let totalAll=0;
  let doneAll=0;

  subjects.forEach((s,si)=>
    s.topics.forEach((t,ti)=>{

      totalAll++;

      if(checked[si+'-'+ti])
        doneAll++;

    })
  );

  const overallPct =
    totalAll
      ? Math.round((doneAll/totalAll)*100)
      : 0;

  document.getElementById(overallId)
    .textContent =
      overallPct+'% complete';

  return overallPct;

}


/* ======================= DASHBOARD ======================= */

async function renderDashboard(){

  const nimcetPct =
    await computePct(
      NIMCET_SUBJECTS,
      'nimcet_checked'
    );

  const daPct =
    await computePct(
      DA_SUBJECTS,
      'da_checked'
    );

  const overall =
    Math.round(
      (nimcetPct + daPct)/2
    );

  document.getElementById(
    'dashCompletion'
  ).textContent =
    overall+'%';


  const habitData =
    await sget(
      'habits_v1',
      {}
    );

  const streak =
    computeStreak(habitData);

  document.getElementById(
    'dashStreak'
  ).textContent =
    streak;

  document.getElementById(
    'sideStreak'
  ).textContent =
    streak+'-day streak';


  const mocks =
    await sget(
      'mocks_completed',
      0
    );

  document.getElementById(
    'dashMocks'
  ).textContent =
    mocks;


  // Week focus

  const idx =
    Math.min(
      Math.max(
        monthIndexNow(),
        0
      ),
      MONTHS.length-1
    );

  const mo =
    MONTHS[idx];

  document.getElementById(
    'weekFocus'
  ).innerHTML = `

    <div
      style="
        font-size:13.5px;
        margin-bottom:8px;
      ">

      <b>${mo.m}</b> —
      ${mo.phase}

    </div>

    <div
      style="
        color:var(--muted);
        font-size:12.5px;
        line-height:1.7;
      ">

      ${mo.desc}

    </div>
  `;


  // Phase progress bars

  const phases =
    [...new Set(
      MONTHS.map(
        m=>m.phase
      )
    )];

  document.getElementById(
    'phaseProgress'
  ).innerHTML =

    phases.map(p=>{

      const monthsInPhase =
        MONTHS.filter(
          m=>m.phase===p
        );

      const monthsDone =
        monthsInPhase.filter(
          m=>
            MONTHS.indexOf(m)
            < monthIndexNow()
        ).length;

      const pct =
        Math.round(
          (monthsDone/
            monthsInPhase.length)*100
        );

      return `

        <div
          style="margin-bottom:12px;">

          <div
            style="
              display:flex;
              justify-content:space-between;
              font-size:12px;
              color:var(--muted);
            ">

            <span>${p}</span>

            <span>${pct}%</span>

          </div>

          <div class="bar-track">

            <div
              class="bar-fill"
              style="width:${pct}%;">

            </div>

          </div>

        </div>

      `;

    }).join('');


  // Subject stats

  const checked =
    await sget(
      'nimcet_checked',
      {}
    );

  document.getElementById(
    'subjectStats'
  ).innerHTML =

    NIMCET_SUBJECTS.map(
      (s,si)=>{

        const done =
          s.topics.filter(
            (t,ti)=>
              checked[si+'-'+ti]
          ).length;

        const pct =
          Math.round(
            (done/
              s.topics.length)*100
          );

        return `

          <div class="card stat-card">

            <div class="stat-label">
              ${s.name}
            </div>

            <div
              class="stat-num"
              style="
                font-size:20px;
                margin-top:4px;
              ">

              ${pct}%

            </div>

            <div class="bar-track">

              <div
                class="bar-fill"
                style="width:${pct}%;">

              </div>

            </div>

          </div>

        `;

      }
    ).join('');

}


async function computePct(
  subjects,
  key
){

  const checked =
    await sget(key,{});

  let total=0;
  let done=0;

  subjects.forEach((s,si)=>
    s.topics.forEach((t,ti)=>{

      total++;

      if(
        checked[si+'-'+ti]
      )
        done++;

    })
  );

  return total
    ? Math.round((done/total)*100)
    : 0;
}


function computeStreak(habitData){

  let streak=0;

  for(let i=0;i<60;i++){

    const d =
      new Date();

    d.setDate(
      d.getDate()-i
    );

    const ds =
      d.toISOString()
        .slice(0,10);

    const anyDone =
      HABITS.some(
        h =>
          habitData[h] &&
          habitData[h][ds]
      );

    if(anyDone)
      streak++;

    else if(i>0)
      break;

    else
      continue;
  }

  return streak;
}


/* ======================= CALENDAR ======================= */

let calDate =
  new Date();

function renderCalendar(){

  const y =
    calDate.getFullYear();

  const m =
    calDate.getMonth();

  document.getElementById(
    'calMonthLabel'
  ).textContent =
    calDate.toLocaleDateString(
      'en-IN',
      {
        month:'long',
        year:'numeric'
      }
    );

  const grid =
    document.getElementById(
      'calGrid'
    );

  grid.innerHTML='';


  ['S','M','T','W','T','F','S']
    .forEach(d=>{

      const el =
        document.createElement('div');

      el.className =
        'cal-dow';

      el.textContent=d;

      grid.appendChild(el);

    });


  const firstDay =
    new Date(
      y,
      m,
      1
    ).getDay();

  const daysInMonth =
    new Date(
      y,
      m+1,
      0
    ).getDate();

  const today =
    new Date();


  for(
    let i=0;
    i<firstDay;
    i++
  ){

    const e =
      document.createElement('div');

    e.className =
      'cal-cell empty';

    grid.appendChild(e);

  }


  for(
    let d=1;
    d<=daysInMonth;
    d++
  ){

    const cell =
      document.createElement('div');

    cell.className =
      'cal-cell';

    const isToday =
      d===today.getDate() &&
      m===today.getMonth() &&
      y===today.getFullYear();

    if(isToday)
      cell.classList.add('today');

    cell.textContent=d;

    let dotColor=null;

    if(d % 14 === 0)
      dotColor='var(--amber)';

    else if(d % 7 === 0)
      dotColor='var(--violet)';

    if(isToday)
      dotColor=null;

    if(dotColor){

      const dot =
        document.createElement('div');

      dot.className='dot';

      dot.style.background =
        dotColor;

      cell.appendChild(dot);

    }

    grid.appendChild(cell);

  }

}


document.getElementById(
  'calPrev'
).addEventListener(
  'click',
  ()=>{
    calDate.setMonth(
      calDate.getMonth()-1
    );

    renderCalendar();
  }
);


document.getElementById(
  'calNext'
).addEventListener(
  'click',
  ()=>{
    calDate.setMonth(
      calDate.getMonth()+1
    );

    renderCalendar();
  }
);

renderCalendar();


/* ======================= HABITS ======================= */

const habitIcons = [
  '🌅',
  '🏃',
  '📚',
  '🔁',
  '🧠',
  '🧘',
  '😴'
];

async function renderHabits(){

  const data =
    await sget(
      'habits_v1',
      {}
    );

  const wrap =
    document.getElementById(
      'habitList'
    );

  wrap.innerHTML='';

  const today =
    new Date();

  const last7 =
    [...Array(7)].map(
      (_,i)=>{

        const d =
          new Date();

        d.setDate(
          today.getDate() -
          (6-i)
        );

        return d;

      }
    );


  HABITS.forEach((h,hi)=>{

    if(!data[h])
      data[h]={};

    const row =
      document.createElement('div');

    row.className =
      'habit-row';

    const streak =
      countHabitStreak(
        data[h]
      );

    row.innerHTML = `

      <div class="habit-icon">
        ${habitIcons[hi]}
      </div>

      <div class="habit-name">
        ${h}
      </div>

      <div class="habit-streak">
        ${streak>0
          ? streak+'🔥'
          : ''}
      </div>

      <div class="week-dots">

        ${last7.map(d=>{

          const ds =
            d.toISOString()
              .slice(0,10);

          const on =
            !!data[h][ds];

          return `

            <div
              class="wd ${on?'on':''}"
              data-habit="${h}"
              data-date="${ds}">

              ${d.getDate()}

            </div>

          `;

        }).join('')}

      </div>

    `;

    wrap.appendChild(row);

  });


  wrap
    .querySelectorAll('.wd')
    .forEach(el=>{

      el.addEventListener(
        'click',
        async ()=>{

          const h =
            el.dataset.habit;

          const ds =
            el.dataset.date;

          if(!data[h])
            data[h]={};

          data[h][ds] =
            !data[h][ds];

          await sset(
            'habits_v1',
            data
          );

          renderHabits();

          renderDashboard();

        }
      );

    });

}


function countHabitStreak(dateMap){

  let streak=0;

  for(let i=0;i<60;i++){

    const d =
      new Date();

    d.setDate(
      d.getDate()-i
    );

    const ds =
      d.toISOString()
        .slice(0,10);

    if(dateMap[ds])
      streak++;

    else
      break;

  }

  return streak;
}


/* ======================= NOTES ======================= */

let notesState = {
  list: [],
  activeId: null
};


async function loadNotes(){

  notesState.list =
    await sget(
      'notes_v1',
      [
        {
          id:'n1',
          title:'Welcome',
          body:
`This is your notes space. Everything you write here is saved automatically on this device.

Try jotting down a revision plan, a formula sheet, or interview prep notes.`
        }
      ]
    );

  if(
    !notesState.activeId &&
    notesState.list.length
  ){

    notesState.activeId =
      notesState.list[0].id;

  }

  renderNoteList();

  loadActiveNote();

}


function renderNoteList(){

  const wrap =
    document.getElementById(
      'noteList'
    );

  wrap.innerHTML='';

  notesState.list.forEach(n=>{

    const el =
      document.createElement('div');

    el.className =
      'note-item' +
      (
        n.id===notesState.activeId
        ? ' active'
        : ''
      );

    el.textContent =
      n.title || 'Untitled';

    el.addEventListener(
      'click',
      ()=>{
        notesState.activeId =
          n.id;

        renderNoteList();

        loadActiveNote();
      }
    );

    wrap.appendChild(el);

  });

}


function loadActiveNote(){

  const n =
    notesState.list.find(
      x =>
        x.id===notesState.activeId
    );

  document.getElementById(
    'noteTitle'
  ).value =
    n ? n.title : '';

  document.getElementById(
    'noteBody'
  ).value =
    n ? n.body : '';

}


document.getElementById(
  'newNoteBtn'
).addEventListener(
  'click',
  async ()=>{

    const id =
      'n'+Date.now();

    notesState.list.unshift({
      id,
      title:'Untitled',
      body:''
    });

    notesState.activeId=id;

    await sset(
      'notes_v1',
      notesState.list
    );

    renderNoteList();

    loadActiveNote();

  }
);


let saveTimer=null;

function scheduleNoteSave(){

  clearTimeout(saveTimer);

  saveTimer =
    setTimeout(
      async ()=>{

        const n =
          notesState.list.find(
            x =>
              x.id===
              notesState.activeId
          );

        if(!n)
          return;

        n.title =
          document.getElementById(
            'noteTitle'
          ).value;

        n.body =
          document.getElementById(
            'noteBody'
          ).value;

        await sset(
          'notes_v1',
          notesState.list
        );

        renderNoteList();

      },
      500
    );

}


document.getElementById(
  'noteTitle'
).addEventListener(
  'input',
  scheduleNoteSave
);

document.getElementById(
  'noteBody'
).addEventListener(
  'input',
  scheduleNoteSave
);


/* ======================= SETTINGS ======================= */

document
  .querySelectorAll('.swatch')
  .forEach(sw=>{

    sw.addEventListener(
      'click',
      async ()=>{

        document
          .querySelectorAll('.swatch')
          .forEach(
            s =>
              s.classList.remove(
                'selected'
              )
          );

        sw.classList.add(
          'selected'
        );

        const color =
          sw.dataset.accent;

        document.documentElement
          .style
          .setProperty(
            '--violet',
            color
          );

        await sset(
          'accent_color',
          color
        );

      }
    );

  });


const animToggle =
  document.getElementById(
    'animToggle'
  );


animToggle.addEventListener(
  'click',
  async ()=>{

    animToggle.classList.toggle(
      'on'
    );

    const on =
      animToggle.classList.contains(
        'on'
      );

    document
      .querySelectorAll('.blob')
      .forEach(
        b =>
          b.style.animationPlayState =
            on
              ? 'running'
              : 'paused'
      );

    await sset(
      'anim_on',
      on
    );

  }
);


document.getElementById(
  'resetBtn'
).addEventListener(
  'click',
  async ()=>{

    if(
      !confirm(
        'This clears habits, notes, and checked topics stored on this device. Continue?'
      )
    )
      return;

    for(
      const k of [
        'nimcet_checked',
        'da_checked',
        'habits_v1',
        'notes_v1',
        'mocks_completed',
        'accent_color',
        'anim_on'
      ]
    ){

      await sset(
        k,
        null
      );

    }

    location.reload();

  }
);


/* ======================= MOUSE GLOW ======================= */

document.addEventListener(
  'mousemove',
  (e)=>{

    const g =
      document.getElementById(
        'mouseGlow'
      );

    g.style.left =
      e.clientX+'px';

    g.style.top =
      e.clientY+'px';

  }
);


/* ======================= INIT ======================= */

(async function init(){

  const accent =
    await sget(
      'accent_color',
      null
    );

  if(accent)
    document.documentElement
      .style
      .setProperty(
        '--violet',
        accent
      );


  const animOn =
    await sget(
      'anim_on',
      true
    );

  if(!animOn){

    document
      .querySelectorAll('.blob')
      .forEach(
        b =>
          b.style.animationPlayState =
            'paused'
      );

    document
      .getElementById('animToggle')
      .classList.remove('on');

  }


  await renderRoadmap(
    'nimcetSubjects',
    NIMCET_SUBJECTS,
    'nimcet_checked',
    'nimcetOverall'
  );

  await renderRoadmap(
    'daSubjects',
    DA_SUBJECTS,
    'da_checked',
    'daOverall'
  );

  await renderHabits();

  await renderDashboard();

  await loadNotes();

})();