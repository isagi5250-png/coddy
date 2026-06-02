import{useState,useEffect,useRef}from"react";
const A="#00d4ff",B="#7c3aed",G="#10b981",Y="#f59e0b",BG="#0a0e1a",CD="#111827",MT="#94a3b8",TX="#f1f5f9";
const PWD="coddycamp2026!";
const isGmail=e=>e.trim().toLowerCase().endsWith("@gmail.com");
const COURSES=[
 {i:"🤖",t:"Введение в ИИ",d:"ИИ и как он меняет мир",l:"Новичок",r:"4 нед"},
 {i:"🐍",t:"Python для детей",d:"Программирование с нуля",l:"Новичок",r:"6 нед"},
 {i:"🎮",t:"Создание игр",d:"Разработай свою первую игру",l:"Средний",r:"8 нед"},
 {i:"🧠",t:"Машинное обучение",d:"Обучай нейросети",l:"Продвинутый",r:"10 нед"},
 {i:"🌐",t:"Веб-разработка",d:"Создавай сайты с ИИ",l:"Средний",r:"6 нед"},
 {i:"🎨",t:"ИИ и творчество",d:"Рисуй и создавай с ИИ",l:"Новичок",r:"4 нед"},
];
const TEACHERS=[
 {n:"Арес",r:"Python и ИИ",c:A,m:"Привет! Я Арес! Научу тебя программировать! 🚀"},
 {n:"Луна",r:"Математика и ML",c:B,m:"Привет! Я Луна! Математика — это магия! ✨"},
 {n:"Нова",r:"Веб и дизайн",c:G,m:"Привет! Я Нова! Создадим крутые сайты! 🎮"},
];
const LANGS={
 ru:{wl:"Привет! Добро пожаловать! 🚀",ch:"ВЫБЕРИТЕ ТИП ВХОДА",ad:"Администратор",as:"Управление студентами",st:"Студент",ss:"Регистрация и обучение",tl:"ВХОД АДМИНИСТРАТОРА",dc:"Введите данные",em:"EMAIL",pw:"ПАРОЛЬ",bt:"Войти",nt:"Только для авторизованных",bk:"Назад",e1:"Используйте Gmail",e2:"Неверный пароль"},
 uz:{wl:"Salom! Xush kelibsiz! 🚀",ch:"KIRISH TURINI TANLANG",ad:"Administrator",as:"Boshqaruv",st:"Talaba",ss:"Royxatdan otish",tl:"ADMIN KIRISHI",dc:"Malumot kiriting",em:"EMAIL",pw:"PAROL",bt:"Kirish",nt:"Faqat adminlar",bk:"Orqaga",e1:"Gmail ishlating",e2:"Notogri parol"},
 en:{wl:"Hello! Welcome to Coddy! 🚀",ch:"SELECT LOGIN TYPE",ad:"Administrator",as:"Manage students",st:"Student",ss:"Register and learn",tl:"ADMIN LOGIN",dc:"Enter credentials",em:"EMAIL",pw:"PASSWORD",bt:"Login",nt:"Authorized only",bk:"Back",e1:"Use Gmail account",e2:"Wrong password"},
};
const GS=`@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Nunito:wght@400;700&display=swap');
*{box-sizing:border-box}body{background:#0a0e1a;font-family:'Nunito',sans-serif;color:#f1f5f9;margin:0}
input::placeholder{color:#475569}textarea::placeholder{color:#475569}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#334155;border-radius:9px}
@keyframes tw{0%{opacity:.1}100%{opacity:.9}}
@keyframes fy{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes su{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes gc{0%,100%{box-shadow:0 0 18px #00d4ff55}50%{box-shadow:0 0 36px #00d4ffaa}}
@keyframes gp{0%,100%{box-shadow:0 0 18px #7c3aed55}50%{box-shadow:0 0 36px #7c3aedaa}}
@keyframes pi{0%{transform:scale(0);opacity:0}70%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}}
@keyframes wv{0%,100%{transform:scaleY(1)}50%{transform:scaleY(2)}}
@keyframes wk{0%{left:-80px}100%{left:calc(100% + 20px)}}
@keyframes ll{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(16deg)}}
@keyframes lr{0%,100%{transform:rotate(16deg)}50%{transform:rotate(-16deg)}}
@keyframes fl{0%{transform:translate(0,0) rotate(-25deg)}100%{transform:translate(60px,-80px) rotate(-25deg)}}
@keyframes cl{0%{transform:translateX(0)}100%{transform:translateX(25px)}}
@keyframes tf{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes sh{0%{opacity:0;left:-10%;top:80%}50%{opacity:1}100%{opacity:0;left:110%;top:20%}}
@keyframes rb{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-6px) scale(1.05)}}
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.7;transform:scale(.97)}}
@keyframes appear{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}
@keyframes slideRight{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:translateX(0)}}
@keyframes rainbow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes float3d{0%,100%{transform:translateY(0) rotateY(0deg)}50%{transform:translateY(-15px) rotateY(10deg)}}
@keyframes glitch{0%,100%{text-shadow:2px 0 #00d4ff,-2px 0 #7c3aed}50%{text-shadow:-2px 0 #00d4ff,2px 0 #7c3aed}}
`;
const S=()=><style dangerouslySetInnerHTML={{__html:GS}}/>;
function useSound(){
 const ctx=useRef(null);
 const getCtx=()=>{if(!ctx.current)ctx.current=new(window.AudioContext||window.webkitAudioContext)();return ctx.current;};
 const beep=(f=440,d=0.15,t="sine",v=0.3)=>{try{const c=getCtx();const o=c.createOscillator();const g=c.createGain();o.connect(g);g.connect(c.destination);o.type=t;o.frequency.setValueAtTime(f,c.currentTime);g.gain.setValueAtTime(v,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+d);o.start(c.currentTime);o.stop(c.currentTime+d);}catch(e){}};
 const robotSpeak=(pitch=1)=>{try{const c=getCtx();[200,250,180,300,220].forEach((f,i)=>{const o=c.createOscillator();const g=c.createGain();o.connect(g);g.connect(c.destination);o.type="square";o.frequency.setValueAtTime(f*pitch,c.currentTime+i*0.08);g.gain.setValueAtTime(0.08,c.currentTime+i*0.08);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+i*0.08+0.07);o.start(c.currentTime+i*0.08);o.stop(c.currentTime+i*0.08+0.07);});}catch(e){}};
 const success=()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,0.2,"sine",0.25),i*100));};
 const click=()=>beep(800,0.05,"sine",0.15);
 const back=()=>beep(400,0.1,"sine",0.12);
 const whoosh=()=>{try{const c=getCtx();const o=c.createOscillator();const g=c.createGain();o.connect(g);g.connect(c.destination);o.type="sawtooth";o.frequency.setValueAtTime(400,c.currentTime);o.frequency.exponentialRampToValueAtTime(100,c.currentTime+0.3);g.gain.setValueAtTime(0.2,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+0.3);o.start(c.currentTime);o.stop(c.currentTime+0.3);}catch(e){}};
 return{beep,robotSpeak,success,click,back,whoosh};
}
function Stars(){
 const[s]=useState(()=>Array.from({length:55},(_,i)=>({id:i,x:Math.random()*100,y:Math.random()*100,z:Math.random()*2.5+.5,d:Math.random()*5})));
 return <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0}}>{s.map(x=><div key={x.id} style={{position:"absolute",left:`${x.x}%`,top:`${x.y}%`,width:x.z,height:x.z,borderRadius:"50%",background:"#fff",animation:`tw ${2+x.d*.5}s ${x.d}s infinite alternate`}}/>)}</div>;
}
function Particles(){
 const[p]=useState(()=>Array.from({length:20},(_,i)=>({id:i,x:Math.random()*100,y:Math.random()*100,c:[A,B,G,Y][i%4],s:Math.random()*6+3,d:Math.random()*8})));
 return <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0}}>{p.map(x=><div key={x.id} style={{position:"absolute",left:`${x.x}%`,top:`${x.y}%`,width:x.s,height:x.s,borderRadius:"50%",background:x.c,opacity:.25,animation:`fy ${3+x.d}s ${x.d}s ease infinite`}}/>)}</div>;
}
const FUNNY_PHRASES = [
 ["Бип-буп! Я не робот... или всё-таки робот? 🤔","Вычисляю... результат: ты молодец! 💯","ОШИБКА 404: скука не найдена! 😂","Загружаю смешинки... готово! 😄","Мои шестерёнки крутятся от восторга! ⚙️","Бип! Бип! Обнаружен умный ученик! 🎉","Запускаю режим обнимашек... 🤗","Внимание! Детектор таланта сработал! 🚨","Моя антенна ловит твои успехи! 📡","Калькулирую: ты = гений! 🧮"],
 ["✨ + ты = бесконечная магия!","Загружаю математику в твой мозг... 3%... 99%... готово! 🧠","Считаю звёзды: 1, 2, 3... столько же, сколько твоих талантов!","Формула успеха: ты + учёба = 🏆","Ошибка: слишком много ума в одном месте! 😂","Теорема доказана: ты лучший! ✓","2 + 2 = любовь к программированию! ❤️","Моя логика говорит: ты супер! 🤖","Вычисляю твоё будущее... УСПЕХ! 🚀","Бесконечность делится на твой талант = ∞!"],
 ["Пиу-пиу! Запускаю ракету знаний! 🚀","Код написан, сайт готов, ты красавчик! 💻","Ctrl+C, Ctrl+V... скопировал твою улыбку! 😊","404: грусть не найдена! 🎮","Пиксели танцуют от радости! 🎨","Загружаю крутость... 100%! 😎","Мой дизайн-модуль говорит: ты стильный! ✨","Клик! Клик! Ты нажал на гения! 🖱️","CSS свойство: awesome: true применено к тебе!","Git commit: 'добавил ещё больше таланта'! 📝"]
];
function ClickBot({color=A,size=60,flip=false,walk=false,teacherIdx=0}){
 const[phrase,setPhrase]=useState("");
 const[show,setShow]=useState(false);
 const[emoji,setEmoji]=useState("");
 const[bounce,setBounce]=useState(false);
 const snd=useSound();
 const EMOJIS=["😂","🤣","😄","🎉","🚀","⭐","💎","🔥","✨","💯","🤖","😎"];
 const handleClick=()=>{
 const phrases=FUNNY_PHRASES[teacherIdx%3];
 setPhrase(phrases[Math.floor(Math.random()*phrases.length)]);
 setEmoji(EMOJIS[Math.floor(Math.random()*EMOJIS.length)]);
 setShow(true);setBounce(true);
 snd.robotSpeak(1+teacherIdx*.15);
 setTimeout(()=>setBounce(false),500);
 setTimeout(()=>setShow(false),3500);
 };
 return <div style={{position:"relative",display:"inline-block",cursor:"pointer"}} onClick={handleClick}>
 {show&&<div style={{position:"absolute",bottom:"105%",left:"50%",transform:"translateX(-50%)",
 background:"#fffffff4",borderRadius:"18px 18px 18px 4px",padding:"10px 16px",
 fontSize:12,fontWeight:700,color:"#0f172a",boxShadow:`0 6px 24px ${color}88`,
 border:`3px solid ${color}`,whiteSpace:"nowrap",animation:"pi .35s ease",
 zIndex:100,textAlign:"center",maxWidth:260,wordBreak:"break-word",whiteSpace:"normal",lineHeight:1.5}}>
 {phrase} {emoji}
 <div style={{position:"absolute",bottom:-10,left:"50%",marginLeft:-8,width:0,height:0,borderLeft:"8px solid transparent",borderRight:"8px solid transparent",borderTop:`8px solid ${color}`}}/>
 </div>}
 <div style={{transform:bounce?"scale(1.15) rotate(5deg)":"scale(1) rotate(0deg)",transition:"transform .2s ease"}}>
 <Bot color={color} size={size} flip={flip} walk={walk}/>
 </div>
 <div style={{position:"absolute",bottom:-8,left:"50%",transform:"translateX(-50%)",
 background:color+"33",borderRadius:99,padding:"2px 10px",fontSize:9,
 color:color,fontFamily:"Orbitron,monospace",fontWeight:700,whiteSpace:"nowrap",
 border:`1px solid ${color}44`}}>нажми!</div>
 </div>;
}
function Bot({color=A,size=60,flip=false,walk=false}){
 return <svg width={size} height={size} viewBox="0 0 120 130" style={{filter:`drop-shadow(0 0 10px ${color}bb)`,transform:flip?"scaleX(-1)":"none",display:"block",flexShrink:0}}>
 <rect x="30" y="52" width="60" height="50" rx="11" fill={color} opacity=".95"/>
 <rect x="23" y="13" width="74" height="45" rx="14" fill={color}/>
 <line x1="60" y1="13" x2="60" y2="2" stroke={color} strokeWidth="4"/>
 <circle cx="60" cy="1" r="6" fill={Y}/>
 <ellipse cx="43" cy="33" rx="11" ry="11" fill="#0a0e1a"/><ellipse cx="77" cy="33" rx="11" ry="11" fill="#0a0e1a"/>
 <circle cx="43" cy="33" r="6" fill="#fff"/><circle cx="77" cy="33" r="6" fill="#fff"/>
 <circle cx="45" cy="31" r="3" fill="#0a0e1a"/><circle cx="79" cy="31" r="3" fill="#0a0e1a"/>
 <path d="M43 50 Q60 62 77 50" stroke="#0a0e1a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
 <rect x="5" y="54" width="25" height="11" rx="5.5" fill={color} style={{transformOrigin:"30px 60px",animation:walk?"ll .45s ease infinite":"none"}}/>
 <rect x="90" y="54" width="25" height="11" rx="5.5" fill={color} style={{transformOrigin:"90px 60px",animation:walk?"lr .45s ease infinite":"none"}}/>
 <rect x="35" y="99" width="16" height="20" rx="7" fill={color} opacity=".88" style={{transformOrigin:"43px 109px",animation:walk?"ll .45s ease infinite":"none"}}/>
 <rect x="69" y="99" width="16" height="20" rx="7" fill={color} opacity=".88" style={{transformOrigin:"77px 109px",animation:walk?"lr .45s .22s ease infinite":"none"}}/>
 <rect x="38" y="63" width="44" height="26" rx="8" fill="#0a0e1a" opacity=".38"/>
 <circle cx="51" cy="76" r="6" fill={G}/><circle cx="60" cy="76" r="6" fill={Y}/><circle cx="69" cy="76" r="6" fill="#ef4444"/>
 </svg>;
}
function Bub({text,color}){
 if(!text)return <div style={{height:36}}/>;
 return <div style={{background:"#fffffff4",borderRadius:"16px 16px 16px 4px",padding:"7px 14px",fontSize:11,fontWeight:700,color:"#0f172a",boxShadow:`0 4px 16px ${color}66`,border:`2.5px solid ${color}`,whiteSpace:"nowrap",animation:"pi .35s ease",position:"relative",textAlign:"center",maxWidth:200}}>{text}<div style={{position:"absolute",bottom:-9,left:16,width:0,height:0,borderLeft:"8px solid transparent",borderRight:"8px solid transparent",borderTop:`8px solid ${color}`}}/></div>;
}
const Logo=({onHome,snd})=><div onClick={()=>{if(onHome){snd&&snd.back();onHome();}}} style={{display:"flex",alignItems:"center",gap:11,marginBottom:10,cursor:onHome?"pointer":"default",transition:"transform .2s"}} onMouseEnter={e=>{if(onHome)e.currentTarget.style.transform="scale(1.05)";}} onMouseLeave={e=>e.currentTarget.style.transform=""}><div style={{width:44,height:44,borderRadius:11,background:"linear-gradient(135deg,#00d4ff,#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Orbitron,monospace",fontSize:20,fontWeight:900,color:"#fff",boxShadow:"0 0 18px #00d4ff66"}}>C</div><div><div style={{fontFamily:"Orbitron,monospace",fontWeight:900,fontSize:16,color:A,letterSpacing:2}}>CODDY</div><div style={{fontSize:9,color:MT,letterSpacing:3}}>AI CAMP 2.0</div></div></div>;
const BackBtn=({fn,snd,label="← Назад"})=><button onClick={()=>{snd&&snd.back();fn();}} style={{display:"flex",alignItems:"center",gap:8,background:"linear-gradient(135deg,#1e293b,#0f172a)",border:"1px solid #334155",borderRadius:12,padding:"9px 18px",color:A,fontSize:13,cursor:"pointer",fontFamily:"Orbitron,monospace",fontWeight:700,marginBottom:16,transition:"all .2s",animation:"slideRight .4s ease"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=A;e.currentTarget.style.transform="translateX(-3px)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#334155";e.currentTarget.style.transform="";}}>{label}</button>;
const HomeBtn=({fn,snd})=><button onClick={()=>{snd&&snd.back();fn();}} style={{position:"fixed",bottom:24,right:24,zIndex:100,width:52,height:52,borderRadius:"50%",background:"linear-gradient(135deg,#00d4ff,#7c3aed)",border:"none",fontSize:22,cursor:"pointer",boxShadow:"0 0 20px #00d4ff66",animation:"gc 2s infinite",display:"flex",alignItems:"center",justifyContent:"center"}} title="На главную">🏠</button>;
const PG={minHeight:"100vh",background:BG,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",padding:"22px 16px 44px",position:"relative",overflowX:"hidden"};
const CRD={background:CD,borderRadius:22,padding:"26px 22px",width:"100%",maxWidth:420,border:"1px solid #1e293b",animation:"su .5s ease",position:"relative",zIndex:1};
function Loading({onDone}){
 const[p,setP]=useState(0);const[t,setT]=useState("Запуск системы...");const[show,setShow]=useState(false);
 const snd=useSound();
 useEffect(()=>{
 setTimeout(()=>setShow(true),100);
 const steps=[[600,15,"Инициализация ИИ..."],[1200,35,"Загрузка роботов..."],[1900,55,"Подготовка курсов..."],[2600,75,"Настройка..."],[3200,90,"Почти готово..."],[3800,100,"Добро пожаловать! 🚀"]];
 steps.forEach(([delay,pct,txt])=>{setTimeout(()=>{setP(pct);setT(txt);snd.beep(300+pct*4,0.08,"sine",0.1);},delay);});
 setTimeout(()=>{snd.success();setTimeout(onDone,500);},4300);
 },[]);
 return <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#060912,#0d1228,#060912)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}><S/><Stars/><Particles/>
 <div style={{position:"relative",marginBottom:28,opacity:show?1:0,transition:"opacity .6s",animation:show?"float3d 4s ease infinite":"none"}}>
 <div style={{width:200,height:200,position:"relative",display:"flex",alignItems:"center",justifyContent:"center"}}>
 <div style={{position:"absolute",inset:0,borderRadius:"50%",border:"3px solid transparent",borderTopColor:A,borderRightColor:A+"44",animation:"spin 2s linear infinite"}}/>
 <div style={{position:"absolute",inset:16,borderRadius:"50%",border:"2px solid transparent",borderBottomColor:B,borderLeftColor:B+"44",animation:"spin 3s linear infinite reverse"}}/>
 <div style={{position:"absolute",inset:32,borderRadius:"50%",border:"2px solid transparent",borderTopColor:G+"88",animation:"spin 1.5s linear infinite"}}/>
 <div style={{position:"absolute",inset:48,borderRadius:"50%",border:"1px solid",borderColor:Y+"55",animation:"spin 2.5s linear infinite reverse"}}/>
 <div style={{width:90,height:90,borderRadius:"50%",background:"linear-gradient(135deg,#0d1228,#1a0f3a)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",boxShadow:"0 0 40px #00d4ff44,inset 0 0 20px #7c3aed22"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:900,fontSize:34,background:"linear-gradient(135deg,#00d4ff,#7c3aed)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",animation:"glitch 3s ease infinite"}}>C</div>
 <div style={{fontSize:7,color:A,fontFamily:"Orbitron,monospace",letterSpacing:2,marginTop:-2}}>AI</div>
 </div>
 {[A,B,G,Y].map((c,i)=><div key={i} style={{position:"absolute",inset:0,animation:`spin ${2+i*.5}s linear infinite`,animationDelay:`${i*.3}s`}}><div style={{position:"absolute",top:4,left:"50%",marginLeft:-5,width:10,height:10,borderRadius:"50%",background:c,boxShadow:`0 0 8px ${c}`}}/></div>)}
 </div>
 </div>
 <div style={{textAlign:"center",marginBottom:36,opacity:show?1:0,transition:"opacity .6s .3s"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:900,fontSize:30,background:"linear-gradient(270deg,#00d4ff,#7c3aed,#10b981,#f59e0b,#00d4ff)",backgroundSize:"400% 400%",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:4,marginBottom:6,animation:"rainbow 4s ease infinite"}}>CODDY</div>
 <div style={{color:MT,fontSize:12,letterSpacing:6}}>AI CAMP 2.0</div>
 </div>
 <div style={{width:280,opacity:show?1:0,transition:"opacity .6s .5s"}}>
 <div style={{background:"#1e293b",borderRadius:99,height:10,marginBottom:14,overflow:"hidden",boxShadow:"inset 0 0 10px #00000066"}}>
 <div style={{height:10,borderRadius:99,background:`linear-gradient(90deg,${A},${B},${G},${Y})`,backgroundSize:"300% 100%",width:`${p}%`,transition:"width .4s ease",boxShadow:`0 0 14px ${A}99`,animation:"rainbow 2s ease infinite"}}/>
 </div>
 <div style={{display:"flex",justifyContent:"space-between"}}><div style={{color:MT,fontFamily:"Orbitron,monospace",fontSize:10}}>{t}</div><div style={{color:A,fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:14}}>{p}%</div></div>
 </div>
 </div>;
}
function Intro({onDone,onHome}){
 const[phase,setPhase]=useState(0);const[sp,setSp]=useState(["","",""]);const[btn,setBtn]=useState(false);const[activeT,setActiveT]=useState(-1);
 const snd=useSound();
 const lines=[["Привет! Я Арес! 🤖","Учу Python и ИИ!","Пойдём учиться! 🚀"],["Я Луна! Привет! ✨","Математика — магия!","Всё решим вместе! 🧠"],["Я Нова! Привет! 🎮","Figma, React, веб!","Создадим игры! 🎨"]];
 useEffect(()=>{
 const t1=setTimeout(()=>setSp(["Арес тут! 🤖","",""]),900);
 const t2=setTimeout(()=>setSp(p=>[p[0],"Я Луна! ✨",""]),1700);
 const t3=setTimeout(()=>setSp(p=>[p[0],p[1],"Я Нова! 🎮"]),2500);
 const t4=setTimeout(()=>setSp(["Учу Python! 🐍","","Figma и React!"]),4000);
 const t5=setTimeout(()=>setSp(p=>[p[0],"Магия чисел! 🧠",p[2]]),4700);
 const t6=setTimeout(()=>{snd.whoosh();setPhase(1);setActiveT(0);setSp(lines[0]);},7000);
 const t7=setTimeout(()=>{snd.robotSpeak(1.2);setActiveT(1);setSp(lines[1]);},9500);
 const t8=setTimeout(()=>{snd.robotSpeak(.9);setActiveT(2);setSp(lines[2]);},12000);
 const t9=setTimeout(()=>setBtn(true),14000);
 return()=>[t1,t2,t3,t4,t5,t6,t7,t8,t9].forEach(clearTimeout);
 },[]);
 const TECHS=[{t:"Python",x:"10%",y:"15%",c:"#3b82f6"},{t:"HTML",x:"52%",y:"8%",c:"#f97316"},{t:"CSS",x:"76%",y:"19%",c:"#06b6d4"},{t:"JS",x:"4%",y:"50%",c:Y},{t:"React",x:"62%",y:"54%",c:"#38bdf8"},{t:"Figma",x:"33%",y:"68%",c:"#ec4899"},{t:"AI",x:"80%",y:"63%",c:"#a78bfa"},{t:"Data",x:"19%",y:"77%",c:G}];
 return <div style={{minHeight:"100vh",background:BG,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"12px 16px",position:"relative",overflow:"hidden"}}><S/><Stars/><Particles/>
 <div style={{position:"absolute",top:16,left:16,zIndex:10}}><button onClick={()=>{snd.back();onHome&&onHome();}} style={{background:"linear-gradient(135deg,#1e293b,#0f172a)",border:"1px solid #334155",borderRadius:10,padding:"8px 14px",color:MT,fontSize:12,cursor:"pointer",fontFamily:"Orbitron,monospace",fontWeight:700}}>🏠 Главная</button></div>
 <div style={{textAlign:"center",marginBottom:12,zIndex:2,animation:"su .8s ease"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:900,fontSize:18,background:"linear-gradient(270deg,#00d4ff,#f59e0b,#10b981,#7c3aed,#00d4ff)",backgroundSize:"400% 400%",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:2,animation:"rainbow 4s ease infinite"}}>КУРСЫ ПРОГРАММИРОВАНИЯ</div>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:10,color:B,letterSpacing:4,marginTop:3}}>ДЛЯ ДЕТЕЙ — CODDY AI CAMP 2.0</div>
 </div>
 {phase===0&&<div style={{position:"relative",width:"100%",maxWidth:520,height:305,borderRadius:22,overflow:"hidden",border:"2px solid #1e293b",boxShadow:"0 0 60px #00d4ff33,0 0 120px #7c3aed22",zIndex:2,animation:"appear .6s ease"}}>
 <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,#1e3a8a 0%,#3b82f6 44%,#4ade80 44%,#16a34a 100%)"}}/>
 <div style={{position:"absolute",top:12,right:20,width:38,height:38,borderRadius:"50%",background:"radial-gradient(circle,#fef08a,#fbbf24)",boxShadow:"0 0 22px #fbbf24,0 0 44px #f59e0b55"}}/>
 {[{l:"6%",t:"7%",w:70,d:"0s"},{l:"37%",t:"3%",w:88,d:"2.5s"},{l:"67%",t:"8%",w:58,d:"5s"}].map((cl,i)=><div key={i} style={{position:"absolute",left:cl.l,top:cl.t,animation:`cl 5s ${cl.d} ease infinite alternate`}}><div style={{width:cl.w,height:28,background:"#ffffffdd",borderRadius:99}}/><div style={{width:cl.w*.6,height:22,background:"#ffffffdd",borderRadius:99,position:"absolute",top:-12,left:cl.w*.2}}/></div>)}
 {[{l:"56%",h:60,w:23,c:"#4f46e5"},{l:"65%",h:78,w:19,c:B},{l:"73%",h:50,w:25,c:"#6366f1"},{l:"82%",h:65,w:21,c:"#4338ca"}].map((b,i)=><div key={i} style={{position:"absolute",left:b.l,bottom:"39%",width:b.w,height:b.h,background:b.c,borderRadius:"5px 5px 0 0",opacity:.85}}>{[0,1].map(r=>[0,1].map(cc=><div key={r+""+cc} style={{position:"absolute",left:3+cc*9,top:5+r*17,width:7,height:8,background:"#fde68a",borderRadius:2}}/>))}</div>)}
 <div style={{position:"absolute",bottom:0,left:0,right:0,height:"40%",background:"linear-gradient(180deg,#4ade80,#15803d)"}}/>
 {[4,19,45,69,90].map((l,i)=><div key={i} style={{position:"absolute",left:`${l}%`,bottom:"38%",animation:`tf ${2.2+i*.28}s ease infinite`}}><div style={{width:0,height:0,borderLeft:"9px solid transparent",borderRight:"9px solid transparent",borderBottom:"22px solid #166534",marginBottom:-2}}/><div style={{width:7,height:10,background:"#78350f",margin:"0 auto"}}/></div>)}
 <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:2}} viewBox="0 0 520 305" preserveAspectRatio="none">
 <path d="M 5 290 Q 125 260 148 218 Q 170 178 258 173 Q 346 168 375 128 Q 405 90 515 68" fill="none" stroke="#00000055" strokeWidth="44" strokeLinecap="round"/>
 <path d="M 5 290 Q 125 260 148 218 Q 170 178 258 173 Q 346 168 375 128 Q 405 90 515 68" fill="none" stroke="#1f2937" strokeWidth="40" strokeLinecap="round"/>
 <path d="M 5 290 Q 125 260 148 218 Q 170 178 258 173 Q 346 168 375 128 Q 405 90 515 68" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="22,14" opacity=".9"/>
 </svg>
 {TECHS.map((tc,i)=><div key={i} style={{position:"absolute",left:tc.x,top:tc.y,zIndex:3,background:tc.c+"ee",borderRadius:10,padding:"3px 10px",fontSize:9,fontWeight:700,color:"#fff",fontFamily:"Orbitron,monospace",boxShadow:`0 3px 12px ${tc.c}66`,border:"1px solid #ffffff33",animation:`tf ${2.2+i*.2}s ${i*.1}s ease infinite`}}>{tc.t}</div>)}
 <div style={{position:"absolute",top:14,left:14,fontSize:28,zIndex:4,animation:"fl 8s ease infinite alternate"}}>🚀</div>
 <div style={{position:"absolute",top:8,right:54,fontSize:22,zIndex:4,animation:"fy 2.2s ease infinite"}}>🚁</div>
 <div style={{position:"absolute",width:80,height:2,zIndex:3,background:"linear-gradient(90deg,transparent,#fff,transparent)",borderRadius:99,animation:"sh 7s 1.5s ease infinite"}}/>
 {[[A,"АРЕС","30%",false,0],[B,"ЛУНА","37%",true,2.2],[G,"НОВА","23%",false,4.2]].map(([col,nm,bot,fl,delay],i)=><div key={i} style={{position:"absolute",bottom:bot,zIndex:6-i,animation:`wk 8s ${delay}s linear infinite`}}><div style={{position:"relative",display:"inline-block"}}><div style={{position:"absolute",bottom:"100%",left:"50%",transform:"translateX(-50%)",marginBottom:5,zIndex:10}}><Bub text={sp[i]} color={col}/></div><div style={{textAlign:"center",marginBottom:3}}><span style={{background:col+"dd",borderRadius:99,padding:"1px 8px",fontSize:8,fontWeight:700,color:"#fff",fontFamily:"Orbitron,monospace"}}>{nm}</span></div><Bot color={col} size={48} flip={fl} walk={true}/></div></div>)}
 <div style={{position:"absolute",bottom:6,left:"50%",transform:"translateX(-50%)",background:"#060c1aee",borderRadius:99,padding:"4px 14px",fontFamily:"Orbitron,monospace",fontSize:8,color:A,letterSpacing:2,zIndex:10,whiteSpace:"nowrap"}}>CODDY AI CAMP 2.0</div>
 </div>}
 {phase===1&&<div style={{width:"100%",maxWidth:520,zIndex:2,animation:"appear .5s ease"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:13,color:A,textAlign:"center",marginBottom:16,letterSpacing:2,animation:"glitch 3s ease infinite"}}>🤖 ЗНАКОМЬТЕСЬ — ВАШИ ИИ-УЧИТЕЛЯ</div>
 <div style={{display:"flex",flexDirection:"column",gap:14}}>
 {TEACHERS.map((t,i)=><div key={i} onClick={()=>{setActiveT(i);snd.robotSpeak(1+i*.1);setSp(lines[i]);}} style={{background:activeT===i?t.c+"18":CD,borderRadius:18,padding:"16px 20px",border:`2px solid ${activeT===i?t.c:"#1e293b"}`,display:"flex",alignItems:"center",gap:16,cursor:"pointer",transition:"all .3s",transform:activeT===i?"scale(1.03) translateX(4px)":"scale(1)",boxShadow:activeT===i?`0 0 30px ${t.c}55`:"none",animation:"su .4s ease"}}>
 <div style={{flexShrink:0}}><ClickBot color={t.c} size={72} walk={activeT===i} teacherIdx={i}/></div>
 <div style={{flex:1}}><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:16,color:t.c,marginBottom:4}}>Робот {t.n}</div><div style={{color:MT,fontSize:13,marginBottom:8}}>{t.r}</div>{activeT===i&&<div style={{background:t.c+"22",border:`1.5px solid ${t.c}66`,borderRadius:"12px 12px 12px 4px",padding:"8px 14px",fontSize:12,color:TX,animation:"pi .3s ease",display:"inline-block"}}>{sp[i]}</div>}</div>
 {activeT===i&&<div style={{width:14,height:14,borderRadius:"50%",background:t.c,boxShadow:`0 0 14px ${t.c}`,animation:"pulse 1s ease infinite"}}/>}
 </div>)}
 </div>
 </div>}
 {phase===0&&<div style={{display:"flex",gap:16,marginTop:14,zIndex:2}}>{[[A,"Арес"],[B,"Луна"],[G,"Нова"]].map(([c,n],i)=><div key={i} style={{display:"flex",alignItems:"center",gap:6}}><div style={{width:10,height:10,borderRadius:"50%",background:c,boxShadow:`0 0 8px ${c}`}}/><span style={{fontSize:11,color:c,fontWeight:700,fontFamily:"Orbitron,monospace"}}>{n}</span></div>)}</div>}
 <div style={{marginTop:20,zIndex:2,textAlign:"center"}}>
 {btn?<button onClick={()=>{snd.success();setTimeout(onDone,300);}} style={{padding:"15px 48px",borderRadius:16,background:"linear-gradient(270deg,#00d4ff,#7c3aed,#10b981,#00d4ff)",backgroundSize:"300% 100%",border:"none",color:"#fff",fontWeight:900,fontSize:16,fontFamily:"Orbitron,monospace",cursor:"pointer",letterSpacing:1,boxShadow:"0 0 32px #00d4ff99",animation:"rainbow 3s ease infinite,gc 2s infinite"}}>🚀 НАЧАТЬ РЕГИСТРАЦИЮ</button>:
 <div><div style={{display:"flex",gap:7,justifyContent:"center",marginBottom:10}}>{[A,B,G,Y].map((c,i)=><div key={i} style={{width:10,height:10,borderRadius:"50%",background:c,animation:`wv .6s ${i*.15}s ease infinite`}}/>)}</div><div style={{color:MT,fontSize:12,fontFamily:"Orbitron,monospace",marginBottom:10}}>{phase===0?"Роботы шагают...":"Нажми на учителя!"}</div><button onClick={()=>{snd.click();onDone();}} style={{padding:"8px 22px",borderRadius:10,background:"transparent",border:"1px solid #334155",color:MT,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Пропустить</button></div>}
 </div>
 <HomeBtn fn={onHome} snd={snd}/>
 </div>;
}
function MiniGame({snd}){
 const[score,setScore]=useState(0);const[pos,setPos]=useState({x:50,y:50});const[on,setOn]=useState(false);const[msg,setMsg]=useState("");
 const hit=()=>{const ns=score+1;setScore(ns);const ms=["Отлично! 🎉","Супер! 🚀","Молодец! ⭐","Круто! 🔥","Умница! 💎"];setMsg(ms[Math.floor(Math.random()*ms.length)]);snd.beep(600+ns*20,0.12,"sine",0.2);setTimeout(()=>setMsg(""),800);setPos({x:8+Math.random()*78,y:8+Math.random()*72});};
 return <div style={{background:"linear-gradient(135deg,#0f172a,#1a0f3a)",borderRadius:16,padding:15,border:`1px solid ${A}22`,marginBottom:18}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:11}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:12,color:A}}>🎮 ПОЙМАЙ РОБОТА</div>
 <div style={{display:"flex",alignItems:"center",gap:10}}><div style={{fontFamily:"Orbitron,monospace",fontSize:14,color:Y,fontWeight:700}}>⭐ {score}</div><button onClick={()=>{setOn(o=>!o);snd.click();}} style={{background:on?"#ef444420":"#10b98120",border:`1px solid ${on?"#ef4444":G}`,borderRadius:8,padding:"5px 12px",color:on?"#ef4444":G,fontSize:11,cursor:"pointer",fontFamily:"Orbitron,monospace"}}>{on?"СТОП":"ИГРАТЬ"}</button></div>
 </div>
 {on?<div style={{position:"relative",height:120,background:BG,borderRadius:12,border:"1px solid #1e293b",overflow:"hidden"}}><div style={{position:"absolute",fontSize:11,color:MT,top:6,left:10}}>Нажми на робота! 🤖</div>{msg&&<div style={{position:"absolute",top:"30%",left:"50%",transform:"translateX(-50%)",fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:16,color:Y,animation:"pi .3s ease",zIndex:10,whiteSpace:"nowrap"}}>{msg}</div>}<button onClick={hit} style={{position:"absolute",left:`${pos.x}%`,top:`${pos.y}%`,fontSize:30,background:"none",border:"none",cursor:"pointer",transition:"left .22s ease,top .22s ease",transform:"translate(-50%,-50%)",animation:"rb 1.2s ease infinite"}}>🤖</button></div>:<div style={{textAlign:"center",padding:"16px 0",color:MT,fontSize:13}}>Нажми <span style={{color:G,fontWeight:700}}>ИГРАТЬ</span> и лови роботов! 🎯</div>}
 </div>;
}
function CCard({c,onClick,snd}){
 const[h,sh]=useState(false);
 return <div onClick={()=>{snd.click();onClick();}} onMouseEnter={()=>sh(true)} onMouseLeave={()=>sh(false)} style={{background:h?"linear-gradient(135deg,#1e293b,#0f172a)":CD,borderRadius:15,padding:17,cursor:"pointer",border:`2px solid ${h?A:"#1e293b"}`,transition:"all .25s",transform:h?"translateY(-5px) scale(1.02)":"",animation:"su .4s ease",boxShadow:h?`0 12px 30px ${A}33`:"none"}}>
 <div style={{fontSize:30,marginBottom:8}}>{c.i}</div>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:12,color:TX,marginBottom:5}}>{c.t}</div>
 <div style={{color:MT,fontSize:11,marginBottom:10}}>{c.d}</div>
 <div style={{display:"flex",gap:6}}><span style={{background:"#1e293b",borderRadius:99,padding:"2px 8px",fontSize:10,color:A}}>{c.l}</span><span style={{background:"#1e293b",borderRadius:99,padding:"2px 8px",fontSize:10,color:Y}}>{c.r}</span></div>
 </div>;
}
function Student({onOut,onHome,addStudent,updateStudent,studentData}){
 const[step,setStep]=useState("register");
 const[form,setForm]=useState({name:"",surname:"",patronymic:"",birthYear:"",birthDate:""});
 const[errs,setErrs]=useState({});const[file,setFile]=useState(null);const[prev,setPrev]=useState(null);const[sent,setSent]=useState(false);
 const[tab,setTab]=useState("courses");const[sel,setSel]=useState(null);
 const[works,setWorks]=useState([]);const[newWork,setNewWork]=useState({title:"",desc:"",link:""});const[showAddWork,setShowAddWork]=useState(false);
 const[myScore,setMyScore]=useState(studentData?studentData.score||0:0);
 const ref=useRef(null);const snd=useSound();
 const validate=()=>{const e={};if(!form.name.trim())e.name="Введите имя";if(!form.surname.trim())e.surname="Введите фамилию";if(!form.patronymic.trim())e.patronymic="Введите отчество";if(!form.birthYear||+form.birthYear<2005||+form.birthYear>2020)e.birthYear="Год: 2005-2020";if(!form.birthDate||+form.birthDate<1||+form.birthDate>31)e.birthDate="День: 1-31";setErrs(e);return!Object.keys(e).length;};
 const onFile=e=>{const f=e.target.files[0];if(f){setFile(f);setPrev(URL.createObjectURL(f));snd.beep(400,0.1);}};
 const submit=()=>{if(!file)return;const id=Date.now();addStudent&&addStudent({id,name:`${form.surname} ${form.name}`,course:"Не выбран",date:new Date().toLocaleDateString("ru-RU"),paid:false,receipt:file.name,score:0,works:[]});snd.success();setSent(true);};
 const addWork=()=>{if(!newWork.title.trim())return;const w={id:Date.now(),title:newWork.title,desc:newWork.desc,link:newWork.link,date:new Date().toLocaleDateString("ru-RU"),likes:0};setWorks(ws=>[w,...ws]);setNewWork({title:"",desc:"",link:""});setShowAddWork(false);const pts=myScore+10;setMyScore(pts);snd.success();};
 const likeWork=(id)=>{setWorks(ws=>ws.map(w=>w.id===id?{...w,likes:w.likes+1}:w));snd.beep(500,0.1);};
 const Inp=({label,val,set,type="text",ph,err})=><div style={{marginBottom:12}}><label style={{display:"block",color:MT,fontSize:10,marginBottom:5,fontFamily:"Orbitron,monospace"}}>{label}</label><input type={type} value={val} onChange={e=>set(e.target.value)} placeholder={ph} style={{width:"100%",background:"#1e293b",border:`1.5px solid ${err?"#ef4444":"#334155"}`,borderRadius:10,padding:"11px 14px",color:TX,fontSize:14,outline:"none",fontFamily:"inherit"}} onFocus={e=>{e.target.style.borderColor=err?"#ef4444":A;snd.beep(300,0.04,"sine",0.08);}} onBlur={e=>e.target.style.borderColor=err?"#ef4444":"#334155"}/>{err&&<div style={{color:"#ef4444",fontSize:11,marginTop:4}}>{err}</div>}</div>;
 const Btn=({ch,fn,col=A,dis})=><button onClick={()=>{if(!dis){snd.click();fn();}}} disabled={dis} style={{width:"100%",padding:"13px",borderRadius:12,background:dis?"#334155":`linear-gradient(135deg,${col},${B})`,color:"#fff",fontWeight:700,fontSize:15,border:"none",cursor:dis?"not-allowed":"pointer",fontFamily:"Orbitron,monospace",letterSpacing:.8,animation:dis?"none":"gc 2s infinite",opacity:dis?.5:1}}>{ch}</button>;
 const Bar=({s,t})=><div style={{background:"#1e293b",borderRadius:99,height:6,marginBottom:20}}><div style={{height:6,borderRadius:99,width:`${s/t*100}%`,transition:"width .5s",background:`linear-gradient(90deg,${A},${B})`}}/></div>;
 if(step==="register")return <div style={PG}><S/><Stars/><div style={CRD}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}><Logo onHome={onHome} snd={snd}/><button onClick={()=>{snd.back();onOut();}} style={{background:"none",border:"none",color:MT,cursor:"pointer",fontSize:12,fontFamily:"inherit"}}>← Назад</button></div>
 <div style={{textAlign:"center",margin:"12px 0"}}><div style={{display:"inline-block"}}><ClickBot color={A} size={84} teacherIdx={0}/></div><div style={{background:"linear-gradient(135deg,#00d4ff1a,#7c3aed1a)",border:"1.5px solid #00d4ff44",borderRadius:"14px 14px 14px 4px",padding:"9px 14px",color:TX,fontSize:12,marginTop:10,display:"inline-block"}}>Привет! Я Арес — давай познакомимся 👋</div></div>
 <Bar s={1} t={4}/>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:14,color:A,marginBottom:4}}>Регистрация · Шаг 1 из 4</div>
 <Inp label="ИМЯ" val={form.name} set={v=>setForm({...form,name:v})} ph="Александр" err={errs.name}/>
 <Inp label="ФАМИЛИЯ" val={form.surname} set={v=>setForm({...form,surname:v})} ph="Иванов" err={errs.surname}/>
 <Inp label="ОТЧЕСТВО" val={form.patronymic} set={v=>setForm({...form,patronymic:v})} ph="Сергеевич" err={errs.patronymic}/>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11}}><Inp label="ГОД РОЖДЕНИЯ" val={form.birthYear} set={v=>setForm({...form,birthYear:v})} type="number" ph="2012" err={errs.birthYear}/><Inp label="ДЕНЬ" val={form.birthDate} set={v=>setForm({...form,birthDate:v})} type="number" ph="15" err={errs.birthDate}/></div>
 <Btn ch="Далее →" fn={()=>{if(validate())setStep("payment");}}/>
 <HomeBtn fn={onHome} snd={snd}/>
 </div></div>;
 if(step==="payment")return <div style={PG}><S/><Stars/><div style={CRD}>
 <Logo onHome={onHome} snd={snd}/>
 <div style={{textAlign:"center",margin:"12px 0"}}><div style={{display:"inline-block"}}><ClickBot color={B} size={82} teacherIdx={1}/></div><div style={{background:`linear-gradient(135deg,${B}1a,${A}1a)`,border:`1.5px solid ${B}44`,borderRadius:"14px 14px 14px 4px",padding:"9px 14px",color:TX,fontSize:12,marginTop:10,display:"inline-block"}}>Оплати и начнём учиться! 💳</div></div>
 <Bar s={2} t={4}/>
 <BackBtn fn={()=>setStep("register")} snd={snd}/>
 <div style={{background:"linear-gradient(135deg,#1e293b,#0f172a)",borderRadius:14,padding:18,marginBottom:12,border:"1px solid #334155"}}><div style={{color:MT,fontSize:10,marginBottom:4,fontFamily:"Orbitron,monospace"}}>СТОИМОСТЬ В МЕСЯЦ</div><div style={{fontSize:28,fontWeight:900,color:Y,fontFamily:"Orbitron,monospace",animation:"glitch 4s ease infinite"}}>100 000 <span style={{fontSize:15}}>сум</span></div><div style={{color:MT,fontSize:11,marginTop:4}}>Безлимитный доступ ко всем 6 курсам</div></div>
 <div style={{background:"#1e293b",borderRadius:14,padding:18,marginBottom:12}}><div style={{color:MT,fontSize:10,marginBottom:8,fontFamily:"Orbitron,monospace"}}>💳 РЕКВИЗИТЫ</div><div style={{color:"#00b5e2",fontWeight:700,fontSize:12,marginBottom:8,fontFamily:"Orbitron,monospace"}}>UZCARD</div><div style={{fontFamily:"monospace",fontSize:20,color:TX,letterSpacing:5,fontWeight:700,marginBottom:10}}>5614 6818 7386 9188</div><div style={{background:"#0f172a",borderRadius:8,padding:"8px 12px",fontSize:12,color:MT}}>В комментарии: <span style={{color:A}}>Coddy — {form.surname} {form.name}</span></div></div>
 <Btn ch="Я оплатил(а) ✓" fn={()=>setStep("receipt")}/>
 <HomeBtn fn={onHome} snd={snd}/>
 </div></div>;
 if(step==="receipt")return <div style={PG}><S/><Stars/><div style={CRD}>
 <Logo onHome={onHome} snd={snd}/>
 <div style={{textAlign:"center",margin:"12px 0"}}><div style={{display:"inline-block"}}><ClickBot color={G} size={82} teacherIdx={2}/></div><div style={{background:`linear-gradient(135deg,${G}1a,${A}1a)`,border:`1.5px solid ${G}44`,borderRadius:"14px 14px 14px 4px",padding:"9px 14px",color:TX,fontSize:12,marginTop:10,display:"inline-block"}}>Загрузи фото чека! 📸</div></div>
 <Bar s={3} t={4}/>
 <BackBtn fn={()=>setStep("payment")} snd={snd}/>
 <input ref={ref} type="file" accept="image/*" onChange={onFile} style={{display:"none"}} multiple={false}/>
 <div onClick={()=>{if(ref.current){ref.current.removeAttribute("capture");ref.current.click();}}} style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",border:`3px dashed ${file?G:A}`,borderRadius:16,padding:28,cursor:"pointer",background:file?G+"0f":A+"08",marginBottom:14,minHeight:165,transition:"all .3s",boxShadow:file?`0 0 28px ${G}55`:`0 0 16px ${A}22`}}>
      {prev
        ?<><img src={prev} alt="чек" style={{maxWidth:"100%",maxHeight:155,borderRadius:10,marginBottom:10,boxShadow:`0 4px 20px ${G}55`}}/><div style={{color:G,fontSize:13,fontWeight:700,fontFamily:"Orbitron,monospace"}}>✅ Выбрано! Нажми чтобы заменить</div></>
        :<>
          <div style={{fontSize:52,marginBottom:10,animation:"fy 2s ease infinite"}}>🖼️</div>
          <div style={{fontFamily:"Orbitron,monospace",fontWeight:900,fontSize:13,color:A,marginBottom:8,textAlign:"center",animation:"pulse 2s ease infinite"}}>ОТКРЫТЬ ГАЛЕРЕЮ / КАМЕРУ</div>
          <div style={{color:MT,fontSize:12,textAlign:"center",lineHeight:1.7}}>Нажми сюда чтобы выбрать фото чека<br/>из галереи или сделать снимок</div>
          <div style={{display:"flex",gap:10,marginTop:14}}>
            <div style={{background:A+"22",border:`1px solid ${A}44`,borderRadius:10,padding:"6px 14px",fontSize:11,color:A,fontFamily:"Orbitron,monospace"}}>🖼️ Галерея</div>
            <div style={{background:G+"22",border:`1px solid ${G}44`,borderRadius:10,padding:"6px 14px",fontSize:11,color:G,fontFamily:"Orbitron,monospace"}}>📸 Камера</div>
          </div>
        </>}
    </div>
    <div style={{display:"flex",gap:10,marginBottom:14}}>
      <button onClick={()=>{if(ref.current){ref.current.removeAttribute("capture");ref.current.click();}}} style={{flex:1,padding:"12px",borderRadius:11,background:`linear-gradient(135deg,${B}33,${B}11)`,border:`1.5px solid ${B}66`,color:B,fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"Orbitron,monospace",letterSpacing:.5}}>🖼️ Галерея</button>
      <button onClick={()=>{if(ref.current){ref.current.setAttribute("capture","environment");ref.current.click();}}} style={{flex:1,padding:"12px",borderRadius:11,background:`linear-gradient(135deg,${A}22,${A}11)`,border:`1.5px solid ${A}66`,color:A,fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"Orbitron,monospace",letterSpacing:.5}}>📸 Камера</button>
    </div>
    <div style={{display:"none"}}>unused</div>
 {file&&<div style={{background:G+"1a",border:`1px solid ${G}55`,borderRadius:9,padding:"9px 14px",marginBottom:12,display:"flex",gap:8,alignItems:"center"}}><span style={{fontSize:18}}>✅</span><span style={{fontSize:13,color:G,wordBreak:"break-all"}}>{file.name}</span></div>}
 {sent?<div style={{textAlign:"center",padding:14,animation:"su .4s ease"}}><div style={{fontSize:48,marginBottom:8}}>🎉</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,color:G,fontSize:15,marginBottom:5}}>Чек отправлен!</div><div style={{color:MT,fontSize:12,marginBottom:14}}>Начинаем твоё обучение!</div><Btn ch="Начать учёбу 🚀" fn={()=>setStep("study")} col={G}/></div>:
 <button onClick={submit} disabled={!file} style={{width:"100%",padding:"14px",borderRadius:12,fontSize:15,fontWeight:700,fontFamily:"Orbitron,monospace",cursor:file?"pointer":"not-allowed",border:"none",color:"#fff",opacity:file?1:.45,background:file?`linear-gradient(135deg,${G},#059669)`:"#334155",boxShadow:file?`0 0 22px ${G}77`:"none",transition:"all .3s"}}>📤 Отправить чек</button>}
 <HomeBtn fn={onHome} snd={snd}/>
 </div></div>;
 return <div style={{minHeight:"100vh",background:BG,fontFamily:"'Nunito',sans-serif",color:TX}}><S/><Stars/><Particles/>
 <div style={{position:"sticky",top:0,zIndex:20,background:"#080d18cc",backdropFilter:"blur(10px)",borderBottom:"1px solid #1e293b",padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
 <Logo onHome={onHome} snd={snd}/>
 <div style={{display:"flex",alignItems:"center",gap:10}}>
 <div style={{background:`linear-gradient(135deg,${Y}22,${Y}11)`,border:`1px solid ${Y}44`,borderRadius:10,padding:"4px 12px",fontFamily:"Orbitron,monospace",fontSize:12,color:Y,fontWeight:700}}>⭐ {myScore}</div>
 <div style={{textAlign:"right"}}><div style={{color:A,fontSize:13,fontWeight:700}}>{form.name} {form.surname}</div><div style={{color:MT,fontSize:10}}>Студент AI Camp</div></div>
 <button onClick={()=>{snd.back();onOut();}} style={{background:"linear-gradient(135deg,#1e293b,#0f172a)",border:"1px solid #334155",borderRadius:9,padding:"6px 14px",color:MT,cursor:"pointer",fontSize:12,fontFamily:"Orbitron,monospace",fontWeight:700}}>← Выйти</button>
 </div>
 </div>
 <div style={{maxWidth:820,margin:"0 auto",padding:"16px 14px 80px",position:"relative",zIndex:1}}>
 <div style={{display:"flex",gap:10,marginBottom:12}}>
  <button onClick={()=>{snd.back();onOut();}} style={{display:"flex",alignItems:"center",gap:7,background:"linear-gradient(135deg,#1e293b,#0f172a)",border:"1px solid #334155",borderRadius:10,padding:"8px 16px",color:MT,fontSize:12,cursor:"pointer",fontFamily:"Orbitron,monospace",fontWeight:700,transition:"all .2s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=A;e.currentTarget.style.color=A;}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#334155";e.currentTarget.style.color=MT;}}>🏠 На главную</button>
 </div>
 <div style={{background:"linear-gradient(135deg,#0f172a,#1a0f3a,#0f1a0f)",borderRadius:20,padding:20,marginBottom:18,border:"1px solid #7c3aed44",display:"flex",gap:14,alignItems:"center",animation:"su .5s ease",boxShadow:"0 0 40px #7c3aed22"}}>
 <div style={{flexShrink:0}}><ClickBot color={A} size={72} teacherIdx={0}/></div>
 <div><div style={{fontFamily:"Orbitron,monospace",fontSize:14,fontWeight:900,color:A,marginBottom:4,animation:"glitch 5s ease infinite"}}>Добро пожаловать, {form.name}! 🎉</div><div style={{color:MT,fontSize:13,lineHeight:1.65}}>Ты в Coddy AI Camp 2.0! Учителя ждут тебя. Выбери курс и начни! 🚀</div></div>
 </div>
 <MiniGame snd={snd}/>
 <div style={{display:"flex",gap:6,marginBottom:18,background:"#111827",borderRadius:12,padding:4}}>
 {[{k:"courses",l:"📚 Курсы"},{k:"teachers",l:"🤖 Учителя"},{k:"works",l:"🖼 Мои работы"},{k:"progress",l:"📈 Прогресс"}].map(t=><button key={t.k} onClick={()=>{setTab(t.k);snd.click();}} style={{flex:1,padding:"9px 2px",borderRadius:8,border:"none",cursor:"pointer",background:tab===t.k?`linear-gradient(135deg,${A},${B})`:"transparent",color:tab===t.k?"#fff":MT,fontWeight:700,fontSize:11,fontFamily:"inherit",transition:"all .2s"}}>{t.l}</button>)}
 </div>
 {tab==="courses"&&(sel?<div style={{animation:"su .4s ease"}}><BackBtn fn={()=>setSel(null)} snd={snd}/><div style={{background:CD,borderRadius:18,padding:24,border:"1px solid #1e293b"}}><div style={{fontSize:42,marginBottom:10}}>{sel.i}</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:17,color:A,marginBottom:7}}>{sel.t}</div><div style={{color:MT,marginBottom:14,lineHeight:1.6}}>{sel.d}</div>{["Введение","Практика","ИИ-инструменты","Финальный проект","Сертификация"].map((m,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid #1e293b22"}}><div style={{width:24,height:24,borderRadius:"50%",flexShrink:0,background:i===0?A:"#1e293b",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:i===0?"#000":MT,fontWeight:700}}>{i+1}</div><span style={{color:i===0?TX:MT,fontSize:13}}>{m}</span>{i===0&&<span style={{marginLeft:"auto",fontSize:11,color:G,fontWeight:700}}>✓ Открыто</span>}</div>)}<div style={{marginTop:14}}><Btn ch="Начать курс 🚀" fn={()=>{snd.success();const pts=myScore+5;setMyScore(pts);}}/></div></div></div>:<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(175px,1fr))",gap:13}}>{COURSES.map((c,i)=><CCard key={i} c={c} onClick={()=>setSel(c)} snd={snd}/>)}</div>)}
 {tab==="teachers"&&<div style={{display:"flex",flexDirection:"column",gap:14}}>
 {TEACHERS.map((t,i)=><div key={i} onClick={()=>snd.robotSpeak(1+i*.1)} style={{background:CD,borderRadius:18,padding:20,border:`1px solid ${t.c}33`,display:"flex",gap:16,alignItems:"center",animation:"su .4s ease",cursor:"pointer",transition:"all .25s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=t.c;e.currentTarget.style.transform="translateY(-3px) scale(1.01)";e.currentTarget.style.boxShadow=`0 12px 30px ${t.c}33`;}} onMouseLeave={e=>{e.currentTarget.style.borderColor=t.c+"33";e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
 <div style={{flexShrink:0}}><ClickBot color={t.c} size={72} flip={i===1} walk={true} teacherIdx={i}/></div>
 <div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:15,color:t.c,marginBottom:4}}>Робот {t.n}</div><div style={{color:MT,fontSize:12,marginBottom:10}}>{t.r}</div><div style={{background:t.c+"1a",border:`1.5px solid ${t.c}55`,borderRadius:"12px 12px 12px 4px",padding:"8px 14px",fontSize:12,color:TX,display:"inline-block"}}>{t.m}</div></div>
 </div>)}
 <div style={{background:CD,borderRadius:14,padding:14,border:"1px solid #1e293b",textAlign:"center",color:MT,fontSize:12}}>🔊 Нажми на карточку учителя — он заговорит!</div>
 </div>}
 {tab==="works"&&<div style={{animation:"su .4s ease"}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:15,fontWeight:700,color:A}}>🖼 Мои работы</div>
 <button onClick={()=>{setShowAddWork(s=>!s);snd.click();}} style={{padding:"8px 16px",borderRadius:10,background:`linear-gradient(135deg,${A},${B})`,border:"none",color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"Orbitron,monospace"}}>+ Добавить</button>
 </div>
 {showAddWork&&<div style={{background:CD,borderRadius:16,padding:20,border:`1px solid ${A}44`,marginBottom:16,animation:"su .3s ease"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:12,color:A,marginBottom:14}}>НОВАЯ РАБОТА</div>
 <input value={newWork.title} onChange={e=>setNewWork({...newWork,title:e.target.value})} placeholder="Название работы..." style={{width:"100%",background:"#1e293b",border:"1.5px solid #334155",borderRadius:9,padding:"10px 13px",color:TX,fontSize:13,outline:"none",fontFamily:"inherit",marginBottom:10}} onFocus={e=>e.target.style.borderColor=A} onBlur={e=>e.target.style.borderColor="#334155"}/>
 <textarea value={newWork.desc} onChange={e=>setNewWork({...newWork,desc:e.target.value})} placeholder="Описание того, что ты создал..." rows={3} style={{width:"100%",background:"#1e293b",border:"1.5px solid #334155",borderRadius:9,padding:"10px 13px",color:TX,fontSize:13,outline:"none",fontFamily:"inherit",resize:"vertical",marginBottom:10}} onFocus={e=>e.target.style.borderColor=A} onBlur={e=>e.target.style.borderColor="#334155"}/>
 <input value={newWork.link} onChange={e=>setNewWork({...newWork,link:e.target.value})} placeholder="Ссылка на проект (необязательно)" style={{width:"100%",background:"#1e293b",border:"1.5px solid #334155",borderRadius:9,padding:"10px 13px",color:TX,fontSize:13,outline:"none",fontFamily:"inherit",marginBottom:14}} onFocus={e=>e.target.style.borderColor=A} onBlur={e=>e.target.style.borderColor="#334155"}/>
 <div style={{display:"flex",gap:10}}>
 <button onClick={addWork} style={{flex:1,padding:"10px",borderRadius:10,background:`linear-gradient(135deg,${G},#059669)`,border:"none",color:"#fff",fontWeight:700,cursor:"pointer",fontFamily:"Orbitron,monospace",fontSize:12}}>✅ Опубликовать (+10 ⭐)</button>
 <button onClick={()=>setShowAddWork(false)} style={{padding:"10px 16px",borderRadius:10,background:"transparent",border:"1px solid #334155",color:MT,cursor:"pointer",fontFamily:"inherit",fontSize:12}}>Отмена</button>
 </div>
 </div>}
 {works.length===0?<div style={{background:CD,borderRadius:18,padding:48,textAlign:"center",border:"1px solid #1e293b"}}><div style={{fontSize:52,marginBottom:12}}>🖼</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:15,color:A,marginBottom:8}}>Пока нет работ</div><div style={{color:MT,fontSize:13,lineHeight:1.7}}>Создай свой первый проект<br/>и опубликуй его здесь!</div></div>:
 <div style={{display:"flex",flexDirection:"column",gap:13}}>{works.map(w=><div key={w.id} style={{background:CD,borderRadius:16,padding:20,border:"1px solid #1e293b",animation:"slideRight .4s ease"}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:14,color:A}}>{w.title}</div>
 <span style={{fontSize:11,color:MT}}>{w.date}</span>
 </div>
 {w.desc&&<div style={{color:MT,fontSize:13,marginBottom:10,lineHeight:1.6}}>{w.desc}</div>}
 {w.link&&<a href={w.link} target="_blank" rel="noreferrer" style={{color:A,fontSize:12,textDecoration:"none",display:"inline-block",marginBottom:10}}>🔗 Открыть проект</a>}
 <div style={{display:"flex",alignItems:"center",gap:10}}>
 <button onClick={()=>likeWork(w.id)} style={{background:"#1e293b",border:"1px solid #334155",borderRadius:8,padding:"5px 12px",color:TX,cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>❤️ {w.likes}</button>
 <span style={{color:MT,fontSize:11}}>+10 ⭐ за публикацию</span>
 </div>
 </div>)}</div>}
 </div>}
 {tab==="progress"&&<div style={{animation:"su .4s ease"}}>
 <div style={{background:"linear-gradient(135deg,#0f172a,#1a0f3a)",borderRadius:20,padding:20,border:"1px solid #7c3aed44",marginBottom:14,boxShadow:"0 0 30px #7c3aed22"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:12,color:"#a78bfa",marginBottom:14,letterSpacing:1}}>МОИ ОЧКИ</div>
 <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:14}}>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:900,fontSize:36,color:Y}}>{myScore}</div>
 <div><div style={{color:TX,fontWeight:700}}>очков заработано</div><div style={{color:MT,fontSize:12}}>+10 за каждую работу, +5 за курс</div></div>
 </div>
 <div style={{background:"#1e293b",borderRadius:99,height:8,overflow:"hidden"}}><div style={{height:8,borderRadius:99,background:`linear-gradient(90deg,${Y},${A})`,backgroundSize:"200% 100%",width:`${Math.min(myScore,100)}%`,transition:"width .5s",animation:"rainbow 3s ease infinite"}}/></div>
 <div style={{color:MT,fontSize:11,marginTop:6}}>До следующего уровня: {Math.max(0,100-myScore)} очков</div>
 </div>
 <div style={{background:CD,borderRadius:18,padding:20,border:"1px solid #1e293b",marginBottom:14}}>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>{[{l:"Дней",v:"1",i:"📅"},{l:"Курсов",v:"0/6",i:"📚"},{l:"Работ",v:works.length,i:"🖼"}].map((s,i)=><div key={i} style={{background:"#1e293b",borderRadius:12,padding:14,textAlign:"center"}}><div style={{fontSize:20}}>{s.i}</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:18,color:A}}>{s.v}</div><div style={{color:MT,fontSize:10,marginTop:3}}>{s.l}</div></div>)}</div>
 <div style={{background:"#1e293b",borderRadius:12,padding:16,textAlign:"center"}}><div style={{display:"inline-block"}}><ClickBot color={Y} size={60} teacherIdx={1}/></div><div style={{color:Y,fontFamily:"Orbitron,monospace",fontWeight:700,marginTop:8,fontSize:13}}>Начни первый курс!</div><div style={{color:MT,fontSize:12,marginTop:5}}>Путешествие только начинается 🚀</div></div>
 </div>
 <div style={{background:CD,borderRadius:18,padding:20,border:"1px solid #1e293b"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:11,color:MT,marginBottom:14}}>ДОСТИЖЕНИЯ</div>
 {[{i:"🌟",t:"Первый шаг",d:"Зарегистрировался",e:true},{i:"💳",t:"Инвестор",d:"Оплатил обучение",e:true},{i:"🖼",t:"Творец",d:"Опубликовал работу",e:works.length>0},{i:"📚",t:"Студент",d:"Начал первый курс",e:false},{i:"🏆",t:"Чемпион",d:"Завершил 3 курса",e:false},{i:"🤖",t:"ИИ Мастер",d:"Завершил все курсы",e:false}].map((a,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"1px solid #1e293b22",opacity:a.e?1:.38,transition:"opacity .3s"}}><span style={{fontSize:24}}>{a.i}</span><div style={{flex:1}}><div style={{fontWeight:700,fontSize:14,color:a.e?TX:MT}}>{a.t}</div><div style={{fontSize:12,color:MT}}>{a.d}</div></div>{a.e&&<span style={{color:G,fontSize:17,animation:"pi .3s ease"}}>✓</span>}</div>)}
 </div>
 </div>}
 </div>
 <HomeBtn fn={onHome} snd={snd}/>
 </div>;
}
function Login({onAdmin,onStudent,onHome}){
 const[mode,setMode]=useState("choose");const[lang,setLang]=useState("ru");const[email,setEmail]=useState("");const[pass,setPass]=useState("");const[err,setErr]=useState("");
 const snd=useSound();const T=LANGS[lang];
 const tryLogin=()=>{snd.click();if(!isGmail(email))setErr(T.e1);else if(pass!==PWD)setErr(T.e2);else{snd.success();onAdmin(email);}};
 if(mode==="choose")return <div style={PG}><S/><Stars/><Particles/><div style={CRD}>
 <button onClick={()=>{snd.back();onHome&&onHome();}} style={{display:"flex",alignItems:"center",gap:8,background:"transparent",border:"1px solid #334155",borderRadius:10,padding:"7px 14px",color:MT,fontSize:12,cursor:"pointer",fontFamily:"Orbitron,monospace",fontWeight:700,marginBottom:14,transition:"all .2s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=A;e.currentTarget.style.color=A;}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#334155";e.currentTarget.style.color=MT;}}>🏠 На главную</button>
 <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:18}}>{[{c:"ru",f:"🇷🇺"},{c:"uz",f:"🇺🇿"},{c:"en",f:"🇬🇧"}].map(l=><button key={l.c} onClick={()=>{setLang(l.c);snd.click();}} style={{padding:"6px 14px",borderRadius:99,cursor:"pointer",fontFamily:"Orbitron,monospace",fontSize:11,fontWeight:700,border:"none",background:lang===l.c?"linear-gradient(135deg,#00d4ff,#7c3aed)":"#1e293b",color:lang===l.c?"#fff":MT,boxShadow:lang===l.c?"0 0 12px #00d4ff55":"none",transition:"all .2s"}}>{l.f} {l.c.toUpperCase()}</button>)}</div>
 <Logo/>
 <div style={{textAlign:"center",margin:"14px 0"}}><div style={{display:"inline-block"}}><ClickBot color={A} size={90} teacherIdx={0}/></div><div style={{background:"linear-gradient(135deg,#00d4ff1a,#7c3aed1a)",border:"1.5px solid #00d4ff55",borderRadius:"14px 14px 14px 4px",padding:"10px 16px",color:TX,fontSize:12,marginTop:11,display:"inline-block"}}>{T.wl}</div></div>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:14,color:A,textAlign:"center",marginBottom:18}}>{T.ch}</div>
 <div style={{display:"flex",flexDirection:"column",gap:12}}>
 <button onClick={()=>{setMode("admin");snd.click();}} style={{padding:"16px",borderRadius:14,background:"linear-gradient(135deg,#2d1b69,#7c3aed33)",border:"2px solid #7c3aed66",color:TX,cursor:"pointer",fontFamily:"inherit",animation:"gp 2s infinite",display:"flex",alignItems:"center",gap:14,textAlign:"left",transition:"all .2s"}} onMouseEnter={e=>e.currentTarget.style.transform="translateX(4px)"} onMouseLeave={e=>e.currentTarget.style.transform=""}><span style={{fontSize:34}}>🛡️</span><div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:14,color:"#c4b5fd"}}>{T.ad}</div><div style={{fontSize:12,color:MT,marginTop:2}}>{T.as}</div></div></button>
 <button onClick={()=>{snd.click();onStudent();}} style={{padding:"16px",borderRadius:14,background:"linear-gradient(135deg,#0f172a,#0a2a3a)",border:"2px solid #00d4ff44",color:TX,cursor:"pointer",fontFamily:"inherit",animation:"gc 2s infinite",display:"flex",alignItems:"center",gap:14,textAlign:"left",transition:"all .2s"}} onMouseEnter={e=>e.currentTarget.style.transform="translateX(4px)"} onMouseLeave={e=>e.currentTarget.style.transform=""}><span style={{fontSize:34}}>🎓</span><div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:14,color:"#7dd3fc"}}>{T.st}</div><div style={{fontSize:12,color:MT,marginTop:2}}>{T.ss}</div></div></button>
 </div>
 </div></div>;
 return <div style={PG}><S/><Stars/><div style={CRD}>
 <BackBtn fn={()=>{setMode("choose");setErr("");}} snd={snd} label={"← "+T.bk}/>
 <div style={{textAlign:"center",marginBottom:22}}><div style={{fontSize:56,marginBottom:10}}>🛡️</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:17,color:"#a78bfa"}}>{T.tl}</div><div style={{color:MT,fontSize:12,marginTop:5}}>{T.dc}</div></div>
 {[{l:T.em,v:email,s:setEmail,t:"email",p:"admin@gmail.com"},{l:T.pw,v:pass,s:setPass,t:"password",p:"••••••••"}].map(({l,v,s,t,p})=><div key={l}><label style={{display:"block",color:MT,fontSize:10,marginBottom:5,fontFamily:"Orbitron,monospace"}}>{l}</label><input value={v} onChange={e=>s(e.target.value)} type={t} placeholder={p} style={{width:"100%",background:"#1e293b",border:"1.5px solid #334155",borderRadius:10,padding:"11px 14px",color:TX,fontSize:14,outline:"none",fontFamily:"inherit",marginBottom:13}} onFocus={e=>e.target.style.borderColor=A} onBlur={e=>e.target.style.borderColor="#334155"} onKeyDown={e=>e.key==="Enter"&&tryLogin()}/></div>)}
 {err&&<div style={{background:"#ef444420",border:"1px solid #ef444455",borderRadius:9,padding:"9px 14px",color:"#ef4444",fontSize:12,marginBottom:13}}>⚠️ {err}</div>}
 <button onClick={tryLogin} style={{width:"100%",padding:"14px",borderRadius:12,background:"linear-gradient(135deg,#7c3aed,#4c1d95)",border:"none",color:"#fff",fontWeight:700,fontSize:15,fontFamily:"Orbitron,monospace",cursor:"pointer",animation:"gp 2s infinite"}}>{T.bt} 🛡️</button>
 <div style={{textAlign:"center",marginTop:11,color:MT,fontSize:11}}>{T.nt}</div>
 </div></div>;
}
function Admin({email,onOut,onHome,students,setStudents}){
 const[tab,setTab]=useState("dash");const[det,setDet]=useState(null);const[srch,setSrch]=useState("");
 const snd=useSound();
 const paid=students.filter(s=>s.paid).length;const pend=students.filter(s=>!s.paid&&s.receipt).length;
 const approve=id=>{snd.success();setStudents(s=>s.map(x=>x.id===id?{...x,paid:true}:x));if(det?.id===id)setDet(d=>({...d,paid:true}));};
 const reject=id=>{snd.beep(200,0.2,"sawtooth",0.1);setStudents(s=>s.map(x=>x.id===id?{...x,receipt:null}:x));if(det?.id===id)setDet(d=>({...d,receipt:null}));};
 const del=id=>{setStudents(s=>s.filter(x=>x.id!==id));setDet(null);};
 const addScore=(id,pts)=>{setStudents(s=>s.map(x=>x.id===id?{...x,score:(x.score||0)+pts}:x));if(det?.id===id)setDet(d=>({...d,score:(d.score||0)+pts}));snd.success();};
 const sc=s=>s.paid?G:s.receipt?Y:"#ef4444";
 const st=s=>s.paid?"✅ Оплачено":s.receipt?"⏳ Проверить":"❌ Нет";
 const fil=students.filter(s=>(s.name||"").toLowerCase().includes(srch.toLowerCase()));
 const pendLabel="Чеки"+(pend>0?" ("+pend+")":"");
 const stuLabel="Студенты ("+students.length+")";
 const NAV=[{k:"dash",i:"📊",l:"Дашборд"},{k:"stu",i:"👨‍🎓",l:stuLabel},{k:"rec",i:"🧾",l:pendLabel},{k:"scores",i:"⭐",l:"Рейтинг"},{k:"crs",i:"📚",l:"Курсы"},{k:"cfg",i:"⚙️",l:"Настройки"}];
 return <div style={{minHeight:"100vh",background:BG,fontFamily:"'Nunito',sans-serif",color:TX,display:"flex",flexDirection:"column"}}><S/><Stars/>
 <div style={{position:"sticky",top:0,zIndex:30,background:"#080d18cc",backdropFilter:"blur(10px)",borderBottom:"1px solid #1e293b",height:56,padding:"0 16px",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
 <div style={{display:"flex",alignItems:"center",gap:11}}><div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#7c3aed,#4c1d95)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🛡️</div><div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:12,color:"#a78bfa",letterSpacing:1}}>ADMIN PANEL</div><div style={{fontSize:9,color:MT}}>Coddy AI Camp 2.0</div></div></div>
 <div style={{flex:1,maxWidth:270,margin:"0 14px",position:"relative"}}><span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",fontSize:12,color:MT}}>🔍</span><input value={srch} onChange={e=>setSrch(e.target.value)} placeholder="Поиск..." style={{width:"100%",background:"#1e293b",border:"1px solid #334155",borderRadius:9,padding:"7px 10px 7px 30px",color:TX,fontSize:12,outline:"none",fontFamily:"inherit"}} onFocus={e=>e.target.style.borderColor=A} onBlur={e=>e.target.style.borderColor="#334155"}/></div>
 <div style={{display:"flex",alignItems:"center",gap:7}}>
 {pend>0&&<div onClick={()=>{setTab("rec");snd.beep(500,0.1);}} style={{background:Y+"22",border:`1px solid ${Y}66`,borderRadius:8,padding:"4px 10px",fontSize:11,color:Y,fontWeight:700,cursor:"pointer"}}>⏳ {pend}</div>}
 <div style={{background:"#7c3aed22",border:"1px solid #7c3aed44",borderRadius:8,padding:"4px 10px",fontSize:11,color:"#c4b5fd"}}>{email.split("@")[0]}</div>
 <button onClick={()=>{snd.click();onOut();}} style={{background:"linear-gradient(135deg,#ef444422,#ef444411)",border:"1.5px solid #ef444466",borderRadius:9,padding:"6px 14px",color:"#ef4444",fontSize:12,cursor:"pointer",fontWeight:700,fontFamily:"Orbitron,monospace"}}>← Выйти</button>
 </div>
 </div>
 <div style={{display:"flex",flex:1,minHeight:0}}>
 <div style={{width:185,background:"#080d18",borderRight:"1px solid #1e293b",padding:"14px 10px",flexShrink:0,position:"sticky",top:56,height:"calc(100vh - 56px)",overflowY:"auto",zIndex:20}}>
 <button onClick={()=>{snd.back();onHome();}} style={{width:"100%",padding:"10px 12px",borderRadius:10,border:"1px solid #334155",cursor:"pointer",marginBottom:12,background:"transparent",color:MT,fontWeight:700,fontSize:12,fontFamily:"inherit",textAlign:"left",display:"flex",alignItems:"center",gap:8,transition:"all .2s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=A;e.currentTarget.style.color=A;}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#334155";e.currentTarget.style.color=MT;}}>🏠 На главную</button>
 {NAV.map(t=><button key={t.k} onClick={()=>{setTab(t.k);setDet(null);snd.click();}} style={{width:"100%",padding:"11px 12px",borderRadius:10,border:"none",cursor:"pointer",marginBottom:4,background:tab===t.k?"linear-gradient(135deg,#7c3aed22,#4c1d9514)":"transparent",color:tab===t.k?"#c4b5fd":MT,fontWeight:700,fontSize:13,fontFamily:"inherit",textAlign:"left",display:"flex",alignItems:"center",gap:9,borderLeft:tab===t.k?"3px solid #7c3aed":"3px solid transparent",transition:"all .2s"}}><span>{t.i}</span>{t.l}</button>)}
 <div style={{marginTop:24,background:"#7c3aed18",borderRadius:12,padding:14,border:"1px solid #7c3aed22"}}><div style={{fontSize:9,color:MT,marginBottom:5,fontFamily:"Orbitron,monospace"}}>ДОХОД / МЕС</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:18,color:"#a78bfa"}}>{(paid*100000).toLocaleString()}</div><div style={{fontSize:9,color:MT,marginTop:2}}>сум</div></div>
 </div>
 <div style={{flex:1,padding:"22px 20px",overflowY:"auto",position:"relative",zIndex:1}}>
 {tab==="dash"&&<div style={{animation:"su .4s ease"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:19,fontWeight:900,color:"#a78bfa",marginBottom:20}}>📊 Дашборд</div>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(158px,1fr))",gap:13,marginBottom:22}}>
 {[{i:"👨‍🎓",l:"Студентов",v:students.length,c:A},{i:"✅",l:"Оплатили",v:paid,c:G},{i:"⏳",l:"Ждут",v:pend,c:Y},{i:"💰",l:"Доход (сум)",v:(paid*100000).toLocaleString(),c:"#a78bfa"}].map((s,i)=><div key={i} style={{background:CD,borderRadius:15,padding:18,border:`2px solid ${s.c}33`,transition:"all .2s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=s.c;e.currentTarget.style.transform="translateY(-3px)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor=s.c+"33";e.currentTarget.style.transform="";}}><div style={{fontSize:26,marginBottom:8}}>{s.i}</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:22,color:s.c}}>{s.v}</div><div style={{color:TX,fontWeight:700,fontSize:12,marginTop:4}}>{s.l}</div></div>)}
 </div>
 {students.length===0?<div style={{background:CD,borderRadius:18,padding:54,textAlign:"center",border:"1px solid #1e293b"}}><div style={{fontSize:58,marginBottom:14}}>🎓</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:16,color:A,marginBottom:9}}>Студентов пока нет</div><div style={{color:MT,fontSize:13,lineHeight:1.7}}>Когда студенты зарегистрируются,<br/>они появятся здесь.</div></div>:
 <div style={{background:CD,borderRadius:16,padding:20,border:"1px solid #1e293b"}}><div style={{fontFamily:"Orbitron,monospace",fontSize:10,color:MT,marginBottom:14}}>ПОСЛЕДНИЕ СТУДЕНТЫ</div>{students.slice(-5).reverse().map(s=><div key={s.id} onClick={()=>{setDet(s);setTab("stu");snd.click();}} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:"1px solid #1e293b22",cursor:"pointer",transition:"all .2s"}} onMouseEnter={e=>e.currentTarget.style.background="#1e293b22"} onMouseLeave={e=>e.currentTarget.style.background=""}><div style={{width:38,height:38,borderRadius:10,background:sc(s)+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{s.paid?"✅":s.receipt?"⏳":"❌"}</div><div style={{flex:1}}><div style={{fontWeight:700,fontSize:13}}>{s.name}</div><div style={{color:MT,fontSize:11}}>{s.course}</div></div><div style={{fontFamily:"Orbitron,monospace",fontSize:12,color:Y}}>⭐ {s.score||0}</div><span style={{fontSize:11,padding:"3px 10px",borderRadius:99,background:sc(s)+"22",color:sc(s),fontWeight:700}}>{st(s)}</span></div>)}</div>}
 </div>}
 {tab==="stu"&&<div style={{animation:"su .4s ease"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:19,fontWeight:900,color:"#a78bfa",marginBottom:20}}>👨‍🎓 Студенты</div>
 {det?<div><BackBtn fn={()=>setDet(null)} snd={snd}/>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
 <div style={{background:CD,borderRadius:18,padding:24,border:"1px solid #7c3aed33"}}><div style={{display:"flex",alignItems:"center",gap:13,marginBottom:18}}><div style={{width:52,height:52,borderRadius:14,background:"linear-gradient(135deg,#7c3aed,#00d4ff)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26}}>👤</div><div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:14,color:"#a78bfa"}}>{det.name}</div><span style={{fontSize:11,padding:"2px 10px",borderRadius:99,display:"inline-block",marginTop:5,background:sc(det)+"22",color:sc(det),fontWeight:700}}>{st(det)}</span></div></div>
 {[["📚 Курс",det.course],["📅 Дата",det.date],["💳 Оплата",det.paid?"✅ Подтверждена":det.receipt?"⏳ Загружен":"❌ Нет"],["⭐ Очки",det.score||0],["📄 Чек",det.receipt||"—"]].map(([l,v],i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #1e293b"}}><span style={{color:MT,fontSize:13}}>{l}</span><span style={{fontWeight:700,fontSize:13,color:l==="⭐ Очки"?Y:TX}}>{v}</span></div>)}</div>
 <div style={{display:"flex",flexDirection:"column",gap:12}}>
 <div style={{background:CD,borderRadius:18,padding:20,border:"1px solid #1e293b"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:10,color:MT,marginBottom:14}}>ДЕЙСТВИЯ</div>
 {!det.paid&&det.receipt&&<><button onClick={()=>approve(det.id)} style={{width:"100%",padding:"12px",borderRadius:11,background:G,border:"none",color:"#fff",fontWeight:700,cursor:"pointer",fontFamily:"Orbitron,monospace",fontSize:12,marginBottom:9}}>✅ Подтвердить оплату</button><button onClick={()=>reject(det.id)} style={{width:"100%",padding:"12px",borderRadius:11,background:"transparent",border:"1.5px solid #ef4444",color:"#ef4444",fontWeight:700,cursor:"pointer",fontFamily:"inherit",fontSize:12,marginBottom:9}}>❌ Отклонить чек</button></>}
 {det.paid&&<div style={{background:"#10b98122",border:"1px solid #10b98155",borderRadius:11,padding:"12px",textAlign:"center",color:G,fontWeight:700,marginBottom:9,fontSize:13}}>🎓 Доступ открыт</div>}
 {!det.paid&&!det.receipt&&<div style={{background:"#ef444422",border:"1px solid #ef444455",borderRadius:11,padding:"12px",textAlign:"center",color:"#ef4444",fontSize:12,marginBottom:9}}>Чек не загружен</div>}
 <div style={{fontFamily:"Orbitron,monospace",fontSize:10,color:MT,marginBottom:10,marginTop:4}}>НАЧИСЛИТЬ ОЧКИ</div>
 <div style={{display:"flex",gap:8,marginBottom:9}}>{[5,10,25,50].map(pts=><button key={pts} onClick={()=>addScore(det.id,pts)} style={{flex:1,padding:"8px",borderRadius:9,background:`linear-gradient(135deg,${Y}33,${Y}11)`,border:`1px solid ${Y}44`,color:Y,fontWeight:700,cursor:"pointer",fontFamily:"Orbitron,monospace",fontSize:11}}>+{pts}</button>)}</div>
 <button onClick={()=>del(det.id)} style={{width:"100%",padding:"10px",borderRadius:11,background:"transparent",border:"1px solid #334155",color:MT,fontWeight:700,cursor:"pointer",fontFamily:"inherit",fontSize:12}}>🗑 Удалить</button>
 </div>
 </div>
 </div>
 </div>:students.length===0?<div style={{background:CD,borderRadius:18,padding:54,textAlign:"center",border:"1px solid #1e293b"}}><div style={{fontSize:56,marginBottom:12}}>👨‍🎓</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:15,color:A,marginBottom:8}}>Список пуст</div><div style={{color:MT,fontSize:13}}>Студенты появятся после регистрации.</div></div>:
 <div>{fil.map(s=><div key={s.id} onClick={()=>{setDet(s);snd.click();}} style={{display:"flex",alignItems:"center",gap:11,padding:"13px 14px",background:CD,borderRadius:13,marginBottom:8,border:`1px solid ${sc(s)}22`,cursor:"pointer",transition:"all .2s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor="#a78bfa";e.currentTarget.style.transform="translateX(3px)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor=sc(s)+"22";e.currentTarget.style.transform="";}}>
 <div style={{width:36,height:36,borderRadius:10,background:sc(s)+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>{s.paid?"✅":s.receipt?"⏳":"❌"}</div>
 <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13}}>{s.name}</div><div style={{color:MT,fontSize:12}}>{s.course} · {s.date}</div></div>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:13,color:Y,fontWeight:700,marginRight:8}}>⭐ {s.score||0}</div>
 <span style={{fontSize:11,padding:"3px 10px",borderRadius:99,background:sc(s)+"22",color:sc(s),fontWeight:700}}>{st(s)}</span>
 </div>)}</div>}
 </div>}
 {tab==="rec"&&<div style={{animation:"su .4s ease"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:19,fontWeight:900,color:"#a78bfa",marginBottom:20}}>🧾 Чеки на проверку</div>
 {students.filter(s=>!s.paid&&s.receipt).length===0?<div style={{background:CD,borderRadius:18,padding:54,textAlign:"center",border:"1px solid #1e293b"}}><div style={{fontSize:54,marginBottom:14}}>✅</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:15,color:G,marginBottom:9}}>Все проверены!</div><div style={{color:MT,fontSize:13}}>Новых чеков нет</div></div>:
 <div style={{display:"flex",flexDirection:"column",gap:14}}>{students.filter(s=>!s.paid&&s.receipt).map(s=><div key={s.id} style={{background:CD,borderRadius:18,padding:21,border:`1px solid ${Y}44`,display:"grid",gridTemplateColumns:"1fr auto",gap:16,alignItems:"start"}}>
 <div><div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}><div style={{width:46,height:46,borderRadius:13,background:Y+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>👤</div><div><div style={{fontWeight:700,fontSize:15}}>{s.name}</div><div style={{color:MT,fontSize:12}}>{s.course} · {s.date}</div></div><span style={{marginLeft:"auto",background:Y+"22",color:Y,borderRadius:99,padding:"4px 12px",fontSize:11,fontWeight:700}}>⏳ Новый</span></div><div style={{background:"#1e293b",borderRadius:11,padding:"11px 14px",display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:22}}>📄</span><div><div style={{color:TX,fontSize:13,fontWeight:700}}>{s.receipt}</div><div style={{color:MT,fontSize:11,marginTop:2}}>Файл чека</div></div></div></div>
 <div style={{display:"flex",flexDirection:"column",gap:9,minWidth:150}}><button onClick={()=>approve(s.id)} style={{padding:"12px",borderRadius:11,background:G,border:"none",color:"#fff",fontWeight:700,cursor:"pointer",fontFamily:"Orbitron,monospace",fontSize:12}}>✅ Подтвердить</button><button onClick={()=>reject(s.id)} style={{padding:"12px",borderRadius:11,background:"transparent",border:`1.5px solid #ef4444`,color:"#ef4444",fontWeight:700,cursor:"pointer",fontFamily:"inherit",fontSize:12}}>❌ Отклонить</button></div>
 </div>)}</div>}
 </div>}
 {tab==="scores"&&<div style={{animation:"su .4s ease"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:19,fontWeight:900,color:"#a78bfa",marginBottom:20}}>⭐ Рейтинг студентов</div>
 {students.length===0?<div style={{background:CD,borderRadius:18,padding:54,textAlign:"center",border:"1px solid #1e293b"}}><div style={{fontSize:54,marginBottom:14}}>⭐</div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:15,color:Y,marginBottom:9}}>Рейтинг пуст</div><div style={{color:MT,fontSize:13}}>Очки появятся после активности</div></div>:
 <div>
 {[...students].sort((a,b)=>(b.score||0)-(a.score||0)).map((s,i)=><div key={s.id} style={{display:"flex",alignItems:"center",gap:14,padding:"16px",background:i===0?"linear-gradient(135deg,#1a1400,#2a2000)":i===1?"linear-gradient(135deg,#0f1520,#151a25)":i===2?"linear-gradient(135deg,#140a00,#1a1200)":CD,borderRadius:14,marginBottom:10,border:`2px solid ${i===0?Y:i===1?"#94a3b8":i===2?"#f97316":"#1e293b"}`,animation:"su .4s ease",transition:"all .2s"}} onMouseEnter={e=>e.currentTarget.style.transform="translateX(4px)"} onMouseLeave={e=>e.currentTarget.style.transform=""}>
 <div style={{width:44,height:44,borderRadius:"50%",background:i===0?`linear-gradient(135deg,${Y},#f59e0b)`:i===1?"linear-gradient(135deg,#94a3b8,#64748b)":i===2?"linear-gradient(135deg,#f97316,#ea580c)":"#1e293b",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Orbitron,monospace",fontWeight:900,fontSize:16,color:"#fff",boxShadow:i<3?`0 0 16px ${i===0?Y:i===1?"#94a3b8":"#f97316"}66`:""}}>{i+1}</div>
 <div style={{flex:1}}><div style={{fontWeight:700,fontSize:14,color:i===0?Y:TX}}>{s.name}</div><div style={{color:MT,fontSize:12}}>{s.course}</div></div>
 <div style={{textAlign:"right"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontWeight:900,fontSize:20,color:i===0?Y:i===1?"#94a3b8":i===2?"#f97316":A}}>⭐ {s.score||0}</div>
 <div style={{fontSize:10,color:MT}}>очков</div>
 </div>
 {i===0&&<div style={{fontSize:24}}>👑</div>}
 {i===1&&<div style={{fontSize:20}}>🥈</div>}
 {i===2&&<div style={{fontSize:20}}>🥉</div>}
 </div>)}
 <div style={{background:CD,borderRadius:14,padding:16,border:"1px solid #1e293b",marginTop:8}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:11,color:MT,marginBottom:12}}>НАЧИСЛИТЬ ОЧКИ СТУДЕНТУ</div>
 <select style={{width:"100%",background:"#1e293b",border:"1px solid #334155",borderRadius:9,padding:"10px 13px",color:TX,fontSize:13,outline:"none",fontFamily:"inherit",marginBottom:10}} onChange={e=>{}} id="scoreSelect">
 <option value="">Выберите студента...</option>
 {students.map(s=><option key={s.id} value={s.id}>{s.name} (⭐ {s.score||0})</option>)}
 </select>
 <div style={{display:"flex",gap:8}}>{[10,25,50,100].map(pts=><button key={pts} onClick={()=>{const el=document.getElementById("scoreSelect");if(el&&el.value){const id=parseInt(el.value);addScore(id,pts);}}} style={{flex:1,padding:"10px",borderRadius:10,background:`linear-gradient(135deg,${Y}33,${Y}11)`,border:`1px solid ${Y}44`,color:Y,fontWeight:700,cursor:"pointer",fontFamily:"Orbitron,monospace",fontSize:12}}>+{pts}</button>)}</div>
 </div>
 </div>}
 </div>}
 {tab==="crs"&&<div style={{animation:"su .4s ease"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:19,fontWeight:900,color:"#a78bfa",marginBottom:20}}>📚 Курсы</div>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(212px,1fr))",gap:14}}>
 {COURSES.map((c,i)=>{const cnt=students.filter(s=>s.paid&&s.course===c.t).length;return <div key={i} style={{background:CD,borderRadius:15,padding:19,border:"2px solid #1e293b",transition:"all .2s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=A;e.currentTarget.style.transform="translateY(-3px)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#1e293b";e.currentTarget.style.transform="";}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><div style={{fontSize:32}}>{c.i}</div><span style={{background:cnt>0?G+"22":"#1e293b",color:cnt>0?G:MT,borderRadius:99,padding:"3px 11px",fontSize:11,fontWeight:700}}>{cnt} студ.</span></div><div style={{fontFamily:"Orbitron,monospace",fontWeight:700,fontSize:12,color:A,marginBottom:5}}>{c.t}</div><div style={{color:MT,fontSize:12,marginBottom:12,lineHeight:1.5}}>{c.d}</div><div style={{display:"flex",gap:6,marginBottom:12}}><span style={{background:"#1e293b",borderRadius:99,padding:"2px 8px",fontSize:10,color:A}}>{c.l}</span><span style={{background:"#1e293b",borderRadius:99,padding:"2px 8px",fontSize:10,color:Y}}>{c.r}</span></div><div style={{background:"#1e293b",borderRadius:99,height:5,overflow:"hidden"}}><div style={{height:5,borderRadius:99,background:`linear-gradient(90deg,${A},${B})`,width:`${Math.min(cnt/Math.max(paid,1)*100,100)}%`,transition:"width .5s"}}/></div></div>;})}
 </div>
 </div>}
 {tab==="cfg"&&<div style={{animation:"su .4s ease"}}>
 <div style={{fontFamily:"Orbitron,monospace",fontSize:19,fontWeight:900,color:"#a78bfa",marginBottom:20}}>⚙️ Настройки</div>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
 <div style={{background:CD,borderRadius:18,padding:22,border:"1px solid #1e293b"}}><div style={{fontFamily:"Orbitron,monospace",fontSize:10,color:MT,marginBottom:14}}>💳 ОПЛАТА</div>{[["Система","UZCARD"],["Карта","5614 6818 7386 9188"],["Стоимость","100 000 сум/мес"]].map(([l,v],i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #1e293b"}}><span style={{color:MT,fontSize:13}}>{l}</span><span style={{fontWeight:700,fontSize:13,fontFamily:l==="Карта"?"monospace":"inherit"}}>{v}</span></div>)}</div>
 <div style={{background:CD,borderRadius:18,padding:22,border:"1px solid #1e293b"}}><div style={{fontFamily:"Orbitron,monospace",fontSize:10,color:MT,marginBottom:14}}>👤 АДМИНИСТРАТОР</div><div style={{display:"flex",alignItems:"center",gap:11,padding:"10px 0"}}><div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#7c3aed,#4c1d95)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>🛡️</div><div><div style={{fontWeight:700,fontSize:13}}>{email}</div><div style={{color:G,fontSize:11,marginTop:2}}>● Активен</div></div></div><div style={{background:"#1e293b",borderRadius:9,padding:"9px 12px",marginTop:8}}><div style={{color:MT,fontSize:12}}>Доступ: любой <span style={{color:"#a78bfa"}}>@gmail.com</span></div></div></div>
 </div>
 </div>}
 </div>
 </div>
 <HomeBtn fn={onHome} snd={snd}/>
 </div>;
}
export default function App(){
 const[screen,setScreen]=useState("loading");
 const[adminEmail,setAdminEmail]=useState("");
 const[students,setStudents]=useState([]);
 const addStudent=s=>setStudents(p=>[...p,s]);
 const goHome=()=>setScreen("login");
 if(screen==="loading")return <Loading onDone={()=>setScreen("intro")}/>;
 if(screen==="intro")return <Intro onDone={()=>setScreen("login")} onHome={goHome}/>;
 if(screen==="admin")return <Admin email={adminEmail} onOut={goHome} onHome={goHome} students={students} setStudents={setStudents}/>;
 if(screen==="student")return <Student onOut={goHome} onHome={goHome} addStudent={addStudent}/>;
 return <Login onAdmin={e=>{setAdminEmail(e);setScreen("admin");}} onStudent={()=>setScreen("student")} onHome={goHome}/>;
}
