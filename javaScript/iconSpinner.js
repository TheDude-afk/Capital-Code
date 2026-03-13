const iconContainer = document.querySelector('.icon');
const ResearchButton = document.querySelector(".ResearchButton");
const joinButton = document.getElementById('join-button');
const joinButtonFooter = document.querySelector('.join-button-footer');
const trendLine = document.getElementById('trend-line');
const inside = document.querySelector(".inside");
const instagram = document.querySelector(".instagram");
const twitter = document.querySelector(".twitter");
const youtube = document.querySelector(".youtube");
const stock = document.getElementById("svg1");
const speaker = document.querySelector(".speaker");
const MarketingButton = document.querySelector(".MarketingButton");
const ProgrammingButton = document.querySelector(".ProgrammingButton");
const ProductionButton = document.querySelector(".ProductionButton")
const computer = document.querySelector(".computer");
const computerTwo = document.querySelector(".computerTwo");
const video = document.querySelector(".videos");
const aboutUs = document.querySelector(".aboutUs");



iconContainer.addEventListener('mouseenter', function() {
    this.classList.add('permanent');
});


// const Container = document.querySelector(".icon");

iconContainer.addEventListener("click", function(){
    this.classList.toggle("permanent");
})




joinButton.addEventListener('mouseenter', function() {
    trendLine.classList.add('active');
});


joinButton.addEventListener('mouseleave', function() {
    trendLine.classList.remove('active');
});

joinButton.addEventListener("click", function(){
    window.open("https:docs.google.com/forms/d/e/1FAIpQLSdUebGQ83BfyTLnATxImYBYJ1dSR6z3y5lRd2Hct-Rjhr7KyQ/viewform?usp=dialog" , "_blank");
})

joinButtonFooter.addEventListener("click", function(){
    window.open("https:docs.google.com/forms/d/e/1FAIpQLSdUebGQ83BfyTLnATxImYBYJ1dSR6z3y5lRd2Hct-Rjhr7KyQ/viewform?usp=dialog" , "_blank");
})


// On mouse enter: add .active to both elements
ResearchButton.addEventListener("mouseenter", function() {
    inside.classList.add("active");
    stock.classList.add("active");
});

window.OnlineWebFonts_Com=window.OnlineWebFonts_Com||function(t){return new OnlineWebFonts_Animations(t);};if(typeof Object.assign != 'function'){Object.assign = function(e){e = Object(e);for(var i=1;i<arguments.length;i++){var s=arguments[i];if(s != null){for(var k in s){if(Object.prototype.hasOwnProperty.call(s,k)){e[k] = s[k];}}}}return e;}}

window.OnlineWebFonts_Animations=window.OnlineWebFonts_Animations||function(t){return"object"!=typeof t?this:{Config:{},Index:{Key:"www.onlinewebfonts.com",Id:null,Data:{Config:{Width:3,Opacity:1,StrokeDot:!0,Sequential:!0,Display:!0,Reverse:!1,Color:"#000000",Animate:"Linear"}},Svg:{},Path:[],Div:null,An:null,Dom:null,Pause:!1,Complete:null,Status:null},Run:function(t){this.Config=this.Index;var n=this.Config,e=n.Data;for(var i in e.Config)null!=t.Data.Config[i]&&(e.Config[i]=t.Data.Config[i]);return n.Id=t.Id,n.Data.Line=t.Data.Line,n.Data.Box=t.Data.Box,"function"==typeof t.Complete&&(n.Complete=t.Complete),"function"==typeof t.Status&&(n.Status=t.Status),this.Append().PathAppend(),this},Play:function(){var t=this;return t.Stop(),t.Config.An=requestAnimationFrame((function(n){t.Update(n)})),this},Pause:function(){return this.Config.Pause||(this.Config.Pause=!0,cancelAnimationFrame(this.Config.An)),this},Resume:function(){var t=this;return t.Config.Pause&&(t.Config.Pause=!1,requestAnimationFrame((function(n){t.ResumeUpdate(n)}))),this},Stop:function(){return this.Config.Div.innerHTML="",this.Append().PathAppend(),cancelAnimationFrame(this.Config.An),this},ResumeUpdate:function(t){var n=this,e=n.Config.Svg.Time.Data;e.Start=t-e.Elapsed,requestAnimationFrame((function(t){n.Update(t)}))},Update:function(t){var n=this,e=n.Config,i=e.Data,r=e.Svg.Time.Data;if(0==r.Start&&(r.Start=t),r.Elapsed=t-r.Start,r.Progress=n.Progress(r.Total,r.Start,r.Elapsed,i.Config.Animate),n.UpdatePath(),r.Progress<1){if(null!==e.Status){var a=Math.round(100*r.Progress);e.Status(99==a?100:a,e.Id)}n.Config.An=requestAnimationFrame((function(t){n.Update(t)}))}else null!==e.Complete&&e.Complete()},UpdatePath:function(){for(var t=this.Config.Svg.Time.Path,n=0;n<this.Config.Dom.length;n++){var e=this.PathElapsed(n);t[n].Progress=this.Progress(1,0,e,this.Config.Data.Config.Animate),this.SetLine(n)}},SetLine:function(t){var n=this.Config.Svg,e=n.Time.Path,i=this.Config.Dom,r=e[t].Progress*n.Path.Length[t];if(this.Config.Data.Config.Reverse)var a=-n.Path.Length[t]+r;else a=n.Path.Length[t]-r;i[t].style.strokeDashoffset=a},PathElapsed:function(t){var n,e=this.Config.Svg.Time,i=e.Path[t];return e.Data.Progress>i.StartPro&&e.Data.Progress<i.StartPro+i.Duration?n=(e.Data.Progress-i.StartPro)/i.Duration:e.Data.Progress>=i.StartPro+i.Duration?n=1:e.Data.Progress<=i.StartPro&&(n=0),n},Progress:function(t,n,e,i){var r;return e>0&&e<t?r=i?this.Ease[i](e,0,1,t):e/t:e>=t?r=1:e<=n&&(r=0),r},PathAppend:function(){var t=this.Config,n=t.Data,e=t.Svg.Time;e.Path=[];var i=n.Config.Reverse?e.Data.Total:0;for(var r in n.Line){var a=parseInt(n.Line[r].Duration),o=a/e.Data.Total;n.Config.Reverse?i-=a:i=n.Config.Sequential?e.Data.Delay:0;var u=i/e.Data.Total;e.Data.Delay+=a,e.Path[r]={Start:i,Duration:o,StartPro:u}}},Append:function(){var t=this.Config,n=t.Data,e=t.Svg,i=this.SVGElement();e.Path={},e.Time={},e.Time.Data={Start:0,Elapsed:0,Total:0,Duration:0,Progress:0,Delay:0},e.Path.Length=[];var r=0;for(var a in n.Line){var o={"fill-opacity":"0","stroke-linecap":n.Config.StrokeDot?"round":"butt","stroke-linejoin":"round",stroke:n.Line[a].Color?n.Line[a].Color:n.Config.Color,"stroke-opacity":n.Config.StrokeDot?n.Config.Opacity:"0","stroke-width":n.Line[a].Width?n.Line[a].Width:n.Config.Width,d:n.Line[a].Path},u=document.createElementNS("http://www.w3.org/2000/svg","path");for(var s in o)u.setAttribute(s,o[s]);var f=Math.ceil(u.getTotalLength());e.Path.Length[a]=f,u.setAttribute("style","stroke-dasharray:"+f+","+f+";stroke-dashoffset:"+(n.Config.Display?"0":f)+";"),i.appendChild(u),t.Path.push(u),0==n.Line[a].Duration&&(n.Line[a].Duration=this.GetPathDuration(n.Line[a].Path)),n.Config.Sequential?r+=parseInt(n.Line[a].Duration):parseInt(n.Line[a].Duration)>r&&(r=parseInt(n.Line[a].Duration))}return e.Time.Data.Total=r,t.Div=document.querySelector(t.Id),t.Div.appendChild(i),t.Dom=t.Div.children[0].childNodes,this},GetPathDuration:function(t){var n=document.createElementNS("http://www.w3.org/2000/svg","path");return n.setAttribute("d",t),Math.ceil(n.getTotalLength())},SVGElement:function(t){var n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("xmlns","http://www.w3.org/2000/svg");var e=this.Config.Data.Box.Width,i=this.Config.Data.Box.Height;return n.setAttribute("viewBox","0 0 "+e+" "+i),n},Ease:{Linear:function(t,n,e,i){return e*t/i+n},InQuad:function(t,n,e,i){return e*(t/=i)*t+n},OutQuad:function(t,n,e,i){return-e*(t/=i)*(t-2)+n},InOutQuad:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t+n:-e/2*(--t*(t-2)-1)+n},InCubic:function(t,n,e,i){return e*(t/=i)*t*t+n},OutCubic:function(t,n,e,i){return e*((t=t/i-1)*t*t+1)+n},InOutCubic:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t*t+n:e/2*((t-=2)*t*t+2)+n},InQuart:function(t,n,e,i){return e*(t/=i)*t*t*t+n},OutQuart:function(t,n,e,i){return-e*((t=t/i-1)*t*t*t-1)+n},InOutQuart:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t*t*t+n:-e/2*((t-=2)*t*t*t-2)+n},InQuint:function(t,n,e,i){return e*(t/=i)*t*t*t*t+n},OutQuint:function(t,n,e,i){return e*((t=t/i-1)*t*t*t*t+1)+n},InOutQuint:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t*t*t*t+n:e/2*((t-=2)*t*t*t*t+2)+n},InSine:function(t,n,e,i){return-e*Math.cos(t/i*(Math.PI/2))+e+n},OutSine:function(t,n,e,i){return e*Math.sin(t/i*(Math.PI/2))+n},InOutSine:function(t,n,e,i){return-e/2*(Math.cos(Math.PI*t/i)-1)+n},InExpo:function(t,n,e,i){return 0==t?n:e*Math.pow(2,10*(t/i-1))+n},OutExpo:function(t,n,e,i){return t==i?n+e:e*(1-Math.pow(2,-10*t/i))+n},InOutExpo:function(t,n,e,i){return 0==t?n:t==i?n+e:(t/=i/2)<1?e/2*Math.pow(2,10*(t-1))+n:e/2*(2-Math.pow(2,-10*--t))+n},InCirc:function(t,n,e,i){return-e*(Math.sqrt(1-(t/=i)*t)-1)+n},OutCirc:function(t,n,e,i){return e*Math.sqrt(1-(t=t/i-1)*t)+n},InOutCirc:function(t,n,e,i){return(t/=i/2)<1?-e/2*(Math.sqrt(1-t*t)-1)+n:e/2*(Math.sqrt(1-(t-=2)*t)+1)+n},InElastic:function(t,n,e,i){var r=1.70158,a=0,o=e;if(0==t)return n;if(1==(t/=i))return n+e;if(a||(a=.3*i),o<Math.abs(e)){o=e;r=a/4}else r=a/(2*Math.PI)*Math.asin(e/o);return-o*Math.pow(2,10*(t-=1))*Math.sin((t*i-r)*(2*Math.PI)/a)+n},OutElastic:function(t,n,e,i){var r=1.70158,a=0,o=e;if(0==t)return n;if(1==(t/=i))return n+e;if(a||(a=.3*i),o<Math.abs(e)){o=e;r=a/4}else r=a/(2*Math.PI)*Math.asin(e/o);return o*Math.pow(2,-10*t)*Math.sin((t*i-r)*(2*Math.PI)/a)+e+n},InOutElastic:function(t,n,e,i){var r=1.70158,a=0,o=e;if(0==t)return n;if(2==(t/=i/2))return n+e;if(a||(a=i*(.3*1.5)),o<Math.abs(e)){o=e;r=a/4}else r=a/(2*Math.PI)*Math.asin(e/o);return t<1?o*Math.pow(2,10*(t-=1))*Math.sin((t*i-r)*(2*Math.PI)/a)*-.5+n:o*Math.pow(2,-10*(t-=1))*Math.sin((t*i-r)*(2*Math.PI)/a)*.5+e+n},InBack:function(t,n,e,i,r){return null==r&&(r=1.70158),e*(t/=i)*t*((r+1)*t-r)+n},OutBack:function(t,n,e,i,r){return null==r&&(r=1.70158),e*((t=t/i-1)*t*((r+1)*t+r)+1)+n},InOutBack:function(t,n,e,i,r){return null==r&&(r=1.70158),(t/=i/2)<1?e/2*(t*t*((1+(r*=1.525))*t-r))+n:e/2*((t-=2)*t*((1+(r*=1.525))*t+r)+2)+n},InBounce:function(t,n,e,i){return e-this.OutBounce(i-t,0,e,i)+n},OutBounce:function(t,n,e,i){return(t/=i)<1/2.75?e*(7.5625*t*t)+n:t<2/2.75?e*(7.5625*(t-=1.5/2.75)*t+.75)+n:t<2.5/2.75?e*(7.5625*(t-=2.25/2.75)*t+.9375)+n:e*(7.5625*(t-=2.625/2.75)*t+.984375)+n},InOutBounce:function(t,n,e,i){return t<i/2?.5*this.InBounce(2*t,0,e,i)+n:.5*this.OutBounce(2*t-i,0,e,i)+.5*e+n}}}.Run(t)};
window.__Animations = Object.assign(window.__Animations || {},
    {
        "224282":{"Line":[{"Path":"M212.1,99.5c-10,13.6-24.9,27-41.7,24.9c-4.6,6.3-9.6,15.2-15.2,25.4l-13,4.1c11-21.4,25.7-45.2,41.5-63.2c-6.8,4.4-18,14-27.8,24.1c-8.8-18.4,0.5-35.4,13.9-48.4c-0.4,6.1,2.3,11.7,4.4,14.6c-0.3-5.1,0.2-14.3,4-22.2c7.5-6.3,14.1-10.9,21.7-14.8c-1.2,4.5-0.2,9.8,1.3,13.2c0.6-4.6,3.4-13.4,6.6-17c9.5-6,23.5-10.9,38.4-10.7c-1.7,9.2-6.5,24.1-13,33.3c-5.3,3.4-12.2,5.3-17.8,6.3c4.6,1.3,9.8,1.7,14.2,1.3c-3.3,6.8-6.6,13.1-11.6,20.7c-6.9,3.8-15.7,5.5-21.7,5.9C200.4,99.2,208.1,100.5,212.1,99.5z M190.3,182.8c-0.4,0.3-94.6,59.7-94.6,59.7v0c-14.7,8.7-32.1,5.3-42.9-5.5c-15.6-15.6-12.9-42,5.9-54.1l10.8,13.8c-16.3,8.7-10,33.3,8.3,33.3c14.5,0,22.9-16.7,14.1-28.3c0,0-58.6-74.9-73.2-93.2C3.5,89.4,8.9,63.7,29.9,53.7l82.6-42.3l0,0c15.3-6.8,33.6-1.2,42.3,13.6c8.5,14.4,4.9,33.4-9,43.7l-81.6,46.1L53.3,101c16.3-8.7,9.9-33.3-8.3-33.3c-12.4,0-24.6,14.9-12.7,30.1c14.3,18.2,72.2,92,72.2,92c5.2,6.2,8,13.7,8.2,21.4c0,0,57.8-36.5,66.8-42.2c9.2-5.9,10.9-17,4.1-24.9c0,0-1.7-2-4.3-5.3c6-0.7,11.9-2.7,17.7-5.9C211.9,151.1,205,173.1,190.3,182.8z M63.9,55.8C74,62.2,80.4,73.6,80.1,86.2l53.8-30.5c8.4-4.8,9.8-14.4,6.1-21.4c-4.2-8.1-13.6-10.2-20.7-6.9L63.9,55.8z M123.6,159.5c2.6-5.1,7-14,11.4-22.2l-36,21.1l7.9,10.9L123.6,159.5z M82.3,136.4l7.9,10.9l52.5-30.8l-8.3-10.7L82.3,136.4z","Duration":0,"Width":"3","Color":"#000000"}],"Box":{"Width":"256","Height":"256"},"Config":{"Width":"3","Opacity":1,"Sequential":true,"Color":"#000000","Animate":"Linear","Reverse":true, "Display": false}},
        "88646":{"Line":[{"Path":"M224.5,246H31.5c-11.8,0-21.5-9.6-21.5-21.5V31.5C10,19.6,19.6,10,31.5,10h193.1c11.8,0,21.5,9.6,21.5,21.5v193.1C246,236.4,236.4,246,224.5,246z M52.9,31.5H31.5v21.5h21.5V31.5z M52.9,63.6H31.5v21.5h21.5V63.6z M52.9,95.8H31.5v21.5h21.5V95.8z M52.9,138.7H31.5v21.5h21.5V138.7z M52.9,170.9H31.5v21.5h21.5V170.9z M52.9,203.1H31.5v21.5h21.5V203.1z M192.4,31.5H63.6v193.1h128.7V31.5z M224.5,31.5h-21.5v21.5h21.5V31.5z M224.5,63.6h-21.5v21.5h21.5V63.6z M224.5,95.8h-21.5v21.5h21.5V95.8z M224.5,138.7h-21.5v21.5h21.5V138.7z M224.5,170.9h-21.5v21.5h21.5V170.9z M224.5,203.1h-21.5v21.5h21.5V203.1z M117.3,95.8c10.7,0,42.9,21.5,42.9,32.2c0,10.7-32.2,32.2-42.9,32.2c-10.7,0-10.7-10.7-10.7-10.7v-42.9C106.6,106.5,106.5,95.8,117.3,95.8L117.3,95.8z","Duration":0,"Width":"3","Color":"#000000"}],"Box":{"Width":"256","Height":"256"},"Config":{"Width":"3","Opacity":1,"Sequential":true,"Color":"#000000","Animate":"Linear","Reverse":true, "Display": false}},
        "459492":{"Line":[{"Path":"M106.2,10.1C90.3,11.9,75.8,17,62.4,25.9c-7.5,4.9-20,17.5-25.3,25.4c-8.2,12.3-13.8,26.3-16,39.5c-1.4,9-1,25.6,1,34.1c4.7,20.3,12.3,34.1,26.9,48.6l8.4,8.3l-0.2,29c-0.1,20.6,0,29.3,0.5,30.3c0.4,0.7,1.5,2,2.5,2.9l1.8,1.6l48,0.2c53,0.2,51.2,0.3,53.8-3.9c1.2-1.9,1.3-3.2,1.3-12.4v-10.2h7.7c23.6,0,35.8-11.4,36.9-34.2l0.4-7.3h9.3c10.6,0,13-0.7,15.1-4c0.7-1.2,1.3-3.1,1.3-4.2c0-1.1-5.3-15.4-11.7-31.7l-11.7-29.7v-5.9c0-15.2-4.3-30.9-12.3-44.2c-14.9-25-39.1-41.5-68.5-46.7C126.2,10.3,110.8,9.7,106.2,10.1z M129.8,27c16.2,2.9,30.7,10.3,42.5,21.7c16.5,15.9,24.4,34.4,24.4,57.3v5.8l9.5,24.1c5.3,13.3,9.7,24.7,9.9,25.3c0.3,1.1-0.5,1.2-8.6,1.2h-8.9l-2.2,2.2l-2.2,2.2v8.6c-0.1,14.3-1.4,20.1-5.6,24.1c-3.7,3.6-5.8,4-20.8,4.3l-13.8,0.4l-2.1,2.1l-2.1,2.1l-0.3,10.9l-0.3,10.8l-38.1,0.2l-38.2,0.1V203c0-19.8-0.2-28-0.8-29.3c-0.4-0.9-2.5-2.9-4.7-4.5c-5.6-4-14.1-13.1-18.4-19.7c-4.7-7.3-8.9-17.1-11.1-26.3c-1.5-6.4-1.7-8.6-1.7-18.4c0-9.8,0.2-11.7,1.7-17.3c3.4-12.5,8.2-22.4,15.8-32.1C71.7,32.3,100,21.7,129.8,27z","Duration":0,"Width":"3","Color":"#000000"},{"Path":"M107.8,47.2c-13,2.5-24.8,11-30.4,22.2c-3.6,7.1-4.9,13.6-4.5,21.2c0.5,7.4,2.3,12.3,8.1,21.9c4,6.6,5.8,11.4,5.5,14.9c-0.1,0.5-0.3,6-0.5,12.1c-0.5,14.9,0.5,18,6.4,21.2c2.7,1.4,3.4,1.4,21.2,1.4c10.2,0,19.6-0.3,21-0.5c3-0.7,6.8-3.9,8-6.8c0.7-1.7,0.9-5.6,0.8-16.9c-0.1-8.3,0.2-15.6,0.5-16.8c0.4-1.1,2.7-5.4,5.1-9.5c6.1-10,7.7-15,7.6-23.8c-0.1-5.6-0.4-7.7-1.8-12c-2.3-6.8-5.5-11.8-10.4-16.7c-8-8-16.6-11.6-28-11.9C112.7,47,108.7,47,107.8,47.2z M126.1,64.7c9.6,4.5,14.8,12.8,14.8,23.7c0,5.2-1,8.1-5.2,14.8c-4.2,6.6-5.9,10.2-6.8,13.6l-0.7,2.9l-13.3,0.1l-13.2,0.2l-1.4-4.4c-0.7-2.4-3.3-7.5-5.6-11.4c-5.6-9.3-6.7-12.7-5.7-19.3c1.6-10.8,8.4-18.8,18.4-21.6C112.9,61.8,121.1,62.3,126.1,64.7z M128,140.9v5.2H115c-12.9,0-12.9,0-13.3-1.5c-0.5-1.9-0.5-7.9,0.1-8.4c0.2-0.3,6.2-0.5,13.3-0.5H128L128,140.9L128,140.9z","Duration":0,"Width":"3","Color":"#000000"}],"Box":{"Width":"256","Height":"256"},"Config":{"Width":"3","Opacity":1,"Sequential":true,"Color":"#000000","Animate":"Linear","Reverse":true, "Display": false}}
    }
)   
            


// window.OnlineWebFonts_Animations=window.OnlineWebFonts_Animations||function(t){return"object"!=typeof t?this:{Config:{},Index:{Key:"www.onlinewebfonts.com",Id:null,Data:{Config:{Width:3,Opacity:1,StrokeDot:!0,Sequential:!0,Display:!0,Reverse:!1,Color:"#000000",Animate:"Linear"}},Svg:{},Path:[],Div:null,An:null,Dom:null,Pause:!1,Complete:null,Status:null},Run:function(t){this.Config=this.Index;var n=this.Config,e=n.Data;for(var i in e.Config)null!=t.Data.Config[i]&&(e.Config[i]=t.Data.Config[i]);return n.Id=t.Id,n.Data.Line=t.Data.Line,n.Data.Box=t.Data.Box,"function"==typeof t.Complete&&(n.Complete=t.Complete),"function"==typeof t.Status&&(n.Status=t.Status),this.Append().PathAppend(),this},Play:function(){var t=this;return t.Stop(),t.Config.An=requestAnimationFrame((function(n){t.Update(n)})),this},Pause:function(){return this.Config.Pause||(this.Config.Pause=!0,cancelAnimationFrame(this.Config.An)),this},Resume:function(){var t=this;return t.Config.Pause&&(t.Config.Pause=!1,requestAnimationFrame((function(n){t.ResumeUpdate(n)}))),this},Stop:function(){return this.Config.Div.innerHTML="",this.Append().PathAppend(),cancelAnimationFrame(this.Config.An),this},ResumeUpdate:function(t){var n=this,e=n.Config.Svg.Time.Data;e.Start=t-e.Elapsed,requestAnimationFrame((function(t){n.Update(t)}))},Update:function(t){var n=this,e=n.Config,i=e.Data,r=e.Svg.Time.Data;if(0==r.Start&&(r.Start=t),r.Elapsed=t-r.Start,r.Progress=n.Progress(r.Total,r.Start,r.Elapsed,i.Config.Animate),n.UpdatePath(),r.Progress<1){if(null!==e.Status){var a=Math.round(100*r.Progress);e.Status(99==a?100:a,e.Id)}n.Config.An=requestAnimationFrame((function(t){n.Update(t)}))}else null!==e.Complete&&e.Complete()},UpdatePath:function(){for(var t=this.Config.Svg.Time.Path,n=0;n<this.Config.Dom.length;n++){var e=this.PathElapsed(n);t[n].Progress=this.Progress(1,0,e,this.Config.Data.Config.Animate),this.SetLine(n)}},SetLine:function(t){var n=this.Config.Svg,e=n.Time.Path,i=this.Config.Dom,r=e[t].Progress*n.Path.Length[t];if(this.Config.Data.Config.Reverse)var a=-n.Path.Length[t]+r;else a=n.Path.Length[t]-r;i[t].style.strokeDashoffset=a},PathElapsed:function(t){var n,e=this.Config.Svg.Time,i=e.Path[t];return e.Data.Progress>i.StartPro&&e.Data.Progress<i.StartPro+i.Duration?n=(e.Data.Progress-i.StartPro)/i.Duration:e.Data.Progress>=i.StartPro+i.Duration?n=1:e.Data.Progress<=i.StartPro&&(n=0),n},Progress:function(t,n,e,i){var r;return e>0&&e<t?r=i?this.Ease[i](e,0,1,t):e/t:e>=t?r=1:e<=n&&(r=0),r},PathAppend:function(){var t=this.Config,n=t.Data,e=t.Svg.Time;e.Path=[];var i=n.Config.Reverse?e.Data.Total:0;for(var r in n.Line){var a=parseInt(n.Line[r].Duration),o=a/e.Data.Total;n.Config.Reverse?i-=a:i=n.Config.Sequential?e.Data.Delay:0;var u=i/e.Data.Total;e.Data.Delay+=a,e.Path[r]={Start:i,Duration:o,StartPro:u}}},Append:function(){var t=this.Config,n=t.Data,e=t.Svg,i=this.SVGElement();e.Path={},e.Time={},e.Time.Data={Start:0,Elapsed:0,Total:0,Duration:0,Progress:0,Delay:0},e.Path.Length=[];var r=0;for(var a in n.Line){var o={"fill-opacity":"0","stroke-linecap":n.Config.StrokeDot?"round":"butt","stroke-linejoin":"round",stroke:n.Line[a].Color?n.Line[a].Color:n.Config.Color,"stroke-opacity":n.Config.StrokeDot?n.Config.Opacity:"0","stroke-width":n.Line[a].Width?n.Line[a].Width:n.Config.Width,d:n.Line[a].Path},u=document.createElementNS("http://www.w3.org/2000/svg","path");for(var s in o)u.setAttribute(s,o[s]);var f=Math.ceil(u.getTotalLength());e.Path.Length[a]=f,u.setAttribute("style","stroke-dasharray:"+f+","+f+";stroke-dashoffset:"+(n.Config.Display?"0":f)+";"),i.appendChild(u),t.Path.push(u),0==n.Line[a].Duration&&(n.Line[a].Duration=this.GetPathDuration(n.Line[a].Path)),n.Config.Sequential?r+=parseInt(n.Line[a].Duration):parseInt(n.Line[a].Duration)>r&&(r=parseInt(n.Line[a].Duration))}return e.Time.Data.Total=r,t.Div=document.querySelector(t.Id),t.Div.appendChild(i),t.Dom=t.Div.children[0].childNodes,this},GetPathDuration:function(t){var n=document.createElementNS("http://www.w3.org/2000/svg","path");return n.setAttribute("d",t),Math.ceil(n.getTotalLength())},SVGElement:function(t){var n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("xmlns","http://www.w3.org/2000/svg");var e=this.Config.Data.Box.Width,i=this.Config.Data.Box.Height;return n.setAttribute("viewBox","0 0 "+e+" "+i),n},Ease:{Linear:function(t,n,e,i){return e*t/i+n},InQuad:function(t,n,e,i){return e*(t/=i)*t+n},OutQuad:function(t,n,e,i){return-e*(t/=i)*(t-2)+n},InOutQuad:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t+n:-e/2*(--t*(t-2)-1)+n},InCubic:function(t,n,e,i){return e*(t/=i)*t*t+n},OutCubic:function(t,n,e,i){return e*((t=t/i-1)*t*t+1)+n},InOutCubic:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t*t+n:e/2*((t-=2)*t*t+2)+n},InQuart:function(t,n,e,i){return e*(t/=i)*t*t*t+n},OutQuart:function(t,n,e,i){return-e*((t=t/i-1)*t*t*t-1)+n},InOutQuart:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t*t*t+n:-e/2*((t-=2)*t*t*t-2)+n},InQuint:function(t,n,e,i){return e*(t/=i)*t*t*t*t+n},OutQuint:function(t,n,e,i){return e*((t=t/i-1)*t*t*t*t+1)+n},InOutQuint:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t*t*t*t+n:e/2*((t-=2)*t*t*t*t+2)+n},InSine:function(t,n,e,i){return-e*Math.cos(t/i*(Math.PI/2))+e+n},OutSine:function(t,n,e,i){return e*Math.sin(t/i*(Math.PI/2))+n},InOutSine:function(t,n,e,i){return-e/2*(Math.cos(Math.PI*t/i)-1)+n},InExpo:function(t,n,e,i){return 0==t?n:e*Math.pow(2,10*(t/i-1))+n},OutExpo:function(t,n,e,i){return t==i?n+e:e*(1-Math.pow(2,-10*t/i))+n},InOutExpo:function(t,n,e,i){return 0==t?n:t==i?n+e:(t/=i/2)<1?e/2*Math.pow(2,10*(t-1))+n:e/2*(2-Math.pow(2,-10*--t))+n},InCirc:function(t,n,e,i){return-e*(Math.sqrt(1-(t/=i)*t)-1)+n},OutCirc:function(t,n,e,i){return e*Math.sqrt(1-(t=t/i-1)*t)+n},InOutCirc:function(t,n,e,i){return(t/=i/2)<1?-e/2*(Math.sqrt(1-t*t)-1)+n:e/2*(Math.sqrt(1-(t-=2)*t)+1)+n},InElastic:function(t,n,e,i){var r=1.70158,a=0,o=e;if(0==t)return n;if(1==(t/=i))return n+e;if(a||(a=.3*i),o<Math.abs(e)){o=e;r=a/4}else r=a/(2*Math.PI)*Math.asin(e/o);return-o*Math.pow(2,10*(t-=1))*Math.sin((t*i-r)*(2*Math.PI)/a)+n},OutElastic:function(t,n,e,i){var r=1.70158,a=0,o=e;if(0==t)return n;if(1==(t/=i))return n+e;if(a||(a=.3*i),o<Math.abs(e)){o=e;r=a/4}else r=a/(2*Math.PI)*Math.asin(e/o);return o*Math.pow(2,-10*t)*Math.sin((t*i-r)*(2*Math.PI)/a)+e+n},InOutElastic:function(t,n,e,i){var r=1.70158,a=0,o=e;if(0==t)return n;if(2==(t/=i/2))return n+e;if(a||(a=i*(.3*1.5)),o<Math.abs(e)){o=e;r=a/4}else r=a/(2*Math.PI)*Math.asin(e/o);return t<1?o*Math.pow(2,10*(t-=1))*Math.sin((t*i-r)*(2*Math.PI)/a)*-.5+n:o*Math.pow(2,-10*(t-=1))*Math.sin((t*i-r)*(2*Math.PI)/a)*.5+e+n},InBack:function(t,n,e,i,r){return null==r&&(r=1.70158),e*(t/=i)*t*((r+1)*t-r)+n},OutBack:function(t,n,e,i,r){return null==r&&(r=1.70158),e*((t=t/i-1)*t*((r+1)*t+r)+1)+n},InOutBack:function(t,n,e,i,r){return null==r&&(r=1.70158),(t/=i/2)<1?e/2*(t*t*((1+(r*=1.525))*t-r))+n:e/2*((t-=2)*t*((1+(r*=1.525))*t+r)+2)+n},InBounce:function(t,n,e,i){return e-this.OutBounce(i-t,0,e,i)+n},OutBounce:function(t,n,e,i){return(t/=i)<1/2.75?e*(7.5625*t*t)+n:t<2/2.75?e*(7.5625*(t-=1.5/2.75)*t+.75)+n:t<2.5/2.75?e*(7.5625*(t-=2.25/2.75)*t+.9375)+n:e*(7.5625*(t-=2.625/2.75)*t+.984375)+n},InOutBounce:function(t,n,e,i){return t<i/2?.5*this.InBounce(2*t,0,e,i)+n:.5*this.OutBounce(2*t-i,0,e,i)+.5*e+n}}}.Run(t)};
// window.__Animations = Object.assign(window.__Animations || {},{"88646":{"Line":[{"Path":"M224.5,246H31.5c-11.8,0-21.5-9.6-21.5-21.5V31.5C10,19.6,19.6,10,31.5,10h193.1c11.8,0,21.5,9.6,21.5,21.5v193.1C246,236.4,236.4,246,224.5,246z M52.9,31.5H31.5v21.5h21.5V31.5z M52.9,63.6H31.5v21.5h21.5V63.6z M52.9,95.8H31.5v21.5h21.5V95.8z M52.9,138.7H31.5v21.5h21.5V138.7z M52.9,170.9H31.5v21.5h21.5V170.9z M52.9,203.1H31.5v21.5h21.5V203.1z M192.4,31.5H63.6v193.1h128.7V31.5z M224.5,31.5h-21.5v21.5h21.5V31.5z M224.5,63.6h-21.5v21.5h21.5V63.6z M224.5,95.8h-21.5v21.5h21.5V95.8z M224.5,138.7h-21.5v21.5h21.5V138.7z M224.5,170.9h-21.5v21.5h21.5V170.9z M224.5,203.1h-21.5v21.5h21.5V203.1z M117.3,95.8c10.7,0,42.9,21.5,42.9,32.2c0,10.7-32.2,32.2-42.9,32.2c-10.7,0-10.7-10.7-10.7-10.7v-42.9C106.6,106.5,106.5,95.8,117.3,95.8L117.3,95.8z","Duration":0,"Width":"3","Color":"#000000"}],"Box":{"Width":"256","Height":"256"},"Config":{"Width":"3","Opacity":1,"Sequential":true,"Color":"#000000","Animate":"Linear","Reverse":false}}});
// window.OnlineWebFonts_Animations=window.OnlineWebFonts_Animations||function(t){return"object"!=typeof t?this:{Config:{},Index:{Key:"www.onlinewebfonts.com",Id:null,Data:{Config:{Width:3,Opacity:1,StrokeDot:!0,Sequential:!0,Display:!0,Reverse:!1,Color:"#000000",Animate:"Linear"}},Svg:{},Path:[],Div:null,An:null,Dom:null,Pause:!1,Complete:null,Status:null},Run:function(t){this.Config=this.Index;var n=this.Config,e=n.Data;for(var i in e.Config)null!=t.Data.Config[i]&&(e.Config[i]=t.Data.Config[i]);return n.Id=t.Id,n.Data.Line=t.Data.Line,n.Data.Box=t.Data.Box,"function"==typeof t.Complete&&(n.Complete=t.Complete),"function"==typeof t.Status&&(n.Status=t.Status),this.Append().PathAppend(),this},Play:function(){var t=this;return t.Stop(),t.Config.An=requestAnimationFrame((function(n){t.Update(n)})),this},Pause:function(){return this.Config.Pause||(this.Config.Pause=!0,cancelAnimationFrame(this.Config.An)),this},Resume:function(){var t=this;return t.Config.Pause&&(t.Config.Pause=!1,requestAnimationFrame((function(n){t.ResumeUpdate(n)}))),this},Stop:function(){return this.Config.Div.innerHTML="",this.Append().PathAppend(),cancelAnimationFrame(this.Config.An),this},ResumeUpdate:function(t){var n=this,e=n.Config.Svg.Time.Data;e.Start=t-e.Elapsed,requestAnimationFrame((function(t){n.Update(t)}))},Update:function(t){var n=this,e=n.Config,i=e.Data,r=e.Svg.Time.Data;if(0==r.Start&&(r.Start=t),r.Elapsed=t-r.Start,r.Progress=n.Progress(r.Total,r.Start,r.Elapsed,i.Config.Animate),n.UpdatePath(),r.Progress<1){if(null!==e.Status){var a=Math.round(100*r.Progress);e.Status(99==a?100:a,e.Id)}n.Config.An=requestAnimationFrame((function(t){n.Update(t)}))}else null!==e.Complete&&e.Complete()},UpdatePath:function(){for(var t=this.Config.Svg.Time.Path,n=0;n<this.Config.Dom.length;n++){var e=this.PathElapsed(n);t[n].Progress=this.Progress(1,0,e,this.Config.Data.Config.Animate),this.SetLine(n)}},SetLine:function(t){var n=this.Config.Svg,e=n.Time.Path,i=this.Config.Dom,r=e[t].Progress*n.Path.Length[t];if(this.Config.Data.Config.Reverse)var a=-n.Path.Length[t]+r;else a=n.Path.Length[t]-r;i[t].style.strokeDashoffset=a},PathElapsed:function(t){var n,e=this.Config.Svg.Time,i=e.Path[t];return e.Data.Progress>i.StartPro&&e.Data.Progress<i.StartPro+i.Duration?n=(e.Data.Progress-i.StartPro)/i.Duration:e.Data.Progress>=i.StartPro+i.Duration?n=1:e.Data.Progress<=i.StartPro&&(n=0),n},Progress:function(t,n,e,i){var r;return e>0&&e<t?r=i?this.Ease[i](e,0,1,t):e/t:e>=t?r=1:e<=n&&(r=0),r},PathAppend:function(){var t=this.Config,n=t.Data,e=t.Svg.Time;e.Path=[];var i=n.Config.Reverse?e.Data.Total:0;for(var r in n.Line){var a=parseInt(n.Line[r].Duration),o=a/e.Data.Total;n.Config.Reverse?i-=a:i=n.Config.Sequential?e.Data.Delay:0;var u=i/e.Data.Total;e.Data.Delay+=a,e.Path[r]={Start:i,Duration:o,StartPro:u}}},Append:function(){var t=this.Config,n=t.Data,e=t.Svg,i=this.SVGElement();e.Path={},e.Time={},e.Time.Data={Start:0,Elapsed:0,Total:0,Duration:0,Progress:0,Delay:0},e.Path.Length=[];var r=0;for(var a in n.Line){var o={"fill-opacity":"0","stroke-linecap":n.Config.StrokeDot?"round":"butt","stroke-linejoin":"round",stroke:n.Line[a].Color?n.Line[a].Color:n.Config.Color,"stroke-opacity":n.Config.StrokeDot?n.Config.Opacity:"0","stroke-width":n.Line[a].Width?n.Line[a].Width:n.Config.Width,d:n.Line[a].Path},u=document.createElementNS("http://www.w3.org/2000/svg","path");for(var s in o)u.setAttribute(s,o[s]);var f=Math.ceil(u.getTotalLength());e.Path.Length[a]=f,u.setAttribute("style","stroke-dasharray:"+f+","+f+";stroke-dashoffset:"+(n.Config.Display?"0":f)+";"),i.appendChild(u),t.Path.push(u),0==n.Line[a].Duration&&(n.Line[a].Duration=this.GetPathDuration(n.Line[a].Path)),n.Config.Sequential?r+=parseInt(n.Line[a].Duration):parseInt(n.Line[a].Duration)>r&&(r=parseInt(n.Line[a].Duration))}return e.Time.Data.Total=r,t.Div=document.querySelector(t.Id),t.Div.appendChild(i),t.Dom=t.Div.children[0].childNodes,this},GetPathDuration:function(t){var n=document.createElementNS("http://www.w3.org/2000/svg","path");return n.setAttribute("d",t),Math.ceil(n.getTotalLength())},SVGElement:function(t){var n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("xmlns","http://www.w3.org/2000/svg");var e=this.Config.Data.Box.Width,i=this.Config.Data.Box.Height;return n.setAttribute("viewBox","0 0 "+e+" "+i),n},Ease:{Linear:function(t,n,e,i){return e*t/i+n},InQuad:function(t,n,e,i){return e*(t/=i)*t+n},OutQuad:function(t,n,e,i){return-e*(t/=i)*(t-2)+n},InOutQuad:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t+n:-e/2*(--t*(t-2)-1)+n},InCubic:function(t,n,e,i){return e*(t/=i)*t*t+n},OutCubic:function(t,n,e,i){return e*((t=t/i-1)*t*t+1)+n},InOutCubic:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t*t+n:e/2*((t-=2)*t*t+2)+n},InQuart:function(t,n,e,i){return e*(t/=i)*t*t*t+n},OutQuart:function(t,n,e,i){return-e*((t=t/i-1)*t*t*t-1)+n},InOutQuart:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t*t*t+n:-e/2*((t-=2)*t*t*t-2)+n},InQuint:function(t,n,e,i){return e*(t/=i)*t*t*t*t+n},OutQuint:function(t,n,e,i){return e*((t=t/i-1)*t*t*t*t+1)+n},InOutQuint:function(t,n,e,i){return(t/=i/2)<1?e/2*t*t*t*t*t+n:e/2*((t-=2)*t*t*t*t+2)+n},InSine:function(t,n,e,i){return-e*Math.cos(t/i*(Math.PI/2))+e+n},OutSine:function(t,n,e,i){return e*Math.sin(t/i*(Math.PI/2))+n},InOutSine:function(t,n,e,i){return-e/2*(Math.cos(Math.PI*t/i)-1)+n},InExpo:function(t,n,e,i){return 0==t?n:e*Math.pow(2,10*(t/i-1))+n},OutExpo:function(t,n,e,i){return t==i?n+e:e*(1-Math.pow(2,-10*t/i))+n},InOutExpo:function(t,n,e,i){return 0==t?n:t==i?n+e:(t/=i/2)<1?e/2*Math.pow(2,10*(t-1))+n:e/2*(2-Math.pow(2,-10*--t))+n},InCirc:function(t,n,e,i){return-e*(Math.sqrt(1-(t/=i)*t)-1)+n},OutCirc:function(t,n,e,i){return e*Math.sqrt(1-(t=t/i-1)*t)+n},InOutCirc:function(t,n,e,i){return(t/=i/2)<1?-e/2*(Math.sqrt(1-t*t)-1)+n:e/2*(Math.sqrt(1-(t-=2)*t)+1)+n},InElastic:function(t,n,e,i){var r=1.70158,a=0,o=e;if(0==t)return n;if(1==(t/=i))return n+e;if(a||(a=.3*i),o<Math.abs(e)){o=e;r=a/4}else r=a/(2*Math.PI)*Math.asin(e/o);return-o*Math.pow(2,10*(t-=1))*Math.sin((t*i-r)*(2*Math.PI)/a)+n},OutElastic:function(t,n,e,i){var r=1.70158,a=0,o=e;if(0==t)return n;if(1==(t/=i))return n+e;if(a||(a=.3*i),o<Math.abs(e)){o=e;r=a/4}else r=a/(2*Math.PI)*Math.asin(e/o);return o*Math.pow(2,-10*t)*Math.sin((t*i-r)*(2*Math.PI)/a)+e+n},InOutElastic:function(t,n,e,i){var r=1.70158,a=0,o=e;if(0==t)return n;if(2==(t/=i/2))return n+e;if(a||(a=i*(.3*1.5)),o<Math.abs(e)){o=e;r=a/4}else r=a/(2*Math.PI)*Math.asin(e/o);return t<1?o*Math.pow(2,10*(t-=1))*Math.sin((t*i-r)*(2*Math.PI)/a)*-.5+n:o*Math.pow(2,-10*(t-=1))*Math.sin((t*i-r)*(2*Math.PI)/a)*.5+e+n},InBack:function(t,n,e,i,r){return null==r&&(r=1.70158),e*(t/=i)*t*((r+1)*t-r)+n},OutBack:function(t,n,e,i,r){return null==r&&(r=1.70158),e*((t=t/i-1)*t*((r+1)*t+r)+1)+n},InOutBack:function(t,n,e,i,r){return null==r&&(r=1.70158),(t/=i/2)<1?e/2*(t*t*((1+(r*=1.525))*t-r))+n:e/2*((t-=2)*t*((1+(r*=1.525))*t+r)+2)+n},InBounce:function(t,n,e,i){return e-this.OutBounce(i-t,0,e,i)+n},OutBounce:function(t,n,e,i){return(t/=i)<1/2.75?e*(7.5625*t*t)+n:t<2/2.75?e*(7.5625*(t-=1.5/2.75)*t+.75)+n:t<2.5/2.75?e*(7.5625*(t-=2.25/2.75)*t+.9375)+n:e*(7.5625*(t-=2.625/2.75)*t+.984375)+n},InOutBounce:function(t,n,e,i){return t<i/2?.5*this.InBounce(2*t,0,e,i)+n:.5*this.OutBounce(2*t-i,0,e,i)+.5*e+n}}}.Run(t)};
// window.__Animations = Object.assign(window.__Animations || {},{"459492":{"Line":[{"Path":"M106.2,10.1C90.3,11.9,75.8,17,62.4,25.9c-7.5,4.9-20,17.5-25.3,25.4c-8.2,12.3-13.8,26.3-16,39.5c-1.4,9-1,25.6,1,34.1c4.7,20.3,12.3,34.1,26.9,48.6l8.4,8.3l-0.2,29c-0.1,20.6,0,29.3,0.5,30.3c0.4,0.7,1.5,2,2.5,2.9l1.8,1.6l48,0.2c53,0.2,51.2,0.3,53.8-3.9c1.2-1.9,1.3-3.2,1.3-12.4v-10.2h7.7c23.6,0,35.8-11.4,36.9-34.2l0.4-7.3h9.3c10.6,0,13-0.7,15.1-4c0.7-1.2,1.3-3.1,1.3-4.2c0-1.1-5.3-15.4-11.7-31.7l-11.7-29.7v-5.9c0-15.2-4.3-30.9-12.3-44.2c-14.9-25-39.1-41.5-68.5-46.7C126.2,10.3,110.8,9.7,106.2,10.1z M129.8,27c16.2,2.9,30.7,10.3,42.5,21.7c16.5,15.9,24.4,34.4,24.4,57.3v5.8l9.5,24.1c5.3,13.3,9.7,24.7,9.9,25.3c0.3,1.1-0.5,1.2-8.6,1.2h-8.9l-2.2,2.2l-2.2,2.2v8.6c-0.1,14.3-1.4,20.1-5.6,24.1c-3.7,3.6-5.8,4-20.8,4.3l-13.8,0.4l-2.1,2.1l-2.1,2.1l-0.3,10.9l-0.3,10.8l-38.1,0.2l-38.2,0.1V203c0-19.8-0.2-28-0.8-29.3c-0.4-0.9-2.5-2.9-4.7-4.5c-5.6-4-14.1-13.1-18.4-19.7c-4.7-7.3-8.9-17.1-11.1-26.3c-1.5-6.4-1.7-8.6-1.7-18.4c0-9.8,0.2-11.7,1.7-17.3c3.4-12.5,8.2-22.4,15.8-32.1C71.7,32.3,100,21.7,129.8,27z","Duration":0,"Width":"3","Color":"#000000"},{"Path":"M107.8,47.2c-13,2.5-24.8,11-30.4,22.2c-3.6,7.1-4.9,13.6-4.5,21.2c0.5,7.4,2.3,12.3,8.1,21.9c4,6.6,5.8,11.4,5.5,14.9c-0.1,0.5-0.3,6-0.5,12.1c-0.5,14.9,0.5,18,6.4,21.2c2.7,1.4,3.4,1.4,21.2,1.4c10.2,0,19.6-0.3,21-0.5c3-0.7,6.8-3.9,8-6.8c0.7-1.7,0.9-5.6,0.8-16.9c-0.1-8.3,0.2-15.6,0.5-16.8c0.4-1.1,2.7-5.4,5.1-9.5c6.1-10,7.7-15,7.6-23.8c-0.1-5.6-0.4-7.7-1.8-12c-2.3-6.8-5.5-11.8-10.4-16.7c-8-8-16.6-11.6-28-11.9C112.7,47,108.7,47,107.8,47.2z M126.1,64.7c9.6,4.5,14.8,12.8,14.8,23.7c0,5.2-1,8.1-5.2,14.8c-4.2,6.6-5.9,10.2-6.8,13.6l-0.7,2.9l-13.3,0.1l-13.2,0.2l-1.4-4.4c-0.7-2.4-3.3-7.5-5.6-11.4c-5.6-9.3-6.7-12.7-5.7-19.3c1.6-10.8,8.4-18.8,18.4-21.6C112.9,61.8,121.1,62.3,126.1,64.7z M128,140.9v5.2H115c-12.9,0-12.9,0-13.3-1.5c-0.5-1.9-0.5-7.9,0.1-8.4c0.2-0.3,6.2-0.5,13.3-0.5H128L128,140.9L128,140.9z","Duration":0,"Width":"3","Color":"#000000"}],"Box":{"Width":"256","Height":"256"},"Config":{"Width":"3","Opacity":1,"Sequential":true,"Color":"#000000","Animate":"Linear","Reverse":false}}});



const observerOptions = {
    root: null,     
    threshold: 0.8     
};

const scriptAnim = OnlineWebFonts_Com({
    Id: '.script',
    Data: __Animations['224282']
});

const videoAnim = OnlineWebFonts_Com({
    Id: '.pVideo',
    Data: __Animations['88646']
});

const ideaAnim = OnlineWebFonts_Com({
    Id: '.pIdea',
    Data: __Animations['459492']
});



const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.matches('.script')) {
                scriptAnim.Play();
            } else if (entry.target.matches('.pVideo')) {
                videoAnim.Play();
            } else if (entry.target.matches('.pIdea')) {
                ideaAnim.Play();
            }
            else if(entry.target.matches(".instagram")){
                instagram.style.opacity=1;
            }
            else if(entry.target.matches(".youtube")){
                youtube.style.opacity=1;
            }
            else if(entry.target.matches(".twitter")){
                twitter.style.opacity=1;
            }

            // observer.unobserve(entry.target);
        }

    });
}, observerOptions);

// Observe each container
document.querySelectorAll('.script, .pVideo, .pIdea, .youtube, .twitter, .instagram').forEach(el => {
    observer.observe(el);
});


MarketingButton.addEventListener("mouseenter", function(){
    if (instagram) instagram.style.transform = "scale(1.5)";
    if (twitter)   twitter.style.transform   = "scale(1.5)";
    if (youtube)   youtube.style.transform   = "scale(1.5)";
    if (speaker)   speaker.style.transform   = "scale(1.4)";
});

MarketingButton.addEventListener("mouseleave", function(){
    if (instagram) instagram.style.transform = "scale(1)";
    if (twitter)   twitter.style.transform   = "scale(1)";
    if (youtube)   youtube.style.transform   = "scale(1)";
    if (speaker)   speaker.style.transform   = "scale(1)";
});


ProgrammingButton.addEventListener("mouseenter", function(){
    // computer.style.opacity = 0;
    computerTwo.style.opacity = 1;
})

ProgrammingButton.addEventListener("click", function(){
    // computer.style.opacity = 0;
    window.open("Programming.html");
})

ResearchButton.addEventListener("click", function(){
    // computer.style.opacity = 0;
    window.open("Researching.html");
})

MarketingButton.addEventListener("click", function(){
    // computer.style.opacity = 0;
    window.open("Marketing.html");
})

ProductionButton.addEventListener("click", function(){
    window.open("Production.html");
})

video.addEventListener("click", function(){
    window.open("https://www.youtube.com/@CapitalCodeSkyHigh");
})


// Update your button clicks
ProductionButton.addEventListener("click", function() {
  openBranch("Production.html");
});

ResearchButton.addEventListener("click", function() {
  openBranch("Researching.html");
});

MarketingButton.addEventListener("click", function() {
  openBranch("Marketing.html");
});

ProgrammingButton.addEventListener("click", function() {
  openBranch("Programming.html");
});

const btn = document.querySelector(".left-elements button")



btn.onclick = function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

aboutUs.onclick = function() {
    console.log("helo there");
    window.scrollTo({top: 4300, behavior: "smooth"});
}