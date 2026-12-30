/* Sector H: original small WebGL mesh renderer. No model, texture or game asset imports. */
(function () {
  'use strict';
  var VERTEX = [
    'attribute vec3 aPosition;',
    'attribute vec3 aColor;',
    'uniform mat4 uViewProjection;',
    'varying vec3 vPosition;',
    'varying vec3 vColor;',
    'varying float vDistance;',
    'void main(){',
    '  vec4 position=uViewProjection*vec4(aPosition,1.0);',
    '  gl_Position=position;vPosition=aPosition;vColor=aColor;vDistance=position.w;',
    '}'
  ].join('\n');
  var FRAGMENT = [
    'precision mediump float;',
    'varying vec3 vPosition;varying vec3 vColor;varying float vDistance;',
    'float hash(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,39.425)))*43758.5453);}',
    'void main(){',
    ' vec3 graincell=floor(vPosition*14.0);',
    ' float grain=0.87+hash(graincell)*0.18;',
    ' float fog=clamp((vDistance-13.0)/65.0,0.0,0.91);',
    ' vec3 shaded=vColor*grain;',
    ' gl_FragColor=vec4(mix(shaded,vec3(0.10,0.125,0.106),fog),1.0);',
    '}'
  ].join('\n');
  function createShader(gl, kind, source) {
    var shader=gl.createShader(kind);
    if(!shader) throw new Error('shader allocation');
    gl.shaderSource(shader,source);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
      gl.deleteShader(shader);throw new Error('shader compilation');
    }
    return shader;
  }
  function createProgram(gl) {
    var vs=createShader(gl,gl.VERTEX_SHADER,VERTEX),fs=createShader(gl,gl.FRAGMENT_SHADER,FRAGMENT);
    var program=gl.createProgram();
    if(!program)throw new Error('program allocation');
    gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    gl.deleteShader(vs);gl.deleteShader(fs);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);throw new Error('program link');}
    return program;
  }
  function mesh() {
    var data=[];
    function face(a,b,c,d,color,light) {
      var tint=color.map(function(v){return Math.min(1,v*light);});
      [a,b,c,a,c,d].forEach(function(p){data.push(p[0],p[1],p[2],tint[0],tint[1],tint[2]);});
    }
    function box(x,y,z,w,h,d,color) {
      var l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,n=z-d/2,f=z+d/2;
      var a=[l,b,n],B=[r,b,n],c=[r,t,n],D=[l,t,n],e=[l,b,f],F=[r,b,f],g=[r,t,f],H=[l,t,f];
      face(a,B,c,D,color,.85);face(F,e,H,g,color,.92);
      face(e,a,D,H,color,.72);face(B,F,g,c,color,.83);
      face(D,c,g,H,color,1.08);face(e,F,B,a,color,.61);
    }
    var concrete=[.47,.46,.39],roof=[.31,.34,.30],floor=[.39,.40,.34],metal=[.32,.36,.33],dark=[.15,.19,.17],amber=[.88,.53,.19],safety=[.76,.64,.28],rail=[.57,.61,.55],light=[.94,.91,.62],signal=[.45,.77,.61];
    function room(start,end,half,height) {
      var length=end-start,mid=(start+end)/2;
      box(0,-.21,mid,half*2,.42,length,floor);
      box(-half-.21,height/2,mid,.42,height,length,concrete);
      box(half+.21,height/2,mid,.42,height,length,concrete);
      box(0,height+.15,mid,half*2+.42,.30,length,roof);
      // Repeated concrete panel seams, ducts, and painted safety lines.
      for(var z=start+1;z<end;z+=4){
        [-1,1].forEach(function(side){
          box(side*(half-.04),.9,z,.07,1.62,.10,dark);
          box(side*(half-.06),2.16,z,.12,.13,3.82,metal);
          box(side*(half-.06),.24,z,.08,.13,3.82,safety);
          box(side*(half-.3),height-.42,z,.22,.23,3.9,amber);
        });
        box(0,height-.22,z,half*2-.2,.24,.25,metal);
        box(0,height-.37,z,.55,.10,1.8,light);
      }
    }
    room(-6,38,3.5,4.6);
    room(38,66,9.5,8.2);
    room(66,110,4.4,5.1);
    function gantry(z,half,height){
      box(-half+.13,height/2,z,.46,height,.62,metal);
      box(half-.13,height/2,z,.46,height,.62,metal);
      box(0,height-.15,z,half*2,.48,.62,metal);
      [-1,1].forEach(function(side){
        for(var y=.3;y<2.45;y+=.35)box(side*(half-.13),y,z-.34,.30,.14,.05,amber);
      });
    }
    for(var z=2;z<38;z+=9)gantry(z,3.5,4.6);
    for(var z2=70;z2<106;z2+=9)gantry(z2,4.4,5.1);
    // A completely original maintenance carrier track running through three rooms.
    for(var trackZ=-5;trackZ<109;trackZ+=1.7){
      box(0,.06,trackZ,2.1,.12,.32,dark);
    }
    [-1,1].forEach(function(side){
      box(side*.74,.17,52,.13,.19,115,rail);
      box(side*1.20,.08,52,.10,.07,115,safety);
    });
    // Freight lockers and inspection cabinets.
    for(var k=0;k<5;k++){
      var rz=6+k*6.1,side=k%2?1:-1,x=side*2.75;
      box(x,.74,rz,1.3,1.48,1.65,metal);
      box(x,1.09,rz-.85,.58,.33,.06,dark);
      box(x,1.09,rz-.90,.39,.18,.06,signal);
      box(x,.22,rz-.85,1.1,.12,.06,amber);
    }
    // Sector H exchange chamber: tall power columns, crosswalks and coolant conduits.
    for(var cz=43;cz<=63;cz+=10){
      [-1,1].forEach(function(side){
        var cx=side*6.9;
        box(cx,2.75,cz,2.35,5.5,2.4,metal);
        box(cx,3.5,cz-1.23,1.1,2.1,.1,dark);
        box(cx,3.7,cz-1.32,.63,1.45,.08,signal);
        box(cx,.31,cz,2.72,.62,2.8,amber);
        box(cx,5.7,cz,2.62,.35,2.75,rail);
        box(side*4.4,7.3,cz,.36,.36,8.5,amber);
        // Raised service platform and balustrade.
        box(side*6.8,2.02,cz,4.4,.25,7.6,metal);
        box(side*4.65,2.95,cz,.13,.13,7.6,safety);
        for(var j=0;j<4;j++)box(side*4.65,2.46,cz-3.4+j*2.2,.13,1.05,.13,rail);
      });
      box(0,7.45,cz,18.5,.55,.8,metal);
      box(0,7.06,cz,2.7,.15,.7,light);
    }
    // Transition edges, independently designed; open passages remain clear.
    [38,66].forEach(function(zz){
      box(0,5.7,zz,8.8,2.7,.48,concrete);
      [-1,1].forEach(function(s){box(s*6.9,4.1,zz,5.0,8.2,.55,concrete);box(s*3.65,2.2,zz,.43,4.4,.75,metal);});
    });
    // Arrival dock, amber striped buffer and illuminated access panel.
    for(var q=0;q<4;q++){
      var zz=76+q*7.25;
      box(-3.25,.30,zz,2.2,.60,7.2,metal);
      box(3.25,.30,zz,2.2,.60,7.2,metal);
      box(-2.2,.64,zz,.13,.07,7.2,safety);box(2.2,.64,zz,.13,.07,7.2,safety);
    }
    box(0,2.55,109.8,8.8,5.1,.4,concrete);
    box(0,2.05,109.50,3.0,4.1,.35,dark);
    box(0,2.05,109.26,.055,4.0,.05,amber);
    box(0,4.45,109.25,3.6,.35,.15,amber);
    for(var k2=0;k2<10;k2++)box(-3.85+k2*.85,.22,109.45,.47,.30,.12,k2%2?safety:dark);
    box(2.15,1.65,109.36,.47,.64,.12,metal);
    box(2.15,1.77,109.25,.28,.22,.05,signal);
    return new Float32Array(data);
  }
  function unit(v){var n=Math.hypot(v[0],v[1],v[2])||1;return v.map(function(x){return x/n;});}
  function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
  function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
  function view(eye,target){
    var z=unit(eye.map(function(v,i){return v-target[i];})),x=unit(cross([0,1,0],z)),y=cross(z,x);
    return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]);
  }
  function perspective(aspect){
    var f=1/Math.tan(72*Math.PI/360),near=.15,far=100;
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
  function smooth(t){return t*t*(3-2*t);}
  function create(canvas){
    var gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:false});
    if(!gl)return null;
    var program=createProgram(gl),geometry=mesh(),buffer=gl.createBuffer();
    if(!buffer)throw new Error('buffer allocation');
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,geometry,gl.STATIC_DRAW);
    gl.useProgram(program);
    var aPos=gl.getAttribLocation(program,'aPosition'),aColor=gl.getAttribLocation(program,'aColor'),uMatrix=gl.getUniformLocation(program,'uViewProjection');
    gl.enableVertexAttribArray(aPos);gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,24,0);
    gl.enableVertexAttribArray(aColor);gl.vertexAttribPointer(aColor,3,gl.FLOAT,false,24,12);
    gl.enable(gl.DEPTH_TEST);gl.clearColor(.10,.125,.106,1);
    var stopped=false;
    function draw(progress,still){
      if(stopped||gl.isContextLost())return false;
      var rect=canvas.getBoundingClientRect();
      if(rect.width<1||rect.height<1)return true;
      var aspect=rect.width/rect.height;
      var w=Math.min(854,Math.max(280,Math.round(rect.width))),h=Math.max(180,Math.round(w/aspect));
      if(h>540){h=540;w=Math.round(h*aspect);}
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h);
      var p=Math.max(0,Math.min(1,progress));
      // Smooth departure/arrival, gentle original inspection-camera pan in exchange hall.
      var z=3+94*(.18*p+.82*smooth(p)),look=Math.sin(p*Math.PI*2)*.24;
      var hall=Math.max(0,1-Math.abs(z-52)/17);
      var sway=still?0:Math.sin(p*40)*.025;
      var eye=[sway,1.72+hall*.28,z],target=[look+hall*1.6,1.86+hall*.40,z+8];
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uMatrix,false,multiply(perspective(w/h),view(eye,target)));
      gl.drawArrays(gl.TRIANGLES,0,geometry.length/6);
      return gl.getError()===gl.NO_ERROR;
    }
    return {draw:draw,vertexCount:geometry.length/6,dispose:function(){if(stopped)return;stopped=true;gl.deleteBuffer(buffer);gl.deleteProgram(program);}};
  }
  window.SectorHRenderer={create:create};
})();
