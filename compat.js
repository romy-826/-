(function(){'use strict';
var root=document.documentElement, dlg=document.getElementById('modal'), veil=document.getElementById('veil'), app=document.getElementById('app'), topPad=0, sideA=0, sideB=0, bottomPad=0, pending=false;
dlg.open=false;
dlg.show=function(){dlg.open=true;dlg.setAttribute('open','');};
dlg.close=function(){if(!dlg.open)return;dlg.open=false;dlg.removeAttribute('open');veil.hidden=true;dlg.dispatchEvent(new Event('close'));};
function layout(){var rot=root.classList.contains('turn-screen'),w=app.clientWidth,h=app.clientHeight;if(!w||!h)return;var band=42+(rot?sideA:topPad),left=rot?topPad:sideA,right=rot?bottomPad:sideB,bottom=rot?sideB:bottomPad;var stageW=Math.min(Math.max(100,w-left-right),Math.max(100,h-band-bottom)*1280/543);var style=root.style;style.setProperty('--offline-stage-width',stageW+'px');style.setProperty('--offline-stage-height',stageW*543/1280+'px');style.setProperty('--offline-head',band+'px');style.setProperty('--offline-top',(rot?sideA:topPad)+'px');style.setProperty('--offline-left',left+'px');style.setProperty('--offline-right',right+'px');style.setProperty('--offline-bottom',bottom+'px');}
function apply(info){if(!info)return;var safe=info.safeArea||{},m=info.menuButtons||{},valid=function(r){return r&&r.width>0&&r.height>0;};var bounds=valid(m.capsule)?[m.capsule]:[m.back,m.me,m.share].filter(valid);topPad=bounds.reduce(function(n,r){return Math.max(n,r.bottom);},safe.top||0);sideA=safe.left||0;sideB=Math.max(0,info.windowWidth&&safe.right?info.windowWidth-safe.right:0);bottomPad=Math.max(0,info.windowHeight&&safe.bottom?info.windowHeight-safe.bottom:0);layout();}
var xhs=window.xhs, api=xhs&&xhs.miniTool, launch=xhs&&xhs.launchOptions, env=launch&&launch.miniToolEnv;
var build=env&&env.buildVersion;
if(env&&env.windowInfo)apply(env.windowInfo);
function refresh(){layout();if(pending||!api||typeof api.getWindowInfo!=='function'||(build&&Math.floor(Number(build)/1000)<9490))return;pending=true;Promise.resolve().then(function(){return api.getWindowInfo();}).then(function(info){pending=false;apply(info);},function(){pending=false;});}
window.addEventListener('resize',function(){requestAnimationFrame(refresh);});document.addEventListener('visibilitychange',function(){if(!document.hidden)refresh();});window.addEventListener('load',refresh);
// Scope keyboard focus to the displayed modal even without native inert.
document.addEventListener('keydown',function(e){if(!dlg.open||e.key!=='Tab')return;var nodes=Array.prototype.filter.call(dlg.querySelectorAll('button:not([disabled]),textarea,input:not([disabled]),[href]'),function(el){return el.offsetWidth&&el.offsetHeight;});if(!nodes.length){e.preventDefault();dlg.focus();return;}var i=nodes.indexOf(document.activeElement);if(i<0||(e.shiftKey?i===0:i===nodes.length-1)){e.preventDefault();nodes[e.shiftKey?nodes.length-1:0].focus();}});
layout();requestAnimationFrame(refresh);
})();
