if(document.getElementById("gas")){document.getElementById("stage").innerHTML='\n<canvas id="view" aria-label="\u6C5F\u82CF\u5927\u5B66\u6821\u56ED 3D \u573A\u666F"></canvas>\n<output id="frameInfo" hidden>\u6B63\u5728\u6D4B\u91CF\u5E27\u7387\u2026</output>\n<div id="film"></div>\n<div id="cover">\n <div class="brand"><div class="flag"><i data-icon="pin"></i> \u9547\u6C5F\u3000/\u3000\u5B66\u5E9C\u8DEF 301 \u53F7</div>\n <h1>\u6C5F\u5927\u6F2B\u6E38</h1>\n <svg class="swoosh" viewBox="0 0 450 31" preserveAspectRatio="none"><path d="M3 20C118 3 308 -1 449 11C356 10 206 14 98 26L125 21L24 30L34 26L0 29Z" fill="currentColor"/></svg>\n <div class="subtitle">JIANGSU UNIVERSITY <span></span> CAMPUS DRIVE</div>\n <div class="byline">\u4F5C\u8005\uFF1A<strong>Cheese Jiang</strong></div>\n <div id="play"><button id="start" class="yellow">\u8FDB\u5165\u6821\u56ED</button><button id="corridor"><i data-icon="snow"></i> \u96EA\u4E2D\u8FDE\u5ECA</button><button id="guide" aria-label="\u89E6\u63A7\u6307\u5357"><i data-icon="pad"></i><span>\u64CD\u4F5C\u6307\u5357</span></button></div>\n <noscript><p class="previewHelp">\u8BF7\u5728\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u672C\u7F51\u5740\uFF0C\u5E76\u542F\u7528 JavaScript\u3002</p></noscript>\n <div id="loading" role="status"><span id="loadText">\u6B63\u5728\u8F7D\u5165\u6E38\u620F\u2026</span><div id="loadBar"></div></div>\n <div id="rotateHint"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="2" y="6" width="20" height="12" rx="3"/><path d="M18 10v4"/></svg><span>\u8FDB\u5165\u540E\u6A2A\u63E1\u624B\u673A\uFF0C\u53CC\u624B\u64CD\u4F5C</span></div>\n <div id="keyboardHint"><kbd>WASD</kbd> \u79FB\u52A8\u6216\u9A7E\u9A76\u3000<kbd>F</kbd> \u4E0A\u4E0B\u8F66\u3000<kbd>M</kbd> \u5730\u56FE</div>\n <aside id="installGuide" aria-labelledby="installTitle" hidden>\n <div class="installTitle">\n  <strong id="installTitle">\u6E38\u620F\u5B89\u88C5\u6559\u7A0B</strong><span id="browserName"></span>\n  <button id="installDetails" type="button" aria-haspopup="dialog">\u8BE6\u60C5</button>\n </div>\n <p id="browserStep"></p>\n <p id="pasteStep" hidden><button id="installCopy" type="button">\u590D\u5236\u94FE\u63A5</button><span>\uFF0C\u7C98\u8D34\u5230\u624B\u673A\u6D4F\u89C8\u5668\u6253\u5F00\u3002</span></p>\n <div id="applePath" class="installPath">\n  <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 9H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-3M12 14V2m-4 4 4-4 4 4"/></svg>\u5171\u4EAB</span>\n  <b aria-hidden="true">\u203A</b>\n  <span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><path d="M12 7.5v9m-4.5-4.5h9"/></svg>\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55</span>\n  <b aria-hidden="true">\u203A</b>\n  <span>\u6DFB\u52A0</span>\n </div>\n <p id="menuPath" hidden></p>\n <p id="installHint"></p>\n</aside>\n<dialog id="installSheet" aria-labelledby="sheetHeading">\n <div class="sheetHeading">\n  <img width="48" height="48" src="assets/icon-180.png" alt="">\n  <div><strong id="sheetHeading">\u5B89\u88C5\u6C5F\u5927\u6F2B\u6E38</strong><small>\u6DFB\u52A0\u540E\uFF0C\u70B9\u56FE\u6807\u5C31\u80FD\u73A9</small></div>\n  <button id="sheetClose" type="button" data-icon="x" aria-label="\u5173\u95ED\u5B89\u88C5\u6307\u5357" autofocus></button>\n </div>\n <label class="guidePicker" for="guideBrowser">\u6D4F\u89C8\u5668<select id="guideBrowser"></select></label>\n <ol id="installSteps" aria-live="polite"></ol>\n <button id="sheetNative" type="button" class="yellow" hidden>\u4E00\u952E\u5B89\u88C5</button>\n <div class="installActions">\n  <button id="sheetCopy" type="button">\u590D\u5236\u6E38\u620F\u94FE\u63A5</button>\n  <button id="sheetConfirm" type="button" class="yellow">\u77E5\u9053\u4E86</button>\n </div>\n</dialog>\n<button id="pauseInstall" type="button" aria-haspopup="dialog" hidden>\u5B89\u88C5\u6307\u5357</button>\n\n </div>\n <span class="edition">JSU\u3000 /\u3000 \u9547\u6C5F\u672C\u90E8</span>\n</div>\n<nav id="utilities">\n <button id="installGame" hidden type="button" class="yellow" aria-haspopup="dialog">\u5B89\u88C5\u6307\u5357</button><button id="copyLink" type="button">\u590D\u5236\u94FE\u63A5</button>\n <button id="quality" title="\u5207\u6362\u753B\u8D28 (Q)" aria-label="\u5207\u6362\u753B\u8D28">\u5747\u8861</button>\n <button id="weather" title="\u6674\u5929\u4E0E\u51AC\u96EA (T)" aria-label="\u5207\u6362\u964D\u96EA" data-icon="snow"></button>\n <button id="sound" title="\u73AF\u5883\u97F3\u6548 (B)" aria-label="\u5207\u6362\u97F3\u6548" data-icon="mute"></button>\n <button id="light" title="\u5207\u6362\u663C\u591C (N)" aria-label="\u5207\u6362\u663C\u591C" data-icon="moon"></button>\n <button id="mobC" class="live" data-icon="eye" aria-label="\u5207\u6362\u89C6\u89D2"></button>\n <button id="full" title="\u5207\u6362\u5168\u5C4F" aria-label="\u5207\u6362\u5168\u5C4F" data-icon="full"></button>\n <button id="pause" class="live" title="\u6682\u505C (Esc)" aria-label="\u6682\u505C" data-icon="pause"></button>\n</nav>\n<div id="hud" class="live">\n <button id="mission" title="\u6253\u5F00\u6821\u56ED\u5730\u56FE"><span class="seal" data-icon="flag"></span><div><small id="count">\u6821\u56ED\u96C6\u7AE0\u30000 / 12</small><b id="quest">\u5B66\u5E9C\u8DEF\u4E00\u53F7\u95E8</b></div><span id="meters"></span></button>\n <button id="radar" title="\u6253\u5F00\u6821\u56ED\u5730\u56FE" aria-label="\u6253\u5F00\u5730\u56FE"><canvas id="mini" width="320" height="320"></canvas><b id="loc"></b></button>\n <div id="speedbox"><strong id="speed">00</strong><span>km/h</span><div id="gauge"></div></div>\n <div id="pin"><i data-icon="flag"></i><span id="label"></span></div>\n <div id="hint"></div>\n <div id="keys"></div>\n <div id="compare" hidden><button id="prevView" title="\u4E0A\u4E00\u673A\u4F4D [ " aria-label="\u4E0A\u4E00\u673A\u4F4D">\u2039</button><a id="matchView" target="_blank" rel="noopener noreferrer" title="\u6309\u5F53\u524D\u8F6C\u89D2\u6253\u5F00\u767E\u5EA6\u5168\u666F\uFF0C\u65B9\u5411\u8FD1\u4F3C">\u540C\u5411\u5168\u666F \u2197</a><button id="nextView" title="\u4E0B\u4E00\u673A\u4F4D ] " aria-label="\u4E0B\u4E00\u673A\u4F4D">\u203A</button></div>\n <button id="action" class="yellow"></button>\n <div id="touch">\n  <div id="joy" role="group" aria-label="\u79FB\u52A8\u6447\u6746"><div class="arrows"></div><div id="knob"></div></div>\n  <button id="jump"><i data-icon="jump"></i><span id="jumpText">\u8DF3\u8DC3</span></button>\n  <button id="mobMap" aria-label="\u6821\u56ED\u5730\u56FE"><i data-icon="map"></i>\u5730\u56FE</button>\n  <button id="rear" data-icon="rear" aria-label="\u6309\u4F4F\u56DE\u770B"></button>\n  <button id="horn" data-icon="horn" aria-label="\u9E23\u7B1B"></button>\n  <button id="brake" class="pedal"><i data-icon="brake"></i>\u5239\u8F66</button>\n </div>\n</div>\n<div id="toast" role="status"></div>\n<div id="modal" hidden>\n <section id="help" hidden>\n  <div class="row"><h2 id="htitle">\u89E6\u63A7\u6307\u5357</h2><button id="resume" class="yellow">\u8FD4\u56DE</button></div>\n  <div class="tips touchTips">\n   <p><b>\u6B65\u884C</b>\u5DE6\u624B\u63A8\u6447\u6746\u79FB\u52A8\uFF0C\u63A8\u5230\u5E95\u5954\u8DD1\u3002\u53F3\u624B\u6ED1\u52A8\u753B\u9762\u8F6C\u52A8\u89C6\u89D2\u3002</p>\n   <p><b>\u9A7E\u9A76</b>\u9760\u8FD1\u8F66\u70B9\u4E0A\u8F66\u3002\u6447\u6746\u4E0A\u63A8\u524D\u8FDB\uFF0C\u4E0B\u62C9\u51CF\u901F\u518D\u5012\u8F66\uFF0C\u659C\u63A8\u8FB9\u5F00\u8FB9\u8F6C\u3002\u53F3\u4FA7\u5239\u8F66\u53EF\u505C\u7A33\u3002</p>\n   <p><b>\u63A2\u7D22</b>\u70B9\u5DE6\u4E0A\u89D2\u5730\u56FE\u5BFC\u822A\u6216\u4F20\u9001\u3002\u70B9\u773C\u775B\u5207\u6362\u89C6\u89D2\uFF0C\u6309\u4F4F\u56DE\u8F6C\u7BAD\u5934\u5411\u540E\u770B\u3002</p>\n   <p><b>\u6A2A\u5C4F</b>\u6A2A\u63E1\u624B\u673A\uFF0C\u70B9\u53F3\u4E0A\u89D2\u5168\u5C4F\u952E\u3002\u82E5\u6D4F\u89C8\u5668\u4FDD\u7559\u5DE5\u5177\u680F\uFF0C\u53EF\u5C1D\u8BD5\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u540E\u6253\u5F00\u3002</p>\n  </div>\n  <div class="tips keyboardTips">\n   <p><b>\u6B65\u884C</b>WASD \u79FB\u52A8\uFF0CShift \u5954\u8DD1\uFF0C\u7A7A\u683C\u8DF3\u8DC3\u3002\u9760\u8FD1\u540C\u5B66\u6309 E \u4EA4\u8C08\uFF0C\u9760\u8FD1\u8F66\u8F86\u6309 F \u4E0A\u4E0B\u8F66\u3002</p>\n   <p><b>\u9A7E\u9A76</b>W \u52A0\u901F\uFF0CS \u51CF\u901F\u518D\u5012\u8F66\uFF0CA / D \u8F6C\u5411\u3002\u7A7A\u683C\u624B\u5239\uFF0CE \u9E23\u7B1B\uFF0C\u6309\u4F4F C \u56DE\u770B\u3002</p>\n   <p><b>\u89C6\u89D2</b>\u62D6\u52A8\u9F20\u6807\u73AF\u89C6\uFF0C\u5355\u51FB\u753B\u9762\u9501\u5B9A\u6216\u91CA\u653E\u9F20\u6807\u3002V \u5207\u6362\u89C6\u89D2\uFF0CK \u62CD\u7167\uFF0CP \u9690\u85CF\u754C\u9762\u3002</p>\n   <p><b>\u63A2\u7D22</b>M \u6253\u5F00\u5730\u56FE\uFF0CR \u56DE\u5230\u9053\u8DEF\uFF0CG \u6311\u6218\u8D76\u65E9\u516B\u3002\u6309 Q \u5207\u6362\u753B\u8D28\uFF0CEsc \u6682\u505C\u6216\u8FD4\u56DE\u3002</p>\n  </div>\n  <div class="quick live">\n   <button id="recover">\u56DE\u5230\u9053\u8DEF</button><button id="snapshot">\u62CD\u7167</button>\n   <button id="spring">\u6885\u82B1\u5B63</button><button id="stats">\u5E27\u7387</button>\n   <button id="reset">\u56DE\u5230\u6821\u95E8</button><button id="retry">\u91CD\u542F\u96C6\u7AE0</button>\n  </div>\n  <a id="lastImage" hidden download><img id="lastPhoto" alt=""><span>\u4FDD\u5B58\u6700\u8FD1\u7684\u7167\u7247</span></a>\n </section>\n <section id="map" hidden>\n  <div class="row"><h2>\u6821\u56ED\u5730\u56FE <small id="progress"></small></h2><div class="racebox"><small id="best"></small><button id="race">\u8D76\u65E9\u516B</button></div><button data-icon="x" id="close" aria-label="\u5173\u95ED\u5730\u56FE"></button></div>\n  <div id="explore"><div id="chart"><canvas id="mapSurface" width="1200" height="1080"></canvas><div id="attribution">\xA9 OpenStreetMap contributors \xB7 ODbL / Copernicus DEM</div></div>\n  <div id="directory"><input id="find" placeholder="\u641C\u7D22\u697C\u540D\u3001\u98DF\u5802\u6216\u5BBF\u820D\u53F7" aria-label="\u641C\u7D22\u6821\u56ED\u5730\u70B9" maxlength="30" autocomplete="off"><div id="tabs"></div><div id="places"></div><div id="elevation"><div><span>\u6CBF\u9014\u5730\u52BF\u4F30\u7B97</span><span id="rise"></span></div><canvas id="profile" width="720" height="78"></canvas></div><small id="accuracy">\u91D1\u8272\u4E3A\u9053\u8DEF\uFF0C\u7EFF\u8272\u4E3A\u6B65\u884C\u3002\u300C\u7EA6\u300D\u8868\u793A\u697C\u53F7\u63A8\u6D4B\u3002</small></div></div>\n  <div id="mapactions"><div><b id="destination"></b> <a id="evidence" target="_blank" rel="noopener noreferrer" hidden></a><p id="story"></p></div><div class="buttonline"><button id="warp">\u5FEB\u901F\u524D\u5F80</button><button id="navigate" class="yellow">\u8BBE\u4E3A\u76EE\u7684\u5730</button></div></div>\n </section>\n</div>\n<div id="error" role="alert" hidden></div>\n';const sheet=Array.from(document.querySelectorAll("head style")).find(s=>s.textContent.includes("#knob"));if(sheet)sheet.textContent=`@font-face{font-family:Brush;src:url(data:font/ttf;base64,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) format('truetype');font-display:swap}
:root{font:15px/1.35 "PingFang SC","Microsoft YaHei UI",system-ui,sans-serif;color:#fff;background:#10242e;--yellow:#ffdb54;--glass:rgba(10,29,40,.73);--rim:#ffffff52;--unit:1vh}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
html,body{margin:0;overflow:hidden;overscroll-behavior:none;width:100%;height:100%}
body{position:fixed;inset:0}
button,input{font:inherit;color:inherit}
button{appearance:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid var(--rim);background:var(--glass);box-shadow:0 2px 8px #08192228;border-radius:12px;min-height:40px;padding:8px 15px;white-space:nowrap;font-weight:650;touch-action:manipulation}
button:disabled{opacity:.43}
button:active,button.held{background:#386174;border-color:white}
button.yellow{color:#152732;background:var(--yellow);border-color:#fff5a3}
button.yellow:active{background:#fff2ad}
button:focus-visible,a:focus-visible{outline:2px solid var(--yellow)}
a{color:#a3e5db;text-underline-offset:3px}
i{display:inline-flex;font-style:normal}
button svg,i svg,.seal svg{width:21px;height:21px;flex:none;display:block}
[hidden],.intro .live,body:not(.intro) #cover,.clean #hud,.clean #utilities,.clean #toast,.overlay #hud,.overlay #utilities,.overlay #cover,body:not(.desktop) #keys,#action:empty,#hint:empty,#toast:empty{display:none!important}
#stage{position:absolute;inset:0 auto auto 0;overflow:hidden;width:100%;height:100%;transform-origin:0 0;
 --lt:env(safe-area-inset-left,0px);--rt:env(safe-area-inset-right,0px);--tp:env(safe-area-inset-top,0px);--bt:env(safe-area-inset-bottom,0px);
 --l:max(12px,calc(var(--lt) + 7px));--r:max(12px,calc(var(--rt) + 7px));--t:max(10px,calc(var(--tp) + 6px));--b:max(14px,calc(var(--bt) + 6px));
 --control:clamp(40px,calc(var(--unit)*10.5),50px);--stick:clamp(102px,calc(var(--unit)*31),152px);
 --key:clamp(61px,calc(var(--unit)*18),84px);--radar:clamp(62px,calc(var(--unit)*21),110px)}
.turned #stage{left:100%;transform:rotate(90deg);
 --lt:env(safe-area-inset-top,0px);--rt:env(safe-area-inset-bottom,0px);--tp:env(safe-area-inset-right,0px);--bt:env(safe-area-inset-left,0px)}
#view,#cover,#film,#hud,#modal{position:absolute;inset:0;width:100%;height:100%}
#view,#hud,#touch,#joy,#jump,#rear,.pedal,#film{touch-action:none}
#view{display:block}
#film,#hud,#touch,#cover,#toast,#frameInfo{pointer-events:none}
#cover button,#hud button,#joy,#matchView{pointer-events:auto}
#film{background:linear-gradient(0deg,#07121e44,transparent 25%)}
.clean #film{opacity:0}
.intro #film{background:linear-gradient(88deg,rgba(6,24,36,.84),#071d315e 44%,#091f2f09 68%),linear-gradient(0deg,#06202e63,transparent 40%),url(data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=) 51% 50%/cover}
.brand{position:absolute;left:max(calc(var(--l) + 14px),6%);top:49%;transform:translateY(-50%);width:65%;text-shadow:0 2px 12px #10263166}
.flag{font-size:clamp(11px,calc(var(--unit)*3.1),15px);letter-spacing:2px;display:flex;gap:7px;align-items:center;font-weight:650;margin:0 0 3px 2px}
.flag i{color:var(--yellow)}
h1{margin:0 0 0 -.04em;font:normal clamp(46px, min(10.3vw,calc(var(--unit)*19)),160px)/1.15 Brush,"STKaiti",serif;letter-spacing:-.065em;white-space:nowrap;transform:rotate(-5deg) skew(-7deg);transform-origin:left bottom;text-shadow:0 .04em 0 #16303e82,0 6px 18px #17273844;position:relative;top:.25em}
.turned h1{font-size:clamp(46px,calc(var(--unit)*19),115px)}
.swoosh{display:block;color:var(--yellow);height:calc(var(--unit)*4);width:min(63%,calc(var(--unit)*72));transform:rotate(-4deg);margin:2px 0 0 -.5em}
.subtitle{font:bold clamp(9px,calc(var(--unit)*2.65),14px) Arial,sans-serif;letter-spacing:.18em;display:flex;gap:12px;align-items:center;white-space:nowrap;margin:9px 0 0 4px}
.subtitle span{width:22px;height:1px;background:#ffffffe0}
.byline{display:flex;align-items:baseline;margin:clamp(7px,calc(var(--unit)*2.3),17px) 0 0 4px;font-size:clamp(12px,calc(var(--unit)*3.25),17px);letter-spacing:.045em;font-weight:600;color:var(--yellow);text-shadow:0 1px 5px #071727}
.byline strong{font:700 1.12em/1.2 Arial,sans-serif;color:white;letter-spacing:.045em}
.previewHelp{max-width:26em;line-height:1.55;font-size:13px;background:#0b2134dc;border-radius:9px;padding:10px}
body:not(.intro) #saveGame{display:none}
#saveGame{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:var(--control);background:var(--glass);border:1px solid var(--rim);padding:0 12px;color:white;border-radius:30px;font-size:13px;font-weight:650;white-space:nowrap;text-decoration:none;touch-action:manipulation}
#saveGame svg{width:17px;height:17px;color:var(--yellow)}
#saveGame:active{background:#386174}
.edition{position:absolute;bottom:var(--b);right:var(--r);font-size:10px;font-weight:650;letter-spacing:2px;color:#fffd}
#play{display:none;gap:9px;margin:clamp(14px,calc(var(--unit)*4.7),48px) 0 0}
.available:not(.starting) #play{display:flex}
#play button{height:clamp(44px,calc(var(--unit)*12),60px);padding:0 14px;flex:none;font-size:clamp(13px,calc(var(--unit)*3.7),18px)}
#play #start{font-weight:800;gap:14px;padding:0 18px}
#play #guide{aspect-ratio:1;min-width:44px;padding:0 10px}
#guide span{display:none}
#rotateHint{color:#ffffffe0;display:flex;gap:8px;font-size:12px;align-items:center;margin:14px 0 0 3px}
#rotateHint svg{width:18px;height:18px;color:#fff}
#loading{margin:28px 0 0 4px;width:min(95%,305px);font-size:14px;letter-spacing:1px}
.available:not(.starting) #loading{display:none}
#loadBar{position:relative;border-radius:10px;background:#ffffff38;height:4px;margin-top:10px;overflow:hidden}
#loadBar:before,#loadBar:after{content:"";display:block;position:absolute;height:100%;border-radius:6px;background:var(--yellow);width:var(--progress,7%)}
#loadBar:before{width:27%;background:#fff6bb70;animation:runway 1.6s linear infinite}
@keyframes runway{from{transform:translateX(-100%)}to{transform:translateX(410%)}}
.starting nav{display:none}
.upright .brand{top:auto;left:7%;bottom:max(9%,var(--b));transform:none;width:88%}
.upright h1{font-size:min(21.5vw,138px)}
.upright .swoosh{width:min(78vw,540px);height:4.7vw}
.upright .flag{font-size:12px}
.upright .subtitle{font-size:clamp(8px,2.54vw,13px)}
.upright.intro #film{background:linear-gradient(0deg,#071d2dfc 0%,#0b2237c9 28%,#1624320c 67%),url(data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=) 65% 50%/cover}
.upright #play{gap:7px;margin-top:22px}
.upright #play button{font-size:14px;height:50px;padding:0 12px;gap:6px}
.upright #guide{width:46px}
.upright #rotateHint{margin-top:18px}
.upright .edition,.short .edition{display:none}
@media(max-width:370px){.upright #play button{padding:0 9px;font-size:13px}.upright #play #corridor i{display:none}}
nav{position:absolute;top:var(--t);right:var(--r);display:flex;align-items:center;gap:6px;z-index:4}
nav button,#close,#rear,#horn{position:static;width:var(--control);height:var(--control);min-height:0;min-width:0;padding:0;border-radius:50%;flex:none}
nav svg,#rear svg,#horn svg{width:20px;height:20px}
#quality{font-size:13px;width:calc(var(--control) + 20px);border-radius:30px}
#weather.on{background:#e0f6ff;color:#19364e}
#full[aria-pressed=true]{color:var(--yellow)}
.intro #weather,.intro #light,.intro #sound{display:none}
#mission,#radar,#mobMap{position:absolute}
#mission{top:var(--t);left:calc(var(--l) + var(--radar) + 6px);padding:5px 10px;text-align:left;font-size:13px;max-width:min(32%,240px);height:46px;gap:6px;border-radius:13px;border-color:#ffffff35}
#mission .seal{display:none}
#mission div{min-width:0;overflow:hidden}
#count,#quest{display:block;text-overflow:ellipsis;overflow:hidden}
#count{font-size:10px;color:#dfedf3;font-weight:500}
#quest{font-weight:600}
#meters{font:bold 12px Arial;color:var(--yellow)}
#radar{top:var(--t);left:var(--l);height:var(--radar);width:var(--radar);border:2px solid #fff9;border-radius:50%;overflow:hidden;background:#21424e;padding:0;box-shadow:0 1px 9px #0b152e50}
#mini{display:block;width:100%;height:100%}
#loc{display:none}
#mobMap{font-size:12px;top:calc(var(--t) + var(--radar) - 14px);left:calc(var(--l) + var(--radar)*.5 - 31px);height:28px;min-height:28px;width:62px;gap:4px;border-radius:20px;padding:0;background:#102d40df}
#mobMap svg{width:14px}
#compare{display:flex;position:absolute;gap:4px;top:calc(var(--t) + 52px);left:calc(var(--l) + var(--radar) + 6px)}
#compare button,#matchView{height:36px;min-height:36px}
#compare button{width:38px;padding:0;font:26px/1 Arial}
#matchView{border:1px solid var(--rim);background:var(--glass);border-radius:10px;font-size:12px;padding:0 8px;text-decoration:none;display:flex;align-items:center;color:var(--yellow)}
#pin{position:absolute;transform:translate(-50%,-100%);display:flex;align-items:center;flex-direction:column;filter:drop-shadow(0 1px 3px #0006)}
#pin i{background:var(--yellow);color:#192f38;padding:5px;border:2px solid #fff;border-radius:50%}
#pin svg{width:17px;height:17px}
#label{display:none}
#pin:after{content:'';height:14px;background:linear-gradient(var(--yellow),transparent);width:3px}
#toast,#hint,#frameInfo{position:absolute;max-width:52%;left:50%;transform:translateX(-50%);border-radius:12px;background:#0f2535dc;padding:8px 13px;box-shadow:0 2px 9px #0002;z-index:6;top:calc(var(--t) + var(--control) + 10px);font-size:13px;text-align:center}
#toast{border-bottom:2px solid var(--yellow);text-wrap:balance}
#frameInfo{top:auto;bottom:var(--b);font:11px monospace}
#touch{position:absolute;inset:0}
#joy{position:absolute;left:calc(var(--l) + 18px);bottom:calc(var(--b) + 9px);width:var(--stick);height:var(--stick);border-radius:50%;background:#0f223255;border:2px solid #fff7;box-shadow:inset 0 0 0 5px #19304223,0 3px 16px #0c213739}
#knob{position:absolute;inset:29%;border-radius:50%;background:radial-gradient(circle at 48% 38%,#fff,#d7e4e9dc);border:2px solid #fff9;box-shadow:0 3px 9px #08122255;will-change:transform}
.held #knob{background:var(--yellow);border-color:#fff6ba}
.arrows,.arrows:after{position:absolute;inset:8%}
.arrows:after{content:'';inset:0;transform:rotate(90deg)}
.arrows,.arrows:after{background:linear-gradient(#fffd,#fffd) center top/16% 3px no-repeat,linear-gradient(#fffd,#fffd) center bottom/16% 3px no-repeat;border-radius:8px}
.driving .arrows,.driving .arrows:after{background:none}
.driving .arrows:before,.driving .arrows:after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,transparent 42%,white 43% 64%,transparent 65%) calc(50% - 3px) top/7px 9px no-repeat,linear-gradient(45deg,transparent 42%,white 43% 64%,transparent 65%) calc(50% + 3px) top/7px 9px no-repeat,linear-gradient(45deg,transparent 36%,white 37% 57%,transparent 58%) calc(50% - 3px) bottom/7px 9px no-repeat,linear-gradient(135deg,transparent 36%,white 37% 57%,transparent 58%) calc(50% + 3px) bottom/7px 9px no-repeat}
#jump,#brake,#rear,#horn,#action{position:absolute;right:calc(var(--r) + 12px);bottom:calc(var(--b) + 9px);touch-action:none}
#jump,.pedal{width:var(--key);height:var(--key);padding:0;flex-direction:column;gap:3px;border-radius:50%;font-size:14px;background:#112837ab;border:1.5px solid #fffc;text-shadow:0 1px 2px #0004}
#jump.held,.pedal.held{background:#fff6b4;color:#142c3a;text-shadow:none}
#action{bottom:calc(var(--b) + 14px + var(--key)*.16);right:calc(var(--r) + var(--key) + 24px);height:calc(var(--key)*.72);border-radius:40px;min-width:calc(var(--key)*1.17);z-index:2}
#rear{bottom:calc(var(--b) + 19px + var(--key));right:calc(var(--r) + 12px + (var(--key) - var(--control))*.5)}
#rear.held{background:#ffdf69;color:#183340}
body:not(.driving) .pedal,body:not(.driving) #horn{display:none}
.driving #action,.driving #horn,.driving #rear{bottom:calc(var(--b) + var(--key)*1.12 + 21px)}
.driving #jump{right:calc(var(--r) + var(--key)*1.12 + 24px);bottom:calc(var(--b) + var(--key)*.56 - var(--control)*.5 + 9px);width:calc(var(--control) + 16px);height:var(--control);border-radius:30px;font-size:13px}
.driving #jump i{display:none}
.driving #action{right:calc(var(--r) + 12px);min-width:calc(var(--control) + 20px);padding:0 10px;background:var(--glass);color:white;border:1px solid var(--rim);height:var(--control);font-size:13px}
.driving #rear{right:calc(var(--r) + var(--control) + 42px)}
.driving #horn{right:calc(var(--r) + var(--control)*2 + 52px)}
#brake{width:calc(var(--key)*1.12);height:calc(var(--key)*1.12);font-size:16px;background:#382128bf;border-color:#ffdbcd}
#brake svg{color:#ffb69c;width:25px;height:25px}
#brake.held{background:#ffb5a2}
#brake.held svg{color:inherit}
#speedbox{position:absolute;left:50%;bottom:calc(var(--b) + 10px);transform:translateX(-50%);font:bold italic 13px Arial;text-shadow:0 1px 6px #14222b}
#speed{font-size:clamp(30px,calc(var(--unit)*9.5),51px);margin-right:5px}
#gauge{margin-top:3px;height:4px;background:linear-gradient(to right,var(--yellow) var(--load),#162c3ba6 var(--load))}
#modal{display:flex;background:#0614229c;padding:var(--t) var(--r) var(--b) var(--l);overflow:auto;z-index:10;backdrop-filter:blur(5px)}
section{width:min(100%,740px);margin:auto;padding:14px 18px;background:#122936fa;border:1px solid #ffffff3b;border-radius:20px;box-shadow:0 10px 48px #0003}
.row,#mapactions,.buttonline,.racebox{display:flex;gap:8px;align-items:center}
.row,#mapactions{justify-content:space-between}
h2{font-size:20px;margin:0;white-space:nowrap}
#resume{min-width:95px;font-size:14px}
.tips{display:grid;grid-template-columns:1fr 1fr;gap:13px 20px;padding:14px 0 9px}
.tips p{margin:0;font-size:13px;line-height:1.55;color:#e1edf2}
.tips b{float:left;color:var(--yellow);margin-right:8px}
.quick{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:10px;border-top:1px solid #ffffff26;padding-top:10px}
.quick button{font-size:13px;padding:0 6px;border-radius:10px}
#lastImage{display:flex;align-items:center;gap:7px;color:var(--yellow);font-size:13px;margin-top:10px}
#lastPhoto{width:58px;height:32px;object-fit:cover}
.upright .tips{grid-template-columns:1fr}
.upright #help{padding:18px 16px}
.upright #help .tips{gap:15px;padding:18px 0 5px}
.upright #help .tips p{font-size:14px;line-height:1.6}
.upright #stage{--control:43px}
#map{width:min(100%,1030px);padding:10px 14px;display:flex;flex-direction:column;gap:6px;height:min(100%,690px);min-height:246px}
#progress{font:600 14px Arial;color:var(--yellow)}
.racebox{margin-left:auto}
#race{color:var(--yellow);padding:5px 11px;font-size:13px}
#best,#accuracy,#story,#elevation{display:none}
#explore{flex:1;display:flex;align-items:stretch;gap:12px;min-height:0}
#chart{position:relative;display:flex;align-items:center;justify-content:center;width:min(48%,calc(var(--unit)*111.11 - 158px));min-width:28%;background:#0f222f;border-radius:12px;overflow:hidden}
#mapSurface{display:block;max-width:100%;max-height:100%;aspect-ratio:10/9;touch-action:manipulation}
#attribution{pointer-events:none;position:absolute;bottom:0;right:0;background:#0a2536ab;color:#f6fafb;font-size:9px;padding:2px 3px}
#directory{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}
#find{border:1px solid #567080;background:#0c202c;border-radius:10px;min-height:37px;width:100%;padding:5px 11px;outline:none;font-size:16px;user-select:text;-webkit-user-select:text}
#find::placeholder{color:#b7c8ce}
#find:focus{border-color:var(--yellow)}
#tabs{display:flex;gap:2px}
#tabs button{font-size:13px;min-height:34px;padding:4px;flex:1;background:transparent;box-shadow:none;border:0;color:#c7d5dd;border-radius:8px}
#tabs button.active{color:var(--yellow);background:#2c4750}
#places{overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;flex:1;gap:5px;min-height:0;touch-action:pan-y;-webkit-overflow-scrolling:touch}
#places button{flex:none;padding:7px 11px;font-size:13px;text-align:left;white-space:normal;justify-content:flex-start;min-height:37px;border:1px solid #ffffff24;border-radius:9px;touch-action:pan-y}
#places em{font-style:normal;color:#9eded1;min-width:24px;text-align:center;font-size:12px}
#places button.active{border-color:var(--yellow);color:var(--yellow)}
#mapactions>div:first-child{min-width:0;font-size:14px}
#destination{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#evidence{font-size:11px}
#mapactions button{font-size:13px;padding:7px 12px}
#modal a{touch-action:manipulation}
#mapactions .buttonline{flex:none}
#frameInfo{max-width:72%;pointer-events:none}
#error{display:flex;align-items:center;flex-direction:column;gap:14px;position:absolute;top:25%;left:10%;right:10%;background:#102e3cf5;border:1px solid var(--rim);border-radius:15px;padding:22px;z-index:20}
.narrow #stage{--control:38px}
.narrow nav{gap:4px}
.narrow #mission{max-width:29%;font-size:12px;padding:4px 8px;gap:4px}
.narrow #play button{padding:0 10px;gap:6px}
.narrow #help{padding:10px 12px}
.narrow .quick button{font-size:12px;padding:0 3px}
.narrow .tips{gap:9px 14px;padding:9px 0}
.narrow .tips p{font-size:12px}
.narrow #map{padding:7px 10px}
.narrow #mapactions button{padding-inline:10px}
.short #stage{--t:max(6px,var(--tp));--b:max(8px,var(--bt));--stick:100px;--key:57px;--control:37px;--radar:60px}
.short #play{margin-top:16px}
.short #rotateHint{margin-top:8px}
.short #rotateHint span{font-size:11px}
.short #map{gap:4px;padding:5px 9px}
.short #map .row button,.short .buttonline button{min-height:34px;height:34px}
.short #tabs button{min-height:31px}
.short .tips{padding:7px 0}
.short .tips p{font-size:12px}
.short .quick{margin:0;padding-top:6px}
.short #mission{height:40px}
.short #compare{top:calc(var(--t) + 43px)}
.tinyScreen #stage{--control:35px;--key:54px;--stick:94px}
.tinyScreen #mission{max-width:25%}
.tinyScreen #meters{display:none}
.tinyScreen nav{gap:3px}
.tinyScreen #quality{width:48px}
.tinyScreen #speedbox{left:43%;bottom:var(--b)}
.tinyScreen #rotateHint{display:none}
.tinyScreen #help{padding:7px 10px}
.tinyScreen .tips{gap:5px 9px}
.tinyScreen .tips p{line-height:1.35}
.tinyScreen #joy{left:calc(var(--l) + 5px)}
.tinyScreen #map{min-height:215px}
.tablet #map{gap:13px;padding:18px}
.tablet .tips p,.tablet #places button{font-size:15px}
.tablet #map #story{display:block;margin:2px 0;font-size:12px;color:#dce6ed}
.tablet #mission{height:56px;padding:8px 14px;gap:12px;font-size:15px}
.tablet #compare{top:calc(var(--t) + 67px)}
.tablet #count{font-size:12px}
.tablet .quick{gap:9px}

/* Key hints and mouse targets share the same scene and map as touch. */
body:not(.desktop) .keyboardTips,body:not(.desktop) #keyboardHint,.desktop .touchTips,.desktop #touch,.desktop #rotateHint,.starting #keyboardHint{display:none}
.desktop #keyboardHint{font-size:14px;margin:18px 0 0;color:#edf4f9;text-shadow:0 1px 4px #00192b}
.desktop kbd{font:600 13px/1.3 system-ui,sans-serif;letter-spacing:.03em;background:#eef5fb;color:#132b39;border-radius:5px;padding:2px 7px;border-bottom:2px solid #b4c3cf;text-shadow:none}
.desktop #keys{position:absolute;left:var(--l);bottom:var(--b);display:flex;flex-wrap:wrap;align-items:center;gap:10px 17px;max-width:calc(100% - 175px);padding:10px 15px;background:#092131cf;border:1px solid #ffffff40;border-radius:13px;font-size:13px;backdrop-filter:blur(7px)}
.desktop #keys span{display:flex;gap:7px;align-items:center;white-space:nowrap}
.desktop #speedbox{left:auto;right:calc(var(--r) + 12px);transform:none;text-align:right;bottom:var(--b)}
.desktop #action{bottom:var(--b);right:var(--r);min-width:104px;height:44px;font-size:15px;padding:0 15px}
.desktop.driving #action{bottom:calc(var(--b) + 80px)}
.desktop #frameInfo{bottom:calc(var(--b) + 76px)}
.desktop #view{cursor:grab}
.desktop #view:active{cursor:grabbing}
.desktop .tips p{line-height:1.75}
.desktop #help{padding:21px 24px}
.desktop #help .tips{gap:18px 24px}
@media(min-width:820px){
 .desktop #play #guide{aspect-ratio:auto;width:auto;padding-inline:16px}
 .desktop #guide span{display:inline}
 .desktop #stage{--l:24px;--r:24px;--t:20px;--b:22px}
 .desktop #radar{border-radius:16px}
 .desktop #mission{left:calc(var(--l) + var(--radar) + 12px)}
 .desktop #compare{left:calc(var(--l) + var(--radar) + 12px)}
}
@media(max-height:540px),(max-width:560px){
 .desktop #keyboardHint{display:none}
 .desktop #keys{gap:6px 10px;padding:7px;font-size:12px}
 .desktop kbd{font-size:11px;padding:2px 4px}
 .desktop #help{padding:12px}
}

#copyLink{border-radius:30px;width:auto;min-width:76px;padding:0 13px;font-size:14px}
#installGame{width:auto;padding:0 14px;border-radius:30px;font-size:14px}
#pauseInstall{margin-left:auto;color:var(--yellow);font-size:14px;padding:6px 12px}
@media(max-width:375px){
 .upright #pauseInstall,.upright #resume{min-width:0;font-size:13px;padding:6px 9px}
 .upright #htitle{font-size:17px}
}
body:not(.intro) #copyLink,body:not(.intro) #installGame{display:none}
#quality,.byline,#play button{font-size:clamp(14px,calc(var(--unit)*3.7),18px)}
#play #start{min-width:105px}
.intro #toast,.starting #toast,#toast{z-index:22}
#error{top:50%;transform:translateY(-50%);margin-inline:auto;max-width:445px;max-height:90%;overflow-y:auto;font-size:16px;line-height:1.5;text-align:center}
#error p{margin:0;font-size:14px;text-align:left;color:#e1edf3}
#error>div{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
#error button{font-size:14px;padding:9px 13px}
#error button:first-child{background:var(--yellow);color:#142723}
.upright #rotateHint{line-height:1.6;max-width:95%}
.upright #rotateHint svg{flex:none}
@media(max-width:370px){.upright #play #start{min-width:95px}}

/* Keep the tutorial in the title layout. The loading screen and standalone
   app use the original game-start hints and never cover the touch controls. */
.starting #installGuide,.showInstall:not(.starting):not(.upright) #rotateHint{display:none}
.showInstall.upright:not(.starting) .brand{bottom:max(4.5%,var(--b));width:86%}
.showInstall.upright:not(.starting) #film{background-image:linear-gradient(0deg,#061c2cfb 0%,#071f32db 32%,#0a203338 72%),none}
.showInstall:not(.upright):not(.starting) .brand{top:calc(50% + (var(--tp) - var(--bt)) * .5)}
.showInstall:not(.starting) h1{width:max-content}
#installGuide{
 --g:clamp(13px,calc(var(--unit)*3.55),16px);
 width:min(100%,calc(var(--g)*24.6));margin-top:clamp(12px,calc(var(--unit)*3.6),24px);
 font-size:var(--g);line-height:1.45;font-weight:500;
 padding:.78em 1em;background:rgba(6,25,39,.78);
 border:1px solid #e9f5ff40;border-radius:14px;box-shadow:0 4px 14px #04121c22;
 text-shadow:none;text-align:left;color:#f5faff;
}
.installTitle,.installPath,.installPath span{display:flex;align-items:center}
.installTitle{gap:.7em;white-space:nowrap}
#installTitle{font-weight:750;color:var(--yellow);font-size:1.05em}
.installTitle span{color:#d6e3ea;font-size:.86em}
#installDetails{margin-left:auto;padding:0;min-height:0;gap:.32em;border:none;box-shadow:none;background:none;color:#ffdf75;font-size:.94em;position:relative}
#installDetails::after{content:"";width:.45em;height:.45em;margin-right:.16em;transform:rotate(-45deg);border:solid currentColor;border-width:0 1.7px 1.7px 0}
#installDetails::before{content:"";position:absolute;inset:-9px 0 -9px -8px}
@media(max-width:375px){
 .installTitle{gap:.5em}
 #installDetails{font-size:.86em}
}
#installGuide p{margin:.36em 0 0}
#installCopy{display:inline;position:relative;min-height:0;border:0;background:none;box-shadow:none;padding:0;border-radius:3px;color:#ffdf75;line-height:inherit;font-size:inherit;text-decoration:underline;text-underline-offset:.2em}
#installCopy::before{content:"";position:absolute;inset:-9px -5px}
#installCopy:active{color:white}
.installPath{gap:.68em;margin-top:.4em;font-weight:700;white-space:nowrap}
.installPath span{gap:.32em}
.installPath svg{height:1.24em;width:1.24em;fill:none;stroke:var(--yellow);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.installPath b{color:#a7bfcc;font:normal 1.28em/1 Arial,sans-serif}
#installGuide #installHint{color:#c1d2dd;font-size:.86em}
#menuPath{font-weight:700}
.upright #installGuide{--g:clamp(13px,3.76vw,16px)}
.short #installGuide{padding:.55em .8em;margin-top:10px}
.short #installGuide p,.short .installPath{margin-top:.23em}
.short.showInstall:not(.starting) #play{margin-top:10px}
@media(max-height:380px) and (orientation:landscape){
 .showInstall:not(.starting) .subtitle{display:none}
 .showInstall:not(.starting) .byline{margin-top:4px}
}
@media(max-height:326px) and (orientation:landscape){
 .showInstall:not(.starting) .flag{display:none}
 .showInstall:not(.starting) h1{font-size:clamp(36px,calc(var(--unit)*15),48px)}
 .showInstall:not(.starting) #play button{height:40px;min-height:40px}
}
@media(max-width:360px){
 #installGame,#copyLink{min-width:0;font-size:13px;padding:0 9px}
}
@media(max-width:610px) and (orientation:landscape){
 .showInstall #copyLink,.showInstall #installGame{font-size:13px;min-width:0;padding:0 9px}
}
#installSheet:not([open]){display:none}
#installSheet{
 pointer-events:auto;position:fixed;inset:0;margin:auto;z-index:25;overflow:auto;
 width:min(430px,92vw);max-width:none;height:max-content;max-height:88vh;
 background:#102a3b;color:#fff;border:1px solid #ffffff45;border-radius:19px;padding:18px;
 text-shadow:none;box-shadow:0 15px 50px #020e1c66;-webkit-overflow-scrolling:touch
}
#installSheet::backdrop{background:#041421b8;backdrop-filter:blur(6px)}
.sheetHeading,.installActions{display:flex;align-items:center;gap:12px}
.sheetHeading img{border-radius:12px}
.sheetHeading strong{display:block;font-size:19px}
.sheetHeading small{color:#d7e5ed;font-size:13px}
#sheetClose{padding:0;width:36px;height:36px;min-height:36px;border-radius:50%;margin-left:auto;flex:none}
.guidePicker{display:flex;align-items:center;margin-top:16px;gap:18px;font-size:14px;color:#d7e5ed}
#guideBrowser{min-width:0;flex:1;border:1px solid #ffffff45;border-radius:9px;background:#091f30;color:#fff;font:inherit;font-size:16px;padding:7px 10px;cursor:pointer}
#sheetNative{width:100%;margin-bottom:10px}
#installSteps{padding:0;margin:18px 0;list-style:none;counter-reset:step}
#installSteps li{position:relative;list-style:none;counter-increment:step;line-height:1.56;font-size:15px;padding-left:34px}
#installSteps li+li{margin-top:12px}
#installSteps li::before{content:counter(step);position:absolute;top:0;left:0;display:grid;place-items:center;border-radius:50%;width:23px;height:23px;background:#ffdc541a;color:var(--yellow);font-weight:bold;font-size:14px}
#installSteps svg{width:18px;height:18px;fill:none;stroke:var(--yellow);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-3px;margin-right:5px}
.installActions button{flex:1;min-height:42px;font-size:14px;padding:6px 10px}
@media(orientation:landscape) and (max-height:430px){
 #installSheet{width:min(570px,90vw);padding:12px 16px;max-height:92vh}
 .sheetHeading img{width:39px;height:39px}
 .guidePicker{margin-top:9px}
 #installSteps{margin:12px 0}
 #installSteps li{font-size:14px}
 #installSteps li+li{margin-top:7px}
}
`}const icons={save:"M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",jump:"M4 14l8-8 8 8M4 20l8-8 8 8",rear:"M7 6L2 11l5 5M2 11h13a6 6 0 0 1 6 6v3",horn:"M2 9h5l10-5v16L7 15H2ZM7 9v6M20 8q3 4 0 8",brake:"M2 6h20v12H2zM7 10v4m5-4v4m5-4v4",snow:"M12 2v20M3.35 7l17.3 10M3.35 17l17.3-10M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M17 19l-1-4 4-1M4 14l4 1-1 4M17 5l-1 4 4 1",pin:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 0 1 14 0M14.7 10a2.7 2.7 0 1 0-5.4 0 2.7 2.7 0 1 0 5.4 0",go:"M3 12h18M13 4l8 8-8 8",pad:"M8 6h8q4 0 5 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 5-5M6 11h4m-2-2v4m7-1h.4m2-2h.4",mute:"M11 4 5 9H2v6h3l6 5ZM16 9l6 6m0-6-6 6",volume:"M11 4 5 9H2v6h3l6 5ZM15 8q4 4 0 8M18 5q7 7 0 14",moon:"M20.8 14.6A9 9 0 0 1 9.4 3.2 9 9 0 1 0 20.8 14.6Z",sun:"M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4",pause:"M8 5v14M16 5v14",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",flag:"M5 22V4q4-3 8-1t7 0v11q-3 2-7 0t-8 1",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16M15 5v16",eye:"M2 12Q12-2 22 12Q12 26 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",x:"M5 5l14 14M19 5 5 19"};function icon(el,key){el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(key==="pause"?3.5:2)+'"><path d="'+icons[key]+'"/></svg>'}document.querySelectorAll("[data-icon]").forEach(el=>icon(el,el.dataset.icon));const Phone=(()=>{var _a;const $=id=>document.getElementById(id),body=document.body,stage=$("stage");const full=()=>document.fullscreenElement||document.webkitFullscreenElement;const standalone=!!navigator.standalone||matchMedia("(display-mode: standalone)").matches;const ua=navigator.userAgent;const handheld=/Android|iPhone|iPad|iPod|OpenHarmony|HarmonyOS|Mobile|Tablet/i.test(ua)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1||((_a=navigator.userAgentData)==null?void 0:_a.mobile);const touchOnly=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse) and (hover: none)").matches&&!matchMedia("(any-pointer: fine)").matches;const desktop=!handheld&&!touchOnly;body.classList.toggle("desktop",desktop);if(desktop){document.title="\u6C5F\u5927\u6F2B\u6E38 \xB7 \u6C5F\u82CF\u5927\u5B66";$("guide").setAttribute("aria-label","\u952E\u9F20\u6307\u5357");$("htitle").textContent="\u952E\u9F20\u6307\u5357";$("mobC").title="\u5207\u6362\u89C6\u89D2 (V)";$("radar").title="\u6821\u56ED\u5730\u56FE (M)"}const storage="ujs-mobile-quality-1",names=["\u6D41\u7545","\u5747\u8861","\u7CBE\u7EC6"];const defaultQuality=1;let quality=defaultQuality;try{const choice=localStorage.getItem(storage);if(/^[012]$/.test(choice))quality=Number(choice)}catch{}let game,entry=null,turn=false,w=0,h=0,started=false,entered=false,timer,raf;const loading=$("loadText");function size(){const width=document.documentElement.clientWidth||innerWidth;const height=innerHeight;const rotate=!desktop&&(started||!!full())&&width<height;if(rotate===turn&&stage.style.width&&w===(rotate?height:width)&&h===(rotate?width:height))return;turn=rotate;w=turn?height:width;h=turn?width:height;stage.style.width=w+"px";stage.style.height=h+"px";stage.style.setProperty("--unit",h*.01+"px");body.classList.toggle("turned",turn);body.classList.toggle("upright",w<h);body.classList.toggle("short",h<=340);body.classList.toggle("narrow",w<=710);body.classList.toggle("tinyScreen",w<=585||h<=280);body.classList.toggle("tablet",h>540&&w>=h);cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{game==null?void 0:game.resize()})}const delta=(x,y)=>turn?[y,-x]:[x,y];function point(e,el){const r=el.getBoundingClientRect();return turn?[(e.clientY-r.top)/r.height,(r.right-e.clientX)/r.width]:[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}function note(text){if(game)return game.toast(text,2900);clearTimeout(timer);$("toast").textContent=text;timer=setTimeout(()=>$("toast").textContent="",2800)}function sync(){var _a2,_b;const on=!!full();$("full").setAttribute("aria-label",on?"\u9000\u51FA\u5168\u5C4F":"\u8FDB\u5165\u5168\u5C4F");$("full").setAttribute("aria-pressed",String(on));if(!on)try{(_b=(_a2=screen.orientation)==null?void 0:_a2.unlock)==null?void 0:_b.call(_a2)}catch{}size()}async function immersive(manual=false){var _a2,_b;if(full()&&manual){try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}sync();return}const root=document.documentElement;try{if(!full()&&!standalone){const request=root.requestFullscreen||root.webkitRequestFullscreen;if(!request)throw Error();await request.call(root)}}catch{if(manual)note("\u6D4F\u89C8\u5668\u4FDD\u7559\u4E86\u5DE5\u5177\u680F\uFF0C\u53EF\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u540E\u6253\u5F00")}if(!desktop&&(full()||standalone))try{await((_b=(_a2=screen.orientation)==null?void 0:_a2.lock)==null?void 0:_b.call(_a2,"landscape"))}catch{}size()}function setQuality(value){quality=value;$("quality").textContent=names[value];try{localStorage.setItem(storage,String(value))}catch{}}function help(show){$("modal").hidden=$("help").hidden=!show;body.classList.toggle("overlay",show)}function enter(id){if(started)return;entry=id;started=true;body.classList.add("starting");clearTimeout(timer);$("toast").textContent="";size();if(!desktop)immersive();loading.textContent=launcher?"\u51C6\u5907\u6821\u56ED\u5730\u56FE\u2026":"\u6B63\u5728\u52A0\u8F7D\u6821\u56ED\u8D44\u6E90\u2026";launch()}let launcher,launched=false;function launch(){if(!launcher||!started||launched)return;launched=true;requestAnimationFrame(()=>requestAnimationFrame(()=>launcher().catch(failure)))}function failure(e){console.error(e);if(window.campusFailure){window.campusFailure("graphics");return}const error=$("error");error.hidden=false;error.textContent="\u6E38\u620F\u65E0\u6CD5\u542F\u52A8\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u6216\u5173\u95ED\u5176\u4ED6\u7F51\u9875\u540E\u91CD\u8BD5\u3002";const retry=document.createElement("button");retry.textContent="\u4EE5\u6D41\u7545\u753B\u8D28\u91CD\u8BD5";retry.onclick=()=>{setQuality(0);location.reload()};error.appendChild(retry)}function step(label,n){loading.textContent=label;$("loading").style.setProperty("--progress",n+"%");return new Promise(done=>requestAnimationFrame(()=>setTimeout(done,12)))}if($("saveGame")&&(location.protocol==="http:"||location.protocol==="https:")){const link=$("saveGame");link.href=location.pathname+location.search;link.hidden=false;link.onclick=()=>note("\u4E0B\u8F7D\u540E\uFF0C\u5728\u6587\u4EF6\u7BA1\u7406\u4E2D\u5C06 HTML \u6587\u4EF6\u53D1\u7ED9\u670B\u53CB")}$("quality").textContent=names[quality];$("quality").onclick=()=>setQuality((quality+1)%3);$("start").onclick=()=>enter("start");$("corridor").onclick=()=>enter("corridor");$("guide").onclick=()=>help(true);$("resume").onclick=()=>help(false);$("full").onclick=()=>immersive(true);for(const name of["resize","orientationchange","pageshow"])window.addEventListener(name,size);document.addEventListener("fullscreenchange",sync);document.addEventListener("webkitfullscreenchange",sync);document.addEventListener("contextmenu",e=>{if(!e.target.closest("a,input"))e.preventDefault()});window.addEventListener("keydown",e=>{var _a2;if((_a2=document.getElementById("installSheet"))==null?void 0:_a2.open)return;if(e.key==="Enter"&&!started&&!document.body.classList.contains("overlay")&&e.target.tagName!=="BUTTON")enter("start");if(e.key==="Escape"&&!started)help(false)});size();return{point,delta,step,immersive,setQuality,storage,failure,standalone,desktop,defaultQuality,get rotated(){return turn},get w(){return w},get h(){return h},get quality(){return quality},register(init){launcher=init;body.classList.add("available");launch();if(location.hash.startsWith("#view="))enter("start")},connect(actions){game=actions},play(){if(entered)return;entered=true;body.classList.remove("starting");game.enter(entry);if(turn)note("\u8BF7\u5C06\u624B\u673A\u5411\u5DE6\u6A2A\u653E")}}})();(()=>{var $="ujs.roam.spot.v1",F=(t,s,r)=>Number.isInteger(t)&&t>=s&&t<=r,I=(t,s,r)=>Number.isFinite(t)&&t>=s&&t<=r,W=t=>t&&I(t.x,-1025,1020)&&I(t.z,-925,925)&&I(t.dir,-3.142,3.142),G=t=>["coupe","modelY","model3","cybertruck","bus","cart"].includes(t);function tt(t){return!((t==null?void 0:t.version)!==1||!Number.isSafeInteger(t.time)||t.time<=0||!W(t)||!I(t.look,-3.142,3.142)||!I(t.pitch,-2.3,2.3)||!F(t.camera,0,3)||typeof t.name!="string"||t.name.length>48||!["walk","car","library","gallery"].includes(t.area)||t.area==="library"&&(!F(t.level,0,6)||!I(t.x,-57,57)||!I(t.z,-31,31))||t.area==="car"&&(!G(t.type)||!F(t.id,0,1023))||t.park&&(!W(t.park)||!G(t.park.type))||t.link!=null&&!I(t.link,0,10.5))}function q(){try{let t=localStorage.getItem($);if(!t||t.length>2048)return null;let s=JSON.parse(t);if(tt(s))return s}catch{}return null}var et=`
 .intro #film.titleFilm{isolation:isolate;background:#0a2230;overflow:hidden}
 .titleFilm img{position:absolute;display:block;inset:0;width:100%;height:100%;object-fit:cover;object-position:73% 52%;pointer-events:none}
 .titleFilm:after{content:"";position:absolute;inset:0;
  background:linear-gradient(90deg,rgba(5,24,39,.958),rgba(7,30,46,.844) 22%,rgba(8,29,46,.591) 38%,rgba(7,28,43,.038) 54%,transparent 66%),
   linear-gradient(0deg,#071f3027,transparent 22%,transparent 78%,#08263c42)}
 #cover.arrival .brand{box-sizing:border-box;top:50%;left:var(--edgeX);bottom:auto;
  width:var(--board);transform-origin:0 50%;transform:translateY(-50%) scale(var(--fit,1));text-shadow:0 2px 12px #08152252}
 #cover.arrival .flag{display:flex;align-items:center;gap:10px;letter-spacing:.135em;color:#ffe3a0;
  font:650 clamp(11px,calc(var(--row)*.256),15px)/1.3 system-ui,sans-serif;margin:0 0 0 2px}
 #cover.arrival .flag i{color:inherit;display:inline-flex;align-items:center}
 #cover.arrival .flag svg{height:1.26em;width:1.26em}
 #cover.arrival h1{margin:.127em 0 .042em -.034em;letter-spacing:-.057em;line-height:1.14;
  font-family:Brush,"STKaiti","KaiTi",serif;top:auto;transform:rotate(-3deg) skew(-5deg);transform-origin:left center;
  font-size:var(--letter);font-weight:400;color:#fffdf6;white-space:nowrap;text-shadow:0 3px 0 #0718242b,0 9px 18px #081a283b}
 #cover.arrival .swoosh{display:none}
 #cover.arrival .subtitle{font:600 clamp(8px,calc(var(--board)*.023),13px)/1.3 Arial,sans-serif;
  color:#d9e7ea;letter-spacing:.2em;gap:11px;margin:0 0 0 4px}
 #cover.arrival .subtitle span{height:1.5px;background:#ffd77d;width:2.5em}
 #cover.arrival .byline{margin:calc(var(--row)*.28) 0 0 4px;display:flex;gap:.45em;align-items:center;
  font:500 clamp(12px,calc(var(--row)*.263),15px)/1.3 system-ui,sans-serif;color:#a7c4d1;letter-spacing:.04em}
 #cover.arrival .byline strong{font-family:Arial,sans-serif;color:#fff9ec}
 #cover.arrival #pickCast,#cover.arrival #play{width:100%;gap:var(--gap);position:static;transform:none;flex-direction:row}
 #cover.arrival #pickCast{--ph:var(--row);height:var(--row);margin:calc(var(--row)*.52) 0 0}
 #cover.arrival #pickCast button,#cover.arrival #play button,#cover.arrival #continueTrip{
  padding:0;box-shadow:inset 0 0 0 1px #daeaf23d,0 6px 14px #06192920;
  border:0;background:#102d40d4;color:#f4f8fc;justify-content:center;backdrop-filter:blur(12px);
  font-size:clamp(13px,calc(var(--board)*.033),18px);font-weight:640;border-radius:calc(var(--row)*.25);
  height:var(--row);min-width:0;gap:clamp(4px,calc(var(--row)*.125),9px);min-height:0;flex:none;letter-spacing:0}
 #cover.arrival #pickCast [data-role]{width:auto;flex:1.38;padding:0 calc(var(--row)*.118) 0 0;gap:calc(var(--row)*.077);justify-content:center}
 #cover.arrival #pickCast [data-role] i{width:calc(var(--row)*.888);flex:none}
 #cover.arrival #pickCast [data-role][aria-pressed=true]{box-shadow:inset 0 0 0 2px #ffda86;color:#ffdc93;background:#254756ed}
 #cover.arrival #pickCast .edit,#cover.arrival #pickCast .showCars{width:auto;flex:1}
 #cover.arrival #play{margin:var(--gap) 0 0}
 #cover.arrival #play #start{flex:1.51;background:#ffda80;box-shadow:inset 0 1px 1px #fff7bd85,0 7px 22px #05101c30;color:#122d37;font-weight:780}
 #cover.arrival #play #readEntry,#cover.arrival #play #corridor{flex:1.18}
 #cover.arrival #play #corridor{flex:1.27}
 #cover.arrival #play #guide{width:var(--row);aspect-ratio:1}
 #cover.arrival #play #guide span{display:none}
 #cover.arrival #play i svg,#cover.arrival #play #readEntry svg{height:1.18em;width:1.18em}
 #cover.arrival #continueTrip{margin:var(--gap) 0 0;height:calc(var(--row)*.86);width:100%;
  max-width:100%;font-size:clamp(12px,calc(var(--board)*.031),16px);justify-content:flex-start;padding:0 14px;gap:10px}
 #cover.arrival #continueTrip span{min-width:0;max-width:none}
 #cover.arrival #keyboardHint,#cover.arrival #rotateHint{font-size:clamp(11px,calc(var(--row)*.251),14px);margin:calc(var(--row)*.32) 0 0 2px;color:#d4e7ee}
 #cover.arrival #installGuide{width:100%;margin-top:calc(var(--row)*.31);
  --g:clamp(13px,calc(var(--board)*.033),16px);box-sizing:border-box;background:#102939ce;border-color:#f2f4ec38}
 #cover.arrival .edition{right:var(--edgeX);bottom:5.3%;color:#fff8ef;font:bold 12px/1.3 Arial,sans-serif;
  padding:0;letter-spacing:.1em;text-shadow:0 1px 5px #071a2e;display:none}
 #cover.arrival #loading{margin:calc(var(--row)*.66) 0 0 2px;width:min(98%,360px);font:500 15px/1.5 system-ui,sans-serif;color:#f6f8f9}
 #cover.arrival #loadBar{height:5px}
 #cover.arrival button:focus-visible{outline:2px solid #ffdc91;outline-offset:2px}
 @media(hover:hover){
  #cover.arrival #play button:hover,#cover.arrival #pickCast button:hover,#cover.arrival #continueTrip:hover{background:#25546a;box-shadow:inset 0 0 0 1px #e4f2f2a3}
  #cover.arrival #play #start:hover{background:#ffe6a7}
 }
 #cover.arrival.smallBoard #play #readEntry svg,#cover.arrival.smallBoard #play #corridor i,#cover.arrival.smallBoard #start i{display:none}
 #cover.arrival.smallBoard #pickCast button{font-size:13px}
 #cover.arrival.smallBoard #pickCast .edit svg,#cover.arrival.smallBoard #pickCast .showCars svg{display:none}
 #cover.arrival.smallBoard #pickCast [data-role]{padding-right:3px;gap:2px;flex:1.73}
 #cover.arrival.smallBoard #pickCast [data-role] i{width:calc(var(--row)*.758)}
 #cover.arrival.miniBoard #pickCast [data-role] i{width:calc(var(--row)*.698)}
 #cover.arrival.miniBoard #pickCast button{font-size:12px}
 #cover.arrival.miniBoard #pickCast{gap:4px}
 #cover.arrival.miniBoard #pickCast .edit svg,#cover.arrival.miniBoard #pickCast .showCars svg{display:none}
 #cover.arrival.miniBoard #pickCast [data-role]{flex:1.6}
 #cover.arrival.shortBoard #pickCast{margin-top:calc(var(--row)*.26)}
 #cover.arrival.shortBoard .byline{margin-top:calc(var(--row)*.12)}
 #cover.arrival.shortBoard #installGuide{padding:.5em .8em;--g:12px}
 #cover.arrival.shortBoard #keyboardHint,#cover.arrival.shortBoard #rotateHint{margin-top:7px}
 #cover.arrival.shortBoard h1{margin-top:.066em}
 #cover.arrival.shortBoard.portrait .flag,#cover.arrival.shortBoard.portrait .subtitle{display:none}
 #cover.arrival.shortBoard.portrait .byline{margin-left:1px}
 #cover.arrival.portrait .brand{bottom:max(var(--b,14px),3.6%);top:auto;transform-origin:0 100%;transform:scale(var(--fit,1))}
 .intro #film.titleFilm.portrait img{height:var(--artHeight,53%);object-position:79% 50%}
 .intro #film.titleFilm.portrait:after{background:linear-gradient(180deg,#03162355,transparent 15%,transparent var(--fade),#0a2230 var(--artHeight),#0a2230 100%)}
 .intro #film.titleFilm.ultra img{object-fit:contain;object-position:100% 50%}
 .intro #film.titleFilm.ultra:after{background:linear-gradient(90deg,#0a2230 var(--join),#0a2230e8 calc(var(--join) + 4%),#06203300 calc(var(--join) + 41%)),linear-gradient(0deg,#071f3038,transparent 24%,transparent 83%,#08263c30)}
 .intro .arrival~#utilities{gap:7px}
 .intro .arrival~#utilities button,.intro .arrival~#utilities #saveGame{background:#122f40d9;color:#fffdf7;border:1px solid #cde2ec66;box-shadow:0 4px 14px #0618281c}
 .intro .arrival~#utilities #installGame{color:#ffe497}
 .intro.squeezed .arrival~#utilities{gap:4px}
 .intro.squeezed .arrival~#utilities #copyLink,.intro.squeezed .arrival~#utilities #installGame{font-size:12px;min-width:0;padding:0 8px}
 .intro.squeezed .arrival~#utilities #quality,.intro.squeezed .arrival~#utilities #weather{padding:0 8px}
 .intro.squeezed .arrival~#utilities #weather span,.intro.squeezed .arrival~#utilities #weather:after{display:none}
 .intro.squeezed .arrival~#utilities #weather{width:var(--control,35px);padding:0}
`;function V(t){var B,z;if(!(t!=null&&t[0])||!t[1])return;let s=l=>document.getElementById(l),r=s("film"),n=s("cover");if(!r||!n)return;let i=n.querySelector(".brand"),a=s("utilities"),k=s("stage")||document.body,v=document.createElement("style");v.textContent=et,document.head.appendChild(v);let b=document.createElement("div");i.querySelector(".byline")||(b.className="byline",b.innerHTML="\u4F5C\u8005 <strong>Cheese Jiang</strong>",i.querySelector(".subtitle").after(b));let m=()=>{let l=document.createElement("img");return l.alt="",l.draggable=false,l.decoding="async",l},u=m(),d=null;r.prepend(u),r.classList.add("titleFilm"),n.classList.add("arrival");let C=false,e=0,o=(l,c,p)=>Math.max(c,Math.min(p,l));function h(){var D,J;if(C||!n.offsetWidth)return;let l=k.clientWidth,c=k.clientHeight,p=l<c,S=l/c>1.887,y=((D=s("installGuide"))==null?void 0:D.offsetWidth)>0,M=p?c<608:c<=446,x=o(l*(p?.053:.058),14,116),w=p?Math.min(l-x*2,560):Math.min(l-2*x,o(.408*l,345,582)),E=o(Math.min(w*.132,c*(p?.076:.11)),37,64),A=Math.min(w*.254,c*(p?M?.096:.116:M?.148:.174)),L=(O,j)=>n.style.setProperty(O,j+"px");L("--edgeX",p?(l-w)*.5:x),L("--board",w),L("--letter",A),L("--row",E),L("--gap",o(E*.186,6,13)),n.classList.toggle("smallBoard",w<430),n.classList.toggle("miniBoard",w<330),n.classList.toggle("shortBoard",M),n.classList.toggle("portrait",p),r.classList.toggle("portrait",p),r.classList.toggle("ultra",S),r.style.setProperty("--join",100*(1-c/l*3200/1840)+"%"),document.body.classList.toggle("squeezed",l<462);let T=a.getBoundingClientRect(),_=!document.body.classList.contains("turned")&&T.left<(p?l:x+4.1*A),H=o((c-(_?T.bottom:0)-Math.max(24,c*.071))/Math.max(1,i.offsetHeight),.62,1);if(p||(H=Math.min(H,(l*.566-x)/w)),n.style.setProperty("--fit",H),p){let O=c-i.offsetHeight*H-Math.max(c*.036,14),j=(J=i.querySelector(".flag"))!=null&&J.offsetHeight?8:-3,R=o(Math.min(O+A*.43,(O-j)/.938),c*(y?.296:.368),c*.687);r.style.setProperty("--artHeight",R+"px"),r.style.setProperty("--fade",Math.min(R*.826,O-.232*A)+"px")}}function f(){C||(cancelAnimationFrame(e),e=requestAnimationFrame(h))}let g=typeof ResizeObserver=="function"?new ResizeObserver(f):null;for(let l of[k,i,a])l&&(g==null||g.observe(l));return window.addEventListener("resize",f),(z=(B=document.fonts)==null?void 0:B.ready)==null||z.then(f),h(),f(),{show(l){if(C)return;let c=t[l]||t[0];if((d==null?void 0:d.getAttribute("src"))===c||(d&&(d.onload=d.onerror=null,d.removeAttribute("src"),d=null),u.getAttribute("src")===c))return;if(!u.getAttribute("src")){u.src=c;return}let p=d=m();p.onerror=()=>{p===d&&(d=null)},p.onload=async()=>{var S;try{await((S=p.decode)==null?void 0:S.call(p))}catch{}C||p!==d||(u.replaceWith(p),u.removeAttribute("src"),u=p,d=null,u.onload=u.onerror=null)},p.src=c},release(){C=true,cancelAnimationFrame(e),g==null||g.disconnect(),window.removeEventListener("resize",f),d&&(d.onload=d.onerror=null,d.removeAttribute("src"),d=null),u.removeAttribute("src"),u.remove(),r.classList.remove("titleFilm"),document.body.classList.remove("squeezed"),v.remove(),t=null}}}var rt=`
 #tourOptions{position:absolute;z-index:3600;width:206px;max-width:calc(100% - 22px);box-sizing:border-box;
  inset:auto;padding:6px;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;pointer-events:auto;
  border:1px solid #e0efe950;box-shadow:0 14px 34px #00132244,0 2px 8px #00131f38;
  color:#fafaf4;background:#102a36fa;border-radius:17px;text-align:left;
  font:600 14px/1.2 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;
  letter-spacing:0;text-shadow:none;user-select:none}
 #tourOptions[hidden]{display:none!important}
 #tourOptions header{display:flex;justify-content:space-between;padding:6px 11px 9px;color:#adc6ce;font-size:12px;gap:11px;align-items:center}
 #tourOptions button{display:flex;justify-content:flex-start;align-items:center;text-align:left;gap:10px;padding:8px 10px;
  box-sizing:border-box;border:1px solid transparent;min-height:44px;width:100%;height:auto;
  color:inherit;background:none;box-shadow:none;font:inherit;letter-spacing:inherit;cursor:pointer;
  touch-action:manipulation;border-radius:11px;line-height:1.25;white-space:nowrap}
 #tourOptions button i{width:17px;height:17px;display:flex;justify-content:center;align-items:center;border:1px solid #d4e7ec61;border-radius:50%;box-sizing:border-box;flex:none}
 #tourOptions button[aria-checked=true]{background:#ffe29719;color:#ffe3a1}
 #tourOptions button[aria-checked=true] i{background:#ffe19a;border-color:#ffe19a;color:#142e34}
 #tourOptions button[aria-checked=true] i:before{content:"";height:7px;width:4px;transform:translateY(-1px) rotate(45deg);border:solid currentColor;border-width:0 2px 2px 0}
 #tourOptions small{display:block;font:500 11px/1.43 system-ui,sans-serif;color:#b5ccd4;margin-top:3px}
 #tourOptions button[aria-checked=true] small{color:#ffe6b8cf}
 #tourOptions kbd{font:500 11px/1.3 system-ui,sans-serif;background:none;box-shadow:none;border:none;color:#c4d7de;margin-left:auto;padding:0}
 #tourOptions button:focus-visible{outline:1px solid #ffe19a;outline-offset:-1px}
 #tourOptions button:active{background:#ffffff21}
 @media(hover:hover){#tourOptions button:hover{background:#ffffff18}}
 #tourOptions.compact{padding:4px 5px}
 #tourOptions.compact header{font-size:11px;padding:4px 9px}
 #tourOptions.compact button{padding:4px 9px;min-height:37px}
 #tourOptions.compact small{margin:0}
 #utilities #quality[aria-haspopup=menu],#utilities #weather[aria-haspopup=menu],#spring[aria-haspopup=menu]{
  display:inline-flex;gap:7px;align-items:center;justify-content:center;padding:0 12px;width:auto;white-space:nowrap;font-size:13px;border-radius:40px;font-weight:660}
 #utilities #weather[aria-haspopup=menu]{gap:5px}
 #utilities #weather[aria-haspopup=menu] svg{width:19px;height:19px;flex:none}
 #utilities #quality[aria-haspopup=menu]::after,#utilities #weather[aria-haspopup=menu]::after,#spring[aria-haspopup=menu]::after{
  content:"";display:block;width:5px;height:5px;transform:translateY(-1.5px) rotate(45deg);border:solid currentColor;border-width:0 1.5px 1.5px 0;opacity:.93}
 #utilities [aria-expanded=true],#assist[aria-expanded=true] span,#spring[aria-expanded=true]{outline:2px solid #ffe39a;outline-offset:1px}
 #utilities #weather[data-season=spring] svg{color:#ffcedf}
 #utilities #weather[data-season=summer] svg{color:#c3efad}
 .tinyScreen #utilities #quality[aria-haspopup=menu],.tinyScreen #utilities #weather[aria-haspopup=menu]{padding:0 8px;font-size:12px;gap:5px}
 .narrow #utilities #weather[aria-haspopup=menu] span,body:not(.intro):not(.desktop) #utilities #weather[aria-haspopup=menu] span{display:none}
 .tinyScreen #utilities #weather[aria-haspopup=menu]::after{display:none}
 .tinyScreen #utilities #weather[aria-haspopup=menu]{width:var(--control,34px);padding:0}
 .starting #utilities #weather[aria-haspopup=menu]{display:none}
 @media(max-width:530px){body:not(.turned) #utilities #weather[aria-haspopup=menu] span{display:none}}
`;function at(){let t=document.getElementById("stage")||document.body,s=document.createElement("style");s.textContent=rt,document.head.appendChild(s);let r=document.createElement("div");r.id="tourOptions",r.hidden=true,r.setAttribute("role","menu"),t.appendChild(r);let n=null,i=[],a=-1,k=null,v=(e,o,h)=>Math.max(o,Math.min(h,e));function b(){let e=n.getBoundingClientRect(),o=t.getBoundingClientRect(),h=document.body.classList.contains("turned"),f=t.clientWidth||innerWidth,g=t.clientHeight||innerHeight,B=f/(h?o.height:o.width),z=g/(h?o.width:o.height),l=(h?e.top-o.top:e.left-o.left)*B,c=(h?o.right-e.right:e.top-o.top)*z,p=(h?e.height:e.width)*B,S=(h?e.width:e.height)*z,y=10,M=7,x=g-c-S-M-y,w=c-M-y;r.classList.toggle("compact",g<389||Math.max(w,x)<221),r.style.maxHeight=Math.max(96,g-2*y)+"px";let E=r.offsetWidth,A=r.offsetHeight,L=v(l+p-E,y,f-y-E),T=x>=A||x>=w?c+S+M:c-A-M;r.style.left=Math.round(L)+"px",r.style.top=Math.round(v(T,y,g-y-A))+"px"}function m(e=false){if(!n)return;n.setAttribute("aria-expanded","false");let o=n;r.hidden=true,r.replaceChildren(),n=null,a=-1,i=[],e?o.focus({preventScroll:true}):o.blur()}function u(e,o=true){a=(e+i.length)%i.length,i.forEach((h,f)=>h.tabIndex=f===a?0:-1),o&&i[a].focus({preventScroll:true})}function d(e,o,h,f,g,B,z=false){if(n===e){m(z);return}m(),k==null||k(),n=e,n.setAttribute("aria-expanded","true"),r.dataset.control=o,r.setAttribute("aria-label",h);let l=document.createElement("header");l.setAttribute("aria-hidden","true"),l.textContent=h,r.appendChild(l),f.forEach((c,p)=>{let[S,y,M]=typeof c=="string"?[c]:c,x=document.createElement("button");x.type="button",x.id="option-"+o+"-"+p,x.setAttribute("role","menuitemradio"),x.setAttribute("aria-checked",String(g===p)),x.setAttribute("aria-label",S+(y?"\uFF0C"+y:"")),x.appendChild(document.createElement("i"));let w=document.createElement("span");if(w.textContent=S,y){let E=document.createElement("small");E.textContent=y,w.appendChild(E)}if(x.appendChild(w),M&&document.body.classList.contains("desktop")){let E=document.createElement("kbd");E.textContent=M,x.appendChild(E)}x.onclick=E=>{E.stopPropagation(),m(),B(p)},r.appendChild(x),i.push(x)}),r.hidden=false,r.scrollTop=0,b(),u(g,z)}function C(e,o,h){let f=document.getElementById(e);f&&(f.setAttribute("aria-haspopup","menu"),f.setAttribute("aria-controls",r.id),f.setAttribute("aria-expanded","false"),f.onclick=g=>{g.preventDefault(),g.stopPropagation();let B=h();B&&d(f,e,o,B.items,B.index,B.select,g.detail===0)})}window.addEventListener("keydown",e=>{var o,h,f,g;if(!n){(e.key==="ArrowDown"||e.key==="ArrowUp")&&((h=(o=e.target)==null?void 0:o.getAttribute)==null?void 0:h.call(o,"aria-controls"))===r.id&&(e.preventDefault(),e.stopImmediatePropagation(),e.target.click());return}if(e.stopImmediatePropagation(),e.key==="Tab"){m(true);return}if(e.preventDefault(),e.key==="Escape"){m(true);return}(e.key==="ArrowDown"||e.key==="ArrowRight")&&u(a+1),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&u(a-1),e.key==="Home"&&u(0),e.key==="End"&&u(i.length-1),!e.repeat&&(e.key==="Enter"||e.key===" ")&&((f=i[a])==null||f.click()),/^[1-4]$/.test(e.key)&&((g=i[Number(e.key)-1])==null||g.click())},true),document.addEventListener("pointerdown",e=>{n&&!r.contains(e.target)&&!n.contains(e.target)&&m()},true);for(let e of["resize","orientationchange","blur","pagehide"])window.addEventListener(e,()=>m());return document.addEventListener("visibilitychange",()=>{document.hidden&&m()}),r.choices={bind:C,close:m,onOpen(e){k=e}},r.choices}function ot(){var t,s;return!document.head||!((t=document.body)!=null&&t.appendChild)?null:((s=document.getElementById("tourOptions"))==null?void 0:s.choices)||at()}var it=[["\u6D41\u7545","\u4F18\u5148\u6D41\u7545\u5EA6"],["\u5747\u8861","\u81EA\u52A8\u8C03\u8282\u6E05\u6670\u5EA6"],["\u7CBE\u7EC6","\u66F4\u7EC6\u7684\u753B\u9762\u4E0E\u9634\u5F71"]],X=[["\u6885\u82B1\u5B63","\u65E9\u6625\u82B1\u5F00"],["\u9752\u6885\u7EFF\u53F6","\u6674\u5929\u7EFF\u836B"],["\u51AC\u96EA","\u96EA\u4E2D\u7684\u6821\u56ED"]],P=["spring","summer","snow"],U="ujs.campus.season.v1";function nt(){try{return Math.max(0,P.indexOf(localStorage.getItem(U)))}catch{return 0}}function st(t){try{localStorage.setItem(U,P[t])}catch{}}function K(t){let s=X[t][0],r=document.getElementById("weather");if(!(r!=null&&r.ownerDocument))return;let n=document.getElementById("spring");n&&(n.textContent=s),r.title="\u5B63\u8282\u3000\xB7\u3000"+s+"\u3000J \u6885\u82B1\u4E0E\u7EFF\u53F6\u3000T \u6674\u96EA",r.setAttribute("aria-label","\u9009\u62E9\u5B63\u8282\uFF0C\u5F53\u524D"+s),r.dataset.season=P[t],r.classList.toggle("on",t===2);let i=['<g fill="currentColor" stroke="none">'+[0,72,144,216,288].map(a=>'<ellipse cx="12" cy="6.7" rx="3.37" ry="4.53" transform="rotate('+a+' 12 12)"/>').join("")+'<circle r="2.23" cx="12" cy="12" fill="#fff1ae"/></g>','<path d="M5 18C-1 7 14 6 20 3c1 9-1 20-14 16M3 22 15 10"/>','<path d="M12 2v20M3.35 7l17.3 10M3.35 17l17.3-10M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M17 19l-1-4 4-1M4 14l4 1-1 4M17 5l-1 4 4 1"/>'];r.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7">'+i[t]+"</svg><span>"+s+"</span>"}function Z(t){let s=ot();if(!s||!t)return;let r=document.getElementById("weather"),n=nt();s.bind("quality","\u753B\u8D28",()=>({items:it,index:t.quality,select:i=>t.setQuality(i)})),s.bind("weather","\u5B63\u8282",()=>({items:X,index:n,select:i=>{n=i,r.dataset.initial=String(i),st(i),K(i)}})),K(n)}var N=["\u6797\u6F88","\u82CF\u68E0","\u5976\u9F99"],Y=[2,0,1],lt=["look","hello","shape"],pt=[4,4,2],ct="ujs.student.v2",dt=["look","hair","top","bottom","shoes"],ut=[10,5,4,4,3];function ht(t){return t===2?{look:0,hello:2,shape:0}:{look:0,hair:0,top:t,bottom:t,shoes:t}}function ft(){let t;try{t=JSON.parse(localStorage.getItem(ct))}catch{}let s=(t==null?void 0:t.entryVersion)===3&&Y.includes(t.role)?t.role:Y[0],r=N.map((n,i)=>{let a=ht(i),k=i===2?lt:dt,v=i===2?pt:ut;return k.forEach((b,m)=>{var d,C;let u=(C=(d=t==null?void 0:t.sets)==null?void 0:d[i])==null?void 0:C[b];Number.isInteger(u)&&u>=0&&u<v[m]&&(a[b]=u)}),a});return{role:s,sets:r}}function Q(t,s,r){var C;if(!document.head||!((C=document.body)!=null&&C.appendChild))return null;let n=document.getElementById("pickCast");if(n)return n;let i=document.getElementById("play");if(!i)return null;Z(typeof Phone!="undefined"?Phone:null);let a=document.createElement("div"),k=document.createElement("style");k.textContent=`
 #continueTrip{display:none;height:clamp(37px,calc(var(--unit,1vh)*8.2),49px);margin:clamp(6px,calc(var(--unit,1vh)*1.6),13px) 0 0;align-items:center;gap:10px;max-width:min(88vw,460px);padding:0 15px 0 12px;border:1px solid #d5f6f391;border-radius:11px;box-shadow:0 3px 16px #031b2d20;background:#0a283dcc;color:#fffaf1;font:650 clamp(13px,calc(var(--unit,1vh)*2.35),17px)/1.3 system-ui,"Microsoft YaHei",sans-serif;white-space:nowrap;cursor:pointer;touch-action:manipulation}
 .intro.available:not(.starting) #continueTrip,.intro.ready:not(.starting) #continueTrip{display:inline-flex}
 #continueTrip>span{font-weight:460;max-width:19em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#dcf2f2;padding-left:10px;border-left:1px solid #cee4ef59;font-size:.92em}
 #continueTrip svg{width:1.25em;flex:none;color:#ffdf77}
 #continueTrip:hover,#continueTrip:focus-visible{border-color:#ffdf77;background:#0d4051}
 .short #continueTrip,.tinyScreen #continueTrip{height:33px;margin-top:6px;padding:0 11px;gap:7px}
 .upright #continueTrip{height:42px;max-width:100%}
 .upright #continueTrip~#rotateHint{margin-top:9px}
 @media(max-height:446px) and (min-aspect-ratio:13/10){
  .withTrip .byline{margin-top:4px}
  .withTrip #pickCast{margin-top:6px}
  .withTrip #keyboardHint{margin-top:6px}
  .withTrip #rotateHint{margin-top:6px}
 }
 #play #readEntry{padding:0 .94em;gap:.48em;background:#123e46de;border:1px solid #e1fff88a;color:#fffdfa;font-weight:690;white-space:nowrap}
 #readEntry svg{display:block;width:1.23em;height:1.23em}
 body.upright #play #readEntry,body.narrow #play #readEntry,body.short #play #readEntry{padding-inline:10px}
 @media(max-width:767px){#play #readEntry svg{display:none}#play #start{gap:6px}}
 @media(max-width:471px){
  body.upright #play{gap:5px}
  body.upright #play #corridor i,body.upright #play #start i{display:none}
  body.upright #play button,body.upright #play #readEntry,body.upright #play #corridor,body.upright #play #start{padding-inline:10px;font-size:13px}
  body.upright #play #guide{width:40px;min-width:38px;padding:0}
 }
 @media(max-width:343px){body.upright #play button,body.upright #play #readEntry,body.upright #play #corridor,body.upright #play #start{padding-inline:7px;font-size:12px}}
 @media(max-height:500px) and (min-aspect-ratio:13/10){
   #play #readEntry svg{display:none}
   body.showInstall #play #start,body.showInstall #play #corridor,body.showInstall #play #readEntry{padding-inline:.72em}
   body.showInstall #play #start i,body.showInstall #play #corridor i{display:none}
 }
 #pickCast{display:flex;align-items:center;--ph:clamp(42px,calc(var(--unit,1vh)*8.6),74px);height:var(--ph);gap:clamp(6px,1vw,11px);pointer-events:auto;margin-top:clamp(13px,calc(var(--unit,1vh)*3.9),37px);text-shadow:none;letter-spacing:0}
 .starting #pickCast,.intro:not(.available):not(.ready) #pickCast{display:none}
 #pickCast+#play{margin-top:clamp(8px,calc(var(--unit,1vh)*1.8),15px)}
 #pickCast button{color:white;white-space:nowrap;position:relative;display:inline-flex;justify-content:center;align-items:center;gap:7px;height:100%;border-radius:14px;background:#0f233bd9;border:1px solid #cde5f789;font:700 clamp(13px,calc(var(--unit,1vh)*2.4),18px)/1.2 system-ui,"Microsoft YaHei",sans-serif;padding:0 17px 0 0;overflow:hidden;box-shadow:0px 3px 14px #09172c33;min-height:0;cursor:pointer;transition:background .14s,color .14s;touch-action:manipulation}
 #pickCast button[aria-pressed=true]{color:#142c33;border-color:#ffdf77;background:#ffe18a}
 #pickCast button:hover{border-color:#fff}
 #pickCast button:focus-visible{outline:2px solid white;outline-offset:3px}
 #pickCast i{display:inline-block;width:calc(var(--ph)*.91);height:101%;background-image:var(--photo);background-position:left bottom;background-repeat:no-repeat;background-size:201% 104%}
 #pickCast [data-role="1"] i{background-position:right bottom}
 #pickCast [data-role="2"] i{background:var(--pet) center bottom / contain no-repeat}
 #pickCast .edit{padding:0 clamp(10px,1.4vw,24px);background:#0d26379e;backdrop-filter:blur(10px)}
 #pickCast .edit svg{width:1.19em;height:1.19em}
 #pickCast .showCars{padding:0 clamp(9px,1.4vw,24px);background:#0d26379e;backdrop-filter:blur(10px)}
 #pickCast .showCars svg{width:1.27em;height:1.27em}
 .upright #pickCast .showCars,.upright #pickCast .edit{padding:0 10px}
 @media(max-width:400px){.upright #pickCast .edit svg,.upright #pickCast .showCars svg{display:none}}
 @media(max-width:347px){.upright #pickCast{gap:4px;--ph:37px}.upright #pickCast .showCars,.upright #pickCast .edit{padding:0 6px}}
 .tinyScreen #pickCast .showCars svg{display:none}
 .short #pickCast,.tinyScreen #pickCast{--ph:37px;margin-top:7px}
 .narrow #pickCast button,.upright #pickCast button{padding-right:10px;gap:5px}
 .upright #pickCast{--ph:clamp(43px,6.7vh,62px)}
 .tinyScreen #pickCast .edit svg{display:none}
 @media(max-height:530px) and (min-aspect-ratio: 13/10){
  .showInstall:not(.upright) #pickCast{position:absolute;left:104%;top:51%;transform:translateY(-45%);flex-direction:column;width:clamp(100px,20vw,148px);height:auto;margin:0;gap:6px}
  .showInstall:not(.upright) #pickCast button{height:var(--ph);width:100%;justify-content:start;padding-left:9px;border-radius:12px;gap:11px}
  .showInstall:not(.upright) #pickCast .edit,.showInstall:not(.upright) #pickCast .showCars{justify-content:center}
 }
 @media(max-height:446px){body:not(.turned) #pickCast{--ph:38px;margin-top:9px}body:not(.turned) #pickCast+#play{margin-top:8px}}
 `,a.id="pickCast",a.setAttribute("role","group"),a.setAttribute("aria-label","\u9009\u62E9\u89D2\u8272"),a.style.setProperty("--photo",'url("'+t+'")'),a.style.setProperty("--pet",r?'url("'+r+'")':"none"),a.innerHTML=Y.map(e=>'<button type="button" data-role="'+e+'" aria-label="\u9009\u62E9'+N[e]+'"><i></i>'+N[e]+"</button>").join("")+'<button type="button" class="edit" title="\u642D\u914D\u8138\u578B\u3001\u53D1\u578B\u548C\u8863\u670D" aria-label="\u89D2\u8272\u6362\u88C5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="M8 4a4 4 0 0 0 8 0l6 3.3-2 5-3-1V21H7v-9.7l-3 1-2-5z"/></svg>\u6362\u88C5</button>';let v=document.createElement("button");v.type="button",v.className="showCars",v.title="\u9884\u89C8\u548C\u9009\u62E9\u5EA7\u9A7E",v.setAttribute("aria-label","\u6253\u5F00\u8F66\u5E93"),v.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="M4 11 6 6q.4-1 2-1h8q1.6 0 2 1l2 5m-16 0h16l1 2v5H3v-5l1-2Zm0 7v2m16-2v2M6 14h2m8 0h2"/></svg>\u8F66\u5E93',v.onclick=()=>{delete a.dataset.dress,a.dataset.garage="1",document.getElementById("start").click()},a.appendChild(v);let b=document.createElement("button");b.type="button",b.id="readEntry",b.title="\u56FE\u4E66\u9986 \xB7 \u524D\u5F80\u5357\u95E8\u5E73\u53F0 (Y)",b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6q-4-3-10-2v14q6-1 10 2 4-3 10-2V4q-6-1-10 2Zm0 0v14"/></svg>\u56FE\u4E66\u9986',b.onclick=()=>{delete a.dataset.dress,delete a.dataset.garage,a.dataset.library="1",document.getElementById("start").click()},document.getElementById("corridor").before(b);let m=V(s);a.releasePoster=()=>m==null?void 0:m.release();let u=e=>{m==null||m.show(e),a.dataset.student=e;let o=a.querySelector(".edit");o.title=e===2?"\u9009\u62E9\u5976\u9F99\u8868\u60C5\u3001\u52A8\u4F5C\u548C\u9020\u578B":"\u642D\u914D\u8138\u578B\u3001\u53D1\u578B\u548C\u8863\u670D",o.setAttribute("aria-label",e===2?"\u5976\u9F99\u642D\u914D":"\u89D2\u8272\u6362\u88C5"),o.lastChild.textContent=e===2?"\u642D\u914D":"\u6362\u88C5";for(let h of a.querySelectorAll("button[data-role]"))h.setAttribute("aria-pressed",String(+h.dataset.role===e))};for(let e of a.querySelectorAll("button[data-role]"))e.onclick=()=>u(+e.dataset.role);a.querySelector(".edit").onclick=()=>{delete a.dataset.garage,a.dataset.dress="1",document.getElementById("start").click()},u(ft().role),document.head.appendChild(k),i.before(a);let d=q();if(d){let e=document.createElement("button");e.type="button",e.id="continueTrip",e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2.4 8M3 4v6h6M12 7v5l3.5 2.5"/></svg>\u7EE7\u7EED\u4E0A\u6B21\u6F2B\u6E38<span></span>',e.querySelector("span").textContent=d.name,e.title="\u7EE7\u7EED\u4E0A\u6B21\u6F2B\u6E38 \xB7 "+d.name,e.onclick=()=>{delete a.dataset.dress,delete a.dataset.garage,delete a.dataset.library,a.dataset.trip="1",document.getElementById("start").click()},i.after(e),i.parentElement.classList.add("withTrip")}return a}Q("assets/castCards.webp",["assets/walkLin.webp","assets/walkSu.webp","assets/walkDragon.webp"],"assets/castPet.webp")})();

(()=>{function q(e){var f,d,w;let t=e.userAgent,o=((d=(f=e.userAgentData)==null?void 0:f.brands)==null?void 0:d.map(C=>C.brand).join(" "))||"",r=t+" "+o,a=/iPhone|iPad|iPod|CriOS\/|FxiOS\/|EdgiOS\//i.test(t)||e.platform==="MacIntel"&&e.maxTouchPoints>1,c=t.match(/(?:OpenHarmony|HarmonyOS)[ /]*([\d.]+)/i),u=!Phone.desktop||/Android|Mobile|OpenHarmony|HarmonyOS|ArkWeb/i.test(t)||((w=e.userAgentData)==null?void 0:w.mobile),y=/MicroMessenger/i.test(t);if(y||/\bQQ\/|Weibo|DingTalk|FBAN|Instagram|BytedanceWebview/i.test(t))return{key:a?"apple":"mobile",embedded:y?"\u5FAE\u4FE1":"\u5E94\u7528\u5185\u6D4F\u89C8\u5668"};if(a)return{key:/CriOS\//i.test(t)?"iosChrome":"apple",iphone:/iPhone/i.test(t)};if(/(?:Miui|Mi|Xiaomi)[ /]?Browser/i.test(r))return{key:"xiaomi"};if(/Huawei[ /]?Browser/i.test(r))return{key:"huawei",modern:parseInt(c==null?void 0:c[1],10)>=5};if(/\bwv\b/i.test(t))return{key:"mobile",embedded:"\u5E94\u7528\u5185\u6D4F\u89C8\u5668"};let s=/\b(?:Headless)?Chrome\/|Google Chrome/i.test(r),h=/ArkWeb|HarmonyOS|OpenHarmony|SamsungBrowser|Edg(?:A)?\/|Firefox\/|OPR\/|Opera|UCBrowser|QQBrowser|VivoBrowser|HeyTapBrowser|baiduboxapp|Quark|DuckDuckGo|Brave/i.test(r);return s&&!h?{key:u?"androidChrome":"desktopChrome"}:{key:u?"mobile":"desktop"}}function X(e){let t={label:"iPhone / iPad",apple:!0,lead:"\u8F7B\u70B9\u6D4F\u89C8\u5668\u7684\u5171\u4EAB\u56FE\u6807\uFF0C\u6216\u5148\u6253\u5F00\u300C\u2026\u300D\u3002",hint:"\u5982\u6709\u300C\u4F5C\u4E3A\u7F51\u9875 App \u6253\u5F00\u300D\uFF0C\u8BF7\u5F00\u542F\u3002",steps:["\u8F7B\u70B9\u300C\u5171\u4EAB\u300D\u3002\u5982\u679C\u6CA1\u770B\u5230\uFF0C\u5148\u6253\u5F00\u6D4F\u89C8\u5668\u7684\u300C\u2026\u300D\u83DC\u5355\u3002","\u5728\u5171\u4EAB\u83DC\u5355\u91CC\u5411\u4E0B\u6ED1\uFF0C\u8F7B\u70B9\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\u3002","\u5982\u6709\u300C\u4F5C\u4E3A\u7F51\u9875 App \u6253\u5F00\u300D\uFF0C\u8BF7\u5F00\u542F\u3002\u6700\u540E\u8F7B\u70B9\u300C\u6DFB\u52A0\u300D\u3002"]};return{iosChrome:{...t,label:"iOS \xB7 Chrome",lead:"\u8F7B\u70B9 Chrome \u5730\u5740\u680F\u53F3\u4FA7\u7684\u5171\u4EAB\u56FE\u6807\u3002",steps:["\u5728 Chrome \u5730\u5740\u680F\u53F3\u4FA7\u8F7B\u70B9\u300C\u5171\u4EAB\u300D\u3002",...t.steps.slice(1)]},apple:t,xiaomi:{label:"\u5C0F\u7C73\u6D4F\u89C8\u5668",path:"\u83DC\u5355 \u203A \u5DE5\u5177\u7BB1 \u203A \u6DFB\u52A0\u5230\u684C\u9762",hint:"\u6709\u4E9B\u7248\u672C\u53EB\u300C\u6DFB\u52A0\u5FEB\u6377\u65B9\u5F0F\u300D\u3002",steps:["\u6253\u5F00\u5C0F\u7C73\u6D4F\u89C8\u5668\u5E95\u90E8\u7684\u83DC\u5355\uFF0C\u627E\u5230\u300C\u5DE5\u5177\u7BB1\u300D\u3002","\u9009\u62E9\u300C\u6DFB\u52A0\u5230\u684C\u9762\u300D\u3002\u6709\u4E9B\u7248\u672C\u5728\u83DC\u5355\u4E2D\u9009\u300C\u6DFB\u52A0\u5FEB\u6377\u65B9\u5F0F\u300D\u540E\u518D\u9009\u300C\u624B\u673A\u684C\u9762\u300D\u3002","\u786E\u8BA4\u6DFB\u52A0\u3002\u5982\u679C\u7CFB\u7EDF\u8BE2\u95EE\u662F\u5426\u5141\u8BB8\u521B\u5EFA\u684C\u9762\u5FEB\u6377\u65B9\u5F0F\uFF0C\u70B9\u300C\u5141\u8BB8\u300D\u3002"]},huawei:{label:"\u534E\u4E3A\u6D4F\u89C8\u5668",path:e?"\u83DC\u5355 \u2237 \u203A \u6DFB\u52A0\u81F3\u684C\u9762 \u203A \u2713":"\u83DC\u5355 \u2237 \u203A \u6DFB\u52A0\u81F3 \u203A \u684C\u9762 \u203A \u786E\u5B9A",hint:e?"\u90E8\u5206\u7248\u672C\u5728\u300C\u6DFB\u52A0\u81F3\u300D\u91CC\u9009\u300C\u684C\u9762\u300D\u3002":"\u4E5F\u53EF\u4EE5\u76F4\u63A5\u627E\u300C\u6DFB\u52A0\u81F3\u684C\u9762\u300D\u3002",steps:["\u8F7B\u70B9\u534E\u4E3A\u6D4F\u89C8\u5668\u7684\u56DB\u70B9\u83DC\u5355\u300C\u2237\u300D\u3002",e?"\u9009\u62E9\u300C\u6DFB\u52A0\u81F3\u684C\u9762\u300D\u3002\u90E8\u5206\u7248\u672C\u5728\u300C\u6DFB\u52A0\u81F3\u300D\u91CC\u9009\u300C\u684C\u9762\u300D\u3002":"\u70B9\u300C\u6DFB\u52A0\u81F3\u300D\uFF0C\u518D\u9009\u300C\u684C\u9762\u300D\u3002\u4E5F\u53EF\u4EE5\u76F4\u63A5\u627E\u300C\u6DFB\u52A0\u81F3\u684C\u9762\u300D\u3002","\u786E\u8BA4\u540D\u79F0\uFF0C\u70B9\u300C\u2713\u300D\u6216\u300C\u786E\u5B9A\u300D\u4FDD\u5B58\u684C\u9762\u5FEB\u6377\u65B9\u5F0F\u3002"]},androidChrome:{label:"\u5B89\u5353 \xB7 Chrome",path:"\u22EE \u203A \u5B89\u88C5\u5E76\u521B\u5EFA\u5FEB\u6377\u65B9\u5F0F \u203A \u5B89\u88C5",hint:"\u4E5F\u53EF\u4EE5\u627E\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\u6216\u300C\u5B89\u88C5\u5E94\u7528\u300D\u3002",steps:["\u70B9 Chrome \u5730\u5740\u680F\u53F3\u4FA7\u7684\u300C\u22EE\u300D\u83DC\u5355\u3002","\u9009\u62E9\u300C\u5B89\u88C5\u5E76\u521B\u5EFA\u5FEB\u6377\u65B9\u5F0F\u300D\u3002\u90E8\u5206\u7248\u672C\u663E\u793A\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\u6216\u300C\u5B89\u88C5\u5E94\u7528\u300D\u3002","\u70B9\u300C\u5B89\u88C5\u300D\u5E76\u786E\u8BA4\u3002\u82E5\u53EA\u6709\u300C\u521B\u5EFA\u5FEB\u6377\u65B9\u5F0F\u300D\uFF0C\u4E5F\u53EF\u4EE5\u7528\u5B83\u6DFB\u52A0\u684C\u9762\u56FE\u6807\u3002"]},mobile:{label:"\u5176\u4ED6\u624B\u673A\u6D4F\u89C8\u5668",path:"\u6D4F\u89C8\u5668\u83DC\u5355 \u203A \u6DFB\u52A0\u5230\u684C\u9762",hint:"\u4E5F\u53EF\u627E\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\u6216\u300C\u5B89\u88C5\u5E94\u7528\u300D\u3002",steps:["\u5728\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u6E38\u620F\uFF0C\u70B9\u6D4F\u89C8\u5668\u83DC\u5355\u3002","\u9009\u62E9\u300C\u6DFB\u52A0\u5230\u684C\u9762\u300D\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\u6216\u300C\u5B89\u88C5\u5E94\u7528\u300D\u3002","\u6309\u63D0\u793A\u786E\u8BA4\u3002\u6CA1\u6709\u8FD9\u4E9B\u9009\u9879\u65F6\uFF0C\u53EF\u4EE5\u6536\u85CF\u7F51\u5740\u6216\u76F4\u63A5\u73A9\u3002"]},desktopChrome:{label:"\u7535\u8111 \xB7 Chrome",path:"\u5730\u5740\u680F\u53F3\u4FA7 \u203A \u5B89\u88C5\u56FE\u6807 \u203A \u5B89\u88C5",hint:"\u4E5F\u53EF\u5728\u300C\u6295\u653E\u3001\u4FDD\u5B58\u548C\u5206\u4EAB\u300D\u4E2D\u5B89\u88C5\u3002",steps:["\u70B9\u51FB Chrome \u5730\u5740\u680F\u53F3\u4FA7\u7684\u5B89\u88C5\u56FE\u6807\u3002","\u5982\u679C\u6CA1\u6709\u56FE\u6807\uFF0C\u6253\u5F00\u300C\u22EE\u300D\u83DC\u5355\uFF0C\u5728\u300C\u6295\u653E\u3001\u4FDD\u5B58\u548C\u5206\u4EAB\u300D\u4E2D\u9009\u300C\u5C06\u7F51\u9875\u5B89\u88C5\u4E3A\u5E94\u7528\u300D\u3002","\u70B9\u51FB\u300C\u5B89\u88C5\u300D\u786E\u8BA4\u3002"]},desktop:{label:"\u5176\u4ED6\u7535\u8111\u6D4F\u89C8\u5668",path:"\u6D4F\u89C8\u5668\u83DC\u5355 \u203A \u5B89\u88C5\u5E94\u7528",hint:"\u4E5F\u53EF\u590D\u5236\u94FE\u63A5\uFF0C\u5728\u624B\u673A\u6D4F\u89C8\u5668\u91CC\u73A9\u3002",steps:["\u5728\u5730\u5740\u680F\u6216\u6D4F\u89C8\u5668\u83DC\u5355\u4E2D\u627E\u300C\u5B89\u88C5\u5E94\u7528\u300D\u6216\u300C\u6DFB\u52A0\u5230\u7A0B\u5E8F\u575E\u300D\u3002","\u6309\u63D0\u793A\u786E\u8BA4\u3002\u6CA1\u6709\u5B89\u88C5\u9009\u9879\u65F6\uFF0C\u53EF\u4EE5\u6536\u85CF\u7F51\u5740\u6216\u76F4\u63A5\u73A9\u3002"]}}}function F(e,t,o){let r=q(navigator),a=X(r.modern);r.iphone&&(a.iosChrome.label="iPhone \xB7 Chrome");let c=a[r.key],u=r.embedded,y=e("installGuide"),s=e("installSheet"),h=e("guideBrowser"),f=e("installDetails"),d=e("sheetNative"),w=e("pauseInstall"),C=[e("installGame"),w];document.body.appendChild(s),e("resume").before(w);for(let[n,i]of Object.entries(a))h.add(new Option(i.label,n));h.value=r.key,e("browserName").textContent=u||c.label,e("menuPath").textContent=c.path||"";let g=null,p=!1,b=!1,A=!1,R=()=>!!g||!A&&typeof navigator.install=="function"&&window.top===window;function x(){let n=R();for(let l of C)l.hidden=p,l.disabled=b,l.textContent=n?"\u4E00\u952E\u5B89\u88C5":"\u5B89\u88C5\u6307\u5357";d.hidden=!n||p,d.disabled=b,f.textContent=n?"\u624B\u52A8\u6B65\u9AA4":"\u8BE6\u60C5",e("pasteStep").hidden=n||!u;let i=e("browserStep");i.textContent=n?"\u70B9\u300C\u4E00\u952E\u5B89\u88C5\u300D\uFF0C\u518D\u6309\u7CFB\u7EDF\u63D0\u793A\u786E\u8BA4\u3002":u?"":c.lead||"",i.hidden=!i.textContent,e("applePath").hidden=n||!c.apple,e("menuPath").hidden=n||!c.path,e("installHint").textContent=n?"\u5B89\u88C5\u540E\uFF0C\u70B9\u6E38\u620F\u56FE\u6807\u5373\u53EF\u6253\u5F00\u3002":c.hint,y.hidden=p,document.body.classList.toggle("showInstall",!p)}function j(){let n=e("installSteps"),i=a[h.value];n.textContent="";function l(k,P){let B=document.createElement("li");P&&B.appendChild(P.cloneNode(!0)),B.append(k),n.appendChild(B)}u&&l("\u70B9\u4E0B\u65B9\u300C\u590D\u5236\u6E38\u620F\u94FE\u63A5\u300D\uFF0C\u628A\u7F51\u5740\u7C98\u8D34\u5230\u6D4F\u89C8\u5668\u91CC\u6253\u5F00\u3002");let E=i.apple?e("applePath").querySelectorAll("svg"):[];i.steps.forEach((k,P)=>l(k,E[P]))}function v(){j(),e("sheetCopy").textContent="\u590D\u5236\u6E38\u620F\u94FE\u63A5",s.open||(s.showModal?s.showModal():s.setAttribute("open","")),s.scrollTop=0}function O(){s.open&&s.close?s.close():s.removeAttribute("open")}function D(){p||(p=!0,g=null,O(),x(),o("\u5DF2\u5B89\u88C5\uFF0C\u53EF\u4EE5\u4ECE\u5E94\u7528\u56FE\u6807\u6253\u5F00\u6E38\u620F"))}async function N(){if(p||b)return;if(!R()){v();return}let n=g;g=null,b=!0,O();for(let i of[...C,d])i.disabled=!0;try{if(n){let i=await n.prompt(),l=i!=null&&i.outcome?i:await n.userChoice;p||((l==null?void 0:l.outcome)==="accepted"?(A=!0,o("\u5DF2\u786E\u8BA4\u5B89\u88C5\uFF0C\u8BF7\u6309\u7CFB\u7EDF\u63D0\u793A\u5B8C\u6210")):o("\u5DF2\u53D6\u6D88\u5B89\u88C5\uFF0C\u4ECD\u53EF\u76F4\u63A5\u8FDB\u5165\u6821\u56ED"))}else await navigator.install(),D()}catch(i){if(p)return;(i==null?void 0:i.name)==="AbortError"?document.body.classList.contains("overlay")?v():o("\u5B89\u88C5\u672A\u5B8C\u6210\uFF0C\u53EF\u67E5\u770B\u624B\u52A8\u6B65\u9AA4"):(A=!0,v())}finally{b=!1,x()}}window.addEventListener("beforeinstallprompt",n=>{p||typeof n.prompt!="function"||(n.preventDefault(),g=n,x())}),window.addEventListener("appinstalled",D);for(let n of[...C,d])n.onclick=N;f.onclick=v,h.onchange=j,e("sheetCopy").onclick=e("installCopy").onclick=t,e("sheetClose").onclick=e("sheetConfirm").onclick=O,s.addEventListener("keydown",n=>n.stopPropagation()),s.addEventListener("click",n=>{if(n.target!==s)return;let{left:i,right:l,top:E,bottom:k}=s.getBoundingClientRect();(n.clientX<i||n.clientX>l||n.clientY<E||n.clientY>k)&&O()}),x()}var m=e=>document.getElementById(e),S=new URL("./",location.href).href,V=m("copyLink"),L=m("error"),Y=/MicroMessenger/i.test(navigator.userAgent),T;function U(e){let t=m("toast");clearTimeout(T),t.textContent=e,T=setTimeout(()=>{t.textContent=""},2500)}async function H(){let e=m("installSheet"),t=()=>{e!=null&&e.open?m("sheetCopy").textContent="\u5DF2\u590D\u5236\u94FE\u63A5":U("\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53EF\u4EE5\u53D1\u7ED9\u670B\u53CB\u4E86")};try{await navigator.clipboard.writeText(S),t();return}catch{}let o=document.createElement("textarea");o.value=S,o.readOnly=!0,o.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0",(e!=null&&e.open?e:document.body).appendChild(o),o.focus(),o.select(),o.setSelectionRange(0,S.length);let a=!1;try{a=document.execCommand("copy")}catch{}o.remove(),a?t():window.prompt("\u957F\u6309\u590D\u5236\u6E38\u620F\u7F51\u5740",S)}V.onclick=H;Phone.standalone||F(m,H,U);"serviceWorker"in navigator&&window.isSecureContext&&navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});function W(e,t){let o=document.createElement("button");return o.textContent=e,o.onclick=t,o}window.campusFailure=e=>{if(!L.hidden)return;let t=e==="network",o=document.createElement("strong");o.textContent=t?"\u6E38\u620F\u8D44\u6E90\u672A\u52A0\u8F7D\u5B8C\u6210":"\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u542F\u52A8 3D \u573A\u666F";let r=document.createElement("p");r.textContent=t?"\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002\u4E5F\u53EF\u4EE5\u590D\u5236\u94FE\u63A5\uFF0C\u7C98\u8D34\u5230\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u3002":Y?"\u8BF7\u70B9\u5FAE\u4FE1\u53F3\u4E0A\u89D2\u300C\u2026\u300D\uFF0C\u9009\u62E9\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u3002\u82E5\u6CA1\u6709\u8BE5\u9009\u9879\uFF0C\u8BF7\u590D\u5236\u94FE\u63A5\uFF0C\u7C98\u8D34\u5230\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u3002":"\u8BF7\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u6253\u5F00\uFF0C\u6216\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u4EE5\u6D41\u7545\u753B\u8D28\u91CD\u8BD5\u3002";let a=document.createElement("div");a.append(W("\u590D\u5236\u94FE\u63A5",H),W(t?"\u91CD\u65B0\u52A0\u8F7D":"\u6D41\u7545\u753B\u8D28\u91CD\u8BD5",()=>{t||Phone.setQuality(0),location.reload()})),L.append(o,r,a),L.hidden=!1};window.addEventListener("error",e=>{var t;((t=e.target)==null?void 0:t.id)==="campusScript"?window.campusFailure("network"):e.message&&window.campusFailure("graphics")},!0);var _=Phone.register,G=!1;Phone.register=(e,t)=>{if(t===2)return _(e);if(G)return window.campusFailure("network");G=!0;let o=document.createElement("script");o.src="campus.js?v=26f4882d12",o.onerror=()=>window.campusFailure("network"),document.head.appendChild(o)};Array.prototype.at||Object.defineProperty(Array.prototype,"at",{configurable:!0,writable:!0,value:function(e){return e=Math.trunc(e)||0,this[e<0?this.length+e:e]}});Object.hasOwn||(Object.hasOwn=(e,t)=>Object.prototype.hasOwnProperty.call(e,t));String.prototype.replaceAll||Object.defineProperty(String.prototype,"replaceAll",{configurable:!0,writable:!0,value:function(e,t){return e instanceof RegExp?this.replace(e,t):this.split(e).join(t)}});var Q,M=(Q=window.CanvasRenderingContext2D)==null?void 0:Q.prototype;M&&!M.roundRect&&(M.roundRect=function(e,t,o,r){this.rect(e,t,o,r)});document.body.classList.add("available");})();
