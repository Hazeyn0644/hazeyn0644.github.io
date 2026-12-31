/* BM9 — shared, original, world-space materials. No sampled image assets. */
(function(){
  'use strict';
  const source=[
    'float hHash(vec2 q){q=fract(q*vec2(.1031,.11369));q+=dot(q,q.yx+19.19);return fract(q.x*q.y);}',
    'float hNoise(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.0-2.0*f);return mix(mix(hHash(i),hHash(i+vec2(1,0)),f.x),mix(hHash(i+vec2(0,1)),hHash(i+vec2(1,1)),f.x),f.y);}',
    'float hSurface(vec3 p,vec3 n,float m,float d){',
    ' vec2 uv=abs(n.y)>.6?p.xz:(abs(n.x)>.6?p.zy:p.xy);',
    ' float fade=1.0-smoothstep(9.0,35.0,d);',
    ' float stains=hNoise(uv*.73)*.20+hNoise(uv*3.2)*.12;',
    ' float pores=(hHash(floor(uv*33.0))-.5)*.13*fade;',
    ' if(m<.5){vec2 t=fract(uv*vec2(.48,.92));vec2 edge=min(t,1.0-t);float seam=smoothstep(.012,.032,min(edge.x,edge.y));',
    '  float runoff=hNoise(vec2(uv.x*8.0,uv.y*.32))*.11;float dirt=abs(n.y)<.6?(1.0-smoothstep(.1,.75,mod(p.y,6.0)))*.13:0.0;',
    '  return (.81+stains+pores-runoff-dirt)*mix(.62,1.0,seam);}',
    ' if(m<1.5){float brush=(hHash(floor(uv*vec2(5.0,75.0)))-.5)*.18*fade;float scratch=step(.985,hHash(vec2(floor(uv.x*34.0),floor(uv.y*2.0))));return .87+stains*.46+brush-scratch*.17*fade;}',
    ' return .90+stains*.50+pores*.6;',
    '}',
    'float hReflect(vec3 n,vec3 l,vec3 e,float m){if(m<.5||m>2.5)return 0.0;vec3 h=normalize(normalize(l)+normalize(e));return pow(max(dot(n,h),0.0),m<1.5?12.0:22.0)*(m<1.5?.16:.07)/(1.0+.045*dot(l,l));}'
  ].join('\n');
  window.SectorHMaterials={source};
})();
