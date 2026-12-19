#version 300 es
precision highp float;
precision highp int;
precision highp sampler3D;
#ifdef BAKE
layout(location=0) out vec4 outCell;
uniform int layer;
const bool FAST=false;
#else
layout(location=0) out vec4 outLamp;
layout(location=1) out vec4 outDay;
layout(location=2) out vec4 outAlb;
layout(location=3) out vec4 outGeo;
uniform sampler2D prevAlb, prevGeo, board;
uniform sampler3D grid;
const bool FAST=true;
#endif
const float CELL=.04;
const vec3 ORG=vec3(-3.74,-.02,-.3);
uniform sampler2D prevLamp, prevDay;
uniform vec2 res;
uniform int frame;
uniform float pose[8];
uint seed;
float rnd(){ seed = seed*747796405u+2891336453u; uint w=((seed>>((seed>>28u)+4u))^seed)*277803737u; return float((w>>22u)^w)/4294967296.0; }
float h1(float n){ return fract(sin(n*127.1+3.7)*43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }

float box(vec3 p, vec3 b, float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
float cap(vec3 p, vec3 a, vec3 b, float r){ vec3 pa=p-a,ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r; }
float cap2(vec3 p, vec3 a, vec3 b, float r1, float r2){ vec3 pa=p-a,ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-mix(r1,r2,h); }
float ell(vec3 p, vec3 r){ float a=length(p/r), b=length(p/(r*r)); return a*(a-1.)/b; }
float cyl(vec3 p, float h, float r, float e){ vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+e; return min(max(d.x,d.y),0.)+length(max(d,0.))-e; }
float torus(vec3 p, float R, float r){ return length(vec2(length(p.xy)-R,p.z))-r; }
float smin(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float smax(float a, float b, float k){ return -smin(-a,-b,k); }
vec3 ry(vec3 p, float a){ float c=cos(a),s=sin(a); return vec3(c*p.x-s*p.z,p.y,s*p.x+c*p.z); }
vec3 rx(vec3 p, float a){ float c=cos(a),s=sin(a); return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z); }
vec3 rz(vec3 p, float a){ float c=cos(a),s=sin(a); return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z); }

vec2 R;
void u(float d, float id){ if(d<R.x) R=vec2(d,id); }

const float M_WALL=1.,M_FLOOR=2.,M_FRAME=3.,M_WOOD=4.,M_BRICK=5.,M_SHADE=6.,M_BULB=7.,M_SKIN=8.,M_HAIR=9.,M_BLUE=10.,M_JEAN=11.,M_SHOE=12.,M_ROSE=13.,M_SKIRT=14.,M_MUG=15.,M_COFFEE=16.,M_CHROME=17.,M_BOOK=18.,M_LEAF=19.,M_POT=20.,M_BLACK=21.,M_FLAME=22.,M_FAIRY=23.,M_CROISS=24.,M_BOARD=25.,M_EYE=26.,M_PINK=27.,M_RUG=28.,M_TABLE=29.,M_PLATE=30.,M_JAR=31.,M_PANEL=32.,M_SKIN2=33.,M_HAIR2=34.,M_BOOT=35.,M_TILE=36.,M_LIP=37.,M_PAPER=38.,M_YELLOW=39.,M_GLINT=40.,M_VINE=41.,M_BROW=42.,M_SPECS=43.,M_STRING=44.,M_SPRIG=45.;

void mug(vec3 p, bool saucer){
  float b=length(p-vec3(0,.05,0))-.16; if(FAST&&b>.05){ u(b,M_MUG); return; }
  float o=cyl(p-vec3(0,.048,0),.048,.041,.008), i=cyl(p-vec3(0,.062,0),.05,.034,.004);
  float d=smax(o,-i,.006);
  d=min(d,max(torus(p-vec3(0.0,.05,.052).xyz*vec3(1,1,0)-vec3(.048,0,0),.026,.007),-o));
  u(d,M_MUG);
  u(cyl(p-vec3(0,.078,0),.004,.034,.001),M_COFFEE);
  if(saucer) u(cyl(p-vec3(0,.004,0),.005,.075,.004),M_PLATE);
}

void chair(vec3 p){
  u(cyl(p-vec3(-.02,.45,0),.018,.2,.015),M_WOOD);
  vec3 q=vec3(p.x,p.y,abs(p.z));
  u(min(cap(q,vec3(.12,.44,.12),vec3(.17,.0,.16),.014),cap(q,vec3(-.16,.44,.12),vec3(-.23,.0,.16),.014)),M_WOOD);
  vec3 b=rz(p-vec3(-.205,.45,0),-.13);
  float hoop=max(abs(length(vec2(b.z,max(b.y-.27,0.)))-.165)-.013,abs(b.x)-.013);
  hoop=max(hoop,-b.y); 
  float hoop2=max(abs(length(vec2(b.z,max(b.y-.27,0.)))-.09)-.008,abs(b.x)-.01); hoop2=max(hoop2,-b.y);
  u(min(hoop,hoop2)*.9,M_WOOD);
}

void body(vec3 p, float who){
  chair(p);
  bool her=who>.5;
  vec3 a=vec3(p.x,p.y,abs(p.z));
  float lean=her?.05:.07;
  float tor=cap2(p*vec3(1,1,.8),vec3(-.04,.57,0),vec3(lean-.03,.9,0),.118,.112);
  tor=smin(tor,cap(a,vec3(lean-.03,.955,0),vec3(lean-.02,.94,her?.105:.13),her?.062:.07),.09);
  float rib=.0016*sin(p.y*(her?260.:190.))*smoothstep(.02,.0,abs(tor));
  vec3 eL=vec3(.17,.79,-.2), eR=vec3(her?.2:.17,her?.79:.79,.205);
  float sip=pose[7], gest=pose[3];
  vec3 hL=vec3(.5,.79,-.06), hR=her?mix(vec3(.375,1.03,.085),vec3(.222,1.092,.04),sip):mix(vec3(.49,.79,.08),vec3(.43,.95,.15),gest);
  vec3 sL=vec3(lean-.01,.94,-.155), sR=vec3(lean-.01,.94,.155);
  float arm=min(cap2(p,sL,eL,.056,.047),cap2(p,sR,eR,.056,.047));
  arm=smin(arm,min(cap2(p,eL,mix(eL,hL,.82),.047,.036),cap2(p,eR,mix(eR,hR,.82),.047,.036)),.02);
  float cuff=min(cap(p,mix(eL,hL,.8),mix(eL,hL,.85),.041),cap(p,mix(eR,hR,.8),mix(eR,hR,.85),.041));
  float top=smin(tor,arm,.05)+rib;
  top=smin(top,cuff,.008);
  if(!her){
    float hood=ell(rz(p-vec3(-.045,1.01,0),.5),vec3(.085,.055,.125));
    top=smin(top,hood,.04);
  } else {
    float col=length(vec2(length(p.xz-vec2(.035,0))-.052,p.y-1.015))-.024;
    top=smin(top,col,.02);
  }
  u(top,her?M_ROSE:M_BLUE);
  float hands=min(ell(p-mix(eL,hL,.96),vec3(.048,.03,.032)),her?ell(p-hR+vec3(0,.01,-.012),vec3(.034,.045,.028)):ell(p-mix(eR,hR,.96),vec3(.048,.03,.032)));
  if(!her) hands=min(hands,cap(p,mix(eR,hR,.94)+vec3(0,.02,0),mix(eR,hR,1.02)+vec3(.02,.045,-.01),.0125));
  u(hands,her?M_SKIN2:M_SKIN);
  float legs=min(cap2(a,vec3(-.03,.535,.075),vec3(.36,.535,.095),.082,.062),cap2(a,vec3(.36,.535,.095),vec3(.33,.12,.1),.06,.046));
  u(legs,her?M_SKIRT:M_JEAN);
  float shoe=smin(box(a-vec3(.37,.035,.1),vec3(.105,.032,.04),.03),cap(a,vec3(.325,.06,.1),vec3(.325,her?.2:.1,.1),her?.054:.046),.03);
  u(shoe,her?M_BOOT:M_SHOE);
  if(her){ vec3 mg=p-hR-vec3(.035,-.045,-.035); mg=rz(mg-vec3(0,.05,0),-.62*smoothstep(.4,1.,sip))+vec3(0,.05,0); mug(ry(mg,1.6),false); }
  else { float st=min(cap(a,vec3(.085,.99,.04),vec3(.135,.86,.045),.0045),length(a-vec3(.137,.85,.045))-.008); u(st,M_STRING); }
}

void head(vec3 p, float who){
  bool her=who>.5;
  vec3 pv=vec3(.05,1.09,0);
  int k=her?4:0;
  p=rz(p-pv,pose[k])+pv;
  vec3 a=vec3(p.x,p.y,abs(p.z));
  vec3 hp=rz(p-vec3(her?.085:.1,1.215,0),her?-.04:.06);
  float neck=cap(p,vec3(.03,.98,0),vec3(.06,1.13,0),.043);
  float sk=ell(hp,vec3(.107,.122,.1));
  sk=smin(sk,ell(hp-vec3(.035,-.055,0),vec3(.068,.06,.066)),.05);
  sk=smin(sk,ell(hp-vec3(.114,-.02,0),vec3(.02,.015,.014)),.018);
  vec3 ha=vec3(hp.xy,abs(hp.z));
  sk=smin(sk,ell(ha-vec3(-.005,-.015,.1),vec3(.02,.028,.012)),.01);
  float mouth=cap(ha,vec3(.1,-.062,0),vec3(.091,-.052,.026),.0042);
  sk=smax(sk,-mouth,.006);
  float mo=pose[k+1];
  float ln=max(abs(hp.y+.07-9.*hp.z*hp.z)-.0042,abs(hp.z)-.046);
  if(mo>.05) ln=min(ln,(length(vec2((hp.y+.074)/(.004+.0095*mo),hp.z/.02))-1.)*.008);
  u(max(max(abs(sk)-.0022,ln),.04-hp.x)*.7,M_LIP);
  sk=smin(sk,neck,.03);
  u(sk,her?M_SKIN2:M_SKIN);
  float lid=1.-.86*pose[k+2];
  u(ell(ha-vec3(.0985,.012,.039),vec3(.008,.0155*lid,.0108)),M_EYE);
  if(lid>.5) u(length(ha-vec3(.1062,.0185,.0425))-.0028,M_GLINT);
  float brow=cap(ha,vec3(.101,.045,.026),vec3(.089,.047,.056),.0042);
  u(brow,M_BROW);
  u(ell(ha-vec3(.087,-.028,.062),vec3(.008,.011,.016)),her?M_PINK:M_LIP+100.);
  if(!her){
    float hr=ell(hp-vec3(-.018,.034,0),vec3(.118,.118,.112));
    float face=dot(hp-vec3(.062,.05,0),normalize(vec3(1.,-.85,0)));
    hr=smax(hr,face,.02);
    hr=smax(hr,-(hp.y+.075-.5*max(-hp.x-.02,0.)*-1.),.02);
    float cur=sin(hp.x*78.+sin(hp.y*40.)*1.5)*sin(hp.y*70.+1.)*sin(hp.z*74.+sin(hp.x*50.));
    hr+=.0065*cur;
    float fr=ell(hp-vec3(.063,.093,.012),vec3(.056,.032,.075))+.005*cur;
    hr=smin(hr,fr,.03);
    u(hr*.75,M_HAIR);
    float gl=min(torus((ha-vec3(.109,.008,.041)).zyx,.026,.0028),cap(ha,vec3(.112,.012,0),vec3(.11,.012,.016),.0028));
    gl=min(gl,cap(ha,vec3(.106,.012,.066),vec3(.0,.012,.104),.0026));
    u(gl,M_SPECS);
  } else {
    float hr=ell(hp-vec3(-.02,.03,0),vec3(.118,.12,.113));
    float face=dot(hp-vec3(.058,.052,0),normalize(vec3(1.,-.6,0)));
    hr=smax(hr,face,.015);
    float wave=.006*sin(p.y*42.+p.x*18.);
    float back=ell(p-vec3(-.055+wave,1.06,0),vec3(.072,.215,.118));
    hr=smin(hr,back,.06);
    float side=cap2(a,vec3(.06,1.26,.092),vec3(.045+wave,1.0,.1),.026,.02);
    hr=smin(hr,side,.03);
    hr+=.0022*sin(atan(p.z,p.x+.05)*46.+p.y*9.);
    u(hr*.8,M_HAIR2);
    vec3 f=hp-vec3(.0,.085,.103);
    float an=atan(f.y,f.x); u(max(length(f.xy)-.021-.007*cos(an*5.),abs(f.z)-.007)*.7,M_PINK);
    u(length(f-vec3(0,0,.007))-.008,M_CROISS);
  }
}

void vine(vec3 p, float sd){
  u(cyl(p-vec3(0,.07,0),.07,.085,.012),M_POT);
  for(int i=0;i<8;i++){
    float f=float(i), an=f*.82+sd, L=.28+.6*h1(f+sd);
    vec2 d=vec2(cos(an),sin(an)*.35+.9)*(.1+.03*h1(f*3.+sd));
    vec3 q=p-vec3(d.x,.12,d.y); q.x+=.018*sin(p.y*13.+f);
    u(cap(p,vec3(0,.14,0),vec3(d.x,.12,d.y),.005),M_VINE);
    u(cap(q,vec3(0),vec3(0,-L,0),.0035)*.9,M_VINE);
    float n=clamp(round(-q.y/.062),0.,floor(L/.062)); float sg=mod(n,2.)*2.-1.;
    vec3 l=q-vec3(sg*.024,-n*.062-.012,.008); l=rz(l,sg*.7);
    u(ell(l,vec3(.019,.029,.006)*(1.1-.4*n*.062/L))*.6,M_SPRIG);
  }
}

vec3 boardAt(vec3 p){ return rx(ry(p-vec3(-1.47,.0,1.0),.22),.2)-vec3(0,.43,0); }

void decor(vec3 p){
  vec3 q=boardAt(p);
  u(box(q,vec3(.19,.3,.008),.004),M_BOARD);
  u(max(box(q,vec3(.215,.4,.014),.008),-box(q-vec3(0,0,.02),vec3(.185,.295,.03),.002)),M_WOOD);
  vec3 b=ry(p-vec3(-1.47,0,1.0),.22); b.x=abs(b.x);
  u(cap(b,vec3(.2,.78,-.16),vec3(.2,.0,-.36),.012),M_WOOD);
  vec3 a1=vec3(1.5,.03,.5), b1=vec3(1.62,.82,.26); vec3 ax=normalize(b1-a1);
  float h=dot(p-a1,ax); vec3 rr=p-a1-ax*h; float an=atan(rr.z,rr.x);
  float w=mix(.012,.05,smoothstep(0.,.5,h))*(1.-.45*smoothstep(.5,.62,h))*(1.+.14*sin(an*6.+h*9.));
  u(max(length(rr)-w,max(-h,h-.62))*.6,M_YELLOW);
  u(cap(p,a1,b1,.008),M_WOOD);
  vec3 hk=p-b1-ax*.0-vec3(.035,.0,0); u(max(torus(hk,.035,.011),-hk.y),M_WOOD);
  vec3 t=p-vec3(-1.36,0,4.15);
  u(cyl(t-vec3(0,.71,0),.018,.36,.012),M_TABLE);
  vec3 c=t-vec3(.12,.728,-.05);
  u(max(cyl(c-vec3(0,.045,0),.045,.042,.004),-cyl(c-vec3(0,.065,0),.06,.037,.002)),M_JAR);
  u(ell(c-vec3(0,.055,0),vec3(.011,.026,.011)),M_FLAME);
}

void plant(vec3 p, float s, float sd){
  p/=s; float b=length(p-vec3(0,.55,0))-.75; if(FAST&&b>.1){ u(b*s,M_LEAF); return; }
  float pot=cyl(p-vec3(0,.14,0),.14,.15-.04*(1.-clamp(p.y/.28,0.,1.)),.015);
  u(pot*.9*s,M_POT);
  for(int i=0;i<9;i++){
    float f=float(i), an=f*2.4+sd, el=.45+.75*h1(f+sd), L=.45+.35*h1(f+sd+9.);
    vec3 dir=vec3(cos(an)*cos(el),sin(el),sin(an)*cos(el));
    vec3 tip=vec3(0,.26,0)+dir*L;
    u(cap(p,vec3(0,.26,0),tip,.007)*s,M_LEAF);
    vec3 q=p-tip; vec3 side=normalize(cross(dir,vec3(0,1,0))); vec3 d2=normalize(dir*.6+vec3(0,-.55,0)); vec3 nn=cross(side,d2);
    vec3 l=vec3(dot(q,side),dot(q,d2)-.07,dot(q,nn)+2.*dot(q,side)*dot(q,side));
    u(ell(l,vec3(.085,.14,.008))*.6*s,M_LEAF);
  }
}

#ifdef BAKE
void group(int g, vec3 p){
  if(g==0){
  u(p.y,M_FLOOR);
  u(3.02-p.y,M_WALL);
  u(p.x+3.7,M_WALL); u(3.7-p.x,M_WALL); u(8.6-p.z,M_WALL);
  vec2 w=abs(p.xy-vec2(0,1.72))-vec2(1.62,1.02);
  float open=max(w.x,w.y);
  float wall=max(p.z,-open);
  wall=max(wall,-.2-p.z);
  u(wall,abs(p.x)>1.62?M_BRICK:M_PANEL);
  } else if(g==1){
  vec3 q=p-vec3(0,1.72,-.06);
    float fr=max(max(abs(q.x)-1.64,abs(q.y)-1.04),abs(q.z)-.05);
    float px=abs(abs(q.x)-.0); 
    float pane=1e9;
    float gx=q.x-1.08*clamp(round(q.x/1.08),-1.,1.);
    float o1=max(abs(gx)-.505,abs(q.y+.14)-.83), o2=max(abs(gx)-.505,abs(q.y-.86)-.115);
    fr=max(fr,-min(o1,o2)); u(fr,M_FRAME);
    u(box(p-vec3(0,.69,.12),vec3(1.78,.025,.2),.01),M_WOOD);
    u(box(p-vec3(0,2.8,.02),vec3(1.74,.06,.05),.01),M_FRAME);
    u(box(vec3(abs(p.x)-1.69,p.y-1.72,p.z-.02),vec3(.06,1.08,.04),.01),M_FRAME);
    float by=p.y-.715; 
    if(p.x>.95){
      float bx=p.x-1.22; float k=clamp(round(bx/.045),-4.,3.); float bh=.1+.035*h1(k+3.);
      u(box(vec3(bx-k*.045,by-bh,p.z-.14),vec3(.019,bh,.08),.004),M_BOOK);
      u(length(p-vec3(1.5,.79,.14))-.072,M_POT);
    }
  } else if(g==2){
  vec3 q=p-vec3(-2.75,0,.62);
    u(box(q-vec3(0,.5,0),vec3(.88,.5,.3),.01),M_TILE);
    u(box(q-vec3(0,1.02,0),vec3(.93,.025,.35),.01),M_WOOD);
    vec3 m=q-vec3(.12,1.045,-.02);
    if(!FAST||length(m-vec3(0,.2,0))<.75){
      float body=box(m-vec3(0,.3,-.04),vec3(.31,.1,.17),.03);
      body=min(body,box(m-vec3(0,.16,-.14),vec3(.3,.12,.08),.02));
      body=min(body,box(m-vec3(0,.03,.02),vec3(.31,.03,.2),.015));
      u(body,M_CHROME);
      vec3 g=vec3(abs(m.x)-.14,m.y,m.z);
      u(min(cyl(g-vec3(0,.18,.07),.03,.034,.005),cap(g,vec3(0,.165,.09),vec3(0,.15,.22),.012)),M_BLACK);
      mug(m-vec3(-.14,.06,.07),true); 
      float cx=clamp(round(m.x/.085),-3.,3.);
      u(min(cyl(m-vec3(cx*.085,.435,-.04),.03,.034,.008),cyl(m-vec3(clamp(cx,-2.,1.)*.085+.02,.49,-.04),.028,.033,.008)),M_MUG);
    } else u(length(m-vec3(0,.2,0))-.62,M_CHROME);
    u(max(length((q-vec3(.62,1.1,.05))*vec3(1,1.,1))-.14,-(q.y-1.06)),M_JAR);
    u(cyl(q-vec3(.62,1.055,.05),.012,.17,.005),M_PLATE);
  } else if(g==3){
  float sy=p.y<2.0?1.78:2.2;
    u(box(p-vec3(-2.75,sy,.13),vec3(.8,.018,.13),.005),M_WOOD);
    float jx=clamp(round((p.x+2.75)/.155),-4.,4.); float hh=h1(jx+sy*7.);
    vec3 jp=p-vec3(-2.75+jx*.155,sy+.018,.13);
    if(hh>.45) { u(cyl(jp-vec3(0,.08+.03*hh,0),.08+.03*hh,.052,.015),M_JAR); u(cyl(jp-vec3(0,.175+.06*hh,0),.012,.045,.004),M_WOOD); }
    else u(cyl(jp-vec3(0,.045,0),.045,.042,.008),M_MUG);
  } else if(g==4){
  vec3 q=p-vec3(2.78,0,.17);
    float cs=box(q-vec3(0,1.2,0),vec3(.84,1.2,.16),.01);
    float yy=q.y-.06; float k=clamp(round((yy-.21)/.42),0.,4.); float ly=yy-k*.42;
    float hol=box(vec3(q.x,ly-.2,q.z-.08),vec3(.8,.195,.2),.004);
    u(max(cs,-hol),M_WOOD);
    float n=clamp(round((q.x+.76)/.052),0.,29.); float hb=h1(n+k*31.);
    float gap=h1(floor(n/7.)+k*5.+2.);
    float bh=.115+.055*hb; float tilt=0.;
    if(gap>.25) u(box(vec3(q.x+.76-n*.052,ly-.005-bh,q.z+.01+.03*hb),vec3(.0225,bh,.1),.004)*.9,M_BOOK);
    else { vec3 v=vec3(q.x+.76-(floor(n/7.)*7.+3.)*.052,ly-.085,q.z); u(min(length(v*vec3(1,.9,1))-.075,cyl(v-vec3(0,.09,0),.04,.025,.01)),h1(k+n)>.5?M_POT:M_MUG); }
  } else if(g==5){
  plant(p-vec3(2.2,0,1.25),1.05,1.3);
  } else if(g==6){
  plant(p-vec3(-1.32,.715,.14),.42,4.1);
  } else if(g==7){
  plant(p-vec3(-2.95,0,2.1),.95,2.6);
  } else if(g==8){
  u(cyl(p-vec3(0,.006,1.75),.008,1.32,.004),M_RUG);
  vec3 t=p-vec3(0,0,1.75);
  u(cyl(t-vec3(0,.73,0),.018,.4,.012),M_TABLE);
  u(cyl(t-vec3(0,.36,0),.36,.028,.004),M_BLACK);
  u(smin(cyl(t-vec3(0,.02,0),.014,.22,.01),cyl(t-vec3(0,.07,0),.06,.03,.01),.06),M_BLACK);
  mug(ry(t-vec3(-.2,.748,.02),-.9),true);
  u(cyl(t-vec3(.24,.752,.0),.005,.075,.004),M_PLATE);
  { vec3 nb=ry(t-vec3(-.1,.752,.25),.35); u(box(nb,vec3(.085,.006,.06),.002),M_PAPER); u(box(nb+vec3(0,.004,0),vec3(.09,.004,.065),.002),M_SHOE+100.); u(cap(nb,vec3(-.03,.012,.03),vec3(.07,.012,-.01),.0045),M_YELLOW); }
  vec3 c=t-vec3(.1,.748,.2);
  u(cyl(c-vec3(0,.006,0),.006,.095,.004),M_PLATE);
  { vec3 q=ry(c-vec3(0,.034,0),.5); float an=q.x/.07; float rr=.027*(1.-.35*an*an); q.z+=.35*q.x*q.x/.07; float cr=length(q.yz)-rr-.0035*abs(sin(q.x*75.)); cr=max(cr,abs(q.x)-.075); u(cr*.6,M_CROISS); }
  vec3 cd=t-vec3(.02,.748,-.14);
  u(max(cyl(cd-vec3(0,.03,0),.03,.032,.004),-cyl(cd-vec3(0,.045,0),.04,.027,.002)),M_JAR);
  u(ell(cd-vec3(0,.045,0),vec3(.007,.018,.007)),M_FLAME);
  } else if(g==9){
  body(ry(p-vec3(-.7,0,1.75),-.36),0.);
  } else if(g==10){
  body(ry(p*vec3(-1,1,1)-vec3(-.7,0,1.75),-.36),1.);
  } else if(g==11){
  head(ry(p-vec3(-.7,0,1.75),-.36),0.);
  } else if(g==12){
  head(ry(p*vec3(-1,1,1)-vec3(-.7,0,1.75),-.36),1.);
  } else if(g==15){
  decor(p);
  } else if(g==16){
  vine(p-vec3(2.2,2.41,.26),.7);
  } else if(g==17){
  vine(p-vec3(-2.08,2.22,.18),2.9);
  } else if(g==13){
  float lx=clamp(round(p.x/1.25),-1.,1.);
  vec3 l=p-vec3(lx*1.25,2.16,1.6);
  if(!FAST||length(l)<.5||p.y>2.2){
    float dome=max(abs(length(l*vec3(1,1.05,1))-.17)-.006,-l.y-.02);
    u(dome,M_SHADE); u(cap(l,vec3(0,.16,0),vec3(0,.21,0),.022),M_SHADE); u(cap(l,vec3(0,.2,0),vec3(0,1.,0),.005),M_BLACK);
    u(length(l-vec3(0,.02,0))-.05,M_BULB);
  } else u(length(l)-.3,M_SHADE);
  } else if(g==14){
  float fx=clamp(round(p.x/.19),-8.,8.)*.19; float sag=2.58-.11*abs(sin((fx+1.71)*1.83));
    u(length(p-vec3(fx,sag-.03,.14))-.016,M_FAIRY);
    float s2=2.58-.11*abs(sin((p.x+1.71)*1.83)); if(abs(p.x)<1.66) u((length(vec2(p.y-s2,p.z-.14))-.004)*.8,M_BLACK);
  }
}
const int GROUPS=18;
void main(){
  vec3 p=ORG+(vec3(gl_FragCoord.xy-.5,float(layer))+.5)*CELL;
  float d[GROUPS]; float mn=1e9;
  for(int g=0;g<GROUPS;g++){ R=vec2(1e9,0.); group(g,p); d[g]=R.x; mn=min(mn,R.x); }
  int m=0; for(int g=0;g<GROUPS;g++) if(d[g]<=mn+CELL*1.9) m|=1<<g;
  outCell=vec4(mn,float(m),0,0);
}
#else
vec2 map(vec3 p, int m){
  R=vec2(1e9,0.);
  if((m&1)!=0){
  u(p.y,M_FLOOR);
  u(3.02-p.y,M_WALL);
  u(p.x+3.7,M_WALL); u(3.7-p.x,M_WALL); u(8.6-p.z,M_WALL);
  vec2 w=abs(p.xy-vec2(0,1.72))-vec2(1.62,1.02);
  float open=max(w.x,w.y);
  float wall=max(p.z,-open);
  wall=max(wall,-.2-p.z);
  u(wall,abs(p.x)>1.62?M_BRICK:M_PANEL);
  }
  if((m&2)!=0){
  vec3 q=p-vec3(0,1.72,-.06);
    float fr=max(max(abs(q.x)-1.64,abs(q.y)-1.04),abs(q.z)-.05);
    float px=abs(abs(q.x)-.0); 
    float pane=1e9;
    float gx=q.x-1.08*clamp(round(q.x/1.08),-1.,1.);
    float o1=max(abs(gx)-.505,abs(q.y+.14)-.83), o2=max(abs(gx)-.505,abs(q.y-.86)-.115);
    fr=max(fr,-min(o1,o2)); u(fr,M_FRAME);
    u(box(p-vec3(0,.69,.12),vec3(1.78,.025,.2),.01),M_WOOD);
    u(box(p-vec3(0,2.8,.02),vec3(1.74,.06,.05),.01),M_FRAME);
    u(box(vec3(abs(p.x)-1.69,p.y-1.72,p.z-.02),vec3(.06,1.08,.04),.01),M_FRAME);
    float by=p.y-.715; 
    if(p.x>.95){
      float bx=p.x-1.22; float k=clamp(round(bx/.045),-4.,3.); float bh=.1+.035*h1(k+3.);
      u(box(vec3(bx-k*.045,by-bh,p.z-.14),vec3(.019,bh,.08),.004),M_BOOK);
      u(length(p-vec3(1.5,.79,.14))-.072,M_POT);
    }
  }
  if((m&4)!=0){
  vec3 q=p-vec3(-2.75,0,.62);
    u(box(q-vec3(0,.5,0),vec3(.88,.5,.3),.01),M_TILE);
    u(box(q-vec3(0,1.02,0),vec3(.93,.025,.35),.01),M_WOOD);
    vec3 m=q-vec3(.12,1.045,-.02);
    if(!FAST||length(m-vec3(0,.2,0))<.75){
      float body=box(m-vec3(0,.3,-.04),vec3(.31,.1,.17),.03);
      body=min(body,box(m-vec3(0,.16,-.14),vec3(.3,.12,.08),.02));
      body=min(body,box(m-vec3(0,.03,.02),vec3(.31,.03,.2),.015));
      u(body,M_CHROME);
      vec3 g=vec3(abs(m.x)-.14,m.y,m.z);
      u(min(cyl(g-vec3(0,.18,.07),.03,.034,.005),cap(g,vec3(0,.165,.09),vec3(0,.15,.22),.012)),M_BLACK);
      mug(m-vec3(-.14,.06,.07),true); 
      float cx=clamp(round(m.x/.085),-3.,3.);
      u(min(cyl(m-vec3(cx*.085,.435,-.04),.03,.034,.008),cyl(m-vec3(clamp(cx,-2.,1.)*.085+.02,.49,-.04),.028,.033,.008)),M_MUG);
    } else u(length(m-vec3(0,.2,0))-.62,M_CHROME);
    u(max(length((q-vec3(.62,1.1,.05))*vec3(1,1.,1))-.14,-(q.y-1.06)),M_JAR);
    u(cyl(q-vec3(.62,1.055,.05),.012,.17,.005),M_PLATE);
  }
  if((m&8)!=0){
  float sy=p.y<2.0?1.78:2.2;
    u(box(p-vec3(-2.75,sy,.13),vec3(.8,.018,.13),.005),M_WOOD);
    float jx=clamp(round((p.x+2.75)/.155),-4.,4.); float hh=h1(jx+sy*7.);
    vec3 jp=p-vec3(-2.75+jx*.155,sy+.018,.13);
    if(hh>.45) { u(cyl(jp-vec3(0,.08+.03*hh,0),.08+.03*hh,.052,.015),M_JAR); u(cyl(jp-vec3(0,.175+.06*hh,0),.012,.045,.004),M_WOOD); }
    else u(cyl(jp-vec3(0,.045,0),.045,.042,.008),M_MUG);
  }
  if((m&16)!=0){
  vec3 q=p-vec3(2.78,0,.17);
    float cs=box(q-vec3(0,1.2,0),vec3(.84,1.2,.16),.01);
    float yy=q.y-.06; float k=clamp(round((yy-.21)/.42),0.,4.); float ly=yy-k*.42;
    float hol=box(vec3(q.x,ly-.2,q.z-.08),vec3(.8,.195,.2),.004);
    u(max(cs,-hol),M_WOOD);
    float n=clamp(round((q.x+.76)/.052),0.,29.); float hb=h1(n+k*31.);
    float gap=h1(floor(n/7.)+k*5.+2.);
    float bh=.115+.055*hb; float tilt=0.;
    if(gap>.25) u(box(vec3(q.x+.76-n*.052,ly-.005-bh,q.z+.01+.03*hb),vec3(.0225,bh,.1),.004)*.9,M_BOOK);
    else { vec3 v=vec3(q.x+.76-(floor(n/7.)*7.+3.)*.052,ly-.085,q.z); u(min(length(v*vec3(1,.9,1))-.075,cyl(v-vec3(0,.09,0),.04,.025,.01)),h1(k+n)>.5?M_POT:M_MUG); }
  }
  if((m&32)!=0){
  plant(p-vec3(2.2,0,1.25),1.05,1.3);
  }
  if((m&64)!=0){
  plant(p-vec3(-1.32,.715,.14),.42,4.1);
  }
  if((m&128)!=0){
  plant(p-vec3(-2.95,0,2.1),.95,2.6);
  }
  if((m&256)!=0){
  u(cyl(p-vec3(0,.006,1.75),.008,1.32,.004),M_RUG);
  vec3 t=p-vec3(0,0,1.75);
  u(cyl(t-vec3(0,.73,0),.018,.4,.012),M_TABLE);
  u(cyl(t-vec3(0,.36,0),.36,.028,.004),M_BLACK);
  u(smin(cyl(t-vec3(0,.02,0),.014,.22,.01),cyl(t-vec3(0,.07,0),.06,.03,.01),.06),M_BLACK);
  mug(ry(t-vec3(-.2,.748,.02),-.9),true);
  u(cyl(t-vec3(.24,.752,.0),.005,.075,.004),M_PLATE);
  { vec3 nb=ry(t-vec3(-.1,.752,.25),.35); u(box(nb,vec3(.085,.006,.06),.002),M_PAPER); u(box(nb+vec3(0,.004,0),vec3(.09,.004,.065),.002),M_SHOE+100.); u(cap(nb,vec3(-.03,.012,.03),vec3(.07,.012,-.01),.0045),M_YELLOW); }
  vec3 c=t-vec3(.1,.748,.2);
  u(cyl(c-vec3(0,.006,0),.006,.095,.004),M_PLATE);
  { vec3 q=ry(c-vec3(0,.034,0),.5); float an=q.x/.07; float rr=.027*(1.-.35*an*an); q.z+=.35*q.x*q.x/.07; float cr=length(q.yz)-rr-.0035*abs(sin(q.x*75.)); cr=max(cr,abs(q.x)-.075); u(cr*.6,M_CROISS); }
  vec3 cd=t-vec3(.02,.748,-.14);
  u(max(cyl(cd-vec3(0,.03,0),.03,.032,.004),-cyl(cd-vec3(0,.045,0),.04,.027,.002)),M_JAR);
  u(ell(cd-vec3(0,.045,0),vec3(.007,.018,.007)),M_FLAME);
  }
  if((m&512)!=0){
  body(ry(p-vec3(-.7,0,1.75),-.36),0.);
  }
  if((m&1024)!=0){
  body(ry(p*vec3(-1,1,1)-vec3(-.7,0,1.75),-.36),1.);
  }
  if((m&2048)!=0){
  head(ry(p-vec3(-.7,0,1.75),-.36),0.);
  }
  if((m&4096)!=0){
  head(ry(p*vec3(-1,1,1)-vec3(-.7,0,1.75),-.36),1.);
  }
  if((m&32768)!=0){
  decor(p);
  }
  if((m&65536)!=0){
  vine(p-vec3(2.2,2.41,.26),.7);
  }
  if((m&131072)!=0){
  vine(p-vec3(-2.08,2.22,.18),2.9);
  }
  if((m&8192)!=0){
  float lx=clamp(round(p.x/1.25),-1.,1.);
  vec3 l=p-vec3(lx*1.25,2.16,1.6);
  if(!FAST||length(l)<.5||p.y>2.2){
    float dome=max(abs(length(l*vec3(1,1.05,1))-.17)-.006,-l.y-.02);
    u(dome,M_SHADE); u(cap(l,vec3(0,.16,0),vec3(0,.21,0),.022),M_SHADE); u(cap(l,vec3(0,.2,0),vec3(0,1.,0),.005),M_BLACK);
    u(length(l-vec3(0,.02,0))-.05,M_BULB);
  } else u(length(l)-.3,M_SHADE);
  }
  if((m&16384)!=0){
  float fx=clamp(round(p.x/.19),-8.,8.)*.19; float sag=2.58-.11*abs(sin((fx+1.71)*1.83));
    u(length(p-vec3(fx,sag-.03,.14))-.016,M_FAIRY);
    float s2=2.58-.11*abs(sin((p.x+1.71)*1.83)); if(abs(p.x)<1.66) u((length(vec2(p.y-s2,p.z-.14))-.004)*.8,M_BLACK);
  }
  return R;
}

vec2 cell(vec3 p){ return texelFetch(grid,clamp(ivec3((p-ORG)/CELL),ivec3(0),textureSize(grid,0)-1),0).xy; }
vec2 near(vec3 p){ vec2 c=cell(p); if(c.x>CELL*2.5) return vec2(c.x-CELL*.9,-9.); vec2 h=map(p,int(c.y)); return vec2(min(h.x,max(c.x,0.)+CELL),h.y); }
vec3 nor(vec3 p){ int m=int(cell(p).y); vec2 e=vec2(.0006,-.0006); return normalize(e.xyy*map(p+e.xyy,m).x+e.yyx*map(p+e.yyx,m).x+e.yxy*map(p+e.yxy,m).x+e.xxx*map(p+e.xxx,m).x); }

bool outside(vec3 p){ return p.z<-.14&&abs(p.x)<1.62&&abs(p.y-1.72)<1.02; }

float trace(vec3 o, vec3 d, float mx, out float id){
  float t=0.; id=0.;
  for(int i=0;i<220;i++){
    vec3 p=o+d*t; if(outside(p)){ id=-1.; return t; }
    vec2 h=near(p); if(h.x<.0004+.00015*t){ id=h.y; return t; }
    t+=h.x*.92; if(t>mx) return mx;
  }
  return t;
}
bool seen(vec3 o, vec3 d, float mx){
  float t=.004;
  for(int i=0;i<110;i++){ float h=near(o+d*t).x; if(h<.0004) return false; t+=h*.95; if(t>=mx) return true; }
  return false;
}

vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
vec4 wood(vec2 q){
  q=mat2(.7071,-.7071,.7071,.7071)*q/.085; vec2 c=floor(q); float k=mod(c.x-c.y,10.);
  return k<5.?vec4(q.x-c.x+k,q.y-c.y,c.x-k,c.y):vec4(q.y-c.y+9.-k,q.x-c.x,c.x+400.,c.y-9.+k);
}
float groove(float f, float w){ return smoothstep(0.,w,min(f,1.-f)); }
float bump(float id, vec3 p){
  if(id==M_BRICK){ float r=floor(p.y/.085); vec2 f=fract(vec2(p.x/.24+.5*mod(r,2.),p.y/.085)); return .0045*groove(f.x,.07)*groove(f.y,.19)+.0022*noise(p.xy*70.)+.0014*noise(p.xy*190.); }
  if(id==M_TILE){ vec2 f=fract(p.xy/vec2(.075,.15)); return .0016*groove(f.x,.1)*groove(f.y,.05)+.0009*noise(p.xy*34.); }
  if(id==M_FLOOR){ vec4 w=wood(p.xz); return .0007*groove(w.y,.05)*smoothstep(0.,.06,min(w.x,5.-w.x))+.0001*noise(vec2(w.x*5.,w.y*60.)); }
  if(id==M_BLUE||id==M_ROSE){ float v=p.y*150.; return .0016*abs(sin(p.x*105.+p.z*70.+.9*sin(v)))+.0007*sin(v*1.); }
  if(id==M_PANEL){ return .003*groove(fract(p.x/.27),.05); }
  if(id==M_RUG) return .002*noise(p.xz*160.);
  return 0.;
}
vec3 relief(float id, vec3 p, vec3 n){
  float h=bump(id,p); if(h==0.) return n;
  vec2 e=vec2(.0008,0.); vec3 g=vec3(bump(id,p+e.xyy)-h,bump(id,p+e.yxy)-h,bump(id,p+e.yyx)-h)/e.x;
  if(id==M_TILE){ vec2 c=floor(p.xy/vec2(.075,.15)); g.xy+=(vec2(h2(c),h2(c+7.))-.5)*.09; }
  return normalize(n-(g-n*dot(g,n)));
}
vec3 mat(float id, vec3 p, vec3 n, out float spec, out float rough){
  spec=0.; rough=1.;
  if(id==M_FLOOR){ vec4 w=wood(p.xz); float g=noise(vec2(w.x*2.2+w.z*7.,w.y*22.+w.w*3.))*.6+noise(vec2(w.x*5.,w.y*60.))*.4; float k=h2(w.zw);
    vec3 c=mix(lin(vec3(.56,.38,.25)),lin(vec3(.38,.24,.15)),k)*(.7+.55*g);
    if(w.y<.025||w.y>.975||w.x<.02||w.x>4.98) c*=.35; spec=.08; rough=.2+.12*g; return c; }
  if(id==M_WALL) return lin(vec3(.62,.53,.44));
  if(id==M_PANEL){ float s=fract(p.x/.27); vec3 c=lin(vec3(.2,.3,.26)); if(s<.03) c*=.45; spec=.03; rough=.35; return c; }
  if(id==M_BRICK){ float r=floor(p.y/.085); vec2 q=vec2(p.x/.24+.5*mod(r,2.),p.y/.085); vec2 f=fract(q); float b=h2(floor(q));
    if(f.x<.045||f.y<.12) return lin(vec3(.55,.48,.42))*.75; return mix(lin(vec3(.54,.36,.29)),lin(vec3(.42,.27,.23)),b)*(.75+.4*noise(p.xy*50.)); }
  if(id==M_FRAME){ spec=.04; rough=.3; return lin(vec3(.16,.2,.19)); }
  if(id==M_WOOD){ float g=noise(vec2(p.x*6.+p.y*5.,p.z*60.+p.y*50.)); spec=.05; rough=.3; return mix(lin(vec3(.5,.32,.2)),lin(vec3(.36,.21,.13)),g); }
  if(id==M_TABLE){ float g=noise(vec2(p.x*5.,p.z*55.))*.6+noise(vec2(p.x*12.,p.z*130.))*.4; spec=.1; rough=.14; return mix(lin(vec3(.62,.42,.27)),lin(vec3(.42,.25,.15)),g); }
  if(id==M_SHADE){ spec=.06; rough=.2; return n.y<-.1?lin(vec3(.95,.9,.8)):lin(vec3(.15,.3,.27)); }
  if(id==M_SKIN) return lin(vec3(.78,.56,.42));
  if(id==M_SKIN2) return lin(vec3(.82,.6,.46));
  if(id==M_HAIR){ spec=.05; rough=.35; return lin(vec3(.13,.1,.09)); }
  if(id==M_HAIR2){ spec=.08; rough=.3; return lin(vec3(.2,.12,.09)); }
  if(id==M_BLUE) return lin(vec3(.27,.4,.64))*(.85+.3*noise(p.xy*230.));
  if(id==M_JEAN) return lin(vec3(.25,.32,.46))*(.78+.4*noise(p.xy*vec2(300.,120.)));
  if(id==M_SHOE) return p.y<.02?lin(vec3(.9)):lin(vec3(.85,.83,.78));
  if(id==M_ROSE) return lin(vec3(.82,.42,.42))*(.85+.3*noise(p.xy*230.));
  if(id==M_SKIRT) return lin(vec3(.23,.2,.25))*(.8+.4*noise(p.xy*120.));
  if(id==M_BOOT){ spec=.06; rough=.3; return lin(vec3(.28,.16,.12)); }
  if(id==M_MUG||id==M_PLATE){ spec=.06; rough=.1; return lin(vec3(.92,.89,.82)); }
  if(id==M_COFFEE){ spec=.05; rough=.05; return lin(vec3(.6,.4,.25)); }
  if(id==M_CHROME){ spec=.75; rough=.16; return lin(vec3(.75,.74,.72)); }
  if(id==M_BOOK){ float k=p.x<1.7?floor((p.x-1.22)/.045+.5):floor((p.x-2.02)/.052+.5)+floor(p.y/.42)*37.; float a=h1(k),b=h1(k+50.); vec3 c=a<.22?vec3(.68,.3,.22):a<.4?vec3(.2,.35,.42):a<.55?vec3(.86,.76,.58):a<.7?vec3(.28,.4,.3):a<.85?vec3(.82,.58,.24):vec3(.3,.24,.34); return lin(c*(.75+.3*b)); }
  if(id==M_LEAF){ spec=.05; rough=.3; return mix(lin(vec3(.24,.45,.26)),lin(vec3(.36,.52,.27)),noise(p.xy*9.)); }
  if(id==M_POT) return lin(vec3(.72,.42,.3));
  if(id==M_BLACK){ spec=.06; rough=.25; return lin(vec3(.12,.12,.12)); }
  if(id==M_CROISS) return mix(lin(vec3(.85,.56,.25)),lin(vec3(.62,.33,.12)),smoothstep(.0,.02,p.y-.785));
  if(id==M_EYE){ spec=.08; rough=.05; return lin(vec3(.08,.06,.05)); }
  if(id==M_LIP) return lin(vec3(.4,.17,.15));
  if(id==M_BOARD){ vec3 q=boardAt(p); vec2 t=q.xy/vec2(.38,.6)+.5; float c=texture(board,t).r; return mix(lin(vec3(.13,.15,.145)),lin(vec3(.95,.93,.87)),c*.95)+.012*noise(p.xy*30.); }
  if(id==M_PAPER) return lin(vec3(.93,.9,.82))*(abs(fract(p.z*62.)-.5)<.07?.75:1.);
  if(id==M_SHOE+100.) return lin(vec3(.25,.32,.42));
  if(id==M_YELLOW){ spec=.05; rough=.25; return lin(vec3(.93,.68,.2)); }
  if(id==M_GLINT) return vec3(2.6);
  if(id==M_VINE) return lin(vec3(.3,.42,.22));
  if(id==M_LIP+100.) return lin(vec3(.86,.5,.4));
  if(id==M_PINK) return lin(vec3(.93,.55,.55));
  if(id==M_RUG){ float r=length(p.xz-vec2(0,1.75)); float s=step(.5,fract(r*5.5)); return mix(lin(vec3(.68,.5,.38)),lin(vec3(.5,.24,.2)),s*step(.5,r))*(.7+.5*noise(p.xz*90.)); }
  if(id==M_JAR){ spec=.1; rough=.06; float k=h1(floor(p.x/.155)); return mix(lin(vec3(.45,.3,.2)),lin(vec3(.75,.62,.42)),k); }
  if(id==M_TILE){ vec2 f=fract(p.xy/vec2(.075,.15)); spec=.07; rough=.12; return f.x<.05||f.y<.03?lin(vec3(.6,.55,.5)):lin(vec3(.2,.36,.33)); }
  return lin(vec3(.9,.7,.3));
}

vec3 cosdir(vec3 n){ float a=6.2831853*rnd(), z=2.*rnd()-1.; vec3 s=vec3(sqrt(1.-z*z)*vec2(cos(a),sin(a)),z); return normalize(n+s*.999); }

const vec3 WARM=vec3(1.,.67,.4);
void lamp(int i, out vec3 c, out vec3 e, out float r){
  r=.05;
  if(i<3){ c=vec3(float(i-1)*1.25,2.18,1.6); e=WARM*(i==1?4.6:3.6); }
  else if(i==3){ c=vec3(.02,.8,1.61); e=vec3(1.,.5,.2)*.13; r=.01; }
  else if(i==4){ c=vec3(-2.6,1.72,.34); e=WARM*.9; r=.03; }
  else if(i==5){ c=vec3(2.75,2.62,.75); e=WARM*1.5; }
  else if(i==6){ c=vec3(-1.24,.79,4.1); e=vec3(1.,.5,.2)*.16; r=.012; }
  else { c=vec3(.4,2.75,5.6); e=vec3(1.,.68,.42)*4.2; r=.35; }
}

uniform bool lines;
void main(){
  seed=uint(gl_FragCoord.x)*1973u+uint(gl_FragCoord.y)*9277u+uint(frame)*26699u+1u; rnd(); rnd();
  vec2 j=vec2(rnd()+rnd(),rnd()+rnd())*.75-.25; if(lines) j=vec2(.5);
  vec2 uv=((gl_FragCoord.xy-.5+j)-.5*res)/res.y;
  vec3 ro=vec3(0.,1.5,7.4), ta=vec3(0.,1.2,0.);
  vec3 f=normalize(ta-ro), rt=normalize(cross(f,vec3(0,1,0))), up=cross(rt,f);
  float zoom=2.14;
  vec3 rd=normalize(f*zoom+rt*uv.x+up*uv.y);
  float ft=5.55/dot(rd,f); vec3 fp=ro+rd*ft; float la=6.2831853*rnd(), lr=lines?0.:.022*sqrt(rnd());
  ro+=(rt*cos(la)+up*sin(la))*lr; rd=normalize(fp-ro);
  vec3 L=vec3(0),D=vec3(0),pL=vec3(0),pD=vec3(0),T=vec3(1); float alpha=1.; bool sp=true; vec3 A=vec3(1),N=vec3(0); float Z=20.;
  for(int b=0;b<4;b++){
    float id; float t=trace(ro,rd,20.,id); vec3 p=ro+rd*t;
    if(id==-1.){ if(b==0) alpha=0.; else if(sp) D+=T*vec3(.85,.95,1.1)*mix(.5,1.3,clamp(p.y-.7,0.,2.)/2.); break; }
    if(id==0.) break;
    if(lines&&(id==M_BULB||id==M_FLAME||id==M_FAIRY)){ N=nor(p); Z=t; L=vec3(id); break; }
    if(id==M_BULB){ if(sp) L+=b==0?T*WARM*14.:min(T*WARM*14.,vec3(1.2)); break; }
    if(id==M_FLAME){ if(sp) L+=T*vec3(1.,.62,.25)*9.; break; }
    if(id==M_FAIRY){ if(sp) L+=T*vec3(1.,.72,.38)*7.; break; }
    vec3 n=nor(p); if(dot(n,rd)>0.) n=-n;
    float s,r; vec3 a=mat(id,p,n,s,r);
    n=relief(id,p,n); if(dot(n,rd)>0.) n=normalize(n-1.02*rd*dot(n,rd));
    if(b==0){ A=a; N=n; Z=t; if(lines){ N=nor(p); L=vec3(id); D=p; break; } }
    vec3 q=p+n*.002;
    float fre=s>0.?s+(1.-s)*.6*pow(1.-max(dot(n,-rd),0.),5.):0.;
    if(rnd()<fre){ if(id==M_CHROME) T*=a; vec3 m=reflect(rd,n); rd=normalize(m+r*r*2.*(cosdir(m)-m*.0)*.5); if(dot(rd,n)<=0.) break; ro=q; sp=true; continue; }
    T*=a; sp=false;
    { int i=min(int(rnd()*8.),7); vec3 c,e; float lr2; lamp(i,c,e,lr2);
      vec3 o=c+normalize(vec3(rnd(),rnd(),rnd())-.5)*lr2; vec3 l=o-q; float d2=dot(l,l),dl=sqrt(d2); l/=dl; float nl=dot(n,l);
      if(nl>0.&&seen(q,l,dl-(i<3?.085:.03))) L+=T*e*8.*nl/(d2+.02); }
    { vec3 o=vec3((rnd()*2.-1.)*1.6,.72+rnd()*2.,-.02); vec3 l=o-q; float d2=dot(l,l),dl=sqrt(d2); l/=dl; float nl=dot(n,l), ln=-l.z;
      if(nl>0.&&ln>0.&&seen(q,l,dl-.01)) D+=T*vec3(.85,.95,1.1)*mix(.5,1.3,(o.y-.7)/2.)*nl*ln*6.4/(3.1416*max(d2,.03)); }
    if(b>0){ L=pL+min(L-pL,vec3(1.2)); D=pD+min(D-pD,vec3(1.2)); } pL=L; pD=D;
    ro=q; rd=cosdir(n);
    if(b>1){ float k=max(T.x,max(T.y,T.z)); if(rnd()>k) break; T/=k; }
  }
  if(!lines){ L=min(L,vec3(12.)); D=min(D,vec3(12.)); }
  if(any(isnan(L))||any(isinf(L))) L=vec3(0); if(any(isnan(D))||any(isinf(D))) D=vec3(0);
  ivec2 c=ivec2(gl_FragCoord.xy);
  outLamp=texelFetch(prevLamp,c,0)+vec4(L,alpha);
  outDay=texelFetch(prevDay,c,0)+vec4(D,1.);
  outAlb=texelFetch(prevAlb,c,0)+vec4(A,1.);
  outGeo=texelFetch(prevGeo,c,0)+vec4(N,Z);
}
#endif
