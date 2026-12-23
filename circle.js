const PACK={"url":"https://zverevyou47-star.github.io/wardens-circle","online":true,"actors":"./actors.bin?v=8a19d27feb91","world":"./world.bin?v=8364d2989796","theme":"./northern.mp3?v=4192eb9f4e17","sfx":"./tabletop.mp3?v=85af065dc6b7","cues":{"click":[0,0.34],"piece":[0.46,0.67],"glimmer":[1.25,2.72],"tap":[4.09,0.55],"impact":[4.76,1.38],"heal":[6.26,3.8],"coin":[10.18,0.66],"arrow":[10.96,0.59],"sword":[11.67,0.71]}};
(()=>{var og=Object.create;var Md=Object.defineProperty;var lg=Object.getOwnPropertyDescriptor;var cg=Object.getOwnPropertyNames;var hg=Object.getPrototypeOf,ug=Object.prototype.hasOwnProperty;var dg=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var fg=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of cg(t))!ug.call(n,s)&&s!==e&&Md(n,s,{get:()=>t[s],enumerable:!(i=lg(t,s))||i.enumerable});return n};var pg=(n,t,e)=>(e=n!=null?og(hg(n)):{},fg(t||!n||!n.__esModule?Md(e,"default",{value:n,enumerable:!0}):e,n));var dm=dg((hm,um)=>{var cm=function(){var n=function(b,T){var w=236,A=17,y=b,_=e[T],S=null,g=0,M=null,C=[],L={},F=function(U,z){g=y*4+17,S=function(B){for(var Y=new Array(B),tt=0;tt<B;tt+=1){Y[tt]=new Array(B);for(var at=0;at<B;at+=1)Y[tt][at]=null}return Y}(g),V(0,0),V(g-7,0),V(0,g-7),lt(),Z(),ut(U,z),y>=7&&q(U),M==null&&(M=Rt(y,_,C)),pt(M,z)},V=function(U,z){for(var B=-1;B<=7;B+=1)if(!(U+B<=-1||g<=U+B))for(var Y=-1;Y<=7;Y+=1)z+Y<=-1||g<=z+Y||(0<=B&&B<=6&&(Y==0||Y==6)||0<=Y&&Y<=6&&(B==0||B==6)||2<=B&&B<=4&&2<=Y&&Y<=4?S[U+B][z+Y]=!0:S[U+B][z+Y]=!1)},j=function(){for(var U=0,z=0,B=0;B<8;B+=1){F(!0,B);var Y=s.getLostPoint(L);(B==0||U>Y)&&(U=Y,z=B)}return z},Z=function(){for(var U=8;U<g-8;U+=1)S[U][6]==null&&(S[U][6]=U%2==0);for(var z=8;z<g-8;z+=1)S[6][z]==null&&(S[6][z]=z%2==0)},lt=function(){for(var U=s.getPatternPosition(y),z=0;z<U.length;z+=1)for(var B=0;B<U.length;B+=1){var Y=U[z],tt=U[B];if(S[Y][tt]==null)for(var at=-2;at<=2;at+=1)for(var bt=-2;bt<=2;bt+=1)at==-2||at==2||bt==-2||bt==2||at==0&&bt==0?S[Y+at][tt+bt]=!0:S[Y+at][tt+bt]=!1}},q=function(U){for(var z=s.getBCHTypeNumber(y),B=0;B<18;B+=1){var Y=!U&&(z>>B&1)==1;S[Math.floor(B/3)][B%3+g-8-3]=Y}for(var B=0;B<18;B+=1){var Y=!U&&(z>>B&1)==1;S[B%3+g-8-3][Math.floor(B/3)]=Y}},ut=function(U,z){for(var B=_<<3|z,Y=s.getBCHTypeInfo(B),tt=0;tt<15;tt+=1){var at=!U&&(Y>>tt&1)==1;tt<6?S[tt][8]=at:tt<8?S[tt+1][8]=at:S[g-15+tt][8]=at}for(var tt=0;tt<15;tt+=1){var at=!U&&(Y>>tt&1)==1;tt<8?S[8][g-tt-1]=at:tt<9?S[8][15-tt-1+1]=at:S[8][15-tt-1]=at}S[g-8][8]=!U},pt=function(U,z){for(var B=-1,Y=g-1,tt=7,at=0,bt=s.getMaskFunction(z),xt=g-1;xt>0;xt-=2)for(xt==6&&(xt-=1);;){for(var It=0;It<2;It+=1)if(S[Y][xt-It]==null){var N=!1;at<U.length&&(N=(U[at]>>>tt&1)==1);var Ut=bt(Y,xt-It);Ut&&(N=!N),S[Y][xt-It]=N,tt-=1,tt==-1&&(at+=1,tt=7)}if(Y+=B,Y<0||g<=Y){Y-=B,B=-B;break}}},ot=function(U,z){for(var B=0,Y=0,tt=0,at=new Array(z.length),bt=new Array(z.length),xt=0;xt<z.length;xt+=1){var It=z[xt].dataCount,N=z[xt].totalCount-It;Y=Math.max(Y,It),tt=Math.max(tt,N),at[xt]=new Array(It);for(var Ut=0;Ut<at[xt].length;Ut+=1)at[xt][Ut]=255&U.getBuffer()[Ut+B];B+=It;var Gt=s.getErrorCorrectPolynomial(N),Vt=o(at[xt],Gt.getLength()-1),Ft=Vt.mod(Gt);bt[xt]=new Array(Gt.getLength()-1);for(var Ut=0;Ut<bt[xt].length;Ut+=1){var te=Ut+Ft.getLength()-bt[xt].length;bt[xt][Ut]=te>=0?Ft.getAt(te):0}}for(var Lt=0,Ut=0;Ut<z.length;Ut+=1)Lt+=z[Ut].totalCount;for(var D=new Array(Lt),R=0,Ut=0;Ut<Y;Ut+=1)for(var xt=0;xt<z.length;xt+=1)Ut<at[xt].length&&(D[R]=at[xt][Ut],R+=1);for(var Ut=0;Ut<tt;Ut+=1)for(var xt=0;xt<z.length;xt+=1)Ut<bt[xt].length&&(D[R]=bt[xt][Ut],R+=1);return D},Rt=function(U,z,B){for(var Y=a.getRSBlocks(U,z),tt=l(),at=0;at<B.length;at+=1){var bt=B[at];tt.put(bt.getMode(),4),tt.put(bt.getLength(),s.getLengthInBits(bt.getMode(),U)),bt.write(tt)}for(var xt=0,at=0;at<Y.length;at+=1)xt+=Y[at].dataCount;if(tt.getLengthInBits()>xt*8)throw"code length overflow. ("+tt.getLengthInBits()+">"+xt*8+")";for(tt.getLengthInBits()+4<=xt*8&&tt.put(0,4);tt.getLengthInBits()%8!=0;)tt.putBit(!1);for(;!(tt.getLengthInBits()>=xt*8||(tt.put(w,8),tt.getLengthInBits()>=xt*8));)tt.put(A,8);return ot(tt,Y)};L.addData=function(U,z){z=z||"Byte";var B=null;switch(z){case"Numeric":B=c(U);break;case"Alphanumeric":B=h(U);break;case"Byte":B=u(U);break;case"Kanji":B=d(U);break;default:throw"mode:"+z}C.push(B),M=null},L.isDark=function(U,z){if(U<0||g<=U||z<0||g<=z)throw U+","+z;return S[U][z]},L.getModuleCount=function(){return g},L.make=function(){if(y<1){for(var U=1;U<40;U++){for(var z=a.getRSBlocks(U,_),B=l(),Y=0;Y<C.length;Y++){var tt=C[Y];B.put(tt.getMode(),4),B.put(tt.getLength(),s.getLengthInBits(tt.getMode(),U)),tt.write(B)}for(var at=0,Y=0;Y<z.length;Y++)at+=z[Y].dataCount;if(B.getLengthInBits()<=at*8)break}y=U}F(!1,j())},L.createTableTag=function(U,z){U=U||2,z=typeof z>"u"?U*4:z;var B="";B+='<table style="',B+=" border-width: 0px; border-style: none;",B+=" border-collapse: collapse;",B+=" padding: 0px; margin: "+z+"px;",B+='">',B+="<tbody>";for(var Y=0;Y<L.getModuleCount();Y+=1){B+="<tr>";for(var tt=0;tt<L.getModuleCount();tt+=1)B+='<td style="',B+=" border-width: 0px; border-style: none;",B+=" border-collapse: collapse;",B+=" padding: 0px; margin: 0px;",B+=" width: "+U+"px;",B+=" height: "+U+"px;",B+=" background-color: ",B+=L.isDark(Y,tt)?"#000000":"#ffffff",B+=";",B+='"/>';B+="</tr>"}return B+="</tbody>",B+="</table>",B},L.createSvgTag=function(U,z,B,Y){var tt={};typeof arguments[0]=="object"&&(tt=arguments[0],U=tt.cellSize,z=tt.margin,B=tt.alt,Y=tt.title),U=U||2,z=typeof z>"u"?U*4:z,B=typeof B=="string"?{text:B}:B||{},B.text=B.text||null,B.id=B.text?B.id||"qrcode-description":null,Y=typeof Y=="string"?{text:Y}:Y||{},Y.text=Y.text||null,Y.id=Y.text?Y.id||"qrcode-title":null;var at=L.getModuleCount()*U+z*2,bt,xt,It,N,Ut="",Gt;for(Gt="l"+U+",0 0,"+U+" -"+U+",0 0,-"+U+"z ",Ut+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Ut+=tt.scalable?"":' width="'+at+'px" height="'+at+'px"',Ut+=' viewBox="0 0 '+at+" "+at+'" ',Ut+=' preserveAspectRatio="xMinYMin meet"',Ut+=Y.text||B.text?' role="img" aria-labelledby="'+Ot([Y.id,B.id].join(" ").trim())+'"':"",Ut+=">",Ut+=Y.text?'<title id="'+Ot(Y.id)+'">'+Ot(Y.text)+"</title>":"",Ut+=B.text?'<description id="'+Ot(B.id)+'">'+Ot(B.text)+"</description>":"",Ut+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Ut+='<path d="',It=0;It<L.getModuleCount();It+=1)for(N=It*U+z,bt=0;bt<L.getModuleCount();bt+=1)L.isDark(It,bt)&&(xt=bt*U+z,Ut+="M"+xt+","+N+Gt);return Ut+='" stroke="transparent" fill="black"/>',Ut+="</svg>",Ut},L.createDataURL=function(U,z){U=U||2,z=typeof z>"u"?U*4:z;var B=L.getModuleCount()*U+z*2,Y=z,tt=B-z;return p(B,B,function(at,bt){if(Y<=at&&at<tt&&Y<=bt&&bt<tt){var xt=Math.floor((at-Y)/U),It=Math.floor((bt-Y)/U);return L.isDark(It,xt)?0:1}else return 1})},L.createImgTag=function(U,z,B){U=U||2,z=typeof z>"u"?U*4:z;var Y=L.getModuleCount()*U+z*2,tt="";return tt+="<img",tt+=' src="',tt+=L.createDataURL(U,z),tt+='"',tt+=' width="',tt+=Y,tt+='"',tt+=' height="',tt+=Y,tt+='"',B&&(tt+=' alt="',tt+=Ot(B),tt+='"'),tt+="/>",tt};var Ot=function(U){for(var z="",B=0;B<U.length;B+=1){var Y=U.charAt(B);switch(Y){case"<":z+="&lt;";break;case">":z+="&gt;";break;case"&":z+="&amp;";break;case'"':z+="&quot;";break;default:z+=Y;break}}return z},J=function(U){var z=1;U=typeof U>"u"?z*2:U;var B=L.getModuleCount()*z+U*2,Y=U,tt=B-U,at,bt,xt,It,N,Ut={"██":"█","█ ":"▀"," █":"▄","  ":" "},Gt={"██":"▀","█ ":"▀"," █":" ","  ":" "},Vt="";for(at=0;at<B;at+=2){for(xt=Math.floor((at-Y)/z),It=Math.floor((at+1-Y)/z),bt=0;bt<B;bt+=1)N="█",Y<=bt&&bt<tt&&Y<=at&&at<tt&&L.isDark(xt,Math.floor((bt-Y)/z))&&(N=" "),Y<=bt&&bt<tt&&Y<=at+1&&at+1<tt&&L.isDark(It,Math.floor((bt-Y)/z))?N+=" ":N+="█",Vt+=U<1&&at+1>=tt?Gt[N]:Ut[N];Vt+=`
`}return B%2&&U>0?Vt.substring(0,Vt.length-B-1)+Array(B+1).join("▀"):Vt.substring(0,Vt.length-1)};return L.createASCII=function(U,z){if(U=U||1,U<2)return J(z);U-=1,z=typeof z>"u"?U*2:z;var B=L.getModuleCount()*U+z*2,Y=z,tt=B-z,at,bt,xt,It,N=Array(U+1).join("██"),Ut=Array(U+1).join("  "),Gt="",Vt="";for(at=0;at<B;at+=1){for(xt=Math.floor((at-Y)/U),Vt="",bt=0;bt<B;bt+=1)It=1,Y<=bt&&bt<tt&&Y<=at&&at<tt&&L.isDark(xt,Math.floor((bt-Y)/U))&&(It=0),Vt+=It?N:Ut;for(xt=0;xt<U;xt+=1)Gt+=Vt+`
`}return Gt.substring(0,Gt.length-1)},L.renderTo2dContext=function(U,z){z=z||2;for(var B=L.getModuleCount(),Y=0;Y<B;Y++)for(var tt=0;tt<B;tt++)U.fillStyle=L.isDark(Y,tt)?"black":"white",U.fillRect(Y*z,tt*z,z,z)},L};n.stringToBytesFuncs={default:function(b){for(var T=[],w=0;w<b.length;w+=1){var A=b.charCodeAt(w);T.push(A&255)}return T}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(b,T){var w=function(){for(var y=E(b),_=function(){var Z=y.read();if(Z==-1)throw"eof";return Z},S=0,g={};;){var M=y.read();if(M==-1)break;var C=_(),L=_(),F=_(),V=String.fromCharCode(M<<8|C),j=L<<8|F;g[V]=j,S+=1}if(S!=T)throw S+" != "+T;return g}(),A=63;return function(y){for(var _=[],S=0;S<y.length;S+=1){var g=y.charCodeAt(S);if(g<128)_.push(g);else{var M=w[y.charAt(S)];typeof M=="number"?(M&255)==M?_.push(M):(_.push(M>>>8),_.push(M&255)):_.push(A)}}return _}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=function(){var b=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],T=1335,w=7973,A=21522,y={},_=function(S){for(var g=0;S!=0;)g+=1,S>>>=1;return g};return y.getBCHTypeInfo=function(S){for(var g=S<<10;_(g)-_(T)>=0;)g^=T<<_(g)-_(T);return(S<<10|g)^A},y.getBCHTypeNumber=function(S){for(var g=S<<12;_(g)-_(w)>=0;)g^=w<<_(g)-_(w);return S<<12|g},y.getPatternPosition=function(S){return b[S-1]},y.getMaskFunction=function(S){switch(S){case i.PATTERN000:return function(g,M){return(g+M)%2==0};case i.PATTERN001:return function(g,M){return g%2==0};case i.PATTERN010:return function(g,M){return M%3==0};case i.PATTERN011:return function(g,M){return(g+M)%3==0};case i.PATTERN100:return function(g,M){return(Math.floor(g/2)+Math.floor(M/3))%2==0};case i.PATTERN101:return function(g,M){return g*M%2+g*M%3==0};case i.PATTERN110:return function(g,M){return(g*M%2+g*M%3)%2==0};case i.PATTERN111:return function(g,M){return(g*M%3+(g+M)%2)%2==0};default:throw"bad maskPattern:"+S}},y.getErrorCorrectPolynomial=function(S){for(var g=o([1],0),M=0;M<S;M+=1)g=g.multiply(o([1,r.gexp(M)],0));return g},y.getLengthInBits=function(S,g){if(1<=g&&g<10)switch(S){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+S}else if(g<27)switch(S){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+S}else if(g<41)switch(S){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+S}else throw"type:"+g},y.getLostPoint=function(S){for(var g=S.getModuleCount(),M=0,C=0;C<g;C+=1)for(var L=0;L<g;L+=1){for(var F=0,V=S.isDark(C,L),j=-1;j<=1;j+=1)if(!(C+j<0||g<=C+j))for(var Z=-1;Z<=1;Z+=1)L+Z<0||g<=L+Z||j==0&&Z==0||V==S.isDark(C+j,L+Z)&&(F+=1);F>5&&(M+=3+F-5)}for(var C=0;C<g-1;C+=1)for(var L=0;L<g-1;L+=1){var lt=0;S.isDark(C,L)&&(lt+=1),S.isDark(C+1,L)&&(lt+=1),S.isDark(C,L+1)&&(lt+=1),S.isDark(C+1,L+1)&&(lt+=1),(lt==0||lt==4)&&(M+=3)}for(var C=0;C<g;C+=1)for(var L=0;L<g-6;L+=1)S.isDark(C,L)&&!S.isDark(C,L+1)&&S.isDark(C,L+2)&&S.isDark(C,L+3)&&S.isDark(C,L+4)&&!S.isDark(C,L+5)&&S.isDark(C,L+6)&&(M+=40);for(var L=0;L<g;L+=1)for(var C=0;C<g-6;C+=1)S.isDark(C,L)&&!S.isDark(C+1,L)&&S.isDark(C+2,L)&&S.isDark(C+3,L)&&S.isDark(C+4,L)&&!S.isDark(C+5,L)&&S.isDark(C+6,L)&&(M+=40);for(var q=0,L=0;L<g;L+=1)for(var C=0;C<g;C+=1)S.isDark(C,L)&&(q+=1);var ut=Math.abs(100*q/g/g-50)/5;return M+=ut*10,M},y}(),r=function(){for(var b=new Array(256),T=new Array(256),w=0;w<8;w+=1)b[w]=1<<w;for(var w=8;w<256;w+=1)b[w]=b[w-4]^b[w-5]^b[w-6]^b[w-8];for(var w=0;w<255;w+=1)T[b[w]]=w;var A={};return A.glog=function(y){if(y<1)throw"glog("+y+")";return T[y]},A.gexp=function(y){for(;y<0;)y+=255;for(;y>=256;)y-=255;return b[y]},A}();function o(b,T){if(typeof b.length>"u")throw b.length+"/"+T;var w=function(){for(var y=0;y<b.length&&b[y]==0;)y+=1;for(var _=new Array(b.length-y+T),S=0;S<b.length-y;S+=1)_[S]=b[S+y];return _}(),A={};return A.getAt=function(y){return w[y]},A.getLength=function(){return w.length},A.multiply=function(y){for(var _=new Array(A.getLength()+y.getLength()-1),S=0;S<A.getLength();S+=1)for(var g=0;g<y.getLength();g+=1)_[S+g]^=r.gexp(r.glog(A.getAt(S))+r.glog(y.getAt(g)));return o(_,0)},A.mod=function(y){if(A.getLength()-y.getLength()<0)return A;for(var _=r.glog(A.getAt(0))-r.glog(y.getAt(0)),S=new Array(A.getLength()),g=0;g<A.getLength();g+=1)S[g]=A.getAt(g);for(var g=0;g<y.getLength();g+=1)S[g]^=r.gexp(r.glog(y.getAt(g))+_);return o(S,0).mod(y)},A}var a=function(){var b=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],T=function(y,_){var S={};return S.totalCount=y,S.dataCount=_,S},w={},A=function(y,_){switch(_){case e.L:return b[(y-1)*4+0];case e.M:return b[(y-1)*4+1];case e.Q:return b[(y-1)*4+2];case e.H:return b[(y-1)*4+3];default:return}};return w.getRSBlocks=function(y,_){var S=A(y,_);if(typeof S>"u")throw"bad rs block @ typeNumber:"+y+"/errorCorrectionLevel:"+_;for(var g=S.length/3,M=[],C=0;C<g;C+=1)for(var L=S[C*3+0],F=S[C*3+1],V=S[C*3+2],j=0;j<L;j+=1)M.push(T(F,V));return M},w}(),l=function(){var b=[],T=0,w={};return w.getBuffer=function(){return b},w.getAt=function(A){var y=Math.floor(A/8);return(b[y]>>>7-A%8&1)==1},w.put=function(A,y){for(var _=0;_<y;_+=1)w.putBit((A>>>y-_-1&1)==1)},w.getLengthInBits=function(){return T},w.putBit=function(A){var y=Math.floor(T/8);b.length<=y&&b.push(0),A&&(b[y]|=128>>>T%8),T+=1},w},c=function(b){var T=t.MODE_NUMBER,w=b,A={};A.getMode=function(){return T},A.getLength=function(S){return w.length},A.write=function(S){for(var g=w,M=0;M+2<g.length;)S.put(y(g.substring(M,M+3)),10),M+=3;M<g.length&&(g.length-M==1?S.put(y(g.substring(M,M+1)),4):g.length-M==2&&S.put(y(g.substring(M,M+2)),7))};var y=function(S){for(var g=0,M=0;M<S.length;M+=1)g=g*10+_(S.charAt(M));return g},_=function(S){if("0"<=S&&S<="9")return S.charCodeAt(0)-48;throw"illegal char :"+S};return A},h=function(b){var T=t.MODE_ALPHA_NUM,w=b,A={};A.getMode=function(){return T},A.getLength=function(_){return w.length},A.write=function(_){for(var S=w,g=0;g+1<S.length;)_.put(y(S.charAt(g))*45+y(S.charAt(g+1)),11),g+=2;g<S.length&&_.put(y(S.charAt(g)),6)};var y=function(_){if("0"<=_&&_<="9")return _.charCodeAt(0)-48;if("A"<=_&&_<="Z")return _.charCodeAt(0)-65+10;switch(_){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+_}};return A},u=function(b){var T=t.MODE_8BIT_BYTE,w=b,A=n.stringToBytes(b),y={};return y.getMode=function(){return T},y.getLength=function(_){return A.length},y.write=function(_){for(var S=0;S<A.length;S+=1)_.put(A[S],8)},y},d=function(b){var T=t.MODE_KANJI,w=b,A=n.stringToBytesFuncs.SJIS;if(!A)throw"sjis not supported.";(function(S,g){var M=A(S);if(M.length!=2||(M[0]<<8|M[1])!=g)throw"sjis not supported."})("友",38726);var y=A(b),_={};return _.getMode=function(){return T},_.getLength=function(S){return~~(y.length/2)},_.write=function(S){for(var g=y,M=0;M+1<g.length;){var C=(255&g[M])<<8|255&g[M+1];if(33088<=C&&C<=40956)C-=33088;else if(57408<=C&&C<=60351)C-=49472;else throw"illegal char at "+(M+1)+"/"+C;C=(C>>>8&255)*192+(C&255),S.put(C,13),M+=2}if(M<g.length)throw"illegal char at "+(M+1)},_},f=function(){var b=[],T={};return T.writeByte=function(w){b.push(w&255)},T.writeShort=function(w){T.writeByte(w),T.writeByte(w>>>8)},T.writeBytes=function(w,A,y){A=A||0,y=y||w.length;for(var _=0;_<y;_+=1)T.writeByte(w[_+A])},T.writeString=function(w){for(var A=0;A<w.length;A+=1)T.writeByte(w.charCodeAt(A))},T.toByteArray=function(){return b},T.toString=function(){var w="";w+="[";for(var A=0;A<b.length;A+=1)A>0&&(w+=","),w+=b[A];return w+="]",w},T},v=function(){var b=0,T=0,w=0,A="",y={},_=function(g){A+=String.fromCharCode(S(g&63))},S=function(g){if(!(g<0)){if(g<26)return 65+g;if(g<52)return 97+(g-26);if(g<62)return 48+(g-52);if(g==62)return 43;if(g==63)return 47}throw"n:"+g};return y.writeByte=function(g){for(b=b<<8|g&255,T+=8,w+=1;T>=6;)_(b>>>T-6),T-=6},y.flush=function(){if(T>0&&(_(b<<6-T),b=0,T=0),w%3!=0)for(var g=3-w%3,M=0;M<g;M+=1)A+="="},y.toString=function(){return A},y},E=function(b){var T=b,w=0,A=0,y=0,_={};_.read=function(){for(;y<8;){if(w>=T.length){if(y==0)return-1;throw"unexpected end of file./"+y}var g=T.charAt(w);if(w+=1,g=="=")return y=0,-1;if(g.match(/^\s$/))continue;A=A<<6|S(g.charCodeAt(0)),y+=6}var M=A>>>y-8&255;return y-=8,M};var S=function(g){if(65<=g&&g<=90)return g-65;if(97<=g&&g<=122)return g-97+26;if(48<=g&&g<=57)return g-48+52;if(g==43)return 62;if(g==47)return 63;throw"c:"+g};return _},x=function(b,T){var w=b,A=T,y=new Array(b*T),_={};_.setPixel=function(C,L,F){y[L*w+C]=F},_.write=function(C){C.writeString("GIF87a"),C.writeShort(w),C.writeShort(A),C.writeByte(128),C.writeByte(0),C.writeByte(0),C.writeByte(0),C.writeByte(0),C.writeByte(0),C.writeByte(255),C.writeByte(255),C.writeByte(255),C.writeString(","),C.writeShort(0),C.writeShort(0),C.writeShort(w),C.writeShort(A),C.writeByte(0);var L=2,F=g(L);C.writeByte(L);for(var V=0;F.length-V>255;)C.writeByte(255),C.writeBytes(F,V,255),V+=255;C.writeByte(F.length-V),C.writeBytes(F,V,F.length-V),C.writeByte(0),C.writeString(";")};var S=function(C){var L=C,F=0,V=0,j={};return j.write=function(Z,lt){if(Z>>>lt)throw"length over";for(;F+lt>=8;)L.writeByte(255&(Z<<F|V)),lt-=8-F,Z>>>=8-F,V=0,F=0;V=Z<<F|V,F=F+lt},j.flush=function(){F>0&&L.writeByte(V)},j},g=function(C){for(var L=1<<C,F=(1<<C)+1,V=C+1,j=M(),Z=0;Z<L;Z+=1)j.add(String.fromCharCode(Z));j.add(String.fromCharCode(L)),j.add(String.fromCharCode(F));var lt=f(),q=S(lt);q.write(L,V);var ut=0,pt=String.fromCharCode(y[ut]);for(ut+=1;ut<y.length;){var ot=String.fromCharCode(y[ut]);ut+=1,j.contains(pt+ot)?pt=pt+ot:(q.write(j.indexOf(pt),V),j.size()<4095&&(j.size()==1<<V&&(V+=1),j.add(pt+ot)),pt=ot)}return q.write(j.indexOf(pt),V),q.write(F,V),q.flush(),lt.toByteArray()},M=function(){var C={},L=0,F={};return F.add=function(V){if(F.contains(V))throw"dup key:"+V;C[V]=L,L+=1},F.size=function(){return L},F.indexOf=function(V){return C[V]},F.contains=function(V){return typeof C[V]<"u"},F};return _},p=function(b,T,w){for(var A=x(b,T),y=0;y<T;y+=1)for(var _=0;_<b;_+=1)A.setPixel(_,y,w(_,y));var S=f();A.write(S);for(var g=v(),M=S.toByteArray(),C=0;C<M.length;C+=1)g.writeByte(M[C]);return g.flush(),"data:image/gif;base64,"+g};return n}();(function(){cm.stringToBytesFuncs["UTF-8"]=function(n){function t(e){for(var i=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return t(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof hm=="object"&&(um.exports=n())})(function(){return cm})});var ul="174";var Yd=0,Ah=1,Zd=2;var Eh=1,Rr=2,gi=3,Ni=0,an=1,Pe=2,Hi=0,Hn=1,$n=2,Ch=3,Rh=4,Jd=5,rs=100,Kd=101,jd=102,Qd=103,tf=104,ef=200,nf=201,sf=202,rf=203,Vo=204,Ho=205,af=206,of=207,lf=208,cf=209,hf=210,uf=211,df=212,ff=213,pf=214,dl=0,fl=1,pl=2,Ps=3,ml=4,gl=5,xl=6,vl=7,Ih=0,mf=1,gf=2,Gi=0,xf=1,vf=2,yf=3,_f=4,Mf=5,bf=6,Sf=7;var Ph=300,Os=301,ks=302,yl=303,_l=304,Oa=306,Go=1e3,ss=1001,Wo=1002,gn=1003,wf=1004;var ka=1005;var Cn=1006,Ml=1007;var us=1008;var xi=1009,Lh=1010,Dh=1011,Ir=1012,bl=1013,ds=1014,oi=1015,Pr=1016,Sl=1017,wl=1018,zs=1020,Uh=35902,Nh=1021,Fh=1022,Xn=1023,Bh=1024,Oh=1025,Is=1026,Ls=1027,Tl=1028,Al=1029,kh=1030,El=1031;var Cl=1033,za=33776,Va=33777,Ha=33778,Ga=33779,Rl=35840,Il=35841,Pl=35842,Ll=35843,Dl=36196,Ul=37492,Nl=37496,Fl=37808,Bl=37809,Ol=37810,kl=37811,zl=37812,Vl=37813,Hl=37814,Gl=37815,Wl=37816,$l=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Wa=36492,Jl=36494,Kl=36495,zh=36283,jl=36284,Ql=36285,tc=36286;var _a=2300,$o=2301,zo=2302,vh=2400,yh=2401,_h=2402;var Tf=3200,Af=3201;var Vh=0,Ef=1,Wi="",Fe="srgb",Fi="srgb-linear",Ma="linear",me="srgb";var Rs=7680;var Mh=519,Cf=512,Rf=513,If=514,Hh=515,Pf=516,Lf=517,Df=518,Uf=519,Xo=35044,Lr=35048;var Gh="300 es",fi=2e3,ba=2001;var Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,va=Math.PI/180,br=180/Math.PI;function Di(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function Kt(n,t,e){return Math.max(t,Math.min(e,n))}function Wh(n,t){return(n%t+t)%t}function mg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function gg(n,t,e){return n!==t?(e-n)/(t-n):0}function ya(n,t,e){return(1-e)*n+e*t}function xg(n,t,e,i){return ya(n,t,1-Math.exp(-e*i))}function vg(n,t=1){return t-Math.abs(Wh(n,t*2)-t)}function yg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function _g(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function bg(n,t){return n+Math.random()*(t-n)}function Sg(n){return n*(.5-Math.random())}function wg(n){n!==void 0&&(bd=n);let t=bd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tg(n){return n*va}function Ag(n){return n*br}function Eg(n){return(n&n-1)===0&&n!==0}function Cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ig(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),v=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*v,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*v,a*c);break;case"ZYZ":n.set(l*v,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $a={DEG2RAD:va,RAD2DEG:br,generateUUID:Di,clamp:Kt,euclideanModulo:Wh,mapLinear:mg,inverseLerp:gg,lerp:ya,damp:xg,pingpong:vg,smoothstep:yg,smootherstep:_g,randInt:Mg,randFloat:bg,randFloatSpread:Sg,seededRandom:wg,degToRad:Tg,radToDeg:Ag,isPowerOfTwo:Eg,ceilPowerOfTwo:Cg,floorPowerOfTwo:Rg,setQuaternionFromProperEuler:Ig,normalize:pe,denormalize:ri},qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],v=i[8],E=s[0],x=s[3],p=s[6],b=s[1],T=s[4],w=s[7],A=s[2],y=s[5],_=s[8];return r[0]=o*E+a*b+l*A,r[3]=o*x+a*T+l*y,r[6]=o*p+a*w+l*_,r[1]=c*E+h*b+u*A,r[4]=c*x+h*T+u*y,r[7]=c*p+h*w+u*_,r[2]=d*E+f*b+v*A,r[5]=d*x+f*T+v*y,r[8]=d*p+f*w+v*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,v=e*u+i*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/v;return t[0]=u*E,t[1]=(s*c-h*i)*E,t[2]=(a*i-s*o)*E,t[3]=d*E,t[4]=(h*e-s*l)*E,t[5]=(s*r-a*e)*E,t[6]=f*E,t[7]=(i*l-c*e)*E,t[8]=(o*e-i*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jc.makeScale(t,e)),this}rotate(t){return this.premultiply(Jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new Yt;function $h(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nf(){let n=Sa("canvas");return n.style.display="block",n}var Sd={};function fs(n){n in Sd||(Sd[n]=!0,console.warn(n))}function Ff(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Bf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Of(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var wd=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pg(){let n={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fi]:{primaries:t,whitePoint:i,transfer:Ma,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:i,transfer:me,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),n}var ie=Pg();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,qo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{sr===void 0&&(sr=Sa("canvas")),sr.width=t.width,sr.height=t.height;let i=sr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=sr}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ui(e[i]/255)*255):e[i]=Ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lg=0,Sr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kc(s[o].image)):r.push(Kc(s[o]))}else r=Kc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dg=0,rn=class n extends Bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ss,s=ss,r=Cn,o=us,a=Xn,l=xi,c=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Di(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Go:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Go:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Ph;rn.DEFAULT_ANISOTROPY=1;var Ae=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],E=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-E)<.01&&Math.abs(v-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+E)<.1&&Math.abs(v+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(f+1)/2,A=(p+1)/2,y=(h+d)/4,_=(u+E)/4,S=(v+x)/4;return T>w&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=y/i,r=_/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=y/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=S/r),this.set(i,s,r,e),this}let b=Math.sqrt((x-v)*(x-v)+(u-E)*(u-E)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(x-v)/b,this.y=(u-E)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Bi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Yo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wa=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],v=r[o+2],E=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=E;return}if(u!==E||l!==d||c!==f||h!==v){let x=1-a,p=l*d+c*f+h*v+u*E,b=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let A=Math.sqrt(T),y=Math.atan2(A,p*b);x=Math.sin(x*y)/A,a=Math.sin(a*y)/A}let w=a*b;if(l=l*x+d*w,c=c*x+f*w,h=h*x+v*w,u=u*x+E*w,x===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],v=r[o+3];return t[e]=a*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-a*f,t[e+2]=c*v+h*f+a*d-l*u,t[e+3]=h*v-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jc.copy(this).projectOnVector(t),this.sub(jc)}reflect(t){return this.sub(jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new W,Ad=new ai,xn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vo.copy(i.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ca),yo.subVectors(this.max,ca),rr.subVectors(t.a,ca),ar.subVectors(t.b,ca),or.subVectors(t.c,ca),ji.subVectors(ar,rr),Qi.subVectors(or,ar),Ts.subVectors(rr,or);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ts.z,Ts.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ts.z,0,-Ts.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ts.y,Ts.x,0];return!Qc(e,rr,ar,or,yo)||(e=[1,0,0,0,1,0,0,0,1],!Qc(e,rr,ar,or,yo))?!1:(_o.crossVectors(ji,Qi),e=[_o.x,_o.y,_o.z],Qc(e,rr,ar,or,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ei=[new W,new W,new W,new W,new W,new W,new W,new W],ni=new W,vo=new xn,rr=new W,ar=new W,or=new W,ji=new W,Qi=new W,Ts=new W,ca=new W,yo=new W,_o=new W,As=new W;function Qc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){As.fromArray(n,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=i.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ug=new xn,ha=new W,th=new W,as=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ug.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ha.subVectors(t,this.center);let e=ha.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ha,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ha.copy(t.center).add(th)),this.expandByPoint(ha.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new W,eh=new W,Mo=new W,ts=new W,nh=new W,bo=new W,ih=new W,Ta=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){eh.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(eh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mo),a=ts.dot(this.direction),l=-ts.dot(Mo),c=ts.lengthSq(),h=Math.abs(1-o*o),u,d,f,v;if(h>0)if(u=o*l-a,d=o*a-l,v=r*h,u>=0)if(d>=-v)if(d<=v){let E=1/h;u*=E,d*=E,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eh).addScaledVector(Mo,d),f}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);let i=Ci.dot(this.direction),s=Ci.dot(Ci)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,i,s,r){nh.subVectors(e,t),bo.subVectors(i,t),ih.crossVectors(nh,bo);let o=this.direction.dot(ih),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,t);let l=a*this.direction.dot(bo.crossVectors(ts,bo));if(l<0)return null;let c=a*this.direction.dot(nh.cross(ts));if(c<0||l+c>o)return null;let h=-a*ts.dot(ih);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,v,E,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,v,E,x)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,v,E,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=E,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,v=a*h,E=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-E*c,e[9]=-a*l,e[2]=E-d*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,v=c*h,E=c*u;e[0]=d+E*a,e[4]=v*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-v,e[6]=E+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,v=c*h,E=c*u;e[0]=d-E*a,e[4]=-o*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*h,e[9]=E-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,v=a*h,E=a*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+E,e[1]=l*u,e[5]=E*c+d,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,v=a*l,E=a*c;e[0]=l*h,e[4]=E-d*u,e[8]=v*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-E*u}else if(t.order==="XZY"){let d=o*l,f=o*c,v=a*l,E=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+E,e[5]=o*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*h,e[10]=E*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ng,t,Fg)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),es.crossVectors(i,An),es.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),es.crossVectors(i,An)),es.normalize(),So.crossVectors(An,es),s[0]=es.x,s[4]=So.x,s[8]=An.x,s[1]=es.y,s[5]=So.y,s[9]=An.y,s[2]=es.z,s[6]=So.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],v=i[2],E=i[6],x=i[10],p=i[14],b=i[3],T=i[7],w=i[11],A=i[15],y=s[0],_=s[4],S=s[8],g=s[12],M=s[1],C=s[5],L=s[9],F=s[13],V=s[2],j=s[6],Z=s[10],lt=s[14],q=s[3],ut=s[7],pt=s[11],ot=s[15];return r[0]=o*y+a*M+l*V+c*q,r[4]=o*_+a*C+l*j+c*ut,r[8]=o*S+a*L+l*Z+c*pt,r[12]=o*g+a*F+l*lt+c*ot,r[1]=h*y+u*M+d*V+f*q,r[5]=h*_+u*C+d*j+f*ut,r[9]=h*S+u*L+d*Z+f*pt,r[13]=h*g+u*F+d*lt+f*ot,r[2]=v*y+E*M+x*V+p*q,r[6]=v*_+E*C+x*j+p*ut,r[10]=v*S+E*L+x*Z+p*pt,r[14]=v*g+E*F+x*lt+p*ot,r[3]=b*y+T*M+w*V+A*q,r[7]=b*_+T*C+w*j+A*ut,r[11]=b*S+T*L+w*Z+A*pt,r[15]=b*g+T*F+w*lt+A*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],E=t[7],x=t[11],p=t[15];return v*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+E*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+x*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],E=t[13],x=t[14],p=t[15],b=u*x*c-E*d*c+E*l*f-a*x*f-u*l*p+a*d*p,T=v*d*c-h*x*c-v*l*f+o*x*f+h*l*p-o*d*p,w=h*E*c-v*u*c+v*a*f-o*E*f-h*a*p+o*u*p,A=v*u*l-h*E*l-v*a*d+o*E*d+h*a*x-o*u*x,y=e*b+i*T+s*w+r*A;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=b*_,t[1]=(E*d*r-u*x*r-E*s*f+i*x*f+u*s*p-i*d*p)*_,t[2]=(a*x*r-E*l*r+E*s*c-i*x*c-a*s*p+i*l*p)*_,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*_,t[4]=T*_,t[5]=(h*x*r-v*d*r+v*s*f-e*x*f-h*s*p+e*d*p)*_,t[6]=(v*l*r-o*x*r-v*s*c+e*x*c+o*s*p-e*l*p)*_,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*_,t[8]=w*_,t[9]=(v*u*r-h*E*r-v*i*f+e*E*f+h*i*p-e*u*p)*_,t[10]=(o*E*r-v*a*r+v*i*c-e*E*c-o*i*p+e*a*p)*_,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*_,t[12]=A*_,t[13]=(h*E*s-v*u*s+v*i*d-e*E*d-h*i*x+e*u*x)*_,t[14]=(v*a*s-o*E*s-v*i*l+e*E*l+o*i*x-e*a*x)*_,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*_,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,v=r*u,E=o*h,x=o*u,p=a*u,b=l*c,T=l*h,w=l*u,A=i.x,y=i.y,_=i.z;return s[0]=(1-(E+p))*A,s[1]=(f+w)*A,s[2]=(v-T)*A,s[3]=0,s[4]=(f-w)*y,s[5]=(1-(d+p))*y,s[6]=(x+b)*y,s[7]=0,s[8]=(v+T)*_,s[9]=(x-b)*_,s[10]=(1-(d+E))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);let c=1/r,h=1/o,u=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=fi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,v;if(a===fi)f=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ba)f=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=fi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,v,E;if(a===fi)v=(o+r)*u,E=-2*u;else if(a===ba)v=r*u,E=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=E,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},lr=new W,ii=new se,Ng=new W(0,0,0),Fg=new W(1,1,1),es=new W,So=new W,An=new W,Ed=new se,Cd=new ai,Rn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ed,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bg=0,Rd=new W,cr=new ai,Ri=new se,wo=new W,ua=new W,Og=new W,kg=new ai,Id=new W(1,0,0),Pd=new W(0,1,0),Ld=new W(0,0,1),Dd={type:"added"},zg={type:"removed"},hr={type:"childadded",child:null},sh={type:"childremoved",child:null},be=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Rn,i=new ai,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Yt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(Id,t)}rotateY(t){return this.rotateOnAxis(Pd,t)}rotateZ(t){return this.rotateOnAxis(Ld,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Id,t)}translateY(t){return this.translateOnAxis(Pd,t)}translateZ(t){return this.translateOnAxis(Ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wo.copy(t):wo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(ua,wo,this.up):Ri.lookAt(wo,ua,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Ri),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dd),hr.child=t,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zg),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dd),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,Og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};be.DEFAULT_UP=new W(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new W,Ii=new W,rh=new W,Pi=new W,ur=new W,dr=new W,Ud=new W,ah=new W,oh=new W,lh=new W,ch=new Ae,hh=new Ae,uh=new Ae,Li=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){si.subVectors(s,e),Ii.subVectors(i,e),rh.subVectors(t,e);let o=si.dot(si),a=si.dot(Ii),l=si.dot(rh),c=Ii.dot(Ii),h=Ii.dot(rh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,v=(o*h-a*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(t,e),hh.fromBufferAttribute(t,i),uh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ch,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(uh,r.z),o}static isFrontFacing(t,e,i,s){return si.subVectors(i,e),Ii.subVectors(t,e),si.cross(Ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),si.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,i),dr.subVectors(r,i),ah.subVectors(t,i);let l=ur.dot(ah),c=dr.dot(ah);if(l<=0&&c<=0)return e.copy(i);oh.subVectors(t,s);let h=ur.dot(oh),u=dr.dot(oh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ur,o);lh.subVectors(t,r);let f=ur.dot(lh),v=dr.dot(lh);if(v>=0&&f<=v)return e.copy(r);let E=f*c-l*v;if(E<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(dr,a);let x=h*v-f*u;if(x<=0&&u-h>=0&&f-v>=0)return Ud.subVectors(r,s),a=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(Ud,a);let p=1/(x+E+d);return o=E*p,a=d*p,e.copy(i).addScaledVector(ur,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},To={h:0,s:0,l:0};function dh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Wh(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=dh(o,r,t+1/3),this.g=dh(o,r,t),this.b=dh(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ie.fromWorkingColorSpace(Qe.copy(this),t),Math.round(Kt(Qe.r*255,0,255))*65536+Math.round(Kt(Qe.g*255,0,255))*256+Math.round(Kt(Qe.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Fe){ie.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(To);let i=ya(ns.h,To.h,e),s=ya(ns.s,To.s,e),r=ya(ns.l,To.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ht;Ht.NAMES=kf;var Vg=0,Oi=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Hn,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Ho,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hn&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vo&&(i.blendSrc=this.blendSrc),this.blendDst!==Ho&&(i.blendDst=this.blendDst),this.blendEquation!==rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qe=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new W,Ao=new qt,Hg=0,ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xo,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xo&&(t.usage=this.usage),t}};var Aa=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ea=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gg=0,zn=new se,fh=new be,fr=new W,En=new xn,da=new xn,Ge=new W,Ee=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($h(t)?Ea:Aa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];da.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(En.min,da.min),En.expandByPoint(Ge),Ge.addVectors(En.max,da.max),En.expandByPoint(Ge)):(En.expandByPoint(da.min),En.expandByPoint(da.max))}En.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(t,c),Ge.add(fr)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new W,l[S]=new W;let c=new W,h=new W,u=new W,d=new qt,f=new qt,v=new qt,E=new W,x=new W;function p(S,g,M){c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,g),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,S),f.fromBufferAttribute(r,g),v.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),v.sub(d);let C=1/(f.x*v.y-v.x*f.y);isFinite(C)&&(E.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(C),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(C),a[S].add(E),a[g].add(E),a[M].add(E),l[S].add(x),l[g].add(x),l[M].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let S=0,g=b.length;S<g;++S){let M=b[S],C=M.start,L=M.count;for(let F=C,V=C+L;F<V;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new W,w=new W,A=new W,y=new W;function _(S){A.fromBufferAttribute(s,S),y.copy(A);let g=a[S];T.copy(g),T.sub(A.multiplyScalar(A.dot(g))).normalize(),w.crossVectors(y,g);let C=w.dot(l[S])<0?-1:1;o.setXYZW(S,T.x,T.y,T.z,C)}for(let S=0,g=b.length;S<g;++S){let M=b[S],C=M.start,L=M.count;for(let F=C,V=C+L;F<V;F+=3)_(t.getX(F+0)),_(t.getX(F+1)),_(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){let v=t.getX(d+0),E=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,E),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,v=0;for(let E=0,x=l.length;E<x;E++){a.isInterleavedBufferAttribute?f=l[E]*a.data.stride+a.offset:f=l[E]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nd=new se,Es=new Ta,Eo=new as,Fd=new W,Co=new W,Ro=new W,Io=new W,ph=new W,Po=new W,Bd=new W,Lo=new W,jt=class extends be{constructor(t=new Ee,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ph.fromBufferAttribute(u,t),o?Po.addScaledVector(ph,h):Po.addScaledVector(ph.sub(e),h))}e.add(Po)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Eo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Eo,Fd)===null||Es.origin.distanceToSquared(Fd)>(t.far-t.near)**2))&&(Nd.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Nd),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,E=d.length;v<E;v++){let x=d[v],p=o[x.materialIndex],b=Math.max(x.start,f.start),T=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let w=b,A=T;w<A;w+=3){let y=a.getX(w),_=a.getX(w+1),S=a.getX(w+2);s=Do(this,p,t,i,c,h,u,y,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),E=Math.min(a.count,f.start+f.count);for(let x=v,p=E;x<p;x+=3){let b=a.getX(x),T=a.getX(x+1),w=a.getX(x+2);s=Do(this,o,t,i,c,h,u,b,T,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,E=d.length;v<E;v++){let x=d[v],p=o[x.materialIndex],b=Math.max(x.start,f.start),T=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let w=b,A=T;w<A;w+=3){let y=w,_=w+1,S=w+2;s=Do(this,p,t,i,c,h,u,y,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),E=Math.min(l.count,f.start+f.count);for(let x=v,p=E;x<p;x+=3){let b=x,T=x+1,w=x+2;s=Do(this,o,t,i,c,h,u,b,T,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Wg(n,t,e,i,s,r,o,a){let l;if(t.side===an?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:n}}function Do(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Co),n.getVertexPosition(l,Ro),n.getVertexPosition(c,Io);let h=Wg(n,t,e,i,Co,Ro,Io,Bd);if(h){let u=new W;Li.getBarycoord(Bd,Co,Ro,Io,u),s&&(h.uv=Li.getInterpolatedAttribute(s,a,l,c,u,new qt)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,u,new qt)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};Li.getNormal(Co,Ro,Io,d.normal),h.face=d,h.barycoord=u}return h}var pi=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function v(E,x,p,b,T,w,A,y,_,S,g){let M=w/_,C=A/S,L=w/2,F=A/2,V=y/2,j=_+1,Z=S+1,lt=0,q=0,ut=new W;for(let pt=0;pt<Z;pt++){let ot=pt*C-F;for(let Rt=0;Rt<j;Rt++){let Ot=Rt*M-L;ut[E]=Ot*b,ut[x]=ot*T,ut[p]=V,c.push(ut.x,ut.y,ut.z),ut[E]=0,ut[x]=0,ut[p]=y>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Rt/_),u.push(1-pt/S),lt+=1}}for(let pt=0;pt<S;pt++)for(let ot=0;ot<_;ot++){let Rt=d+ot+j*pt,Ot=d+ot+j*(pt+1),J=d+(ot+1)+j*(pt+1),U=d+(ot+1)+j*pt;l.push(Rt,Ot,U),l.push(Ot,J,U),q+=6}a.addGroup(f,q,g),f+=q,d+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function tn(n){let t={};for(let e=0;e<n.length;e++){let i=Vs(n[e]);for(let s in i)t[s]=i[s]}return t}function $g(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var zf={clone:Vs,merge:tn},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=$g(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ca=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new W,Od=new qt,kd=new qt,pn=class extends Ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return br*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Od,kd),e.subVectors(kd,Od)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(va*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pr=-90,mr=1,Jo=class extends be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new pn(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new pn(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new pn(pr,mr,t,e);a.layers=this.layers,this.add(a);let l=new pn(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new pn(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=E,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ra=class extends rn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Os,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ko=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ra(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new pi(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Hi});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=Cn),new Jo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},mn=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let E of t.hand.values()){let x=e.getJointPose(E,i),p=this._getHandJoint(c,E);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var os=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ar=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xo,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new W,ki=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Er=class extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gr,fa=new W,xr=new W,vr=new W,yr=new qt,pa=new qt,Vf=new se,Uo=new W,ma=new W,No=new W,zd=new qt,mh=new qt,Vd=new qt,Ia=class extends be{constructor(t=new Er){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ar(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new ki(i,3,0,!1)),gr.setAttribute("uv",new ki(i,2,3,!1))}this.geometry=gr,this.material=t,this.center=new qt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),Vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-vr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Fo(Uo.set(-.5,-.5,0),vr,o,xr,s,r),Fo(ma.set(.5,-.5,0),vr,o,xr,s,r),Fo(No.set(.5,.5,0),vr,o,xr,s,r),zd.set(0,0),mh.set(1,0),Vd.set(1,1);let a=t.ray.intersectTriangle(Uo,ma,No,!1,fa);if(a===null&&(Fo(ma.set(-.5,.5,0),vr,o,xr,s,r),mh.set(0,1),a=t.ray.intersectTriangle(Uo,No,ma,!1,fa),a===null))return;let l=t.ray.origin.distanceTo(fa);l<t.near||l>t.far||e.push({distance:l,point:fa.clone(),uv:Li.getInterpolation(fa,Uo,ma,No,zd,mh,Vd,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Fo(n,t,e,i,s,r){yr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(pa.x=r*yr.x-s*yr.y,pa.y=s*yr.x+r*yr.y):pa.copy(yr),n.copy(t),n.x+=pa.x,n.y+=pa.y,n.applyMatrix4(Vf)}var jo=class extends rn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=gn,h=gn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new se,Hd=new se,Bo=[],Gd=new xn,Zg=new se,ga=new jt,xa=new as,In=class extends jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_r),Gd.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_r),xa.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),t.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Hd.multiplyMatrices(i,_r),ga.matrixWorld=Hd,ga.raycast(t,Bo);for(let o=0,a=Bo.length;o<a;o++){let l=Bo[o];l.instanceId=r,l.object=this,e.push(l)}Bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(s*this.count),s,this.count,Tl,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gh=new W,Jg=new W,Kg=new Yt,Vn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gh.subVectors(i,e).cross(Jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(gh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Kg.getNormalMatrix(t),s=this.coplanarPoint(gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new as,Oo=new W,Cr=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],v=s[9],E=s[10],x=s[11],p=s[12],b=s[13],T=s[14],w=s[15];if(i[0].setComponents(l-r,d-c,x-f,w-p).normalize(),i[1].setComponents(l+r,d+c,x+f,w+p).normalize(),i[2].setComponents(l+o,d+h,x+v,w+b).normalize(),i[3].setComponents(l-o,d-h,x-v,w-b).normalize(),i[4].setComponents(l-a,d-u,x-E,w-T).normalize(),e===fi)i[5].setComponents(l+a,d+u,x+E,w+T).normalize();else if(e===ba)i[5].setComponents(a,u,E,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oo.x=s.normal.x>0?t.max.x:t.min.x,Oo.y=s.normal.y>0?t.max.y:t.min.y,Oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vn=class extends rn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pa=class extends rn{constructor(t,e,i,s,r,o,a,l,c,h=Is){if(h!==Is&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Is&&(i=ds),i===void 0&&h===Ls&&(i=zs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var Us=class n extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new qt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zi=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],v=0,E=[],x=i/2,p=0;b(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function b(){let w=new W,A=new W,y=0,_=(e-t)/i;for(let S=0;S<=r;S++){let g=[],M=S/r,C=M*(e-t)+t;for(let L=0;L<=s;L++){let F=L/s,V=F*l+a,j=Math.sin(V),Z=Math.cos(V);A.x=C*j,A.y=-M*i+x,A.z=C*Z,u.push(A.x,A.y,A.z),w.set(j,_,Z).normalize(),d.push(w.x,w.y,w.z),f.push(F,1-M),g.push(v++)}E.push(g)}for(let S=0;S<s;S++)for(let g=0;g<r;g++){let M=E[g][S],C=E[g+1][S],L=E[g+1][S+1],F=E[g][S+1];(t>0||g!==0)&&(h.push(M,C,F),y+=3),(e>0||g!==r-1)&&(h.push(C,L,F),y+=3)}c.addGroup(p,y,0),p+=y}function T(w){let A=v,y=new qt,_=new W,S=0,g=w===!0?t:e,M=w===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,x*M,0),d.push(0,M,0),f.push(.5,.5),v++;let C=v;for(let L=0;L<=s;L++){let V=L/s*l+a,j=Math.cos(V),Z=Math.sin(V);_.x=g*Z,_.y=x*M,_.z=g*j,u.push(_.x,_.y,_.z),d.push(0,M,0),y.x=j*.5+.5,y.y=Z*.5*M+.5,f.push(y.x,y.y),v++}for(let L=0;L<s;L++){let F=A+L,V=C+L;w===!0?h.push(V,V+1,F):h.push(V+1,V,F),S+=3}c.addGroup(p,S,w===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var La=class n extends Ee{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new W,w=new W,A=new W;for(let y=0;y<e.length;y+=3)f(e[y+0],T),f(e[y+1],w),f(e[y+2],A),l(T,w,A,b)}function l(b,T,w,A){let y=A+1,_=[];for(let S=0;S<=y;S++){_[S]=[];let g=b.clone().lerp(w,S/y),M=T.clone().lerp(w,S/y),C=y-S;for(let L=0;L<=C;L++)L===0&&S===y?_[S][L]=g:_[S][L]=g.clone().lerp(M,L/C)}for(let S=0;S<y;S++)for(let g=0;g<2*(y-S)-1;g++){let M=Math.floor(g/2);g%2===0?(d(_[S][M+1]),d(_[S+1][M]),d(_[S][M])):(d(_[S][M+1]),d(_[S+1][M+1]),d(_[S+1][M]))}}function c(b){let T=new W;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(b),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){let b=new W;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let w=x(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;o.push(w,1-A)}v(),u()}function u(){for(let b=0;b<o.length;b+=6){let T=o[b+0],w=o[b+2],A=o[b+4],y=Math.max(T,w,A),_=Math.min(T,w,A);y>.9&&_<.1&&(T<.2&&(o[b+0]+=1),w<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,T){let w=b*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function v(){let b=new W,T=new W,w=new W,A=new W,y=new qt,_=new qt,S=new qt;for(let g=0,M=0;g<r.length;g+=9,M+=6){b.set(r[g+0],r[g+1],r[g+2]),T.set(r[g+3],r[g+4],r[g+5]),w.set(r[g+6],r[g+7],r[g+8]),y.set(o[M+0],o[M+1]),_.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),A.copy(b).add(T).add(w).divideScalar(3);let C=x(A);E(y,M+0,b,C),E(_,M+2,T,C),E(S,M+4,w,C)}}function E(b,T,w,A){A<0&&b.x===1&&(o[T]=b.x-1),w.x===0&&w.z===0&&(o[T]=A/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Da=class n extends La{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ls=class n extends La{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Pn=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],v=[],E=[],x=[];for(let p=0;p<h;p++){let b=p*d-o;for(let T=0;T<c;T++){let w=T*u-r;v.push(w,-b,0),E.push(0,0,1),x.push(T/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let T=b+c*p,w=b+c*(p+1),A=b+1+c*(p+1),y=b+1+c*p;f.push(T,w,y),f.push(w,A,y)}this.setIndex(f),this.setAttribute("position",new ue(v,3)),this.setAttribute("normal",new ue(E,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ns=class n extends Ee{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new W,v=new qt;for(let E=0;E<=s;E++){for(let x=0;x<=i;x++){let p=r+x/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let E=0;E<s;E++){let x=E*(i+1);for(let p=0;p<i;p++){let b=p+x,T=b,w=b+i+1,A=b+i+2,y=b+1;a.push(T,w,y),a.push(w,A,y)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ua=class n extends Ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new W,u=new W,d=new W;for(let f=0;f<=i;f++)for(let v=0;v<=s;v++){let E=v/s*r,x=f/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(E),u.y=(t+e*Math.cos(x))*Math.sin(E),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(E),h.y=t*Math.sin(E),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=s;v++){let E=(s+1)*f+v-1,x=(s+1)*(f-1)+v-1,p=(s+1)*(f-1)+v,b=(s+1)*f+v;o.push(E,x,b),o.push(x,p,b)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ye=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qo=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tl=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ko(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function jg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends Fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:r=t,a=2*e-i;break;case _h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:o=t,l=2*i-e;break;case _h:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(i-e)/(s-e),E=v*v,x=E*v,p=-d*x+2*d*E-d*v,b=(1+d)*x+(-1.5-2*d)*E+(-.5+d)*v+1,T=(-1-f)*x+(1.5+f)*E+.5*v,w=f*x-f*E;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+b*o[c+A]+T*o[l+A]+w*o[u+A];return r}},nl=class extends Fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},il=class extends Fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&jg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let v=0;v!==i;++v){let E=e[u+v];if(E!==e[d+v]||E!==e[f+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=$o;var cs=class extends Wn{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=_a;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Wn{};sl.prototype.ValueTypeName="color";var rl=class extends Wn{};rl.prototype.ValueTypeName="number";var al=class extends Fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},Na=class extends Wn{InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Wn{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=_a;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Wn{};ol.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null}}},Hf=new ll,cl=class{constructor(t){this.manager=t!==void 0?t:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Bs=class extends Fa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xh=new se,Wd=new W,$d=new W,bh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),$d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($d),e.updateMatrixWorld(),xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vi=class extends Ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sh=class extends bh{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new Sh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hl=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var qh="\\[\\]\\.:\\/",Qg=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",t0="[^"+qh.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),n0=/(WCOD+)?/.source.replace("WCOD",t0),i0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),r0=new RegExp("^"+e0+n0+i0+s0+"$"),a0=["material","materials","bones","map"],wh=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(t){let e=r0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=wh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z_=new Float32Array(1);var Xd=new se,Ba=class{constructor(t,e,i=0,s=1/0){this.ray=new Ta(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xd),this}intersectObject(t,e=!0,i=[]){return Th(t,this,i,e),i.sort(qd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Th(t[s],this,i,e);return i.sort(qd),i}};function qd(n,t){return n.distance-t.distance}function Th(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Th(r[o],t,e,!0)}}function Zh(n,t,e,i){let s=o0(i);switch(e){case Nh:return n*t;case Bh:return n*t;case Oh:return n*t*2;case Tl:return n*t/s.components*s.byteLength;case Al:return n*t/s.components*s.byteLength;case kh:return n*t*2/s.components*s.byteLength;case El:return n*t*2/s.components*s.byteLength;case Fh:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case Cl:return n*t*4/s.components*s.byteLength;case za:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:case Ll:return Math.max(n,16)*Math.max(t,8)/4;case Rl:case Pl:return Math.max(n,8)*Math.max(t,8)/2;case Dl:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Jl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zh:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ql:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(n){switch(n){case xi:case Lh:return{byteLength:1,components:1};case Ir:case Dh:case Pr:return{byteLength:2,components:1};case Sl:case wl:return{byteLength:2,components:4};case ds:case bl:case oi:return{byteLength:4,components:1};case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);function dp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function l0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){let v=u[d],E=u[f];E.start<=v.start+v.count+1?v.count=Math.max(v.count,E.start+E.count-v.start):(++d,u[d]=E)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){let E=u[f];n.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,b0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,S0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,L0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,U0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,e1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,n1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,o1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,l1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,v1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,O1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,q1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,j1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ix=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ax=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ex=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ix=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ux=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:d0,alphatest_fragment:f0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:x0,batching_vertex:v0,begin_vertex:y0,beginnormal_vertex:_0,bsdfs:M0,iridescence_fragment:b0,bumpmap_pars_fragment:S0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:E0,color_fragment:C0,color_pars_fragment:R0,color_pars_vertex:I0,color_vertex:P0,common:L0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:U0,displacementmap_pars_vertex:N0,displacementmap_vertex:F0,emissivemap_fragment:B0,emissivemap_pars_fragment:O0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:V0,envmap_common_pars_fragment:H0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:e1,envmap_vertex:$0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:t1,lights_toon_fragment:n1,lights_toon_pars_fragment:i1,lights_phong_fragment:s1,lights_phong_pars_fragment:r1,lights_physical_fragment:a1,lights_physical_pars_fragment:o1,lights_fragment_begin:l1,lights_fragment_maps:c1,lights_fragment_end:h1,logdepthbuf_fragment:u1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:x1,map_particle_pars_fragment:v1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:_1,morphinstance_vertex:M1,morphcolor_vertex:b1,morphnormal_vertex:S1,morphtarget_pars_vertex:w1,morphtarget_vertex:T1,normal_fragment_begin:A1,normal_fragment_maps:E1,normal_pars_fragment:C1,normal_pars_vertex:R1,normal_vertex:I1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:U1,iridescence_pars_fragment:N1,opaque_fragment:F1,packing:B1,premultiplied_alpha_fragment:O1,project_vertex:k1,dithering_fragment:z1,dithering_pars_fragment:V1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:$1,shadowmap_vertex:X1,shadowmask_pars_fragment:q1,skinbase_vertex:Y1,skinning_pars_vertex:Z1,skinning_vertex:J1,skinnormal_vertex:K1,specularmap_fragment:j1,specularmap_pars_fragment:Q1,tonemapping_fragment:tx,tonemapping_pars_fragment:ex,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:sx,uv_pars_vertex:rx,uv_vertex:ax,worldpos_vertex:ox,background_vert:lx,background_frag:cx,backgroundCube_vert:hx,backgroundCube_frag:ux,cube_vert:dx,cube_frag:fx,depth_vert:px,depth_frag:mx,distanceRGBA_vert:gx,distanceRGBA_frag:xx,equirect_vert:vx,equirect_frag:yx,linedashed_vert:_x,linedashed_frag:Mx,meshbasic_vert:bx,meshbasic_frag:Sx,meshlambert_vert:wx,meshlambert_frag:Tx,meshmatcap_vert:Ax,meshmatcap_frag:Ex,meshnormal_vert:Cx,meshnormal_frag:Rx,meshphong_vert:Ix,meshphong_frag:Px,meshphysical_vert:Lx,meshphysical_frag:Dx,meshtoon_vert:Ux,meshtoon_frag:Nx,points_vert:Fx,points_frag:Bx,shadow_vert:Ox,shadow_frag:kx,sprite_vert:zx,sprite_frag:Vx},_t={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},vi={basic:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:tn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:tn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:tn([_t.points,_t.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:tn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:tn([_t.common,_t.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:tn([_t.sprite,_t.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:tn([_t.common,_t.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:tn([_t.lights,_t.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};vi.physical={uniforms:tn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var ec={r:0,b:0,g:0},Hs=new Rn,Hx=new se;function Gx(n,t,e,i,s,r,o){let a=new Ht(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function v(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?e:t).get(w)),w}function E(T){let w=!1,A=v(T);A===null?p(a,l):A&&A.isColor&&(p(A,1),w=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(T,w){let A=v(w);A&&(A.isCubeTexture||A.mapping===Oa)?(h===void 0&&(h=new jt(new pi(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Vs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hs.copy(w.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(Hs)),h.material.toneMapped=ie.getTransfer(A.colorSpace)!==me,(u!==A||d!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new jt(new Pn(2,2),new ke({name:"BackgroundMaterial",uniforms:Vs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ie.getTransfer(A.colorSpace)!==me,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,w){T.getRGB(ec,Xh(n)),i.buffers.color.setClear(ec.r,ec.g,ec.b,w,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:E,addToRenderList:x,dispose:b}}function Wx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,C,L,F,V){let j=!1,Z=u(F,L,C);r!==Z&&(r=Z,c(r.object)),j=f(M,F,L,V),j&&v(M,F,L,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,w(M,C,L,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,C,L){let F=L.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let j=V[C.id];j===void 0&&(j={},V[C.id]=j);let Z=j[F];return Z===void 0&&(Z=d(l()),j[F]=Z),Z}function d(M){let C=[],L=[],F=[];for(let V=0;V<e;V++)C[V]=0,L[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,C,L,F){let V=r.attributes,j=C.attributes,Z=0,lt=L.getAttributes();for(let q in lt)if(lt[q].location>=0){let pt=V[q],ot=j[q];if(ot===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),pt===void 0||pt.attribute!==ot||ot&&pt.data!==ot.data)return!0;Z++}return r.attributesNum!==Z||r.index!==F}function v(M,C,L,F){let V={},j=C.attributes,Z=0,lt=L.getAttributes();for(let q in lt)if(lt[q].location>=0){let pt=j[q];pt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));let ot={};ot.attribute=pt,pt&&pt.data&&(ot.data=pt.data),V[q]=ot,Z++}r.attributes=V,r.attributesNum=Z,r.index=F}function E(){let M=r.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function x(M){p(M,0)}function p(M,C){let L=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;L[M]=1,F[M]===0&&(n.enableVertexAttribArray(M),F[M]=1),V[M]!==C&&(n.vertexAttribDivisor(M,C),V[M]=C)}function b(){let M=r.newAttributes,C=r.enabledAttributes;for(let L=0,F=C.length;L<F;L++)C[L]!==M[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function T(M,C,L,F,V,j,Z){Z===!0?n.vertexAttribIPointer(M,C,L,V,j):n.vertexAttribPointer(M,C,L,F,V,j)}function w(M,C,L,F){E();let V=F.attributes,j=L.getAttributes(),Z=C.defaultAttributeValues;for(let lt in j){let q=j[lt];if(q.location>=0){let ut=V[lt];if(ut===void 0&&(lt==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),lt==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ut!==void 0){let pt=ut.normalized,ot=ut.itemSize,Rt=t.get(ut);if(Rt===void 0)continue;let Ot=Rt.buffer,J=Rt.type,U=Rt.bytesPerElement,z=J===n.INT||J===n.UNSIGNED_INT||ut.gpuType===bl;if(ut.isInterleavedBufferAttribute){let B=ut.data,Y=B.stride,tt=ut.offset;if(B.isInstancedInterleavedBuffer){for(let at=0;at<q.locationSize;at++)p(q.location+at,B.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let at=0;at<q.locationSize;at++)x(q.location+at);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let at=0;at<q.locationSize;at++)T(q.location+at,ot/q.locationSize,J,pt,Y*U,(tt+ot/q.locationSize*at)*U,z)}else{if(ut.isInstancedBufferAttribute){for(let B=0;B<q.locationSize;B++)p(q.location+B,ut.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let B=0;B<q.locationSize;B++)x(q.location+B);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let B=0;B<q.locationSize;B++)T(q.location+B,ot/q.locationSize,J,pt,ot*U,ot/q.locationSize*B*U,z)}}else if(Z!==void 0){let pt=Z[lt];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(q.location,pt);break;case 3:n.vertexAttrib3fv(q.location,pt);break;case 4:n.vertexAttrib4fv(q.location,pt);break;default:n.vertexAttrib1fv(q.location,pt)}}}}b()}function A(){S();for(let M in i){let C=i[M];for(let L in C){let F=C[L];for(let V in F)h(F[V].object),delete F[V];delete C[L]}delete i[M]}}function y(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let L in C){let F=C[L];for(let V in F)h(F[V].object),delete F[V];delete C[L]}delete i[M.id]}function _(M){for(let C in i){let L=i[C];if(L[M.id]===void 0)continue;let F=L[M.id];for(let V in F)h(F[V].object),delete F[V];delete L[M.id]}}function S(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:g,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfProgram:_,initAttributes:E,enableAttribute:x,disableUnusedAttributes:b}}function $x(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let v=0;for(let E=0;E<u;E++)v+=h[E]*d[E];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Xn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==xi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==oi&&!S)}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:E,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:A,maxSamples:y}}function qx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let v=u.clippingPlanes,E=u.clipIntersection,x=u.clipShadows,p=n.get(u);if(!s||v===null||v.length===0||r&&!x)r?h(null):c();else{let b=r?0:i,T=b*4,w=p.clippingState||null;l.value=w,w=h(v,d,T,f);for(let A=0;A!==T;++A)w[A]=e[A];p.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,v){let E=u!==null?u.length:0,x=null;if(E!==0){if(x=l.value,v!==!0||x===null){let p=f+E*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<p)&&(x=new Float32Array(p));for(let T=0,w=f;T!==E;++T,w+=4)o.copy(u[T]).applyMatrix4(b,a),o.normal.toArray(x,w),x[w+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,x}}function Yx(n){let t=new WeakMap;function e(o,a){return a===yl?o.mapping=Os:a===_l&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===yl||a===_l)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ko(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ur=4,Gf=[.125,.215,.35,.446,.526,.582],$s=20,Jh=new Vi,Wf=new Ht,Kh=null,jh=0,Qh=0,tu=!1,Ws=(1+Math.sqrt(5))/2,Dr=1/Ws,$f=[new W(-Ws,Dr,0),new W(Ws,Dr,0),new W(-Dr,0,Ws),new W(Dr,0,Ws),new W(0,Ws,-Dr),new W(0,Ws,Dr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Zx=new W,sc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Zx}=r;Kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kh,jh,Qh),this._renderer.xr.enabled=tu,t.scissorTest=!1,nc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Pr,format:Xn,colorSpace:Fi,depthBuffer:!1},s=Xf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jx(r)),this._blurMaterial=Kx(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Jh)}_sceneToCubeUV(t,e,i,s,r){let l=new pn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wf),u.toneMapping=Gi,u.autoClear=!1;let v=new qe({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),E=new jt(new pi,v),x=!1,p=t.background;p?p.isColor&&(v.color.copy(p),t.background=null,x=!0):(v.color.copy(Wf),x=!0);for(let b=0;b<6;b++){let T=b%3;T===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):T===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let w=this._cubeSize;nc(s,T*w,b>2?w:0,w,w),u.setRenderTarget(s),x&&u.render(E,l),u.render(t,l)}E.geometry.dispose(),E.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Os||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;nc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Jh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$f[(s-r-1)%$f.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new jt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$s-1),E=r/v,x=isFinite(r)?1+Math.floor(h*E):$s;x>$s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${$s}`);let p=[],b=0;for(let _=0;_<$s;++_){let S=_/E,g=Math.exp(-S*S/2);p.push(g),_===0?b+=g:_<x&&(b+=2*g)}for(let _=0;_<p.length;_++)p[_]=p[_]/b;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=v,d.mipInt.value=T-i;let w=this._sizeLods[s],A=3*w*(s>T-Ur?s-T+Ur:0),y=4*(this._cubeSize-w);nc(e,A,y,3*w,2*w),l.setRenderTarget(e),l.render(u,Jh)}};function Jx(n){let t=[],e=[],i=[],s=n,r=n-Ur+1+Gf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ur?l=Gf[o-n+Ur-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,E=3,x=2,p=1,b=new Float32Array(E*v*f),T=new Float32Array(x*v*f),w=new Float32Array(p*v*f);for(let y=0;y<f;y++){let _=y%3*2/3-1,S=y>2?0:-1,g=[_,S,0,_+2/3,S,0,_+2/3,S+1,0,_,S,0,_+2/3,S+1,0,_,S+1,0];b.set(g,E*v*y),T.set(d,x*v*y);let M=[y,y,y,y,y,y];w.set(M,p*v*y)}let A=new Ee;A.setAttribute("position",new ve(b,E)),A.setAttribute("uv",new ve(T,x)),A.setAttribute("faceIndex",new ve(w,p)),t.push(A),s>Ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xf(n,t,e){let i=new Gn(n,t,e);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Kx(n,t,e){let i=new Float32Array($s),s=new W(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function qf(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Yf(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function hu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===yl||l===_l,h=l===Os||l===ks;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new sc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new sc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Qx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function tv(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,v=u.attributes.position,E=0;if(f!==null){let b=f.array;E=f.version;for(let T=0,w=b.length;T<w;T+=3){let A=b[T+0],y=b[T+1],_=b[T+2];d.push(A,y,y,_,_,A)}}else if(v!==void 0){let b=v.array;E=v.version;for(let T=0,w=b.length/3-1;T<w;T+=3){let A=T+0,y=T+1,_=T+2;d.push(A,y,y,_,_,A)}}else return;let x=new($h(d)?Ea:Aa)(d,1);x.version=E;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ev(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,v){v!==0&&(n.drawElementsInstanced(i,f,r,d*o,v),e.update(f,i,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,v);let x=0;for(let p=0;p<v;p++)x+=f[p];e.update(x,i,1)}function u(d,f,v,E){if(v===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],E[p]);else{x.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,E,0,v);let p=0;for(let b=0;b<v;b++)p+=f[b]*E[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function iv(n,t,e){let i=new WeakMap,s=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let g=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;f===!0&&(T=1),v===!0&&(T=2),E===!0&&(T=3);let w=a.attributes.position.count*T,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*A*4*u),_=new wa(y,w,A,u);_.type=oi,_.needsUpdate=!0;let S=T*4;for(let M=0;M<u;M++){let C=x[M],L=p[M],F=b[M],V=w*A*4*M;for(let j=0;j<C.count;j++){let Z=j*S;f===!0&&(s.fromBufferAttribute(C,j),y[V+Z+0]=s.x,y[V+Z+1]=s.y,y[V+Z+2]=s.z,y[V+Z+3]=0),v===!0&&(s.fromBufferAttribute(L,j),y[V+Z+4]=s.x,y[V+Z+5]=s.y,y[V+Z+6]=s.z,y[V+Z+7]=0),E===!0&&(s.fromBufferAttribute(F,j),y[V+Z+8]=s.x,y[V+Z+9]=s.y,y[V+Z+10]=s.z,y[V+Z+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new qt(w,A)},i.set(a,d),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let E=0;E<c.length;E++)f+=c[E];let v=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function sv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var fp=new rn,Zf=new Pa(1,1),pp=new wa,mp=new Zo,gp=new Ra,Jf=[],Kf=[],jf=new Float32Array(16),Qf=new Float32Array(9),tp=new Float32Array(4);function Br(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rc(n,t){let e=Kf[t];e===void 0&&(e=new Int32Array(t),Kf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function cv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),Ve(e,i)}}function hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,i))return;Qf.set(i),n.uniformMatrix3fv(this.addr,!1,Qf),Ve(e,i)}}function uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),Ve(e,i)}}function dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function _v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zf.compareFunction=Hh,r=Zf):r=fp,e.setTexture2D(t||r,s)}function Mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mp,s)}function bv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gp,s)}function Sv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pp,s)}function wv(n){switch(n){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return vv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Tv(n,t){n.uniform1fv(this.addr,t)}function Av(n,t){let e=Br(t,this.size,2);n.uniform2fv(this.addr,e)}function Ev(n,t){let e=Br(t,this.size,3);n.uniform3fv(this.addr,e)}function Cv(n,t){let e=Br(t,this.size,4);n.uniform4fv(this.addr,e)}function Rv(n,t){let e=Br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Iv(n,t){let e=Br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Pv(n,t){let e=Br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Lv(n,t){n.uniform1iv(this.addr,t)}function Dv(n,t){n.uniform2iv(this.addr,t)}function Uv(n,t){n.uniform3iv(this.addr,t)}function Nv(n,t){n.uniform4iv(this.addr,t)}function Fv(n,t){n.uniform1uiv(this.addr,t)}function Bv(n,t){n.uniform2uiv(this.addr,t)}function Ov(n,t){n.uniform3uiv(this.addr,t)}function kv(n,t){n.uniform4uiv(this.addr,t)}function zv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fp,r[o])}function Vv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mp,r[o])}function Hv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gp,r[o])}function Gv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pp,r[o])}function Wv(n){switch(n){case 5126:return Tv;case 35664:return Av;case 35665:return Ev;case 35666:return Cv;case 35674:return Rv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Uv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Bv;case 36295:return Ov;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}var nu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wv(e.type)}},iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}},su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},eu=/(\w+)(\])?(\[|\.)?/g;function ep(n,t){n.seq.push(t),n.map[t.id]=t}function $v(n,t,e){let i=n.name,s=i.length;for(eu.lastIndex=0;;){let r=eu.exec(i),o=eu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ep(e,c===void 0?new nu(a,n,t):new iu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new su(a),ep(e,u)),e=u}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$v(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function np(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Xv=37297,qv=0;function Yv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ip=new Yt;function Zv(n){ie._getMatrix(ip,ie.workingColorSpace,n);let t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Ma:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Yv(n.getShaderSource(t),o)}else return s}function Jv(n,t){let e=Zv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kv(n,t){let e;switch(t){case xf:e="Linear";break;case vf:e="Reinhard";break;case yf:e="Cineon";break;case _f:e="ACESFilmic";break;case bf:e="AgX";break;case Sf:e="Neutral";break;case Mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new W;function jv(){ie.getLuminanceCoefficients(ic);let n=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function ty(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ey(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xa(n){return n!==""}function rp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ap(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(ny,sy)}var iy=new Map;function sy(n,t){let e=Jt[t];if(e===void 0){let i=iy.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ru(e)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(n){return n.replace(ry,ay)}function ay(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function oy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Rr?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function ly(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Os:case ks:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function hy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ih:t="ENVMAP_BLENDING_MULTIPLY";break;case mf:t="ENVMAP_BLENDING_MIX";break;case gf:t="ENVMAP_BLENDING_ADD";break}return t}function uy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function dy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=oy(e),c=ly(e),h=cy(e),u=hy(e),d=uy(e),f=Qv(e),v=ty(r),E=s.createProgram(),x,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Xa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Xa).join(`
`),p.length>0&&(p+=`
`)):(x=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),p=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Gi?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Jv("linearToOutputTexel",e.outputColorSpace),jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),o=ru(o),o=rp(o,e),o=ap(o,e),a=ru(a),a=rp(a,e),a=ap(a,e),o=op(o),a=op(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=b+x+o,w=b+p+a,A=np(s,s.VERTEX_SHADER,T),y=np(s,s.FRAGMENT_SHADER,w);s.attachShader(E,A),s.attachShader(E,y),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function _(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(E).trim(),F=s.getShaderInfoLog(A).trim(),V=s.getShaderInfoLog(y).trim(),j=!0,Z=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,E,A,y);else{let lt=sp(s,A,"vertex"),q=sp(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+lt+`
`+q)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||V==="")&&(Z=!1);Z&&(C.diagnostics={runnable:j,programLog:L,vertexShader:{log:F,prefix:x},fragmentShader:{log:V,prefix:p}})}s.deleteShader(A),s.deleteShader(y),S=new Nr(s,E),g=ey(s,E)}let S;this.getUniforms=function(){return S===void 0&&_(this),S};let g;this.getAttributes=function(){return g===void 0&&_(this),g};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(E,Xv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qv++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=A,this.fragmentShader=y,this}var fy=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ou(t),e.set(t,i)),i}},ou=class{constructor(t){this.id=fy++,this.code=t,this.usedTimes=0}};function py(n,t,e,i,s,r,o){let a=new wr,l=new au,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,M,C,L,F){let V=L.fog,j=F.geometry,Z=g.isMeshStandardMaterial?L.environment:null,lt=(g.isMeshStandardMaterial?e:t).get(g.envMap||Z),q=lt&&lt.mapping===Oa?lt.image.height:null,ut=v[g.type];g.precision!==null&&(f=s.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ot=pt!==void 0?pt.length:0,Rt=0;j.morphAttributes.position!==void 0&&(Rt=1),j.morphAttributes.normal!==void 0&&(Rt=2),j.morphAttributes.color!==void 0&&(Rt=3);let Ot,J,U,z;if(ut){let fe=vi[ut];Ot=fe.vertexShader,J=fe.fragmentShader}else Ot=g.vertexShader,J=g.fragmentShader,l.update(g),U=l.getVertexShaderID(g),z=l.getFragmentShaderID(g);let B=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),tt=F.isInstancedMesh===!0,at=F.isBatchedMesh===!0,bt=!!g.map,xt=!!g.matcap,It=!!lt,N=!!g.aoMap,Ut=!!g.lightMap,Gt=!!g.bumpMap,Vt=!!g.normalMap,Ft=!!g.displacementMap,te=!!g.emissiveMap,Lt=!!g.metalnessMap,D=!!g.roughnessMap,R=g.anisotropy>0,m=g.clearcoat>0,I=g.dispersion>0,O=g.iridescence>0,k=g.sheen>0,K=g.transmission>0,nt=R&&!!g.anisotropyMap,it=m&&!!g.clearcoatMap,At=m&&!!g.clearcoatNormalMap,H=m&&!!g.clearcoatRoughnessMap,ct=O&&!!g.iridescenceMap,mt=O&&!!g.iridescenceThicknessMap,Nt=k&&!!g.sheenColorMap,yt=k&&!!g.sheenRoughnessMap,Dt=!!g.specularMap,Wt=!!g.specularColorMap,de=!!g.specularIntensityMap,G=K&&!!g.transmissionMap,Mt=K&&!!g.thicknessMap,rt=!!g.gradientMap,ht=!!g.alphaMap,Tt=g.alphaTest>0,wt=!!g.alphaHash,Zt=!!g.extensions,Re=Gi;g.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Re=n.toneMapping);let Ke={shaderID:ut,shaderType:g.type,shaderName:g.name,vertexShader:Ot,fragmentShader:J,defines:g.defines,customVertexShaderID:U,customFragmentShaderID:z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:at,batchingColor:at&&F._colorsTexture!==null,instancing:tt,instancingColor:tt&&F.instanceColor!==null,instancingMorph:tt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:B===null?n.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Fi,alphaToCoverage:!!g.alphaToCoverage,map:bt,matcap:xt,envMap:It,envMapMode:It&&lt.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:Ut,bumpMap:Gt,normalMap:Vt,displacementMap:d&&Ft,emissiveMap:te,normalMapObjectSpace:Vt&&g.normalMapType===Ef,normalMapTangentSpace:Vt&&g.normalMapType===Vh,metalnessMap:Lt,roughnessMap:D,anisotropy:R,anisotropyMap:nt,clearcoat:m,clearcoatMap:it,clearcoatNormalMap:At,clearcoatRoughnessMap:H,dispersion:I,iridescence:O,iridescenceMap:ct,iridescenceThicknessMap:mt,sheen:k,sheenColorMap:Nt,sheenRoughnessMap:yt,specularMap:Dt,specularColorMap:Wt,specularIntensityMap:de,transmission:K,transmissionMap:G,thicknessMap:Mt,gradientMap:rt,opaque:g.transparent===!1&&g.blending===Hn&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:Tt,alphaHash:wt,combine:g.combine,mapUv:bt&&E(g.map.channel),aoMapUv:N&&E(g.aoMap.channel),lightMapUv:Ut&&E(g.lightMap.channel),bumpMapUv:Gt&&E(g.bumpMap.channel),normalMapUv:Vt&&E(g.normalMap.channel),displacementMapUv:Ft&&E(g.displacementMap.channel),emissiveMapUv:te&&E(g.emissiveMap.channel),metalnessMapUv:Lt&&E(g.metalnessMap.channel),roughnessMapUv:D&&E(g.roughnessMap.channel),anisotropyMapUv:nt&&E(g.anisotropyMap.channel),clearcoatMapUv:it&&E(g.clearcoatMap.channel),clearcoatNormalMapUv:At&&E(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&E(g.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&E(g.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&E(g.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&E(g.sheenColorMap.channel),sheenRoughnessMapUv:yt&&E(g.sheenRoughnessMap.channel),specularMapUv:Dt&&E(g.specularMap.channel),specularColorMapUv:Wt&&E(g.specularColorMap.channel),specularIntensityMapUv:de&&E(g.specularIntensityMap.channel),transmissionMapUv:G&&E(g.transmissionMap.channel),thicknessMapUv:Mt&&E(g.thicknessMap.channel),alphaMapUv:ht&&E(g.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Vt||R),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(bt||ht),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:bt&&g.map.isVideoTexture===!0&&ie.getTransfer(g.map.colorSpace)===me,decodeVideoTextureEmissive:te&&g.emissiveMap.isVideoTexture===!0&&ie.getTransfer(g.emissiveMap.colorSpace)===me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Pe,flipSided:g.side===an,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Zt&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&g.extensions.multiDraw===!0||at)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)M.push(C),M.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(b(M,g),T(M,g),M.push(n.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function b(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapCubeUVHeight),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.morphAttributeCount),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function T(g,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),g.push(a.mask)}function w(g){let M=v[g.type],C;if(M){let L=vi[M];C=zf.clone(L.uniforms)}else C=g.uniforms;return C}function A(g,M){let C;for(let L=0,F=h.length;L<F;L++){let V=h[L];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new dy(n,M,g,r),h.push(C)),C}function y(g){if(--g.usedTimes===0){let M=h.indexOf(g);h[M]=h[h.length-1],h.pop(),g.destroy()}}function _(g){l.remove(g)}function S(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:w,acquireProgram:A,releaseProgram:y,releaseShaderCache:_,programs:h,dispose:S}}function my(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function gy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,v,E,x){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:E,group:x},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=E,p.group=x),t++,p}function a(u,d,f,v,E,x){let p=o(u,d,f,v,E,x);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,v,E,x){let p=o(u,d,f,v,E,x);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||gy),i.length>1&&i.sort(d||cp),s.length>1&&s.sort(d||cp)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function xy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new hp,n.set(i,[o])):s>=r.length?(o=new hp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function vy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Ht};break;case"SpotLight":e={position:new W,direction:new W,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function yy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _y=0;function My(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function by(n){let t=new vy,e=yy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new se,o=new se;function a(c){let h=0,u=0,d=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let f=0,v=0,E=0,x=0,p=0,b=0,T=0,w=0,A=0,y=0,_=0;c.sort(My);for(let g=0,M=c.length;g<M;g++){let C=c[g],L=C.color,F=C.intensity,V=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*F,u+=L.g*F,d+=L.b*F;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(C.sh.coefficients[Z],F);_++}else if(C.isDirectionalLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let lt=C.shadow,q=e.get(C);q.shadowIntensity=lt.intensity,q.shadowBias=lt.bias,q.shadowNormalBias=lt.normalBias,q.shadowRadius=lt.radius,q.shadowMapSize=lt.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=C.shadow.matrix,b++}i.directional[f]=Z,f++}else if(C.isSpotLight){let Z=t.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(L).multiplyScalar(F),Z.distance=V,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,i.spot[E]=Z;let lt=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,lt.updateMatrices(C),C.castShadow&&y++),i.spotLightMatrix[E]=lt.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=lt.intensity,q.shadowBias=lt.bias,q.shadowNormalBias=lt.normalBias,q.shadowRadius=lt.radius,q.shadowMapSize=lt.mapSize,i.spotShadow[E]=q,i.spotShadowMap[E]=j,w++}E++}else if(C.isRectAreaLight){let Z=t.get(C);Z.color.copy(L).multiplyScalar(F),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=Z,x++}else if(C.isPointLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let lt=C.shadow,q=e.get(C);q.shadowIntensity=lt.intensity,q.shadowBias=lt.bias,q.shadowNormalBias=lt.normalBias,q.shadowRadius=lt.radius,q.shadowMapSize=lt.mapSize,q.shadowCameraNear=lt.camera.near,q.shadowCameraFar=lt.camera.far,i.pointShadow[v]=q,i.pointShadowMap[v]=j,i.pointShadowMatrix[v]=C.shadow.matrix,T++}i.point[v]=Z,v++}else if(C.isHemisphereLight){let Z=t.get(C);Z.skyColor.copy(C.color).multiplyScalar(F),Z.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[p]=Z,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let S=i.hash;(S.directionalLength!==f||S.pointLength!==v||S.spotLength!==E||S.rectAreaLength!==x||S.hemiLength!==p||S.numDirectionalShadows!==b||S.numPointShadows!==T||S.numSpotShadows!==w||S.numSpotMaps!==A||S.numLightProbes!==_)&&(i.directional.length=f,i.spot.length=E,i.rectArea.length=x,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=w+A-y,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=_,S.directionalLength=f,S.pointLength=v,S.spotLength=E,S.rectAreaLength=x,S.hemiLength=p,S.numDirectionalShadows=b,S.numPointShadows=T,S.numSpotShadows=w,S.numSpotMaps=A,S.numLightProbes=_,i.version=_y++)}function l(c,h){let u=0,d=0,f=0,v=0,E=0,x=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let T=c[p];if(T.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),u++}else if(T.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),f++}else if(T.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(T.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),d++}else if(T.isHemisphereLight){let w=i.hemi[E];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(x),E++}}}return{setup:a,setupView:l,state:i}}function up(n){let t=new by(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new up(n),t.set(s,[a])):r>=o.length?(a=new up(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ay(n,t,e){let i=new Cr,s=new qt,r=new qt,o=new Ae,a=new Qo({depthPacking:Af}),l=new tl,c={},h=e.maxTextureSize,u={[Ni]:an,[an]:Ni,[Pe]:Pe},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:wy,fragmentShader:Ty}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new Ee;v.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new jt(v,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eh;let p=this.type;this.render=function(y,_,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;let g=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Hi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=p!==gi&&this.type===gi,V=p===gi&&this.type!==gi;for(let j=0,Z=y.length;j<Z;j++){let lt=y[j],q=lt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ut=q.getFrameExtents();if(s.multiply(ut),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,q.mapSize.y=r.y)),q.map===null||F===!0||V===!0){let ot=this.type!==gi?{minFilter:gn,magFilter:gn}:{};q.map!==null&&q.map.dispose(),q.map=new Gn(s.x,s.y,ot),q.map.texture.name=lt.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let pt=q.getViewportCount();for(let ot=0;ot<pt;ot++){let Rt=q.getViewport(ot);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),L.viewport(o),q.updateMatrices(lt,ot),i=q.getFrustum(),w(_,S,q.camera,lt,this.type)}q.isPointLightShadow!==!0&&this.type===gi&&b(q,S),q.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(g,M,C)};function b(y,_){let S=t.update(E);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Gn(s.x,s.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(_,null,S,d,E,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(_,null,S,f,E,null)}function T(y,_,S,g){let M=null,C=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)M=C;else if(M=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let L=M.uuid,F=_.uuid,V=c[L];V===void 0&&(V={},c[L]=V);let j=V[F];j===void 0&&(j=M.clone(),V[F]=j,_.addEventListener("dispose",A)),M=j}if(M.visible=_.visible,M.wireframe=_.wireframe,g===gi?M.side=_.shadowSide!==null?_.shadowSide:_.side:M.side=_.shadowSide!==null?_.shadowSide:u[_.side],M.alphaMap=_.alphaMap,M.alphaTest=_.alphaTest,M.map=_.map,M.clipShadows=_.clipShadows,M.clippingPlanes=_.clippingPlanes,M.clipIntersection=_.clipIntersection,M.displacementMap=_.displacementMap,M.displacementScale=_.displacementScale,M.displacementBias=_.displacementBias,M.wireframeLinewidth=_.wireframeLinewidth,M.linewidth=_.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=n.properties.get(M);L.light=S}return M}function w(y,_,S,g,M){if(y.visible===!1)return;if(y.layers.test(_.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===gi)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let F=t.update(y),V=y.material;if(Array.isArray(V)){let j=F.groups;for(let Z=0,lt=j.length;Z<lt;Z++){let q=j[Z],ut=V[q.materialIndex];if(ut&&ut.visible){let pt=T(y,ut,g,M);y.onBeforeShadow(n,y,_,S,F,pt,q),n.renderBufferDirect(S,null,F,pt,y,q),y.onAfterShadow(n,y,_,S,F,pt,q)}}}else if(V.visible){let j=T(y,V,g,M);y.onBeforeShadow(n,y,_,S,F,j,null),n.renderBufferDirect(S,null,F,j,y,null),y.onAfterShadow(n,y,_,S,F,j,null)}}let L=y.children;for(let F=0,V=L.length;F<V;F++)w(L[F],_,S,g,M)}function A(y){y.target.removeEventListener("dispose",A);for(let S in c){let g=c[S],M=y.target.uuid;M in g&&(g[M].dispose(),delete g[M])}}}var Ey={[dl]:fl,[pl]:xl,[ml]:vl,[Ps]:gl,[fl]:dl,[xl]:pl,[vl]:ml,[gl]:Ps};function Cy(n,t){function e(){let G=!1,Mt=new Ae,rt=null,ht=new Ae(0,0,0,0);return{setMask:function(Tt){rt!==Tt&&!G&&(n.colorMask(Tt,Tt,Tt,Tt),rt=Tt)},setLocked:function(Tt){G=Tt},setClear:function(Tt,wt,Zt,Re,Ke){Ke===!0&&(Tt*=Re,wt*=Re,Zt*=Re),Mt.set(Tt,wt,Zt,Re),ht.equals(Mt)===!1&&(n.clearColor(Tt,wt,Zt,Re),ht.copy(Mt))},reset:function(){G=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let G=!1,Mt=!1,rt=null,ht=null,Tt=null;return{setReversed:function(wt){if(Mt!==wt){let Zt=t.get("EXT_clip_control");Mt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);let Re=Tt;Tt=null,this.setClear(Re)}Mt=wt},getReversed:function(){return Mt},setTest:function(wt){wt?B(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(wt){rt!==wt&&!G&&(n.depthMask(wt),rt=wt)},setFunc:function(wt){if(Mt&&(wt=Ey[wt]),ht!==wt){switch(wt){case dl:n.depthFunc(n.NEVER);break;case fl:n.depthFunc(n.ALWAYS);break;case pl:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case ml:n.depthFunc(n.EQUAL);break;case gl:n.depthFunc(n.GEQUAL);break;case xl:n.depthFunc(n.GREATER);break;case vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=wt}},setLocked:function(wt){G=wt},setClear:function(wt){Tt!==wt&&(Mt&&(wt=1-wt),n.clearDepth(wt),Tt=wt)},reset:function(){G=!1,rt=null,ht=null,Tt=null,Mt=!1}}}function s(){let G=!1,Mt=null,rt=null,ht=null,Tt=null,wt=null,Zt=null,Re=null,Ke=null;return{setTest:function(fe){G||(fe?B(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(fe){Mt!==fe&&!G&&(n.stencilMask(fe),Mt=fe)},setFunc:function(fe,ti,Ai){(rt!==fe||ht!==ti||Tt!==Ai)&&(n.stencilFunc(fe,ti,Ai),rt=fe,ht=ti,Tt=Ai)},setOp:function(fe,ti,Ai){(wt!==fe||Zt!==ti||Re!==Ai)&&(n.stencilOp(fe,ti,Ai),wt=fe,Zt=ti,Re=Ai)},setLocked:function(fe){G=fe},setClear:function(fe){Ke!==fe&&(n.clearStencil(fe),Ke=fe)},reset:function(){G=!1,Mt=null,rt=null,ht=null,Tt=null,wt=null,Zt=null,Re=null,Ke=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],v=null,E=!1,x=null,p=null,b=null,T=null,w=null,A=null,y=null,_=new Ht(0,0,0),S=0,g=!1,M=null,C=null,L=null,F=null,V=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,lt=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=lt>=1):q.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=lt>=2);let ut=null,pt={},ot=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),Ot=new Ae().fromArray(ot),J=new Ae().fromArray(Rt);function U(G,Mt,rt,ht){let Tt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(G,wt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<rt;Zt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(Mt+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return wt}let z={};z[n.TEXTURE_2D]=U(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=U(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=U(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=U(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(n.DEPTH_TEST),o.setFunc(Ps),Gt(!1),Vt(Ah),B(n.CULL_FACE),N(Hi);function B(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function Y(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function tt(G,Mt){return u[G]!==Mt?(n.bindFramebuffer(G,Mt),u[G]=Mt,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Mt),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function at(G,Mt){let rt=f,ht=!1;if(G){rt=d.get(Mt),rt===void 0&&(rt=[],d.set(Mt,rt));let Tt=G.textures;if(rt.length!==Tt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Zt=Tt.length;wt<Zt;wt++)rt[wt]=n.COLOR_ATTACHMENT0+wt;rt.length=Tt.length,ht=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(rt)}function bt(G){return v!==G?(n.useProgram(G),v=G,!0):!1}let xt={[rs]:n.FUNC_ADD,[Kd]:n.FUNC_SUBTRACT,[jd]:n.FUNC_REVERSE_SUBTRACT};xt[Qd]=n.MIN,xt[tf]=n.MAX;let It={[ef]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[Vo]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[af]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[Ho]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[of]:n.ONE_MINUS_DST_ALPHA,[uf]:n.CONSTANT_COLOR,[df]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function N(G,Mt,rt,ht,Tt,wt,Zt,Re,Ke,fe){if(G===Hi){E===!0&&(Y(n.BLEND),E=!1);return}if(E===!1&&(B(n.BLEND),E=!0),G!==Jd){if(G!==x||fe!==g){if((p!==rs||w!==rs)&&(n.blendEquation(n.FUNC_ADD),p=rs,w=rs),fe)switch(G){case Hn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFunc(n.ONE,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Hn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,T=null,A=null,y=null,_.set(0,0,0),S=0,x=G,g=fe}return}Tt=Tt||Mt,wt=wt||rt,Zt=Zt||ht,(Mt!==p||Tt!==w)&&(n.blendEquationSeparate(xt[Mt],xt[Tt]),p=Mt,w=Tt),(rt!==b||ht!==T||wt!==A||Zt!==y)&&(n.blendFuncSeparate(It[rt],It[ht],It[wt],It[Zt]),b=rt,T=ht,A=wt,y=Zt),(Re.equals(_)===!1||Ke!==S)&&(n.blendColor(Re.r,Re.g,Re.b,Ke),_.copy(Re),S=Ke),x=G,g=!1}function Ut(G,Mt){G.side===Pe?Y(n.CULL_FACE):B(n.CULL_FACE);let rt=G.side===an;Mt&&(rt=!rt),Gt(rt),G.blending===Hn&&G.transparent===!1?N(Hi):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ht=G.stencilWrite;a.setTest(ht),ht&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),te(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?B(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function Vt(G){G!==Yd?(B(n.CULL_FACE),G!==C&&(G===Ah?n.cullFace(n.BACK):G===Zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),C=G}function Ft(G){G!==L&&(Z&&n.lineWidth(G),L=G)}function te(G,Mt,rt){G?(B(n.POLYGON_OFFSET_FILL),(F!==Mt||V!==rt)&&(n.polygonOffset(Mt,rt),F=Mt,V=rt)):Y(n.POLYGON_OFFSET_FILL)}function Lt(G){G?B(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function D(G){G===void 0&&(G=n.TEXTURE0+j-1),ut!==G&&(n.activeTexture(G),ut=G)}function R(G,Mt,rt){rt===void 0&&(ut===null?rt=n.TEXTURE0+j-1:rt=ut);let ht=pt[rt];ht===void 0&&(ht={type:void 0,texture:void 0},pt[rt]=ht),(ht.type!==G||ht.texture!==Mt)&&(ut!==rt&&(n.activeTexture(rt),ut=rt),n.bindTexture(G,Mt||z[G]),ht.type=G,ht.texture=Mt)}function m(){let G=pt[ut];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function k(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function H(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(G){Ot.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Ot.copy(G))}function yt(G){J.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function Dt(G,Mt){let rt=c.get(Mt);rt===void 0&&(rt=new WeakMap,c.set(Mt,rt));let ht=rt.get(G);ht===void 0&&(ht=n.getUniformBlockIndex(Mt,G.name),rt.set(G,ht))}function Wt(G,Mt){let ht=c.get(Mt).get(G);l.get(Mt)!==ht&&(n.uniformBlockBinding(Mt,ht,G.__bindingPointIndex),l.set(Mt,ht))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ut=null,pt={},u={},d=new WeakMap,f=[],v=null,E=!1,x=null,p=null,b=null,T=null,w=null,A=null,y=null,_=new Ht(0,0,0),S=0,g=!1,M=null,C=null,L=null,F=null,V=null,Ot.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:B,disable:Y,bindFramebuffer:tt,drawBuffers:at,useProgram:bt,setBlending:N,setMaterial:Ut,setFlipSided:Gt,setCullFace:Vt,setLineWidth:Ft,setPolygonOffset:te,setScissorTest:Lt,activeTexture:D,bindTexture:R,unbindTexture:m,compressedTexImage2D:I,compressedTexImage3D:O,texImage2D:ct,texImage3D:mt,updateUBOMapping:Dt,uniformBlockBinding:Wt,texStorage2D:At,texStorage3D:H,texSubImage2D:k,texSubImage3D:K,compressedTexSubImage2D:nt,compressedTexSubImage3D:it,scissor:Nt,viewport:yt,reset:de}}function Ry(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,R){return f?new OffscreenCanvas(D,R):Sa("canvas")}function E(D,R,m){let I=1,O=Lt(D);if((O.width>m||O.height>m)&&(I=m/Math.max(O.width,O.height)),I<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let k=Math.floor(I*O.width),K=Math.floor(I*O.height);u===void 0&&(u=v(k,K));let nt=R?v(k,K):u;return nt.width=k,nt.height=K,nt.getContext("2d").drawImage(D,0,0,k,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+k+"x"+K+")."),nt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),D;return D}function x(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(D,R,m,I,O=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let k=R;if(R===n.RED&&(m===n.FLOAT&&(k=n.R32F),m===n.HALF_FLOAT&&(k=n.R16F),m===n.UNSIGNED_BYTE&&(k=n.R8)),R===n.RED_INTEGER&&(m===n.UNSIGNED_BYTE&&(k=n.R8UI),m===n.UNSIGNED_SHORT&&(k=n.R16UI),m===n.UNSIGNED_INT&&(k=n.R32UI),m===n.BYTE&&(k=n.R8I),m===n.SHORT&&(k=n.R16I),m===n.INT&&(k=n.R32I)),R===n.RG&&(m===n.FLOAT&&(k=n.RG32F),m===n.HALF_FLOAT&&(k=n.RG16F),m===n.UNSIGNED_BYTE&&(k=n.RG8)),R===n.RG_INTEGER&&(m===n.UNSIGNED_BYTE&&(k=n.RG8UI),m===n.UNSIGNED_SHORT&&(k=n.RG16UI),m===n.UNSIGNED_INT&&(k=n.RG32UI),m===n.BYTE&&(k=n.RG8I),m===n.SHORT&&(k=n.RG16I),m===n.INT&&(k=n.RG32I)),R===n.RGB_INTEGER&&(m===n.UNSIGNED_BYTE&&(k=n.RGB8UI),m===n.UNSIGNED_SHORT&&(k=n.RGB16UI),m===n.UNSIGNED_INT&&(k=n.RGB32UI),m===n.BYTE&&(k=n.RGB8I),m===n.SHORT&&(k=n.RGB16I),m===n.INT&&(k=n.RGB32I)),R===n.RGBA_INTEGER&&(m===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),m===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),m===n.UNSIGNED_INT&&(k=n.RGBA32UI),m===n.BYTE&&(k=n.RGBA8I),m===n.SHORT&&(k=n.RGBA16I),m===n.INT&&(k=n.RGBA32I)),R===n.RGB&&m===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),R===n.RGBA){let K=O?Ma:ie.getTransfer(I);m===n.FLOAT&&(k=n.RGBA32F),m===n.HALF_FLOAT&&(k=n.RGBA16F),m===n.UNSIGNED_BYTE&&(k=K===me?n.SRGB8_ALPHA8:n.RGBA8),m===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),m===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function w(D,R){let m;return D?R===null||R===ds||R===zs?m=n.DEPTH24_STENCIL8:R===oi?m=n.DEPTH32F_STENCIL8:R===Ir&&(m=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ds||R===zs?m=n.DEPTH_COMPONENT24:R===oi?m=n.DEPTH_COMPONENT32F:R===Ir&&(m=n.DEPTH_COMPONENT16),m}function A(D,R){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==gn&&D.minFilter!==Cn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function y(D){let R=D.target;R.removeEventListener("dispose",y),S(R),R.isVideoTexture&&h.delete(R)}function _(D){let R=D.target;R.removeEventListener("dispose",_),M(R)}function S(D){let R=i.get(D);if(R.__webglInit===void 0)return;let m=D.source,I=d.get(m);if(I){let O=I[R.__cacheKey];O.usedTimes--,O.usedTimes===0&&g(D),Object.keys(I).length===0&&d.delete(m)}i.remove(D)}function g(D){let R=i.get(D);n.deleteTexture(R.__webglTexture);let m=D.source,I=d.get(m);delete I[R.__cacheKey],o.memory.textures--}function M(D){let R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(R.__webglFramebuffer[I]))for(let O=0;O<R.__webglFramebuffer[I].length;O++)n.deleteFramebuffer(R.__webglFramebuffer[I][O]);else n.deleteFramebuffer(R.__webglFramebuffer[I]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[I])}else{if(Array.isArray(R.__webglFramebuffer))for(let I=0;I<R.__webglFramebuffer.length;I++)n.deleteFramebuffer(R.__webglFramebuffer[I]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let I=0;I<R.__webglColorRenderbuffer.length;I++)R.__webglColorRenderbuffer[I]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[I]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let m=D.textures;for(let I=0,O=m.length;I<O;I++){let k=i.get(m[I]);k.__webglTexture&&(n.deleteTexture(k.__webglTexture),o.memory.textures--),i.remove(m[I])}i.remove(D)}let C=0;function L(){C=0}function F(){let D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function V(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function j(D,R){let m=i.get(D);if(D.isVideoTexture&&Ft(D),D.isRenderTargetTexture===!1&&D.version>0&&m.__version!==D.version){let I=D.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(m,D,R);return}}e.bindTexture(n.TEXTURE_2D,m.__webglTexture,n.TEXTURE0+R)}function Z(D,R){let m=i.get(D);if(D.version>0&&m.__version!==D.version){J(m,D,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,m.__webglTexture,n.TEXTURE0+R)}function lt(D,R){let m=i.get(D);if(D.version>0&&m.__version!==D.version){J(m,D,R);return}e.bindTexture(n.TEXTURE_3D,m.__webglTexture,n.TEXTURE0+R)}function q(D,R){let m=i.get(D);if(D.version>0&&m.__version!==D.version){U(m,D,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,m.__webglTexture,n.TEXTURE0+R)}let ut={[Go]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},pt={[gn]:n.NEAREST,[wf]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[Ml]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},ot={[Cf]:n.NEVER,[Uf]:n.ALWAYS,[Rf]:n.LESS,[Hh]:n.LEQUAL,[If]:n.EQUAL,[Df]:n.GEQUAL,[Pf]:n.GREATER,[Lf]:n.NOTEQUAL};function Rt(D,R){if(R.type===oi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Cn||R.magFilter===Ml||R.magFilter===ka||R.magFilter===us||R.minFilter===Cn||R.minFilter===Ml||R.minFilter===ka||R.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,ut[R.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ut[R.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ut[R.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,pt[R.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,pt[R.minFilter]),R.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ot[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===gn||R.minFilter!==ka&&R.minFilter!==us||R.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let m=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,m.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ot(D,R){let m=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",y));let I=R.source,O=d.get(I);O===void 0&&(O={},d.set(I,O));let k=V(R);if(k!==D.__cacheKey){O[k]===void 0&&(O[k]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,m=!0),O[k].usedTimes++;let K=O[D.__cacheKey];K!==void 0&&(O[D.__cacheKey].usedTimes--,K.usedTimes===0&&g(R)),D.__cacheKey=k,D.__webglTexture=O[k].texture}return m}function J(D,R,m){let I=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(I=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(I=n.TEXTURE_3D);let O=Ot(D,R),k=R.source;e.bindTexture(I,D.__webglTexture,n.TEXTURE0+m);let K=i.get(k);if(k.version!==K.__version||O===!0){e.activeTexture(n.TEXTURE0+m);let nt=ie.getPrimaries(ie.workingColorSpace),it=R.colorSpace===Wi?null:ie.getPrimaries(R.colorSpace),At=R.colorSpace===Wi||nt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let H=E(R.image,!1,s.maxTextureSize);H=te(R,H);let ct=r.convert(R.format,R.colorSpace),mt=r.convert(R.type),Nt=T(R.internalFormat,ct,mt,R.colorSpace,R.isVideoTexture);Rt(I,R);let yt,Dt=R.mipmaps,Wt=R.isVideoTexture!==!0,de=K.__version===void 0||O===!0,G=k.dataReady,Mt=A(R,H);if(R.isDepthTexture)Nt=w(R.format===Ls,R.type),de&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Nt,H.width,H.height):e.texImage2D(n.TEXTURE_2D,0,Nt,H.width,H.height,0,ct,mt,null));else if(R.isDataTexture)if(Dt.length>0){Wt&&de&&e.texStorage2D(n.TEXTURE_2D,Mt,Nt,Dt[0].width,Dt[0].height);for(let rt=0,ht=Dt.length;rt<ht;rt++)yt=Dt[rt],Wt?G&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,yt.width,yt.height,ct,mt,yt.data):e.texImage2D(n.TEXTURE_2D,rt,Nt,yt.width,yt.height,0,ct,mt,yt.data);R.generateMipmaps=!1}else Wt?(de&&e.texStorage2D(n.TEXTURE_2D,Mt,Nt,H.width,H.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,H.width,H.height,ct,mt,H.data)):e.texImage2D(n.TEXTURE_2D,0,Nt,H.width,H.height,0,ct,mt,H.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Wt&&de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Nt,Dt[0].width,Dt[0].height,H.depth);for(let rt=0,ht=Dt.length;rt<ht;rt++)if(yt=Dt[rt],R.format!==Xn)if(ct!==null)if(Wt){if(G)if(R.layerUpdates.size>0){let Tt=Zh(yt.width,yt.height,R.format,R.type);for(let wt of R.layerUpdates){let Zt=yt.data.subarray(wt*Tt/yt.data.BYTES_PER_ELEMENT,(wt+1)*Tt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,wt,yt.width,yt.height,1,ct,Zt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,yt.width,yt.height,H.depth,ct,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,Nt,yt.width,yt.height,H.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,yt.width,yt.height,H.depth,ct,mt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,Nt,yt.width,yt.height,H.depth,0,ct,mt,yt.data)}else{Wt&&de&&e.texStorage2D(n.TEXTURE_2D,Mt,Nt,Dt[0].width,Dt[0].height);for(let rt=0,ht=Dt.length;rt<ht;rt++)yt=Dt[rt],R.format!==Xn?ct!==null?Wt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,yt.width,yt.height,ct,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?G&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,yt.width,yt.height,ct,mt,yt.data):e.texImage2D(n.TEXTURE_2D,rt,Nt,yt.width,yt.height,0,ct,mt,yt.data)}else if(R.isDataArrayTexture)if(Wt){if(de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Nt,H.width,H.height,H.depth),G)if(R.layerUpdates.size>0){let rt=Zh(H.width,H.height,R.format,R.type);for(let ht of R.layerUpdates){let Tt=H.data.subarray(ht*rt/H.data.BYTES_PER_ELEMENT,(ht+1)*rt/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,H.width,H.height,1,ct,mt,Tt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,ct,mt,H.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,H.width,H.height,H.depth,0,ct,mt,H.data);else if(R.isData3DTexture)Wt?(de&&e.texStorage3D(n.TEXTURE_3D,Mt,Nt,H.width,H.height,H.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,ct,mt,H.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,H.width,H.height,H.depth,0,ct,mt,H.data);else if(R.isFramebufferTexture){if(de)if(Wt)e.texStorage2D(n.TEXTURE_2D,Mt,Nt,H.width,H.height);else{let rt=H.width,ht=H.height;for(let Tt=0;Tt<Mt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Nt,rt,ht,0,ct,mt,null),rt>>=1,ht>>=1}}else if(Dt.length>0){if(Wt&&de){let rt=Lt(Dt[0]);e.texStorage2D(n.TEXTURE_2D,Mt,Nt,rt.width,rt.height)}for(let rt=0,ht=Dt.length;rt<ht;rt++)yt=Dt[rt],Wt?G&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ct,mt,yt):e.texImage2D(n.TEXTURE_2D,rt,Nt,ct,mt,yt);R.generateMipmaps=!1}else if(Wt){if(de){let rt=Lt(H);e.texStorage2D(n.TEXTURE_2D,Mt,Nt,rt.width,rt.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,mt,H)}else e.texImage2D(n.TEXTURE_2D,0,Nt,ct,mt,H);x(R)&&p(I),K.__version=k.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function U(D,R,m){if(R.image.length!==6)return;let I=Ot(D,R),O=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+m);let k=i.get(O);if(O.version!==k.__version||I===!0){e.activeTexture(n.TEXTURE0+m);let K=ie.getPrimaries(ie.workingColorSpace),nt=R.colorSpace===Wi?null:ie.getPrimaries(R.colorSpace),it=R.colorSpace===Wi||K===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let At=R.isCompressedTexture||R.image[0].isCompressedTexture,H=R.image[0]&&R.image[0].isDataTexture,ct=[];for(let ht=0;ht<6;ht++)!At&&!H?ct[ht]=E(R.image[ht],!0,s.maxCubemapSize):ct[ht]=H?R.image[ht].image:R.image[ht],ct[ht]=te(R,ct[ht]);let mt=ct[0],Nt=r.convert(R.format,R.colorSpace),yt=r.convert(R.type),Dt=T(R.internalFormat,Nt,yt,R.colorSpace),Wt=R.isVideoTexture!==!0,de=k.__version===void 0||I===!0,G=O.dataReady,Mt=A(R,mt);Rt(n.TEXTURE_CUBE_MAP,R);let rt;if(At){Wt&&de&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Dt,mt.width,mt.height);for(let ht=0;ht<6;ht++){rt=ct[ht].mipmaps;for(let Tt=0;Tt<rt.length;Tt++){let wt=rt[Tt];R.format!==Xn?Nt!==null?Wt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,0,0,wt.width,wt.height,Nt,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,Dt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,0,0,wt.width,wt.height,Nt,yt,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,Dt,wt.width,wt.height,0,Nt,yt,wt.data)}}}else{if(rt=R.mipmaps,Wt&&de){rt.length>0&&Mt++;let ht=Lt(ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Dt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(H){Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,ct[ht].width,ct[ht].height,Nt,yt,ct[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Dt,ct[ht].width,ct[ht].height,0,Nt,yt,ct[ht].data);for(let Tt=0;Tt<rt.length;Tt++){let Zt=rt[Tt].image[ht].image;Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,0,0,Zt.width,Zt.height,Nt,yt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,Dt,Zt.width,Zt.height,0,Nt,yt,Zt.data)}}else{Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Nt,yt,ct[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Dt,Nt,yt,ct[ht]);for(let Tt=0;Tt<rt.length;Tt++){let wt=rt[Tt];Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,0,0,Nt,yt,wt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,Dt,Nt,yt,wt.image[ht])}}}x(R)&&p(n.TEXTURE_CUBE_MAP),k.__version=O.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function z(D,R,m,I,O,k){let K=r.convert(m.format,m.colorSpace),nt=r.convert(m.type),it=T(m.internalFormat,K,nt,m.colorSpace),At=i.get(R),H=i.get(m);if(H.__renderTarget=R,!At.__hasExternalTextures){let ct=Math.max(1,R.width>>k),mt=Math.max(1,R.height>>k);O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?e.texImage3D(O,k,it,ct,mt,R.depth,0,K,nt,null):e.texImage2D(O,k,it,ct,mt,0,K,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Vt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,I,O,H.__webglTexture,0,Gt(R)):(O===n.TEXTURE_2D||O>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,I,O,H.__webglTexture,k),e.bindFramebuffer(n.FRAMEBUFFER,null)}function B(D,R,m){if(n.bindRenderbuffer(n.RENDERBUFFER,D),R.depthBuffer){let I=R.depthTexture,O=I&&I.isDepthTexture?I.type:null,k=w(R.stencilBuffer,O),K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=Gt(R);Vt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,k,R.width,R.height):m?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,k,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,k,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,D)}else{let I=R.textures;for(let O=0;O<I.length;O++){let k=I[O],K=r.convert(k.format,k.colorSpace),nt=r.convert(k.type),it=T(k.internalFormat,K,nt,k.colorSpace),At=Gt(R);m&&Vt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,it,R.width,R.height):Vt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,it,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,it,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Y(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let I=i.get(R.depthTexture);I.__renderTarget=R,(!I.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),j(R.depthTexture,0);let O=I.__webglTexture,k=Gt(R);if(R.depthTexture.format===Is)Vt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0);else if(R.depthTexture.format===Ls)Vt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function tt(D){let R=i.get(D),m=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let I=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),I){let O=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,I.removeEventListener("dispose",O)};I.addEventListener("dispose",O),R.__depthDisposeCallback=O}R.__boundDepthTexture=I}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(m)throw new Error("target.depthTexture not supported in Cube render targets");Y(R.__webglFramebuffer,D)}else if(m){R.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[I]),R.__webglDepthbuffer[I]===void 0)R.__webglDepthbuffer[I]=n.createRenderbuffer(),B(R.__webglDepthbuffer[I],D,!1);else{let O=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=R.__webglDepthbuffer[I];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,k)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),B(R.__webglDepthbuffer,D,!1);else{let I=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,O)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(D,R,m){let I=i.get(D);R!==void 0&&z(I.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),m!==void 0&&tt(D)}function bt(D){let R=D.texture,m=i.get(D),I=i.get(R);D.addEventListener("dispose",_);let O=D.textures,k=D.isWebGLCubeRenderTarget===!0,K=O.length>1;if(K||(I.__webglTexture===void 0&&(I.__webglTexture=n.createTexture()),I.__version=R.version,o.memory.textures++),k){m.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(R.mipmaps&&R.mipmaps.length>0){m.__webglFramebuffer[nt]=[];for(let it=0;it<R.mipmaps.length;it++)m.__webglFramebuffer[nt][it]=n.createFramebuffer()}else m.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){m.__webglFramebuffer=[];for(let nt=0;nt<R.mipmaps.length;nt++)m.__webglFramebuffer[nt]=n.createFramebuffer()}else m.__webglFramebuffer=n.createFramebuffer();if(K)for(let nt=0,it=O.length;nt<it;nt++){let At=i.get(O[nt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Vt(D)===!1){m.__webglMultisampledFramebuffer=n.createFramebuffer(),m.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,m.__webglMultisampledFramebuffer);for(let nt=0;nt<O.length;nt++){let it=O[nt];m.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,m.__webglColorRenderbuffer[nt]);let At=r.convert(it.format,it.colorSpace),H=r.convert(it.type),ct=T(it.internalFormat,At,H,it.colorSpace,D.isXRRenderTarget===!0),mt=Gt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,ct,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,m.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(m.__webglDepthRenderbuffer=n.createRenderbuffer(),B(m.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,R);for(let nt=0;nt<6;nt++)if(R.mipmaps&&R.mipmaps.length>0)for(let it=0;it<R.mipmaps.length;it++)z(m.__webglFramebuffer[nt][it],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else z(m.__webglFramebuffer[nt],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);x(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(K){for(let nt=0,it=O.length;nt<it;nt++){let At=O[nt],H=i.get(At);e.bindTexture(n.TEXTURE_2D,H.__webglTexture),Rt(n.TEXTURE_2D,At),z(m.__webglFramebuffer,D,At,n.COLOR_ATTACHMENT0+nt,n.TEXTURE_2D,0),x(At)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(nt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,I.__webglTexture),Rt(nt,R),R.mipmaps&&R.mipmaps.length>0)for(let it=0;it<R.mipmaps.length;it++)z(m.__webglFramebuffer[it],D,R,n.COLOR_ATTACHMENT0,nt,it);else z(m.__webglFramebuffer,D,R,n.COLOR_ATTACHMENT0,nt,0);x(R)&&p(nt),e.unbindTexture()}D.depthBuffer&&tt(D)}function xt(D){let R=D.textures;for(let m=0,I=R.length;m<I;m++){let O=R[m];if(x(O)){let k=b(D),K=i.get(O).__webglTexture;e.bindTexture(k,K),p(k),e.unbindTexture()}}}let It=[],N=[];function Ut(D){if(D.samples>0){if(Vt(D)===!1){let R=D.textures,m=D.width,I=D.height,O=n.COLOR_BUFFER_BIT,k=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=i.get(D),nt=R.length>1;if(nt)for(let it=0;it<R.length;it++)e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let it=0;it<R.length;it++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(O|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(O|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,K.__webglColorRenderbuffer[it]);let At=i.get(R[it]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,m,I,0,0,m,I,O,n.NEAREST),l===!0&&(It.length=0,N.length=0,It.push(n.COLOR_ATTACHMENT0+it),D.depthBuffer&&D.resolveDepthBuffer===!1&&(It.push(k),N.push(k),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let it=0;it<R.length;it++){e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,K.__webglColorRenderbuffer[it]);let At=i.get(R[it]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Gt(D){return Math.min(s.maxSamples,D.samples)}function Vt(D){let R=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ft(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function te(D,R){let m=D.colorSpace,I=D.format,O=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||m!==Fi&&m!==Wi&&(ie.getTransfer(m)===me?(I!==Xn||O!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",m)),R}function Lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=lt,this.setTextureCube=q,this.rebindTextures=at,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Vt}function Iy(n,t){function e(i,s=Wi){let r,o=ie.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===Sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return n.BYTE;if(i===Dh)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Pr)return n.HALF_FLOAT;if(i===Nh)return n.ALPHA;if(i===Fh)return n.RGB;if(i===Xn)return n.RGBA;if(i===Bh)return n.LUMINANCE;if(i===Oh)return n.LUMINANCE_ALPHA;if(i===Is)return n.DEPTH_COMPONENT;if(i===Ls)return n.DEPTH_STENCIL;if(i===Tl)return n.RED;if(i===Al)return n.RED_INTEGER;if(i===kh)return n.RG;if(i===El)return n.RG_INTEGER;if(i===Cl)return n.RGBA_INTEGER;if(i===za||i===Va||i===Ha||i===Ga)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Il||i===Pl||i===Ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Ul||i===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dl||i===Ul)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fl||i===Bl||i===Ol||i===kl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===$l||i===Xl||i===ql||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wa||i===Jl||i===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wa)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zh||i===jl||i===Ql||i===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ke({vertexShader:Py,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends Bi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null,E=new lu,x=e.getContextAttributes(),p=null,b=null,T=[],w=[],A=new qt,y=null,_=new pn;_.viewport=new Ae;let S=new pn;S.viewport=new Ae;let g=[_,S],M=new hl,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let U=T[J];return U===void 0&&(U=new Tr,T[J]=U),U.getTargetRaySpace()},this.getControllerGrip=function(J){let U=T[J];return U===void 0&&(U=new Tr,T[J]=U),U.getGripSpace()},this.getHand=function(J){let U=T[J];return U===void 0&&(U=new Tr,T[J]=U),U.getHandSpace()};function F(J){let U=w.indexOf(J.inputSource);if(U===-1)return;let z=T[U];z!==void 0&&(z.update(J.inputSource,J.frame,c||o),z.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let J=0;J<T.length;J++){let U=w[J];U!==null&&(w[J]=null,T[J].disconnect(U))}C=null,L=null,E.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,B=null,Y=null;x.depth&&(Y=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=x.stencil?Ls:Is,B=x.stencil?zs:ds);let tt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Gn(d.textureWidth,d.textureHeight,{format:Xn,type:xi,depthTexture:new Pa(d.textureWidth,d.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Gn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function j(J){for(let U=0;U<J.removed.length;U++){let z=J.removed[U],B=w.indexOf(z);B>=0&&(w[B]=null,T[B].disconnect(z))}for(let U=0;U<J.added.length;U++){let z=J.added[U],B=w.indexOf(z);if(B===-1){for(let tt=0;tt<T.length;tt++)if(tt>=w.length){w.push(z),B=tt;break}else if(w[tt]===null){w[tt]=z,B=tt;break}if(B===-1)break}let Y=T[B];Y&&Y.connect(z)}}let Z=new W,lt=new W;function q(J,U,z){Z.setFromMatrixPosition(U.matrixWorld),lt.setFromMatrixPosition(z.matrixWorld);let B=Z.distanceTo(lt),Y=U.projectionMatrix.elements,tt=z.projectionMatrix.elements,at=Y[14]/(Y[10]-1),bt=Y[14]/(Y[10]+1),xt=(Y[9]+1)/Y[5],It=(Y[9]-1)/Y[5],N=(Y[8]-1)/Y[0],Ut=(tt[8]+1)/tt[0],Gt=at*N,Vt=at*Ut,Ft=B/(-N+Ut),te=Ft*-N;if(U.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(te),J.translateZ(Ft),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Y[10]===-1)J.projectionMatrix.copy(U.projectionMatrix),J.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let Lt=at+Ft,D=bt+Ft,R=Gt-te,m=Vt+(B-te),I=xt*bt/D*Lt,O=It*bt/D*Lt;J.projectionMatrix.makePerspective(R,m,I,O,Lt,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ut(J,U){U===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(U.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let U=J.near,z=J.far;E.texture!==null&&(E.depthNear>0&&(U=E.depthNear),E.depthFar>0&&(z=E.depthFar)),M.near=S.near=_.near=U,M.far=S.far=_.far=z,(C!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,L=M.far),_.layers.mask=J.layers.mask|2,S.layers.mask=J.layers.mask|4,M.layers.mask=_.layers.mask|S.layers.mask;let B=J.parent,Y=M.cameras;ut(M,B);for(let tt=0;tt<Y.length;tt++)ut(Y[tt],B);Y.length===2?q(M,_,S):M.projectionMatrix.copy(_.projectionMatrix),pt(J,M,B)};function pt(J,U,z){z===null?J.matrix.copy(U.matrixWorld):(J.matrix.copy(z.matrixWorld),J.matrix.invert(),J.matrix.multiply(U.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(U.projectionMatrix),J.projectionMatrixInverse.copy(U.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=br*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(M)};let ot=null;function Rt(J,U){if(h=U.getViewerPose(c||o),v=U,h!==null){let z=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let B=!1;z.length!==M.cameras.length&&(M.cameras.length=0,B=!0);for(let at=0;at<z.length;at++){let bt=z[at],xt=null;if(f!==null)xt=f.getViewport(bt);else{let N=u.getViewSubImage(d,bt);xt=N.viewport,at===0&&(t.setRenderTargetTextures(b,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(b))}let It=g[at];It===void 0&&(It=new pn,It.layers.enable(at),It.viewport=new Ae,g[at]=It),It.matrix.fromArray(bt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(bt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(xt.x,xt.y,xt.width,xt.height),at===0&&(M.matrix.copy(It.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),B===!0&&M.cameras.push(It)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let at=u.getDepthInformation(z[0]);at&&at.isValid&&at.texture&&E.init(t,at,s.renderState)}}for(let z=0;z<T.length;z++){let B=w[z],Y=T[z];B!==null&&Y!==void 0&&Y.update(B,U,c||o)}ot&&ot(J,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),v=null}let Ot=new dp;Ot.setAnimationLoop(Rt),this.setAnimationLoop=function(J){ot=J},this.dispose=function(){}}},Gs=new Rn,Dy=new se;function Uy(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Xh(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,b,T,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,w)):p.isMeshMatcapMaterial?(r(x,p),v(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),E(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,b,T):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===an&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===an&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let b=t.get(p),T=b.envMap,w=b.envMapRotation;T&&(x.envMap.value=T,Gs.copy(w),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),x.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(Gs)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,b,T){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*b,x.scale.value=T*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,b){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,p){p.matcap&&(x.matcap.value=p.matcap)}function E(x,p){let b=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ny(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let w=T.program;i.uniformBlockBinding(b,w)}function c(b,T){let w=s[b.id];w===void 0&&(v(b),w=h(b),s[b.id]=w,b.addEventListener("dispose",x));let A=T.program;i.updateUBOMapping(b,A);let y=t.render.frame;r[b.id]!==y&&(d(b),r[b.id]=y)}function h(b){let T=u();b.__bindingPointIndex=T;let w=n.createBuffer(),A=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,A,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,w),w}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let T=s[b.id],w=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let y=0,_=w.length;y<_;y++){let S=Array.isArray(w[y])?w[y]:[w[y]];for(let g=0,M=S.length;g<M;g++){let C=S[g];if(f(C,y,g,A)===!0){let L=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],V=0;for(let j=0;j<F.length;j++){let Z=F[j],lt=E(Z);typeof Z=="number"||typeof Z=="boolean"?(C.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,L+V,C.__data)):Z.isMatrix3?(C.__data[0]=Z.elements[0],C.__data[1]=Z.elements[1],C.__data[2]=Z.elements[2],C.__data[3]=0,C.__data[4]=Z.elements[3],C.__data[5]=Z.elements[4],C.__data[6]=Z.elements[5],C.__data[7]=0,C.__data[8]=Z.elements[6],C.__data[9]=Z.elements[7],C.__data[10]=Z.elements[8],C.__data[11]=0):(Z.toArray(C.__data,V),V+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,T,w,A){let y=b.value,_=T+"_"+w;if(A[_]===void 0)return typeof y=="number"||typeof y=="boolean"?A[_]=y:A[_]=y.clone(),!0;{let S=A[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return A[_]=y,!0}else if(S.equals(y)===!1)return S.copy(y),!0}return!1}function v(b){let T=b.uniforms,w=0,A=16;for(let _=0,S=T.length;_<S;_++){let g=Array.isArray(T[_])?T[_]:[T[_]];for(let M=0,C=g.length;M<C;M++){let L=g[M],F=Array.isArray(L.value)?L.value:[L.value];for(let V=0,j=F.length;V<j;V++){let Z=F[V],lt=E(Z),q=w%A,ut=q%lt.boundary,pt=q+ut;w+=ut,pt!==0&&A-pt<lt.storage&&(w+=A-pt),L.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=lt.storage}}}let y=w%A;return y>0&&(w+=A-y),b.__size=w,b.__cache={},this}function E(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function x(b){let T=b.target;T.removeEventListener("dispose",x);let w=o.indexOf(T.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Fr=class{constructor(t={}){let{canvas:e=Nf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let v=new Uint32Array(4),E=new Int32Array(4),x=null,p=null,b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Gi,this.toneMappingExposure=1;let w=this,A=!1,y=0,_=0,S=null,g=-1,M=null,C=new Ae,L=new Ae,F=null,V=new Ht(0),j=0,Z=e.width,lt=e.height,q=1,ut=null,pt=null,ot=new Ae(0,0,Z,lt),Rt=new Ae(0,0,Z,lt),Ot=!1,J=new Cr,U=!1,z=!1;this.transmissionResolutionScale=1;let B=new se,Y=new se,tt=new W,at=new Ae,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function It(){return S===null?q:1}let N=i;function Ut(P,$){return e.getContext(P,$)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ul}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),N===null){let $="webgl2";if(N=Ut($,P),N===null)throw Ut($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Gt,Vt,Ft,te,Lt,D,R,m,I,O,k,K,nt,it,At,H,ct,mt,Nt,yt,Dt,Wt,de,G;function Mt(){Gt=new Qx(N),Gt.init(),Wt=new Iy(N,Gt),Vt=new Xx(N,Gt,t,Wt),Ft=new Cy(N,Gt),Vt.reverseDepthBuffer&&d&&Ft.buffers.depth.setReversed(!0),te=new nv(N),Lt=new my,D=new Ry(N,Gt,Ft,Lt,Vt,Wt,te),R=new Yx(w),m=new jx(w),I=new l0(N),de=new Wx(N,I),O=new tv(N,I,te,de),k=new sv(N,O,I,te),Nt=new iv(N,Vt,D),H=new qx(Lt),K=new py(w,R,m,Gt,Vt,de,H),nt=new Uy(w,Lt),it=new xy,At=new Sy(Gt),mt=new Gx(w,R,m,Ft,k,f,l),ct=new Ay(w,k,Vt),G=new Ny(N,te,Vt,Ft),yt=new $x(N,Gt,te),Dt=new ev(N,Gt,te),te.programs=K.programs,w.capabilities=Vt,w.extensions=Gt,w.properties=Lt,w.renderLists=it,w.shadowMap=ct,w.state=Ft,w.info=te}Mt();let rt=new cu(w,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=Gt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Gt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(P){P!==void 0&&(q=P,this.setSize(Z,lt,!1))},this.getSize=function(P){return P.set(Z,lt)},this.setSize=function(P,$,Q=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=P,lt=$,e.width=Math.floor(P*q),e.height=Math.floor($*q),Q===!0&&(e.style.width=P+"px",e.style.height=$+"px"),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(Z*q,lt*q).floor()},this.setDrawingBufferSize=function(P,$,Q){Z=P,lt=$,q=Q,e.width=Math.floor(P*Q),e.height=Math.floor($*Q),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(ot)},this.setViewport=function(P,$,Q,et){P.isVector4?ot.set(P.x,P.y,P.z,P.w):ot.set(P,$,Q,et),Ft.viewport(C.copy(ot).multiplyScalar(q).round())},this.getScissor=function(P){return P.copy(Rt)},this.setScissor=function(P,$,Q,et){P.isVector4?Rt.set(P.x,P.y,P.z,P.w):Rt.set(P,$,Q,et),Ft.scissor(L.copy(Rt).multiplyScalar(q).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(P){Ft.setScissorTest(Ot=P)},this.setOpaqueSort=function(P){ut=P},this.setTransparentSort=function(P){pt=P},this.getClearColor=function(P){return P.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,Q=!0){let et=0;if(P){let X=!1;if(S!==null){let ft=S.texture.format;X=ft===Cl||ft===El||ft===Al}if(X){let ft=S.texture.type,St=ft===xi||ft===ds||ft===Ir||ft===zs||ft===Sl||ft===wl,Ct=mt.getClearColor(),Pt=mt.getClearAlpha(),$t=Ct.r,Xt=Ct.g,kt=Ct.b;St?(v[0]=$t,v[1]=Xt,v[2]=kt,v[3]=Pt,N.clearBufferuiv(N.COLOR,0,v)):(E[0]=$t,E[1]=Xt,E[2]=kt,E[3]=Pt,N.clearBufferiv(N.COLOR,0,E))}else et|=N.COLOR_BUFFER_BIT}$&&(et|=N.DEPTH_BUFFER_BIT),Q&&(et|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),mt.dispose(),it.dispose(),At.dispose(),Lt.dispose(),R.dispose(),m.dispose(),k.dispose(),de.dispose(),G.dispose(),K.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",pd),rt.removeEventListener("sessionend",md),Ss.stop()};function ht(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=te.autoReset,$=ct.enabled,Q=ct.autoUpdate,et=ct.needsUpdate,X=ct.type;Mt(),te.autoReset=P,ct.enabled=$,ct.autoUpdate=Q,ct.needsUpdate=et,ct.type=X}function wt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Zt(P){let $=P.target;$.removeEventListener("dispose",Zt),Re($)}function Re(P){Ke(P),Lt.remove(P)}function Ke(P){let $=Lt.get(P).programs;$!==void 0&&($.forEach(function(Q){K.releaseProgram(Q)}),P.isShaderMaterial&&K.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,Q,et,X,ft){$===null&&($=bt);let St=X.isMesh&&X.matrixWorld.determinant()<0,Ct=eg(P,$,Q,et,X);Ft.setMaterial(et,St);let Pt=Q.index,$t=1;if(et.wireframe===!0){if(Pt=O.getWireframeAttribute(Q),Pt===void 0)return;$t=2}let Xt=Q.drawRange,kt=Q.attributes.position,ne=Xt.start*$t,ce=(Xt.start+Xt.count)*$t;ft!==null&&(ne=Math.max(ne,ft.start*$t),ce=Math.min(ce,(ft.start+ft.count)*$t)),Pt!==null?(ne=Math.max(ne,0),ce=Math.min(ce,Pt.count)):kt!=null&&(ne=Math.max(ne,0),ce=Math.min(ce,kt.count));let Ue=ce-ne;if(Ue<0||Ue===1/0)return;de.setup(X,et,Ct,Q,Pt);let Ie,ae=yt;if(Pt!==null&&(Ie=I.get(Pt),ae=Dt,ae.setIndex(Ie)),X.isMesh)et.wireframe===!0?(Ft.setLineWidth(et.wireframeLinewidth*It()),ae.setMode(N.LINES)):ae.setMode(N.TRIANGLES);else if(X.isLine){let zt=et.linewidth;zt===void 0&&(zt=1),Ft.setLineWidth(zt*It()),X.isLineSegments?ae.setMode(N.LINES):X.isLineLoop?ae.setMode(N.LINE_LOOP):ae.setMode(N.LINE_STRIP)}else X.isPoints?ae.setMode(N.POINTS):X.isSprite&&ae.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let zt=X._multiDrawStarts,Xe=X._multiDrawCounts,he=X._multiDrawCount,ei=Pt?I.get(Pt).bytesPerElement:1,ir=Lt.get(et).currentProgram.getUniforms();for(let Tn=0;Tn<he;Tn++)ir.setValue(N,"_gl_DrawID",Tn),ae.render(zt[Tn]/ei,Xe[Tn])}else if(X.isInstancedMesh)ae.renderInstances(ne,Ue,X.count);else if(Q.isInstancedBufferGeometry){let zt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Xe=Math.min(Q.instanceCount,zt);ae.renderInstances(ne,Ue,Xe)}else ae.render(ne,Ue)};function fe(P,$,Q){P.transparent===!0&&P.side===Pe&&P.forceSinglePass===!1?(P.side=an,P.needsUpdate=!0,xo(P,$,Q),P.side=Ni,P.needsUpdate=!0,xo(P,$,Q),P.side=Pe):xo(P,$,Q)}this.compile=function(P,$,Q=null){Q===null&&(Q=P),p=At.get(Q),p.init($),T.push(p),Q.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),P!==Q&&P.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let et=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ft=X.material;if(ft)if(Array.isArray(ft))for(let St=0;St<ft.length;St++){let Ct=ft[St];fe(Ct,Q,X),et.add(Ct)}else fe(ft,Q,X),et.add(ft)}),p=T.pop(),et},this.compileAsync=function(P,$,Q=null){let et=this.compile(P,$,Q);return new Promise(X=>{function ft(){if(et.forEach(function(St){Lt.get(St).currentProgram.isReady()&&et.delete(St)}),et.size===0){X(P);return}setTimeout(ft,10)}Gt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ti=null;function Ai(P){ti&&ti(P)}function pd(){Ss.stop()}function md(){Ss.start()}let Ss=new dp;Ss.setAnimationLoop(Ai),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(P){ti=P,rt.setAnimationLoop(P),P===null?Ss.stop():Ss.start()},rt.addEventListener("sessionstart",pd),rt.addEventListener("sessionend",md),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera($),$=rt.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,$,S),p=At.get(P,T.length),p.init($),T.push(p),Y.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),J.setFromProjectionMatrix(Y),z=this.localClippingEnabled,U=H.init(this.clippingPlanes,z),x=it.get(P,b.length),x.init(),b.push(x),rt.enabled===!0&&rt.isPresenting===!0){let ft=w.xr.getDepthSensingMesh();ft!==null&&Yc(ft,$,-1/0,w.sortObjects)}Yc(P,$,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(ut,pt),xt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,xt&&mt.addToRenderList(x,P),this.info.render.frame++,U===!0&&H.beginShadows();let Q=p.state.shadowsArray;ct.render(Q,P,$),U===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=x.opaque,X=x.transmissive;if(p.setupLights(),$.isArrayCamera){let ft=$.cameras;if(X.length>0)for(let St=0,Ct=ft.length;St<Ct;St++){let Pt=ft[St];xd(et,X,P,Pt)}xt&&mt.render(P);for(let St=0,Ct=ft.length;St<Ct;St++){let Pt=ft[St];gd(x,P,Pt,Pt.viewport)}}else X.length>0&&xd(et,X,P,$),xt&&mt.render(P),gd(x,P,$);S!==null&&_===0&&(D.updateMultisampleRenderTarget(S),D.updateRenderTargetMipmap(S)),P.isScene===!0&&P.onAfterRender(w,P,$),de.resetDefaultState(),g=-1,M=null,T.pop(),T.length>0?(p=T[T.length-1],U===!0&&H.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function Yc(P,$,Q,et){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||J.intersectsSprite(P)){et&&at.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Y);let St=k.update(P),Ct=P.material;Ct.visible&&x.push(P,St,Ct,Q,at.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||J.intersectsObject(P))){let St=k.update(P),Ct=P.material;if(et&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),at.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),at.copy(St.boundingSphere.center)),at.applyMatrix4(P.matrixWorld).applyMatrix4(Y)),Array.isArray(Ct)){let Pt=St.groups;for(let $t=0,Xt=Pt.length;$t<Xt;$t++){let kt=Pt[$t],ne=Ct[kt.materialIndex];ne&&ne.visible&&x.push(P,St,ne,Q,at.z,kt)}}else Ct.visible&&x.push(P,St,Ct,Q,at.z,null)}}let ft=P.children;for(let St=0,Ct=ft.length;St<Ct;St++)Yc(ft[St],$,Q,et)}function gd(P,$,Q,et){let X=P.opaque,ft=P.transmissive,St=P.transparent;p.setupLightsView(Q),U===!0&&H.setGlobalState(w.clippingPlanes,Q),et&&Ft.viewport(C.copy(et)),X.length>0&&go(X,$,Q),ft.length>0&&go(ft,$,Q),St.length>0&&go(St,$,Q),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function xd(P,$,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new Gn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Pr:xi,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ft=p.state.transmissionRenderTarget[et.id],St=et.viewport||C;ft.setSize(St.z*w.transmissionResolutionScale,St.w*w.transmissionResolutionScale);let Ct=w.getRenderTarget();w.setRenderTarget(ft),w.getClearColor(V),j=w.getClearAlpha(),j<1&&w.setClearColor(16777215,.5),w.clear(),xt&&mt.render(Q);let Pt=w.toneMapping;w.toneMapping=Gi;let $t=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),U===!0&&H.setGlobalState(w.clippingPlanes,et),go(P,Q,et),D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let kt=0,ne=$.length;kt<ne;kt++){let ce=$[kt],Ue=ce.object,Ie=ce.geometry,ae=ce.material,zt=ce.group;if(ae.side===Pe&&Ue.layers.test(et.layers)){let Xe=ae.side;ae.side=an,ae.needsUpdate=!0,vd(Ue,Q,et,Ie,ae,zt),ae.side=Xe,ae.needsUpdate=!0,Xt=!0}}Xt===!0&&(D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft))}w.setRenderTarget(Ct),w.setClearColor(V,j),$t!==void 0&&(et.viewport=$t),w.toneMapping=Pt}function go(P,$,Q){let et=$.isScene===!0?$.overrideMaterial:null;for(let X=0,ft=P.length;X<ft;X++){let St=P[X],Ct=St.object,Pt=St.geometry,$t=et===null?St.material:et,Xt=St.group;Ct.layers.test(Q.layers)&&vd(Ct,$,Q,Pt,$t,Xt)}}function vd(P,$,Q,et,X,ft){P.onBeforeRender(w,$,Q,et,X,ft),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(w,$,Q,et,P,ft),X.transparent===!0&&X.side===Pe&&X.forceSinglePass===!1?(X.side=an,X.needsUpdate=!0,w.renderBufferDirect(Q,$,et,X,P,ft),X.side=Ni,X.needsUpdate=!0,w.renderBufferDirect(Q,$,et,X,P,ft),X.side=Pe):w.renderBufferDirect(Q,$,et,X,P,ft),P.onAfterRender(w,$,Q,et,X,ft)}function xo(P,$,Q){$.isScene!==!0&&($=bt);let et=Lt.get(P),X=p.state.lights,ft=p.state.shadowsArray,St=X.state.version,Ct=K.getParameters(P,X.state,ft,$,Q),Pt=K.getProgramCacheKey(Ct),$t=et.programs;et.environment=P.isMeshStandardMaterial?$.environment:null,et.fog=$.fog,et.envMap=(P.isMeshStandardMaterial?m:R).get(P.envMap||et.environment),et.envMapRotation=et.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,$t===void 0&&(P.addEventListener("dispose",Zt),$t=new Map,et.programs=$t);let Xt=$t.get(Pt);if(Xt!==void 0){if(et.currentProgram===Xt&&et.lightsStateVersion===St)return _d(P,Ct),Xt}else Ct.uniforms=K.getUniforms(P),P.onBeforeCompile(Ct,w),Xt=K.acquireProgram(Ct,Pt),$t.set(Pt,Xt),et.uniforms=Ct.uniforms;let kt=et.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=H.uniform),_d(P,Ct),et.needsLights=ig(P),et.lightsStateVersion=St,et.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),et.currentProgram=Xt,et.uniformsList=null,Xt}function yd(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=Nr.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function _d(P,$){let Q=Lt.get(P);Q.outputColorSpace=$.outputColorSpace,Q.batching=$.batching,Q.batchingColor=$.batchingColor,Q.instancing=$.instancing,Q.instancingColor=$.instancingColor,Q.instancingMorph=$.instancingMorph,Q.skinning=$.skinning,Q.morphTargets=$.morphTargets,Q.morphNormals=$.morphNormals,Q.morphColors=$.morphColors,Q.morphTargetsCount=$.morphTargetsCount,Q.numClippingPlanes=$.numClippingPlanes,Q.numIntersection=$.numClipIntersection,Q.vertexAlphas=$.vertexAlphas,Q.vertexTangents=$.vertexTangents,Q.toneMapping=$.toneMapping}function eg(P,$,Q,et,X){$.isScene!==!0&&($=bt),D.resetTextureUnits();let ft=$.fog,St=et.isMeshStandardMaterial?$.environment:null,Ct=S===null?w.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Fi,Pt=(et.isMeshStandardMaterial?m:R).get(et.envMap||St),$t=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Xt=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),kt=!!Q.morphAttributes.position,ne=!!Q.morphAttributes.normal,ce=!!Q.morphAttributes.color,Ue=Gi;et.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ue=w.toneMapping);let Ie=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ae=Ie!==void 0?Ie.length:0,zt=Lt.get(et),Xe=p.state.lights;if(U===!0&&(z===!0||P!==M)){let nn=P===M&&et.id===g;H.setState(et,P,nn)}let he=!1;et.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Xe.state.version||zt.outputColorSpace!==Ct||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Pt||et.fog===!0&&zt.fog!==ft||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==H.numPlanes||zt.numIntersection!==H.numIntersection)||zt.vertexAlphas!==$t||zt.vertexTangents!==Xt||zt.morphTargets!==kt||zt.morphNormals!==ne||zt.morphColors!==ce||zt.toneMapping!==Ue||zt.morphTargetsCount!==ae)&&(he=!0):(he=!0,zt.__version=et.version);let ei=zt.currentProgram;he===!0&&(ei=xo(et,$,X));let ir=!1,Tn=!1,la=!1,Me=ei.getUniforms(),On=zt.uniforms;if(Ft.useProgram(ei.program)&&(ir=!0,Tn=!0,la=!0),et.id!==g&&(g=et.id,Tn=!0),ir||M!==P){Ft.buffers.depth.getReversed()?(B.copy(P.projectionMatrix),Bf(B),Of(B),Me.setValue(N,"projectionMatrix",B)):Me.setValue(N,"projectionMatrix",P.projectionMatrix),Me.setValue(N,"viewMatrix",P.matrixWorldInverse);let fn=Me.map.cameraPosition;fn!==void 0&&fn.setValue(N,tt.setFromMatrixPosition(P.matrixWorld)),Vt.logarithmicDepthBuffer&&Me.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Me.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Tn=!0,la=!0)}if(X.isSkinnedMesh){Me.setOptional(N,X,"bindMatrix"),Me.setOptional(N,X,"bindMatrixInverse");let nn=X.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Me.setValue(N,"boneTexture",nn.boneTexture,D))}X.isBatchedMesh&&(Me.setOptional(N,X,"batchingTexture"),Me.setValue(N,"batchingTexture",X._matricesTexture,D),Me.setOptional(N,X,"batchingIdTexture"),Me.setValue(N,"batchingIdTexture",X._indirectTexture,D),Me.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Me.setValue(N,"batchingColorTexture",X._colorsTexture,D));let kn=Q.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Nt.update(X,Q,ei),(Tn||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,Me.setValue(N,"receiveShadow",X.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(On.envMap.value=Pt,On.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&$.environment!==null&&(On.envMapIntensity.value=$.environmentIntensity),Tn&&(Me.setValue(N,"toneMappingExposure",w.toneMappingExposure),zt.needsLights&&ng(On,la),ft&&et.fog===!0&&nt.refreshFogUniforms(On,ft),nt.refreshMaterialUniforms(On,et,q,lt,p.state.transmissionRenderTarget[P.id]),Nr.upload(N,yd(zt),On,D)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Nr.upload(N,yd(zt),On,D),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Me.setValue(N,"center",X.center),Me.setValue(N,"modelViewMatrix",X.modelViewMatrix),Me.setValue(N,"normalMatrix",X.normalMatrix),Me.setValue(N,"modelMatrix",X.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let nn=et.uniformsGroups;for(let fn=0,Zc=nn.length;fn<Zc;fn++){let ws=nn[fn];G.update(ws,ei),G.bind(ws,ei)}}return ei}function ng(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function ig(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(P,$,Q){Lt.get(P.texture).__webglTexture=$,Lt.get(P.depthTexture).__webglTexture=Q;let et=Lt.get(P);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=Q===void 0,et.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,$){let Q=Lt.get(P);Q.__webglFramebuffer=$,Q.__useDefaultFramebuffer=$===void 0};let sg=N.createFramebuffer();this.setRenderTarget=function(P,$=0,Q=0){S=P,y=$,_=Q;let et=!0,X=null,ft=!1,St=!1;if(P){let Pt=Lt.get(P);if(Pt.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(N.FRAMEBUFFER,null),et=!1;else if(Pt.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Pt.__hasExternalTextures)D.rebindTextures(P,Lt.get(P.texture).__webglTexture,Lt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let kt=P.depthTexture;if(Pt.__boundDepthTexture!==kt){if(kt!==null&&Lt.has(kt)&&(P.width!==kt.image.width||P.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}let $t=P.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(St=!0);let Xt=Lt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[$])?X=Xt[$][Q]:X=Xt[$],ft=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?X=Lt.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[Q]:X=Xt,C.copy(P.viewport),L.copy(P.scissor),F=P.scissorTest}else C.copy(ot).multiplyScalar(q).floor(),L.copy(Rt).multiplyScalar(q).floor(),F=Ot;if(Q!==0&&(X=sg),Ft.bindFramebuffer(N.FRAMEBUFFER,X)&&et&&Ft.drawBuffers(P,X),Ft.viewport(C),Ft.scissor(L),Ft.setScissorTest(F),ft){let Pt=Lt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pt.__webglTexture,Q)}else if(St){let Pt=Lt.get(P.texture),$t=$;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.__webglTexture,Q,$t)}else if(P!==null&&Q!==0){let Pt=Lt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pt.__webglTexture,Q)}g=-1},this.readRenderTargetPixels=function(P,$,Q,et,X,ft,St){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){Ft.bindFramebuffer(N.FRAMEBUFFER,Ct);try{let Pt=P.texture,$t=Pt.format,Xt=Pt.type;if(!Vt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-et&&Q>=0&&Q<=P.height-X&&N.readPixels($,Q,et,X,Wt.convert($t),Wt.convert(Xt),ft)}finally{let Pt=S!==null?Lt.get(S).__webglFramebuffer:null;Ft.bindFramebuffer(N.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(P,$,Q,et,X,ft,St){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){let Pt=P.texture,$t=Pt.format,Xt=Pt.type;if(!Vt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=P.width-et&&Q>=0&&Q<=P.height-X){Ft.bindFramebuffer(N.FRAMEBUFFER,Ct);let kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels($,Q,et,X,Wt.convert($t),Wt.convert(Xt),0);let ne=S!==null?Lt.get(S).__webglFramebuffer:null;Ft.bindFramebuffer(N.FRAMEBUFFER,ne);let ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ff(N,ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.deleteBuffer(kt),N.deleteSync(ce),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,$=null,Q=0){P.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,P=arguments[1]);let et=Math.pow(2,-Q),X=Math.floor(P.image.width*et),ft=Math.floor(P.image.height*et),St=$!==null?$.x:0,Ct=$!==null?$.y:0;D.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,St,Ct,X,ft),Ft.unbindTexture()};let rg=N.createFramebuffer(),ag=N.createFramebuffer();this.copyTextureToTexture=function(P,$,Q=null,et=null,X=0,ft=null){P.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,P=arguments[1],$=arguments[2],ft=arguments[3]||0,Q=null),ft===null&&(X!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=X,X=0):ft=0);let St,Ct,Pt,$t,Xt,kt,ne,ce,Ue,Ie=P.isCompressedTexture?P.mipmaps[ft]:P.image;if(Q!==null)St=Q.max.x-Q.min.x,Ct=Q.max.y-Q.min.y,Pt=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,Xt=Q.min.y,kt=Q.isBox3?Q.min.z:0;else{let kn=Math.pow(2,-X);St=Math.floor(Ie.width*kn),Ct=Math.floor(Ie.height*kn),P.isDataArrayTexture?Pt=Ie.depth:P.isData3DTexture?Pt=Math.floor(Ie.depth*kn):Pt=1,$t=0,Xt=0,kt=0}et!==null?(ne=et.x,ce=et.y,Ue=et.z):(ne=0,ce=0,Ue=0);let ae=Wt.convert($.format),zt=Wt.convert($.type),Xe;$.isData3DTexture?(D.setTexture3D($,0),Xe=N.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(D.setTexture2DArray($,0),Xe=N.TEXTURE_2D_ARRAY):(D.setTexture2D($,0),Xe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);let he=N.getParameter(N.UNPACK_ROW_LENGTH),ei=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ir=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),la=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ie.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ie.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$t),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kt);let Me=P.isDataArrayTexture||P.isData3DTexture,On=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let kn=Lt.get(P),nn=Lt.get($),fn=Lt.get(kn.__renderTarget),Zc=Lt.get(nn.__renderTarget);Ft.bindFramebuffer(N.READ_FRAMEBUFFER,fn.__webglFramebuffer),Ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zc.__webglFramebuffer);for(let ws=0;ws<Pt;ws++)Me&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,X,kt+ws),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get($).__webglTexture,ft,Ue+ws)),N.blitFramebuffer($t,Xt,St,Ct,ne,ce,St,Ct,N.DEPTH_BUFFER_BIT,N.NEAREST);Ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Lt.has(P)){let kn=Lt.get(P),nn=Lt.get($);Ft.bindFramebuffer(N.READ_FRAMEBUFFER,rg),Ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,ag);for(let fn=0;fn<Pt;fn++)Me?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kn.__webglTexture,X,kt+fn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kn.__webglTexture,X),On?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,nn.__webglTexture,ft,Ue+fn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,nn.__webglTexture,ft),X!==0?N.blitFramebuffer($t,Xt,St,Ct,ne,ce,St,Ct,N.COLOR_BUFFER_BIT,N.NEAREST):On?N.copyTexSubImage3D(Xe,ft,ne,ce,Ue+fn,$t,Xt,St,Ct):N.copyTexSubImage2D(Xe,ft,ne,ce,$t,Xt,St,Ct);Ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else On?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Xe,ft,ne,ce,Ue,St,Ct,Pt,ae,zt,Ie.data):$.isCompressedArrayTexture?N.compressedTexSubImage3D(Xe,ft,ne,ce,Ue,St,Ct,Pt,ae,Ie.data):N.texSubImage3D(Xe,ft,ne,ce,Ue,St,Ct,Pt,ae,zt,Ie):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,ne,ce,St,Ct,ae,zt,Ie.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,ne,ce,Ie.width,Ie.height,ae,Ie.data):N.texSubImage2D(N.TEXTURE_2D,ft,ne,ce,St,Ct,ae,zt,Ie);N.pixelStorei(N.UNPACK_ROW_LENGTH,he),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ei),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ir),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,la),ft===0&&$.generateMipmaps&&N.generateMipmap(Xe),Ft.unbindTexture()},this.copyTextureToTexture3D=function(P,$,Q=null,et=null,X=0){return P.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,et=arguments[1]||null,P=arguments[2],$=arguments[3],X=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,$,Q,et,X)},this.initRenderTarget=function(P){Lt.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),Ft.unbindTexture()},this.resetState=function(){y=0,_=0,S=null,Ft.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var on=Math.PI,$i=on*2,xp=Math.sqrt(3)/2;function ps(n,t){let e=Math.floor(t),i=e&1?1-(t-e):t-e;return[n-2.25+.5*i,(t-3.5)*xp]}var We=Array.from({length:40},(n,t)=>ps(t%5,Math.floor(t/5))),uu=Array.from({length:6},(n,t)=>[Math.sin(t*on/3),Math.cos(t*on/3)]),vp=32,yp=20,du=n=>()=>(n=n*48271%2147483647)/2147483647;function ac(n,t,e){let i=document.createElement("canvas");i.width=n*e,i.height=t*e;let s=i.getContext("2d");s.scale(e,e),s.translate(n/2,t/2),s.lineJoin="round",s.lineCap="round";let r=(c,h,u,d,f,v=1,E=0)=>{s.beginPath(),s.ellipse(c,h,u,d,E,0,$i),s.fillStyle=f,s.globalAlpha=v,s.fill()},o=(c,h,u,d,f)=>{let v=s.createRadialGradient(c,h,0,c,h,u);v.addColorStop(0,d),v.addColorStop(1,d+"00"),r(c,h,u,u,v,f)},a=(c,h,u,d=1)=>{s.globalAlpha=d,s.strokeStyle=u,s.lineWidth=h,s.stroke(c)};function l(){let c=new vn(i);return c.colorSpace=Fe,c.anisotropy=4,c}return{c:s,dot:r,glow:o,line:a,texture:l}}function qs(n){return 3.96+.34*Math.cos(1.11*n)+.16*Math.sin(n*2.35)}function Fy(n){let t=du(735),{c:e,dot:i,glow:s,line:r,texture:o}=ac(vp,yp,72);e.fillStyle="#214660",e.fillRect(-16,-10,32,20);for(let a=0;a<960;a++){let l=t()*26-13,c=t()*18-9;s(l,c,.5+t()*2.2,a%5<2?"#0c303a":a%5===3?"#44a28c":"#318581",.56)}for(let a=0;a<11800;a++){let l=t()*24-12,c=t()*18-9;if(i(l,c,.03+t()*.16,.008+t()*.035,a%2?"#c5c15f":"#0a1c25",.18,t()*on),a%9===1)for(let h=0;h<4;h++)i(l+t()*.17,c+t()*.17,.018,.052,h===2?"#f0d483":"#aebb47",.52,t()*1.7)}for(let a of[-1,1]){let l=new Path2D;for(let c=0;c<=200;c++){let h=c*.1-10;l.lineTo(a*(qs(h*a)+(t()-.5)*.145),h)}for(let[c,h,u]of[[2.3,"#182d24",.23],[1.99,"#154735",.54],[1.76,"#b3a568",.74],[1.57,"#66caaa",1],[1.37,"#238f8d",1],[1.18,"#117478",1],[.89,"#136373",1],[.58,"#155369",.61]])r(l,c,h,u);for(let c=0;c<1300;c++){let h=t()*18-9,u=t()*1.43-.715,d=a*(qs(h*a)+u),f=a*(Math.atan((qs(h*a+.1)-qs(h*a-.1))*5)*-a+.13);if(i(d,h,.005+t()*.013,.034+t()*.13,t()<.8?"#d3ffe4":"#041e3d",.1+t()*.22,f),c%5===0){let v=a*(qs(h*a)+Math.sign(u)*(.7+t()*.12)),E=.072+t()*.092;i(v,h+.03,E,E*.85,"#093641",.6),i(v,h,E*.95,E*.8,t()<.5?"#597057":"#7a8564",.96),i(v-.02,h-.014,E*.76,E*.56,"#c7c080",.5)}}}for(let[a,l,c,h]of n){let u=(a==="biome0_3"?.28:a==="biome0_0"?.75:.54)*h;s(l+.05,c,u*1.72,"#081723",.8),s(l,c,u*.84,"#09131d",.9)}for(let a of[-1,1]){for(let l of[-3.1,0,3.1])s(3.2*a,l,.96,"#ffb73d",.37);for(let l=0;l<110;l++){let c=a*(3.13+t()*.71),h=t()*7.8-3.9;i(c,h,.06,.025,t()<.5?"#db7519":"#ffd667",.63,t()*on)}}for(let a=0;a<10;a++)e.beginPath(),e.roundRect(-3.1-a*.035,-3.9-a*.035,6.51+a*.07,7.88+a*.07,.45),e.fillStyle="#04121d",e.globalAlpha=.135,e.fill();return o()}function By(){let{c:n,dot:t,glow:e,line:i,texture:s}=ac(8,8,192),r=du(4921),o=n.createLinearGradient(0,-4,0,4);o.addColorStop(0,"#696478"),o.addColorStop(.42,"#516574"),o.addColorStop(.66,"#3a6a7d"),o.addColorStop(1,"#244e67"),n.fillStyle=o,n.fillRect(-4,-4,8,8);for(let a=0;a<146;a++)e(r()*8-4,r()*8-4,.26+r()*.72,a%2?"#142939":"#8db3c3",.17);for(let[a,l]of We){let c=new Path2D;for(let[h,u]of uu)c.lineTo(a+h*.53,l+u*.53);c.closePath(),n.globalAlpha=.025+r()*.105,n.fillStyle=r()>.5?"#091630":"#e7e4c4",n.fill(c),i(c,.056,"#253639",.14),i(c,.011,"#bbddf3",.43);for(let h=0;h<3;h++){let[u,d]=uu[Math.floor(r()*6)],f=new Path2D;f.moveTo(a+u*.54,l+d*.54),f.lineTo(a+u*.45+.046,l+d*.438),f.lineTo(a+u*.388,l+d*.4),f.lineTo(a+u*.283-.015,l+d*.318),i(f,.012,"#1c3238",.22)}}for(let a of[.64,.74,1.34,1.41,1.56,2.52,2.58]){let l=new Path2D;l.arc(0,0,a,0,$i),i(l,.034,"#15283b",.5),i(l,.017,"#f3d288",a>2?.31:.47)}for(let a=0;a<48;a++){let l=a*$i/48;n.save(),n.rotate(l);let c=new Path2D;if(c.moveTo(0,1.43),c.lineTo(0,a%3?1.47:1.524),i(c,a%3?.014:.036,"#e4c679",.71),a%6===0){let h=new Path2D;h.moveTo(0,.15),h.lineTo(-.22,.44),h.lineTo(0,a%12?.88:1.16),h.lineTo(.22,.44),h.closePath(),n.fillStyle="#183247",n.globalAlpha=.47,n.fill(h),i(h,.019,"#f7dc8e",.6);let u=new Path2D;u.moveTo(0,.15),u.lineTo(-.22,.44),u.lineTo(0,a%12?.88:1.16),n.fillStyle="#ffdc8d",n.globalAlpha=.33,n.fill(u)}n.restore()}for(let a=0;a<15544;a++){let l=r()*6-3,c=r()*7.5-3.75;t(l,c,.004+r()*.038,.002+r()*.011,a%2?"#ebdfaf":"#111e24",.04+r()*.13,r()*on)}for(let a=0;a<320;a++){let l=a%2?1:-1,c=r()*8-4,h=l*(2.5+r()*.63);e(h,c,.054+r()*.3,"#1a4150",.45);for(let u=0;u<4;u++)t(h+r()*.12,c+r()*.07,.02,.011,"#6eb8b3",.48,r()*on)}return s()}function Oy(){let{c:n,dot:t,line:e,glow:i,texture:s}=ac(8,8,152);n.fillStyle="#101f34",n.fillRect(-4,-4,8,8);for(let r of[-1,1]){n.save(),n.scale(r,r);for(let o=0;o<4;o++){let a=xp*(2*o-3.5);n.save(),n.translate(2.78,a);let l=new Path2D;l.moveTo(0,-.54),l.lineTo(-.485,-.265),l.lineTo(-.485,.265),l.lineTo(0,.54),n.fillStyle="#203a50",n.globalAlpha=.72,n.fill(l),e(l,.024,"#967042",.83);let c=new Path2D;c.moveTo(0,-.374),c.lineTo(-.213,-.214),c.lineTo(-.351,0),c.lineTo(-.213,.214),c.lineTo(0,.374),e(c,.024,"#0e2429",.78),n.translate(-.02,0),e(c,.016,"#d7aa5d",.87);let h=new Path2D;h.moveTo(-.061,0),h.lineTo(-.186,-.098),h.lineTo(-.275,0),h.lineTo(-.186,.098),h.closePath(),n.fillStyle=a*r<0?"#874630":"#177269",n.globalAlpha=1,n.fill(h),e(h,.025,"#edba62",.79),i(-.169,0,.138,a*r<0?"#ff8148":"#3be5b8",.37),t(-.17,0,.037,.026,"#ffecb3"),n.restore()}for(let o=0;o<5;o++){let a=-2.25+o,l=new Path2D;l.moveTo(a-.342,3.588),l.lineTo(a,3.403),l.lineTo(a+.342,3.588),e(l,.024,"#a98048",.98),t(a,3.517,.041,.041,"#d89d4c",.85)}n.restore()}return s()}function ky(){let{c:n,texture:t}=ac(32,20,20),e=n.createLinearGradient(-14,0,14,0);for(let s of[-1,1])for(let[r,o]of[[2.9,"#06172000"],[4,"#0824311e"],[5.3,"#07273a48"],[7,"#09233e85"],[11,"#08172ab8"]])e.addColorStop(.5+s*r/28,o);n.fillStyle=e,n.fillRect(-16,-10,32,20);let i=n.createRadialGradient(0,0,3.4,0,0,8.5);return i.addColorStop(0,"#06152000"),i.addColorStop(.43,"#07152639"),i.addColorStop(1,"#02122390"),n.fillStyle=i,n.fillRect(-16,-10,32,20),t()}function zy(){let n=[],t=[],e=[],i=[],s=new W,r=new W;function o(c,h,u,d=1){s.subVectors(h,c).cross(r.subVectors(u,c)).normalize();for(let f of[c,h,u])n.push(...f),t.push(f.x/8+.5,.5-f.z/8),e.push(d,d,d),i.push(...s)}for(let[c,h]of We){let u=new W(c,0,h),d=(x,p)=>uu.map(([b,T])=>new W(c+x*b,p,h+x*T)),f=d(.545,0),v=d(.567,-.032),E=d(.567,-.116);for(let x=0;x<6;x++){let p=(x+1)%6;o(u,f[x],f[p]),o(f[x],v[x],f[p],.78),o(f[p],v[x],v[p],.78),o(v[x],E[x],v[p],.47),o(v[p],E[x],E[p],.47)}}let a=new Ee;for(let[c,h,u]of[["position",n,3],["uv",t,2],["color",e,3],["normal",i,3]])a.setAttribute(c,new ue(h,u));let l=new jt(a,new Ye({map:By(),roughness:.84,vertexColors:!0}));return l.receiveShadow=!0,l}function _p(n,t){let e=du(9123),i=[],s=[],r=(A,y,_,S,g,M=!0)=>{let C=new jt(A,y);return C.position.set(_,S,g),C.castShadow=M,C.receiveShadow=!0,n.add(C),C},o=new pi,a=new Map,l=A=>(a.has(A)||a.set(A,new Ye({color:A,roughness:.82})),a.get(A)),c=(A,y,_,S,g,M,C,L=0)=>{let F=r(o,l(C),A,_,y);return F.scale.set(S,M,g),F.rotation.y=L,F},h=(A,y,_,S,g,M,C,L=8)=>r(new zi(S,g,M,L),l(C),A,_,y);for(let A of[-1,1]){for(let y=0;y<7;y++)for(let _=0;_<13;_++){let S=-8.2+_*1.37+e()*.8,g=5.1+y*1.52+e()*.65;if(!(g<qs(A*S)+.94||e()<.075)&&(i.push(["biome0_0",g*A,S,.5+e()*.62,e()*$i,e()]),!(y>3)))for(let M=0;M<3;M++)i.push([M===0?"biome0_1":"biome0_3",A*(g+.72*e()-.49),S+.34+e()*.73,.42+e()*.5,e()*$i,e()])}for(let y of[-3.1,0,3.1])for(let _ of[-1,1])i.push(["biome0_1",A*3.4,y+_*.52,.31+e()*.23,e()*$i,.5]),i.push(["biome0_3",A*3.38,y+_*.54,.47+e()*.23,e()*$i,.5]);for(let y=0;y<28;y++){let _=-4.4+y*.34+e()*.23;if(Math.abs(_)<.74)continue;let S=A*(qs(_*A)+.85+e()*.29);i.push([y%4?"biome0_1":"biome0_3",S,_,.35+e()*.54,e()*$i,.6])}}for(let A of[-1,1])for(let y=0;y<5;y++)for(let _=0;_<6;_++){let S=_*1.28-3.27+e()*.72,g=A*(5.68+y*1.57+e()*.95);i.push(["biome0_0",S,g,.61+e()*.43,e()*$i,e()])}let u=r(new Pn(vp,yp),new Ye({map:Fy(i)}),0,-.55,0,!1);u.rotation.x=-on/2;let d=new be;for(let A of["biome0_0","biome0_1","biome0_3"]){let y=i.filter(g=>g[0]===A),_=t[A],S=new In(_.geometry,_.material,y.length);S.castShadow=S.receiveShadow=!0,y.forEach(([,g,M,C,L,F],V)=>{d.position.set(g,-.56,M),d.rotation.set(0,L,0),d.scale.setScalar(C),d.updateMatrix(),S.setMatrixAt(V,d.matrix);let j=new Ht(A==="biome0_0"?F<.28?14189901:F<.66?4633276:8166059:10201546);S.setColorAt(V,j.multiplyScalar((.54+F*.57)*(Math.abs(g)>8?.77:1)))}),n.add(S)}for(let A of[-1,1])for(let[y,_,S,g,M]of[["biome0_2",4.98,1.76,.64,.36],["landmark1",4.79,-.56,.74,-1.34],["biome0_2",5.56,-2.36,.63,.1]]){let C=t[y].clone();C.position.set(A*_,-.5,S),C.rotation.y=A*M,C.scale.setScalar(g),n.add(C)}let f=1846336,v=4216423,E=6714250,x=14000205,p=10117422;c(0,0,-.4,6.26,7.55,.47,f),c(0,0,-.244,6.34,7.62,.079,p),c(0,0,-.162,6.16,7.46,.136,2439228);let b=r(new Pn(5.62,7.28),new Ye({map:Oy()}),0,-.072,0,!1),T=b.geometry.attributes.uv;for(let A=0;A<T.count;A++)T.setXY(A,.5+(T.getX(A)-.5)*5.62/8,.5+(T.getY(A)-.5)*7.28/8);b.rotation.x=-on/2,n.add(zy());let w=r(new Pn(32,20),new qe({map:ky(),transparent:!0,depthTest:!1,depthWrite:!1}),0,0,0,!1);w.rotation.x=-on/2,w.renderOrder=22;for(let A of[-1,1]){for(let y=0;y<12;y++){let _=(y-5.5)*.614;c(A*2.954,_,-.107,.351,.602,.263,y%3?v:E),c(A*2.954,_,.028,.292,.546,.036,f),c(A*2.954,_,.052,.082,.082,.018,x,on/4),c(A*2.954,_-.16,.052,.014,.134,.016,p),c(A*2.954,_+.16,.052,.014,.134,.016,p)}for(let y of[-1,1]){let _=A*(2.955+y*.138);c(_,0,.053,.025,7.47,.046,x)}for(let y=0;y<10;y++){let _=(y-4.5)*.615;c(_,A*3.682,-.093,.598,.236,.253,y%3?v:E),c(_,A*3.684,.037,.521,.144,.036,f),c(_,A*3.684,.061,.084,.084,.032,x,on/4)}c(0,A*3.795,-.047,6.18,.042,.087,x);for(let y of[-3.18,0,3.18]){let _=A*3.19,g=y===0?16757824:y>0?2617824:16738114;h(_,y,-.375,.39,.45,.37,f),h(_,y,-.144,.37,.42,.13,E),h(_,y,-.046,.36,.33,.06,p),h(_,y,.114,.292,.315,.29,v),h(_,y,.284,.345,.317,.082,x),h(_,y,.36,.277,.266,.084,f),h(_,y,.457,.318,.175,.156,p),h(_,y,.54,.313,.324,.044,x),h(_,y,.566,.239,.238,.024,3415580);for(let M=0;M<4;M++){let C=(M+.5)*on/2,L=_+Math.sin(C)*.274,F=y+Math.cos(C)*.274;h(L,F,.603,.037,.051,.172,x,5),h(L,F,.729,0,.064,.125,p,5)}s.push({x:_,z:y,y:.62,color:g})}for(let y of[-1.6,1.6]){let _=3.315*A,S=y>0?1409913:10765881,g=new qe({color:y>0?8585195:16751191});for(let C=0;C<4;C++)c(_,y+(C-1.5)*.47,-.183,.275,.446,.223,C%2?f:v);c(_,y,-.046,.212,1.94,.075,p),c(_,y,.003,.156,1.91,.039,S),r(o,g,_,.025,y).scale.set(.026,.015,1.724);for(let C of[-.61,0,.61]){c(_,y+C,.05,.194,.194,.052,x,on/4);let L=r(o,g,_,.086,y+C);L.scale.set(.104,.04,.104),L.rotation.y=on/4}}}return s}var ln=Math.PI,ms=ln*2,Ce=Math.sin,li=Math.cos,Ln=n=>Math.min(1,Math.max(0,n)),oc=new Ht,Or=16774878;function Vy(){let n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d");for(let e=0;e<16;e++){t.save(),t.translate(e%4*256+128,(e>>2)*256+128),t.strokeStyle=t.fillStyle="#fff",t.lineWidth=5,t.shadowColor="#fff",t.lineCap=t.lineJoin="round";let i=(r,o=!0)=>{t.beginPath();for(let a=0;a<r.length;a+=2)t.lineTo(r[a],r[a+1]);o?(t.closePath(),t.fill()):t.stroke()},s=(r,o)=>{t.lineWidth=o,t.beginPath(),t.arc(0,0,r,0,ms),t.stroke()};switch(e){case 0:{let r=t.createRadialGradient(0,0,0,0,0,121);for(let[o,a]of[[0,1],[.1,.78],[.28,.42],[.54,.16],[.8,.03],[1,0]])r.addColorStop(o,"rgba(255,255,255,"+a+")");t.fillStyle=r,t.fillRect(-128,-128,256,256);break}case 1:{let r=t.createLinearGradient(0,-126,0,126);[0,.1,.35,1,.35,.1,0].forEach((o,a)=>r.addColorStop([0,.18,.4,.5,.6,.82,1][a],"rgba(255,255,255,"+o+")")),t.fillStyle=r,t.fillRect(-128,-128,256,256);break}case 2:t.shadowBlur=16,i([0,-102,18,-18,97,0,18,18,0,102,-18,18,-97,0,-18,-18]);break;case 3:t.shadowBlur=12,s(103,5),s(95,2),s(69,3);for(let r=0;r<24;r++)t.rotate(ms/24),r%3===0?(i([0,-116,13,-85,0,-34,-13,-85,0,-116],!1),i([0,-99,7,-84,0,-65,-7,-84])):i([-6,-84,0,-92,6,-84,0,-77]);break;case 4:t.shadowBlur=13,s(104,6),t.globalAlpha=.5,s(92,2);break;case 5:t.shadowBlur=25,i([0,-112,48,-9,0,110,-48,-9]);break;case 6:t.shadowBlur=19,t.fillRect(-25,-88,50,176),t.fillRect(-88,-25,176,50);break;case 7:t.shadowBlur=12,t.lineWidth=11;for(let r=0;r<6;r++)t.rotate(ms/6),i([0,0,0,101],!1),i([-27,71,0,46,27,71],!1);break;case 8:t.shadowBlur=19,t.beginPath(),t.moveTo(0,98),t.bezierCurveTo(-92,62,-34,12,-41,-34),t.quadraticCurveTo(-19,-19,-12,12),t.bezierCurveTo(32,-37,3,-54,2,-107),t.bezierCurveTo(81,7,69,78,0,98),t.fill();break;case 9:t.shadowBlur=9,t.lineWidth=11;for(let r=0;r<2;r++){let o=1+60*r;i([-82,o,0,o-67,82,o,0,o-28])}break;case 10:{t.shadowBlur=6;let r=[];for(let o=0;o<10;o++){let a=o%2?50:104;r.push(a*Ce(o*ln/5),-a*li(o*ln/5))}i(r);break}case 11:i([-128,-128,128,-128,128,128,-128,128]);break;case 12:t.shadowBlur=14,t.beginPath(),t.moveTo(-108,-4),t.bezierCurveTo(-45,-104,42,-5,109,-5),t.bezierCurveTo(23,94,-71,60,-108,-4),t.fill();break;case 13:i([0,-119,65,12,19,-10,11,106,-11,106,-19,-10,-65,12]);break;case 14:t.shadowBlur=17,i([-22,-90,22,-90,22,24,-22,24]),i([-22,55,22,55,22,99,-22,99]);break;case 15:t.shadowBlur=14,s(87,4);for(let r=0;r<8;r++)t.rotate(ms/8),i([0,117,-9,85,0,74,9,85]);break}t.restore()}return new vn(n)}function Hy(){let n=document.createElement("canvas");n.width=n.height=512;let t=n.getContext("2d");return t.font="900 94px Arial",t.textAlign="center",t.textBaseline="middle",t.lineWidth=15,t.lineJoin="round",t.strokeStyle="#061022",t.fillStyle="#fff",[..."0123456789+−★"].forEach((e,i)=>{let s=i%4*128+64,r=(i>>2)*128+68;t.strokeText(e,s,r),t.fillText(e,s,r)}),new vn(n)}var lc=class{constructor(t,e,i,s=!1){this.limit=i,this.count=0;let r=new Ee,o=new Uint16Array(i*6);for(let c=0;c<i;c++){let h=c*4;o.set([h,h+1,h+2,h+2,h+1,h+3],c*6)}r.setIndex(new ve(o,1)),this.store=new Ar(new Float32Array(i*4*9),9),this.store.setUsage(Lr),this.b=this.store.array,r.setAttribute("position",new ki(this.store,3,0)),r.setAttribute("uv",new ki(this.store,2,3)),r.setAttribute("dye",new ki(this.store,4,5)),e.minFilter=Cn,e.generateMipmaps=!1;let a=new ke({uniforms:{atlas:{value:e}},transparent:!0,side:Pe,depthWrite:!1,depthTest:!s,blending:s?Hn:$n,vertexShader:`attribute vec4 dye;varying vec4 col;varying vec2 v;
       void main(){v=uv;col=dye;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D atlas;varying vec4 col;varying vec2 v;
       void main(){gl_FragColor=texture2D(atlas,v)*col;}`});a.forceSinglePass=!0;let l=this.mesh=new jt(r,a);l.renderOrder=s?12:4,l.frustumCulled=!1,l.visible=!1,t.add(l)}start(t){this.count=0,this.s=t,this.c=Math.sqrt(1-t*t)}quad(t,e,i,s,r,o,a,l,c,h,u,d){if(d<.005||this.count===this.limit)return;oc.setHex(u,Fi);let f=this.b,v=this.count++*36,E=t%4*.25,x=.75-(t>>2)*.25;for(let p=0;p<4;p++){let b=v+p*9,T=p&1?1:-1,w=p&2?1:-1;f[b]=e+T*r+w*l,f[b+1]=i+T*o+w*c,f[b+2]=s+T*a+w*h,f[b+3]=E+(T>0?.248:.002),f[b+4]=x+(w>0?.248:.002),f[b+5]=oc.r,f[b+6]=oc.g,f[b+7]=oc.b,f[b+8]=d}}flat(t,e,i,s,r,o,a,l){let c=li(o)*r*.5,h=Ce(o)*r*.5;this.quad(t,e,i,s,c,0,h,h,0,-c,a,l)}spark(t,e,i,s,r,o,a,l,c){let h=li(a)*.5,u=Ce(a)*.5;this.quad(t,e,i,s,r*h,r*u*this.c,-r*u*this.s,-o*u,o*h*this.c,-o*h*this.s,l,c)}beam(t,e,i,s,r,o,a,l,c){let h=(s-t)*.5,u=(r-e)*.5,d=(o-i)*.5,f=u*this.c-d*this.s,v=a*.5/(Math.hypot(h,f)||1);this.quad(1,t+h,e+u,i+d,h,u,d,-f*v,h*v*this.c,-h*v*this.s,l,c)}finish(){this.mesh.visible=!!this.count,this.count&&(this.mesh.geometry.setDrawRange(0,this.count*6),this.store.clearUpdateRanges(),this.store.addUpdateRange(0,this.count*36),this.store.needsUpdate=!0)}};function Mp(){return new ke({transparent:!0,depthWrite:!1,blending:$n,uniforms:{pulse:{value:0}},vertexShader:`varying vec3 vN,vP;void main(){
      vP=position;vN=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec3 vN,vP;uniform float pulse;
    void main(){
      float edge=pow(1.-max(0.,normalize(vN).z),2.15);
      float ripple=smoothstep(.72,1.,sin(8.*vP.y-2.5*pulse));
      vec3 tint=mix(vec3(.06,.49,1.),vec3(.63,.98,1.),edge);
      gl_FragColor=vec4(tint,.048+.76*edge+ripple*(.045+edge*.18));
    }`})}function Gy(n,t){return[6,13,19,22,27].includes(n)?16745767:[8,18,25,28].includes(n)?6682009:[7,9,20,23].includes(n)?13597183:[11,12,14,21].includes(n)?4573951:t||16763223}var Wy={hit:.64,slash:.22,shot:.23,jump:.355,heal:.84,shield:.68,death:.61,cast:.68,upgrade:.87,equip:.65},cc=class{constructor(t){this.pool=[],this.seed=0,this.fx=new lc(t,Vy(),2048),this.text=new lc(t,Hy(),512,!0)}clear(){this.pool.length=0}push(t){if(this.pool.length>=120||!Number.isFinite(t.x)||!Number.isFinite(t.y))return;let[e,i]=ps(t.x,t.y),[s,r]=t.tx==null?[e,i]:ps(t.tx,t.ty),o=t.type,a=t.card,l=t.amount?Math.abs(Math.round(t.amount)):0,c=t.color||16763511;(o==="shot"||o==="cast")&&(c=Gy(a,c)),o==="upgrade"&&(c=16761936),o==="equip"&&(c=9369599),o==="heal"&&(c=6749612);let h=0;if(l){let d=this.pool.find(f=>f.uid===t.uid&&f.age<.11&&f.amount&&f.type===o);if(d){d.amount+=l;return}h=this.pool.reduce((f,v)=>f+Number(v.amount&&v.uid===t.uid&&v.age<.315),0)%3}let u={type:o,card:a,x:e,z:i,tx:s,tz:r,color:c,uid:t.uid,amount:l,slot:h,age:0,life:Wy[o]||.45,seed:++this.seed*1.718};o==="shot"&&(a===11||t.building===2?u.arc=!0:a===23?u.ray=!0:[7,8,13,22].includes(a)&&(u.lob=!0,u.life=.5)),this.pool.push(u)}numbers(t,e,i){let{amount:s,slot:r,tx:o,tz:a,type:l}=t,c=(l==="heal"?"+":"")+s,h=Math.min(.4,Math.max(.22,22/i))*(s>=200?1.14:1)*(1+.24*Ce(ln*Ln(e*3))),u=a-.47*e,d=o+[-.165,.198,-.286][r]+.08*Ce(t.seed)*e,f=.77+e*.74+(r===2?.31:0),v=this.text,E=(.226*c.length+.06)*h,x=.38*h,p=f*v.c-u*v.s;if(t.dx==null){let A=1/0;for(let[y,_]of[[0,0],[.12,.31],[-.19,.52],[0,-.32],[-.42,.14],[.45,0],[.12,.76],[-.52,-.27],[.52,.47]]){let S=Math.hypot(y,_);(p+_>3.25||Math.abs(d+y)>2.7)&&(S+=9);for(let g of this.boxes)Math.abs(d+y-g.x)<g.w+E&&Math.abs(p+_-g.v)<g.h+x&&(S+=2);if(S<A&&(A=S,t.dx=y,t.dy=_),!S)break}}d+=t.dx;let b=Math.min(t.dy,3.43-p-x);f+=b*v.c,this.boxes.push({x:d,v:p+b,w:E,h:x});let T=Ln((1-e)*2.9),w=l==="heal"?9699260:l==="shield"?9234431:s>=200?16764265:16774617;for(let A=0;A<c.length;A++){let y=c[A]==="+"?10:+c[A];this.text.spark(y,d+h*.438*(A-(c.length-1)*.5),f,u-b*v.s,h,h,0,w,T)}}shoot(t,e){let{x:i,z:s,tx:r,tz:o,seed:a,card:l,color:c}=t,h=r-i,u=o-s,d=Math.hypot(h,u),f=this.fx;if(t.arc||t.ray){let A=Math.round(e*4),y=t.ray?1:Math.max(6,Math.floor(d*5)),_=1-e*e,S=i,g=s,M=.61;for(let C=1;C<=y;C++){let L=C/y,F=C===y?0:Ce(a+C*171.81+A*48)*.106,V=i+L*h+F,j=s+L*u+F*1.2,Z=.57+.08*Ce(L*ln)+F;f.beam(S,M,g,V,Z,j,t.ray?.44:.165,c,_*.79),f.beam(S,M,g,V,Z,j,t.ray?.12:.055,13565951,_),(C===3||C===8)&&f.beam(S,M,g,S-.16,M+.23,g+.13,.052,8977151,_),S=V,M=Z,g=j}f.spark(0,r,.63,o,1.26,1.26,0,c,_*.85);return}let v=t.lob?Ln(e/.61):e,E=.64+Ce(ln*v)*Math.min(t.lob?1.36:.32,d*(t.lob?.32:.061)),x=i+v*h,p=s+v*u,b=.79/(d||1),T=Ln(v-b),w=.64+Ce(ln*T)*Math.min(t.lob?1.36:.32,d*(t.lob?.32:.061));if(v<1){f.beam(i+T*h,w,s+T*u,x,E,p,t.lob?.16:.089,c,.9),f.spark(0,x,E,p,.83,.83,0,c,.92),f.spark(l===14?7:t.lob?8:5,x,E,p,t.lob?.32:.153,.3,Math.atan2(-h,-u),Or,.97);for(let A=1;A<=5;A++){let y=Ln(v-b*A*.19),_=.64+Ce(ln*y)*Math.min(t.lob?1.36:.32,d*(t.lob?.32:.061)),S=.13-.018*A;f.spark(2,i+y*h+li(a+A*3)*.054,_,s+y*u,S,S,v+A,c,.92)}}else{let A=Ln((e-.61)/.39),y=1-A;f.flat(4,r,.068,o,.44+2.5*Math.sqrt(A),0,c,y),f.spark(0,r,.58,o,2.74,2.74,0,c,y*.74);for(let _=0;_<10;_++){let S=a+_*ms/10,g=(.16+.73*A)*(.52+.23*(_%3));f.spark(l===8?12:8,r+g*li(S),.36+A*(.35+.35*(_%3)),o+g*Ce(S),.35*y,.67*y,-li(S),_%2?c:Or,y)}}}slash(t,e){let i=this.fx,s=Math.atan2(t.tx-t.x,t.tz-t.z),r;for(let o=0;o<=12;o++){let a=o/12,l=s+(-1.48+1.68*a+e)*Math.sign(li(t.seed)),c=.76+.09*Ce(ln*a),h=Ce(a*ln)*Ce(e*ln),u=t.x+c*Ce(l),d=t.z+c*li(l),f=.38+.29*a;r&&(i.beam(...r,u,f,d,h*.25,t.color,h*.84),i.beam(...r,u,f,d,h*.092,Or,h)),r=[u,f,d]}}burst(t,e){let{type:i,card:s,x:r,z:o,tx:a,tz:l,color:c,seed:h}=t,u=this.fx,d=1-e,f=i==="heal",v=i==="upgrade",E=i==="equip",x=i==="cast";if(i==="hit"){if(e>.46)return;let y=e/.46,_=.83*(1-y);u.spark(0,a,.47,l,_,_,0,c,.8*(1-y));for(let S=0;S<5;S++){let g=h+ms*S/5,M=.12+.39*y;u.spark(5,a+M*li(g),.33+y*.51,l+M*Ce(g),.078,.248*(1-y),-g,Or,1-y)}return}if(i==="jump"){let y=(1-e)*.57;u.flat(4,r,.051,o,.53+e*.71,0,c,y),u.flat(0,a,.054,l,.37+e*.8,0,c,.67*Ce(ln*e));return}let p=x?s===26?3.92:[5,9,19,21,25].includes(s)?2.83:1.78:v?2.02:1.38;if(u.flat(x||v?3:f||E?15:4,r,.06,o,.47+(p-.47)*Math.sqrt(Ln(e*1.75)),h+e*.79,c,Ln(d*1.4)),u.spark(0,r,.48,o,p,p,0,c,.57*d),x||v||E){u.flat(4,r,.058,o,p*(.46+Math.sqrt(e)*.87),h,c,.68*d);for(let y=0;y<6;y++){let _=h+ms*y/6,S=r+.43*Ce(_),g=o+.43*li(_);u.beam(S,.05,g,S,.29+Ce(e*ln)*1.31,g,.13,c,.37*d)}}if(v){let y=Ce(ln*Ln(e*1.5))*.25+.49;u.spark(10,r,1+e*.76,o+.05,y,y,0,16759867,Ln(d*4)),u.spark(9,r,.58+e*.69,o+.06,.44,.44,0,Or,Ln(d*3))}let b=v?19:x?15:f?7:9,T=x&&[14,12].includes(s),w=x&&[6,13,19,22].includes(s),A=x&&[25,28,8].includes(s);for(let y=0;y<b;y++){let _=h+ms*y/b+(f?3.65:1.45)*e,S=f?.41+.04*Ce(y):(.18+.55*e)*(y%3*.29+.61),g=f?.27+(e*1.32+y*.37)%1.34:.28+(.19+.19*(y%5))*Ce(ln*e)+e*.48,M=f?y%3?2:6:T?7:w?8:A?12:y%3?5:2,C=(f?.16:w?.27:T||A?.23:.14)*Ln(d*1.8);u.spark(M,r+S*Ce(_),g,o+S*li(_),C,M===5?C*1.6:C,f?0:_,y%3||f?c:Or,Ln(2*d))}}tick(t,e,i,s){this.boxes=[],this.fx.start(e),this.text.start(e);let r=0;for(let o of this.pool){o.age+=t;let a=o.age/o.life;a>=1||(this.pool[r++]=o,s||(o.type==="shot"?this.shoot(o,a):o.type==="slash"?this.slash(o,a):this.burst(o,a)),o.amount&&o.type!=="death"&&this.numbers(o,a,i))}this.pool.length=r,this.fx.finish(),this.text.finish()}};async function pu(n){let t;if(n.startsWith("/")||n.startsWith("./")||n.startsWith("https://")){let d=await fetch(n);if(!d.ok)throw Error("Не удалось получить модели");t=await d.arrayBuffer()}else{let d=atob(n);t=new Uint8Array(d.length);for(let f=0;f<d.length;f++)t[f]=d.charCodeAt(f)}let e=t instanceof Uint8Array?t:new Uint8Array(t),i=e[0]===31&&e[1]===139?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e.buffer,s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=s+7&-4,a=(d,f)=>{let v=new d(i,o,f);return o+=v.byteLength+3&-4,v},l=([d,f,...v])=>{let E=a(Uint16Array,d*3),x=a(Int8Array,d*3),p=a(Uint8Array,d*3),b=a(Uint16Array,f),T=new Float32Array(d*3),w=new Int8Array(d*3),A=new Float32Array(d*3);for(let S=0;S<3;S++){let g=v[S],M=v[3+S]/65535,C=0;for(let L=0;L<d;L++){let F=d*S+L,V=L*3+S;C=C+E[F]&65535,T[V]=g+M*C,w[V]=x[F],A[V]=(p[F]/255)**2}}let y=b.slice();for(let S=1;S<y.length;S++)y[S]+=y[S-1];let _=new Ee;return _.setAttribute("position",new ve(T,3)),_.setAttribute("normal",new ve(w,3,!0)),_.setAttribute("color",new ve(A,3)),_.setIndex(new ve(y,1)),_},c=new Ye({vertexColors:!0,side:Pe,roughness:.74,metalness:.035}),h=d=>{let f=d.mesh?new jt(l(d.mesh),c):new mn;if(f.name=d.name,d.translation&&f.position.fromArray(d.translation),d.rotation&&f.quaternion.fromArray(d.rotation),d.scale&&f.scale.fromArray(d.scale),d.children)for(let v of d.children)f.add(h(v));return f},u=new mn;for(let d of r)u.add(h(d));if(o!==i.byteLength)throw Error("Версия моделей устарела");return u}var fu=new Map;function $y(n,t){if(fu.has(n))return fu.get(n);let e=t.reduce((d,f)=>d+f.geometry.attributes.position.count,0),i=t.reduce((d,f)=>d+f.geometry.index.count,0),s=new Float32Array(3*e),r=new Int8Array(3*e),o=new Uint8Array(3*e),a=new Uint8Array(e),l=e<65536?new Uint16Array(i):new Uint32Array(i),c=0,h=0;t.forEach((d,f)=>{let{attributes:v,index:E}=d.geometry;s.set(v.position.array,3*c),r.set(v.normal.array,3*c);for(let x=0;x<v.color.array.length;x++)o[3*c+x]=Math.round(255*Math.sqrt(v.color.array[x]));a.fill(f,c,c+v.position.count);for(let x=0;x<E.count;x++)l[h++]=E.array[x]+c;c+=v.position.count});let u=new Ee;return u.setIndex(new ve(l,1)),u.setAttribute("position",new ve(s,3)),u.setAttribute("normal",new ve(r,3,!0)),u.setAttribute("pigment",new ve(o,3,!0)),u.setAttribute("part",new ve(a,1)),fu.set(n,u),u}var Xy=`
  uniform mat4 limb[16];
  attribute float part;
  attribute vec3 pigment;
  varying vec3 vPaint;
  varying vec3 vN;
  varying vec3 vWorld;
  void main(){
    mat4 transform=limb[int(part)];
    vec4 world=modelMatrix*transform*vec4(position,1.);
    vWorld=world.xyz;
    vN=normalize(mat3(modelMatrix)*mat3(transform)*normal);
    vPaint=pigment*pigment;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`,qy=`
 uniform vec3 flash;
 uniform float alpha;
 uniform float ghost;
 uniform float champion;
 varying vec3 vPaint;
 varying vec3 vN;
 varying vec3 vWorld;
 void main(){
   vec3 N=normalize(vN);
   vec3 eye=normalize(cameraPosition-vWorld);
   float rim=pow(1.-clamp(dot(N,eye),0.,1.),2.7);
   vec3 sun=normalize(vec3(-.6,.89,.34));
   float diffuse=dot(N,sun);
   float key=.5*max(diffuse,0.)+.5*smoothstep(-.07,.59,diffuse);
   float sky=smoothstep(-.95,.8,N.y);
   float ground=mix(.82,1.,smoothstep(.0,.44,vWorld.y));
   vec3 light=mix(vec3(.38,.33,.41),vec3(.62,.77,.94),sky);
   light+=vec3(.95,.76,.53)*key;
   float hot=pow(max(0.,dot(N,normalize(eye+sun))),22.);
   float gold=smoothstep(.04,.4,vPaint.r-vPaint.b)*smoothstep(.03,.24,vPaint.g);
   vec3 shade=vPaint*light*ground;
   shade+=mix(vec3(.11,.14,.19),vec3(.96,.74,.36),gold)*hot;
   float back=max(0.,dot(N,normalize(vec3(.24,.56,-.92))));
   shade+=vec3(.93,.65,.31)*back*rim*(.50+gold*.42);
   shade+=mix(vec3(.06,.14,.2),vec3(.29,.64,.85),champion)*rim*.46;
   shade=mix(shade,shade*vec3(.88,.7,.69)+vec3(.13,.03,.021),ghost);
   shade+=flash;
   gl_FragColor=vec4(shade,alpha);
   #include <colorspace_fragment>
 }
`,Yy=new se().makeScale(0,0,0);function bp(n,t){let e=[n,...n.children].filter(l=>l.isMesh);if(!e.length||e.length>16)throw Error("Неверная модель "+n.name);for(let l of e)l.layers.disableAll();let i=$y(n.name,e),s=Array.from({length:16},()=>new se),r={limb:{value:s},flash:{value:new Ht(0)},alpha:{value:1},ghost:{value:0},champion:{value:0}},o=new ke({vertexShader:Xy,fragmentShader:qy,uniforms:r,side:Pe});o.forceSinglePass=!0;let a=new jt(i,o);return a.frustumCulled=!1,t.add(a),{set(l,c){o.transparent=l==="preview"||l==="veil",r.alpha.value=l==="preview"?.71:l==="veil"?.4:1,r.ghost.value=+(l==="preview"),r.champion.value=c>=3?1:0,r.flash.value.setHex({veil:1397110,hit:16087097,cast:9858329,stun:3760305}[l]||0),n.updateMatrix();for(let h=0;h<e.length;h++){let u=e[h];if(!u.visible){s[h].copy(Yy);continue}s[h].copy(n.matrix),u!==n&&(u.updateMatrix(),s[h].multiply(u.matrix))}},dispose(){o.dispose()}}}var hc=class{constructor(t){let e=new Pn(1.34,1.34);this.params=new Ds(new Float32Array(4*48),4).setUsage(Lr),e.setAttribute("mark",this.params);let i=new ke({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`attribute vec4 mark;varying vec4 data;varying vec2 p;
     void main(){p=uv*2.-1.;data=mark;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec4 data;varying vec2 p;uniform float time;
     void main(){
       float d=length(p);
       float edge=1.-smoothstep(.005,.048,abs(d-.596));
       float disc=1.-smoothstep(.548,.6,d);
       float shadow=1.-smoothstep(.22,.79,length((p-vec2(.17,.05))*vec2(1.,1.44)));
       vec3 c=mix(vec3(.07,.87,.7),vec3(1.,.185,.08),data.x);
       float shine=.25+.75*pow(max(0.,sin(atan(p.y,p.x)*3.-time*2.35)),6.);
       float alpha=max(max(edge*.97,.22*disc),shadow*data.y);
       vec3 color=mix(c,vec3(.002,.011,.024),min(.9,shadow*.95));
       color=mix(color,c+data.w*shine*vec3(.46,.29,.12),edge);
       gl_FragColor=vec4(color,alpha*data.z);
       #include <colorspace_fragment>
     }`}),s=this.mesh=new In(e,i,48);s.frustumCulled=!1,s.renderOrder=-2,s.count=0,s.instanceMatrix.setUsage(Lr),t.add(s),this.m=new se().makeRotationX(-Math.PI/2)}begin(t){this.mesh.count=0,this.mesh.material.uniforms.time.value=t}add(t,e,i,s,r,o){let a=this.mesh.count++;this.mesh.setMatrixAt(a,this.m.setPosition(t,.027,e)),this.params.setXYZW(a,i,Math.max(.15,.8-s*.58),r?.69:1,o>=2?1:0)}finish(){this.mesh.instanceMatrix.needsUpdate=this.params.needsUpdate=!0}};var gu=Math.PI,Sp=2*gu,Xi=(n,t,e)=>$a.smoothstep(n,t,e),Ya=new ai,Cp=new Rn,qa=new W,Ys=new W,Vr=new W,kr=new W,zr=new W,mu=new W,yn=n=>n.userData.rest;function wp(n,t,e,i){Ys.subVectors(yn(t),yn(n)),Vr.subVectors(i,e),n.scale.setScalar(Vr.length()/Ys.length()),n.quaternion.setFromUnitVectors(Ys.normalize(),Vr.normalize()),n.position.copy(e)}function Tp(n,t,e,i){let s=n.position,r=yn(n).distanceTo(yn(t)),o=yn(t).distanceTo(yn(e));kr.subVectors(e.position,s);let a=Math.max(.001,kr.length());kr.divideScalar(a);let l=Math.max(1,a/(r+o)),c=(a*a+(r*r-o*o)*l*l)/(2*a),h=Math.sqrt(Math.max(0,r*r*l*l-c*c));zr.subVectors(yn(t),yn(n)),zr.addScaledVector(kr,-zr.dot(kr)),zr.lengthSq()<1e-6&&zr.set(i,-1,0),mu.copy(s).addScaledVector(kr,c).addScaledVector(zr.normalize(),h),wp(n,t,s,mu),wp(t,e,mu,e.position)}function Ap(n,t,e,i){let s=Math.cos(n.rotation.x),r=Math.sin(n.rotation.x),o=.03*t,a=Math.max(.5915*s+(.064-o)*r+.16*Math.abs(r),.585*s+(.046-o)*r+.165*Math.abs(r));n.position.y=Math.max(n.position.y,a*e-i+.001)}function Zy(n,t,e,i,s,r,o){let a=n.handR,l=yn(n.body).y-.157*t,c=qa.set(0,1,0).applyQuaternion(Ya.setFromEuler(Cp.set(i,s,r,"YXZ")).conjugate()),h=c.dot(a.position)+l*(1-c.y)+o*t+e,u=Ys.copy(c).applyQuaternion(Ya.copy(a.quaternion).conjugate()),d=h+t*(.438*u.y-.273*Math.abs(u.x)-.1345*Math.abs(u.y)-.145*Math.abs(u.z));d<0&&a.position.addScaledVector(c,-d)}function uc(n,t){n.position.sub(yn(t)).applyQuaternion(t.quaternion).add(t.position),n.quaternion.premultiply(t.quaternion)}function Ep(n,t){Ys.subVectors(yn(t),yn(n)),Vr.subVectors(t.position,n.position),n.scale.setScalar(Vr.length()/Ys.length()),n.quaternion.setFromUnitVectors(Ys.normalize(),Vr.normalize())}function Rp(n,t,e,i,s,r,o){let a=+n.name.slice(4),l=Math.sin(i*2.7),c=Math.sin(i*4.1);if(r){let J=(i+1.91)%4.54;o=J<1.38?{skill:-1,age:J,contact:.56,duration:1.38,flip:1}:null}let{age:h=0,contact:u=1,duration:d=2,skill:f=-1,flip:v=1}=o||{},E=f>=0,x=a===2||a===5?.386:.53,p=Xi(h,0,u*x),b=Xi(h,u*x,u),T=Xi(h,u*.85,u*1.14),w=Xi(h,u*1.25,d),A=p*(1-w),y=p*(1-b),_=b*(1-w),S=Xi(h,u,u*1.52)*(1-w),g=Math.sin(Math.max(0,h-u)*24)*_,M=s*(1-A*.83),C=t.handL,L=t.handR,F=Math.abs(yn(t.armR).x)/.245,V=(J,U,z,B)=>{J.position.x+=U*F,J.position.y+=z*F,J.position.z+=B*F},j=.033*M+.012*l,Z=.026*c,lt=0,q=.04*_,ut=0,pt=0,ot=.074*A;if(t.head.rotation.set(.027*l,.05*c,0),t.body.rotation.set(0,0,0),t.legR.rotation.x=-s*.41,t.legL.rotation.x=s*.41,t.cape&&t.cape.rotation.set(.053*l+Math.abs(s)*.19+_*.31,-.095*c,.049*l),a===0){let J=f===2,U=J?0:p*(1-Xi(h,u*1.7,d)),z=(E?.201:.15)*p*(1-T)-.204*T*(1-Xi(h,u*1.68,d));Z-=1.061*U+.33*y*(J?1:0),j+=J?.49*_:.11*_-.109*y,lt+=J?-.14*_:.081*y,pt+=.83*U,V(L,-z-.036*y,.035*U-.019*l-.18*_*(J?1:0),-.527*z-.065*M),V(C,.021*y,.035*U-.019*l,.011*U),C.rotation.z=J?-.38*_:0,uc(t.threadU,C),uc(t.threadD,C),t.shaft.position.copy(L.position),Ep(t.threadU,t.shaft),Ep(t.threadD,t.shaft),t.shaft.visible=J?A<.2:h<u*.96||h>d*.76,q+=.093*_}else if(a===1){let J=f===4;Z+=-.45*y+.35*_,j+=-.19*y+.184*_,ut+=(J?.154:.046)*A-.087*S,V(L,-.062*y+.12*_,.32*y+.056*_+.027*l,.157*_-.12*y-.043*M),L.rotation.set(-.37*y+.69*_+.059*g,.11*_,.21*y+.017*c),V(C,.12*y-.139*_,.179*y+.052*_+.044*l,.111*_),C.rotation.x=-.231*y+.15*_,t.orbit.rotation.y=i*1.74+Sp*b,t.orbit.position.y+=l*.037,uc(t.orbit,L)}else if(a===2){let J=f===6,U=f===7,z=!E&&v<0,B=Math.max(e.call?.76:0,J?_:0);if(Z+=J?.32*y-.33*_:z?.424*y-.422*_:-.58*y+.59*_,j+=-.15*y+(J?.026:.225)*_+.031*g,q+=J?.069*_:.161*_,lt+=(z?.154:-.13)*y+(z?-.104:.092)*_,ut-=.054*A,ot+=.098*A,V(C,-.252*B,.074*B+.04*l,.16*B-.053*_+.061*M),C.rotation.set(-.163*B,-.076-.294*B,.074*_),J)V(L,-.12*y,.337*_,.044*_),L.rotation.set(-.36*y-.172*_,.13*_,.352*_);else{let Y=z?-1:1;V(L,z?.207*y-.107*_:-.133*y+.17*_,.39*y+.115*_-.048*S,.187*_-.172*y-.077*M),L.rotation.set(-.84*y+(U?1.32:1.61)*_+.326*S,-.45*Y*y+.15*Y*_,.045*c+Y*(.4*y-.45*_),"YXZ")}uc(t.blade,L),t.blade.visible=!U||h<u*.94||h>d*.89}else if(a===3){Z+=.296*y-.31*_,lt-=.15*y-.06*_,j+=-.164*y+.107*_,ut+=.061*A,V(L,-.116*y,.271*y+.041*l,.14*_-.056*M),L.rotation.set(-.31*y+.546*_,.121*_,.284*y),V(C,.052*y,.185*A+.023*l,.067*A);let J=E&&A>.01?Xi(h,0,d):i*.61%1;for(let U of[t.book,t.leaf,t.wisps])V(U,.015*l,.062*l+.214*A+.08*_,.066*A),U.rotation.z=.049*c-.17*_;t.wisps.rotation.y=i*2.25+Sp*b,t.leaf.rotation.z+=2.61*Math.sin(gu*J)*Xi(J,0,.4)}else if(a===4){let J=.097*c+(.22*y-.16*_)+(E?.126*Math.sin(h*33)*_:0);Z+=.43*y-.474*_,j+=-.143*y+.115*_,lt+=.041*l-.132*_,pt+=.118*_,t.head.rotation.z=.097*c-.135*y,V(L,J*1.08,J+.033*A,.033*_),L.rotation.z=J*1.36,V(C,.036*y,.097*A+.016*l,.024*_),C.rotation.z=.048*c-.18*_,ot+=.099*A,ut+=.101*A}else{let J=f===17,U=J?A:y,z=J?0:_;Z+=-.483*U+.352*z,j+=-.322*U+.409*z-.048*g,lt+=.171*U-.146*z,ot+=.174*A,q+=.169*z,ut+=.112*U-.155*z,V(L,-.14*U+.18*z,.47*U-.119*z+.012*l,.115*z-.247*U-.089*M),L.rotation.set(-1.156*U+1.9*z+.198*S+.046*g,.19*z,.28*U-.11*z,"YXZ"),V(C,.036*z-.201*U,.336*U+.041*_,.107*U-.146*z+.117*M),C.rotation.x=-.17*U+.37*_}let Rt=.009+.069*Math.abs(s);a===5&&f!==17&&_>.35&&Zy(t,F,Rt,j,Z,lt,ut),Tp(t.armR,t.foreR,L,-1),Tp(t.armL,t.foreL,C,1),t.head.rotation.y+=pt-.37*Z*(a===0?0:1),t.head.rotation.x+=-.5*j+.079*_,t.cape&&(t.cape.rotation.y-=.53*Z+.086*g),Ya.setFromEuler(Cp.set(j,Z,lt,"YXZ")),qa.copy(yn(t.body)),qa.y-=.157*F;for(let J of n.children)J===t.legL||J===t.legR||(J.position.sub(qa).applyQuaternion(Ya).add(qa),V(J,0,ut,q),J.quaternion.premultiply(Ya));t.legL.rotation.x-=.33*A,t.legR.rotation.x+=.152*A,V(t.legL,.018*A,.053*Math.sin(gu*A),ot),V(t.legR,-.024*A,0,-.045*A);let Ot=r&&a===0?0:Rt;Ap(t.legR,-1,F,Ot),Ap(t.legL,1,F,Ot)}var ew=new W;var Ip=(n,t,e)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n))*Math.min(1,e),Hr=(n,t,e)=>$a.smoothstep(e,n,t),Jy=["troop1","enemy3"],Pp=["boss9","enemy5","enemy8"];function Lp(n){if(n.userData.pose)return n.userData.pose;let t={};for(let e of n.children)t[e.name.split("_").at(-1)]=e,e.userData.rest=e.position.clone();return n.userData.pose=t,t}function xu(n,t,e,i,s=!1,r=null){let o=Lp(n);if(!o.head)return;let a=Math.cos(e*2.7)*.035,l=r?r.age/r.duration:1,c=r?Math.sin(Math.PI*Math.sqrt(Math.min(1,l)))*(1-l*.75):Math.sin(Math.PI*Math.min(1,(t.attack||0)/.3)),h=r?.angle??t.angle??0;if(o.head.rotation.y=s?Math.cos(e*.69)*.33:Ip(o.head.rotation.y,h,16*i),[2,4,5,11].includes(t.type)||/^(reikorn|tower[245]_)/.test(n.name))o.head.position.y=a+c*.082,t.type===2&&(o.head.rotation.y=e*.66);else{let u=o.head.rotation.y,d=c*(t.type===1?.164:.108);o.head.position.set(-Math.sin(u)*d,c*.032,-Math.cos(u)*d),o.head.rotation.order="YXZ",o.head.rotation.x=-d*.53}for(let[u,d]of[o.twinL,o.twinR].entries())if(d){let f=d.userData.rest.x;d.rotation.y=s?o.head.rotation.y+(u?1:-1)*.27:Ip(d.rotation.y,u?t.secondAngle??h:h,18*i),d.position.x=Math.cos(o.head.rotation.y)*f-Math.sin(d.rotation.y)*c*.101,d.position.z=-Math.sin(o.head.rotation.y)*f-Math.cos(d.rotation.y)*c*.101}}function dc(n,t,e,i,s=!1,r=null,o=0){let a=Lp(n),l=n.name;if(!a.body){a.head&&xu(n,t,e,i,s);return}let c=!!t.moving,h=t.hp===0,u=t.attack||0,d=s?(e/3.91+.58)%1:r?Math.min(1,r.age/r.duration):Math.max(0,1-u/.3),f=s?Math.sin(Hr(0,.27,d)*Math.PI)*(d<.27?1:0):r?Math.sin(Hr(0,.239,d)*Math.PI):0,v=s?d<.26?0:Math.sin(Math.PI*Hr(.26,.47,d)):r?Hr(.104,.265,d)*(1-Hr(.34,1,d)):Math.sin(d*Math.PI),E=Pp.includes(l)?14:10.7,x=c?Math.sin(E*e):0,p=Math.sin(2.42*e),b=Math.cos(5.35*e),T=t.boss>=0||l.startsWith("boss"),w=!T||!t.skillCD||t.stun||t.freeze?0:1-Hr(.05,1.19,t.skillCD),A=s?f:Math.max(w,f,t.chant>0?.76:0),y=c?.07:0,_=.009+Math.abs(x)*(T?.042:.069);for(let S of n.children)S.position.copy(S.userData.rest),S.rotation.set(0,0,0);for(let S of[-1,1]){let g=S>0?"L":"R",M=a["leg"+g],C=a["arm"+g];M&&(M.rotation.x=S*x*(T?.316:.452)),C&&(C.rotation.x=S*(-x*.259+.048*p)-v*.96+A*.43,C.rotation.z=-S*.065*A)}if(a.head.rotation.y=p*.075+v*.15,a.head.rotation.x=.033*Math.sin(e*1.77)-A*.154+v*.047,a.body.rotation.x=y+v*.169-A*.104,a.body.rotation.z=c?.044*b:0,a.cape&&(a.cape.rotation.x=.045*Math.sin(e*3.1)+(c?.24+.074*x:0)+v*.158,a.cape.rotation.y=.097*Math.sin(e*3.42)+v*.237,a.cape.rotation.z=.047*p),a.grade2&&(a.grade2.visible=(t.level||3)>=2),a.grade3&&(a.grade3.visible=(t.level||3)>=3),a.handR&&a.handL&&Rp(n,a,t,e,x,s,r),Jy.includes(l)&&(a.armL.rotation.x=.018*p-v*.12,a.armR.rotation.x=.009*p,a.armR.rotation.y=v*.24-f*.28,a.armR.position.z-=.075*f-.054*v,a.body.rotation.y-=.22*f),["troop0","enemy4","enemy2","enemy1","enemy0"].includes(l)&&(a.armL.rotation.x=-.04+.06*p-.36*f,a.armL.position.z+=.065*f,a.armL.rotation.y=-.12*v,a.armR.rotation.z=.049*p+f*.41-v*.27,a.armR.rotation.x=.091*x-A*.55+v*1.14,a.body.rotation.y=.27*v-.19*f),l==="boss7"||l==="golem"){let S=v*1.21-f*.69;a.armR.rotation.x=.13*x+S,a.armR.rotation.z=-.29*S,a.armL.rotation.x=-.19*x-.14*v,a.body.rotation.y=.217*S,l==="golem"&&(a.armR.rotation.x=.06*x-1.11*v-2.37*f,a.armL.rotation.x=-.17*x-.55*v,a.body.rotation.x+=.229*v,_+=.093*f)}if(Pp.includes(l)&&(a.armL.rotation.x=-.39*x,a.armR.rotation.x=.39*x,a.head.rotation.x+=v*.31,a.tail&&(a.tail.rotation.y=.43*Math.sin(e*4.8)),a.mirror&&(a.mirror.rotation.y=e*.72)),a.standard&&(a.armL.rotation.x=.044*p,a.standard.rotation.y=.194*Math.sin(e*6.4),a.standard.rotation.z=.057*Math.cos(e*5.2)),a.barrel&&(a.barrel.rotation.x=-A*.59,a.barrel.position.y+=.074*v),a.orbit&&l==="golem"&&(a.orbit.rotation.y=e*1.72),a.wingL||["boss4","boss5","boss11"].includes(l)){let S=(l==="boss4"?19.6:l==="boss11"?3.4:5.7)*e;for(let g of[-1,1]){let M=g<0?"R":"L",C=a["wing"+M]||a["arm"+M];C.rotation.z=g*(.11+.264*Math.sin(S)+.279*A),C.rotation.y=g*(.117*Math.cos(S)+A*.22)}_+=.122+.085*Math.cos(S*.5)}if(a.swarm&&(a.swarm.rotation.y=e*1.65),a.bloom&&(a.bloom.rotation.y=e*.77),a.inferno&&(a.inferno.visible=v>.43||A>.52,a.inferno.scale.z=.91+v*.85),a.bell&&(a.bell.rotation.z=Math.sin(e*4.21)*(.27+.51*A)),a.barkL){let S=t.vulnerable>0||(s?e:t.age)%7>=4?1:0;for(let g of[-1,1]){let M=g>0?a.barkL:a.barkR;M.rotation.y=-g*S*.88,M.position.x+=g*.114*S}}if(a.plateL){let S=(s?e:t.age)%8<4;for(let g of[-1,1]){let M=g>0?S:!S,C=g>0?a.plateL:a.plateR,L=g>0?a.armL:a.armR;L.rotation.x=-.123+.052*p,L.rotation.y=M?-g*.303:0,C.position.x-=M?g*.296:0,C.position.z+=M?.215:0}}if(l==="boss3"){_=.006;let S=s?-e*1.36:-(t.distance||t.progress*36)/.46;for(let g of["L","R"])a["leg"+g].rotation.x=a["front"+g].rotation.x=S,a["hub"+g+"A"].rotation.x=a["hub"+g+"B"].rotation.x=S,a["arm"+g].rotation.set(0,0,0);a.head.rotation.x=-A*.151+v*.31}l==="enemy7"&&(_+=.083+.066*p),s&&l==="hero0"&&(_=0),n.position.y=_,n.rotation.z=t.stun>0?.161:0,n.rotation.x=h?.61:o*(T?-.041:-.128),n.scale.y=n.userData.scale*(1+p*.007-(t.flash?.019:0)-o*.043)}var _n=Math.PI,Ky=2*_n,Zs=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),jy=[5174749,16742477],vu=16767878,yu=W,qn=new yu,Qy=new Vn(new yu(0,1,0),0),Dp=new Ba,Fp=(n,t=1,e=!1)=>new qe({color:n,opacity:t,transparent:!0,side:Pe,depthWrite:!1,blending:e?$n:Hn}),t_=new pi(1,1,1),fc=new ls(1),e_=new Da(1,2);function Za(n,t,e,i,s=1){let r=new jt(n,Fp(t,s));return r.scale.setScalar(e),r.position.y=i,r.rotation.x=-_n/2,r}function n_(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.26,"#ffffff95"),e.addColorStop(.64,"#ffffff2e"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,64,64),new vn(n)}var Bp=(n,t=16777215,e=1,i=!1,s=!1)=>{let r=new Ia(new Er({map:n,color:t,transparent:!0,opacity:e,depthWrite:!1,depthTest:!s,blending:i?$n:Hn}));return s&&(r.renderOrder=10),r};function Up(n){let t=document.createElement("canvas");t.width=128,t.height=192;let e=t.getContext("2d"),i=e.createLinearGradient(0,20,128,20);(n?["#713022","#bc4b2e","#892b1a"]:["#185956","#218a7b","#093e48"]).forEach((a,l)=>i.addColorStop(l/2,a));let r=(a,l)=>{e.beginPath(),e.moveTo(l,0),e.lineTo(128-l,0),e.lineTo(128-l,189-l*1.65),e.lineTo(64,144-l),e.lineTo(l,189-l*1.65),e.fillStyle=a,e.fill()};r("#ffd87a",0),r(i,6),r("#e8b252",12),r(i,14),e.strokeStyle=e.fillStyle="#ffdf8a",e.lineWidth=3.1,e.lineJoin="round",e.translate(21,27),e.scale(1.48,1.48),e.stroke(new Path2D("M5 11 29 3 53 11V33Q53 49 29 63Q5 49 5 33Z")),e.fill(new Path2D("M29 12 16 31 25 27 14 43 27 37 29 53 31 37 44 43 33 27 42 31Z"));let o=new vn(t);return o.colorSpace=Fe,o}function i_(){let n=document.createElement("canvas");n.width=192,n.height=72;let t=n.getContext("2d"),e=new vn(n);e.colorSpace=Fe;let i=Bp(e,16777215,1,!1,!0),s=(a,l,c,h,u,d)=>{t.fillStyle=d,t.beginPath(),t.roundRect(a,l,c,h,u),t.fill()},r="";return{o:i,update:(a,l)=>{let c=Zs(Math.round(100*a.hp/(a.max||a.hp||1)),0,100),h=Math.round(Zs(a.mana||0)*100),u=Zs(a.star||1,1,4),d=Zs(Math.round((a.shield||0)*100/(a.max||1)),0,100),f=[c,h,u,d,a.side,a.gear,a.stun,l].join("|");if(r===f)return;r=f,t.clearRect(0,0,192,72);let v="#101926";s(9,28,174,37,11,v),s(14,32,164,18,6,"#392b32"),s(14,32,1.64*c,18,6,a.side?"#ff6048":"#3be5b8"),s(14,32,1.64*c,6,3,a.side?"#ffad75":"#acffdc"),d&&s(14,41,1.64*d,8,4,"#c9e6ff"),h&&s(16,54,1.6*h,6,3,"#60aaff");let E=["#ffd580","#9eebff","#ffe34f","#eaadff"][u-1];t.lineJoin="round";for(let x=0;x<u;x++){let p=96+(x-(u-1)/2)*29;t.beginPath();for(let b=0;b<10;b++){let T=b%2?7:15;t.lineTo(p+Math.sin(b*_n/5)*T,17-Math.cos(b*_n/5)*T)}t.closePath(),t.lineWidth=6,t.strokeStyle=v,t.stroke(),t.fillStyle=E,t.fill()}a.gear!=null&&a.gear>=0&&(t.save(),t.translate(170,20),t.rotate(_n/4),s(-15,-15,30,30,3,v),s(-11,-11,22,22,2,a.gear>=20?"#ffb024":a.gear>=8?"#d575ff":"#83d9ff"),s(-7,-7,8,8,1,"#fff"),t.restore()),a.stun&&(t.font="900 30px Arial",t.fillStyle="#ffe43e",t.lineWidth=6,t.strokeStyle=v,t.strokeText("!",15,25),t.fillText("!",15,25)),e.needsUpdate=!0,i.material.opacity=l?.72:1},dispose:()=>{e.dispose(),i.material.dispose()}}}function Np(n,t){let e=new mi(16772567,t?1.83:2.62);e.position.set(-5.4,11,3.8);let i=new Bs(13100543,9472678,t?1.36:2.02),s=new mi(16764818,t?.65:2);s.position.set(1,3,-4),t&&(e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-10,right:10,bottom:-8,top:8,near:.01,far:32}),e.shadow.camera.updateProjectionMatrix(),e.shadow.normalBias=.018,e.shadow.bias=-2e-4),n.add(e,i,s)}var pc=class{constructor(t){this.canvas=t,this.renderer=new Fr({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Rr,this.scene=new os,this.land=new os,this.land.background=new Ht(731180),Np(this.scene,!1),Np(this.land,!0),this.camera=new Vi(-1,1,1,-1,.1,80),this.models={},this.actors=new Map,this.effects=new cc(this.scene),this.w=this.h=0,this.ground=new hc(this.scene),this.mobile=matchMedia("(pointer:coarse)").matches,this.economy=(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||6)<=3,this.quality="auto",this.scale=1,this.smoothing=16,this.samples=0,this.nextTune=0,this.glow=n_(),this.elapsed=0,this.ready=!1,this.canvas.addEventListener("webglcontextlost",()=>{this.cache=null,this.scene.background=null,this.w=0}),this.canvas.addEventListener("webglcontextrestored",()=>{this.w=0})}async load(){let t=await Promise.all([pu(PACK.actors),pu(PACK.world)]);for(let l of t){l.traverse(c=>{c.isMesh&&(c.receiveShadow=c.castShadow=!0)});for(let c of l.children)this.models[c.name]=c}(this.mobile||this.economy)&&this.land.children[0].shadow.mapSize.set(1024,1024);let e=_p(this.land,this.models);this.lamps=e.map(l=>{let c=Bp(this.glow,l.color,.67,!0),h=new jt(fc,new qe({color:l.color})),u=new jt(fc,new qe({color:16775625})),d=new mn;return d.add(h,u,c),d.position.set(l.x,l.y,l.z),c.position.set(0,.27,.12),h.position.set(0,.11,0),u.position.set(0,.04,.065),this.scene.add(d),{fire:h,coal:u,glow:c}}),this.banners=[];let i=[Up(0),Up(1)];for(let l of[-1,1])for(let c of[-1,1]){let h=l*3.43,u=c*2.35,d=new Ye({color:14593623}),f=new jt(new zi(.023,.037,1.61,8),d);f.position.set(h,.34,u);let v=new jt(t_,d);v.scale.set(.73,.055,.055),v.position.set(h+l*.29,1.012,u);let E=new jt(fc,d);E.scale.set(.087,.15,.087),E.position.set(h,1.147,u),this.land.add(f,E,v);let x=new jt(new Pn(.53,.87,6,8),new qe({map:i[c<0?1:0],side:Pe,transparent:!0,alphaTest:.1}));x.position.set(h+l*.308,.57,u+.02),this.banners.push(x),this.scene.add(x)}let s=new Ns(.529,.554,6,1,_n/6),r=new Us(.535,6,_n/6);this.spots=new In(s,Fp(jy[0],.3),20);let o=new se().makeRotationX(-_n/2);for(let l=0;l<20;l++)this.spots.setMatrixAt(l,o.setPosition(We[l+20][0],.011,We[l+20][1]));this.scene.add(this.spots),this.hover=Za(r,vu,1,.014,.33),this.focus=Za(s,vu,1,.02),this.rune=Za(s,16105821,.82,.018,.89),this.core=Za(new Ns(.075,.15,4),16769430,1,.02),this.mark=Za(new Ns(.19,.28,4),16737107,1,.025),this.scene.add(this.hover,this.focus,this.rune,this.core,this.mark),this.motes=[];let a=new In(fc,new qe({color:16769682,transparent:!0,opacity:.81}),132);for(let l=0;l<a.count;l++){let c=l%3,h=e[Math.floor(l/3)%e.length],u=c?(3.46+Math.random()*5.4)*(l%2?1:-1):h.x,d=c?Math.random()*10-5:h.z;this.motes.push({x:u,z:d,phase:Math.random()*Ky,small:c}),a.setColorAt(l,new Ht(c?16768665:h.color))}a.frustumCulled=!1,this.sparks=a,this.scene.add(a),this.dust=new be,this.ready=!0}qualityMode(t){this.quality!==t&&(this.quality=t,this.w=0,this.scale=1,this.samples=0)}tune(t,e){if(this.quality!=="auto"||t<=0||t>150||e<this.nextTune||(this.smoothing=this.smoothing*.92+t*.08,++this.samples<85))return;let i=this.smoothing>27?Math.max(.7,this.scale-.15):this.smoothing<18?Math.min(1,this.scale+.075):this.scale;Math.abs(this.scale-i)>.01&&(this.scale=i,this.w=0,this.nextTune=e+6500,this.samples=0)}resize(){let t=this.canvas.getBoundingClientRect();this.rect=t;let e=t.width,i=t.height;if(!e||!i)return!1;if(this.w===e&&this.h===i)return!0;this.w=e,this.h=i;let s=e/i,r=(s>1.3?54:58)*_n/180;this.depthScale=Math.sin(r);let o=Math.max(7.5*this.depthScale+.67,6.21/s),a=this.camera,l=-.13;a.position.set(0,22*Math.sin(r),22*Math.cos(r)+l),a.lookAt(0,0,l),a.left=-o*s/2,a.right=o*s/2,a.top=o/2,a.bottom=-o/2,this.px=i/o,a.updateProjectionMatrix(),a.updateMatrixWorld();let c=this.quality==="low"||this.quality==="auto"&&this.economy,h=c?1:this.quality==="high"?2.4:this.mobile?1.65:1.75,u=Math.min(h,window.devicePixelRatio||1,2160/e,1780/i)*this.scale;return this.renderer.setPixelRatio(u),this.renderer.setSize(e,i,!1),this.cache?.dispose(),this.cache=new Gn(Math.floor(e*u),Math.floor(i*u),{samples:c?0:4}),this.renderer.setRenderTarget(this.cache),this.renderer.render(this.land,a),this.renderer.setRenderTarget(null),this.scene.background=this.cache.texture,!0}project(t){if(!We[t])return{x:-1,y:-1};!this.w&&this.ready&&this.resize();let[e,i]=We[t],s=this.canvas.getBoundingClientRect();return qn.set(e,0,i).project(this.camera),{x:s.left+(1+qn.x)*s.width*.5,y:s.top+(1-qn.y)*s.height*.5}}hitUnit(t,e){let i=this.canvas.getBoundingClientRect();if(!this.ready||!i.height||!i.width)return;let s=1,r;for(let[o,a]of this.actors){if(a.dying)continue;qn.copy(a.node.position),qn.y+=a.height*.47,qn.project(this.camera);let l=(t-i.left-(1+qn.x)*i.width*.5)/(this.px*.43),c=(e-i.top-(1-qn.y)*i.height*.5)/(this.px*.5),h=l*l+c*c;h<s&&(s=h,r=o)}return r}pick(t,e,i=!1){let s=this.canvas.getBoundingClientRect();if(!this.ready||!s.width||!s.height||t<s.left||e<s.top||t>s.right||e>s.bottom||((this.w!==s.width||this.h!==s.height)&&this.resize(),Dp.setFromCamera({x:(t-s.left)*2/s.width-1,y:1-(e-s.top)*2/s.height},this.camera),!Dp.ray.intersectPlane(Qy,qn)))return-1;let r=qn.x,o=qn.z,a=-1,l=1/0;for(let c=0;c<We.length;c++){let[h,u]=We[c],d=(h-r)**2+(u-o)**2;d<l&&(a=c,l=d)}if(!i&&l>.043){let c=1;for(let h of this.actors.values()){if(h.index<0||h.dying||h.side)continue;let[u,d]=We[h.index],f=o-d,v=((r-u)/.307)**2+((f+.358)/.413)**2;v<c&&(a=h.index,l=0,c=v)}}return l<.33334?a:-1}createUnit(t,e,i){let s=(this.models[t.model]||this.models.troop0).clone();s.position.set(0,0,0),s.scale.setScalar(1);let r=new xn().setFromObject(s),o=r.getSize(new yu),a=/^tower|reikorn/.test(s.name),l=Math.min(1.02/o.y,1.29/o.x,1.105/o.z);s.scale.setScalar(l),s.userData.scale=l;let c=new mn,h=new mn;c.position.set(e,0,i);let u=i_(),d=bp(s,h),f=new jt(e_,Mp());f.scale.set(.509,.59,.509),f.position.y=.43;let v=a?.01:Math.max(-.008,-r.min.y*l);h.position.y=v,h.add(s),c.add(f,h,u.o),this.scene.add(c);let E={node:c,figure:h,body:s,skin:d,ward:f,title:u,tower:a,floor:v,height:o.y*l,side:t.side,index:-1,age:0,distance:0,death:0,dying:!1,hurt:0,attack:null,mode:"",key:t.model,star:t.star||1};return this.actors.set(t.uid,E),E}confirm(t,e){if(!(!t||!e))for(let i=20;i<40;i++){let s=t.field[i],r=e.field[i];if(!(s?.uid<0&&r?.uid>0&&s.card===r.card))continue;let o=this.actors.get(s.uid);!o||o.side!==0||this.actors.has(r.uid)||(this.actors.delete(s.uid),this.actors.set(r.uid,o))}}drop(t,e){this.actors.delete(t),this.scene.remove(e.node),e.ward.material.dispose(),e.skin.dispose(),e.title.dispose()}show(t,e,i,s,r){let[o,a]=ps(t.x,t.y),l=this.actors.get(t.uid);l&&(t.model!==l.key||l.side!==t.side||l.dying)&&(this.drop(t.uid,l),l=null);let c=!l;l||(l=this.createUnit(t,o,a));let{node:h,body:u,figure:d,ward:f,foot:v,outline:E,title:x,tower:p}=l,b=t.side===1&&i==="deploy";(t.star||1)>l.star&&(this.effects.push({type:"upgrade",x:t.x,y:t.y}),l.age=0),!c&&i==="deploy"&&l.gear!==t.gear&&t.gear!=null&&this.effects.push({type:"equip",x:t.x,y:t.y}),l.gear=t.gear,l.star=t.star||1,l.age+=s;let w=h.position.x,A=h.position.z;l.distance+=Math.hypot(o-w,a-A);let y=e.get(t.target),_=t.side===1?-.215:i==="deploy"&&!p?.41:_n+.19;if(i==="fight")if(y){let[q,ut]=ps(y.x,y.y);_=Math.atan2(q-o,ut-a)}else!c&&t.action==="move"&&l.distance>.001&&Math.hypot(o-w,a-A)>1e-4?_=Math.atan2(o-w,a-A):!c&&this.phase==="fight"&&(_=l.facing??_);h.position.set(o,0,a);let S=this.jumps?.get(t.uid);if(S&&(l.jump={from:ps(S.x,S.y),age:0}),l.jump&&i==="fight"){let q=Zs((l.jump.age+=s)/.28);h.position.x+=(l.jump.from[0]-o)*(1-q),h.position.z+=(l.jump.from[1]-a)*(1-q),q===1&&(l.jump=null)}else l.jump=null;l.index=i==="deploy"?Math.round(t.y)*5+Math.round(t.x):-1,l.facing=_;let g=_-d.rotation.y;if(d.rotation.y=p?0:c?_:d.rotation.y+Math.atan2(Math.sin(g),Math.cos(g))*(1-Math.exp(-s*21)),(t.action==="hit"||t.action==="cast")&&(!l.attack||l.mode!==t.action)){let q=t.action==="cast";l.attack={age:0,contact:q?.21:.099,duration:q?.54:.36,flip:1,angle:_,skill:-1,cast:q}}(t.action==="hurt"&&l.mode!=="hurt"||t.hp<l.hp)&&(l.hurt=.147),l.attack&&(l.attack.age+=s)>=l.attack.duration&&(l.attack=null),l.hurt=Math.max(0,l.hurt-s),l.mode=t.action,l.hp=t.hp;let M=b?"preview":t.veil?"veil":l.hurt>.044?"hit":t.stun?"stun":l.attack?.cast?"cast":"",C={hp:t.hp,level:l.star,stun:t.stun?1:0,moving:t.action==="move",distance:l.distance,progress:0,age:l.age,angle:_,chant:l.attack?.cast?1:0},L=r+h.id%337*.136;p?xu(u,C,L,s,!1,l.attack):dc(u,C,L,s,!1,l.attack,l.hurt*6.7);let F=l.age<.33&&!this.reduced?Math.sin(l.age/.33*_n):0,V=l.jump?1.04*Math.sin(_n*l.jump.age/.28):.112*F;this.ground.add(h.position.x,h.position.z,t.side,V,b,l.star),l.skin.set(M,l.star),d.position.y=l.floor+V,d.scale.setScalar(.966+.048*(l.star-1)+F*.076),f.visible=t.shield>0||t.blocks>0,f.material.uniforms.pulse.value=this.reduced?0:r,x.o.position.set(0,Math.min(1.27,l.height*d.scale.y+.125)+V,-.115);let j=Zs(35/this.px,.8,1.04);x.o.scale.set(j,j*.375,1);let lt=(qn.copy(h.position).add(x.o.position).project(this.camera).y-1)*this.camera.top+j*.1875;lt>0&&(x.o.position.z+=lt/this.depthScale),x.update(t,b)}sync(t,e,i,s){let r=new Map(t.filter(o=>o.hp>0&&o.action!=="dead"&&Number.isFinite(o.x)&&Number.isFinite(o.y)).map(o=>[o.uid,o]));for(let[o,a]of this.actors)if(!r.has(o)){if(e!=="fight"||(a.death+=i)>.355){this.drop(o,a);continue}a.dying=!0,a.title.o.visible=a.ward.visible=!1;let l=a.death/.355;a.figure.rotation.z=-l*_n*.6,a.figure.scale.setScalar(1-l*l),a.figure.position.y=.195*Math.sin(l*_n)}for(let o of r.values())this.show(o,r,e,i,s)}ambience(t){for(let[e,{fire:i,coal:s,glow:r}]of this.lamps.entries()){let o=t*9+e*2.5,a=Math.sin(o)+.53*Math.sin(o*2.43);i.rotation.set(0,t*3,.16*a),i.scale.set(.134,.249+.056*a,.134),s.scale.set(.078,.158+.025*a,.081),r.scale.setScalar(1.15+.09*a)}for(let[e,i]of this.banners.entries()){let s=i.geometry.attributes.position;for(let r=0;r<s.count;r++){let o=.435-s.getY(r);s.setZ(r,.02+o*(.28+Math.sin(t*2.9+o*4.3+s.getX(r)*4+e)*.103))}s.needsUpdate=!0}this.sparks.visible&&(this.motes.forEach(({x:e,z:i,phase:s,small:r},o)=>{let a=t*.6+s,l=(t*.69+s)%1,c=r?.43:.11,h=r?.013+.01*Math.sin(a*5.2):.026*(1-l);this.dust.position.set(e+c*Math.sin(2.1*a),r?.39+.5*Math.sin(a):.68+.74*l,i+Math.cos(a)*c),this.dust.rotation.set(a,s,a),this.dust.scale.set(h,h*1.45,h),this.dust.updateMatrix(),this.sparks.setMatrixAt(o,this.dust.matrix)}),this.sparks.instanceMatrix.needsUpdate=!0)}render({units:t=[],fx:e=[],phase:i="deploy",selected:s=-1,hover:r=-1,tile:o=null,mark:a=null,dragging:l=!1,dt:c=.016}={}){if(!this.ready||!this.resize())return;c=Zs(c,0,.098);let h=this.elapsed+=c,u=this.reduced||this.quality==="low"||this.quality==="auto"&&this.scale<.77;this.sparks.visible=!u,(!u||!this.ambienceTime||h-this.ambienceTime>.105)&&(this.ambienceTime=h,this.ambience(this.reduced?0:h));let d=i==="deploy";if(this.spots.visible=d,this.spots.material.opacity=l?.78+.135*Math.sin(h*5):.305,this.hover.visible=d&&!!We[r],this.focus.visible=d&&!!We[s],this.hover.visible){let[f,v]=We[r];this.hover.position.set(f,.014,v),this.hover.material.color.setHex(r>=20?vu:16741200)}if(this.focus.visible){let[f,v]=We[s];this.focus.position.set(f,.034,v),this.focus.material.opacity=.83+.17*Math.sin(h*6)}if(this.mark.visible=d&&!!We[a],this.mark.visible){let[f,v]=We[a];this.mark.position.set(f,.032,v),this.mark.rotation.z=-h*.8,this.mark.scale.setScalar(1+.15*Math.sin(h*5))}if(this.rune.visible=this.core.visible=!!We[o],this.rune.visible){let[f,v]=We[o];this.rune.position.set(f,.023,v),this.core.position.set(f,.025,v),this.rune.scale.setScalar(.81+.048*Math.cos(h*3)),this.core.rotation.z=h}this.phase!==i&&this.effects.clear(),this.jumps=new Map;for(let f of e)f.type==="jump"&&this.jumps.set(f.uid,f),this.effects.push(f);this.ground.begin(this.reduced?0:h),this.sync(t,i,c,h),this.ground.finish(),this.effects.tick(c,this.depthScale,this.px,this.reduced),this.phase=i,this.renderer.render(this.scene,this.camera)}};var Ja=Math.PI*2;function s_(){let n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d");t.translate(512,512);let e=(o,a,l)=>{t.beginPath(),t.arc(0,0,o,0,Ja),t.strokeStyle=l,t.lineWidth=a,t.stroke()},i=(o,a,l=0)=>{t.beginPath();for(let[c,h]of o)t.lineTo(c,h);t.closePath(),l?(t.strokeStyle=a,t.lineWidth=l,t.stroke()):(t.fillStyle=a,t.fill())},s=t.createRadialGradient(0,0,10,0,0,512);["#091931","#19344a","#246473","#11283d","#041521"].forEach((o,a)=>s.addColorStop([0,.58,.8,.86,1][a],o)),t.fillStyle=s,t.fillRect(-512,-512,1024,1024);for(let[o,a,l]of[[497,9,"#ffd994"],[472,3,"#b78140"],[411,4,"#b47a39"],[401,4,"#81feed"],[374,3,"#69b2bd"],[351,2,"#95baa5"],[236,4,"#31516a"]])e(o,a,l);for(let o=0;o<64;o++)t.rotate(Ja/64),i([[-2,-483],[2,-483],[2,-477],[-2,-477]],"#fff1c0"),!(o%2)&&(o%8?(i([[0,-466],[14,-442],[0,-421],[-14,-442]],o%4?"#c6a775":"#fdd891",4),i([[0,-453],[6,-442],[0,-431],[-6,-442]],o%4?"#ffc556":"#8cfff0")):(i([[0,-482],[28,-438],[0,-364],[-28,-438]],"#f4c26a"),i([[0,-470],[19,-438],[0,-390],[-19,-438]],"#131f2a"),i([[0,-459],[11,-438],[0,-415],[-11,-438]],"#8cfff0"),i([[0,-346],[50,-219],[0,-260],[-50,-219]],"#5da8a2",4)),o%4||i([[0,-331],[36,-225],[0,-179],[-36,-225]],"#3a7a86",3));let r=new vn(n);return r.colorSpace=Fe,r.anisotropy=4,r}function r_(){let n=[[.765,-.236,2504519],[.94,-.188,8933667],[.967,-.176,16766599],[.973,-.154,10052412],[.97,-.142,1189174],[.976,-.12,727856],[.975,-.077,2443866],[.971,-.065,14850114],[.997,-.053,16040817],[1,-.041,15117661],[.988,-.024,10248494],[.987,-.011,16768658],[.952,.006,13079895],[.919,.011,7553825],[.902,0,1585728]],t=[],e=[],i=[];for(let r=1;r<n.length;r++){let[o,a,l]=n[r],[c,h]=n[r-1],u=new Ht(l);for(let d=0;d<48;d++){let f=d*Ja/48,v=(d+1)*Ja/48,E=t.length/3;for(let[x,p,b]of[[f,c,h],[v,c,h],[v,o,a],[f,o,a]]){t.push(Math.sin(x)*p,b,Math.cos(x)*p);let T=.95+.064*Math.cos(d*1.72);e.push(u.r*T,u.g*T,u.b*T)}i.push(E,E+1,E+3,E+1,E+2,E+3)}}let s=new Ee;return s.setAttribute("position",new ue(t,3)),s.setAttribute("color",new ue(e,3)),s.setIndex(i),s.computeVertexNormals(),new jt(s,new Ye({vertexColors:!0,metalness:.22,roughness:.4}))}function a_(n){n.add(r_());let t=new jt(new Us(.914,80),new Ye({map:s_(),roughness:.74,metalness:.14,emissive:137252}));t.position.y=.004,t.rotation.x=-Math.PI*.5,t.receiveShadow=!0,n.add(t);let e=new jt(new Ua(.971,.006,4,64),new qe({color:6810623}));e.rotation.x=Math.PI*.5,e.position.y=-.121,n.add(e);let i=new be,s=new In(new ls(1),new Ye({metalness:.19,roughness:.45}),48);for(let a=0;a<24;a++){let l=a*Ja/24;i.position.set(.975*Math.sin(l),-.104,.975*Math.cos(l)),i.rotation.y=l,i.scale.set(a%3?.025:.074,a%3?.046:.095,.043),i.updateMatrix(),s.setMatrixAt(a,i.matrix),s.setColorAt(a,new Ht(a%3?14924656:16759113)),i.position.multiplyScalar(1.036),i.scale.multiplyScalar(a%3?.55:.62),i.updateMatrix(),s.setMatrixAt(24+a,i.matrix),s.setColorAt(24+a,new Ht(a%3?9685491:3727857))}n.add(s);let r=new In(new ls(1),new qe({transparent:!0,blending:$n,depthWrite:!1}),56);for(let a=0;a<r.count;a++)r.setColorAt(a,new Ht(a%4===0?16767614:10154751));r.frustumCulled=!1,n.add(r);let o=new jt(new zi(1.03,.89,.82,48,1,!0),new ke({side:Pe,blending:$n,transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`varying vec2 v;
     void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v;uniform float time;
     void main(){
       float z=6.283185*v.x;
       float a=.68+.35*cos(10.*z+time+v.y*2.)+.15*cos(48.*z-time*1.1+v.y);
       a*=pow(1.-v.y,4.3)*.61;
       gl_FragColor=vec4(.08,.67,.86,a);
     }`}));return o.material.forceSinglePass=!0,o.position.y=.408,n.add(o),(a,l)=>{if(o.visible=r.visible=!l,!l){t.rotation.z=a*.046,o.material.uniforms.time.value=a;for(let c=0;c<r.count;c++){let h=(a*.27+c*.1387)%1,u=a*.25+c*2.398,d=.74+.14*Math.cos(c*3.73)+.136*Math.sin(u+h*4.3);i.position.set(d*Math.sin(u),.026+h*(.33+c%5*.21),d*Math.cos(u));let f=(.006+c%6*.0016)*Math.sin(h*Math.PI);i.scale.set(f,f*2.37,f),i.rotation.y=u,i.updateMatrix(),r.setMatrixAt(c,i.matrix)}r.instanceMatrix.needsUpdate=!0}}}function o_(){let n=new Ye({vertexColors:!0,roughness:.49,metalness:.075,side:Pe});return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 V = normalize(vViewPosition);
     float rim = pow(1.-clamp(dot(V,normal),0.,1.),3.2);
     float trim = smoothstep(.065,.54,diffuseColor.r-diffuseColor.b)*smoothstep(.04,.24,diffuseColor.g);
     float sheen = pow(max(0.,dot(normal,normalize(V+vec3(-.63,.5,.5)))),41.);
     outgoingLight += mix(vec3(.025,.12,.22),vec3(.78,.45,.14),trim) * rim;
     outgoingLight += mix(vec3(.17,.21,.25),vec3(.9,.75,.38),trim)*sheen;
     outgoingLight += vec3(.04,.19,.22)*max(0.,-normal.y)*rim;
     #include <opaque_fragment>
   `)},n}var mc=class{constructor(t,e){this.canvas=t,this.models=e,this.cache={};let i=this.renderer=new Fr({canvas:t,alpha:!0,antialias:!0});i.shadowMap.enabled=!0,i.shadowMap.type=Rr;let s=this.scene=new os;this.cam=new Vi(-1,1,1,-1,.1,45),this.cam.position.set(0,2.4,7),this.cam.lookAt(0,.82,0);let r=new mi(16772046,2.68),o=new mi(16764544,4.3);r.position.set(-2.2,4,3),o.position.set(1,2,-3.3),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-2,right:2,top:2,bottom:-2}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.007;let a=new mi(7593983,1.55);a.position.set(-2.5,.45,-1),s.add(r,o,a,new Bs(14347007,9817831,1.33)),this.stage=a_(s),this.enamel=o_(),this.spin=0,t.addEventListener("pointerdown",l=>{t.setPointerCapture(l.pointerId),this.prev=l.clientX}),t.addEventListener("pointermove",l=>{t.hasPointerCapture(l.pointerId)&&(this.spin+=(l.clientX-this.prev)*.013,this.prev=l.clientX)})}change(t){if(t===this.hero?.name)return;this.hero&&this.scene.remove(this.hero);let e=this.cache[t];if(!e){e=this.models[t].clone(),e.position.set(0,0,0),e.scale.setScalar(1);let i=new xn().setFromObject(e).getSize(new W);e.userData.scale=Math.min(1.88/i.y,2.1/Math.max(i.x,i.z)),e.scale.setScalar(e.userData.scale),e.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.material=this.enamel)}),this.cache[t]=e}this.spin=0,this.scene.add(e),this.hero=e,this.arrival=.48}draw(t,e,i=!1,s="auto"){this.quality!==s&&(this.quality=s,this.w=0),i&&(t=.7,e=0,this.arrival=0);let{clientWidth:r,clientHeight:o}=this.canvas;if(!(!r||!o||!this.hero)){if(this.w!==r||this.h!==o){this.w=r,this.h=o,this.renderer.setPixelRatio(Math.min(s==="low"?1:s==="high"?2.5:1.75,devicePixelRatio)),this.renderer.setSize(r,o,!1);let a=Math.max(2.62,2.38*o/r);Object.assign(this.cam,{left:-a*r/o/2,right:a*r/o/2,top:a/2,bottom:-a/2}),this.cam.updateProjectionMatrix()}this.arrival=Math.max(0,this.arrival-e),this.stage(t,i),this.hero.rotation.y=this.spin-.32+.087*Math.sin(t*.72)-this.arrival**2*1.72,dc(this.hero,{level:3,hp:1,boss:-1,attack:0,age:t},t*.82,e,!1),this.renderer.render(this.scene,this.cam)}}};var _u=n=>[n%5,Math.floor(n/5)];function l_(n,t,e){let i=n.bg,s=Math.min(1.75,devicePixelRatio||1);i.width=Math.ceil(s*t),i.height=Math.ceil(s*e);let r=i.getContext("2d");r.scale(s,s);let o=n.w,a=n.cx,l=n.cy,c=r.createRadialGradient(a,l,.3*o,a,l,4.8*o);c.addColorStop(0,"#213b52"),c.addColorStop(.78,"#0b2236"),c.addColorStop(1,"#04101f"),r.fillStyle=c,r.fillRect(0,0,t,e);for(let h=0;h<40;h++){let{x:u,y:d}=n.coord(..._u(h));r.save(),r.translate(u,d),r.scale(o,o);let f=(E,x)=>{r.beginPath();for(let p=0;p<6;p++){let b=p*Math.PI/3;r.lineTo(Math.sin(b)*E,Math.cos(b)*E)}r.closePath(),r.fillStyle=x,r.fill()};f(.563,h<20?"#96715f":"#348989");let v=r.createLinearGradient(-.25,-.5,.33,.51);v.addColorStop(0,h<20?"#675872":"#336579"),v.addColorStop(1,h<20?"#3d455d":"#174158"),f(.54,v),r.strokeStyle="#d3ecff1e",r.lineWidth=.013,r.stroke(),r.restore()}r.translate(a,l),r.scale(o,o),r.strokeStyle="#efc7865e",r.lineWidth=.014;for(let h of[.7,1.31,1.44,2.42])r.beginPath(),r.arc(0,0,h,0,Math.PI*2),r.stroke();for(let h=0;h<40;h++)r.rotate(Math.PI/20),r.beginPath(),r.moveTo(0,1.35),r.lineTo(0,h%5?1.39:1.45),r.stroke(),h%5===0&&(r.beginPath(),r.moveTo(0,.15),r.lineTo(-.21,.4),r.lineTo(0,1.14),r.lineTo(.21,.4),r.closePath(),r.stroke(),r.fillStyle="#efc78618",r.fill())}var gc=class{constructor(t){this.root=t,this.nodes=new Map,this.bg=document.createElement("canvas"),t.append(this.bg),this.tiles=Array.from({length:40},(e,i)=>{let s=document.createElement("i");return t.append(s),s})}coord(t,e){let i=e%2;return{x:this.cx+this.w*(t-2.25+.5*(1-Math.abs(i-1))),y:this.cy+this.w*.866*(e-3.5)}}project(t){let{x:e,y:i}=this.coord(..._u(t));return{x:this.left+e,y:this.top+i}}hitUnit(t,e){for(let[i,s]of this.nodes){let r=s.getBoundingClientRect();if(t>=r.left&&e>=r.top&&t<=r.right&&e<=r.bottom)return i}}pick(t,e){let i=this.w*.57,s=-1;for(let r=0;r<40;r++){let{x:o,y:a}=this.project(r),l=Math.hypot(o-t,a-e);l<i&&(i=l,s=r)}return s}render({units:t,fx:e,selected:i,hover:s,tile:r,mark:o,phase:a}){let{width:l,height:c,left:h,top:u}=this.root.getBoundingClientRect();if(!(l&&c))return;let d=this.cx!==l/2||this.cy!==c/2;this.left=h,this.top=u,this.cx=l/2,this.cy=c/2,this.w=Math.min(l/5.86,c/7.56);let f=(b,{x:T,y:w})=>{b.style.transform="translate("+T+"px,"+w+"px) translate(-50%,-50%)"};d&&(this.root.style.setProperty("--sz",this.w+"px"),l_(this,l,c),this.tiles.forEach((b,T)=>f(b,this.coord(..._u(T)))));let v=[s,i,r,o].join(":");if(this.outline!==v&&(this.outline=v,this.tiles.forEach((b,T)=>b.className=s===T||i===T?"hot":T===o?"marked":T===r?"magic":"")),a==="deploy"&&this.preview===t&&!d)return;this.preview=a==="deploy"?t:null;let E=new Set;for(let b of t){E.add(b.uid);let T=this.nodes.get(b.uid);T||(T=document.createElement("div"),T.innerHTML="<span></span><i></i><b></b>",this.nodes.set(b.uid,T),this.root.append(T));let w=[b.model,b.side,b.hp,b.max,b.action,b.star,b.gear,b.shield,b.blocks,b.stun,a].join(":");T._paint!==w&&(T._paint=w,T.className="pawn p-"+b.model+(b.side?" rival":"")+(b.action==="dead"?" dead":"")+(b.shield>0||b.blocks?" guarded":"")+(b.stun?" stunned":""),T.style.opacity=b.side&&a==="deploy"?.74:b.action==="dead"?0:1,T.children[1].style.transform="scaleX("+Math.max(0,b.hp/b.max)+")",T.children[2].textContent="★".repeat(b.star||1)+(b.gear!=null?" ◆":"")),(d||b.x!==T._x||b.y!==T._y)&&(T._x=b.x,T._y=b.y,f(T,this.coord(b.x,b.y)))}for(let[b,T]of this.nodes)E.has(b)||(T.remove(),this.nodes.delete(b));let x=0,p=document.body.classList.contains("calm");for(let b of e){if(p||x>=15||!["heal","hit","shield","shot","cast","death"].includes(b.type))continue;let T=document.createElement("em");x++;let w=this.coord(b.x,b.y),A=this.coord(b.tx??b.x,b.ty??b.y),y=b.type==="shot",_=b.type==="cast";T.style.color=b.type==="heal"?"#8effbf":b.type==="shield"?"#88e7ff":"#ffdd96",T.textContent=b.amount?(b.type==="heal"?"+":"")+Math.round(b.amount):y?"✦":b.type==="death"?"✧":"✷",T.style.fontSize=Math.min(20,Math.max(12,this.w*.235))+"px",this.root.append(T);let S=b.amount?(x%3-1)*this.w*.16:0,g=(M,C,L)=>"translate("+(M+S)+"px,"+C+"px) translate(-50%,-50%) scale("+L+")";T.animate([{transform:g(w.x,w.y-4,1),opacity:1},{transform:g(A.x,A.y-(b.amount?this.w*.74:0),_?3:1),opacity:0}],{duration:y?216:610,easing:"ease-out"}).onfinish=()=>T.remove()}}};var Mu=n=>Math.max(0,Math.min(1,Number(n||0)/100)),Op={click:["click",.56],move:["piece",.94],build:["coin",.65],wave:["arrow",.8],learn:["glimmer",.56],pair:["heal",.59],clear:["glimmer",.43],won:["heal",.74],leak:["piece",.78],lost:["impact",.6],cast:["impact",.56],melee:["tap",.42],sword:["sword",.48],arrow:["arrow",.59],heal:["glimmer",.31],lightning:["impact",.37]},xc=class{constructor(){this.last={},this.combat=!1,this.ctx=null,this.unlocked=!1,this.failedAt=0,this.music=this.sound=!0,this.musicVolume=24,this.sfxVolume=58;let t=()=>this.unlock();for(let e of["pointerdown","touchend","keydown"])document.addEventListener(e,t,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>this.visible()),window.addEventListener("pagehide",()=>this.hide()),window.addEventListener("pageshow",()=>this.visible())}hide(){this.pauseMusic(),this.sprite?.pause(),this.ctx?.state==="running"&&this.ctx.suspend().catch(()=>{})}visible(){document.hidden?this.hide():this.unlocked&&this.unlock()}setup(){if(typeof Audio!="function")return;let t=window.AudioContext||window.webkitAudioContext,e=()=>{let r=new Audio;return r.preload="none",r.loop=!0,r.setAttribute("playsinline",""),r},i=e();if(t)try{let r=this.ctx=new t({latencyHint:"interactive"});this.track=r.createGain(),this.effects=r.createGain(),this.track.gain.value=this.effects.gain.value=0,this.track.connect(r.destination);let o=r.createDynamicsCompressor();o.threshold.value=-14,o.knee.value=10,o.ratio.value=6,o.attack.value=.004,o.release.value=.18,this.effects.connect(o).connect(r.destination),this.source=r.createMediaElementSource(i),this.source.connect(this.track)}catch{this.ctx?.close().catch(()=>{}),this.ctx=null,i=e()}this.song=i;let s=()=>{clearTimeout(this.waiting),this.waiting=setTimeout(()=>{this.music&&this.musicVolume>0&&!document.hidden&&i.readyState<2&&!i.paused&&this.recoverMusic()},12e3)};i.addEventListener("waiting",s),i.addEventListener("playing",()=>clearTimeout(this.waiting)),i.addEventListener("error",()=>this.recoverMusic()),i.src=PACK.theme,this.levels()}async bytes(t){let e=await fetch(t);if(!e.ok)throw Error("audio");return e.arrayBuffer()}async recoverMusic(){if(!(this.recovering||this.decoded||this.silent||Date.now()<(this.retryAt||0))){if(this.localSong){this.silent=!0;return}this.recovering=!0;try{let t=await this.bytes(PACK.theme);if(this.song.pause(),this.ctx)try{this.decoded=await this.ctx.decodeAudioData(t.slice(0))}catch{}this.decoded||(this.localSong=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),this.song.src=this.localSong),this.resumeMusic()}catch{this.retryAt=Date.now()+5e3}finally{this.recovering=!1}}}pauseMusic(){clearTimeout(this.waiting),this.song?.pause(),this.loop&&(this.offset=(this.ctx.currentTime-this.origin)%this.decoded.duration,this.loop.stop(),this.loop.disconnect(),this.loop=null)}resumeMusic(){if(!(!this.music||!this.musicVolume||document.hidden||this.silent))if(this.decoded){if(this.loop)return;let t=this.loop=this.ctx.createBufferSource();t.buffer=this.decoded,t.loop=!0,t.connect(this.track),this.origin=this.ctx.currentTime-(this.offset||0),t.start(0,this.offset||0)}else this.song.error?this.recoverMusic():this.song.paused&&this.song.play()?.catch(t=>{t.name==="NotSupportedError"&&this.recoverMusic()})}async loadCues(){this.loading=!0;try{let t=await this.bytes(PACK.sfx);if(this.ctx)try{this.sheet=await this.ctx.decodeAudioData(t.slice(0))}catch{}if(!this.sheet){let e=this.sprite=new Audio;e.preload="auto",e.setAttribute("playsinline",""),e.src=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"}))}}catch{this.failedAt=Date.now()}finally{this.loading=!1}}unlock(){this.unlocked=!0,!(document.hidden||!this.music&&!this.sound)&&(this.song||this.setup(),this.song&&((this.ctx?.state==="suspended"||this.ctx?.state==="interrupted")&&this.ctx.resume().catch(()=>{}),this.resumeMusic(),this.sound&&this.sfxVolume&&!this.sheet&&!this.sprite&&!this.loading&&Date.now()>this.failedAt+5e3&&this.loadCues()))}levels(){let t=this.music?Mu(this.musicVolume):0,e=this.sound?Mu(this.sfxVolume):0;if(e||this.sprite?.pause(),!this.ctx){this.song&&(this.song.volume=t*(this.combat?.82:1));return}let i=this.ctx.currentTime,s=(r,o,a)=>{r.gain.cancelScheduledValues(i),r.gain.setTargetAtTime(o,i,a)};s(this.track,t*(this.combat?.82:1),t?.18:.026),s(this.effects,e,.019)}apply(t){for(let e of["music","sound","musicVolume","sfxVolume"])this[e]=t[e];this.levels(),clearTimeout(this.off),this.unlocked&&(this.unlock(),(!this.music||!this.musicVolume)&&(this.off=setTimeout(()=>{this.pauseMusic(),!this.sound&&!this.music&&this.hide()},160)))}step(t){let e=t?.state==="wave";this.combat!==e&&(this.combat=e,this.levels())}play(t,e){if(!this.sheet&&!this.sprite||!this.sound||!this.sfxVolume||document.hidden)return;let i=t==="shot",s=this.ctx?.currentTime??performance.now()/1e3,r=i?e==="melee"&&Math.random()<.38?"sword":e:t,[o,a]=Op[r]||Op.click,[l,c]=PACK.cues[o];if(i&&s-(this.last.hit??-2)<.245||s-(this.last[o]??-10)<(c>1.5?2.45:i?.46:.055))return;if(i&&(this.last.hit=s),this.last[o]=s,this.sprite){let d=this.sprite;if(d.readyState<1)return;clearTimeout(this.stopCue),d.pause(),d.volume=Mu(this.sfxVolume)*a,d.currentTime=l,d.play()?.catch(()=>{}),this.stopCue=setTimeout(()=>d.pause(),c*1e3);return}let h=this.ctx.createBufferSource(),u=this.ctx.createGain();h.buffer=this.sheet,h.playbackRate.value=(["leak","lost"].includes(r)?.73:1)*(1+(Math.random()-.5)*(i?.18:.055)),u.gain.value=a,h.connect(u).connect(this.effects),h.onended=()=>{h.disconnect(),u.disconnect()},h.start(s,l,c)}};var Yn=(n,t,...e)=>({name:n,desc:t,levels:e}),He=[Yn("Кузня","Когда здоровье впервые падает ниже половины, боец лечится и ускоряет атаки на 3 с.","Лечение 25%, темп +20%","Лечение 45%, темп +40%","Лечение 80%, темп +80%"),Yn("Дозор","Стражи наносят больше урона и получают меньше.","Урон +12%, защита 12%","Урон +25%, защита 25%","Урон +45%, защита 45%"),Yn("Вольница","В начале боя в запас приходят новые бойцы Вольницы.","Один ценой 2","Двое ценой 2 и 3","Трое ценой 2, 3 и 4. Шанс двойного удара 30%"),Yn("Прах","Пока особенность активна, каждая победа над вражеским бойцом навсегда усиливает Прах в этом матче.","За цель +1% здоровья и урона","За цель +2% здоровья и урона","За цель +4% здоровья и урона"),Yn("Роща","Бойцы Рощи чаще атакуют. Самый раненый из них периодически скрывается на 1,6 с.","Темп +15%, укрытие раз в 5 с","Темп +30%, раз в 4 с","Темп +60%, раз в 3 с"),Yn("Буря","Бойцы Бури усиливают удар и лечатся от урона. Сильнейший из них получает тройной бонус.","Урон и лечение +7%","Урон и лечение +14%","Урон и лечение +25%"),Yn("Натиск","Через 5 с после начала боя ускоряются атаки и движение.","Скорость +30%","Скорость +55%","Скорость +100%"),Yn("Оплот","Щит от максимального здоровья. Пока он цел, оглушение, замедление и смещение не действуют.","Щит 40%","Щит 85%","Щит 160%"),Yn("Стрелки","Каждая следующая атака быстрее предыдущей. Бонус складывается до 10 раз.","За удар +5%","За удар +9%","За удар +14%"),Yn("Мистики","Начинают с зарядом умения. При применении есть 50% шанса повторить его ещё раз.","Заряд ⅓","Заряд ⅔","Полный заряд"),Yn("Тени","В начале боя прыгают в тыл. После добивания на 3 с растёт скорость атак.","Темп +50%","Темп +95%","Темп +180%"),Yn("Артиллерия","Дальность +1. Каждый шаг до цели повышает урон от атаки.","За клетку +9%","За клетку +15%","За клетку +26%")],ge=(n,t,e,i,s,r,o,a,l,c,h,u=!1)=>({name:n,model:t,cost:e,traits:[i,s],hp:r,atk:o,range:a,period:l,cd:c,desc:h,locked:u}),Bt=[ge("Щитоносец","troop0",2,1,7,720,54,1,1.05,4,"Стучит мечом по щиту. На 2 с заставляет врагов в двух шагах бить его."),ge("Егерь","troop1",2,4,8,425,65,4,.93,3.8,"Пускает стрелу насквозь. Она поражает всех врагов на линии выстрела."),ge("Лазутчик","enemy0",2,3,10,480,63,1,.75,4.2,"На миг исчезает и пронзает наиболее раненую соседнюю цель."),ge("Карманник","enemy1",2,2,10,450,54,1,.72,4,"Каждый четвёртый удар бьёт дважды. Первая такая атака приносит 1/2/4/8 янтаря."),{...ge("Меняла","enemy3",2,2,11,410,70,3,.99,4,"Прицельный выстрел замедляет врага. При продаже возвращает ещё 1/2/4/8 янтаря."),sale:!0},ge("Шипоспин","enemy5",2,4,10,555,53,1,.88,4.4,"Осыпает соседей иглами и на 2 с отражает четверть входящего урона."),ge("Гарт","enemy9",2,0,10,560,64,1,.86,4,"Бьёт обухом, оглушая на 1 с. Получает щит на 18% здоровья.",!0),ge("Звездочёт","troop2",3,3,11,490,79,3,1.1,4.8,"Роняет комету на самую плотную группу. По соседним клеткам проходит половина урона."),ge("Ядовар","troop3",3,2,8,505,55,3,.78,3.7,"Склянка на 3 с отравляет цель и соседей. Яд снимает долю их здоровья."),ge("Ярл","enemy2",3,3,6,755,87,1,1,4,"Круговым взмахом задевает всех соседей. Погибший от взмаха враг оставляет тень."),ge("Горнист","enemy4",3,0,7,815,65,1,1.12,4.4,"Даёт себе и самому раненому союзнику по щиту на 17% его здоровья."),ge("Разряд","enemy7",3,5,8,510,62,3,.86,4.4,"Молния находит ещё двух врагов по цепочке. Каждый скачок ослабляет разряд."),ge("Полярник","enemy8",3,5,10,610,75,1,.83,4.2,"Прыгает к дальней цели, кусает и замедляет её на 2 с."),ge("Запальщик","enemy12",3,0,11,475,88,4,1.28,5,"Зажигательный снаряд на 3 с поджигает цель и врагов в соседних клетках."),ge("Сова","boss5",3,1,8,470,72,4,.98,4,"Посылает ледяные перья в двух самых дальних врагов и замедляет их."),ge("Клешня","boss2",3,2,6,720,85,1,.96,4.6,"Удерживает жертву клешнёй на 1,3 с. По раненым наносит двойной урон умением.",!0),ge("Обсидиан","golem",3,3,7,850,72,1,1.14,4.4,"Возводит каменный щит. При гибели осколки поражают и оглушают соседей.",!0),ge("Хорунжий","enemy13",3,1,6,735,83,1,.95,4.6,"Даёт ближайшим союзникам +25% к урону на 3 с. Бьёт по наиболее раненому соседу."),ge("Хранительница","troop4",4,1,9,645,68,3,1,4.5,"Восстанавливает двум самым раненым союзникам здоровье в размере двух своих ударов."),ge("Угольник","enemy6",4,0,6,855,90,1,.88,4.2,"Бьёт кулаком в землю. Оглушает соседей и отбрасывает основную цель."),ge("Проводник","enemy11",4,3,9,580,80,3,1.04,5,"Призывает 1/2/2/3 теней перед собой. Каждая получает часть его здоровья и атаки."),ge("Шквал","boss1",4,5,7,940,82,1,1.14,5.2,"Обрушивается на скопление врагов. Удар в радиусе клетки оглушает на 1 с."),ge("Жаротаран","boss3",4,2,9,835,92,1,1,4.8,"Стреляет из обеих труб по дальнему врагу. Взрыв задевает его соседей."),ge("Ночная заря","enemy10",4,5,11,565,92,3,.96,4.6,"Поражает врагов в полосе. Лечится на треть урона от этого заклинания.",!0),ge("Матка ос","boss4",4,1,11,590,70,4,.91,4,"Выпускает рой из трёх ос. Если целей мало, остальные осы бьют повторно.",!0),ge("Сердцедуб","boss0",5,4,7,1100,91,1,1.08,5,"Корни сковывают врагов рядом на 1,1 с. За каждого задетого врага дерево лечится."),ge("Солист","boss6",5,5,6,905,102,1,.91,4,"Удар колокола поражает врагов в двух шагах и на 2 с ускоряет союзников рядом."),ge("Кузнец гор","boss7",5,0,9,930,99,1,.98,7,"Ударяет молотом и закаляет случайного союзника, добавляя ему звезду до конца боя."),ge("Цветочница","boss8",5,4,9,680,94,3,.96,4.5,"Выпускает два цветка в самых раненых врагов и исцеляет слабейшего союзника.")],Dn=(n,t)=>({name:n,desc:t}),hn=[Dn("Пика перевала","Урон +10%. Первые три атаки отбрасывают цель на две клетки."),Dn("Зимнее солнце","Щит на 10% здоровья. Блокирует первые пять попаданий и контроль до последнего блока."),Dn("Серп раскола","Урон +10%. Первые три атаки задевают соседей цели."),Dn("Ловчая цепь","В начале боя притягивает самого дальнего противника и замедляет его на 3 с."),Dn("Искра горна","Скорость +10%. При гибели на 4 с ускоряет соседних союзников на 40%."),Dn("Живица","Щит на 10% здоровья. При гибели лечит союзников в двух шагах на 30% их здоровья."),Dn("Волчий зуб","Урон +18%. Лечит на 22% нанесённого урона."),Dn("Сумеречный шёлк","Ниже половины здоровья один раз дарит невидимость на 2 с и +45% к скорости атак на 4 с."),...He.map(n=>Dn("Знак «"+n.name+"»","Добавляет особенность «"+n.name+"». Один боец не может получить её дважды.")),Dn("Заслон утёса","Блокирует первые пять попаданий, защищает от контроля и отбрасывает нападавшего."),Dn("Клинок изгнания","Первая обычная атака изгоняет одну цель за пределы поля независимо от здоровья."),Dn("Водоворот","Первые пять атак подтягивают врагов к цели и наносят урон по области."),Dn("Коготь сокола","Дальность +1. Первые восемь атак проходят на 80% быстрее и наносят на 20% больше урона.")],Gr=(n,t,e,i,s,r,o)=>({name:n,model:t,hp:e,atk:i,range:s,period:r,desc:o}),Zi=[Gr("Жаровня","tower4_2",450,45,5,.9,"Каждое попадание в ту же цель усиливает следующее на 30%, до +150%."),Gr("Мортира","tower1_1",410,80,7,2.2,"Взрыв бьёт по дальней цели и соседям."),Gr("Громоотвод","tower5_3",530,62,3,.95,"Пока рядом нет врагов, скрыт. Молния бьёт сразу двоих."),Gr("Самострел","tower3_1",405,39,5,.55,"Расправляется с самым раненым врагом в пределах дальности."),Gr("Рудник","tower0_2",480,0,0,4,"Даёт янтарь каждые 4 с, пока стоит на поле."),Gr("Маяк душ","reikorn",540,0,0,3,"Каждые 3 с вызывает тень. Когда маяк падает, его защищает пробудившийся страж.")];function yc(n,t=1,e=1){let i=typeof n=="object"?n:Bt[n];if(!i)return{hp:450,atk:0,range:0,period:1};let s=(1.45+.045*((i.cost??3)-2))**(t-1)*(1+.02*(e-1));return{hp:Math.round(i.hp*s),atk:Math.round(i.atk*s),range:i.range,period:i.period}}function zp(n){let t=Bt[n.card]?.traits??n.traits??[],e=n.gear;return e>=8&&e<20&&!t.includes(e-8)?[...t,e-8]:t}function un(n){let t=Array(12).fill(0),e=new Set;for(let i of n.field)if(!(!i||i.building!=null))for(let s of zp(i)){let r=i.card*12+s;i.card>=0&&e.has(r)||(e.add(r),t[s]++)}return n.ruler===10&&t[0]++,n.ruler===2&&t[2]++,n.ruler===8&&t[3]++,t}var qr=Array.from({length:40},(n,t)=>t),Xr=n=>n%5,cn=n=>Math.floor(n/5),kp=n=>Xr(n)-Math.floor(cn(n)/2),yi=n=>Xr(n)+.5*(cn(n)&1),Wr=n=>cn(n)*Math.sqrt(.75),Mi=qr.map(n=>qr.map(t=>{let e=kp(n)-kp(t),i=cn(n)-cn(t);return Math.max(Math.abs(e),Math.abs(i),Math.abs(e+i))})),Ka=qr.map(n=>qr.filter(t=>Mi[n][t]===1)),Le=(n,t)=>{let e=null,i=1/0;for(let s of n){let r=t(s);r<i&&(i=r,e=s)}return e},c_=n=>Math.min(3,Math.floor(n/2)),Un=(n,t,e,i)=>n===1?t:n===2?e:n===3?i:0,h_=[16750658,16767860,6881198,13081087,10874732,6414335],gs=6022911,qi=16746821,$r=16766570,_i=13339903,vc=7339935,Yi=n=>n.hp/n.max,ja=(n,t)=>n===0?t:39-t;function _c(n,t,e,i=1,s=1,r=!0){let o=[n,t],a=o.map(m=>un(m).map(c_)),l=o.map(()=>({kills:0,summons:0,shields:0,echo:0,building:0,special:0,gold:0,first:null,souls:0,harm:{}})),c=[],h=[],u=Array(40).fill(null),d=[!1,!1],f=0,v=[],E=-100,x=(Number(s)^i*12345)>>>0,p=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,b=m=>m[Math.floor(p()*m.length)],T=m=>h.filter(I=>I.hp>0&&I.side===m),w=m=>T(m).filter(I=>I.card>=0),A=m=>T(1-m.side),y=m=>T(m.side),_=(m,I)=>Mi[m.cell][I.cell],S=m=>m.blocks>0||m.rank[7]&&m.shield>0,g=m=>u[m]==null;function M(m,I,O,k=null){let{card:K,gear:nt=null,building:it=null,star:At=1}=O,H=k||Bt[K]||Zi[it]||{model:"wardstone",hp:470,atk:0,range:0,period:1},ct=O.level??o[m].levels?.[K]??1,mt=yc(H,At,ct),Nt=zp(O),yt=a[m].map((G,Mt)=>Nt.includes(Mt)?G:0),Dt={...mt,card:K,gear:nt,building:it,side:m,star:At,rank:yt,cell:I,uid:O.uid??E--,model:H.model,color:h_[Nt[0]]??(m===0?gs:qi),summon:!!k,mobile:K>=0||!!k,shield:0,blocks:0,castTime:H.cd?Math.round(H.cd*10):0,energy:yt[9]/3,action:"idle",actionUntil:0,ready:3+Math.floor(p()*4),hits:0,target:null,stun:0,slow:0,veil:0,haste:0,boost:0,thorn:0,taunted:0,rage:0,steps:0,swing:null,travel:null,poisons:[],died:-1,fury:!1,resistance:Un(yt[1],.12,.25,.45),leech:nt===6?.22:0},Wt=o[m],de=(Wt.stacks||0)*Un(yt[3],.01,.02,.04);return Dt.max=Dt.hp=Math.round(Dt.hp*(1+de)),Dt.atk*=(1+de)*(1+Dt.resistance)*(nt===6?1.18:nt===0||nt===2?1.1:1),yt[11]&&Dt.range++,nt===23&&Dt.range++,(nt===1||nt===20)&&(Dt.blocks=5),Wt.tile===ja(m,I)&&e===18&&(Dt.veil=50),Wt.tile===ja(m,I)&&e===17&&(Dt.cursed=!0),h.push(Dt),u[I]=Dt,Dt}for(let m of[0,1]){o[m].field.forEach((K,nt)=>{K&&M(m,ja(m,nt),K)});let I=w(m);if(e===10&&I.length){let K=Le(I,nt=>nt.max);K.max*=2,K.hp=K.max,K.atk*=1.5}let O=I.filter(K=>K.rank[5]),k=Le(O,K=>-K.hp-K.atk*7);for(let K of O){let nt=Un(K.rank[5],.07,.14,.25)*(K===k?3:1);K.atk*=1+nt,K.leech+=nt}for(let K of T(m))K.shield=Math.round(K.max*(Un(K.rank[7],.4,.85,1.6)+([1,5].includes(K.gear)?.1:0)))}function C(m){let I=m.travel;if(!I)return{x:Xr(m.cell),y:cn(m.cell)};let O=(f-I.start)/(I.end-I.start);return{x:Xr(m.cell)+(Xr(I.to)-Xr(m.cell))*O,y:cn(m.cell)+(cn(I.to)-cn(m.cell))*O}}function L(m,I,O,k=I.color,K){if(!r)return;let nt=C(I),it={type:m,card:I.card,building:I.building,x:nt.x,y:nt.y,uid:I.uid,color:k};if(O){let At=C(O);it.tx=At.x,it.ty=At.y}K!=null&&(it.amount=Math.round(K)),v.push(it)}function F(){if(!r)return;let m=[];for(let I of h){if(I.hp<=0&&I.died!==f)continue;let{x:O,y:k}=C(I);m.push({uid:I.uid,side:I.side,card:I.card,building:I.building,model:I.model,x:O,y:k,star:I.star,hp:Math.ceil(I.hp),max:I.max,shield:Math.ceil(I.shield),blocks:I.blocks,gear:I.gear,action:I.hp<=0?"dead":I.travel?"move":I.actionUntil>f?I.action:"idle",target:I.target?.uid,mana:I.castTime?Math.min(1,I.energy):0,stun:I.stun>f,veil:j(I)})}c.push({t:f/10,units:m,fx:v}),v=[]}function V(m,I,O=4){m.action=I,m.actionUntil=f+O}function j(m){return m.veil>f||m.building===2&&!A(m).some(I=>_(m,I)<=3)}function Z(m){m.travel&&(u[m.travel.to]=null,m.travel=null)}function lt(m,I){return I==null||!g(I)?!1:(L("jump",m,{cell:I},m.color),Z(m),u[m.cell]=null,m.cell=I,u[I]=m,!0)}function q(m,I,O=1,k=!1){if(!I.mobile||!I.hp||S(I))return;let K=k?-1:1,nt=I.cell;for(let it=0;it<O;it++){let At=Ka[nt].filter(H=>g(H)&&K*(Mi[m.cell][H]-Mi[m.cell][nt])>0);if(!At.length)break;nt=Le(At,H=>-K*((yi(H)-yi(m.cell))**2+(Wr(H)-Wr(m.cell))**2))}nt!==I.cell&&lt(I,nt)}function ut(m,I){let O=m.rank,k=1+(m.gear===4?.1:0)+(o[m.side].ruler===10?(o[m.side].losses||0)*.12:0);return f>=50&&(k+=Un(O[6],.3,.55,1)),f<m.haste&&(k+=.4),I&&(k+=Un(O[4],.15,.3,.6)+Math.min(m.hits,10)*Un(O[8],.05,.09,.14),m.gear===23&&m.hits<8&&(k+=.8),m.rage>f&&(k+=Un(O[10],.5,.95,1.8)),m.forge>f&&(k+=Un(O[0],.2,.4,.8)),m.cloak>f&&(k+=.45)),k*(m.slow>f?.55:1)*(f>=200?2:1)}function pt(m,I){if(!m.mobile||m.travel||m.swing)return;let O=m.cell,k=I.cell,K=Mi[k],nt=new Set([O]),it=[O],At=[],H=O;for(let mt=0;mt<it.length;mt++){let Nt=it[mt];if(K[Nt]<K[H]&&(H=Nt),K[Nt]<=m.range)break;let yt=Ka[Nt].filter(Dt=>g(Dt)&&!nt.has(Dt)).sort((Dt,Wt)=>K[Dt]-K[Wt]||(m.side?Wt-Dt:Dt-Wt));for(let Dt of yt)nt.add(Dt),it.push(Dt),At[Dt]=mt===0?Dt:At[Nt]}let ct=At[H];ct!=null&&(u[ct]=m,m.travel={start:f,end:f+Math.max(2,Math.round((m.rank[10]?4:5)/ut(m,!1))),to:ct})}function ot(m,I){if(!m?.hp||I<=0)return;let O=Math.min(m.max-m.hp,Math.ceil(I));O&&(m.hp+=O,L("heal",m,null,vc,O))}function Rt(m,I){if(!m?.hp)return;let O=Math.min(m.max*2-m.shield,Math.round(I));O>0&&(m.shield+=O,L("shield",m,null,gs,O))}function Ot(m,I){!m.hp||S(m)||(m.stun=Math.max(m.stun,f+I),m.swing=null,Z(m))}function J(m,I){S(m)||(m.slow=Math.max(m.slow,f+I))}function U(m){if(!m?.hp||m.star>=4)return;let I=1.45+.045*(Bt[m.card].cost-2);m.star++,m.atk*=I,m.max=Math.round(m.max*I),m.hp=Math.min(m.max,Math.round(m.hp*I)),L("cast",m,null,$r)}function z(m,I=!1){let O=Le(qr.filter(g),it=>Mi[m.cell][it]*10+(m.side?7-cn(it):cn(it)));if(O==null||Mi[m.cell][O]>2||T(m.side).length>=13)return;let k=I?640+i*40:Math.round(m.max*.23),K=I?85+i*4:m.building===5?38+i*3:m.atk*.4,nt=M(m.side,O,{card:-3},{model:I?"enemy10":"enemy0",hp:k,atk:K,range:I?2:1,period:1});L("cast",nt,null,_i),l[m.side].summons++}function B(m,I,O){if(!(m.died>=0)){if(m.died=f,Z(m),u[m.cell]=null,L("death",m),I&&I.side!==m.side){let k=l[I.side];if(m.card>=0&&(k.kills++,k.first==null&&(k.first=m.card),a[I.side][3])){k.souls++;for(let K of T(I.side)){if(!K.rank[3])continue;let nt=Un(K.rank[3],.01,.02,.04),it=1+nt/(1+nt*((o[I.side].stacks||0)+k.souls-1));K.atk*=it,K.hp*=it,K.max=Math.ceil(K.max*it)}}(m.card>=0||m.summon)&&(O==="echo"&&k.echo++,O==="mark"&&k.special++,I.building!=null&&k.building++,I.rank?.[10]&&(I.rage=f+30),I.card===9&&O==="cast"&&!m.summon&&z(I))}if(m.gear===4||m.gear===5)for(let k of y(m).filter(K=>_(m,K)<=2))m.gear===5?ot(k,k.max*.3):(k.haste=f+40,L("cast",k,null,qi));if(m.cursed||m.card===16){L("cast",m,null,m.cursed?qi:_i);for(let k of A(m).filter(K=>_(m,K)<=2))tt(m,k,(m.cursed?m.max*.4:0)+(m.card===16?m.atk*2.7:0),"blast"),m.card===16&&Ot(k,12)}m.building===5&&z(m,!0)}}function Y(m){let I=m.aura;m.aura=0;let O=(I===1||I===4?y(m):A(m)).filter(k=>_(m,k)<=2);l[m.side].shields+=O.length;for(let k of O)I===1&&(k.haste=301),I===2&&J(k,301),I===3&&k.poisons.push({by:m,until:301,dmg:Math.ceil(.035*k.max)}),I===4&&k.card>=0&&U(k),L("cast",k,null,[0,$r,gs,qi,_i][I])}function tt(m,I,O,k="attack"){if(!I?.hp||O<=0)return 0;if(I.blocks>0&&k!=="exile"&&k!=="echo")return I.blocks--,L("shield",I,null,gs),I.gear===20&&m?.hp&&q(I,m,2),0;let K=O*(1-I.resistance);if(m&&k!=="curse"&&(e===7&&m.card>=0&&w(m.side).length===1&&(K*=2),m.boost>f&&(K*=1.25)),I.shield>0){let it=Math.min(I.shield,K);K-=it,I.shield-=it,I.shield<=0&&I.aura&&Y(I)}let nt=Math.min(I.hp,Math.ceil(K));if(I.hp-=nt,nt&&m&&m.side!==I.side){let it=l[m.side].harm,At=m.uid??"ruler",H=it[At]??={card:m.card,building:m.building,model:m.model,star:m.star,amount:0};H.amount+=nt}return nt?L("hit",I,null,m?.color||qi,nt):L("shield",I,null,gs),nt&&m?.leech&&k!=="reflect"&&ot(m,m.leech*nt),I.hp<=0?(B(I,m,k),nt):(I.actionUntil<=f&&V(I,"hurt",2),I.hp<I.max/2&&!I.fury&&(I.fury=!0,I.rank[0]&&(I.forge=f+30,ot(I,I.max*Un(I.rank[0],.25,.45,.8))),I.gear===7&&(I.veil=f+20,I.cloak=f+40,L("cast",I,null,_i))),nt&&I.thorn>f&&m?.hp&&k!=="reflect"&&tt(I,m,nt*.25,"reflect"),nt)}function at(m){return A(m).filter(I=>!j(I))}function bt(m){let I=at(m);if(!I.length)return null;if(m.taunted>f&&I.includes(m.taunter))return m.taunter;if(m.building!=null){let O=I.filter(k=>_(m,k)<=m.range);return Le(O,k=>m.building===1?-_(m,k):m.building===3?k.hp:_(m,k))}return m.target?.hp&&!j(m.target)&&_(m,m.target)<=m.range?m.target:Le(I,O=>_(m,O)+Yi(O)*.1)}function xt(m,I){let O=yi(I.cell)-yi(m.cell),k=Wr(I.cell)-Wr(m.cell);return A(m).filter(K=>{let nt=yi(K.cell)-yi(m.cell),it=Wr(K.cell)-Wr(m.cell);return nt*O+it*k>=0&&Math.abs(nt*k-it*O)<=.65*Math.hypot(O,k)})}function It(m){return Le(m,I=>-m.filter(O=>_(O,I)<=1).length)}function N(m,I){let O=at(m),k=w(m.side).sort((H,ct)=>Yi(H)-Yi(ct));if(!O.length||!m.hp)return;I?.hp||(I=Le(O,H=>_(m,H)));let K=O.filter(H=>_(m,H)<=1),nt=Le(O,H=>-_(m,H)),it=(H,ct)=>tt(m,H,ct*m.atk,"cast"),At=(H,ct,mt=m.color)=>(L("shot",m,H,mt),it(H,ct));switch(L("cast",m),V(m,"cast",5),m.card){case 0:for(let H of O.filter(ct=>_(m,ct)<=2))S(H)||(H.taunter=m,H.taunted=f+20);Rt(m,m.max*.1);break;case 1:L("shot",m,I,vc);for(let H of xt(m,I))it(H,1.35);break;case 2:m.veil=f+10,it(Le(K,Yi)||I,1.7);break;case 3:break;case 4:At(I,1.25),J(I,20);break;case 5:for(let H of K)it(H,1.2);m.thorn=f+20;break;case 6:it(I,1.35),Ot(I,10),Rt(m,.18*m.max);break;case 7:{let H=It(O);At(H,1.9),L("cast",H,null,_i);for(let ct of O)ct!==H&&_(H,ct)<=1&&it(ct,.95);break}case 8:case 13:{let H=m.card===8;At(I,H?.5:1.05);for(let ct of O.filter(mt=>_(I,mt)<=1))ct.poisons.push({by:m,until:f+30,dmg:H?Math.min(m.atk*.75,ct.max*.045):m.atk*.4});break}case 9:for(let H of K)it(H,1.45);break;case 10:Rt(m,.17*m.max);{let H=k.find(ct=>ct!==m);H&&Rt(H,.17*H.max)}break;case 11:{let H=I,ct=1.35,mt=new Set;for(;H&&mt.size<3;){let Nt=H;mt.add(H),At(H,ct,gs),ct*=.75,H=Le(O.filter(yt=>!mt.has(yt)&&_(Nt,yt)<=3),yt=>_(Nt,yt))}break}case 12:{let H=Le(Ka[nt.cell].filter(g),mt=>Mi[m.cell][mt]),ct=lt(m,H)?nt:I;it(ct,1.6),J(ct,20);break}case 14:for(let H of O.sort((ct,mt)=>_(m,mt)-_(m,ct)).slice(0,2))At(H,1.05,gs),J(H,15);break;case 15:Ot(I,13),it(I,I.hp<I.max/2?2.3:1.15);break;case 16:Rt(m,.22*m.max);break;case 17:for(let H of k.filter(ct=>_(m,ct)<=2))H.boost=f+30;it(Le(K,Yi)||I,1.2);break;case 18:for(let H of k.slice(0,2))ot(H,2*m.atk);break;case 19:for(let H of K)it(H,1.1),Ot(H,7);q(m,I);break;case 20:for(let H=0;H<[1,2,2,3][m.star-1];H++)z(m);break;case 21:{let H=It(O),ct=Le(Ka[H.cell].filter(g),mt=>-O.filter(Nt=>Mi[Nt.cell][mt]<=1).length);_(m,H)>1&&lt(m,ct);for(let mt of O)_(m,mt)<=1&&(it(mt,1.3),Ot(mt,10));break}case 22:L("shot",m,nt,qi);for(let H of O)_(H,nt)<=1&&it(H,H===nt?1.8:.8);break;case 23:L("shot",m,I,_i);for(let H of xt(m,I))ot(m,it(H,1.5)/3);break;case 24:for(let H=0;H<3;H++){let ct=O.filter(mt=>mt.hp>0);ct.length&&At(ct[H%ct.length],.85,$r)}break;case 25:for(let H of K)it(H,.85),Ot(H,11),ot(m,.075*m.max);break;case 26:for(let H of O.filter(ct=>_(m,ct)<=2))it(H,1.25);for(let H of y(m).filter(ct=>_(m,ct)<=2))H.haste=f+20;break;case 27:it(I,1.45),U(b(k.filter(H=>H!==m&&H.star<4)));break;case 28:for(let H of O.sort((ct,mt)=>Yi(ct)-Yi(mt)).slice(0,2))At(H,1.35,vc);ot(k[0],1.4*m.atk)}}function Ut(m,I){if(!I?.hp||j(I))return;let O=m.gear;if(m.hits++,m.range>1?L("shot",m,I):m.card>=0&&L("slash",m,I),O===21&&m.hits===1){tt(m,I,1e9,"exile");return}let k=1+_(m,I)*Un(m.rank[11],.09,.15,.26),K=m.atk*k*(O===23&&m.hits<=8?1.2:1);if(m.rank[2]===3&&p()<.3&&(K*=2),m.building===0&&(m.focus=m.last===I?Math.min(5,m.focus+1):0,m.last=I,K*=1+.3*m.focus),m.card===3&&m.hits%4===0&&(K*=2,m.hits===4&&(l[m.side].gold+=2**(m.star-1),L("cast",m,null,$r))),m.building===2){let nt=Le(at(m).filter(it=>it!==I&&_(m,it)<=3),it=>_(m,it));nt&&(L("shot",m,nt,gs),tt(m,nt,K*.8))}if(O===2&&m.hits<=3||O===22&&m.hits<=5||m.building===1){L("cast",I,null,O===22?_i:qi);for(let nt of A(m))nt!==I&&(O===22&&_(nt,I)<=3&&q(I,nt,2,!0),_(I,nt)<=1&&tt(m,nt,K*.8))}tt(m,I,K),O===0&&m.hits<=3&&q(m,I,2)}function Gt(m){if(m.hp<=0)return;if(f%10===0){if(m.cursed){let K=m.max*.09;L("hit",m,null,_i,Math.min(K,m.hp)),m.hp=Math.max(0,m.hp-K),m.hp||B(m,null,"curse")}m.poisons=m.poisons.filter(K=>f<=K.until);for(let K of m.poisons)tt(K.by,m,K.dmg,"burn")}if(!m.hp||m.stun>f)return;if(m.building===4){if(f%40===0){let K=Math.ceil(m.star/2);l[m.side].gold+=K,l[m.side].building+=K,L("cast",m,null,$r)}return}if(m.building===5){f%30===0&&z(m);return}if(!m.atk||(m.castTime&&m.card!==3&&(m.energy=Math.min(1,m.energy+1/m.castTime)),m.card===3&&(m.energy=m.hits%4/4),m.travel))return;if(m.swing){if(f>=m.swing.end){let{enemy:K,skill:nt}=m.swing;m.swing=null,nt?(m.energy=0,N(m,K),m.rank[9]&&p()<.5&&m.hp&&(m.repeat=f+3,m.ready=Math.max(m.ready,f+4))):Ut(m,K)}return}if(m.repeat&&f>=m.repeat){m.repeat=0,N(m,bt(m));return}let I=bt(m);if(m.target=I,!I)return;if(_(m,I)>m.range){pt(m,I);return}if(f<m.ready)return;let O=m.castTime>0&&m.energy>=.9999,k=O?4:Math.max(3,Math.round(10*m.period/ut(m,!0)));m.ready=f+k,V(m,O?"cast":"hit",Math.min(4,k)),m.swing={enemy:I,skill:O,end:f+2}}function Vt(m){let I=o[m],O=w(m),k=w(1-m),K={side:m,cell:m?2:37,color:_i};if(!O.length)return;if(I.ruler===5){let it=I.echo>=8?3:I.echo>=4?2:I.echo>=2?1:0;if(f===60-it*10){let At=Le(k,H=>_(K,H));if(At){let H=k.filter(ct=>_(At,ct)<=1).sort((ct,mt)=>_(At,ct)-_(At,mt));for(let ct of H.slice(0,Math.max(1,it)))L("shot",K,ct,_i),tt(K,ct,1e9,"echo")}}}if(I.ruler===7&&(f===50||f===150)){let it=Le(O,Yi);Rt(it,.55*it.max),it.aura=p()<.07?4:1+Math.floor(p()*3),l[m].shields++}if(I.ruler===9&&I.mark!=null&&!d[m]){let it=ja(m,I.mark);if(A(K).some(At=>At.cell===it)){d[m]=!0,K.cell=it,K.color=qi,L("cast",K,null,qi);let At=260+i*42+f*3;for(let H of A(K)){let ct=cn(H.cell)-cn(it),mt=yi(H.cell)-yi(it);Math.abs(Math.abs(ct)*.5-Math.abs(mt))<.1&&tt(K,H,At*(H.cell===it?2:1),"mark")}}}let nt=Un(a[m][4],50,40,30);if(nt&&f%nt===0){let it=Le(O.filter(At=>At.rank[4]),Yi);it&&(it.veil=f+16,L("cast",it,null,vc))}}function Ft(m){if(!m.mobile)return;if(m.rank[10]||e===4&&o[m.side].tile===ja(m.side,m.cell)){let O=Le(qr.filter(g),k=>(m.side?7-cn(k):cn(k))*3+Math.abs(yi(k)-yi(m.cell)));O!=null&&lt(m,O)}if(m.gear===3){let O=Le(at(m).filter(k=>k.mobile&&!S(k)),k=>-_(m,k));O&&(L("shot",m,O,$r),lt(O,Le(Ka[m.cell].filter(g),k=>Mi[k][O.cell])),J(O,30))}}let te=m=>h.some(I=>I.hp&&I.side===m&&(I.mobile||I.building===5)),Lt=m=>{for(let I=m.length-1;I>0;I--){let O=Math.floor(p()*(I+1)),k=m[I];m[I]=m[O],m[O]=k}return m};for(F();f<300&&te(0)&&te(1);){f++,f===1&&Lt(h.slice()).forEach(Ft);for(let I of h)I.travel&&f>=I.travel.end&&(u[I.cell]=null,I.cell=I.travel.to,I.travel=null);let m=p()<.5?0:1;Vt(m),Vt(1-m);for(let I of Lt(h.filter(O=>O.hp)))Gt(I);F()}let D=te(0)===te(1)?-1:+te(1),R=D===-1?[1,1]:[0,0];return D>=0&&(R[1-D]=1+w(D).length),{frames:c,winner:D,damage:R,stats:l,duration:f/10}}var ci=(n,t,e,i,s,r)=>({name:n,model:t,hp:e,desc:i,quest:s,goals:r}),Se=[ci("Ратмир","hero2",10,"После поражения возвращает в казну 4–8 ед. янтаря.","Потерять здоровье",[3,6,9]),ci("Эйрен","hero1",11,"Первые два слияния каждого раунда приносят ещё по 2 ед. янтаря.","Провести слияния",[2,6,12]),ci("Лисса","hero4",12,"+1 к роду «"+He[2].name+"». Каждый поверженный боец с вероятностью 40% приводит новобранца этого рода.","Принять новобранцев рода",[1,6,14]),ci("Белый Олень","boss9",7,"Со второго раунда даёт ещё одно место в отряде и по 1 ед. янтаря каждый раунд.","Выиграть раунды",[2,3,5]),ci("Торвин","hero5",10,"Строит башни 1, 2, 3 и 4★ в раундах 1, 3, 5 и 8. Предел отряда снижен до пяти.","Добивания и добыча башен",[1,5,15]),ci("Оракул","wardstone",10,"На 6-й секунде Эхо изгоняет врага. После 2, 4 и 8 добиваний срабатывает на секунду раньше и настигает до трёх целей.","Добить врагов Эхом",[2,4,8]),ci("Сайлас","hero0",10,"В начале похода дарит реликвию «"+hn[23].name+"». Передайте её своему лучшему стрелку.","Победить быстрее 10 секунд",[1,2,4]),ci("Адмирал Нокс","boss10",10,"На 5-й и 15-й секундах боя прикрывает раненого союзника волшебным щитом.","Защитить бойцов щитами",[2,5,9]),ci("Рейкорн","reikorn",10,"Маяк душ призывает бойцов и добавляет +1 к роду «"+He[3].name+"». Маяк можно перемещать.","Призвать бойцов",[3,15,35]),ci("Морвейн","hero3",9,"Отметьте клетку. Враг на ней вызывает перекрёстный удар силой 260 + 42 за раунд + 30 за секунду боя. В центре урон удваивается.","Сразить врагов меткой",[1,3,5]),ci("Ард Кальдер","boss11",10,"+1 к роду «"+He[0].name+"». За каждое поражение +12% к скорости движения и атак отряда.","Потерять здоровье",[3,6,9])],Be=(n,t)=>({name:n,desc:t}),Ze=[Be("Три искры","За первые три слияния получите ещё 1, 2 и 3 ед. янтаря."),Be("Древний завет","Впервые начав бой с особенностью I, II и III ступени, получите 1, 3 и 10 ед. янтаря."),Be("Янтарная биржа","Первые три продажи бойцов 2★ приносят ещё 2, 3 и 4 ед. янтаря."),Be("Дар оружейника","Каждый предводитель начинает со случайным предметом снаряжения."),Be("Соколиная тропа","В начале боя воин с отмеченной клетки прыгает в тыл врага. Клетка меняется каждый раунд."),Be("Старый форпост","Все получают случайную башню 2★. После первого боя её уже нельзя перенести."),Be("Лес перемен","Крайний справа резервист в новом раунде становится другим бойцом той же цены и звёздности."),Be("Последний рубеж","Последний боец в строю наносит двойной урон."),Be("Зов дружины","Начните с дополнительным воином за 3 ед. янтаря. После каждого выбывания оставшиеся получают нового воина этой цены на звезду выше."),Be("Гостеприимство","Первая покупка каждого раунда бесплатна."),Be("Сердце исполина","В бою воин с наименьшим здоровьем получает +100% здоровья и +50% урона."),Be("Торговый тракт","За каждого проданного бойца в начале следующего раунда получите 1 ед. янтаря."),Be("Лесной идол","Каждый получает идола с двумя случайными особенностями. Он занимает место в строю и отвлекает врагов."),Be("Союз родов","В конце каждого боя получите 1 ед. янтаря за каждую активную особенность."),Be("Первая гвардия","Первая покупка в каждом раунде даёт бойца с двумя звёздами."),Be("Клятва пленника","Первый поверженный боец соперника переходит в ваш отряд как копия 1★."),Be("Тайный обоз","Крайнее правое предложение скрыто. За него всегда просят 3 ед. янтаря."),Be("Цена огня","Боец с отмеченной клетки постепенно теряет здоровье и взрывается при гибели. Мощность зависит от запаса здоровья."),Be("Туманная завеса","В начале сражения отмеченная клетка на 5 секунд скрывает бойца от врагов."),Be("Зеркальный ручей","Каждый новый раунд даёт копию 1★ бойца из крайней правой ячейки резерва.")],xs=Bt.map((n,t)=>t),Gp=Bt.map(n=>n.cost===2?8:n.cost===3?6:4),eo=Array.from({length:25},(n,t)=>20+t),bc=eo.slice(0,20),Au=eo.slice(20),u_=["Ольха","Север","Ясень","Руна","Альма","Шип","Рысь","Филин","Тень","Буревестник","Кремень","Ночь"],bn=(n,t,e)=>Number.isInteger(n)&&n>=t&&n<=e,to=n=>n.players.filter(t=>t.hp>0),d_=n=>n.mod===4||n.mod===17||n.mod===18;function Wp(n){let t=n.rng=n.rng+1831565813>>>0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),(t^t>>>14)>>>0}var Kr=n=>Wp(n)/4294967296,Nn=(n,t)=>Math.floor(Kr(n)*t),Js=(n,t)=>t[Nn(n,t.length)];function Mc(n,t){for(let e=t.length-1;e>0;e--){let i=Nn(n,e+1);[t[e],t[i]]=[t[i],t[e]]}return t}function f_(n,t,e){let i=t.map(e),s=Kr(n)*i.reduce((r,o)=>r+o,0);for(let r=0;r<t.length;r++)if((s-=i[r])<0)return t[r];return t.at(-1)}function ui(n,t,e=1,i={}){return{uid:++n.uid,card:t,star:e,gear:null,stock:0,...i}}function xe(n,t){return bn(t,0,39)?n.field[t]:bn(t,40,44)?n.bench[t-40]:null}function Mn(n,t,e){t<40?n.field[t]=e:n.bench[t-40]=e}var jr=n=>n.field.reduce((t,e)=>t+ +(e!=null&&e.card!==-2),0),Ks=(n,t)=>Math.min(n.round+1,t.ruler===4?5:6)+(t.ruler===3&&n.round>1?1:0)+t.extra,bi=(n,t)=>n.mod===16&&t===2,vs=(n,t,e)=>!t.bought&&n.mod===9?0:bi(n,e)?3:Bt[t.shop[e]]?.cost??0,no=(n,t,e)=>!t.bought&&n.mod===14?2:1;function Zr(n){if(!n||n.card===-2)return 0;if(n.card===-1)return 1;let t=Bt[n.card];return(t.cost+(t.sale?1:0))*2**(n.star-1)-1}function wc(n,t){let e=Bt[t]?.range||1;return[...e<=1?[22,21,23,20,24,27,26,28]:e<=2?[27,26,28,25,29,32,31,33]:[32,36,38,30,34,37,35,39],...bc].find(s=>!n.field[s])}function $p(n,t){return!Bt[t].locked||n.unlocked.includes(t)}function Xp(n,t,e=!1){for(let r of t.shop)n.pool[r]++;t.shop=[];let i=new Set([...t.field,...t.bench].filter(Boolean).map(r=>r.card)),s=un(t);for(let r=0;r<3;r++){let o=xs.filter(l=>$p(t,l)&&n.pool[l]>0&&!t.shop.includes(l));if(!o.length){for(let l of xs)Bt[l].locked||n.pool[l]++;o=xs.filter(l=>!Bt[l].locked&&!t.shop.includes(l))}if(e&&r===0){let l=o.filter(c=>!i.has(c)&&Bt[c].cost<=4&&Bt[c].traits.some(h=>s[h]>0));l.length&&(o=l)}let a=f_(n,o,l=>{let c=Bt[l],h=n.round<=2?[1,1,.75,.48]:n.round<=4?[.85,1,1.1,.9]:[.7,.95,1.25,1.4];return n.pool[l]/Gp[l]*h[c.cost-2]*(i.has(l)?1.45:c.traits.some(u=>s[u]%2)?1.16:1)});n.pool[a]--,t.shop.push(a)}}function Eu(n,t){t?.stock&&(n.pool[t.card]+=t.stock)}function Jr(n,t){t.gear!=null&&(n.items.push(t.gear),t.gear=null)}function Tc(n,t){if(!(t.card<0||t.star>=4))return eo.find(e=>{let i=xe(n,e);return i&&i!==t&&i.card===t.card&&i.star===t.star})}function Cu(n,t,e,i){e.gear==null?e.gear=i.gear:Jr(t,i),e.stock+=i.stock,e.star++,t.merges++,t.roundMerges++,t.gold++,t.mergeIncome>0&&(t.mergeIncome--,t.gold++),t.ruler===1&&t.roundMerges<=2&&(t.gold+=2),n.mod===0&&t.merges<=3&&(t.gold+=t.merges)}function Ac(n,t){let e=new Map;for(let i of eo){let s=xe(t,i);if(!s||s.card<0||s.star>=4)continue;let r=s.card*8+s.star;if(e.has(r))return Cu(n,t,e.get(r),s),Mn(t,i,null),Ac(n,t);e.set(r,s)}}function Sc(n,t,e){let i=Tc(t,e);if(i!=null)Cu(n,t,xe(t,i),e),Ac(n,t);else{let s=Au.find(r=>!xe(t,r));s!=null?Mn(t,s,e):jr(t)<Ks(n,t)?Mn(t,wc(t,e.card),e):(t.gold+=Zr(e),t.overflow+=Zr(e))}}function Su(n,t,e,i){let r=[...e===4?[37,35,39,36,38]:e===5?[27,26,28,22,32]:[30,34,35,39,25,29],...bc].find(o=>!xe(t,o));r!=null&&Mn(t,r,ui(n,-2,i,{building:e,fixed:!1}))}function p_(n,t,e,i,s=!1){if(!bn(e,0,2))return"Такой карты нет.";if(i!=null&&!bn(i,20,44))return"Выберите клетку на своей половине или в запасе.";let r=vs(n,t,e),o=t.shop[e],a=no(n,t,e);if(r>t.gold)return"Не хватает янтаря.";let l=Au.find(f=>!xe(t,f)),c=n.phase==="deploy",h=c?Tc(t,{card:o,star:a}):null,u=jr(t)<Ks(n,t);if(!c&&i!=null&&i<40)return"Во время боя можно покупать только в резерв.";if(h==null){if(i==null&&(i=c&&u?wc(t,o):l),i==null)return"Запас полон. Продайте лишнего бойца.";let f=xe(t,i);if(i<40&&!f&&!u)return"Отряд полон. Замените бойца или отправьте его в запас.";if(f&&(i>=40||f.card===-2||l==null))return"Это место занято."}let d=ui(n,o,a,{stock:1});return t.gold-=r,t.bought++,h!=null?(Cu(n,t,xe(t,h),d),Ac(n,t)):(xe(t,i)&&Mn(t,l,xe(t,i)),Mn(t,i,d)),s||(t.shop.splice(e,1),Xp(n,t)),""}function qp(n,t,e,i){if(!bn(e,20,44)||!bn(i,20,44))return"Выберите место на своей стороне.";let s=xe(t,e),r=xe(t,i);return s?e===i?"":s.fixed||r?.fixed?"Башня уже закреплена.":s.card===-2&&i>=40||r?.card===-2&&e>=40?"Постройка должна остаться на поле.":e>=40&&i<40&&!r&&jr(t)>=Ks(n,t)?"Отряд полон. Перетащите на бойца для замены.":(Mn(t,i,s),Mn(t,e,r),""):"Здесь нет бойца."}function wu(n,t,e){let i=xe(t,e);return!i||e<20?"Выберите бойца.":i.card===-2?"Постройки не продаются.":e<40&&n.phase==="fight"?"Этот боец ещё сражается.":(t.gold+=Zr(i),n.mod===2&&i.star===2&&t.soldPairs<3&&(t.gold+=2+t.soldPairs++),n.mod===11&&t.trade++,Eu(n,i),Jr(t,i),Mn(t,e,null),"")}function Tu(n,t,e){let i=xe(n,e);if(!i||e<20||i.card<0)return"Выберите бойца для снаряжения.";if(t===null)return i.gear==null?"У бойца нет снаряжения.":(Jr(n,i),"");if(!bn(t,0,n.items.length-1))return"Нет такого предмета.";let s=n.items[t];return s>=8&&s<=19&&Bt[i.card].traits.includes(s-8)?"У этого бойца уже есть такая особенность.":(Jr(n,i),i.gear=n.items.splice(t,1)[0],"")}function Yr(n,t){return Js(n,xs.filter(e=>!Bt[e].locked&&Bt[e].cost===t))}function Yp(n){return[Nn(n,6),Nn(n,6)+6]}function m_(n,t){let e=t.stage,i=(h,u,d,f)=>({type:h,name:u,desc:d,value:f}),s=h=>i("item",hn[h].name,hn[h].desc,h),r=(h,u,d=!1)=>i("card",Bt[h].name+" "+u+"★",d?"Присоединится к отряду. Копии откроются в лавке до конца матча.":Bt[h].desc,{card:h,star:u,open:d}),o=()=>r(Js(n,xs.filter(h=>Bt[h].locked&&!t.unlocked.includes(h))),e+1,!0),c=[[()=>i("gold","Клад","Получите 3 ед. янтаря немедленно.",3),()=>i("income","Жила","Получайте по 1 ед. янтаря в течение 5 раундов.",5),()=>r(Yr(n,2),1),()=>s(Nn(n,8)),o],[()=>i("mergeIncome","Плавильня","Дополнительная единица янтаря за каждое из 10 следующих слияний.",10),()=>s(8+Nn(n,12)),()=>{let h=t.field.filter(v=>v?.card>=0&&Bt[v.card].cost<=3).map(v=>v.card),u=Kr(n)<.7?2:3,d=h.filter(v=>Bt[v].cost===u),f=d.length?Js(n,d):h.length?Js(n,h):Yr(n,u);return r(f,2)},()=>{let h=Yp(n);return i("idol","Идол союза",h.map(u=>He[u].name).join(" и ")+". Занимает место в отряде.",h)},o],[()=>i("extra","Пятое знамя","Дополнительное место на поле до конца матча.",1),()=>s(20+Nn(n,4)),()=>r(Yr(n,Js(n,[2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,4,4,4,5])),3),o]][e];return Mc(n,c).slice(0,2).map(h=>h())}function Ec(n,t){t.quest=[t.maxHp-t.hp,t.merges,t.recruits,t.wins,t.building,t.echo,t.quick,t.shields,t.summons,t.special,t.maxHp-t.hp][t.ruler],t.hp>0&&!t.choices&&t.stage<3&&t.quest>=Se[t.ruler].goals[t.stage]&&(t.choices=m_(n,t))}function g_(n,t,e){if(!bn(e,0,1)||!t.choices)return"Награда пока недоступна.";let{type:i,value:s,name:r}=t.choices[e];return i==="item"?t.items.push(s):i==="card"?(s.open&&!t.unlocked.includes(s.card)&&t.unlocked.push(s.card),Sc(n,t,ui(n,s.card,s.star))):i==="idol"?Sc(n,t,ui(n,-1,1,{traits:s})):i==="income"&&n.phase==="deploy"?(t.income+=s-1,t.gold++):t[i]+=s,t.stage++,t.rewardNames.push(r),t.choices=null,""}function js(n,t,e,i=!1){if(!bn(t,0,3)||!e||typeof e!="object")return"Неизвестный приказ.";let s=n.players[t],{type:r,slot:o,from:a,to:l}=e;if(!s||s.hp<=0||n.phase==="end")return"Ваш отряд больше не участвует.";if(n.phase==="deploy"&&r==="ready")return s.ready=!s.ready,"";if(n.phase==="deploy"&&s.ready)return"Сначала отмените готовность.";if(n.phase==="fight"&&r!=="buy"&&r!=="sell")return"Дождитесь следующей расстановки.";if(n.phase==="result"&&r!=="choice")return"Подождите начала раунда.";let c="";switch(r){case"buy":c=p_(n,s,o,l,i);break;case"move":c=qp(n,s,a,l);break;case"sell":c=wu(n,s,a);break;case"equip":c=o==null?"Выберите предмет.":Tu(s,o,l);break;case"unequip":c=Tu(s,null,a);break;case"choice":c=g_(n,s,o);break;case"mark":if(s.ruler!==9||!bn(l,0,39))return"Метка недоступна.";s.mark=l;break;default:return"Неизвестный приказ."}return!c&&!i&&Ec(n,s),c}function x_(n,t,e,i,s){let r=Se[e].hp;return{id:n,name:t,ruler:e,bot:i,hp:r,maxHp:r,place:0,levels:xs.map(o=>bn(s?.[o],1,6)?s[o]:1),gold:0,bought:0,soldPairs:0,trade:0,extra:0,income:0,mergeIncome:0,overflow:0,wins:0,losses:0,merges:0,roundMerges:0,stacks:0,echo:0,special:0,kills:0,quick:0,recruits:0,building:0,summons:0,shields:0,highest:0,field:Array(40).fill(null),bench:Array(5).fill(null),shop:[],unlocked:[],items:[],pending:[],reports:[],stage:0,quest:0,choices:null,rewardNames:[],tile:null,mark:e===9?17:null,ready:!1,last:null}}function Zp({seed:n=1,mod:t,humans:e=[{name:"Страж",ruler:0}],humanOnly:i=!1}={}){if(i&&(e.length<2||e.length>4||e.some(l=>!l)))throw RangeError("Требуется от 2 до 4 участников");let s=i?e.length:4,r={seed:n>>>0,rng:n>>>0,uid:0,round:0,mod:0,players:[],pairs:[],fights:[],phase:"result",pool:[...Gp]};r.mod=bn(t,0,19)?t:Nn(r,Ze.length),r.order=Mc(r,[0,1,2,3].slice(0,s));let o=Mc(r,Se.map((l,c)=>c).filter(l=>!e.some(c=>c?.ruler===l))),a=Mc(r,u_.filter(l=>!e.some(c=>c?.name===l)));for(let l=0;l<s;l++){let c=e[l],h=c?bn(c.ruler,0,10)?c.ruler:0:o.pop(),u=c?String(c.name||"Страж "+(l+1)).slice(0,24):a.pop(),d=x_(l,u,h,!c,c?.levels);r.players.push(d),h===6&&d.items.push(23),h===8&&Su(r,d,5,1),r.mod===3&&d.items.push(Nn(r,8)),r.mod===5&&Su(r,d,Nn(r,5),2),r.mod===12&&(d.bench[0]=ui(r,-1,1,{traits:Yp(r)}));let f=Yr(r,2);Mn(d,wc(d,f),ui(r,f)),r.mod===8&&Sc(r,d,ui(r,Yr(r,3)))}return Ru(r),r}function v_(n){let t=n.order.filter(e=>n.players[e].hp>0);if(t.length===4){let e=(n.round-1)%3+1;return[[t[0],t[e]],t.filter((i,s)=>s!==0&&s!==e)]}if(t.length===3){let e=t[(n.round-1)%3],i=t[n.round%3],s=t[(n.round+1)%3];return[[e,i],[s,i]]}return[t]}function y_(n,t){if(t.ready=!1,t.bought=0,t.roundMerges=0,t.overflow=0,t.gold+=5+(t.ruler===3&&n.round>1?1:0)+t.trade,t.trade=0,t.income>0&&(t.gold++,t.income--),d_(n)&&(t.tile=20+Nn(n,20)),t.ruler===4){let i=[1,3,5,8].indexOf(n.round)+1;i&&Su(n,t,Nn(n,5),i)}let e=t.bench[4];if(e?.card>=0&&n.round>1){if(n.mod===6){let i=xs.filter(s=>e.card!==s&&$p(t,s)&&Bt[e.card].cost===Bt[s].cost);Eu(n,e),e.stock=0,e.card=Js(n,i),Bt[e.card].traits.includes(e.gear-8)&&Jr(t,e)}n.mod===19&&t.pending.push(ui(n,e.card))}Ac(n,t);for(let i of t.pending)Sc(n,t,i);t.pending=[],t.shop.length||Xp(n,t,!0),Ec(n,t)}function Ru(n){if(n.phase==="result"){n.round++,n.phase="deploy",n.fights=[],n.pairs=v_(n);for(let t of to(n))y_(n,t);for(let t of to(n))t.bot&&Iu(n,t.id)}}function Jp(n,t,e){let i=xs.filter(o=>!Bt[o].locked&&Bt[o].traits[0]===2&&(e==null||Bt[o].cost===e)),s=ui(n,Js(n,i)),r=t.bench.indexOf(null);r!==-1?t.bench[r]=s:t.pending.push(s),t.recruits++}function Kp(n,t=!0){if(n.phase==="deploy"){n.phase="fight";for(let e of to(n)){e.ready=!1;for(let r of e.field)r?.card===-2&&r.building!==5&&(r.fixed=!0);let i=un(e),s=Math.min(3,Math.floor(Math.max(...i)/2));if(n.mod===1)for(;e.highest<s;)e.gold+=[1,3,10][e.highest++];for(let r=0;r<Math.min(3,Math.floor(i[2]/2));r++)Jp(n,e,2+r);Ec(n,e)}n.fights=n.pairs.map(([e,i])=>{let s=Wp(n);return{..._c(n.players[e],n.players[i],n.mod,n.round,s,t),seed:s}})}}function __(n,t,e,i){let s=e.stats[i],r=e.damage[i],o=e.winner===-1?null:e.winner===i;o?(t.wins++,e.duration<10&&t.quick++):o===!1&&t.losses++;let a=o===!1&&t.ruler===0?4+Nn(n,5):0,l=a+(s.gold||0)+(n.mod===13?un(t).filter(c=>c>=2).length:0);t.last={win:o,damage:r,gold:a,earned:l,overkill:Math.max(0,r-t.hp)},t.hp=Math.max(0,t.hp-r),t.gold+=l;for(let c of["kills","summons","shields","echo","building","special"])t[c]+=s[c]||0;if(t.stacks+=s.souls||0,t.hp>0){if(t.ruler===2)for(let c=0;c<s.kills;c++)Kr(n)<.4&&Jp(n,t);n.mod===15&&bn(s.first,0,Bt.length-1)&&t.pending.push(ui(n,s.first))}Ec(n,t)}function M_(n,t){for(let e of t.shop)n.pool[e]++;t.shop=[];for(let e of[...t.field,...t.bench])Eu(n,e);t.pending=[],t.choices=null}function jp(n){if(n.phase!=="fight")return;let t=to(n),e=new Set;n.pairs.forEach((o,a)=>o.forEach((l,c)=>{if(e.has(l)||n.players[l].out)return;e.add(l);let h=n.fights[a],u=n.players[l];__(n,u,h,c);let d=Object.values(h.stats[c].harm||{}).map(f=>({name:Bt[f.card]?.name||Zi[f.building]?.name||(f.card===-3?"Призванный боец":Se[u.ruler].name),model:f.model||Se[u.ruler].model,star:f.star||0,amount:Math.round(f.amount)})).sort((f,v)=>v.amount-f.amount);u.reports.push({round:n.round,enemy:o[1-c],duration:h.duration,damage:u.last.damage,win:u.last.win,phantom:a>0&&n.pairs[0].includes(o[1]),out:h.damage[1-c],side:d})}));let i=t.filter(o=>!o.hp).sort((o,a)=>a.last.overkill-o.last.overkill||o.wins-a.wins||n.order.indexOf(a.id)-n.order.indexOf(o.id)),s=t.length;for(let o of i)o.place=s--,M_(n,o);let r=to(n);if(n.phase=r.length<=1?"end":"result",r.length===1&&(r[0].place=1),n.mod===8&&n.phase==="result")for(let o=0;o<i.length;o++){let a=2+n.players.length-t.length+o;for(let l of r)l.pending.push(ui(n,Yr(n,3),a))}}var hi=n=>n.card<0?1.4:(1.3+Bt[n.card].cost*.72)*1.46**(n.star-1),Qa=n=>(Bt[n.card]?.range||1)>1;function Vp(n,t){let e=un({field:t,ruler:n.ruler}),i=t.filter(o=>!Qa(o)).length,s=e.reduce((o,a)=>o+(a>=2?1.38:0)+(a>=4?2:0)+(a>=6?3.5:0),0),r=t.length<2?0:i===0?-1.9:i===t.length?-.9:1;return t.reduce((o,a)=>o+hi(a),0)+s+r}function bu(n,t){let e=[];for(let u of eo){let d=xe(t,u);d&&d.card!==-2&&(Jr(t,d),e.push(d),Mn(t,u,null))}e.sort((u,d)=>hi(d)-hi(u));let i=e.splice(0,Ks(n,t)),s=Vp(t,i);for(let u=0;u<3;u++){let d=!1;for(let f=0;f<i.length;f++)for(let v=0;v<e.length;v++){let E=i[f];i[f]=e[v];let x=Vp(t,i);x>s+.08?(s=x,d=!0,e[v]=E):i[f]=E}if(!d)break}i.sort((u,d)=>hi(d)-hi(u));let r=n.players[n.pairs.find(u=>u.includes(t.id)).find(u=>u!==t.id)],o=un(r)[10]>=2,a=t.id%2===0,l=u=>a?u+4-2*(u%5):u,c=[22,20,24,26,28,21,23].map(l),h=(o?[26,28,32,31,33,30]:[31,38,34,35,27,30]).map(l);if(t.tile!=null){let u=i.filter(f=>!Qa(f)),d=n.mod===18&&i.find(Qa)||u[0]||i[0];d&&!t.field[t.tile]&&Mn(t,t.tile,d)}for(let u of i){if(t.tile!=null&&xe(t,t.tile)===u)continue;let f=(Qa(u)?h:c).find(v=>!xe(t,v));Mn(t,f??wc(t,u.card),u)}e.sort((u,d)=>hi(d)-hi(u));for(let u=0;u<e.length;u++)Mn(t,40+u,e[u]);if(n.mod===19||n.mod===6){let u=e.filter(f=>f.card>=0),d=n.mod===19?u[0]:u.at(-1);d&&qp(n,t,40+t.bench.indexOf(d),44)}t.items.sort((u,d)=>+(d>=8&&d<=19)-+(u>=8&&u<=19));for(let u=0;u<t.items.length;){let d=t.items[u],f=d>=8&&d<=19,v=[1,3,4,5,20].includes(d),E,x=-1/0;for(let p of bc){let b=t.field[p];if(!b||b.card<0||b.gear!=null||f&&Bt[b.card].traits.includes(d-8))continue;let T=hi(b)+(Qa(b)!==v?2:0);T>x&&(E=p,x=T)}(E==null||Tu(t,u,E))&&u++}if(t.ruler===9){let u=bc.filter(f=>r.field[f]?.card>=0),d=f=>Bt[r.field[f].card].hp*1.5**(r.field[f].star-1);u.sort((f,v)=>d(f)-d(v)),t.mark=u.length?39-u[0]:17}}function Hp(n,t){let e=s=>{switch(s.type){case"extra":return 10;case"item":return s.value>=20?8:s.value>=8&&un(t)[s.value-8]%2?7:4;case"card":return s.value.star*1.6+Bt[s.value.card].cost*.6+(Tc(t,s.value)!=null?2:0);case"income":return t.hp>=6?5:2;case"mergeIncome":return t.hp>=6?5:3;default:return 3}},i=e(t.choices[0])+Kr(n)>=e(t.choices[1])?0:1;js(n,t.id,{type:"choice",slot:i})}function Iu(n,t){let e=n.players[t];if(!(n.phase!=="deploy"||!e||e.hp<=0||e.ready)){bu(n,e);for(let i=0;i<9;i++){for(;e.choices;)Hp(n,e);let s=un(e),r=jr(e)<Ks(n,e),o=Au.filter(h=>xe(e,h)?.card>=0).sort((h,u)=>hi(xe(e,h))-hi(xe(e,u))),a=e.gold+o.reduce((h,u)=>h+Zr(xe(e,u)),0),l=null,c=-1/0;for(let h=0;h<3;h++){let u=vs(n,e,h);if(u>a)continue;let d=bi(n,h),f=d?-1:e.shop[h],v=no(n,e,h),E=!d&&Tc(e,{card:f,star:v})!=null,x=d?0:Bt[f].traits.reduce((A,y)=>A+(s[y]%2?1.8:0),0),p=d?3:Bt[f].cost,b=e.hp<=4,T=r||E||u===0||v===2||x>1.5;if(u>e.gold&&!(r||E||b&&T)||!T&&e.gold<u+3&&!b)continue;let w=p*.65-u*.26+x+(E?6:0)+(v-1)*3+(u>e.gold?-1.5:0)+Kr(n)*(1+e.id*.28);w>c&&(c=w,l={slot:h,cost:u,card:f,match:E})}if(!l||!r&&!l.match&&c<3.2&&e.gold<6&&e.hp>4)break;if(!r&&!l.match&&e.bench.every(Boolean)&&o.length){let h=o.shift();if(hi(xe(e,h))>4.5&&e.gold<6)break;wu(n,e,h)}for(let h of o){if(e.gold>=l.cost)break;l.match&&xe(e,h)?.card===l.card||wu(n,e,h)}if(js(n,t,{type:"buy",slot:l.slot}))break;bu(n,e)}for(;e.choices;)Hp(n,e);bu(n,e),e.ready=!0}}var Qp="wardens.conclave.v1",Cc=["Медь I","Медь II","Медь III","Серебро I","Серебро II","Серебро III","Золото I","Золото II","Золото III","Алмаз"],io=[0,100,250,450,700,950,1300,1800,2350,3e3],ta=n=>io.findLastIndex(t=>t<=n),Qs=n=>n===10?200:100,Pu=()=>{let n=new Date;return n.getFullYear()*12+n.getMonth()};function so(){let n;try{n=JSON.parse(localStorage.getItem(Qp))}catch{}return b_(n)}function b_(n){let t={name:"Страж",selected:0,open:[0,1],tokens:0,fame:0,best:0,crowns:0,games:0,podium:0,wins:0,marks:Array(29).fill(0),earned:[],history:[],season:Pu(),quality:"auto",musicVolume:24,sfxVolume:58,effects:!globalThis.matchMedia?.("(prefers-reduced-motion:reduce)").matches,music:!0,sound:!0,hints:!0,flat:!1};if(!n||!Array.isArray(n.marks)||!Array.isArray(n.open))return t;let e={...t,...n};return e.season!==Pu()&&(e.fame=Math.min(e.fame,1300),e.earned=e.earned.filter(i=>i<1300),e.season=Pu()),e}function Lu(n){try{return localStorage.setItem(Qp,JSON.stringify(n)),!0}catch{return!1}}var Qr=n=>n.marks.map(t=>1+Math.min(5,Math.floor(t/3))),Du=[50,100,150,200,250,350,450,550,700,800,950,1100,1250,1300,1450,1600,1800,2e3,2200,2350,2500,2700,2850,3e3],Uu=n=>n<1300?20:25;function tm(n,t,e,i,s,r=0,o=null,a=4,l=!0){let h=((a===2?[0,60,-30]:a===3?[0,75,0,-35]:[0,90,45,-20,-40])[t.place]||0)+r,u=n.fame,d=Qr(n),f=0,v=0;if(s){n.fame=Math.max(0,u+h),n.best=Math.max(n.best,n.fame),n.games++,n.wins+=+(t.place===1),n.podium+=+(t.place<=2),v=t.wins;for(let p of Du)if(n.fame>=p&&!n.earned.includes(p)){let b=Uu(p),T=Math.min(200-n.tokens,b);n.tokens+=T,f+=T,v+=b-T,n.earned.push(p)}n.crowns+=v;for(let p of new Set(t.field.filter(b=>b?.card>=0).map(b=>b.card)))n.marks[p]+=t.place<=2?2:1}let E=n.fame-u,x={ruler:t.ruler,place:t.place,diff:E,mod:e,round:i,rated:s,stamp:Date.now(),wins:t.wins,matchId:o,size:a};return n.history=[x,...n.history].slice(0,20),l&&Lu(n),{...x,tokens:f,crowns:v,ups:Qr(n).flatMap((p,b)=>p>d[b]?[b]:[])}}var em="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",nm=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),t=>em[t%em.length]).join("");var Si=/^https?:$/.test(location.protocol)&&location.pathname.startsWith("/circle/");function S_(n,t){if(typeof BroadcastChannel=="function")try{let s=new BroadcastChannel(n);return s.onmessage=r=>t(r.data),s}catch{}let e=window.localStorage;function i(s){if(s.key!==n||!s.newValue)return;let r;try{r=JSON.parse(s.newValue)}catch{return}t(r)}return window.addEventListener("storage",i),{postMessage(s){e.setItem(n,JSON.stringify(s)),e.removeItem(n)},close(){window.removeEventListener("storage",i)}}}var Rc=class{constructor(t,e,i){if(this.host=!t,this.code=t||nm(6),this.id=nm(10),this.receive=i,this.members=[{...e,id:this.id}],this.me=e,this.joined=this.host,this.last=Date.now(),this.active=!0,this.queue=Promise.resolve(),!Si)this.pipe=S_("wardens-circle-v1-"+this.code,s=>this.message(s)),this.connect();else{this.base="/room/"+this.code+"/"+this.id,this.downSince=this.last;let s=this.pipe=new EventSource(this.base);s.onopen=()=>{this.downSince=0,this.connect()},s.onmessage=r=>{let o;try{o=JSON.parse(r.data)}catch{return}this.message(o)},s.onerror=()=>{this.downSince||=Date.now(),s.readyState===EventSource.CLOSED&&this.finish("lost")}}this.tick=setInterval(()=>this.pulse(),1800)}pulse(){if(!this.active)return;let t=Date.now();if(this.downSince){t-this.downSince>10500&&this.finish("lost");return}if(!this.host){if(t-this.last>10500)return this.finish("lost");this.joined?this.post({type:"ping"},this.owner):this.connect();return}for(let e=this.members.length-1;e>0;e--){let i=this.members[e];!i.dropped&&t-i.last>10500&&this.drop(e)}this.post(this.playing?{type:"ping"}:{type:"lobby",members:this.members})}connect(){this.active&&(this.host?this.playing?this.receive("resync"):this.post({type:"lobby",members:this.members}):this.post({type:"join",member:this.me}))}post(t,e){if(!this.active||this.downSince)return;let i={...t,to:e,from:this.id};if(!Si){try{this.pipe.postMessage(i)}catch{queueMicrotask(()=>this.finish("lost"))}return}let s=JSON.stringify(i),r=t.type==="leave";this.queue=this.queue.then(async()=>{if(!this.active&&!r)return;let o=new AbortController,a=setTimeout(()=>o.abort(),10500);try{if(!(await fetch(this.base,{method:"POST",headers:{"Content-Type":"application/json"},body:s,keepalive:r,signal:o.signal})).ok)throw Error("offline")}finally{clearTimeout(a)}}).catch(()=>this.finish("lost"))}drop(t){let e=this.members[t];!e||e.dropped||(this.playing?(e.dropped=!0,this.post({type:"disconnected"},e.id),this.receive("drop",t)):(this.members.splice(t,1),this.post({type:"lobby",members:this.members}),this.receive("lobby")))}message(t){if(!(!this.active||!t||t.to&&t.to!==this.id||t.from===this.id)&&!(typeof t.from!="string"||!/^[A-Z2-9]{10}$/.test(t.from))){if(this.host){let e=this.members.findIndex(s=>s.id===t.from),i=this.members[e];if(i?.dropped){t.type==="join"&&this.post({type:"full"},t.from);return}if(i&&(i.last=Date.now()),t.type==="join"){if(!i&&(this.playing||this.members.length===4))return this.post({type:"full"},t.from);if(!i){let s=t.member;if(!s||typeof s.name!="string"||!Number.isInteger(s.ruler)||s.ruler<0||s.ruler>10)return;this.members.push({id:t.from,name:s.name.slice(0,14),ruler:s.ruler,paired:Si&&s.paired===!0,fame:Number.isSafeInteger(s.fame)?Math.max(0,Math.min(1e6,s.fame)):0,last:Date.now(),levels:Array(29).fill(1)})}this.post({type:"lobby",members:this.members},this.playing?t.from:void 0),this.receive(this.playing?"resync":"lobby");return}if(!i)return;t.type==="action"&&this.playing&&t.action&&typeof t.action=="object"&&this.receive("action",{id:e,action:t.action,round:t.round,phase:t.phase}),t.type==="leave"&&this.drop(e);return}if(!(this.owner&&t.from!==this.owner)){if(t.type==="full")return this.finish("full");if(t.type==="lobby"){let e=t.members;if(!Array.isArray(e)||e[0]?.id!==t.from||!e.some(i=>i?.id===this.id))return;this.owner=t.from,this.members=e,this.joined=!0,this.last=Date.now(),this.playing||this.receive("lobby");return}if(this.owner){if(this.last=Date.now(),t.type==="disconnected")return this.finish("lost");t.type==="state"&&(this.playing=!0,this.receive("state",t)),t.type==="notice"&&this.receive("notice",t.text),t.type==="leave"&&this.finish("leave")}}}}send(t,e,i=!1){if(!this.host||!this.active)return;this.playing=!0;let s=(t.fights||[]).map(({frames:r,...o})=>i?{...o,frames:r}:o);this.post({type:"state",state:{...t,fights:s},left:e,stamp:Date.now()})}finish(t){if(!this.active)return;let e=!t&&this.joined;e&&this.post({type:"leave"},this.owner),this.active=!1,clearInterval(this.tick),Si&&e?this.queue.finally(()=>this.pipe.close()):this.pipe.close(),t&&this.receive(t)}close(){this.finish()}};var ro="wardens.circle.access.v1",Ic="";function Pc(){try{return sessionStorage.getItem(ro)||localStorage.getItem(ro)||Ic}catch{return Ic}}function Nu(n="",t=!1){Ic=n;try{sessionStorage.removeItem(ro),(t||!n)&&localStorage.removeItem(ro),n&&(t?localStorage:sessionStorage).setItem(ro,n),Ic=""}catch{}}var im=location.origin==="https://zverevyou47-star.github.io";function Lc(n,t,e,i){let s=(im?"https://wardens-circle.ilyachet57.chatgpt.site":"")+"/api/"+n,r=Pc();return fetch(s,{method:"POST",headers:{"Content-Type":im?"text/plain;charset=UTF-8":"application/json"},cache:"no-store",credentials:"omit",redirect:"error",body:JSON.stringify({...t,session:r||void 0}),signal:e,keepalive:i})}async function sm(n,t){let e=new TextEncoder,i=n.normalize("NFC").trim().replace(/ +/g," ").toLowerCase(),s=await crypto.subtle.importKey("raw",e.encode(t),"PBKDF2",!1,["deriveBits"]),r=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:e.encode("wardens:login:v1:"+i),iterations:6e5},s,256);return Array.from(new Uint8Array(r),o=>o.toString(16).padStart(2,"0")).join("")}async function ys(n){let t=new AbortController,e=setTimeout(()=>t.abort(),12e3);try{let i=await Lc("account",n,t.signal,!0);if(!i.ok)throw Error("offline");return await i.json()}finally{clearTimeout(e)}}var om=["music","sound","flat","effects","hints","wasMusic","wasSound","quality","musicVolume","sfxVolume","selected"],rm=n=>Object.fromEntries(om.map(t=>[t,n[t]])),am=(n,t)=>{try{t?localStorage.setItem(n,JSON.stringify(t)):localStorage.removeItem(n)}catch{}},w_=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},Dc=class{constructor(t,e,i){this.p=t,this.changed=e,this.notice=i,this.loading=PACK.online,this.id=null,this.pending=[]}adopt(t){if(t.error)throw Error(t.error);let e=this.id;this.active=t.active||null,this.id=t.id||null,this.login=t.login||"",this.signed=!!t.signed,this.id!==e&&(this.key="circle.unsent."+this.id,this.pending=this.id?w_(this.key)||[]:[],this.rev=0),!this.pending.length&&(!this.id&&e&&Object.assign(this.p,so()),this.id&&t.rev>=this.rev&&(Object.assign(this.p,t.profile),this.rev=t.rev,this.last=rm(this.p)))}async refresh(){if(!(!PACK.online||this.busy)){if(this.pending.length)return this.flush();this.busy=!0;try{let t=Pc(),e=await ys({op:"read"});!this.pending.length&&Pc()===t&&(t&&!e.signed&&Nu(),this.adopt(e)),this.offline=!1}catch{this.offline=!0}finally{this.busy=!1,this.loading=!1,this.changed()}this.pending.length&&this.flush()}}async authenticate(t,e,i,s,r){if(this.busy||this.pending.length)return"Идёт синхронизация. Попробуйте через мгновение.";this.busy=!0;try{if(t!=="logout"&&(!e||!i))return"Введите логин и пароль.";if(t==="register"&&(i.length<8||!i.trim()))return"Придумайте пароль от 8 символов.";let o=t==="logout"?void 0:await sm(e,i),a=await ys({op:t,name:e,proof:o,guest:r});return a.error?a.error:t!=="logout"&&!(a.session&&a.id)?"Обновите страницу и повторите вход.":(Nu(a.session,s),this.adopt(a),this.offline=!1,this.changed(),"")}catch{return"Не удалось связаться с сервером. Повторите попытку."}finally{this.busy=!1,this.pending.length&&this.flush()}}async user(t,e,i){if(this.busy||this.pending.length)return this.notice("Идёт синхронизация. Повторите через мгновение."),!1;this.busy=!0;try{let s=await ys({op:t,name:e,id:this.id,guest:i});return s.error?(this.notice(s.error),!1):s.id?(this.adopt(s),this.offline=!1,this.changed(),!0):(this.notice("Войдите снова."),!1)}catch{return this.notice("Нет связи с сервером. Повторите попытку."),!1}finally{this.busy=!1}}save(){let t=rm(this.p),e={};for(let i of om)t[i]!==this.last?.[i]&&(e[i]=t[i]);this.last=t,Object.keys(e).length&&this.queue({op:"patch",values:e})}queue(t){this.pending.push({...t,id:this.id}),am(this.key,this.pending),this.flush()}async flush(){if(!(this.busy||!this.id||!this.pending.length)){this.busy=!0;try{for(;this.pending.length;){let t=await ys(this.pending[0]);if(t.error&&(this.notice(t.error,4e3),t.error.includes("Войдите")||t.error.includes("Аккаунт"))){this.adopt(await ys({op:"read"}));break}this.pending.shift(),am(this.key,this.pending.length?this.pending:null),this.pending.length||this.adopt(t.error?await ys({op:"read"}):t)}this.offline=!1}catch{this.offline||this.notice("Нет связи. Сохранение повторится автоматически.",3200),this.offline=!0}finally{this.busy=!1,this.changed(),this.pending.length&&setTimeout(()=>this.flush(),4500)}}}};function lm(n,t,e){let i=n.players[t],s=typeof structuredClone=="function"?structuredClone(i):JSON.parse(JSON.stringify(i)),r={...n,players:n.players.slice(),uid:n.uid??-1e5,pool:Array(29).fill(0)};r.players[t]=s;for(let o of e){if(s.blind)return{error:"Дождитесь открытия тайного обоза."};if(o.type==="ready"&&!s.ready&&s.choices)return{error:"Сначала выберите дар."};if(o.type==="buy"){if(s.shopPending)return{error:"Лавка обновляется…"};if(bi(n,o.slot)){let l=vs(n,s,o.slot);if(s.gold<l)return{error:"Не хватает янтаря."};if(s.ready)return{error:"Сначала отмените готовность."};s.blind=s.shopPending=!0;continue}}let a=js(r,t,o,!0);if(a)return{error:a};o.type==="buy"&&(s.shopPending=!0)}return delete r.pool,{state:r}}var Ou="wardens.queue.2",T_=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),n=>n.toString(16).padStart(2,"0")).join(""),Uc=()=>{try{let n=sessionStorage.getItem(Ou);return/^[a-f0-9]{48}$/.test(n)?n:null}catch{return null}};function Fu(n){try{n?sessionStorage.setItem(Ou,n):sessionStorage.removeItem(Ou)}catch{}}var Bu=(n,t,e=!1)=>Lc("circle",n,t,e),Nc=class{constructor(t){this.host=!1,this.online=!0,this.active=!0,this.emit=t,this.seq=0,this.buffer=[],this.revision=0,this.failures=0,this.game=null,this.waiting=!0,this.networkSlow=!1,this.members=[],this.elapsed=0,this.count=0,this.started=Date.now(),this.pending=null,this.timer=0,this.flight=0,this.aborter=null,this.cancelled=!1,this.focus=()=>{!document.hidden&&!this.aborter&&this.active&&this.send()},document.addEventListener("visibilitychange",this.focus),window.addEventListener("online",this.focus)}start(t,e,i){this.token=t==="resume"?Uc():T_(),this.first={cmd:t==="resume"?"sync":t,ruler:e.selected,name:e.name,code:i},this.resuming=t==="resume"||t==="transfer",this.private=["create","join"].includes(t),Fu(this.token),this.send()}pack(t,e,i){let[s,...r]=i;return{cmd:"order",action:s,after:r,round:t.round,phase:t.phase,bought:t.players[e].bought,seq:++this.seq}}order(t,e,i){if(!this.active||!this.playing||this.buffer.length>=8)return{error:"Ожидаем ответ сервера…"};let s=lm(t,e,[i]);return s.error||(this.pending?this.buffer.push(i):(this.pending=this.pack(t,e,[i]),this.emit("orders",!0),this.send())),s}launch(){!this.active||this.pending||(this.pending={cmd:"launch"},this.send())}cancel(){if(!(!this.active||this.cancelled)){if(this.resuming){this.close(!1),this.emit("closed");return}if(this.cancelled=!0,this.first&&this.aborter){this.withdraw=this.aborter,this.aborter=null,this.close(!1),this.emit("closed");return}this.first=null,this.pending={cmd:"cancel"},this.send()}}request(t){return{v:2,token:this.token,game:this.game,revision:this.revision,...t}}async send(){if(!this.active)return;clearTimeout(this.timer);let t=++this.flight;this.aborter?.abort();let e=this.aborter=new AbortController,i=setTimeout(()=>e.abort(),7800),s=performance.now(),r;try{let c=await Bu(this.request(this.pending||this.first||{cmd:"sync"}),e.signal);if(!c.ok)throw Error("offline");if(r=await c.json(),r.kind==="retry")throw Error("busy")}catch{if(!this.active||this.flight!==t)return;if(++this.failures===1&&this.emit("slow",!0),this.cancelled){this.close(),this.emit("closed");return}if(this.failures>=6&&!this.playing){this.close(),this.emit("error","Сервер недоступен. Проверьте соединение и повторите поиск.");return}this.timer=setTimeout(()=>this.send(),Math.min(4e3,400*2**this.failures));return}finally{clearTimeout(i),this.aborter===e&&(this.aborter=null),this.withdraw===e&&Bu(this.request({cmd:"leave"}),void 0,!0).catch(()=>{})}if(!this.active||this.flight!==t)return;this.failures&&this.emit("slow",!1);let o=this.pending;if(this.failures=0,this.pending=null,this.first=null,r.kind==="left"||r.kind==="error"||r.kind==="lost"){this.close(!1),r.kind==="left"?this.emit("closed"):this.emit("error",r.message||"Не удалось найти участников");return}if(this.resuming=!1,r.kind==="wait"){this.code=r.code||"",this.private=!!r.code,this.count=r.count,this.members=r.members,this.id=r.id,this.owner=r.id===0,this.wait=r.wait,this.startAt=Date.now()+(r.wait||0),this.elapsed=r.elapsed||0,Math.abs(Date.now()-this.started-this.elapsed*1e3)>1600&&(this.started=Date.now()-this.elapsed*1e3),this.emit("queue",this),this.timer=setTimeout(()=>this.send(),this.wait==null?1400:Math.min(1e3,this.wait+50));return}if(r.kind!=="match"){this.close(),this.emit("error","Проверьте соединение.");return}this.playing=!0,this.waiting=!1,this.private=!!r.private,this.id=r.id,this.game=r.game,this.revision=r.revision,this.seq=r.sequence;let a=r.state;if(a){this.phase=a.phase;let c=this.replayRound===a.round&&this.replays?.length;if(a.fights.length){if(!c){let h=a.players.map((u,d)=>({...u,...a.before?.[d]}));this.replays=a.fights.map((u,d)=>{let[f,v]=a.pairs[d];return _c(h[f],h[v],a.mod,a.round,u.seed).frames}),this.replayRound=a.round}a.fights.forEach((h,u)=>{h.frames=this.replays[u]})}else this.replays=null,this.replayRound=0}if(o?.cmd==="order"){let c=this.buffer.splice(0);if(c.length&&!r.error)if(!a||a.phase!==o.phase||a.round!==o.round||r.sequence!==o.seq||a.players[this.id].place)r.error="Расстановка завершена. Последние действия не приняты.";else{let h=lm(a,this.id,c);h.error?r.error=h.error:(this.pending=this.pack(a,this.id,c),r.state=h.state)}this.pending||this.emit("orders",!1)}if(r.left=Math.max(0,r.left-Math.min(.45,(performance.now()-s)/2e3)),this.emit("game",r),r.error&&this.emit("notice",r.error),this.phase==="end"){Fu(null),this.close(!1);return}if(!this.active)return;if(this.pending){this.send();return}let l=this.phase==="deploy"?890:2100;this.timer=setTimeout(()=>this.send(),Math.max(180,Math.min(l,r.left*1e3+60)))}close(t=!0){this.active&&(this.active=!1,this.aborter?.abort(),clearTimeout(this.timer),document.removeEventListener("visibilitychange",this.focus),window.removeEventListener("online",this.focus),Uc()===this.token&&Fu(null),t&&Bu(this.request({cmd:this.playing?"leave":"cancel"}),void 0,!0).catch(()=>{}))}};var pm=pg(dm(),1);function zu(n){let t=new URL(PACK.online?location.pathname:PACK.url+"/",PACK.online?location.href:PACK.url);return n&&t.searchParams.set("room",n),t.href}var fm="",ku="";function mm(n){let t=zu(n);if(fm===t)return ku;let e=(0,pm.default)(0,"M");e.addData(t,"Byte"),e.make();let i=e.getModuleCount(),s=i+8,r="";for(let o=0;o<i;o++)for(let a=0;a<i;){if(!e.isDark(o,a)){a++;continue}let l=a;do a++;while(a<i&&e.isDark(o,a));r+="M"+(l+4)+" "+(o+4)+"h"+(a-l)+"v1H"+(l+4)+"z"}return fm=t,ku='<svg class="scan" viewBox="0 0 '+s+" "+s+'" role="img" aria-label="QR-код для входа в комнату" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+r+'" fill="#07182b"/></svg>',ku}var gm={gear:"M10 2H14L15 5 18 6 21 5 23 9 20 11V14L22 16 20 20 17 19 15 20 14 23H10L9 20 6 19 4 20 2 17 4 14V10L1 8 3 5 6 6 9 5ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12Z",copy:"M3 16V3H15V6 M8 8H21V22H8Z M11 12H18 M11 16H17",ping:"M12 22S4 14 4 10A8 8 0 1 1 20 10Q20 14 12 22ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10Z",crest:"M12 1 4 5V13Q4 18 12 23Q20 18 20 13V5Z M12 4V19M8 16 12 12 16 16M8 10 12 6 16 10M2 3 6 1M22 3 18 1",bow:"M3 4Q18 3 20 21L3 4M3 21 21 3M16 3H21V8M4 17 7 20",frost:"M12 2V22M3 7 21 17M3 17 21 7M9 4 12 7 15 4M9 20 12 17 15 20M4 11 8 10 7 6M20 13 16 14 17 18M4 13 8 14 7 18M20 11 16 10 17 6",sword:"M3 21 9 15M4 12 12 20M7 14 17 3 22 2 21 7 10 17M4 18 6 20",dark:"M12 2Q20 10 20 14A8 8 0 0 1 4 14Q4 10 8 7L9 12Q14 9 12 2ZM12 13 9 17 12 21 15 17Z",song:"M9 17V5L21 2V14M9 9 21 6M9 17A3.5 3 0 1 1 2 17A3.5 3 0 1 1 9 17M21 14A3.5 3 0 1 1 14 14A3.5 3 0 1 1 21 14",hammer:"M4 19 13 10 16 13 7 22ZM7 6 11 2 22 13 18 17ZM4 8 9 3M17 20 24 13",heart:"M12 21 3 12C-1 6 6 0 12 7C18 0 25 6 21 12Z",target:"M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12 M12 1V7M23 12H17M12 23V17M1 12H7 M14 12A2 2 0 1 1 10 12A2 2 0 1 1 14 12",shield:"M12 2 21 5V11Q21 17 12 22Q3 17 3 11V5Z M12 6V17M7 10H17",trap:"M3 7 7 13 10 6 13 13 17 6 21 12M3 17 6 20H18L21 17M2 3H7M22 3H17",arrow:"M2 12H21M15 5 22 12 15 19M2 8 6 12 2 16M7 8 11 12 7 16",star:"M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9Z M4 4 6 6M20 4 18 6M4 20 6 18M20 20 18 18",bolt:"M13 1 4 14H11L10 23 21 9H14Z",tower:"M4 22H20M6 22 8 10 5 8V3H8V6H11V3H13V6H16V3H19V8L16 10 18 22M8 11H16M11 21V17Q12 15 13 17V21",coins:"M19 11A8 8 0 1 1 3 11A8 8 0 1 1 19 11M11 6 8 11 11 16 14 11ZM22 9Q24 21 11 22",crown:"M3 6 8 11 12 3 16 11 21 6 18 18H6ZM6 21H18",map:"M2 5 9 2 15 5 22 2V19L15 22 9 19 2 22ZM9 2V19M15 5V22",sound:"M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19",mute:"M3 9H7L12 4V20L7 15H3ZM16 10 22 16M22 10 16 16",expand:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",help:"M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12 M9 9A3 3 0 1 1 13 12Q12 12 12 14 M12 17V17.5",close:"M5 5 19 19M19 5 5 19",check:"M3 12 9 18 21 5",flask:"M8 3H16M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M7 15H17",bomb:"M15 9 17 6 14 4 11 7A7.5 7.5 0 1 0 15 9M16 5Q16 1 20 3M21 6 22 8M7 11 6 13",team:"M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8 M5 21V19Q5 14 12 14Q19 14 19 19V21M3 6Q7 7 4 12M1 19Q1 15 4 15M21 6Q17 7 20 12M23 19Q23 15 20 15",gate:"M3 20V4H14V7M14 17V20H3M10 12H22M18 8 22 12 18 16",tree:"M12 1 5 10 9 10 3 18H21L15 10H19ZM12 18V23",wave:"M1 9Q4 13 8 9T16 9T24 9M1 15Q4 19 8 15T16 15T24 15",eye:"M2 12Q12 -2 22 12Q12 26 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12"},re=(n,t=22)=>'<svg width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(gm[n]||gm.star)+'"/></svg>';var vm='<svg viewBox="0 0 40 40" width="32" height="32" fill="currentColor" aria-hidden="true"><g id="blade"><path d="M3 3l8 2 17 18-4 4L6 10Zm4.5 4 17.7 18 1.4-1.6Z" fill-rule="evenodd"/><path d="m22 30 9-9 3 2-4 4 7 6-4 4-6-7-3 3Z"/></g><use href="#blade" transform="translate(40 0) scale(-1 1)"/></svg>',A_={К:"M1 0H30L26 5L24 40L28 38L51 7L48 0H73L63 7L36 42L67 86L76 93H50L24 53L25 86L31 93H1L7 86L8 7Z",Р:"M2 0H41C79 0 84 54 40 57L24 58L25 86L32 93H1L7 86L8 7ZM25 8L24 50H34Q53 50 53 29Q53 8 34 8Z",У:"M0 0H31L27 6L46 49L63 6L58 0H81L74 7L42 77C35 95 26 98 11 92L8 71L15 79Q27 90 37 65L7 7Z",Г:"M1 0H67L65 23L55 9L25 8L26 86L33 93H1L7 86L8 6Z",З:"M5 6C25-6 63-4 63 21Q63 37 44 43C78 48 78 90 39 94Q20 97 3 88L1 64C13 94 48 94 48 68Q48 50 20 48L19 40Q44 39 44 22C44 2 18 1 5 26Z",Н:"M1 0H31L25 6L24 39H60L59 6L53 0H83L77 6L76 86L83 93H53L59 86L60 49H24L25 86L31 93H1L7 86L8 6Z",А:"M0 93L8 85L41-4L47 1L80 86L88 93H55L61 86L54 66H26L19 86L24 93ZM29 57H51L40 25Z",М:"M0 93L7 85L11 7L5 0H32L56 61L79 0H106L100 7L104 86L111 93H80L86 85L83 17L52 95L48 90L19 18L17 86L24 93Z",Ё:"M1 0H67L68 22L57 9L25 8L24 39H48L55 32V55L48 48H24L25 85L58 83L71 67L67 93H1L7 86L8 6ZM17-15L24-22L31-15L24-8ZM40-15L47-22L54-15L47-8Z"},xm={К:76,Р:72,У:81,Г:68,З:69,Н:84,А:88,М:111,Ё:72},Fc=(n,t,e)=>{let i=Array.from(n).reduce((r,o)=>r+xm[o]+3,-3),s=0;return`<g transform="translate(${(568-i*e)/2} ${t}) scale(${e})">${Array.from(n,r=>{let o=s;return s+=xm[r]+3,`<path transform="translate(${o})" d="${A_[r]}"/>`}).join("")}</g>`},ym=`<svg class="wordmark" viewBox="0 0 568 233" fill-rule="evenodd" aria-hidden="true">
 <defs>
 <linearGradient id="moonstone" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fffdea"/><stop offset=".46" stop-color="#fff2d6"/><stop offset=".52" stop-color="#f8dfa3"/><stop offset="1" stop-color="#ffefc7"/></linearGradient>
 <linearGradient id="goldleaf" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffecb3"/><stop offset=".33" stop-color="#ffda88"/><stop offset=".56" stop-color="#edb65f"/><stop offset=".85" stop-color="#ffda84"/><stop offset="1" stop-color="#e99636"/></linearGradient>
 <g id="letters">${Fc("КРУГ",9,1.03)}${Fc("ЗНАМЁН",133,1.02)}</g>
 <path id="wing" d="M4 62L84 59L91 53L99 61L91 69L83 63ZM49 71L78 70L92 78L108 62L92 46L80 52L50 51L89 47L92 43L113 62L92 81L77 73Z"/>
 </defs>
 <g fill="#e1ac59"><use href="#wing"/><use href="#wing" transform="translate(568 0) scale(-1 1)"/></g>
 <use href="#letters" transform="translate(0 5)" fill="#52301d" stroke="#351909" stroke-width="3"/>
 <use href="#letters" transform="translate(0 3)" fill="#ae6722" stroke="#93502a" stroke-width="2"/>
 <g stroke="#ffeda9" stroke-width=".92" fill="url(#moonstone)">${Fc("КРУГ",9,1.03)}</g>
 <g stroke="#ffebae" stroke-width="1" fill="url(#goldleaf)">${Fc("ЗНАМЁН",133,1.02)}</g>
 </svg>`,Vu=`<svg class="sigil" viewBox="0 0 500 500" fill="none" stroke="currentColor" aria-hidden="true">
 <circle cx="250" cy="250" r="220" stroke-width=".65"/><circle cx="250" cy="250" r="214" stroke-dasharray="2 7"/>
 <circle cx="250" cy="250" r="200"/><circle cx="250" cy="250" r="196" opacity=".6" stroke-width=".6"/>
 ${Array.from({length:12},(n,t)=>`<g transform="rotate(${t*30} 250 250)"><path d="M250 6L260 40L250 55L240 40Z"/><path d="M250 22L254 39L250 45L246 39Z" fill="currentColor"/></g>`).join("")}</svg>`;var Je=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Fn=(n,t="")=>`<i class="art p-${n} ${t}"></i>`,Gu=["hammer","crest","coins","dark","tree","bolt","sword","shield","bow","star","eye","bomb"],Wu=["#ff9b59","#7cdafa","#f8c253","#c49cf5","#aade82","#6fc6ff","#ff836f","#7cdacd","#e0e968","#cda7fd","#ec91be","#ffb984"],na=n=>n>=8&&n<20?Gu[n-8]:["arrow","shield","hammer","trap","flask","heart","sword","dark"][n]||["crest","sword","wave","bow"][n-20]||"star",oo=n=>"★".repeat(n),ao='<svg viewBox="0 0 24 28" class="amber" aria-hidden="true"><path fill="#dc821a" stroke="#ffda77" stroke-width="1.5" d="M12 1L21 8 20 20 12 27 3 21 2 9Z"/><path fill="#fff3a8" d="M12 2L8 10 3 9Z"/><path fill="#ffb623" d="M12 2L17 10H8Z"/><path fill="#fff9b0" d="M8 10H17L12 21Z"/><path fill="#9d4713" d="M20 20L12 26 17 10Z"/></svg>',ea=(n,t=!0)=>`<span class="trait" style="--d:${Wu[n]}">${re(Gu[n],15)}${t?He[n].name:""}</span>`,gt=(n,t,e="",i=e,s="")=>`<button data-a="${n}" class="${s} ${e?"":"ico"}" title="${Je(i||e)}" aria-label="${Je(i||e)}">${t?re(t,19):""}${e?`<span>${e}</span>`:""}</button>`,Bc='<svg viewBox="0 0 58 66" width="50" height="58" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 11 29 3 53 11V33Q53 49 29 63Q5 49 5 33ZM10 15 29 9 48 15V33Q48 45 29 57Q10 45 10 33Z"/><path fill="currentColor" stroke="none" d="M29 12 16 31 25 27 14 43 27 37 29 53 31 37 44 43 33 27 42 31Z"/></svg>';var E_=n=>gt("audio",n.sound||n.music?"sound":"mute","",n.sound||n.music?"Выключить звук":"Включить звук")+gt("settings","gear","","Настройки")+(document.fullscreenEnabled&&document.documentElement.requestFullscreen?gt("fullscreen","expand","","На весь экран"):""),ia=n=>`<b class="hp">${re("heart",15)} ${n}</b>`,wi=(n,t="")=>Fn(Se[n].model,"portrait "+t),_m=n=>String(n).slice(0,14);function Mm(n,t){let e=ta(n.fame),i=io[e+1];return`<header class="mast">
 <button class="identity" data-a="profile" aria-label="Ваш профиль">${Bc}
 <span><b>${PACK.online&&!t?.id?t?.signed?"Профиль":"Войти":Je(n.name)}</b><small>${t?.id?'<i class="connected"></i>':""}${Cc[e]} &nbsp; ${re("star",13)} ${n.fame}</small></span></button>
 <div class="tools">${gt("guide","help","Как играть")}${E_(n)}</div></header>
 <section class="lure">
  <div class="overline"><i></i>Стражи рубежа<i></i></div>
  <h1 aria-label="Круг знамён">${ym}</h1>
  <div class="launch">
    <button data-a="${t?.active?"transfer":"find"}" class="find" aria-label="${t?.active?"Продолжить матч":"Найти игру"}">${vm}<span><b>${t?.active?"Продолжить":"Найти игру"}</b><small>${t?.active?"Матч на другом устройстве":"Онлайн · 4 игрока"}</small></span></button>
  </div>
  <div class="modes">${gt("room","team","С друзьями")}${gt("play","shield","С ботами","Турнир с тремя ботами")}</div>
  <button data-a="practice" class="practice">${re("target",18)} Тренировка</button>
 </section>
 <div class="showman">${Vu}<canvas id="figure"></canvas><div id="still"></div></div>
 <section id="chair"></section>
 <footer class="homeline">
  <div class="docket">${gt("ranking:0","crown","Рейтинг","Общий рейтинг игроков","ladderButton")}${gt("road","star","Путь славы","Награды и лиги")}${gt("book","map","Летопись","Бойцы, кланы и предметы")}</div>
  <div class="rail"></div>
  <button class="seals" data-a="rulers">${re("crown",19)}<span>Предводители</span> <b>${n.open.length} / ${Se.length}</b><i></i>${re("star",16)} ${n.tokens}</button>
 </footer>`}var C_=["После поражения даёт 4–8 ед. янтаря.","Первые два слияния в раунде дают по 2 ед. янтаря.","Вольница +1. Шанс найма за добивание — 40%.","Со 2-го раунда даёт +1 место и по 1 ед. янтаря.","Строит и улучшает башни. В отряде до 5 бойцов.","Эхо изгоняет врага на 6-й секунде боя.","Дарит реликвию «Коготь сокола» в начале матча.","На 5-й и 15-й секундах даёт раненому бойцу щит.","Прах +1. Маяк душ призывает бойцов.","Бьёт по метке. В центре метки урон удвоен.","Кузня +1. Каждое поражение ускоряет отряд на 12%."];function bm(n){let t=n.selected,e=Se[t],i=n.open[(n.open.indexOf(t)+1)%n.open.length];return`<div class="heroName"><div class="nameRule"><i></i>Предводитель<i></i></div>
 <button data-a="rulers" title="${Je(e.desc)}" class="change"><b>${e.name} ${ia(e.hp)}</b><span>${C_[t]}</span></button>
 </div><button class="switch" data-a="next" title="Сменить предводителя" aria-label="Сменить предводителя">${wi(i)}${re("team",16)}</button>`}var Sm=(n,t)=>`<i class="meter"><u style="width:${Math.min(100,n/Math.max(1,t)*100)}%"></u></i>`;function we(n,t,e="close"){return`<header class="pophead"><h2>${n}</h2>${e?gt(e,"close","","Закрыть"):""}</header><div class="popbody">${t}</div>`}function wm(){return we("Первый поход",`<div class="tutorial"><div class="demomatch">${Fn(Bt[0].model)}<b>+</b>${Fn(Bt[0].model)}${re("arrow",25)}<div>${Fn(Bt[0].model)}<b>★★</b></div></div>
 <h3>Последнее знамя</h3><p>Для сетевой партии нажмите «Найти игру». В общем поиске нужны ровно четыре игрока. С друзьями можно играть вдвоём, втроём или вчетвером. В сетевом матче участвуют только люди. Все бойцы начинают с первого уровня. В каждой паре войска сражаются сами. За поражение предводитель теряет 1 здоровье и ещё по 1 за каждого уцелевшего бойца врага. При ничьей оба теряют 1 здоровье. При нуле вы выбываете. Когда остаётся трое, один играет с копией отряда соперника. Этот бой засчитывается только ему. В общем поиске за первые два места дают славу и очки рейтинга. В комнате друзей рейтинг не меняется.</p>
 <h3>1. Нанимайте за янтарь ${ao}</h3><p>Нажмите карту или перетащите её на свою половину. Наведите курсор на бойца или нажмите значок «i» на телефоне. Вы увидите клан, класс и навык. После покупки вся тройка сменится. За раунд вы получаете 5 янтаря. Неизрасходованное остаётся. У всех общий запас копий. Лимит отряда растёт по раундам от 2 до 6. В резерве всегда 5 мест.</p>
 <h3>2. Соединяйте пары</h3><p>Два одинаковых бойца одного ранга автоматически дают следующую звезду и 1 янтарь. Всего четыре звезды. Разные бойцы с общим знаком включают бонусы за 2, 4 и 6. Резерв в расчёт не входит.</p>
 <h3>3. Защитите тыл</h3><p>Ставьте крепких бойцов ближе к середине, а стрелков позади. Переносите фигуры пальцем или выберите бойца и укажите клетку. Чтобы продать, выберите его и нажмите «Продать» либо перетащите в лавку.</p>
 <h3>4. Заберите награду</h3><p>Выполняйте задание предводителя. На каждом из трёх этапов выбирайте один из двух даров. Перетащите снаряжение на бойца. Поменять предмет можно во время расстановки.</p>
 <h3>5. Начните бой</h3><p>Нажмите «К бою» или дождитесь отсчёта. В сражении доступна торговля из резерва. Новые пары сольются перед следующей расстановкой. Переключайтесь между полями через портреты. В тренировке доступны все предводители и условия без ограничения времени на расстановку.</p>
 <p class="muted">1, 2, 3 — покупка · Пробел — готовность · P — пауза в одиночной игре · Esc — назад</p></div>${gt("close","check","Понятно","Понятно","gold wide")}`)}function Tm(n){return we("Совет предводителей",`<div class="spread"><p>Все доступны в тренировке.</p><b class="token">${re("star",17)} ${n.tokens} / 200</b></div>
 <div class="roster">${Se.map((t,e)=>`<button class="rpick ${n.selected===e?"current":""}" data-a="ruler:${e}">${wi(e)}<div><strong>${t.name}</strong> ${ia(t.hp)}<p>${t.desc}</p><small>${n.open.includes(e)?e===n.selected?"Выбран":"Выбрать":Qs(e)+" печатей"}</small></div></button>`).join("")}</div>`)}function Am(n,t){let e=Se[t],i=n.open.includes(t);return we(e.name,`<div class="feature">${wi(t)}<div>${ia(e.hp)}<p>${e.desc}</p></div></div><h3>Задание</h3><p>${e.quest} · ${e.goals.join(" / ")}</p>
 ${i?gt("pick:"+t,"check","Выбрать предводителя","","gold wide"):gt("unlock:"+t,"star","Открыть за "+Qs(t)+" печатей","","gold wide")}
 ${i?"":gt("trainR:"+t,"target","Проверить в тренировке","","wide")}`,"rulers")}function $u(n,t=n.selected){let e=(i,s,r,o)=>`<label class="form">${s}<select id="${i}">${r.map((a,l)=>`<option value="${l}" ${o===l?"selected":""}>${a.name}</option>`).join("")}</select></label>`;return we("Тренировка",`<p>Без рейтинга и таймера расстановки. Можно попробовать любого предводителя и любое условие.</p>${e("practiceR","Предводитель",Se,t)}<p id="practiceRD">${Se[t].desc}</p>${e("practiceM","Правило матча",Ze,3)}<p id="practiceMD">${Ze[3].desc}</p>${gt("train","sword","Начать тренировку","","gold wide")}`)}function Xu(n,t=!1){let e=n.fame||n.games||n.history.length||n.open.length>2||n.tokens;return we("Профиль игрока",`<div class="authTabs">${gt("login","","Вход","",t?"":"chosen")}${gt("signup","","Регистрация","",t?"chosen":"")}</div>
 <form id="credentials" data-mode="${t?"register":"login"}" method="post">
 <label class="form">Логин<input required name="username" id="loginName" maxlength="14" minlength="2" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${t?"Придумайте логин":"Ваш логин"}"></label>
 ${t?"<small>От 2 до 14 символов. Это имя увидят соперники.</small>":""}
 <label class="form">Пароль<span class="passLine"><input required type="password" name="password" id="loginPassword" maxlength="128" minlength="8" autocomplete="${t?"new-password":"current-password"}" placeholder="${t?"От 8 символов":"Ваш пароль"}"><button type="button" aria-label="Показать пароль" data-a="showPass">${re("eye",21)}</button></span></label>
 ${t&&e?`<label class="importGuest"><input id="importGuest" type="checkbox" checked><span>Перенести прогресс этого браузера<small>Слава ${n.fame} · Матчи ${n.games}</small></span></label>`:""}
 <label class="remember"><input id="rememberMe" type="checkbox">Запомнить на 30 дней</label>
 <div role="alert" id="authError"></div>
 <button class="gold wide" type="submit" id="authSubmit">${re("check",18)}<span>${t?"Создать аккаунт":"Войти"}</span></button>
 </form>
 <p class="authTip">${t?"Сохраните логин и пароль. Восстановление по почте пока недоступно.":"На телефоне и компьютере используйте один логин и пароль."}</p>
 ${gt("guestProfile","team","Профиль гостя","","wide guestLink")}`)}function Em(n,t){let e=`<div class="rankSummary">${re("crown",30)}<div><strong>${n.mine?"Ваше место · "+n.mine.pos:"Общий зачёт"}</strong><small>${n.mine?"Очки · "+n.mine.score+"   /   Игры · "+n.mine.games:"Игроков · "+n.total}</small></div>${gt("ranking:"+t,"wave","Обновить")}</div>`,i=s=>`<div class="rankRow ${s.mine?"mine":""} ${s.pos<4?"medal place"+s.pos:""}"><b>${s.pos}</b><span>${Je(s.name)}${s.mine?" · вы":""}</span><span>${s.games}</span><span>${s.wins}</span><b>${s.score}</b></div>`;return we("Рейтинг игроков",e+`<p>Старт — 1 000 очков. За места с первого по четвёртое начисляется +90, +45, −20 и −40. В зачёт идут только матчи из общего поиска.</p>
 ${n.total?`<div class="rankRow titles"><span>№</span><span>Игрок</span><span>Игр</span><span>Побед</span><span>Очки</span></div>${n.items.map(i).join("")}${n.mine&&!n.items.some(s=>s.mine)?i(n.mine):""}`:'<p class="noRanks">Пока нет зарегистрированных игроков. Создайте профиль, чтобы попасть в таблицу.</p>'}
 <div class="rankingPages">${t?gt("ranking:"+(t-1),"","Назад"):""}${(t+1)*25<n.total?gt("ranking:"+(t+1),"","Дальше"):""}</div>
 ${n.mine?"":gt("profile","team","Мой профиль","","wide gold")}`)}function qu(n,t){let e=PACK.online?t?.id?`<div class="accountIntro">${Bc}<div><strong>Логин · ${Je(t.login||n.name)}</strong><small>${t.pending.length?"Сохранение…":t.offline?"Нет связи":"Прогресс синхронизирован"}</small></div></div>${gt("ranking:0","crown","Место в рейтинге","","wide")}${gt("logout","","Выйти из аккаунта","","wide guestLink")}`:`${gt("login","team","Войти","","wide gold")}<h3>Гость на этом устройстве</h3>`:`<a class="accountLink gold" href="${PACK.url}/?account=login">Открыть сетевой профиль</a>`;return we("Путь стража",`${e}<label class="form">Имя в игре<input id="nickname" value="${Je(n.name)}" maxlength="14" autocomplete="off"></label>${gt("saveName","check","Сохранить имя","","wide")}
 <div class="numbers">${[["Матчей",n.games],["В двойке",n.podium],["Побед",n.wins],["Корон",n.crowns],["Рекорд",n.best],["Печатей",n.tokens]].map(([i,s])=>`<div><strong>${s}</strong>${i}</div>`).join("")}</div>
 <h3>Последние матчи</h3>${n.history.length?n.history.map(i=>`<div class="history">${wi(i.ruler)}<div><b>${Se[i.ruler].name} · ${i.place}-е место</b><small>${Ze[i.mod].name} · ${i.round} раунд.</small></div><b>${i.rated?(i.diff>0?"+":"")+i.diff+" ✦":"Без рейтинга"}</b></div>`).join(""):"<p>Здесь появятся итоги первых сражений.</p>"}`)}function Cm(n){return we("Путь славы",`<div class="numbers">${[Cc[ta(n.fame)],n.fame+" ✦",n.tokens+" / 200"].map((t,e)=>`<div><strong>${t}</strong>${["Лига","Слава","Печати"][e]}</div>`).join("")}</div>
 <p>Дружеские матчи и тренировка не меняют славу. За места в турнире на четверых начисляется +90 / +45 / −20 / −40 славы. Общий рейтинг учитывает только партии через «Найти игру». Печати за пройденные рубежи поступают автоматически. Потратьте их на предводителей, пока излишки не превратились в короны.</p>
 <p>Каждый месяц слава выше 1 300 снижается до этой отметки, награды верхней части пути обновляются. Прогресс хранится в браузере.</p>
 ${gt("rulers","crown","Совет предводителей","","wide")}<h3>Лиги и условия</h3>
 ${Cc.map((t,e)=>`<div class="milestone ${n.fame>=io[e]?"achieved":""}"><b>${io[e]} ✦ &nbsp; ${t}</b><small>${Ze[e*2].name} · ${Ze[e*2+1].name}</small></div>`).join("")}
 <h3>Награды пути</h3><div class="milestones">${Du.map(t=>`<div class="milestone ${n.earned.includes(t)?"achieved":""}"><b>${t} ✦</b><small>${n.earned.includes(t)?"Получено":"+"+Uu(t)+" печ."}</small></div>`).join("")}</div>`)}function Rm(n,t,e,i=!1){let s=(a,l)=>gt("toggle:"+a,n[a]?"check":"close",l+" · "+(n[a]?"Вкл":"Выкл"),"","wide "+(n[a]?"current":"")),r=(a,l,c)=>`<div class="level">${gt("toggle:"+a,n[a]&&n[c]?"sound":"mute","",l)}
 <label><span>${l}<output id="${c}">${n[a]?n[c]+"%":"Выкл"}</output></span>
 <input type="range" data-volume="${c}" data-sound="${a}" aria-label="${l}" value="${n[c]}" min="0" max="100" step="1"></label></div>`,o=`<label class="form">Графика<select id="quality">${[["auto","Авто · подстроить под устройство"],["high","Высокая · 3D"],["low","Экономная · 3D"],["flat","Двумерное поле · 2D"]].map(([a,l])=>`<option value="${a}" ${(n.flat?"flat":n.quality)===a?"selected":""}>${l}</option>`).join("")}</select></label>`;return we(t?e?"Настройки · игра продолжается":"Пауза":"Настройки",r("music","Музыка","musicVolume")+r("sound","Звуки игры","sfxVolume")+o+'<div class="twoPrefs">'+s("effects","Эффекты")+s("hints","Подсказки")+"</div>"+gt("guide","help","Как играть","","wide")+(document.fullscreenEnabled&&document.documentElement.requestFullscreen?gt("fullscreen","expand","На весь экран","","wide"):"")+(i?gt("log","wave","Разбор боёв","","wide"):"")+(t?gt("book","map","Летопись","","wide")+gt("quit","gate","Покинуть турнир","","wide danger"):"")+gt("close","check",t?"Продолжить":"Готово","","wide gold"))}var Yu=["Вызов","Сквозная стрела","Шаг во тьму","Ловкие руки","Холодный расчёт","Игольчатая броня","Удар обухом","Падение кометы","Ядовитая склянка","Пляска топора","Зов горна","Цепная молния","Ледяной прыжок","Огненный залп","Снежные перья","Мёртвая хватка","Каменный панцирь","Поднять знамя","Свет родника","Сотрясение","Зов теней","Грозовой прыжок","Двойной залп","Полярное сияние","Жалящий рой","Живые корни","Благовест","Закалка","Цветение"],Hu=n=>String(n).replace(".",","),Im=n=>n<6?"Клан":"Класс",Pm=(n,t=1,e=1)=>{let i=Bt[n],s=yc(n,t,e);return`<strong>${i.name}</strong> <b class="token">${oo(t)} · ${i.cost} ${ao}</b><div class="tags">${i.traits.map(r=>'<span class="traitText">'+Im(r)+" "+ea(r)+"</span>").join("")}</div>
 <div class="stats">${re("heart",14)} ${s.hp} ${re("sword",14)} ${s.atk} ${re("target",14)} ${s.range} ${re("bolt",14)} ${Hu(s.period)} с</div><p><b class="skillName">${Yu[n]}</b> · ${i.desc}</p>`},R_=(n,t)=>{let e=Math.min(3,Math.floor(t/2)),i=Math.min(6,e*2+2);return`<div class="affinity" style="--d:${Wu[n]}"><small>${Im(n)} <b>${t}/${i}</b></small>${re(Gu[n],17)} ${He[n].name}<div class="pips">${Array.from({length:6},(s,r)=>`<i class="${r<t?"lit":""}"></i>`).join("")}</div></div>`};function Zu(n,t,e){return bi(n,e)?null:{card:t.shop[e],star:no(n,t,e),price:vs(n,t,e)}}function Oc(n,t){if(!t)return'<div class="fog"><strong>Тайный обоз</strong><p>Имя и особенности бойца откроются после покупки.</p></div>';let e=t.card,i=Bt[e],s=i||Zi[t.building],r=e===-3,o=r?t.model==="enemy10"?"Страж маяка":"Призванная тень":td(t),a=t.star||1,l=n.levels?.[e]||1,c=un(n),h=yc(s||e,a,l),u=Yu[e]||(r?"Призыв":s?"Орудие":"Стойкость"),d=s?.desc||(r?"Помогает призывателю до конца боя. Не занимает место в строю.":"Отвлекает врагов. Учитывается при подсчёте своих особенностей."),f=i?.traits||t.traits||[],v=[["heart","Здоровье",t.live?t.hp+" / "+t.max:h.hp],["sword","Урон",h.atk],["target","Дальность",h.range],["bolt","Интервал",Hu(h.period)+" с"]];return`<div class="dossier">
   <div class="dossierHead">${Fn(t.model||lo(t))}<div><strong>${o}</strong><div><b>${oo(a)}</b>${i?" Ур. "+l:""} ${t.price!=null?"<span>"+ao+" "+t.price+"</span>":t.live?" · В бою":""}</div></div></div>
   ${f.length?'<div class="affinities">'+f.map(E=>R_(E,c[E])).join("")+"</div>":""}
   <div class="skill"><div>${re("star",17)} <b>${u}</b><small>${e===3?"Каждый 4-й удар":i?"Заряд · "+Hu(i.cd)+" с":""}</small></div><p>${d}</p></div>
   ${s?'<div class="metrics">'+v.map(([E,x,p])=>`<div><b>${re(E,14)} ${p}</b><small>${x}</small></div>`).join("")+"</div>":""}
   ${t.gear!=null?`<div class="worn">${re(na(t.gear),16)} ${hn[t.gear].name}<small>${hn[t.gear].desc}</small></div>`:""}
 </div>`}function Ju(n,t){return we("Сведения о бойце",Oc(n,t)+gt("close","check","В строй","","gold wide"))}var Lm=(n,t=0)=>`${ea(n)}<p>${He[n].desc}</p>${He[n].levels.map((e,i)=>`<small class="${t>=i*2+2?"achieved":""}">${i*2+2} ◆ ${e}</small>`).join("")}`;function Dm(n,t=0){let e=Qr(n);return we("Летопись",`<div class="tabs">${["Бойцы","Особенности","Снаряжение","Башни","Правила"].map((i,s)=>gt("book:"+s,"",i,i,s===t?"current":"")).join("")}</div>
 ${t===0?"<p>Здоровье, урон, дальность и время между ударами. В рейтинговой игре бойцы в строю на финише получают 1 очко опыта или 2 за место в двойке. Каждые 3 очка дают уровень, максимум 6. Каждый уровень добавляет 2% к базовому здоровью и урону. Редких наёмников открывают дары.</p>":""}
 <div class="catalog">${[Bt,He,hn,Zi,Ze][t].map((i,s)=>`<article>${i.model?Fn(i.model):t===2?re(na(s),26):""}<div>${t?t===1?Lm(s):`<strong>${i.name}</strong><p>${i.desc}</p>`:Pm(s,1,e[s])+`<small>Ур. ${e[s]} ${i.locked?" · Из даров":""}</small>`}</div></article>`).join("")}</div>`)}function Ku(n,t){let e=n.private?"Комната друзей":n.resuming?"Возвращаемся в матч":"Поиск игры",i=n.private&&n.code,s=n.members.length?n.members:[{name:t.name,ruler:t.selected}],r=i?n.owner?"Позовите друзей":"Вы в комнате":n.resuming?"Синхронизация…":n.count?"В поиске · "+n.count+" / 4":"Подключаемся…",o=n.resuming?"Загружаем состояние игры…":n.private?n.owner?n.count>1?"Можно начинать или подождать остальных.":"Для старта нужен ещё один игрок.":"Ждём, пока создатель начнёт игру.":"Начнём, когда соберутся четыре игрока. Без ботов.";return we(e,`<div class="searchBody">
${i?`<div class="inviteRow">${mm(n.code)}<div><strong>${r}</strong>
 <div class="codeLine"><b class="invite">${n.code}</b>${gt("copy","copy","","Скопировать код")}</div>
 <small>Отсканируйте код камерой телефона или отправьте ссылку.</small></div></div>`:`<div class="signal" aria-hidden="true">${Vu}${Bc}</div><strong>${r}</strong><div class="timeLine" id="searchTime">0:00</div>`}
 <div class="waiting">${Array.from({length:4},(a,l)=>{let c=s[l];return`<div class="${c?"":"vacant"}">${c?wi(c.ruler):re("team",24)}<small>${c?(n.id??0)===l?"Вы":Je(c.name):"···"}</small></div>`}).join("")}</div>
 <p>${o}</p>
 ${n.owner&&n.private&&n.count>1?gt("roomGo","sword","Начать игру","","gold wide"):""}
 ${n.private&&!i?"":gt("share","copy",i?"Скопировать приглашение":"Скопировать ссылку на игру","","wide")}
 ${navigator.share&&(!n.private||i)?gt("sendLink","team","Поделиться","","wide"):""}
 ${gt("stopSearch","close",n.private?"Покинуть комнату":"Отменить поиск","","wide")}
 </div>`,"stopSearch")}function ju(n){return we("С друзьями",`<div class="feature">${wi(n.selected)}<div><b>${Je(n.name)}</b><p>${Se[n.selected].name}</p></div>${gt("profile","gear","","Имя")}</div>
 <p>${PACK.online?"Создайте комнату и отправьте друзьям ссылку или введите их код. Подключиться можно с телефона и компьютера.":Si?"Все игроки должны открыть игру по адресу одного сервера в общей сети.":"Откройте файл в соседней вкладке того же браузера. Для разных устройств запустите «Круг знамён — по сети.cmd» на компьютере и откройте указанный адрес на всех устройствах."}</p>
 ${PACK.online?"<p>От 2 до 4 человек. Закрытая игра без ботов и без изменения славы.</p>":"<p>От 2 до 4 участников. Остальные места займут боты. Все бойцы начинают с первого уровня. Обычная комната без рейтинга.</p>"}
 ${Si?'<label class="duo"><input type="checkbox" id="paired">Разрешить игру на славу вдвоём</label><p>Если оба согласны, хозяин может выбрать рейтинговый матч с двумя ботами. Соперник скрыт до начала боя. Разница славы меняет награду до 15 очков.</p>':""}
 ${gt("host","team","Создать комнату","","gold wide")}<label class="form">Код приглашения<input maxlength="6" placeholder="6 символов" autocapitalize="characters" id="invite" autocomplete="off"></label>${gt("join","arrow","Присоединиться","","wide")}`)}function Qu(n){return we("Сбор дружины",`<div class="spread"><h2 class="invite">${n.code}</h2>${gt("copy","copy","Код")}</div>
 <p>${n.joined?"Участники · "+n.members.length+" / 4":"Подключение…"}</p>
 ${n.members.map((t,e)=>`<div class="history">${wi(t.ruler)}<div><b>${Je(t.name)} ${t.id===n.id?"· Вы":""}</b><small>${Se[t.ruler].name}</small></div>${e===0?"Хозяин":""}</div>`).join("")}
 ${n.host&&n.members.length===2&&n.members.every(t=>t.paired)?gt("duo","star","Играть на славу","","gold wide"):""}
 ${n.host?gt("begin","sword","Дружеская игра","","wide"):"<p>Ожидаем начала матча.</p>"}${gt("cancel","gate","Выйти","","wide")}`,"cancel")}var lo=n=>Bt[n.card]?.model||Zi[n.building]?.model||"wardstone",td=n=>Bt[n.card]?.name||Zi[n.building]?.name||"Лесной идол";function Um(n,t,e,i,s){let r=gt("clear","close","","Скрыть");if(s>=0)return r+Lm(s,un(t)[s])+"<p>"+Bt.filter(a=>a.traits.includes(s)).map(a=>a.name).join(" · ")+"</p>";if(i>=0){let a=t.items[i];return a==null?"":r+`<b>${re(na(a),19)} ${hn[a].name}</b><p>${hn[a].desc}</p><small>Нажмите на бойца, чтобы передать предмет</small>`}let o=xe(t,e);return o?r+(o.card>=0?Pm(o.card,o.star,t.levels[o.card]):`<b>${td(o)} ${oo(o.star)}</b><p>${Zi[o.building]?.desc||o.traits.map(a=>ea(a)).join(" ")}</p>`)+(o.gear!=null?`<p><b>${hn[o.gear].name}</b> · ${hn[o.gear].desc}</p>`:"")+`<div class="tags">${o.card!==-2?gt("sell","coins","Продать за "+(Zr(o)+(n.mod===2&&o.star===2&&t.soldPairs<3?2+t.soldPairs:0))+(n.mod===11?" (+1 позже)":""),"","danger"):o.fixed?"Башня закреплена":"Можно переставить"} ${o.gear!=null?gt("take","shield","Снять"):""}</div>`:""}function Nm(n,t,e){let i=t.shop[e],s=Bt[i],r=vs(n,t,e),o=bi(n,e);return we("Лавка бойцов",Oc(t,Zu(n,t,e))+(o?"":`<div class="synergyHelp"><small>Бонусы за разных бойцов в строю</small>${s.traits.map(a=>`<details><summary>${ea(a)} · ${un(t)[a]} в строю</summary><p>${He[a].desc}</p>${He[a].levels.map((l,c)=>`<small class="${un(t)[a]>=2*c+2?"achieved":""}">${2*c+2} ◆ ${l}</small>`).join("")}</details>`).join("")}</div>`+(n.pool?"<small>В общем запасе ещё "+n.pool[i]+" шт.</small>":""))+gt("hire:"+e,"coins","Нанять за "+r,"","gold wide"))}function ed(n,t=!1){let e=Se[n.ruler];return we(e.name,`<div class="feature">${wi(n.ruler)}<div>${ia(n.hp)}<p>${e.desc}</p></div></div><h3>${e.quest}</h3>
 ${e.goals.map((i,s)=>`<div class="milestone ${n.stage>s?"achieved":""}"><b>${n.rewardNames[s]||"Дар "+(s+1)}</b><small>${Math.min(i,n.quest)} / ${i}</small></div>`).join("")}
 ${n.choices&&t?"<p>Награду можно забрать во время расстановки.</p>":n.choices?"<h3>Выберите один дар</h3>"+n.choices.map((i,s)=>`<button class="reward" data-a="choice:${s}"><strong>${i.name}</strong><p>${i.desc}</p></button>`).join(""):gt("close","check","В строй","","gold wide")}`)}function Fm(n,t){let i=t.reports.slice().reverse().map((s,r)=>{let{round:o,enemy:a,damage:l,win:c,duration:h,phantom:u,out:d,side:f}=s,v=n.players[a],E=c==null?"Ничья":c?"Победа":"Поражение",x=Math.max(1,...f.map(p=>p.amount));return`<details class="report" ${r?"":"open"}><summary>${o} · ${Je(v.name)} ${u?"(эхо)":""} <b class="${c?"achieved":""}">${E} ${l?"−"+l+" ♥":d?"−"+d+" ♥":""}</b></summary>
   <div class="spread"><small>Бой длился ${h.toFixed(1)} с</small><small>Нанесённый урон</small></div>
   ${f.map(p=>`<div class="history">${Fn(p.model)}<div><b>${Je(p.name)}</b> <span class="token">${oo(p.star)}</span>${Sm(p.amount,x)}</div><b>${p.amount}</b></div>`).join("")||"<p>Отряд не нанёс урона.</p>"}
   </details>`}).join("");return we("Разбор боёв",`<p>Урон вашего отряда по здоровью противника. Щиты поглощают часть удара до подсчёта урона.</p>${i}`,t.place?"scores":"close")}function Bm(n,t,e,i){return we(t.place===1?"Знамя удержано!":t.place+"-е место",`<div class="spread"><b>${Ze[n.mod].name}</b><span>Раунд ${n.round}</span></div>
 <div class="numbers">${[["Побед",t.wins],["Слияний",t.merges],["Побеждено",t.kills]].map(([s,r])=>`<div><strong>${r}</strong>${s}</div>`).join("")}</div>
 ${n.players.slice().sort((s,r)=>(s.place||0)-(r.place||0)||r.hp-s.hp).map(s=>`<div class="history ${s===t?"achieved":""}">${wi(s.ruler)}<div><b>${Je(s.name)}${s===t?" · Вы":""}</b><small>${Se[s.ruler].name}</small></div>${s.place?s.place+"-е место":ia(s.hp)}</div>`).join("")}
 <p>${e?.rated?`Слава ${e.diff>0?"+":""}${e.diff} ✦ &nbsp; · &nbsp; Печати +${e.tokens} &nbsp; · &nbsp; Короны +${e.crowns}`:"Без изменения рейтинга"}</p>
 ${e?.ups.length?"<p>Новый уровень · "+e.ups.map(s=>Bt[s].name).join(", ")+"</p>":""}
 ${gt("log","wave","Разбор боёв","","wide")}
 ${n.phase!=="end"?gt("watch","eye","Продолжить наблюдение","","wide gold"):i?PACK.online?gt("newSearch","sword","Найти новую игру","","wide gold"):"":gt("replay","sword","Снова в бой","","wide gold")}
 ${gt("quit","gate",i&&n.phase!=="end"?"Покинуть турнир":"В главное меню","","wide")}`,n.phase==="end"?"":"watch")}function Om(n,t,e,i,s,r,o,a){let l=n.players[t],c=n.players[e],h=Se[l.ruler],u=Ze[n.mod],d=n.phase,f=d==="deploy",v=d==="fight",E=n.pairs.find(ot=>ot.includes(e))||n.pairs[0],x=E.find(ot=>ot!==e),p=[l,...n.players.filter(ot=>ot!==l)].map(ot=>`<button data-a="view:${ot.id}" class="person ${e===ot.id?"seen":""} ${ot.id===x&&!(n.paired&&f)?"opponent":""} ${ot.hp?"":"out"}" title="${Je(ot.name)} · ${Se[ot.ruler].name}">${wi(ot.ruler)}<div><b>${ot===l?"Вы":Je(ot.name)}</b><small>${Se[ot.ruler].name}</small>${Sm(ot.hp,ot.maxHp)}</div>${ot.hp?ia(ot.hp):"<b>#"+ot.place+"</b>"}${ot.ready&&f?re("check",12):""}</button>`).join(""),b=f?"Расстановка":v?"Сражение":"Итоги",T=`<div class="clock"><small>Раунд ${n.round}</small><strong>${b}</strong><b class="seconds"></b><i class="meter"><u class="tick"></u></i></div>`,w=gt("task","crown",l.choices?"Выбрать дар":h.name+" · "+(l.stage<3?Math.min(l.quest,h.goals[l.stage])+"/"+h.goals[l.stage]:"✓"),h.desc,"task "+(l.choices?"gold":""))+(l.ruler===9&&f?gt("mark","target",a?"Укажите клетку":"Метка","","task "+(a?"current":"")):""),A=un(c),y=He.map((ot,Rt)=>Rt).filter(ot=>A[ot]).sort((ot,Rt)=>A[Rt]-A[ot]).map(ot=>`<button class="sign ${A[ot]>=2?"active":""}" data-a="trait:${ot}" title="${He[ot].name}">${ea(ot)}<b>${A[ot]}<small>/${Math.min(6,Math.floor(A[ot]/2)*2+2)}</small></b></button>`).join(""),_=l.items.map((ot,Rt)=>`<button class="item" data-item="${Rt}" title="${hn[ot].name} · ${hn[ot].desc}">${re(na(ot),21)}<span>${hn[ot].name}</span></button>`).join(""),S=`<b class="size">${re("team",16)} ${jr(c)}/${Ks(n,c)}</b>`,g=`<div class="boardtitle">${Bc} Круг знамён</div>
 <div class="people">${p}</div>
 <button class="condition" data-a="rule"><small>Правило матча</small><strong>${u.name}</strong><p>${u.desc}</p></button>
 <div class="tools">${gt("settings","gear","","Меню")+gt("guide","help","","Правила")+gt("book","map","","Летопись")+gt("audio",i.sound||i.music?"sound":"mute","","Звук")}</div>`,M=o?"":gt("speed","bolt","×"+s,"Скорость боя","turbo"),C=`${T}<div class="quest">${w}</div><div class="spread">${e===t?"Ваш отряд":Je(c.name)} ${S}</div><div class="signs">${y||"<small>Выставьте бойцов</small>"}</div>
 <div class="stash"><small>Снаряжение</small>${_||"<p>Пока нет предметов</p>"}</div>
 <div class="footnote">${r?"Тренировка":n.paired?"Дуэль за славу":o?PACK.online?"Онлайн":"С друзьями":"Турнир"} ${M}</div>`,L=`<div class="people ${PACK.online&&o?"livePeople":""}">${p}</div>${T}${gt("settings","gear","","Меню")}`,F=`${S}${gt("rule","map","",u.name)}${w}${M}<div class="miniitems">${_}</div><div class="signs">${y}</div>`,V=l.bench.map((ot,Rt)=>`<button class="slot" data-cell="${40+Rt}" aria-label="${ot?td(ot):"Пустая ячейка"}">${ot?Fn(lo(ot))+"<b>"+oo(ot.star)+(ot.gear!=null?" ◆":"")+"</b>":"<i>◇</i>"}</button>`).join(""),j=l.shopPending?'<div class="reshuffle" role="status"><i></i><i></i><i></i><b>Обновляем лавку…</b></div>':l.shop.map((ot,Rt)=>{let Ot=Bt[ot],J=vs(n,l,Rt),U=bi(n,Rt),z=no(n,l,Rt),B=!U&&[...l.field,...l.bench].some(at=>at?.card===ot&&at.star===z),Y=U?"Тайный обоз":Ot.name,tt=U?"":", клан "+He[Ot.traits[0]].name+", класс "+He[Ot.traits[1]].name+", "+Yu[ot];return`<div class="lot"><button data-slot="${Rt}" class="buy cost${J} ${J>l.gold?"expensive":""} ${B?"pair":""}" aria-label="Нанять · ${Y}${tt} · ${J} янтаря">
   ${U?"<em>?</em>":Fn(Ot.model)}<div><b style="--chars:${Y.length}">${U?"Обоз":Y}</b><div class="tags">${U?"":Ot.traits.map(at=>ea(at,!1)).join("")}${z===2?"★★":""}</div>${U?"":`<small style="color:${Wu[Ot.traits[0]]}">${He[Ot.traits[0]].name}</small>`}</div>
   <span class="cost">${ao}${J}</span>${B?'<span class="up">⬆</span>':""}</button><button class="info" data-a="info:${Rt}" aria-label="Сведения · ${Y}"><i>i</i></button></div>`}).join(""),Z=l.place?gt("scores","crown","Итоги"):e!==t?gt("view:"+t,"eye","К себе"):f?gt("ready",l.ready?"close":"sword",l.ready?"Назад":"К бою",l.ready?"Отменить готовность · Пробел":"Готовность · Пробел",l.ready?"":"gold"):v?`<span class="wait">${re("sword",17)} Автобой</span>`:o?"Новый раунд":gt("go","arrow","Дальше"),lt=`<div class="bench"><small>Резерв</small>${V}<small>${l.bench.filter(Boolean).length} / 5</small></div>
 <div class="market"><div class="cash">${ao}<b>${l.gold}</b><small>Янтарь</small></div>
 <div class="cards">${j||"<span>Отряд выбыл из турнира</span>"}<div class="sellarea">${re("coins",22)} Продать</div></div><div class="go">${Z}</div></div>`,q=c.last,ut=a?"Укажите клетку для удара":e!==t?"Вы смотрите поле · "+Je(c.name):f&&l.ready?"Ждём соперников…":n.paired&&f?"Соперник откроется в бою":i.hints&&f&&n.round===1&&l.bought===0?"Нажмите на карту в лавке или перетащите на поле":v&&i.hints&&n.round===1?"Покупки в бою попадают в резерв":"",pt=d==="result"&&q?`<div class="result ${q.win===!1?"defeat":""}"><strong>${q.win==null?"Ничья":q.win?"Победа":"Поражение"}</strong>${q.damage?"−"+q.damage+" здоровья":"Раунд "+n.round}${q.earned?" &nbsp; +"+q.earned+" янтаря":""}</div>`:ut?`<span class="hint">${ut}</span>`:"";return{left:g,right:C,top:L,pocket:F,banner:pt,dock:lt}}var vt=n=>document.querySelector(n),Wm=(n,t)=>{let e=vt("#"+n);e._value!==t&&(e.innerHTML=t,e._value=t)},dt=so(),ad=new xc,km=new gc(vt("#flat")),$m=!1,od=!1,wn,ra,Ms,Et,st,De=0,Oe=0,er=1,jn=0,bs=0,Zn="",aa,Qt="",id=-1,zc=null,dn=-1,di=-1,oa=-1,po=-1,Ti=!1,en=null,Vc=[],ho=-1,zm,Hc,Vm=performance.now(),kc=0,le=()=>st?.players[De],Qn=(n,t)=>ad.play(n,t),$c=()=>{ad.apply(dt),document.body.classList.toggle("calm",!dt.effects),wn&&(wn.reduced=!dt.effects)},ee=(n,t=2400)=>{let e=vt("#toast");e.hidden=!1,e.textContent=n,clearTimeout(zm),zm=setTimeout(()=>e.hidden=!0,t)},ye=new Dc(dt,()=>{$c(),nr(),st||Ji()},ee),sa=()=>{if(ye.id)return ye.save();Lu(dt)||ee("Браузер заблокировал сохранение прогресса")};function Ji(){vt("#match").hidden=!0,vt("#home").hidden=!1,document.body.classList.remove("inplay");let n=vt("#figure");vt("#home").innerHTML=Mm(dt,ye),n&&vt("#figure").replaceWith(n),mo()}function mo(){let n=Se[dt.selected].model;vt("#chair").innerHTML=bm(dt),vt("#still").innerHTML=Fn(n),vt("#still").hidden=!!ra&&!od&&!dt.flat,vt("#figure").hidden=!vt("#still").hidden,ra?.change(n)}function oe(n,t,e=!1){Qt!==n&&(vt("#toast").hidden=!0),Ki(),Kn=null,Qt=n;let i=vt("#modal");i.className=e?"big":"",i.innerHTML=t,vt("#veil").hidden=!1,i.querySelector(".popbody").scrollTop=0}function Sn(){Qt="",vt("#veil").hidden=!0,vt("#modal").innerHTML=""}function ld(){if(zc===null)return;let{code:n,paired:t}=zc;zc=null,oe("room",ju(dt)),vt("#invite").value=n,vt("#paired")&&(vt("#paired").checked=t)}function sd(){if(!Qt)return;let n=vt("#modal .pophead button");n&&Jn(n.dataset.a)}function _s(n,t=""){if(!PACK.online){let i=PACK.url+(n==="find"?"/?play=1":"/?friends=1");location.assign(i);return}if(Et)return;let e=Et=new Nc((i,s)=>{if(Et===e){if(i==="queue"){let r=Qt==="queue"&&vt("#modal .popbody"),o=Ku(e,dt);(!r||vt("#modal")._queue!==o)&&(oe("queue",o),vt("#modal")._queue=o),Xm()}if(i==="notice"&&ee(s),i==="orders"&&vt("#match").classList.toggle("submitting",s),i==="slow"&&(vt("#networkNote").hidden=!s,s&&ee("Восстанавливаем соединение…")),(i==="error"||i==="closed")&&(fo(),i==="error"&&ee(s,4200)),i==="game"){let r=st,o=!st;if(!s.state){Math.abs(jn-s.left)>.25&&(jn=s.left);return}st=s.state,o&&(De=s.id,cd("online"),Qn("learn"));let a=le();r?.phase==="deploy"&&Oe===De&&st.round===r.round&&wn?.confirm(r.players[De],a);let l=a.merges-(r?.players[De]?.merges||0);!o&&l>0&&rd(l),o||r.phase!==st.phase||r.round!==st.round||a.place&&!aa?(qc(s.left,s.ttl),o&&!a.place&&ee(st.round>1?"Вы снова в матче":st.players.filter(h=>h.id!==De).map(h=>_m(h.name)).join(" · ")+"  ·  "+Ze[st.mod].name,2400)):(!st.players[Oe]?.hp&&st.phase==="deploy"&&(Oe=a.hp?De:st.pairs[0][0]),Qt==="task"&&r.players[De].stage!==a.stage&&Sn(),jn=s.left,bs=s.ttl,Te(),Xc())}}});e.start(n,dt,t),oe("queue",Ku(e,dt))}function Xm(){if(!Et?.online||Qt!=="queue")return;let n=vt("#searchTime"),t=Math.max(0,Math.floor((Date.now()-Et.started)/1e3));if(!n)return;let e=Et.wait!=null?"Старт через "+Math.max(0,Math.ceil((Et.startAt-Date.now())/1e3))+" с":String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");e!==n.textContent&&(n.textContent=e)}function rd(n){Qn("pair"),ee(n===1?"Бойцы объединились!":"Объединений подряд · "+n,1e3)}async function Hm(n=!1){let t=zu(Et?.code);if(n&&navigator.share)try{await navigator.share({url:t,title:"Круг знамён",text:Et.code?"Вступайте в мою комнату по ссылке. Код "+Et.code:"Жду соперников в «Круге знамён». Нажмите «Найти игру»."});return}catch(e){if(e.name==="AbortError")return}navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(()=>ee("Ссылка скопирована")).catch(()=>ee(t,8e3)):ee(t,8e3)}function Gm(n=""){try{Et=new Rc(n,{name:dt.name,ruler:dt.selected,paired:Si&&!!vt("#paired")?.checked,fame:dt.fame,levels:Array(29).fill(1)},P_),oe("lobby",Qu(Et))}catch{ee("Не удалось создать комнату в этом браузере")}}function uo(n=!1){Et?.host&&Et.send(st,jn,n)}function P_(n,t){if(Et){if(n==="lobby"&&!st&&oe("lobby",Qu(Et)),n==="lost"||n==="leave"||n==="full"){let e=n==="lost"?"Комната не найдена или потеряна связь":n==="full"?"Все места заняты или матч уже начался":"Хозяин закрыл комнату";if(st?.phase==="end"){Et.close(),Et=null,Gc();return}fo(),ee(e,3500);return}if(n==="notice"&&ee(t),n==="state"){let e=st;st=t.state,e||(De=Et.members.findIndex(i=>i.id===Et.id),cd("room")),e?.round===st.round&&st.fights.forEach((i,s)=>{i.frames??=e.fights[s]?.frames}),!e||e.round!==st.round||e.phase!==st.phase?qc(t.left):(jn=t.left,Te(),Xc())}if(n==="resync"&&uo(!0),n==="action"&&st&&t.round===st.round&&t.phase===st.phase&&!st.players[t.id].bot){let e=js(st,t.id,t.action);e?Et.post({type:"notice",text:e},Et.members[t.id].id):(Te(),uo())}if(n==="drop"&&st&&st.players[t]?.hp&&!st.players[t].bot){let e=st.players[t];e.bot=!0,st.phase==="deploy"&&!e.ready&&Iu(st,t),ee(e.name+" покидает игру. Управление у бота."),Te(),uo()}}}function cd(n){Sn(),Zn=n,Oe=De,aa=null,er=1,id=-1,vt("#home").hidden=!0,vt("#match").hidden=!1,document.body.classList.add("inplay"),vt("#toast").hidden=!0}function co(n,t=dt.selected,e,i=!1){let s=crypto.getRandomValues(new Uint32Array(1))[0];n==="play"&&(e=s%(2*ta(dt.fame)+2));let r=n==="room"?Et.members:[{name:dt.name,ruler:t,levels:Qr(dt)}];i&&(e=s%(2*ta(Math.min(...r.map(o=>o.fame)))+2)),De=0,st=Zp({mod:e,seed:s,humans:r}),i&&(st.paired=r.map(o=>o.fame)),cd(n),qc()}function fo(){ye.id&&(ye.active=null,setTimeout(()=>ye.refresh(),650)),Et?.close(),Et=null,vt("#match").classList.remove("submitting"),vt("#networkNote").hidden=!0,Sn(),$e(),st=null,aa=null,Zn="",Ji()}function Gc(){oe("scores",Bm(st,le(),aa,Zn==="room"||Zn==="online"))}function Xc(){let n=le();!n.place&&n.choices&&st.phase==="deploy"&&!n.ready&&n.stage!==id&&!Qt&&(id=n.stage,Qn("learn"),oe("task",ed(n)))}function qc(n,t){$e(),ho=-1,Hc=-1;let e=le(),i=st.phase,s=i==="deploy";(Qt==="task"||Qt==="offer"||Qt==="scout")&&Sn(),i==="fight"&&(Qn("wave"),vt("#toast").hidden=!0),(i==="result"||i==="end")&&Qn(e.last?.win?"clear":"leak"),(s||!st.pairs.some(o=>o.includes(Oe)))&&(Oe=e.hp?De:st.pairs[0][0]);let r=Math.max(0,...st.fights.map(o=>o.duration));if(bs=s?Zn==="train"&&!e.place?1/0:Math.min(30,10+st.round*5)+(Zn==="play"&&!dt.games?10:0):i==="fight"?Math.max(r+.65,1.3):i==="result"?3.6:0,t!=null&&(bs=t),jn=n??bs,s&&st.round===1&&dt.hints&&(!Et?.online||jn>12)&&ee(Ze[st.mod].name+" · "+Ze[st.mod].desc,3e3),e.place&&!aa){let o=st.paired?Math.max(-15,Math.min(15,Math.round((st.paired[1-De]-st.paired[De])/100))):0,a=Zn==="online",l=a?Et.game:ye.id?"local:"+crypto.randomUUID():null,c=l&&dt.history.find(h=>h.matchId===l);aa=c?{tokens:0,crowns:0,ups:[],...c}:tm(dt,e,st.mod,st.round,Zn==="play"||!!st.paired||a&&!Et.private,o,l,st.players.length,!ye.id),ye.id&&!a&&!c&&ye.queue({op:"finish",result:{game:l,round:st.round,mod:st.mod,ruler:e.ruler,wins:e.wins,place:e.place,rated:Zn==="play",cards:e.field.filter(h=>h?.card>=0).map(h=>h.card)}}),Qn(e.place===1?"won":"lost"),Gc()}else i==="end"&&Gc();Te(),Xc(),uo(i==="fight")}function qm(){!st||Et&&!Et.host||st.phase==="end"||(st.phase==="deploy"?Kp(st):st.phase==="fight"?jp(st):Ru(st),qc())}function Bn(n){if(!st||le().place)return;let t=le(),e=t.merges;if(Et?.online){let i=Et.order(st,De,n);if(i.error){ee(i.error),$e(),Te();return}n.type==="choice"&&Sn(),st=i.state,le().merges>e?rd(le().merges-e):Qn(n.type==="buy"?"build":["move","equip"].includes(n.type)?"move":"click"),$e(),Te();return}if(Et&&!Et.host)Et.post({type:"action",round:st.round,phase:st.phase,action:n});else{let i=js(st,De,n);if(i){ee(i),Te();return}uo()}n.type==="choice"&&Sn(),t.merges>e?rd(t.merges-e):Qn(n.type==="buy"?"build":["move","equip"].includes(n.type)?"move":"click"),$e(),Te(),(!Et||Et.host)&&Xc()}function $e(){Ki(),Kn=null,dn=di=oa=po=-1,Ti=!1,en=null,vt("#drag").hidden=!0,vt("#match").classList.remove("selling")}function hd(){let n=Um(st,oa>=0?st.players[Oe]:le(),dn,di,oa);Wm("detail",n),vt("#detail").hidden=!n,document.querySelectorAll(".slot").forEach(t=>t.classList.toggle("selected",dn===+t.dataset.cell)),document.querySelectorAll("[data-item]").forEach(t=>t.classList.toggle("selected",di===+t.dataset.item))}function Te(){let n=Om(st,De,Oe,dt,er,Zn==="train",!!Et,Ti);for(let[e,i]of Object.entries(n))Wm(e,i);let t=st.pairs.find(e=>e.includes(Oe))||st.pairs[0];Vc=[];for(let e of t){let i=+(e!==Oe);i&&st.paired&&st.phase==="deploy"||st.players[e].field.forEach((s,r)=>{if(!s)return;let o=i?39-r:r;Vc.push({...s,side:i,model:lo(s),x:o%5,y:Math.floor(o/5),star:s.star,hp:100,max:100,shield:0,gear:s.gear,action:"idle"})})}Hc=-1,Ym(),hd()}function Ym(){let n=Math.max(0,Math.ceil(jn));if(n!==Hc){for(let t of document.querySelectorAll(".seconds"))t.textContent=Number.isFinite(n)?n:"∞",t.classList.toggle("urgent",n<=5&&st.phase==="deploy");Hc=n}for(let t of document.querySelectorAll(".tick"))t.style.transform="scaleX("+(Number.isFinite(bs)&&bs?Math.max(0,jn/bs):1)+")"}function L_(n){let t=Math.max(0,n-Vm)/1e3;if(Vm=n,Qt==="queue"&&Xm(),ad.step(st?{state:st.phase==="fight"?"wave":"deploy",map:{biome:0}}:null),!st||st.phase==="end"||!Et&&(Qt||document.hidden))return;let e=st.phase==="deploy";jn-=(Et?t:Math.min(t,.22))*(e?1:er),(jn<=0||e&&st.players.every(i=>!i.hp||i.ready))&&qm(),Ym()}function D_(){let n=Math.max(0,st.pairs.findIndex(h=>h.includes(Oe))),t=st.pairs[n][1]===Oe,e=st.fights[n]?.frames;if(!e?.length)return{units:Vc,fx:[]};let i=st.phase==="fight"?Math.max(0,bs-jn):e.at(-1).t,s=Math.min(e.length-1,Math.floor(i*10)),r=e[s],o=e[s+1],a=Math.min(1,Math.max(0,(i-r.t)*10)),l=[];if(st.phase==="fight"&&s>ho){for(let h=Math.max(ho+1,s-3);h<=s;h++)l.push(...e[h].fx);l.length&&Qn("shot",{shot:"arrow",heal:"heal",cast:"lightning"}[l[0].type]||"melee")}ho=s;let c=r.units.map(h=>{let u=o?.units.find(v=>v.uid===h.uid),d=h.x,f=h.y;return u&&Math.abs(u.x-d)<=1&&Math.abs(u.y-f)<=1&&(d+=(u.x-d)*a,f+=(u.y-f)*a),{...h,x:t?4-d:d,y:t?7-f:f,side:t?1-h.side:h.side}});return t&&(l=l.map(h=>({...h,x:4-h.x,y:7-h.y,tx:h.tx==null?void 0:4-h.tx,ty:h.ty==null?void 0:7-h.ty}))),{units:c,fx:l}}function nr(){wn?.qualityMode(dt.quality||"auto"),Ms=wn?.ready&&!$m&&!dt.flat?wn:km,vt("#flat").hidden=Ms!==km,vt("#arena").hidden=Ms!==wn}function Zm(n){if(requestAnimationFrame(Zm),document.hidden||!st&&n-kc<31||Qt&&!Et&&n-kc<78)return;let t=Math.min(.13,(n-kc)/1e3);if(kc=n,!st){!dt.flat&&!od&&ra?.draw(n/1e3,t,!dt.effects,dt.quality);return}let e=st.players[Oe],i=st.phase==="deploy";!Qt&&Ms===wn&&wn.tune(t*1e3,n);let s=i?{units:Vc,fx:[]}:D_();Km=s.units,Ms.render({...s,phase:i?"deploy":"fight",selected:dn,hover:po,tile:e.tile,mark:e.mark,dragging:!!en?.drag,time:n/1e3,dt:Qt&&!Et?0:t*(i?1:er)}),Kn&&!Qt&&!en&&st.phase==="fight"&&n-(Kn.last||0)>110&&(Kn.last=n,ud(vt("#field"),Kn.x,Kn.y))}var nd=0;async function Jm(n){if(!PACK.online){location.assign(PACK.url+"/?ranking=1");return}let t=++nd;oe("ladder",we("Рейтинг игроков","<p>Загружаем таблицу…</p>"));try{let e=await ys({op:"board",page:n});Qt==="ladder"&&t===nd&&oe("ladder",Em(e,n))}catch{Qt==="ladder"&&t===nd&&oe("ladder",we("Рейтинг игроков","<p>Не удалось загрузить таблицу.</p>"+gt("ranking:"+n,"wave","Повторить","","wide")))}}document.addEventListener("submit",async n=>{let t=n.target;if(t.id!=="credentials")return;n.preventDefault();let e=vt("#authSubmit"),i=vt("#authError");if(e.disabled)return;let s=t.dataset.mode;e.disabled=!0,i.textContent="";let r=e.querySelector("span"),o=r.textContent;r.textContent=s==="login"?"Входим…":"Создаём…";let a=await ye.authenticate(s,vt("#loginName").value.trim(),vt("#loginPassword").value,vt("#rememberMe").checked,vt("#importGuest")?.checked?so():void 0);if(e.disabled=!1,r.textContent=o,a){i.textContent=a,t.isConnected||ee(a);return}t.reset(),t.isConnected&&(Sn(),Ji(),ld()),ee(s==="login"?"С возвращением, "+dt.name+"!":"Профиль создан. Прогресс сохранён.")});async function U_(){let n=await ye.authenticate("logout");if(n){ee(n);return}Sn(),Ji(),ee("Вы вышли из аккаунта")}async function N_(){let n=vt("#nickname")?.value.trim().slice(0,14)||"";if(ye.id){if(!await ye.user("rename",n)||!["profile","signup"].includes(Qt))return}else dt.name=n||"Страж",sa();Sn(),Ji(),ld()}function Jn(n){let[t,e]=n.split(":"),i=+(e||0);if(ye.loading&&["play","train","find","room","profile","next","rulers"].includes(t)){ee("Открываем профиль…");return}Qn("click");let s=()=>oe("settings",Rm(dt,!!st,!!Et,!!le()?.reports?.length));switch(t){case"close":{let r=["profile","login","signup"].includes(Qt);Sn(),r&&ld();break}case"guide":oe("guide",wm());break;case"profile":zc=Qt==="room"?{code:vt("#invite").value,paired:!!vt("#paired")?.checked}:null,PACK.online&&!ye.id?oe("login",Xu(dt)):oe("profile",qu(dt,ye));break;case"guestProfile":oe("profile",qu(dt,ye));break;case"ranking":Jm(i);break;case"login":case"signup":oe(t,Xu(dt,t==="signup"));break;case"showPass":{let r=vt("#loginPassword");r.type=r.type==="password"?"text":"password",vt('[data-a="showPass"]').setAttribute("aria-label",r.type==="text"?"Скрыть пароль":"Показать пароль");break}case"logout":U_();break;case"saveName":N_();break;case"book":oe("book",Dm(dt,i),!0);break;case"road":oe("road",Cm(dt));break;case"settings":s();break;case"fullscreen":(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>ee("Полный экран недоступен"));break;case"audio":case"toggle":t==="audio"?dt.sound||dt.music?(dt.wasSound=dt.sound,dt.wasMusic=dt.music,dt.sound=dt.music=!1):(dt.sound=dt.wasSound??!0,dt.music=dt.wasMusic??!0,!dt.musicVolume&&dt.music&&(dt.musicVolume=24),!dt.sfxVolume&&dt.sound&&(dt.sfxVolume=58)):(dt[e]=!dt[e],e==="music"&&dt.music&&!dt.musicVolume&&(dt.musicVolume=24),e==="sound"&&dt.sound&&!dt.sfxVolume&&(dt.sfxVolume=58)),sa(),$c(),nr(),st?Te():Ji(),t==="toggle"&&s();break;case"practice":oe("practice",$u(dt));break;case"trainR":oe("practice",$u(dt,i));break;case"train":co("train",+vt("#practiceR").value,+vt("#practiceM").value);break;case"play":co("play");break;case"transfer":oe("transfer",we("Продолжить матч?","<p>Управление перейдёт на это устройство. На предыдущем устройстве откроется главное меню.</p>"+gt("takeover","sword","Продолжить здесь","","gold wide")+gt("close","close","Отмена","","wide")));break;case"takeover":ye.active&&_s("transfer",ye.active);break;case"find":_s("find");break;case"newSearch":fo(),_s("find");break;case"share":Hm();break;case"sendLink":Hm(!0);break;case"openRoom":_s("create");break;case"roomGo":Et?.launch();break;case"stopSearch":Et?.online&&Et.cancel();break;case"room":oe("room",ju(dt));break;case"host":PACK.online?_s("create"):Gm();break;case"join":{let r=vt("#invite").value.trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(r)){ee("Проверьте код приглашения");return}PACK.online?_s("join",r):Gm(r);break}case"cancel":Et?.close(),Et=null,Sn();break;case"duo":Si&&Et?.host&&Et.members.length===2&&Et.members.every(r=>r.paired)?co("room",dt.selected,void 0,!0):ee("Для рейтинговой игры нужны два согласия");break;case"begin":Et?.host&&Et.members.length>1?co("room"):ee("Пригласите ещё одного игрока");break;case"copy":navigator.clipboard?navigator.clipboard.writeText(Et.code).then(()=>ee("Код скопирован")).catch(()=>ee("Код · "+Et.code)):ee("Код · "+Et.code);break;case"rulers":oe("rulers",Tm(dt),!0);break;case"ruler":oe("ruler",Am(dt,i));break;case"unlock":if(dt.tokens<Qs(i)){ee("Нужно ещё "+(Qs(i)-dt.tokens)+" печатей");return}dt.open.includes(i)||(dt.tokens-=Qs(i),dt.open.push(i),Qn("learn"));case"pick":dt.open.includes(i)&&(dt.selected=i,sa(),Sn(),Ji());break;case"prev":case"next":dt.selected=dt.open[(dt.open.indexOf(dt.selected)+dt.open.length+(t==="next"?1:-1))%dt.open.length],mo(),sa();break;case"quit":if(st.phase==="end"||le().place&&!Et?.host){fo();break}oe("quit",we("Покинуть турнир?","<p>"+(Et?.host?"Вы хозяин комнаты. Матч завершится у всех игроков.":Et?.online?"Вы сдадитесь. Остальные участники смогут продолжить матч.":Et?"Вашим отрядом продолжит управлять бот.":"Эта партия завершится без наград.")+"</p>"+gt("close","arrow","Продолжить","","wide gold")+gt("exit","gate","Выйти","","wide danger")));break;case"exit":fo();break;case"replay":co(Zn,le().ruler,Zn==="train"?st.mod:void 0);break;case"task":oe("task",ed(le(),st.phase==="fight"||le().ready));break;case"info":dd(i);break;case"hire":Sn(),Bn({type:"buy",slot:i});break;case"choice":Bn({type:"choice",slot:i});break;case"rule":oe("rule",we(Ze[st.mod].name,"<p>"+Ze[st.mod].desc+"</p>"+gt("close","check","В строй","","gold wide")));break;case"mark":{let r=!Ti;$e(),Oe=De,Ti=r,Te();break}case"clear":$e(),Te();break;case"scores":Gc();break;case"log":oe("log",Fm(st,le()));break;case"watch":Sn(),Jn("view:"+st.players.find(r=>r.hp).id);break;case"view":if(!st.players[i].hp){ee("Этот отряд выбыл");return}$e(),Oe=i,ho=-1,Te();break;case"speed":er=er===1?2:er===2?3:1,Te();break;case"go":st.phase==="result"&&!Et&&qm();break;case"ready":if(st.phase!=="deploy")return;if(!le().ready&&le().choices){Jn("task");return}Bn({type:"ready"});break;case"trait":{let r=oa;$e(),i!==r&&(oa=i),Te();break}case"sell":Bn({type:"sell",from:dn});break;case"take":Bn({type:"unequip",from:dn});break}}document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");if(t)Jn(t.dataset.a);else if(n.detail===0&&!Qt&&st){let e=n.target.closest("[data-slot],[data-cell],[data-item]");if(e?.dataset.slot!=null)dd(+e.dataset.slot);else if(e?.dataset.cell!=null)fd(+e.dataset.cell);else if(e?.dataset.item!=null){let i=+e.dataset.item;$e(),di=i,Te()}else n.target===vt("#veil")&&sd()}else n.target===vt("#veil")&&sd()});document.addEventListener("input",n=>{let t=n.target,e=t.dataset.volume,i=t.dataset.sound;if(!e||!i)return;dt[e]=Number(t.value),dt[i]=dt[e]>0;let s=t.closest(".level");s.querySelector("output").value=dt[e]+"%",s.querySelector("button").innerHTML=re(dt[i]?"sound":"mute",19),$c(),sa()});document.addEventListener("change",n=>{if(n.target.id==="quality"){let t=n.target.value;dt.flat=t==="flat",dt.flat||(dt.quality=t),sa(),nr(),st?Te():mo(),!dt.flat&&!wn?.ready&&ee("Пока доступно только двумерное поле")}n.target.dataset.volume&&(n.target.dataset.sound==="sound"&&Qn("move"),st?Te():Ji()),n.target.id==="practiceR"&&(vt("#practiceRD").textContent=Se[+n.target.value].desc),n.target.id==="practiceM"&&(vt("#practiceMD").textContent=Ze[+n.target.value].desc)});document.addEventListener("keydown",n=>{if(n.key==="Escape"){Qt?sd():st&&Jn(dn>=0||di>=0||oa>=0||Ti?"clear":"settings");return}if(n.target.matches("input,select")){n.key==="Enter"&&n.target.id==="nickname"&&Jn("saveName"),n.key==="Enter"&&n.target.id==="invite"&&Jn("join");return}if(!(n.repeat||!st||n.altKey||n.ctrlKey||n.metaKey)){if(n.code==="KeyP"){(!Qt||Qt==="settings")&&Jn(Qt?"close":"settings");return}Qt||n.code==="Space"&&n.target.matches("button:focus-visible")||(n.code==="Space"?(n.preventDefault(),Jn(st.phase==="result"?"go":"ready")):["1","2","3"].includes(n.key)&&Bn({type:"buy",slot:+n.key-1}))}});var Km=[],tr=null,jm=0,Kn=null;function Ki(){clearTimeout(jm),tr?.el&&tr.el.removeAttribute("aria-describedby"),tr=null,vt("#inspect").hidden=!0}function Qm(n,t){if(!st||!Ms)return;let e=Ms.hitUnit(n,t),i=Km.find(a=>a.uid===e&&a.action!=="dead");if(!i)return;let s=st.pairs.find(a=>a.includes(Oe))||st.pairs[0];if(!s)return;let r=i.side?s.find(a=>a!==Oe):Oe,o=st.players[r];if(o)return{p:o,u:{...i,live:st.phase!=="deploy"},key:"u"+e}}function F_(n,t,e){if(!st||Qt||en||Ti||document.hidden)return;let i=n.closest(".lot"),s=n.closest("[data-cell]"),r=le();if(i){let o=+i.querySelector("[data-slot]").dataset.slot;if(r.shop[o]!=null)return{key:"s"+o+"-"+r.bought,p:r,u:Zu(st,r,o),el:i}}if(s){let o=xe(r,+s.dataset.cell);if(o)return{key:"b"+o.uid,p:r,u:o,el:s}}if(n.closest("#field"))return Qm(t,e)}function ud(n,t,e,i=!1){let s=F_(n,t,e);if(!s){Ki();return}if(tr?.key===s.key&&tr.el===s.el&&!i)return;Ki();let r=tr=s,o=()=>{if(r!==tr||Qt||en||!st||r.el&&!r.el.isConnected)return;let a=vt("#inspect");a.innerHTML=Oc(r.p,r.u),a.hidden=!1;let l=a.offsetWidth,c=a.offsetHeight,h=t+20,u=e-c*.56;if(r.el){r.el.setAttribute("aria-describedby","inspect");let d=r.el.getBoundingClientRect();h=d.left+(d.width-l)/2,u=d.top-c-10,u<7&&(d.right+l+15<innerWidth?h=d.right+9:d.left>l+15&&(h=d.left-l-9))}else h+l>innerWidth-8&&(h=t-20-l);a.style.left=Math.round(Math.max(7,Math.min(innerWidth-l-7,h)))+"px",a.style.top=Math.round(Math.max(7,Math.min(innerHeight-c-7,u)))+"px"};i?o():jm=setTimeout(o,105)}vt("#match").addEventListener("pointermove",n=>{n.pointerType==="touch"||en||Qt||(Kn=n.target.closest("#field")?{x:n.clientX,y:n.clientY}:null,ud(n.target,n.clientX,n.clientY))},{passive:!0});vt("#match").addEventListener("pointerleave",()=>{Kn=null,Ki()});vt("#match").addEventListener("focusin",n=>{n.target.matches("[data-cell]:focus-visible,.buy:focus-visible,.info:focus-visible")&&ud(n.target,0,0,!0)});vt("#match").addEventListener("focusout",Ki);window.addEventListener("resize",()=>{Kn=null,Ki()});window.addEventListener("blur",()=>{Kn=null,Ki()});document.addEventListener("pointerdown",()=>{Kn=null,Ki()},{capture:!0,passive:!0});function dd(n){!st||le()?.place||le()?.shopPending||le()?.shop[n]==null||($e(),hd(),oe("offer",Nm(st,le(),n)))}var Wc=(n,t=!1)=>{let e=document.elementFromPoint(n.clientX,n.clientY),i=e?.closest("[data-cell]");return i?+i.dataset.cell:e?.closest("#field")?Ms.pick(n.clientX,n.clientY,t)??-1:e?.closest(".cards")?-2:-1};function fd(n){if(Ti&&n>=0&&n<40){Bn({type:"mark",to:n});return}if(n<20){$e(),Te();return}if(di>=0){Bn({type:"equip",slot:di,to:n});return}if(dn>=0&&dn!==n&&st.phase==="deploy"){Bn({type:"move",from:dn,to:n});return}let t=dn!==n&&xe(le(),n);$e(),t&&(dn=n),Te()}vt("#match").addEventListener("pointerdown",n=>{if(en||Qt||n.button!==0||!st||n.target.closest("[data-a],#detail"))return;let t=n.target.closest("[data-slot],[data-cell],[data-item],#field");if(!t)return;if(t.id==="field"&&!Ti&&dn<0&&di<0){let a=Qm(n.clientX,n.clientY);if(a&&(De!==Oe||a.u.side||st.phase!=="deploy"||le().place)){n.preventDefault(),oe("scout",Ju(a.p,a.u));return}}if(le().place)return;if(De!==Oe){Jn("view:"+De);return}let e=Wc(n),i=t.hasAttribute("data-slot")?+t.dataset.slot:null,s=t.hasAttribute("data-item")?+t.dataset.item:null,r=e>=20?xe(le(),e):null;if(st.phase==="fight"&&e>=0&&e<40)return;if(Ti&&t.id==="field"){fd(Wc(n,!0));return}n.preventDefault();let o=en={x:n.clientX,y:n.clientY,from:e,slot:i,item:s,u:r,pid:n.pointerId};i!=null?setTimeout(()=>{en!==o||en.drag||Qt||le().place||!le().shop.length||dd(i)},430):r&&n.pointerType==="touch"&&!Ti&&di<0&&setTimeout(()=>{en!==o||en.drag||Qt||($e(),hd(),oe("scout",Ju(le(),r)))},445)});vt("#dock").addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointermove",n=>{let t=en;if(!t||t.pid!==n.pointerId||!t.u&&t.slot==null&&t.item==null)return;let e=vt("#drag");!t.drag&&Math.hypot(n.clientX-t.x,n.clientY-t.y)>7&&(t.drag=!0,vt("#detail").hidden=!0,t.u&&t.u.card!==-2&&vt("#match").classList.add("selling"),e.innerHTML=t.item!=null?re(na(le().items[t.item]),35):t.u?Fn(lo(t.u)):bi(st,t.slot)?"?":Fn(Bt[le().shop[t.slot]].model),e.hidden=!1),t.drag&&(e.style.transform="translate("+n.clientX+"px,"+n.clientY+"px) translate(-50%,-75%)",po=Wc(n,!0),document.querySelectorAll(".slot").forEach(i=>i.classList.toggle("selected",+i.dataset.cell===po)))});document.addEventListener("pointercancel",()=>{en&&($e(),Te())});document.addEventListener("pointerup",n=>{let t=en;if(!t||t.pid!==n.pointerId)return;let e=Wc(n,!0);if(en=null,po=-1,vt("#drag").hidden=!0,vt("#match").classList.remove("selling"),Qt){$e(),Te();return}if(t.drag)$e(),e===-2&&t.u?Bn({type:"sell",from:t.from}):e>=20?Bn(t.slot!=null?{type:"buy",slot:t.slot,to:e}:t.item!=null?{type:"equip",slot:t.item,to:e}:{type:"move",from:t.from,to:e}):(Te(),e>=0&&ee("Перетащите на свою половину поля"));else if(t.slot!=null)Bn({type:"buy",slot:t.slot});else if(t.item!=null)if(dn>=20)Bn({type:"equip",slot:t.item,to:dn});else{let i=di;$e(),i!==t.item&&(di=t.item),Te()}else fd(t.from)});window.addEventListener("pagehide",()=>{Et?.online||Et?.close()});window.addEventListener("pageshow",n=>{n.persisted&&Et?.online&&Et.focus()});vt("#dust").innerHTML=Array.from({length:42},(n,t)=>`<i style="left:${Math.random()*100}%;top:${Math.random()*95}%;animation-delay:-${t*2.35}s;animation-duration:${6+Math.random()*9}s"></i>`).join("");$c();Ji();nr();async function B_(){let n=new URLSearchParams(location.search);await ye.refresh(),Uc()?_s("resume"):n.has("account")?Jn(!ye.id&&n.get("account")==="signup"?"signup":"profile"):n.has("ranking")?Jm(0):n.has("room")||n.has("friends")?(Jn("room"),n.has("room")&&(vt("#invite").value=(n.get("room")||"").slice(0,6).toUpperCase())):n.has("play")&&_s("find"),(n.has("room")||n.has("play")||n.has("friends")||n.has("account")||n.has("ranking"))&&history.replaceState(null,"",location.pathname)}if(PACK.online){B_();let n=()=>{!document.hidden&&!st&&!Et&&!Qt&&!ye.loading&&ye.refresh()};window.addEventListener("online",n),document.addEventListener("visibilitychange",n),setInterval(()=>{(ye.id||ye.offline)&&n()},2e4)}setInterval(()=>L_(performance.now()),33);requestAnimationFrame(Zm);function tg(n,t){n.addEventListener("webglcontextlost",e=>{e.preventDefault(),t(!0)}),n.addEventListener("webglcontextrestored",()=>t(!1))}tg(vt("#arena"),n=>{$m=n,nr(),st&&!dt.flat&&n&&ee("Временно включено облегчённое поле")});tg(vt("#figure"),n=>{od=n,ra&&(ra.w=0),mo()});async function O_(){try{wn=new pc(vt("#arena")),wn.reduced=!dt.effects,await wn.load(),nr(),ra=new mc(vt("#figure"),wn.models),mo()}catch(n){console.warn("Задействован запасной режим",n),nr()}}O_();})();
