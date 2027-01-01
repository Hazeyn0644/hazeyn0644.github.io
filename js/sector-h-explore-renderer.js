/* BM6: original two-deck facility geometry and WebGL camera. No imported game assets. */
(function(){
  'use strict';
  const V='attribute vec3 aPos;attribute vec3 aColor;attribute vec3 aNormal;attribute float aMat;uniform mat4 uVP;uniform vec3 uOffset;uniform vec2 uSpin;uniform float uAxis;varying vec3 p,c,n;varying float mat,depth;void main(){vec3 q=aPos;vec3 r=aNormal;mat2 m=mat2(uSpin.x,uSpin.y,-uSpin.y,uSpin.x);if(uAxis>.5&&uAxis<1.5){q.xy=m*q.xy;r.xy=m*r.xy;}else if(uAxis>1.5){q.xz=m*q.xz;r.xz=m*r.xz;}p=q+uOffset;c=aColor;n=r;mat=aMat;gl_Position=uVP*vec4(p,1.0);depth=gl_Position.w;}';
  const F=[
    '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nvarying vec3 p,c,n;varying float mat,depth;uniform vec3 eye;uniform float tick,relay,panelFound,facility,shiftSealed;uniform vec3 scopeSettings;',
    window.SectorHMaterials.source,
    'void main(){vec3 normal=normalize(n);float grain=hSurface(p,normal,mat,depth);',
    'float deck=p.y>5.85?6.0:0.0;float origin=p.z<12.0?3.0:(deck>0.0?17.0:15.0);float z=origin+floor((p.z-origin)/5.0+.5)*5.0;vec3 lp=vec3(0.0,deck+4.4,z)-p;if(p.x<-5.6){float lx=-9.0+floor((p.x+9.0)/5.0+.5)*5.0;lp=vec3(lx,deck+4.4,20.8)-p;}',
    'float ceiling=max(dot(normal,normalize(lp)),0.0)*1.35/(1.0+.085*dot(lp,lp));',
    'vec3 ep=eye-p;float local=max(dot(normal,normalize(ep)),0.0)*.18/(1.0+.025*dot(ep,ep));',
    'vec3 lamp=mix(vec3(1.08,.93,.73),vec3(.75,1.06,1.02),smoothstep(4.0,12.0,p.z));vec3 ambient=vec3(.45,.49,.45);vec3 signal=vec3(.55,.88,.57);vec3 fogTint=vec3(.075,.10,.082);',
    'if(facility==1.0){lamp=vec3(1.45,.61,.32);ambient=vec3(.42,.31,.26);signal=vec3(1.0,.47,.16);fogTint=vec3(.14,.083,.065);}',
    'else if(facility==2.0){lamp=vec3(.65,1.02,1.30);ambient=vec3(.33,.45,.49);signal=vec3(.39,.91,1.0);fogTint=vec3(.065,.12,.15);}',
    'else if(facility==3.0){lamp*=vec3(1.12,1.12,.83);ambient=vec3(.51,.54,.43);signal=vec3(.81,1.0,.50);}',
    'else if(facility==4.0){if(deck>0.0){lamp=vec3(.57,1.02,1.39);ambient=vec3(.34,.45,.54);signal=vec3(.38,.78,1.0);fogTint=vec3(.065,.105,.17);}}',
    // BM16 — location-specific warm/cool lighting and gentle equipment spill.
    'vec3 roomLamp=vec3(1.0);vec3 panel=vec3(-2.75,2.58,11.55);if(p.x<-5.6){roomLamp=deck>0.0?vec3(.78,.97,1.13):vec3(1.15,1.05,.85);panel=vec3(-15.57,deck+3.23,25.68);}else if(deck>0.0){roomLamp=p.z<14.0?vec3(.98,1.04,.84):vec3(.82,1.05,1.07);panel=p.z<14.0?vec3(2.70,8.71,.54):vec3(-3.25,8.65,14.54);}else if(p.z>12.0){roomLamp=vec3(.86,1.08,1.02);panel=vec3(3.65,2.62,31.51);}',
    'if(facility==0.0||facility==3.0||facility==4.0&&deck<1.0){lamp*=roomLamp;ambient*=mix(vec3(1.0),roomLamp,.24);}',
    'vec3 pl=panel-p;float panelSpill=max(dot(normal,normalize(pl)),0.0)*.29/(1.0+.5*dot(pl,pl));vec3 light=ambient+ceiling*lamp+local+signal*panelSpill;',
    'vec3 color=c*grain*light+lamp*hReflect(normal,lp,eye-p,mat);',
    'if(mat>2.5){color=c*(mat>4.5?mix(.38,1.12,relay):mat>3.5?.81+.19*sin(tick*1.5+p.z*.3):1.12);}',
    'if(mat>5.5&&mat<6.5){color=c*(.78+.22*sin(tick*.8+p.x*.4));}',
    'if(mat>6.5&&mat<7.5){color=mix(vec3(.99,.64,.22),vec3(.41,.91,.55),panelFound);}',
    'if(mat>7.5&&mat<9.5){color=signal*(mat<8.5?(facility==1.0?.94+.06*sin(tick*.6):.95):.78);}',
    'if(mat>9.5){color=mix(vec3(.98,.93,.72),signal,facility==1.0?.76:facility==2.0?.66:facility==4.0&&deck>0.0?.62:.14);}',
    'if(mat>10.5&&mat<11.5){float u=clamp(.5-(p.x+12.1)/1.22,0.0,1.0);float v=(p.y-2.04)/.72;float s=scopeSettings.z+scopeSettings.y*sin(u*6.2831853*scopeSettings.x);float trace=1.0-smoothstep(.018,.035,abs(v-s*.10));float gx=1.0-smoothstep(.02,.07,abs(fract(u*8.0)-.5));float gy=1.0-smoothstep(.02,.07,abs(fract((v+.5)*6.0)-.5));color=vec3(.035,.11,.075)+max(gx,gy)*vec3(.065,.11,.07)+vec3(.45,.85,.29)*trace*.9;}',
    'if(mat>11.5&&mat<12.5){float row=fract(p.y*9.0);float col=fract(p.x*2.9);float scan=1.0-smoothstep(.012,.12,abs(fract(p.y*.84-tick*.20)-.50));float glyph=step(.44,row)*step(col,.75)*(.56+.40*step(fract(p.x*1.41+p.y*3.3),.45));color=vec3(.035,.085,.058)+signal*(glyph*.47+scan*.15);}',
    'if(mat>12.5&&mat<13.5){color=mix(vec3(.96,.64,.22),vec3(.52,1.0,.43),shiftSealed);}',
    'vec3 beacon=vec3(3.6,3.85,23.5)-p;float amber=max(dot(normal,normalize(beacon)),0.0)*(.14+.055*sin(tick*.8))/(1.0+.20*dot(beacon,beacon));',
    'if(mat<2.5)color+=c*vec3(1.0,.56,.17)*amber;',
    'float fog=clamp((depth-10.0)/48.0,0.0,.82);gl_FragColor=vec4(mix(color,fogTint,fog),1.0);}'
  ].join('\n');
  const P={wall:[.65,.62,.49],wall2:[.44,.52,.48],floor:[.51,.52,.45],steel:[.49,.55,.50],dark:[.21,.26,.22],black:[.10,.14,.12],roof:[.39,.44,.39],amber:[.94,.56,.19],cream:[.98,.91,.69],red:[.89,.28,.17],green:[.47,.88,.58],teal:[.28,.66,.62],off:[.32,.39,.31],paper:[.94,.87,.67]};
  function mesh(){
    const v=[];
    function quad(a,b,c,d,col,n,mat=0){for(const q of [a,b,c,a,c,d])v.push(...q,...col,...n,mat);}
    function box(x,y,z,w,h,d,col,mat=0){const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,s=z-d/2,f=z+d/2,A=[l,b,s],B=[r,b,s],C=[r,t,s],D=[l,t,s],E=[l,b,f],F=[r,b,f],G=[r,t,f],H=[l,t,f];quad(A,B,C,D,col,[0,0,-1],mat);quad(F,E,H,G,col,[0,0,1],mat);quad(E,A,D,H,col,[-1,0,0],mat);quad(B,F,G,C,col,[1,0,0],mat);quad(D,C,G,H,col,[0,1,0],mat);quad(E,F,B,A,col,[0,-1,0],mat);}
    function cylinder(x,y,z,r,h,col,mat=1,N=10){for(let i=0;i<N;i++){const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N,m=(a+b)/2,A=[x+r*Math.cos(a),y-h/2,z+r*Math.sin(a)],B=[x+r*Math.cos(b),y-h/2,z+r*Math.sin(b)],C=[B[0],y+h/2,B[2]],D=[A[0],y+h/2,A[2]];quad(A,B,C,D,col,[Math.cos(m),0,Math.sin(m)],mat);quad([x,y+h/2,z],D,C,C,col,[0,1,0],mat);quad([x,y-h/2,z],B,A,A,col,[0,-1,0],mat);}}
    return {box,quad,cylinder,finish:()=>new Float32Array(v)};
  }
  const glyph={A:'01110/10001/10001/11111/10001/10001/10001',B:'11110/10001/10001/11110/10001/10001/11110',C:'01111/10000/10000/10000/10000/10000/01111',D:'11110/10001/10001/10001/10001/10001/11110',E:'11111/10000/10000/11110/10000/10000/11111',F:'11111/10000/10000/11110/10000/10000/10000',G:'01111/10000/10000/10111/10001/10001/01111',H:'10001/10001/10001/11111/10001/10001/10001',I:'11111/00100/00100/00100/00100/00100/11111',K:'10001/10010/10100/11000/10100/10010/10001',L:'10000/10000/10000/10000/10000/10000/11111',M:'10001/11011/10101/10101/10001/10001/10001',N:'10001/11001/10101/10011/10001/10001/10001',O:'01110/10001/10001/10001/10001/10001/01110',P:'11110/10001/10001/11110/10000/10000/10000',R:'11110/10001/10001/11110/10100/10010/10001',S:'01111/10000/10000/01110/00001/00001/11110',T:'11111/00100/00100/00100/00100/00100/00100',U:'10001/10001/10001/10001/10001/10001/01110',V:'10001/10001/10001/10001/10001/01010/00100',Y:'10001/10001/01010/00100/00100/00100/00100','0':'01110/10001/10011/10101/11001/10001/01110','1':'00100/01100/00100/00100/00100/00100/01110','2':'01110/10001/00001/00010/00100/01000/11111','4':'00010/00110/01010/10010/11111/00010/00010','6':'01110/10000/10000/11110/10001/10001/01110','9':'01110/10001/10001/01111/00001/00001/01110','7':'11111/00001/00010/00100/01000/01000/01000','8':'01110/10001/10001/01110/10001/10001/01110','-':'00000/00000/00000/11111/00000/00000/00000'};
  function sign(b,text,x,y,z,s,side){
    const w=text.length*6*s+s*2;
    b.box(x,y,z,w,s*9,.11,P.dark,1);b.box(x,y+s*4.25,z+side*.071,w,.025,.025,P.amber,3);
    [...text].forEach((ch,i)=>{const font=glyph[ch];if(!font)return;font.split('/').forEach((row,j)=>[...row].forEach((bit,k)=>{if(bit==='1')b.box(x+side*((i*6+k+.5)*s-(text.length*6-1)*s/2),y+(3-j)*s,z+side*.069,s*.91,s*.91,.012,P.paper,3);}));});
  }
  // Service terminals are deliberately placed away from the main inspection points.
  const TERMINALS=[
    {key:'dock',pos:[-3.91,1.94,5.2],yaw:-Math.PI/2,bearing:90},
    {key:'hall',pos:[5.72,1.94,19],yaw:Math.PI/2,bearing:270},
    {key:'gallery',pos:[-1.98,7.95,31.58],yaw:Math.PI,bearing:0},
    {key:'vault',pos:[2.54,8.72,6.8],yaw:Math.PI/2,bearing:270}
  ];
  const CAMERAS=[
    {code:'CAM M-04',eye:[4.7,4.02,28.7],yaw:2.64,pitch:-.25,phase:0},
    {code:'CAM D-01',eye:[3.5,3.81,10.4],yaw:2.54,pitch:-.30,phase:1.9}
  ];
  function cameraYaw(index,time){const c=CAMERAS[index];return c.yaw+Math.sin(time*.36+c.phase)*.23;}
  function world(){
    const b=mesh(),B=b.box,C=b.cylinder;
    function wallEnd(z,half,base,opening){
      if(!opening){B(0,base+2.45,z,half*2,4.9,.27,P.wall,0);return;}
      const w=(half*2-3.1)/2;
      if(w>0){B(-(3.1+w)/2,base+2.45,z,w,4.9,.30,P.wall,0);B((3.1+w)/2,base+2.45,z,w,4.9,.30,P.wall,0);}
      B(0,base+4.06,z,3.1,1.68,.28,P.dark,1);
      [-1,1].forEach(i=>{B(i*1.58,base+1.62,z,.2,3.24,.50,P.steel,1);B(i*1.59,base+2.85,z-.27,.16,.21,.04,P.amber,3);B(i*1.59,base+2.85,z+.27,.16,.21,.04,P.amber,3);});
      B(0,base+3.3,z,3.4,.2,.50,P.steel,1);
    }
    const WEST_Z=20.8;
    function sideOpening(x,start,end,base,color){
      const lo=WEST_Z-1.55,hi=WEST_Z+1.55;
      if(lo>start)B(x,base+2.45,(start+lo)/2,.28,4.9,lo-start,color);
      if(end>hi)B(x,base+2.45,(hi+end)/2,.28,4.9,end-hi,color);
      B(x,base+4.08,WEST_Z,.30,1.64,3.1,P.dark,1);
      for(const side of [-1,1]){
        B(x,base+1.62,WEST_Z+side*1.59,.46,3.24,.20,P.steel,1);
        B(x+.25,base+2.8,WEST_Z+side*1.59,.04,.21,.15,P.green,8);
        B(x-.25,base+2.8,WEST_Z+side*1.59,.04,.21,.15,P.green,8);
      }
      B(x,base+3.31,WEST_Z,.50,.20,3.42,P.steel,1);
    }
    function room(start,end,half,base,color,west=false){
      const mid=(start+end)/2,d=end-start;
      B(0,base-.17,mid,half*2,.34,d,P.floor);B(0,base+4.95,mid,half*2,.24,d,P.roof);
      for(const s of [-1,1]){
        const open=west&&s===-1;
        if(open)sideOpening(-half-.14,start,end,base,color);else B(s*(half+.14),base+2.45,mid,.28,4.9,d,color);
        const segments=open?[[start,WEST_Z-1.65],[WEST_Z+1.65,end]]:[[start,end]];
        for(const [a,c] of segments){B(s*(half-.08),base+.2,(a+c)/2,.13,.33,c-a,P.dark,1);B(s*(half-.08),base+1.02,(a+c)/2,.12,.16,c-a,P.amber,2);}
        B(s*(half-.26),base+4.22,mid,.30,.31,d,P.teal,1);
        for(let z=start+2;z<end;z+=4){
          if(open&&Math.abs(z-WEST_Z)<3.0)continue;
          B(s*(half-.18),base+2.42,z,.34,4.8,.36,P.steel,1);B(s*(half-.26),base+4.22,z,.44,.45,.22,P.dark,1);B(s*(half-.24),base+3.60,z,.24,.19,.54,P.dark,1);B(s*(half-.38),base+3.60,z,.075,.11,.43,P.green,8);
          B(s*(half-.045),base+2.1,z+1.2,.09,.74,1.08,P.dark,1);
          for(let k=0;k<6;k++)B(s*(half-.105),base+1.81+k*.11,z+1.2,.035,.04,.91,P.steel,1);
          for(const y of [-.30,.30])for(const dz of [-.46,.46])B(s*(half-.108),base+2.1+y,z+1.2+dz,.035,.05,.05,P.cream,1);
        }
      }
      for(let z=start+3;z<end;z+=5){B(0,base+4.65,z,half*2-.2,.16,.32,P.steel,1);B(0,base+4.48,z,1.42,.13,.64,P.dark,1);B(0,base+4.38,z,1.2,.06,.45,P.cream,10);}
      for(const s of [-1,1])B(s*1.49,base+.025,mid,.07,.02,d,P.amber,2);
    }
    room(0,12,4.2,0,P.wall);room(12,32,6.0,0,P.wall2,true);
    wallEnd(0,4.2,0,false);wallEnd(12,6,0,true);wallEnd(32,6,0,true);
    sign(b,'H-17',0,3.93,11.77,.095,-1);sign(b,'LIFT 01',0,4.07,31.76,.08,-1);
    // Reception lockers, visitor terminal and original relay racks.
    for(let i=0;i<3;i++){let z=2.0+i*2.4;B(3.34,1.25,z,1.15,2.5,1.75,P.steel,1);B(2.72,1.32,z,0.07,2.1,1.45,P.dark,1);B(2.67,1.8,z,.05,.38,.92,P.teal,3);for(let j=0;j<5;j++)B(2.66,.7+j*.15,z,.04,.035,1.0,P.steel,1);}
    B(-3.0,.6,8.0,1.65,1.2,3.2,P.dark,1);B(-3.0,1.25,8.0,1.82,.18,3.35,P.steel,1);B(-3.31,1.75,8.15,.85,.79,1.24,P.dark,1);B(-2.86,1.76,8.15,.04,.56,.94,P.black,3);for(let i=0;i<9;i++)B(-2.83,1.58+i*.041,8.15,.015,.018,.73*(i%3===0?.56:1),P.green,3);
    for(let i=0;i<6;i++)B(-2.14,1.36,7.1+i*.29,.12,.04,.14,i%3===0?P.amber:P.paper,2);
    // Machine hall: four coolant towers, cable risers, bolted feet and gauges.
    for(const s of [-1,1])for(const z of [17,25]){
      const x=s*4.18;C(x,1.92,z,1.11,3.26,P.teal,1,12);C(x,.22,z,1.25,.42,P.dark,1,12);C(x,3.64,z,1.2,.23,P.steel,1,12);C(x,4.1,z,.32,.76,P.steel,1);
      B(x,1.78,z-1.10,.86,1.25,.13,P.dark,1);B(x,1.96,z-1.19,.63,.62,.045,P.green,5);
      for(let k=0;k<4;k++)B(x,1.38+k*.11,z-1.2,.57,.035,.035,P.paper,2);
      B(s*2.52,.28,z,.11,.52,3.1,P.amber,2);B(s*2.52,.96,z,.10,.10,3.1,P.amber,1);
      for(let q=0;q<3;q++)B(s*2.52,.60,z-1.4+q*1.4,.11,1.2,.11,P.steel,1);
    }
    for(let z=14;z<31;z+=3){B(5.2,.09,z,.65,.18,2.6,P.dark,1);for(let i=0;i<6;i++)B(5.2,.195,z-1.0+i*.38,.62,.035,.05,P.steel,1);}
    B(-4.0,1.1,29,2.2,2.2,1.6,P.dark,1);B(-4.0,1.5,28.15,1.8,.62,.05,P.green,5);B(-4.0,.7,28.14,1.8,.21,.05,P.amber,2);B(-4.80,2.03,28.12,.20,.20,.06,P.amber,4);sign(b,'RELAY',-4,2.6,28.06,.077,-1);
    // Two original ceiling extraction modules; the blades and rotating camera heads are separate meshes.
    for(const x of [-3.4,3.4]){
      B(x,4.52,23.65,.25,.7,.28,P.steel,1);
      B(x,3.65,23.77,2.03,2.03,.51,P.dark,1);
      B(x,3.65,23.49,1.8,1.8,.05,P.black,1);
      for(const s of [-1,1])for(const h of [-1,1])B(x+s*.90,3.65+h*.90,23.47,.09,.09,.07,P.cream,1);
      B(x,4.64,23.46,.29,.18,.15,P.amber,6);
    }
    for(const c of CAMERAS){B(c.eye[0],c.eye[1]+.49,c.eye[2],.12,.57,.12,P.steel,1);B(c.eye[0],c.eye[1]+.76,c.eye[2],.35,.12,.35,P.dark,1);}
    // Vertical lift shaft, isolated upper platform; platform is separate moving geometry.
    B(0,-.2,36,5.1,.4,8,P.floor);B(0,11.1,36,5.1,.25,8,P.roof);B(0,5.5,40,5.1,11,.3,P.dark,1);
    for(const s of [-1,1]){B(s*2.67,5.5,36,.28,11,8,P.steel,1);B(s*2.28,5.5,38.5,.22,11,.24,P.amber,1);for(let y=1;y<11;y+=2)B(s*2.44,y,36,.11,.12,7.9,P.dark,1);}
    B(0,5.99,32,5.2,1.26,.28,P.dark,1);
    // Upper inspection gallery and final archive.
    room(14,32,5.0,6,P.wall2,true);room(0,14,4.2,6,P.wall);
    wallEnd(32,5,6,true);wallEnd(14,5,6,true);wallEnd(0,4.2,6,false);
    sign(b,'OBSERVATION',0,10.12,31.76,.065,-1);sign(b,'ARCHIVE',0,10.1,14.22,.082,1);
    // Control gallery, facing the visitor walking toward -Z.
    for(const side of [-1,1]){
      B(side*3.04,6.63,17,2.8,1.24,1.6,P.dark,1);B(side*3.04,7.33,17,2.96,.19,1.7,P.steel,1);
      for(let i=0;i<2;i++){const x=side*(2.39+i*1.27);B(x,7.91,16.83,1.17,.95,.65,P.dark,1);B(x,7.91,17.18,.91,.70,.045,P.black,3);for(let r=0;r<8;r++)B(x,7.64+r*.079,17.209,.74*(r%3===0?.61:1),.024,.012,i===0?P.green:P.teal,9);for(let k=0;k<4;k++)B(x-.35+k*.23,7.445,17.53,.13,.045,.20,P.paper,2);}
    }
    for(const s of [-1,1]){const middle=s<0?28.35:23;B(s*4.15,7.7,middle,1.25,3.4,5.5,P.dark,1);for(let z=middle-2;z<middle+3;z+=1.1){B(s*3.49,8.4,z,.06,.48,.92,P.green,9);for(let i=0;i<5;i++)B(s*3.48,7.3+i*.18,z,.045,.04,.90,P.steel,1);}}
    // BM12: two original west rooms and independent freight shaft, connected through actual wall openings.
    const shaftX=-17.55;
    function annexRoom(base,east,color){
      const west=shaftX,mid=(west+east)/2,len=east-west,lo=16.9,hi=26.15;
      B(mid,base-.17,WEST_Z,len,.34,hi-lo,P.floor);B(mid,base+4.95,WEST_Z,len,.24,hi-lo,P.roof);
      B(mid,base+2.45,lo,len,4.9,.28,color);B(mid,base+2.45,hi,len,4.9,.28,color);
      sideOpening(west,lo,hi,base,color);
      // Fill the non-door segments of the east wall where the main room meets the annex.
      for(const z of [lo+.2,hi-.2])B(mid,base+.22,z,len,.32,.16,P.dark,1);
      for(const x of [-8.5,-13.5,-16.2]){
        B(x,base+4.65,WEST_Z,.25,.18,hi-lo,P.steel,1);
        B(x,base+4.48,WEST_Z,1.1,.16,.72,P.dark,1);B(x,base+4.37,WEST_Z,.92,.06,.54,P.cream,10);
        for(const z of [lo+.18,hi-.18]){
          B(x,base+2.38,z,.26,4.7,.25,P.steel,1);
          B(x,base+3.45,z,.18,.15,.24,P.green,8);
        }
      }
      for(const z of [WEST_Z-1.38,WEST_Z+1.38])B(mid,base+.022,z,len,.025,.055,P.amber,2);
    }
    annexRoom(0,-6.0,[.61,.53,.39]);annexRoom(6,-5.0,[.37,.48,.53]);
    // P-06: a workbench with original oscilloscopes, patch boards, drawers and cable drums.
    B(-12,.62,24.88,6.4,1.2,1.48,P.dark,1);B(-12,1.28,24.88,6.6,.18,1.58,P.steel,1);
    for(const x of [-14.3,-12.1,-9.9]){
      B(x,1.94,25.19,1.58,1.02,.73,P.dark,1);B(x,2.04,24.785,1.22,.72,.045,P.black,x===-12.1?11:1);
      if(x!==-12.1)for(let i=0;i<12;i++){
        const y=2.03+Math.sin(i*.9+x)*.20;
        B(x-.53+i*.096,y,24.755,.09,.045,.027,P.green,9);
      }
      for(let i=0;i<4;i++)B(x-.45+i*.3,1.60,24.74,.12,.12,.09,i===0?P.amber:P.steel,2);
      B(x,.7,24.12,1.62,.53,.065,P.steel,1);B(x,.72,24.06,.45,.055,.065,P.dark,1);
    }
    B(-15.55,1.68,17.56,1.4,3.3,.9,P.dark,1);
    for(let i=0;i<5;i++){B(-15.55,.45+i*.58,18.04,1.2,.39,.055,P.steel,1);B(-15.55,.48+i*.58,18.10,.44,.065,.06,P.amber,2);}
    for(let i=0;i<3;i++){C(-8.9+i*.72,.43,17.65,.31,.75,P.dark,1,12);C(-8.9+i*.72,.82,17.65,.34,.09,P.steel,1,12);}
    sign(b,'P-06',-12,3.78,25.95,.11,-1);
    // S-09: tape reels, signal bank and monitor wall; open floor through the center.
    for(const x of [-14.5,-12,-9.5]){
      B(x,7.63,25.17,2.0,3.2,.91,P.dark,1);
      for(const dx of [-.48,.48]){
        const cx=x+dx;
        B(cx,8.08,24.66,.83,.83,.055,P.black,1);
        B(cx,8.08,24.60,.70,.70,.065,P.dark,1);
      }
      B(x,7.18,24.66,1.66,.42,.065,P.black,1);
      for(let i=0;i<10;i++)B(x-.68+i*.15,7.18+(i%3)*.045,24.61,.085,.12+(i%4)*.025,.035,P.teal,9);
      for(let i=0;i<5;i++)B(x-.64+i*.32,8.91,24.67,.12,.13,.06,P.green,8);
    }
    B(-11.8,6.68,17.72,5.8,1.31,1.15,P.steel,1);B(-11.8,7.42,17.7,5.9,.18,1.36,P.dark,1);
    for(const x of [-13,-10.6]){B(x,7.91,17.49,1.75,.81,.65,P.dark,1);B(x,7.94,17.85,1.46,.56,.045,P.black,1);for(let i=0;i<14;i++)B(x-.64+i*.1,7.94+Math.cos(i*.75)*.14,17.89,.083,.045,.025,P.green,9);}
    sign(b,'S-09',-12,9.94,25.95,.11,-1);
    // The L-02 shaft has an independent moving platform and doors on both decks.
    B(-20.3,-.16,WEST_Z,5.5,.32,4.4,P.dark,1);B(-20.3,11.1,WEST_Z,5.5,.25,4.4,P.roof,1);
    B(-23.08,5.5,WEST_Z,.28,11,4.45,P.dark,1);
    for(const side of [-1,1]){
      B(-20.3,5.5,WEST_Z+side*2.22,5.5,11,.24,P.steel,1);
      B(-21.7,5.5,WEST_Z+side*1.90,.22,11,.22,P.amber,1);
      for(let y=1;y<11;y+=1.5)B(-20.3,y,WEST_Z+side*2.03,5.15,.09,.13,P.dark,1);
    }
    B(shaftX,5.5,WEST_Z,.28,1.0,4.4,P.dark,1);
    // Archival media shelves; center path is always clear.
    for(const s of [-1,1])for(let z of [2.2,6.0,9.8]){
      B(s*3.35,7.7,z,1.2,3.4,2.95,P.steel,1);B(s*2.7,7.7,z,.05,3.1,2.72,P.black,1);
      for(let i=0;i<5;i++){B(s*2.70,6.52+i*.58,z,.21,.09,2.68,P.steel,1);for(let j=0;j<5;j++)B(s*2.69,6.76+i*.58,z-1.05+j*.52,.13,.39,.35,j%3===0?P.amber:j%2?P.paper:P.teal,2);}
    }
    B(0,6.58,1.8,4.4,1.14,1.3,P.dark,1);B(0,7.22,1.8,4.5,.15,1.4,P.steel,1);B(0,7.62,1.9,1.3,.72,.58,P.dark,1);B(0,7.62,2.22,1.05,.53,.04,P.black,3);for(let i=0;i<7;i++)B(0,7.42+i*.061,2.25,.83*(i%3===0?.65:1),.025,.013,P.green,9);sign(b,'M-08',0,9.2,.25,.11,1);
    // BM15 wall information terminals: fixed housings, signal-sensitive raster, independent handover lamps.
    // All boxes sit against existing walls, outside the travel lane. Two shallow wall-mounted conduit runs.
    function infoPanel(x,y,z,side){
      B(x,y,z,1.50,.94,.18,P.dark,1);
      B(x,y+.02,z+side*.11,1.26,.65,.06,P.black,1);
      B(x,y+.02,z+side*.15,1.14,.53,.025,P.green,12);
      B(x-.53,y-.36,z+side*.15,.12,.12,.035,P.amber,13);
      for(let j=0;j<3;j++)B(x+.16+j*.19,y-.36,z+side*.15,.11,.08,.035,P.steel,1);
      for(const dx of [-.69,.69])for(const dy of [-.38,.38])B(x+dx,y+dy,z+side*.11,.065,.065,.06,P.cream,1);
      B(x,y+.95,z-side*.04,.09,1.01,.09,P.steel,1);
      B(x,y+.66,z-side*.02,.16,.12,.14,P.dark,1);
    }
    infoPanel(-2.75,2.58,11.73,-1);infoPanel(3.65,2.62,31.74,-1);
    infoPanel(-15.57,3.21,25.92,-1);infoPanel(-15.57,9.24,25.92,-1);
    infoPanel(-3.25,8.65,14.27,1);infoPanel(2.70,8.71,.27,1);
    // Shaft level markers: fixed, visible above the moving platform.
    for(const y of [3.64,9.64]){
      B(0,y,39.74,1.36,.34,.16,P.dark,1);B(0,y,39.63,1.14,.14,.065,P.green,8);
      B(-22.81,y,20.8,.16,.34,1.36,P.dark,1);B(-22.69,y,20.8,.065,.14,1.14,P.green,8);
    }

    return b.finish();
  }
  function door(){const b=mesh();b.box(0,1.57,0,1.52,3.14,.19,P.steel,1);b.box(0,1.57,0,1.28,2.84,.23,P.dark,1);for(let i=0;i<5;i++){b.box(0,.48+i*.51,0,1.18,.10,.29,P.steel,1);}b.box(0,.18,0,1.42,.17,.31,P.amber,2);b.box(0,2.63,0,.37,.25,.32,P.teal,3);return b.finish();}
  function lift(){const b=mesh();b.box(0,-.12,36,4.6,.25,7.50,P.steel,1);for(const s of [-1,1]){b.box(s*2.19,.8,36,.13,1.0,7.4,P.dark,1);b.box(s*2.15,1.31,36,.19,.17,7.32,P.amber,1);}b.box(0,1.1,39.55,4.33,1.2,.18,P.dark,1);for(let z=33;z<39;z+=.55)b.box(0,.018,z,4.36,.03,.055,P.dark,1);return b.finish();}
  function tapeReel(){
    const b=mesh(),point=(r,a)=>[r*Math.cos(a),r*Math.sin(a),0];
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12,c=(i+1)*Math.PI/12;
      b.quad(point(.29,a),point(.39,a),point(.39,c),point(.29,c),P.steel,[0,0,-1],1);
      if(i%8<3)b.quad(point(.075,a),point(.29,a),point(.29,c),point(.075,c),P.cream,[0,0,-1],1);
    }
    b.box(0,0,-.028,.13,.13,.055,P.steel,1);b.box(0,0,-.06,.055,.055,.025,P.dark,1);
    return b.finish();
  }
  function freightLift(){
    const b=mesh();b.box(0,-.12,0,5.0,.24,3.95,P.steel,1);
    for(const side of [-1,1]){b.box(0,.68,side*1.86,4.86,.92,.12,P.dark,1);b.box(0,1.23,side*1.86,4.86,.17,.19,P.amber,1);}
    b.box(-2.4,.68,0,.12,1,3.8,P.dark,1);for(let i=0;i<10;i++)b.box(-2.14+i*.46,.014,0,.045,.025,3.69,P.dark,1);
    return b.finish();
  }
  function fanRing(){
    const b=mesh();
    for(let i=0;i<24;i++){const a=i*Math.PI/12,d=(i+1)*Math.PI/12;
      const point=(r,t,z)=>[r*Math.cos(t),r*Math.sin(t),z];
      b.quad(point(.75,a,-.12),point(.95,a,-.12),point(.95,d,-.12),point(.75,d,-.12),P.steel,[0,0,-1],1);
      b.quad(point(.95,a,-.12),point(.95,d,-.12),point(.95,d,.04),point(.95,a,.04),P.dark,[Math.cos((a+d)/2),Math.sin((a+d)/2),0],1);
    }
    return b.finish();
  }
  function fanBlades(){
    const b=mesh(),p=(r,a,z)=>[r*Math.cos(a),r*Math.sin(a),z];
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5,inner=a+.10,outer=a+.48;
      b.quad(p(.13,inner,-.075),p(.71,outer,-.075),p(.70,outer+.36,-.075),p(.20,inner+.52,-.075),P.steel,[0,0,-1],1);
      b.quad(p(.61,outer,-.08),p(.71,outer,-.08),p(.70,outer+.36,-.08),p(.61,outer+.36,-.08),P.amber,[0,0,-1],2);
    }
    b.box(0,0,-.12,.25,.25,.12,P.dark,1);return b.finish();
  }
  function cameraHead(){
    const b=mesh();b.box(0,0,0,.39,.25,.68,P.steel,1);b.box(0,.09,.09,.48,.10,.73,P.dark,1);
    b.box(0,-.015,.365,.28,.20,.06,P.black,1);b.box(0,-.015,.41,.14,.14,.055,P.teal,1);
    b.box(.14,-.09,.391,.045,.045,.035,P.amber,6);return b.finish();
  }
  function servicePanel(){
    const b=mesh();b.box(0,0,0,.94,1.05,.25,P.dark,1);b.box(0,0,.145,.86,.96,.06,P.steel,1);
    b.box(0,.13,.19,.70,.30,.035,P.black,1);b.box(-.23,.13,.22,.14,.16,.025,P.amber,7);
    for(let i=0;i<3;i++)b.box(.10,.06+i*.065,.22,.30,.026,.026,P.green,3);
    for(let i=0;i<4;i++)b.box(-.24+i*.16,-.21,.20,.105,.105,.06,i===3?P.amber:P.dark,2);
    b.box(0,-.38,.20,.65,.075,.05,P.dark,1);sign(b,'SVC',0,.40,.195,.033,1);
    return b.finish();
  }
  // The incident record is visualized as a compact sealed case or a read-only research capsule.
  function caseRecord(){
    const b=mesh();b.box(0,.08,0,.98,.14,.67,P.dark,1);b.box(0,.32,0,.83,.38,.53,P.steel,1);
    b.box(0,.52,0,.89,.08,.60,P.dark,1);b.box(0,.35,.284,.64,.18,.035,P.black,1);
    b.box(0,.35,.308,.44,.075,.025,P.amber,8);
    [-1,1].forEach(s=>b.box(s*.35,.29,.29,.075,.23,.055,P.dark,1));return b.finish();
  }
  function echoCore(){
    const b=mesh();b.cylinder(0,.06,0,.43,.12,P.dark,1,12);b.cylinder(0,.35,0,.31,.50,P.teal,9,12);
    b.cylinder(0,.62,0,.38,.10,P.steel,1,12);b.cylinder(0,.17,0,.36,.11,P.steel,1,12);
    for(const x of [-.30,.30])b.box(x,.35,0,.08,.42,.15,P.dark,1);
    return b.finish();
  }
  function sh(gl,kind,source){const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw Error('shader');}return s;}
  const dot=(a,b)=>a.reduce((v,n,i)=>v+n*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const n=Math.hypot(...a)||1;return a.map(x=>x/n);};
  function vp(eye,yaw,pitch,aspect){
    const to=[-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)],z=to.map(v=>-v),x=unit(cross([0,1,0],z)),y=cross(z,x);
    const v=[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1],f=1/Math.tan(Math.PI/5),near=.12,far=68;
    const p=[f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0],out=new Float32Array(16);
    for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)out[c*4+r]+=p[k*4+r]*v[c*4+k];return out;
  }
  function create(canvas){
    const gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
    const vs=sh(gl,gl.VERTEX_SHADER,V),fs=sh(gl,gl.FRAGMENT_SHADER,F),program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('link');
    const parts=[world(),door(),lift(),fanRing(),fanBlades(),cameraHead(),servicePanel(),caseRecord(),echoCore(),freightLift(),tapeReel()],data=new Float32Array(parts.reduce((n,p)=>n+p.length,0)),ranges=[];let off=0;
    for(const part of parts){data.set(part,off);ranges.push([off/10,part.length/10]);off+=part.length;}
    const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);gl.useProgram(program);
    for(const [n,size,offset] of [['aPos',3,0],['aColor',3,12],['aNormal',3,24],['aMat',1,36]]){const loc=gl.getAttribLocation(program,n);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,40,offset);}
    const loc={};for(const n of ['uVP','uOffset','uSpin','uAxis','eye','tick','relay','panelFound','facility','scopeSettings','shiftSealed'])loc[n]=gl.getUniformLocation(program,n);
    gl.enable(gl.DEPTH_TEST);gl.clearColor(.075,.1,.082,1);
    function part(i,x,y,z,angle=0,axis=0,found=false){gl.uniform3f(loc.uOffset,x,y,z);gl.uniform2f(loc.uSpin,Math.cos(angle),Math.sin(angle));gl.uniform1f(loc.uAxis,axis);gl.uniform1f(loc.panelFound,found?1:0);gl.drawArrays(gl.TRIANGLES,...ranges[i]);}
    function draw(scene){
      if(gl.isContextLost())return false;const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return true;
      const w=Math.round(Math.min(900,Math.max(280,r.width))),h=Math.round(w*r.height/r.width);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);
      gl.uniformMatrix4fv(loc.uVP,false,vp(scene.eye,scene.yaw,scene.pitch||0,w/h));gl.uniform3fv(loc.eye,scene.eye);gl.uniform1f(loc.tick,scene.time||0);gl.uniform1f(loc.relay,scene.relay?1:0);
      const mode=[0,1,2,3,4].includes(scene.mode)?scene.mode:0;gl.uniform1f(loc.facility,mode);gl.uniform1f(loc.shiftSealed,scene.shiftSealed?1:0);gl.uniform3fv(loc.scopeSettings,scene.scope||[1,1,0]);
      part(0,0,0,0);part(2,0,scene.lift,0);part(9,-20.15,scene.auxLift||0,20.8);
      if(mode>0)part(mode===4?8:7,1.40,7.31,1.8);
      for(const [i,z,y] of [[0,12,0],[1,32,0],[2,32,6],[3,14,6]]){const open=scene.gates[i]||0;for(const s of [-1,1])part(1,s*(.77+open*1.58),y,z);}
      for(const [i,x,y] of [[4,-6.14,0],[5,-5.14,6],[6,-17.55,0],[7,-17.55,6]]){const open=scene.gates[i]||0;for(const side of [-1,1])part(1,x,y,20.8+side*(.77+open*1.58),Math.PI/2,2);}
      for(const x of [-3.4,3.4]){part(3,x,3.65,23.30);part(4,x,3.65,23.30,(scene.time||0)*[1,.24,.55,1,1][mode]*(x<0?1.65:-1.45),1);}
      for(const x of [-14.5,-12,-9.5])for(const side of [-1,1])part(10,x+side*.48,8.08,24.54,(scene.tapeActive?(scene.tapePosition||0)*1.8:(scene.time||0)*[1,.22,.55,1,1][mode])*(side<0?.62:-.52)+x,1);
      CAMERAS.forEach((c,i)=>part(5,c.eye[0],c.eye[1]+.30,c.eye[2],scene.cameraAngles[i],2));
      TERMINALS.forEach(c=>part(6,...c.pos,c.yaw,2,scene.notes.includes(c.key)));
      return gl.getError()===gl.NO_ERROR;
    }
    return {draw,vertexCount:data.length/10,dispose(){gl.deleteBuffer(buf);gl.deleteProgram(program);}};
  }
  window.SectorHExploreRenderer={create,TERMINALS,CAMERAS,cameraYaw};
})();
