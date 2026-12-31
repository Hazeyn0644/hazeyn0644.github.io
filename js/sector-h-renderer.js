/* Sector H BM2: original procedural low-poly transit renderer.
   All geometry, signs, lights and moving mechanisms are authored in this file. */
(function () {
  'use strict';
  var VERTEX = [
    'attribute vec3 aPosition;attribute vec3 aColor;attribute vec3 aNormal;attribute float aMaterial;',
    'uniform mat4 uViewProjection;uniform vec3 uOffset;uniform vec2 uRotation;',
    'varying vec3 vPosition;varying vec3 vColor;varying vec3 vNormal;varying float vMaterial;varying float vDistance;',
    'void main(){',
    ' mat2 rotation=mat2(uRotation.x,uRotation.y,-uRotation.y,uRotation.x);',
    ' vec3 world=vec3(rotation*aPosition.xy,aPosition.z)+uOffset;',
    ' vec4 clip=uViewProjection*vec4(world,1.0);gl_Position=clip;',
    ' vPosition=world;vColor=aColor;vNormal=vec3(rotation*aNormal.xy,aNormal.z);vMaterial=aMaterial;vDistance=clip.w;',
    '}'
  ].join('\n');
  var FRAGMENT = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif',
    'uniform vec3 uEye;uniform float uTime;uniform float uCabin;',
    'varying vec3 vPosition;varying vec3 vColor;varying vec3 vNormal;varying float vMaterial;varying float vDistance;',
    window.SectorHMaterials.source,
    'void main(){',
    ' vec3 n=normalize(vNormal);vec3 p=vPosition;',
    ' float grain=hSurface(p,n,vMaterial,vDistance);',
    ' float hall=smoothstep(38.0,42.0,p.z)*(1.0-smoothstep(63.0,67.0,p.z));',
    ' float lampZ=floor((p.z+5.0)/4.0+0.5)*4.0-5.0;',
    ' vec3 lamp=vec3(0.0,mix(mix(4.1,4.65,smoothstep(65.0,68.0,p.z)),7.72,hall),lampZ)-p;',
    ' float diff=max(dot(n,normalize(lamp)),0.0);',
    ' float lampLight=diff*(1.05/(1.0+0.078*dot(lamp,lamp)));',
    ' vec3 head=uEye+vec3(0.0,-0.2,1.0)-p;',
    ' float cone=clamp((p.z-uEye.z)/3.0,0.0,1.0);',
    ' float headLight=cone*max(dot(n,normalize(head)),0.0)*0.48/(1.0+dot(head,head)*0.035);',
    ' vec3 cool=mix(vec3(1.04,0.94,0.76),vec3(0.76,1.08,1.06),hall);',
    ' vec3 shade=vColor*grain*(vec3(0.44,0.48,0.44)+cool*lampLight+vec3(1.0,0.93,0.74)*headLight)+cool*hReflect(n,lamp,uEye-p,vMaterial);',
    ' if(uCabin>0.5){shade=vColor*grain*(0.77+0.19*max(n.y,0.0));}',
    ' if(vMaterial>2.5){shade=vColor*(vMaterial>3.5?(0.86+0.14*sin(uTime*2.2)):1.06);}',
    ' float fog=uCabin>0.5?0.0:clamp((vDistance-16.0)/68.0,0.0,0.93);',
    ' gl_FragColor=vec4(mix(shade,vec3(0.075,0.105,0.092),fog),1.0);',
    '}'
  ].join('\n');
  function createShader(gl,kind,source){
    var shader=gl.createShader(kind);if(!shader)throw new Error('shader allocation');
    gl.shaderSource(shader,source);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);throw new Error('shader compilation');}
    return shader;
  }
  function createProgram(gl){
    var vs=createShader(gl,gl.VERTEX_SHADER,VERTEX),fs=createShader(gl,gl.FRAGMENT_SHADER,FRAGMENT);
    var program=gl.createProgram();if(!program)throw new Error('program allocation');
    gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);throw new Error('program link');}
    return program;
  }
  var palette={
    concrete:[.57,.55,.47],roof:[.35,.39,.36],floor:[.45,.46,.40],steel:[.38,.43,.40],
    dark:[.18,.22,.20],oxide:[.68,.37,.16],amber:[.95,.58,.19],safety:[.83,.73,.32],
    rail:[.64,.67,.61],cream:[.95,.91,.67],teal:[.26,.58,.56],signal:[.47,.85,.65],red:[.91,.24,.12],paper:[.88,.83,.60]
  };
  // Material IDs: 0 concrete, 1 brushed metal, 2 painted surface, 3 emissive, 4 slow-pulsing indicator.
  function builder(){
    var data=[];
    function quad(a,b,c,d,color,normal,material){
      [a,b,c,a,c,d].forEach(function(p){data.push(p[0],p[1],p[2],color[0],color[1],color[2],normal[0],normal[1],normal[2],material||0);});
    }
    function box(x,y,z,w,h,d,color,material){
      var l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,n=z-d/2,f=z+d/2;
      var a=[l,b,n],B=[r,b,n],c=[r,t,n],D=[l,t,n],e=[l,b,f],F=[r,b,f],g=[r,t,f],H=[l,t,f];
      quad(a,B,c,D,color,[0,0,-1],material);quad(F,e,H,g,color,[0,0,1],material);
      quad(e,a,D,H,color,[-1,0,0],material);quad(B,F,g,c,color,[1,0,0],material);
      quad(D,c,g,H,color,[0,1,0],material);quad(e,F,B,a,color,[0,-1,0],material);
    }
    function cylinderY(x,y,z,r,h,color,material,sides){
      sides=sides||10;var bottom=y-h/2,top=y+h/2;
      for(var k=0;k<sides;k++){
        var ang=k*Math.PI*2/sides,next=(k+1)*Math.PI*2/sides,mid=(ang+next)/2;
        var a=[x+Math.cos(ang)*r,bottom,z+Math.sin(ang)*r],b=[x+Math.cos(next)*r,bottom,z+Math.sin(next)*r];
        var c=[b[0],top,b[2]],d=[a[0],top,a[2]];
        quad(a,b,c,d,color,[Math.cos(mid),0,Math.sin(mid)],material);
        quad([x,top,z],d,c,c,color,[0,1,0],material);
        quad([x,bottom,z],b,a,a,color,[0,-1,0],material);
      }
    }
    function ringZ(x,y,z,outer,inner,color,material,sides){
      sides=sides||16;
      for(var k=0;k<sides;k++){
        var a=k*Math.PI*2/sides,b=(k+1)*Math.PI*2/sides;
        quad([x+Math.cos(a)*outer,y+Math.sin(a)*outer,z],[x+Math.cos(b)*outer,y+Math.sin(b)*outer,z],
          [x+Math.cos(b)*inner,y+Math.sin(b)*inner,z],[x+Math.cos(a)*inner,y+Math.sin(a)*inner,z],color,[0,0,-1],material);
      }
    }
    return {box:box,quad:quad,cylinderY:cylinderY,ringZ:ringZ,finish:function(){return new Float32Array(data);}};
  }
  // Hand-drawn 5x7 block lettering used on the original physical signs.
  var glyphs={
    A:['01110','10001','10001','11111','10001','10001','10001'],
    C:['01111','10000','10000','10000','10000','10000','01111'],
    D:['11110','10001','10001','10001','10001','10001','11110'],
    E:['11111','10000','10000','11110','10000','10000','11111'],
    G:['01110','10001','10000','10111','10001','10001','01110'],
    H:['10001','10001','10001','11111','10001','10001','10001'],
    I:['11111','00100','00100','00100','00100','00100','11111'],
    K:['10001','10010','10100','11000','10100','10010','10001'],
    L:['10000','10000','10000','10000','10000','10000','11111'],
    M:['10001','11011','10101','10101','10001','10001','10001'],
    N:['10001','11001','10101','10011','10001','10001','10001'],
    O:['01110','10001','10001','10001','10001','10001','01110'],
    R:['11110','10001','10001','11110','10100','10010','10001'],
    S:['01111','10000','10000','01110','00001','00001','11110'],
    T:['11111','00100','00100','00100','00100','00100','00100'],
    V:['10001','10001','10001','10001','10001','01010','00100'],
    X:['10001','10001','01010','00100','01010','10001','10001'],
    '0':['01110','10001','10011','10101','11001','10001','01110'],
    '1':['00100','01100','00100','00100','00100','00100','01110'],
    '2':['01110','10001','00001','00010','00100','01000','11111'],
    '4':['00010','00110','01010','10010','11111','00010','00010'],
    '7':['11111','00001','00010','00100','01000','01000','01000'],
    '-':['00000','00000','00000','11111','00000','00000','00000']
  };
  // Camera looks toward +Z; its screen-right axis points to -X, hence reversed x placement.
  function lettering(b,text,x,y,z,scale,color,material){
    var total=(text.length*6-1)*scale;
    Array.from(text).forEach(function(ch,i){
      var glyph=glyphs[ch];if(!glyph)return;
      glyph.forEach(function(row,j){Array.from(row).forEach(function(bit,k){
        if(bit!=='1')return;
        var px=x+total/2-(i*6+k+.5)*scale,py=y+3.5*scale-(j+.5)*scale,h=scale*.45;
        b.quad([px-h,py-h,z],[px+h,py-h,z],[px+h,py+h,z],[px-h,py+h,z],color,[0,0,-1],material);
      });});
    });
  }
  function sign(b,text,x,y,z,width,scale){
    b.box(x,y,z,width,scale*9.2,.13,palette.dark,1);
    b.box(x,y+scale*4.3,z-.079,width*.96,.026,.016,palette.amber,2);
    lettering(b,text,x,y,z-.086,scale,palette.paper,3);
  }
  function worldMesh(){
    var b=builder(),p=palette,box=b.box,cylinder=b.cylinderY;
    function room(start,end,half,height,color){
      var length=end-start,mid=(start+end)/2;
      box(0,-.21,mid,half*2,.42,length,p.floor,0);
      box(-half-.21,height/2,mid,.42,height,length,color||p.concrete,0);
      box(half+.21,height/2,mid,.42,height,length,color||p.concrete,0);
      box(0,height+.15,mid,half*2+.42,.30,length,p.roof,0);
      for(var z=start+1;z<end;z+=4){
        [-1,1].forEach(function(side){
          box(side*(half-.08),.95,z,.09,1.7,.13,p.dark,1);
          box(side*(half-.10),2.25,z,.19,.24,3.8,p.steel,1);
          box(side*(half-.04),.26,z,.12,.20,3.82,p.safety,2);
          box(side*(half-.43),height-.44,z,.32,.32,3.88,p.oxide,1);
          box(side*(half-.43),height-.44,z,.43,.43,.19,p.steel,1);
          // Recessed service vent and its four fasteners; use existing geometric budget.
          box(side*(half-.045),1.67,z+1.18,.09,.63,.96,p.dark,1);
          for(var v=0;v<5;v++)box(side*(half-.105),1.43+v*.105,z+1.18,.028,.035,.78,p.steel,1);
          for(var bolt of [-1,1])for(var endBolt of [-1,1])box(side*(half-.103),1.67+bolt*.26,z+1.18+endBolt*.40,.03,.045,.045,p.rail,1);
        });
        box(0,height-.2,z,half*2-.2,.22,.28,p.steel,1);
        box(0,height-.37,z,.82,.18,1.7,p.dark,1);
        box(0,height-.48,z,.66,.055,1.48,p.cream,3);
      }
    }
    room(-6,38,3.5,4.6);
    room(38,66,9.5,8.2,[.40,.46,.43]);
    room(66,110,4.4,5.1,[.58,.56,.47]);
    room(110,120,2.0,4.2,[.65,.64,.53]);
    function gantry(z,half,height,marked){
      box(-half+.15,height/2,z,.52,height,.68,p.steel,1);
      box(half-.15,height/2,z,.52,height,.68,p.steel,1);
      box(0,height-.15,z,half*2,.52,.68,p.steel,1);
      [-1,1].forEach(function(side){
        box(side*(half-.15),1.17,z-.36,.38,2.14,.04,p.dark,1);
        for(var j=0;j<6;j++){
          var yy=.27+j*.35;
          b.quad([side*(half-.15)-.19,yy,z-.389],[side*(half-.15)+.19,yy+.15,z-.389],
            [side*(half-.15)+.19,yy+.29,z-.389],[side*(half-.15)-.19,yy+.14,z-.389],p.amber,[0,0,-1],2);
        }
        box(side*(half-.15),2.77,z-.36,.25,.23,.07,marked?p.red:p.signal,marked?4:3);
      });
    }
    for(var z=2;z<38;z+=9)gantry(z,3.5,4.6,z===29);
    for(var z2=70;z2<106;z2+=9)gantry(z2,4.4,5.1,z2===97);
    sign(b,'M-04',0,3.83,11,1.9,.105);
    sign(b,'EXCHANGE',0,3.85,37.6,3.7,.075);
    sign(b,'H-17',0,4.36,79,1.9,.105);
    // Steel sleepers, rails, insulated cable trenches and small carrier signals.
    for(var trackZ=-5;trackZ<109;trackZ+=1.7){
      box(0,.06,trackZ,2.1,.12,.32,p.dark,1);
      [-1,1].forEach(function(side){
        box(side*.74,.11,trackZ,.29,.15,.28,p.steel,1);
        box(side*.74,.203,trackZ,.20,.045,.18,p.rail,1);
      });
    }
    [-1,1].forEach(function(side){
      box(side*.74,.17,52,.13,.19,115,p.rail,1);
      box(side*1.22,.073,52,.13,.07,115,p.safety,2);
      box(side*1.56,.045,52,.31,.06,115,p.dark,1);
      for(var zz=-4;zz<108;zz+=3.3)box(side*1.56,.09,zz,.31,.06,.12,p.rail,1);
    });
    // Freight lockers and inspection cabinets, individual handles, vent grilles and LEDs.
    for(var k=0;k<5;k++){
      var rz=6+k*6.1,side=k%2?1:-1,x=side*2.75;
      box(x,.74,rz,1.25,1.48,1.58,p.steel,1);
      box(x,.77,rz-.81,1.12,1.31,.07,p.dark,1);
      box(x,1.1,rz-.87,.62,.35,.04,p.signal,3);
      for(var i=0;i<4;i++)box(x,.64-i*.10,rz-.873,.81,.04,.035,p.rail,1);
      box(x+side*.45,.88,rz-.91,.09,.28,.09,p.rail,1);
      box(x,.18,rz-.87,1.1,.13,.04,p.amber,2);
      box(x-.43,1.33,rz-.87,.10,.10,.055,k%2?p.red:p.signal,4);
    }
    // Exchange hall: cylindrical coolant vessels, manifold piping, fenced catwalks.
    for(var cz=43;cz<=63;cz+=10){
      [-1,1].forEach(function(side){
        var cx=side*6.9;
        cylinder(cx,2.63,cz,1.22,5.0,p.teal,1,12);
        cylinder(cx,.34,cz,1.38,.65,p.oxide,1,12);
        cylinder(cx,5.17,cz,1.30,.36,p.rail,1,12);
        cylinder(cx,5.95,cz,.33,1.20,p.steel,1,10);
        box(cx,3.32,cz-1.30,1.1,2.1,.11,p.dark,1);
        box(cx,3.52,cz-1.38,.67,1.29,.06,p.signal,3);
        for(var i=0;i<5;i++)box(cx,2.93+i*.23,cz-1.423,.63,.04,.026,p.paper,2);
        box(side*4.35,7.32,cz,.45,.42,8.4,p.oxide,1);
        box(side*4.35,7.32,cz,.56,.54,.27,p.rail,1);
        box(side*6.8,2.02,cz,4.4,.25,8.4,p.steel,1);
        box(side*4.65,2.82,cz,.14,.14,8.4,p.safety,1);
        box(side*4.65,2.48,cz,.09,.09,8.4,p.rail,1);
        for(var j=0;j<5;j++)box(side*4.65,2.46,cz-4+j*2,.13,1.05,.13,p.steel,1);
        // Under-platform bracing and an illuminated service panel.
        box(side*6.8,1.0,cz,.35,2.1,.45,p.steel,1);
        box(side*4.66,1.46,cz,0.16,.35,1.1,p.signal,3);
      });
      box(0,7.45,cz,18.5,.55,.8,p.steel,1);
      box(0,7.06,cz,2.7,.15,.7,p.cream,3);
    }
    // Two independent turbine assemblies look onto the passage from either side.
    [-1,1].forEach(function(side){
      var x=side*5.5,z=57.1;
      box(x,2.67,z+.70,3.12,3.35,1.25,p.steel,1);
      box(x,2.67,z,2.83,2.83,.14,p.dark,1);
      b.ringZ(x,2.67,z-.10,1.48,1.15,p.rail,1,20);
      b.ringZ(x,2.67,z-.12,1.15,1.03,p.teal,2,20);
      box(x,4.47,z+.05,.7,.18,.27,p.signal,3);
    });
    // Transition bulkheads and original architectural headers.
    [38,66].forEach(function(zz){
      box(0,5.7,zz,8.8,2.7,.48,p.concrete,0);
      [-1,1].forEach(function(s){box(s*6.9,4.1,zz,5,8.2,.55,p.concrete,0);box(s*3.65,2.2,zz,.43,4.4,.75,p.steel,1);});
    });
    sign(b,'DOCK  H-17',0,4.17,67.1,3.8,.075);
    // Archive docking platform and independent access vestibule.
    for(var q=0;q<4;q++){
      var dz=76+q*7.25;
      [-1,1].forEach(function(side){
        box(side*3.25,.3,dz,2.2,.6,7.2,p.steel,1);
        box(side*2.19,.64,dz,.13,.07,7.2,p.safety,2);
        for(var i=0;i<5;i++)box(side*2.38,.69,dz-3+(i*1.4),.25,.045,.79,p.dark,1);
        box(side*3.7,1.24,dz,.12,.12,7.0,p.rail,1);
        box(side*3.7,.96,dz,.12,1.15,.12,p.steel,1);
      });
    }
    // Door supports, sliding tracks, yellow access portal beyond them.
    [-1,1].forEach(function(side){
      box(side*3.15,2.58,109.8,2.48,5.16,.49,p.concrete,0);
      box(side*1.80,2.10,109.40,.26,4.2,.64,p.oxide,1);
      box(side*1.94,2.12,109.07,.10,4.18,.07,p.safety,2);
      box(side*1.93,2.86,109.0,.14,.29,.09,p.signal,3);
      box(side*2.65,1.62,108.95,.51,.65,.17,p.steel,1);
      box(side*2.65,1.75,108.84,.28,.20,.04,p.signal,3);
      box(side*1.45,.09,114.2,.12,.12,8.3,p.signal,3);
    });
    box(0,4.73,109.6,8.8,.86,.54,p.concrete,0);
    box(0,4.25,109.20,3.95,.25,.43,p.oxide,1);
    sign(b,'ARCHIVE',0,4.64,109.02,2.75,.06);
    box(0,.09,109.25,3.45,.15,.33,p.rail,1);
    box(0,4.06,114.0,1.4,.10,2.7,p.cream,3);
    box(0,2.1,119.8,4.0,4.2,.3,p.cream,0);
    sign(b,'H-17',0,2.5,119.60,2.5,.13);
    return b.finish();
  }
  function doorMesh(side){
    var b=builder(),p=palette;
    b.box(side*.83,2.075,109.3,1.65,4.15,.23,p.steel,1);
    for(var i=0;i<5;i++){
      var y=.5+i*.76;
      b.box(side*.83,y,109.16,1.51,.085,.045,p.dark,1);
    }
    b.box(side*.11,2.075,109.15,.18,4.08,.12,p.oxide,1);
    b.box(side*.83,1.90,109.13,1.16,.48,.06,p.dark,1);
    lettering(b,'H-17',side*.83,1.90,109.09,.065,p.paper,3);
    b.box(side*.83,.38,109.13,1.48,.17,.06,p.amber,2);
    return b.finish();
  }
  function fanMesh(){
    var b=builder(),p=palette;
    for(var k=0;k<8;k++){
      var a=k*Math.PI/4;
      function point(r,s){return [Math.cos(a)*r-Math.sin(a)*s,Math.sin(a)*r+Math.cos(a)*s,0];}
      b.quad(point(.16,-.085),point(1.04,-.15),point(.94,.25),point(.24,.12),p.rail,[0,0,-1],1);
    }
    b.ringZ(0,0,-.02,.24,0,p.oxide,1,12);
    return b.finish();
  }
  function cabinMesh(){
    var b=builder(),p=palette;
    // Camera-local carrier cabin; metal sill, roof header, vertical mullions, original control desk.
    b.box(0,.77,1.40,3.84,.23,.38,p.dark,1);
    b.box(0,.655,1.30,3.84,.055,.06,p.oxide,2);
    [-1,1].forEach(function(side){
      b.box(side*1.42,.045,1.40,.16,1.54,.23,p.dark,1);
      b.box(side*1.32,.055,1.33,.045,1.42,.055,p.oxide,2);
      b.box(side*1.61,-.55,1.32,.38,.43,.72,p.steel,1);
      b.box(side*1.42,-.49,1.13,.10,.59,.10,p.rail,1);
      b.box(side*1.42,-.25,1.13,.14,.09,.18,p.safety,2);
    });
    b.box(0,-.763,1.36,3.84,.37,.55,p.dark,1);
    b.box(0,-.58,1.27,3.72,.08,.56,p.steel,1);
    b.box(0,-.583,1.003,3.72,.052,.055,p.oxide,2);
    b.box(0,-.52,1.04,.58,.18,.24,p.dark,1);
    b.box(0,-.519,.912,.49,.13,.016,[.09,.18,.12],1);
    lettering(b,'H-17',0,-.518,.899,.014,p.signal,3);
    [-1,1].forEach(function(side){
      b.box(side*.5,-.559,1.10,.27,.055,.22,p.dark,1);
      for(var i=0;i<3;i++)b.box(side*(.43+i*.066),-.520,1.10,.045,.035,.08,i===2?p.amber:p.signal,3);
    });
    return b.finish();
  }
  function unit(v){var n=Math.hypot(v[0],v[1],v[2])||1;return v.map(function(x){return x/n;});}
  function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
  function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
  function view(eye,target){
    var z=unit(eye.map(function(v,i){return v-target[i];})),x=unit(cross([0,1,0],z)),y=cross(z,x);
    return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]);
  }
  function perspective(aspect){
    var f=1/Math.tan(72*Math.PI/360),near=.13,far=110;
    return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0]);
  }
  function multiply(a,b){
    var out=new Float32Array(16);
    for(var col=0;col<4;col++)for(var row=0;row<4;row++){
      var v=0;for(var j=0;j<4;j++)v+=a[j*4+row]*b[col*4+j];
      out[col*4+row]=v;
    }
    return out;
  }
  function clamp(n){return Math.max(0,Math.min(1,n));}
  function smooth(n){var t=clamp(n);return t*t*(3-2*t);}
  function create(canvas){
    var gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:false});
    if(!gl)return null;
    var program=createProgram(gl),parts=[worldMesh(),doorMesh(-1),doorMesh(1),fanMesh(),cabinMesh()];
    var total=parts.reduce(function(n,a){return n+a.length;},0),geometry=new Float32Array(total),ranges=[],offset=0;
    parts.forEach(function(part){geometry.set(part,offset);ranges.push({start:offset/10,count:part.length/10});offset+=part.length;});
    var buffer=gl.createBuffer();if(!buffer)throw new Error('buffer allocation');
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,geometry,gl.STATIC_DRAW);gl.useProgram(program);
    [['aPosition',3,0],['aColor',3,12],['aNormal',3,24],['aMaterial',1,36]].forEach(function(attr){
      var loc=gl.getAttribLocation(program,attr[0]);if(loc<0)throw new Error('attribute missing');
      gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,attr[1],gl.FLOAT,false,40,attr[2]);
    });
    var matrix=gl.getUniformLocation(program,'uViewProjection'),offsetLoc=gl.getUniformLocation(program,'uOffset'),rotation=gl.getUniformLocation(program,'uRotation');
    var eyeLoc=gl.getUniformLocation(program,'uEye'),timeLoc=gl.getUniformLocation(program,'uTime'),cabinLoc=gl.getUniformLocation(program,'uCabin');
    gl.enable(gl.DEPTH_TEST);gl.clearColor(.075,.105,.092,1);
    var stopped=false,doorOpening=0,cameraZ=3;
    function part(index,x,y,z,angle){
      var r=ranges[index];gl.uniform3f(offsetLoc,x,y,z);gl.uniform2f(rotation,Math.cos(angle),Math.sin(angle));
      gl.drawArrays(gl.TRIANGLES,r.start,r.count);
    }
    function draw(progress,still){
      if(stopped||gl.isContextLost())return false;
      var rect=canvas.getBoundingClientRect();if(rect.width<1||rect.height<1)return true;
      var aspect=rect.width/rect.height,w=Math.min(960,Math.max(280,Math.round(rect.width))),h=Math.max(180,Math.round(w/aspect));
      if(h>540){h=540;w=Math.round(h*aspect);}
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h);
      var p=clamp(progress),travel=clamp(p/.89);
      cameraZ=3+97.5*(.12*travel+.88*smooth(travel));
      var hall=Math.max(0,1-Math.abs(cameraZ-52)/17),sway=still?0:Math.sin(p*58)*.027*Math.sin(travel*Math.PI);
      var eye=[sway,1.74+hall*.30,cameraZ],target=[Math.sin(p*6.28)*.20+hall*2.6,1.91+hall*.48,cameraZ+8];
      var proj=perspective(w/h),rot=still?0:p*20;
      doorOpening=smooth((p-.79)/.17);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(matrix,false,multiply(proj,view(eye,target)));
      gl.uniform3f(eyeLoc,eye[0],eye[1],eye[2]);gl.uniform1f(timeLoc,still?0:p*19);gl.uniform1f(cabinLoc,0);
      part(0,0,0,0,0);part(1,-doorOpening*1.65,0,0,0);part(2,doorOpening*1.65,0,0,0);
      part(3,-5.5,2.67,56.88,rot);part(3,5.5,2.67,56.88,-rot);
      // Second projection pass: the maintenance carrier moves with the viewer, not the tunnel.
      gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1f(cabinLoc,1);
      gl.uniformMatrix4fv(matrix,false,multiply(proj,view([0,0,0],[0,0,1])));
      part(4,0,0,0,0);
      return gl.getError()===gl.NO_ERROR;
    }
    return {draw:draw,vertexCount:geometry.length/10,meshCount:parts.length,readState:function(){return {door:doorOpening,z:cameraZ};},dispose:function(){if(stopped)return;stopped=true;gl.deleteBuffer(buffer);gl.deleteProgram(program);}};
  }
  window.SectorHRenderer={create:create};
})();
