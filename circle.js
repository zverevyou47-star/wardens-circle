const PACK={"url":"https://zverevyou47-star.github.io/wardens-circle","online":true,"actors":"./actors.bin?v=5ffa3a2f5ab0","world":"./world.bin?v=6d62f9966cab","songs":{"northern":"./northern.mp3?v=2f349e17f1e7","skirmish":"./skirmish.mp3?v=80e18d7219e8","finale":"./finale.mp3?v=163736e71e26"},"sfx":"./tabletop.mp3?v=21a687ee067a","cues":{"click":[0.06,0.14],"piece":[0.3,0.3],"buy":[0.7,0.4],"sell":[1.2,0.48],"equip":[1.78,0.43],"learn":[2.31,0.72],"merge":[3.13,1.36],"launch":[4.59,0.62],"ready":[5.31,0.36],"tick":[5.77,0.16],"blade":[6.03,0.19],"cleave":[6.32,0.26],"steel":[6.68,0.39],"edge":[7.17,0.3],"hit":[7.57,0.25],"heavy":[7.92,0.43],"shield":[8.45,0.63],"shatter":[9.18,0.63],"arrow":[9.91,0.29],"bolt":[10.3,0.31],"stick":[10.71,0.28],"mortar":[11.09,0.7],"blast":[11.89,0.85],"fire":[12.84,0.46],"shock":[13.4,0.32],"thunder":[13.82,0.59],"ice":[14.51,0.43],"vial":[15.04,0.38],"spell":[15.52,0.41],"aura":[16.03,0.74],"heal":[16.87,0.67],"veil":[17.64,0.32],"fall":[18.06,0.51],"ray":[18.67,0.32],"ember":[19.09,0.39],"crackle":[19.58,0.31],"glass":[19.99,0.38],"roots":[20.47,0.54],"chime":[21.11,0.88],"roundWin":[22.09,1.08],"roundLoss":[23.27,0.74],"won":[24.11,2.9],"lost":[27.11,3.29]}};
(()=>{var U1=Object.create;var rp=Object.defineProperty;var k1=Object.getOwnPropertyDescriptor;var N1=Object.getOwnPropertyNames;var F1=Object.getPrototypeOf,B1=Object.prototype.hasOwnProperty;var O1=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var z1=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of N1(e))!B1.call(n,s)&&s!==t&&rp(n,s,{get:()=>e[s],enumerable:!(i=k1(e,s))||i.enumerable});return n};var V1=(n,e,t)=>(t=n!=null?U1(F1(n)):{},z1(e||!n||!n.__esModule?rp(t,"default",{value:n,enumerable:!0}):t,n));var Eg=O1((Tg,Ag)=>{var Sg=function(){var n=function(w,M){var T=236,E=17,b=w,C=t[M],A=null,v=0,x=null,S=[],R={},D=function(O,q){v=b*4+17,A=function(V){for(var J=new Array(V),Q=0;Q<V;Q+=1){J[Q]=new Array(V);for(var oe=0;oe<V;oe+=1)J[Q][oe]=null}return J}(v),U(0,0),U(v-7,0),U(0,v-7),j(),B(),he(O,q),b>=7&&W(O),x==null&&(x=ye(b,C,S)),fe(x,q)},U=function(O,q){for(var V=-1;V<=7;V+=1)if(!(O+V<=-1||v<=O+V))for(var J=-1;J<=7;J+=1)q+J<=-1||v<=q+J||(0<=V&&V<=6&&(J==0||J==6)||0<=J&&J<=6&&(V==0||V==6)||2<=V&&V<=4&&2<=J&&J<=4?A[O+V][q+J]=!0:A[O+V][q+J]=!1)},F=function(){for(var O=0,q=0,V=0;V<8;V+=1){D(!0,V);var J=s.getLostPoint(R);(V==0||O>J)&&(O=J,q=V)}return q},B=function(){for(var O=8;O<v-8;O+=1)A[O][6]==null&&(A[O][6]=O%2==0);for(var q=8;q<v-8;q+=1)A[6][q]==null&&(A[6][q]=q%2==0)},j=function(){for(var O=s.getPatternPosition(b),q=0;q<O.length;q+=1)for(var V=0;V<O.length;V+=1){var J=O[q],Q=O[V];if(A[J][Q]==null)for(var oe=-2;oe<=2;oe+=1)for(var we=-2;we<=2;we+=1)oe==-2||oe==2||we==-2||we==2||oe==0&&we==0?A[J+oe][Q+we]=!0:A[J+oe][Q+we]=!1}},W=function(O){for(var q=s.getBCHTypeNumber(b),V=0;V<18;V+=1){var J=!O&&(q>>V&1)==1;A[Math.floor(V/3)][V%3+v-8-3]=J}for(var V=0;V<18;V+=1){var J=!O&&(q>>V&1)==1;A[V%3+v-8-3][Math.floor(V/3)]=J}},he=function(O,q){for(var V=C<<3|q,J=s.getBCHTypeInfo(V),Q=0;Q<15;Q+=1){var oe=!O&&(J>>Q&1)==1;Q<6?A[Q][8]=oe:Q<8?A[Q+1][8]=oe:A[v-15+Q][8]=oe}for(var Q=0;Q<15;Q+=1){var oe=!O&&(J>>Q&1)==1;Q<8?A[8][v-Q-1]=oe:Q<9?A[8][15-Q-1+1]=oe:A[8][15-Q-1]=oe}A[v-8][8]=!O},fe=function(O,q){for(var V=-1,J=v-1,Q=7,oe=0,we=s.getMaskFunction(q),ce=v-1;ce>0;ce-=2)for(ce==6&&(ce-=1);;){for(var ve=0;ve<2;ve+=1)if(A[J][ce-ve]==null){var N=!1;oe<O.length&&(N=(O[oe]>>>Q&1)==1);var be=we(J,ce-ve);be&&(N=!N),A[J][ce-ve]=N,Q-=1,Q==-1&&(oe+=1,Q=7)}if(J+=V,J<0||v<=J){J-=V,V=-V;break}}},re=function(O,q){for(var V=0,J=0,Q=0,oe=new Array(q.length),we=new Array(q.length),ce=0;ce<q.length;ce+=1){var ve=q[ce].dataCount,N=q[ce].totalCount-ve;J=Math.max(J,ve),Q=Math.max(Q,N),oe[ce]=new Array(ve);for(var be=0;be<oe[ce].length;be+=1)oe[ce][be]=255&O.getBuffer()[be+V];V+=ve;var ze=s.getErrorCorrectPolynomial(N),Oe=a(oe[ce],ze.getLength()-1),ke=Oe.mod(ze);we[ce]=new Array(ze.getLength()-1);for(var be=0;be<we[ce].length;be+=1){var lt=be+ke.getLength()-we[ce].length;we[ce][be]=lt>=0?ke.getAt(lt):0}}for(var Ne=0,be=0;be<q.length;be+=1)Ne+=q[be].totalCount;for(var k=new Array(Ne),I=0,be=0;be<J;be+=1)for(var ce=0;ce<q.length;ce+=1)be<oe[ce].length&&(k[I]=oe[ce][be],I+=1);for(var be=0;be<Q;be+=1)for(var ce=0;ce<q.length;ce+=1)be<we[ce].length&&(k[I]=we[ce][be],I+=1);return k},ye=function(O,q,V){for(var J=o.getRSBlocks(O,q),Q=l(),oe=0;oe<V.length;oe+=1){var we=V[oe];Q.put(we.getMode(),4),Q.put(we.getLength(),s.getLengthInBits(we.getMode(),O)),we.write(Q)}for(var ce=0,oe=0;oe<J.length;oe+=1)ce+=J[oe].dataCount;if(Q.getLengthInBits()>ce*8)throw"code length overflow. ("+Q.getLengthInBits()+">"+ce*8+")";for(Q.getLengthInBits()+4<=ce*8&&Q.put(0,4);Q.getLengthInBits()%8!=0;)Q.putBit(!1);for(;!(Q.getLengthInBits()>=ce*8||(Q.put(T,8),Q.getLengthInBits()>=ce*8));)Q.put(E,8);return re(Q,J)};R.addData=function(O,q){q=q||"Byte";var V=null;switch(q){case"Numeric":V=c(O);break;case"Alphanumeric":V=u(O);break;case"Byte":V=h(O);break;case"Kanji":V=d(O);break;default:throw"mode:"+q}S.push(V),x=null},R.isDark=function(O,q){if(O<0||v<=O||q<0||v<=q)throw O+","+q;return A[O][q]},R.getModuleCount=function(){return v},R.make=function(){if(b<1){for(var O=1;O<40;O++){for(var q=o.getRSBlocks(O,C),V=l(),J=0;J<S.length;J++){var Q=S[J];V.put(Q.getMode(),4),V.put(Q.getLength(),s.getLengthInBits(Q.getMode(),O)),Q.write(V)}for(var oe=0,J=0;J<q.length;J++)oe+=q[J].dataCount;if(V.getLengthInBits()<=oe*8)break}b=O}D(!1,F())},R.createTableTag=function(O,q){O=O||2,q=typeof q>"u"?O*4:q;var V="";V+='<table style="',V+=" border-width: 0px; border-style: none;",V+=" border-collapse: collapse;",V+=" padding: 0px; margin: "+q+"px;",V+='">',V+="<tbody>";for(var J=0;J<R.getModuleCount();J+=1){V+="<tr>";for(var Q=0;Q<R.getModuleCount();Q+=1)V+='<td style="',V+=" border-width: 0px; border-style: none;",V+=" border-collapse: collapse;",V+=" padding: 0px; margin: 0px;",V+=" width: "+O+"px;",V+=" height: "+O+"px;",V+=" background-color: ",V+=R.isDark(J,Q)?"#000000":"#ffffff",V+=";",V+='"/>';V+="</tr>"}return V+="</tbody>",V+="</table>",V},R.createSvgTag=function(O,q,V,J){var Q={};typeof arguments[0]=="object"&&(Q=arguments[0],O=Q.cellSize,q=Q.margin,V=Q.alt,J=Q.title),O=O||2,q=typeof q>"u"?O*4:q,V=typeof V=="string"?{text:V}:V||{},V.text=V.text||null,V.id=V.text?V.id||"qrcode-description":null,J=typeof J=="string"?{text:J}:J||{},J.text=J.text||null,J.id=J.text?J.id||"qrcode-title":null;var oe=R.getModuleCount()*O+q*2,we,ce,ve,N,be="",ze;for(ze="l"+O+",0 0,"+O+" -"+O+",0 0,-"+O+"z ",be+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',be+=Q.scalable?"":' width="'+oe+'px" height="'+oe+'px"',be+=' viewBox="0 0 '+oe+" "+oe+'" ',be+=' preserveAspectRatio="xMinYMin meet"',be+=J.text||V.text?' role="img" aria-labelledby="'+Ie([J.id,V.id].join(" ").trim())+'"':"",be+=">",be+=J.text?'<title id="'+Ie(J.id)+'">'+Ie(J.text)+"</title>":"",be+=V.text?'<description id="'+Ie(V.id)+'">'+Ie(V.text)+"</description>":"",be+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',be+='<path d="',ve=0;ve<R.getModuleCount();ve+=1)for(N=ve*O+q,we=0;we<R.getModuleCount();we+=1)R.isDark(ve,we)&&(ce=we*O+q,be+="M"+ce+","+N+ze);return be+='" stroke="transparent" fill="black"/>',be+="</svg>",be},R.createDataURL=function(O,q){O=O||2,q=typeof q>"u"?O*4:q;var V=R.getModuleCount()*O+q*2,J=q,Q=V-q;return p(V,V,function(oe,we){if(J<=oe&&oe<Q&&J<=we&&we<Q){var ce=Math.floor((oe-J)/O),ve=Math.floor((we-J)/O);return R.isDark(ve,ce)?0:1}else return 1})},R.createImgTag=function(O,q,V){O=O||2,q=typeof q>"u"?O*4:q;var J=R.getModuleCount()*O+q*2,Q="";return Q+="<img",Q+=' src="',Q+=R.createDataURL(O,q),Q+='"',Q+=' width="',Q+=J,Q+='"',Q+=' height="',Q+=J,Q+='"',V&&(Q+=' alt="',Q+=Ie(V),Q+='"'),Q+="/>",Q};var Ie=function(O){for(var q="",V=0;V<O.length;V+=1){var J=O.charAt(V);switch(J){case"<":q+="&lt;";break;case">":q+="&gt;";break;case"&":q+="&amp;";break;case'"':q+="&quot;";break;default:q+=J;break}}return q},se=function(O){var q=1;O=typeof O>"u"?q*2:O;var V=R.getModuleCount()*q+O*2,J=O,Q=V-O,oe,we,ce,ve,N,be={"██":"█","█ ":"▀"," █":"▄","  ":" "},ze={"██":"▀","█ ":"▀"," █":" ","  ":" "},Oe="";for(oe=0;oe<V;oe+=2){for(ce=Math.floor((oe-J)/q),ve=Math.floor((oe+1-J)/q),we=0;we<V;we+=1)N="█",J<=we&&we<Q&&J<=oe&&oe<Q&&R.isDark(ce,Math.floor((we-J)/q))&&(N=" "),J<=we&&we<Q&&J<=oe+1&&oe+1<Q&&R.isDark(ve,Math.floor((we-J)/q))?N+=" ":N+="█",Oe+=O<1&&oe+1>=Q?ze[N]:be[N];Oe+=`
`}return V%2&&O>0?Oe.substring(0,Oe.length-V-1)+Array(V+1).join("▀"):Oe.substring(0,Oe.length-1)};return R.createASCII=function(O,q){if(O=O||1,O<2)return se(q);O-=1,q=typeof q>"u"?O*2:q;var V=R.getModuleCount()*O+q*2,J=q,Q=V-q,oe,we,ce,ve,N=Array(O+1).join("██"),be=Array(O+1).join("  "),ze="",Oe="";for(oe=0;oe<V;oe+=1){for(ce=Math.floor((oe-J)/O),Oe="",we=0;we<V;we+=1)ve=1,J<=we&&we<Q&&J<=oe&&oe<Q&&R.isDark(ce,Math.floor((we-J)/O))&&(ve=0),Oe+=ve?N:be;for(ce=0;ce<O;ce+=1)ze+=Oe+`
`}return ze.substring(0,ze.length-1)},R.renderTo2dContext=function(O,q){q=q||2;for(var V=R.getModuleCount(),J=0;J<V;J++)for(var Q=0;Q<V;Q++)O.fillStyle=R.isDark(J,Q)?"black":"white",O.fillRect(J*q,Q*q,q,q)},R};n.stringToBytesFuncs={default:function(w){for(var M=[],T=0;T<w.length;T+=1){var E=w.charCodeAt(T);M.push(E&255)}return M}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(w,M){var T=function(){for(var b=_(w),C=function(){var B=b.read();if(B==-1)throw"eof";return B},A=0,v={};;){var x=b.read();if(x==-1)break;var S=C(),R=C(),D=C(),U=String.fromCharCode(x<<8|S),F=R<<8|D;v[U]=F,A+=1}if(A!=M)throw A+" != "+M;return v}(),E=63;return function(b){for(var C=[],A=0;A<b.length;A+=1){var v=b.charCodeAt(A);if(v<128)C.push(v);else{var x=T[b.charAt(A)];typeof x=="number"?(x&255)==x?C.push(x):(C.push(x>>>8),C.push(x&255)):C.push(E)}}return C}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=function(){var w=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],M=1335,T=7973,E=21522,b={},C=function(A){for(var v=0;A!=0;)v+=1,A>>>=1;return v};return b.getBCHTypeInfo=function(A){for(var v=A<<10;C(v)-C(M)>=0;)v^=M<<C(v)-C(M);return(A<<10|v)^E},b.getBCHTypeNumber=function(A){for(var v=A<<12;C(v)-C(T)>=0;)v^=T<<C(v)-C(T);return A<<12|v},b.getPatternPosition=function(A){return w[A-1]},b.getMaskFunction=function(A){switch(A){case i.PATTERN000:return function(v,x){return(v+x)%2==0};case i.PATTERN001:return function(v,x){return v%2==0};case i.PATTERN010:return function(v,x){return x%3==0};case i.PATTERN011:return function(v,x){return(v+x)%3==0};case i.PATTERN100:return function(v,x){return(Math.floor(v/2)+Math.floor(x/3))%2==0};case i.PATTERN101:return function(v,x){return v*x%2+v*x%3==0};case i.PATTERN110:return function(v,x){return(v*x%2+v*x%3)%2==0};case i.PATTERN111:return function(v,x){return(v*x%3+(v+x)%2)%2==0};default:throw"bad maskPattern:"+A}},b.getErrorCorrectPolynomial=function(A){for(var v=a([1],0),x=0;x<A;x+=1)v=v.multiply(a([1,r.gexp(x)],0));return v},b.getLengthInBits=function(A,v){if(1<=v&&v<10)switch(A){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+A}else if(v<27)switch(A){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+A}else if(v<41)switch(A){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+A}else throw"type:"+v},b.getLostPoint=function(A){for(var v=A.getModuleCount(),x=0,S=0;S<v;S+=1)for(var R=0;R<v;R+=1){for(var D=0,U=A.isDark(S,R),F=-1;F<=1;F+=1)if(!(S+F<0||v<=S+F))for(var B=-1;B<=1;B+=1)R+B<0||v<=R+B||F==0&&B==0||U==A.isDark(S+F,R+B)&&(D+=1);D>5&&(x+=3+D-5)}for(var S=0;S<v-1;S+=1)for(var R=0;R<v-1;R+=1){var j=0;A.isDark(S,R)&&(j+=1),A.isDark(S+1,R)&&(j+=1),A.isDark(S,R+1)&&(j+=1),A.isDark(S+1,R+1)&&(j+=1),(j==0||j==4)&&(x+=3)}for(var S=0;S<v;S+=1)for(var R=0;R<v-6;R+=1)A.isDark(S,R)&&!A.isDark(S,R+1)&&A.isDark(S,R+2)&&A.isDark(S,R+3)&&A.isDark(S,R+4)&&!A.isDark(S,R+5)&&A.isDark(S,R+6)&&(x+=40);for(var R=0;R<v;R+=1)for(var S=0;S<v-6;S+=1)A.isDark(S,R)&&!A.isDark(S+1,R)&&A.isDark(S+2,R)&&A.isDark(S+3,R)&&A.isDark(S+4,R)&&!A.isDark(S+5,R)&&A.isDark(S+6,R)&&(x+=40);for(var W=0,R=0;R<v;R+=1)for(var S=0;S<v;S+=1)A.isDark(S,R)&&(W+=1);var he=Math.abs(100*W/v/v-50)/5;return x+=he*10,x},b}(),r=function(){for(var w=new Array(256),M=new Array(256),T=0;T<8;T+=1)w[T]=1<<T;for(var T=8;T<256;T+=1)w[T]=w[T-4]^w[T-5]^w[T-6]^w[T-8];for(var T=0;T<255;T+=1)M[w[T]]=T;var E={};return E.glog=function(b){if(b<1)throw"glog("+b+")";return M[b]},E.gexp=function(b){for(;b<0;)b+=255;for(;b>=256;)b-=255;return w[b]},E}();function a(w,M){if(typeof w.length>"u")throw w.length+"/"+M;var T=function(){for(var b=0;b<w.length&&w[b]==0;)b+=1;for(var C=new Array(w.length-b+M),A=0;A<w.length-b;A+=1)C[A]=w[A+b];return C}(),E={};return E.getAt=function(b){return T[b]},E.getLength=function(){return T.length},E.multiply=function(b){for(var C=new Array(E.getLength()+b.getLength()-1),A=0;A<E.getLength();A+=1)for(var v=0;v<b.getLength();v+=1)C[A+v]^=r.gexp(r.glog(E.getAt(A))+r.glog(b.getAt(v)));return a(C,0)},E.mod=function(b){if(E.getLength()-b.getLength()<0)return E;for(var C=r.glog(E.getAt(0))-r.glog(b.getAt(0)),A=new Array(E.getLength()),v=0;v<E.getLength();v+=1)A[v]=E.getAt(v);for(var v=0;v<b.getLength();v+=1)A[v]^=r.gexp(r.glog(b.getAt(v))+C);return a(A,0).mod(b)},E}var o=function(){var w=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],M=function(b,C){var A={};return A.totalCount=b,A.dataCount=C,A},T={},E=function(b,C){switch(C){case t.L:return w[(b-1)*4+0];case t.M:return w[(b-1)*4+1];case t.Q:return w[(b-1)*4+2];case t.H:return w[(b-1)*4+3];default:return}};return T.getRSBlocks=function(b,C){var A=E(b,C);if(typeof A>"u")throw"bad rs block @ typeNumber:"+b+"/errorCorrectionLevel:"+C;for(var v=A.length/3,x=[],S=0;S<v;S+=1)for(var R=A[S*3+0],D=A[S*3+1],U=A[S*3+2],F=0;F<R;F+=1)x.push(M(D,U));return x},T}(),l=function(){var w=[],M=0,T={};return T.getBuffer=function(){return w},T.getAt=function(E){var b=Math.floor(E/8);return(w[b]>>>7-E%8&1)==1},T.put=function(E,b){for(var C=0;C<b;C+=1)T.putBit((E>>>b-C-1&1)==1)},T.getLengthInBits=function(){return M},T.putBit=function(E){var b=Math.floor(M/8);w.length<=b&&w.push(0),E&&(w[b]|=128>>>M%8),M+=1},T},c=function(w){var M=e.MODE_NUMBER,T=w,E={};E.getMode=function(){return M},E.getLength=function(A){return T.length},E.write=function(A){for(var v=T,x=0;x+2<v.length;)A.put(b(v.substring(x,x+3)),10),x+=3;x<v.length&&(v.length-x==1?A.put(b(v.substring(x,x+1)),4):v.length-x==2&&A.put(b(v.substring(x,x+2)),7))};var b=function(A){for(var v=0,x=0;x<A.length;x+=1)v=v*10+C(A.charAt(x));return v},C=function(A){if("0"<=A&&A<="9")return A.charCodeAt(0)-48;throw"illegal char :"+A};return E},u=function(w){var M=e.MODE_ALPHA_NUM,T=w,E={};E.getMode=function(){return M},E.getLength=function(C){return T.length},E.write=function(C){for(var A=T,v=0;v+1<A.length;)C.put(b(A.charAt(v))*45+b(A.charAt(v+1)),11),v+=2;v<A.length&&C.put(b(A.charAt(v)),6)};var b=function(C){if("0"<=C&&C<="9")return C.charCodeAt(0)-48;if("A"<=C&&C<="Z")return C.charCodeAt(0)-65+10;switch(C){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+C}};return E},h=function(w){var M=e.MODE_8BIT_BYTE,T=w,E=n.stringToBytes(w),b={};return b.getMode=function(){return M},b.getLength=function(C){return E.length},b.write=function(C){for(var A=0;A<E.length;A+=1)C.put(E[A],8)},b},d=function(w){var M=e.MODE_KANJI,T=w,E=n.stringToBytesFuncs.SJIS;if(!E)throw"sjis not supported.";(function(A,v){var x=E(A);if(x.length!=2||(x[0]<<8|x[1])!=v)throw"sjis not supported."})("友",38726);var b=E(w),C={};return C.getMode=function(){return M},C.getLength=function(A){return~~(b.length/2)},C.write=function(A){for(var v=b,x=0;x+1<v.length;){var S=(255&v[x])<<8|255&v[x+1];if(33088<=S&&S<=40956)S-=33088;else if(57408<=S&&S<=60351)S-=49472;else throw"illegal char at "+(x+1)+"/"+S;S=(S>>>8&255)*192+(S&255),A.put(S,13),x+=2}if(x<v.length)throw"illegal char at "+(x+1)},C},f=function(){var w=[],M={};return M.writeByte=function(T){w.push(T&255)},M.writeShort=function(T){M.writeByte(T),M.writeByte(T>>>8)},M.writeBytes=function(T,E,b){E=E||0,b=b||T.length;for(var C=0;C<b;C+=1)M.writeByte(T[C+E])},M.writeString=function(T){for(var E=0;E<T.length;E+=1)M.writeByte(T.charCodeAt(E))},M.toByteArray=function(){return w},M.toString=function(){var T="";T+="[";for(var E=0;E<w.length;E+=1)E>0&&(T+=","),T+=w[E];return T+="]",T},M},g=function(){var w=0,M=0,T=0,E="",b={},C=function(v){E+=String.fromCharCode(A(v&63))},A=function(v){if(!(v<0)){if(v<26)return 65+v;if(v<52)return 97+(v-26);if(v<62)return 48+(v-52);if(v==62)return 43;if(v==63)return 47}throw"n:"+v};return b.writeByte=function(v){for(w=w<<8|v&255,M+=8,T+=1;M>=6;)C(w>>>M-6),M-=6},b.flush=function(){if(M>0&&(C(w<<6-M),w=0,M=0),T%3!=0)for(var v=3-T%3,x=0;x<v;x+=1)E+="="},b.toString=function(){return E},b},_=function(w){var M=w,T=0,E=0,b=0,C={};C.read=function(){for(;b<8;){if(T>=M.length){if(b==0)return-1;throw"unexpected end of file./"+b}var v=M.charAt(T);if(T+=1,v=="=")return b=0,-1;if(v.match(/^\s$/))continue;E=E<<6|A(v.charCodeAt(0)),b+=6}var x=E>>>b-8&255;return b-=8,x};var A=function(v){if(65<=v&&v<=90)return v-65;if(97<=v&&v<=122)return v-97+26;if(48<=v&&v<=57)return v-48+52;if(v==43)return 62;if(v==47)return 63;throw"c:"+v};return C},m=function(w,M){var T=w,E=M,b=new Array(w*M),C={};C.setPixel=function(S,R,D){b[R*T+S]=D},C.write=function(S){S.writeString("GIF87a"),S.writeShort(T),S.writeShort(E),S.writeByte(128),S.writeByte(0),S.writeByte(0),S.writeByte(0),S.writeByte(0),S.writeByte(0),S.writeByte(255),S.writeByte(255),S.writeByte(255),S.writeString(","),S.writeShort(0),S.writeShort(0),S.writeShort(T),S.writeShort(E),S.writeByte(0);var R=2,D=v(R);S.writeByte(R);for(var U=0;D.length-U>255;)S.writeByte(255),S.writeBytes(D,U,255),U+=255;S.writeByte(D.length-U),S.writeBytes(D,U,D.length-U),S.writeByte(0),S.writeString(";")};var A=function(S){var R=S,D=0,U=0,F={};return F.write=function(B,j){if(B>>>j)throw"length over";for(;D+j>=8;)R.writeByte(255&(B<<D|U)),j-=8-D,B>>>=8-D,U=0,D=0;U=B<<D|U,D=D+j},F.flush=function(){D>0&&R.writeByte(U)},F},v=function(S){for(var R=1<<S,D=(1<<S)+1,U=S+1,F=x(),B=0;B<R;B+=1)F.add(String.fromCharCode(B));F.add(String.fromCharCode(R)),F.add(String.fromCharCode(D));var j=f(),W=A(j);W.write(R,U);var he=0,fe=String.fromCharCode(b[he]);for(he+=1;he<b.length;){var re=String.fromCharCode(b[he]);he+=1,F.contains(fe+re)?fe=fe+re:(W.write(F.indexOf(fe),U),F.size()<4095&&(F.size()==1<<U&&(U+=1),F.add(fe+re)),fe=re)}return W.write(F.indexOf(fe),U),W.write(D,U),W.flush(),j.toByteArray()},x=function(){var S={},R=0,D={};return D.add=function(U){if(D.contains(U))throw"dup key:"+U;S[U]=R,R+=1},D.size=function(){return R},D.indexOf=function(U){return S[U]},D.contains=function(U){return typeof S[U]<"u"},D};return C},p=function(w,M,T){for(var E=m(w,M),b=0;b<M;b+=1)for(var C=0;C<w;C+=1)E.setPixel(C,b,T(C,b));var A=f();E.write(A);for(var v=g(),x=A.toByteArray(),S=0;S<x.length;S+=1)v.writeByte(x[S]);return v.flush(),"data:image/gif;base64,"+v};return n}();(function(){Sg.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var i=[],s=0;s<t.length;s++){var r=t.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|t.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof Tg=="object"&&(Ag.exports=n())})(function(){return Sg})});var nc="174";var Dp=0,ku=1,Up=2;var Nu=1,ya=2,Gi=3,ds=0,In=1,Ct=2,ys=0,ci=1,un=2,Fu=3,Bu=4,kp=5,Os=100,Np=101,Fp=102,Bp=103,Op=104,zp=200,Vp=201,Hp=202,Gp=203,Pl=204,Ll=205,Wp=206,$p=207,Xp=208,qp=209,Zp=210,Yp=211,Jp=212,jp=213,Kp=214,ic=0,sc=1,rc=2,dr=3,ac=4,oc=5,lc=6,cc=7,Ou=0,Qp=1,em=2,_s=0,tm=1,nm=2,im=3,sm=4,rm=5,am=6,om=7;var zu=300,_r=301,br=302,hc=303,uc=304,So=306,Dl=1e3,Bs=1001,Ul=1002,zn=1003,lm=1004;var To=1005;var Jn=1006,dc=1007;var $s=1008;var Wi=1009,Vu=1010,Hu=1011,_a=1012,fc=1013,Xs=1014,Ci=1015,ba=1016,pc=1017,mc=1018,Mr=1020,Gu=35902,Wu=1021,$u=1022,fi=1023,Xu=1024,qu=1025,ur=1026,fr=1027,gc=1028,vc=1029,Zu=1030,xc=1031;var yc=1033,Ao=33776,Eo=33777,Co=33778,Ro=33779,_c=35840,bc=35841,Mc=35842,wc=35843,Sc=36196,Tc=37492,Ac=37496,Ec=37808,Cc=37809,Rc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Uc=37815,kc=37816,Nc=37817,Fc=37818,Bc=37819,Oc=37820,zc=37821,Io=36492,Vc=36494,Hc=36495,Yu=36283,Gc=36284,Wc=36285,$c=36286;var oo=2300,kl=2301,Il=2302,Eu=2400,Cu=2401,Ru=2402;var cm=3200,hm=3201;var Ju=0,um=1,bs="",Jt="srgb",fs="srgb-linear",lo="linear",wt="srgb";var hr=7680;var Iu=519,dm=512,fm=513,pm=514,ju=515,mm=516,gm=517,vm=518,xm=519,Nl=35044,pi=35048;var Ku="300 es",Oi=2e3,co=2001;var ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ap=1234567,ro=Math.PI/180,da=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Qu(n,e){return(n%e+e)%e}function H1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function G1(n,e,t){return n!==e?(t-n)/(e-n):0}function ao(n,e,t){return(1-t)*n+t*e}function W1(n,e,t,i){return ao(n,e,1-Math.exp(-t*i))}function $1(n,e=1){return e-Math.abs(Qu(n,e*2)-e)}function X1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function q1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Z1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Y1(n,e){return n+Math.random()*(e-n)}function J1(n){return n*(.5-Math.random())}function j1(n){n!==void 0&&(ap=n);let e=ap+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function K1(n){return n*ro}function Q1(n){return n*da}function ev(n){return(n&n-1)===0&&n!==0}function tv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function iv(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Po={DEG2RAD:ro,RAD2DEG:da,generateUUID:hs,clamp:nt,euclideanModulo:Qu,mapLinear:H1,inverseLerp:G1,lerp:ao,damp:W1,pingpong:$1,smoothstep:X1,smootherstep:q1,randInt:Z1,randFloat:Y1,randFloatSpread:J1,seededRandom:j1,degToRad:K1,radToDeg:Q1,isPowerOfTwo:ev,ceilPowerOfTwo:tv,floorPowerOfTwo:nv,setQuaternionFromProperEuler:iv,normalize:Mt,denormalize:Ai},We=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],w=s[1],M=s[4],T=s[7],E=s[2],b=s[5],C=s[8];return r[0]=a*_+o*w+l*E,r[3]=a*m+o*M+l*b,r[6]=a*p+o*T+l*C,r[1]=c*_+u*w+h*E,r[4]=c*m+u*M+h*b,r[7]=c*p+u*T+h*C,r[2]=d*_+f*w+g*E,r[5]=d*m+f*M+g*b,r[8]=d*p+f*T+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(su.makeScale(e,t)),this}rotate(e){return this.premultiply(su.makeRotation(-e)),this}translate(e,t){return this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},su=new Je;function ed(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ym(){let n=ho("canvas");return n.style.display="block",n}var op={};function qs(n){n in op||(op[n]=!0,console.warn(n))}function _m(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function bm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var lp=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cp=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sv(){let n={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?lo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fs]:{primaries:e,whitePoint:i,transfer:lo,toXYZ:lp,fromXYZ:cp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:lp,fromXYZ:cp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var ft=sv();function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zr,Fl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zr===void 0&&(Zr=ho("canvas")),Zr.width=e.width,Zr.height=e.height;let i=Zr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Zr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(us(t[i]/255)*255):t[i]=us(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rv=0,fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ru(s[a].image)):r.push(ru(s[a]))}else r=ru(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var av=0,Rn=class n extends ps{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Bs,s=Bs,r=Jn,a=$s,o=fi,l=Wi,c=n.DEFAULT_ANISOTROPY,u=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=hs(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dl:e.x=e.x-Math.floor(e.x);break;case Bs:e.x=e.x<0?0:1;break;case Ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dl:e.y=e.y-Math.floor(e.y);break;case Bs:e.y=e.y<0?0:1;break;case Ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=zu;Rn.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,T=(f+1)/2,E=(p+1)/2,b=(u+d)/4,C=(h+_)/4,A=(g+m)/4;return M>T&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=C/i):T>E?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=b/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=C/r,s=A/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-_)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends ps{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},uo=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let m=1-o,p=l*d+c*f+u*g+h*_,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),b=Math.atan2(E,p*w);m=Math.sin(m*b)/E,o=Math.sin(o*b)/E}let T=o*w;if(l=l*m+d*T,c=c*m+f*T,u=u*m+g*T,h=h*m+_*T,m===1-o){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new G,hp=new Ei,Vn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ll.copy(i.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ya),cl.subVectors(this.max,Ya),Yr.subVectors(e.a,Ya),Jr.subVectors(e.b,Ya),jr.subVectors(e.c,Ya),Ls.subVectors(Jr,Yr),Ds.subVectors(jr,Jr),ar.subVectors(Yr,jr);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-ar.z,ar.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,ar.z,0,-ar.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-ar.y,ar.x,0];return!ou(t,Yr,Jr,jr,cl)||(t=[1,0,0,0,1,0,0,0,1],!ou(t,Yr,Jr,jr,cl))?!1:(hl.crossVectors(Ls,Ds),t=[hl.x,hl.y,hl.z],ou(t,Yr,Jr,jr,cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ss=[new G,new G,new G,new G,new G,new G,new G,new G],wi=new G,ll=new Vn,Yr=new G,Jr=new G,jr=new G,Ls=new G,Ds=new G,ar=new G,Ya=new G,cl=new G,hl=new G,or=new G;function ou(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){or.fromArray(n,r);let o=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),u=i.dot(or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ov=new Vn,Ja=new G,lu=new G,zs=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ov.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ja.subVectors(e,this.center);let t=Ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ja,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ja.copy(e.center).add(lu)),this.expandByPoint(Ja.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},rs=new G,cu=new G,ul=new G,Us=new G,hu=new G,dl=new G,uu=new G,fo=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cu.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(cu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ul),o=Us.dot(this.direction),l=-Us.dot(ul),c=Us.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cu).addScaledVector(ul,d),f}intersectSphere(e,t){rs.subVectors(e.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,s,r){hu.subVectors(t,e),dl.subVectors(i,e),uu.crossVectors(hu,dl);let a=this.direction.dot(uu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Us.subVectors(this.origin,e);let l=o*this.direction.dot(dl.crossVectors(Us,dl));if(l<0)return null;let c=o*this.direction.dot(hu.cross(Us));if(c<0||l+c>a)return null;let u=-o*Us.dot(uu);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,f,g,_,m)}set(e,t,i,s,r,a,o,l,c,u,h,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),a=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lv,e,cv)}lookAt(e,t,i){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ks.crossVectors(i,Zn),ks.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ks.crossVectors(i,Zn)),ks.normalize(),fl.crossVectors(Zn,ks),s[0]=ks.x,s[4]=fl.x,s[8]=Zn.x,s[1]=ks.y,s[5]=fl.y,s[9]=Zn.y,s[2]=ks.z,s[6]=fl.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],w=i[3],M=i[7],T=i[11],E=i[15],b=s[0],C=s[4],A=s[8],v=s[12],x=s[1],S=s[5],R=s[9],D=s[13],U=s[2],F=s[6],B=s[10],j=s[14],W=s[3],he=s[7],fe=s[11],re=s[15];return r[0]=a*b+o*x+l*U+c*W,r[4]=a*C+o*S+l*F+c*he,r[8]=a*A+o*R+l*B+c*fe,r[12]=a*v+o*D+l*j+c*re,r[1]=u*b+h*x+d*U+f*W,r[5]=u*C+h*S+d*F+f*he,r[9]=u*A+h*R+d*B+f*fe,r[13]=u*v+h*D+d*j+f*re,r[2]=g*b+_*x+m*U+p*W,r[6]=g*C+_*S+m*F+p*he,r[10]=g*A+_*R+m*B+p*fe,r[14]=g*v+_*D+m*j+p*re,r[3]=w*b+M*x+T*U+E*W,r[7]=w*C+M*S+T*F+E*he,r[11]=w*A+M*R+T*B+E*fe,r[15]=w*v+M*D+T*j+E*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*o*d+i*c*d+s*o*f-i*l*f)+_*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+m*(+t*c*h-t*o*f-r*a*h+i*a*f+r*o*u-i*c*u)+p*(-s*o*u-t*l*h+t*o*d+s*a*h-i*a*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],w=h*m*c-_*d*c+_*l*f-o*m*f-h*l*p+o*d*p,M=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,T=u*_*c-g*h*c+g*o*f-a*_*f-u*o*p+a*h*p,E=g*h*l-u*_*l-g*o*d+a*_*d+u*o*m-a*h*m,b=t*w+i*M+s*T+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=w*C,e[1]=(_*d*r-h*m*r-_*s*f+i*m*f+h*s*p-i*d*p)*C,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*C,e[3]=(h*l*r-o*d*r-h*s*c+i*d*c+o*s*f-i*l*f)*C,e[4]=M*C,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*C,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*f+t*l*f)*C,e[8]=T*C,e[9]=(g*h*r-u*_*r-g*i*f+t*_*f+u*i*p-t*h*p)*C,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*p+t*o*p)*C,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*f-t*o*f)*C,e[12]=E*C,e[13]=(u*_*s-g*h*s+g*i*d-t*_*d-u*i*m+t*h*m)*C,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*m-t*o*m)*C,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,_=a*u,m=a*h,p=o*h,w=l*c,M=l*u,T=l*h,E=i.x,b=i.y,C=i.z;return s[0]=(1-(_+p))*E,s[1]=(f+T)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(f-T)*b,s[5]=(1-(d+p))*b,s[6]=(m+w)*b,s[7]=0,s[8]=(g+M)*C,s[9]=(m-w)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Kr.set(s[0],s[1],s[2]).length(),a=Kr.set(s[4],s[5],s[6]).length(),o=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Si.copy(this);let c=1/r,u=1/a,h=1/o;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Oi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(o===Oi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===co)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Oi){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*c,f=(i+s)*u,g,_;if(o===Oi)g=(a+r)*h,_=-2*h;else if(o===co)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Kr=new G,Si=new it,lv=new G(0,0,0),cv=new G(1,1,1),ks=new G,fl=new G,Zn=new G,up=new it,dp=new Ei,jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return up.makeRotationFromQuaternion(e),this.setFromRotationMatrix(up,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dp.setFromEuler(this),this.setFromQuaternion(dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hv=0,fp=new G,Qr=new Ei,as=new it,pl=new G,ja=new G,uv=new G,dv=new Ei,pp=new G(1,0,0),mp=new G(0,1,0),gp=new G(0,0,1),vp={type:"added"},fv={type:"removed"},ea={type:"childadded",child:null},du={type:"childremoved",child:null},At=class n extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new jn,i=new Ei,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Je}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(pp,e)}rotateY(e){return this.rotateOnAxis(mp,e)}rotateZ(e){return this.rotateOnAxis(gp,e)}translateOnAxis(e,t){return fp.copy(e).applyQuaternion(this.quaternion),this.position.add(fp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pp,e)}translateY(e){return this.translateOnAxis(mp,e)}translateZ(e){return this.translateOnAxis(gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pl.copy(e):pl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(ja,pl,this.up):as.lookAt(pl,ja,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(as),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),ea.child=e,this.dispatchEvent(ea),ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fv),du.child=e,this.dispatchEvent(du),du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,uv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,dv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new G(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new G,os=new G,fu=new G,ls=new G,ta=new G,na=new G,xp=new G,pu=new G,mu=new G,gu=new G,vu=new ct,xu=new ct,yu=new ct,cs=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ti.subVectors(s,t),os.subVectors(i,t),fu.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(os),l=Ti.dot(fu),c=os.dot(os),u=os.dot(fu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return vu.setScalar(0),xu.setScalar(0),yu.setScalar(0),vu.fromBufferAttribute(e,t),xu.fromBufferAttribute(e,i),yu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vu,r.x),a.addScaledVector(xu,r.y),a.addScaledVector(yu,r.z),a}static isFrontFacing(e,t,i,s){return Ti.subVectors(i,t),os.subVectors(e,t),Ti.cross(os).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ti.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ta.subVectors(s,i),na.subVectors(r,i),pu.subVectors(e,i);let l=ta.dot(pu),c=na.dot(pu);if(l<=0&&c<=0)return t.copy(i);mu.subVectors(e,s);let u=ta.dot(mu),h=na.dot(mu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(ta,a);gu.subVectors(e,r);let f=ta.dot(gu),g=na.dot(gu);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(na,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return xp.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(xp,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(i).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},ml={h:0,s:0,l:0};function _u(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=Qu(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=_u(a,r,e+1/3),this.g=_u(a,r,e),this.b=_u(a,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=wm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return ft.fromWorkingColorSpace(yn.copy(this),e),Math.round(nt(yn.r*255,0,255))*65536+Math.round(nt(yn.g*255,0,255))*256+Math.round(nt(yn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Jt){ft.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(ml);let i=ao(Ns.h,ml.h,t),s=ao(Ns.s,ml.s,t),r=ao(Ns.l,ml.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ve;Ve.NAMES=wm;var pv=0,ms=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=ci,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Ll,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(i.blending=this.blending),this.side!==ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ll&&(i.blendDst=this.blendDst),this.blendEquation!==Os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},cn=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new G,gl=new We,mv=0,pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nl,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}};var po=class extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var mo=class extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},gv=0,oi=new it,bu=new At,ia=new G,Yn=new Vn,Ka=new Vn,nn=new G,Et=class n extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?mo:po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return bu.lookAt(e),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Yn.min,Ka.min),Yn.expandByPoint(nn),nn.addVectors(Yn.max,Ka.max),Yn.expandByPoint(nn)):(Yn.expandByPoint(Ka.min),Yn.expandByPoint(Ka.max))}Yn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)nn.fromBufferAttribute(o,c),l&&(ia.fromBufferAttribute(e,c),nn.add(ia)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new G,l[A]=new G;let c=new G,u=new G,h=new G,d=new We,f=new We,g=new We,_=new G,m=new G;function p(A,v,x){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,x),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,x),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(S),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(S),o[A].add(_),o[v].add(_),o[x].add(_),l[A].add(m),l[v].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,v=w.length;A<v;++A){let x=w[A],S=x.start,R=x.count;for(let D=S,U=S+R;D<U;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new G,T=new G,E=new G,b=new G;function C(A){E.fromBufferAttribute(s,A),b.copy(E);let v=o[A];M.copy(v),M.sub(E.multiplyScalar(E.dot(v))).normalize(),T.crossVectors(b,v);let S=T.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,S)}for(let A=0,v=w.length;A<v;++A){let x=w[A],S=x.start,R=x.count;for(let D=S,U=S+R;D<U;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new pt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yp=new it,lr=new fo,vl=new zs,_p=new G,xl=new G,yl=new G,_l=new G,Mu=new G,bl=new G,bp=new G,Ml=new G,st=class extends At{constructor(e=new Et,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Mu.fromBufferAttribute(h,e),a?bl.addScaledVector(Mu,u):bl.addScaledVector(Mu.sub(t),u))}t.add(bl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(vl.containsPoint(lr.origin)===!1&&(lr.intersectSphere(vl,_p)===null||lr.origin.distanceToSquared(_p)>(e.far-e.near)**2))&&(yp.copy(r).invert(),lr.copy(e.ray).applyMatrix4(yp),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=w,E=M;T<E;T+=3){let b=o.getX(T),C=o.getX(T+1),A=o.getX(T+2);s=wl(this,p,e,i,c,u,h,b,C,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=o.getX(m),M=o.getX(m+1),T=o.getX(m+2);s=wl(this,a,e,i,c,u,h,w,M,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=w,E=M;T<E;T+=3){let b=T,C=T+1,A=T+2;s=wl(this,p,e,i,c,u,h,b,C,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=m,M=m+1,T=m+2;s=wl(this,a,e,i,c,u,h,w,M,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function vv(n,e,t,i,s,r,a,o){let l;if(e.side===In?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ds,o),l===null)return null;Ml.copy(o),Ml.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ml);return c<t.near||c>t.far?null:{distance:c,point:Ml.clone(),object:n}}function wl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,xl),n.getVertexPosition(l,yl),n.getVertexPosition(c,_l);let u=vv(n,e,t,i,xl,yl,_l,bp);if(u){let h=new G;cs.getBarycoord(bp,xl,yl,_l,h),s&&(u.uv=cs.getInterpolatedAttribute(s,o,l,c,h,new We)),r&&(u.uv1=cs.getInterpolatedAttribute(r,o,l,c,h,new We)),a&&(u.normal=cs.getInterpolatedAttribute(a,o,l,c,h,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};cs.getNormal(xl,yl,_l,d.normal),u.face=d,u.barycoord=h}return u}var zi=class n extends Et{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function g(_,m,p,w,M,T,E,b,C,A,v){let x=T/C,S=E/A,R=T/2,D=E/2,U=b/2,F=C+1,B=A+1,j=0,W=0,he=new G;for(let fe=0;fe<B;fe++){let re=fe*S-D;for(let ye=0;ye<F;ye++){let Ie=ye*x-R;he[_]=Ie*w,he[m]=re*M,he[p]=U,c.push(he.x,he.y,he.z),he[_]=0,he[m]=0,he[p]=b>0?1:-1,u.push(he.x,he.y,he.z),h.push(ye/C),h.push(1-fe/A),j+=1}}for(let fe=0;fe<A;fe++)for(let re=0;re<C;re++){let ye=d+re+F*fe,Ie=d+re+F*(fe+1),se=d+(re+1)+F*(fe+1),O=d+(re+1)+F*fe;l.push(ye,Ie,O),l.push(Ie,se,O),W+=6}o.addGroup(f,W,v),f+=W,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=wr(n[t]);for(let s in i)e[s]=i[s]}return e}function xv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function td(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Sm={clone:wr,merge:bn},yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yv,this.fragmentShader=_v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=xv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},go=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new G,Mp=new We,wp=new We,En=class extends go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,wp),t.subVectors(wp,Mp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sa=-90,ra=1,zl=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(sa,ra,e,t);s.layers=this.layers,this.add(s);let r=new En(sa,ra,e,t);r.layers=this.layers,this.add(r);let a=new En(sa,ra,e,t);a.layers=this.layers,this.add(a);let o=new En(sa,ra,e,t);o.layers=this.layers,this.add(o);let l=new En(sa,ra,e,t);l.layers=this.layers,this.add(l);let c=new En(sa,ra,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},vo=class extends Rn{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:_r,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vl=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:ys});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===$s&&(t.minFilter=Jn),new zl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Cn=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},bv={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Vs=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ga=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new G,gs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ai(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hs=class extends ms{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},aa,Qa=new G,oa=new G,la=new G,ca=new We,eo=new We,Tm=new it,Sl=new G,to=new G,Tl=new G,Sp=new We,wu=new We,Tp=new We,pr=class extends At{constructor(e=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",aa===void 0){aa=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ga(t,5);aa.setIndex([0,1,2,0,2,3]),aa.setAttribute("position",new gs(i,3,0,!1)),aa.setAttribute("uv",new gs(i,2,3,!1))}this.geometry=aa,this.material=e,this.center=new We(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oa.setFromMatrixScale(this.matrixWorld),Tm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),la.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oa.multiplyScalar(-la.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Al(Sl.set(-.5,-.5,0),la,a,oa,s,r),Al(to.set(.5,-.5,0),la,a,oa,s,r),Al(Tl.set(.5,.5,0),la,a,oa,s,r),Sp.set(0,0),wu.set(1,0),Tp.set(1,1);let o=e.ray.intersectTriangle(Sl,to,Tl,!1,Qa);if(o===null&&(Al(to.set(-.5,.5,0),la,a,oa,s,r),wu.set(0,1),o=e.ray.intersectTriangle(Sl,Tl,to,!1,Qa),o===null))return;let l=e.ray.origin.distanceTo(Qa);l<e.near||l>e.far||t.push({distance:l,point:Qa.clone(),uv:cs.getInterpolation(Qa,Sl,to,Tl,Sp,wu,Tp,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Al(n,e,t,i,s,r){ca.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(eo.x=r*ca.x-s*ca.y,eo.y=s*ca.x+r*ca.y):eo.copy(ca),n.copy(e),n.x+=eo.x,n.y+=eo.y,n.applyMatrix4(Tm)}var Hl=class extends Rn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=zn,u=zn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends pt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ha=new it,Ap=new it,El=[],Ep=new Vn,Mv=new it,no=new st,io=new zs,Nt=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Mv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ha),Ep.copy(e.boundingBox).applyMatrix4(ha),this.boundingBox.union(Ep)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ha),io.copy(e.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ha),Ap.multiplyMatrices(i,ha),no.matrixWorld=Ap,no.raycast(e,El);for(let a=0,o=El.length;a<o;a++){let l=El[a];l.instanceId=r,l.object=this,t.push(l)}El.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hl(new Float32Array(s*this.count),s,this.count,gc,Ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Su=new G,wv=new G,Sv=new Je,li=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Su.subVectors(i,t).cross(wv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Su),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sv.getNormalMatrix(e),s=this.coplanarPoint(Su).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new zs,Cl=new G,va=class{constructor(e=new li,t=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],w=s[13],M=s[14],T=s[15];if(i[0].setComponents(l-r,d-c,m-f,T-p).normalize(),i[1].setComponents(l+r,d+c,m+f,T+p).normalize(),i[2].setComponents(l+a,d+u,m+g,T+w).normalize(),i[3].setComponents(l-a,d-u,m-g,T-w).normalize(),i[4].setComponents(l-o,d-h,m-_,T-M).normalize(),t===Oi)i[5].setComponents(l+o,d+h,m+_,T+M).normalize();else if(t===co)i[5].setComponents(o,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){return cr.center.set(0,0,0),cr.radius=.7071067811865476,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Cl.x=s.normal.x>0?e.max.x:e.min.x,Cl.y=s.normal.y>0?e.max.y:e.min.y,Cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _n=class extends Rn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xo=class extends Rn{constructor(e,t,i,s,r,a,o,l,c,u=ur){if(u!==ur&&u!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ur&&(i=Xs),i===void 0&&u===fr&&(i=Mr),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zn,this.minFilter=l!==void 0?l:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var mr=class n extends Et{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new G,u=new We;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vi=class n extends Et{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,_=[],m=i/2,p=0;w(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function w(){let T=new G,E=new G,b=0,C=(t-e)/i;for(let A=0;A<=r;A++){let v=[],x=A/r,S=x*(t-e)+e;for(let R=0;R<=s;R++){let D=R/s,U=D*l+o,F=Math.sin(U),B=Math.cos(U);E.x=S*F,E.y=-x*i+m,E.z=S*B,h.push(E.x,E.y,E.z),T.set(F,C,B).normalize(),d.push(T.x,T.y,T.z),f.push(D,1-x),v.push(g++)}_.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let x=_[v][A],S=_[v+1][A],R=_[v+1][A+1],D=_[v][A+1];(e>0||v!==0)&&(u.push(x,S,D),b+=3),(t>0||v!==r-1)&&(u.push(S,R,D),b+=3)}c.addGroup(p,b,0),p+=b}function M(T){let E=g,b=new We,C=new G,A=0,v=T===!0?e:t,x=T===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;let S=g;for(let R=0;R<=s;R++){let U=R/s*l+o,F=Math.cos(U),B=Math.sin(U);C.x=v*B,C.y=m*x,C.z=v*F,h.push(C.x,C.y,C.z),d.push(0,x,0),b.x=F*.5+.5,b.y=B*.5*x+.5,f.push(b.x,b.y),g++}for(let R=0;R<s;R++){let D=E+R,U=S+R;T===!0?u.push(U,U+1,D):u.push(U+1,U,D),A+=3}c.addGroup(p,A,T===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yo=class n extends Et{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let M=new G,T=new G,E=new G;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],T),f(t[b+2],E),l(M,T,E,w)}function l(w,M,T,E){let b=E+1,C=[];for(let A=0;A<=b;A++){C[A]=[];let v=w.clone().lerp(T,A/b),x=M.clone().lerp(T,A/b),S=b-A;for(let R=0;R<=S;R++)R===0&&A===b?C[A][R]=v:C[A][R]=v.clone().lerp(x,R/S)}for(let A=0;A<b;A++)for(let v=0;v<2*(b-A)-1;v++){let x=Math.floor(v/2);v%2===0?(d(C[A][x+1]),d(C[A+1][x]),d(C[A][x])):(d(C[A][x+1]),d(C[A+1][x+1]),d(C[A+1][x]))}}function c(w){let M=new G;for(let T=0;T<r.length;T+=3)M.x=r[T+0],M.y=r[T+1],M.z=r[T+2],M.normalize().multiplyScalar(w),r[T+0]=M.x,r[T+1]=M.y,r[T+2]=M.z}function u(){let w=new G;for(let M=0;M<r.length;M+=3){w.x=r[M+0],w.y=r[M+1],w.z=r[M+2];let T=m(w)/2/Math.PI+.5,E=p(w)/Math.PI+.5;a.push(T,1-E)}g(),h()}function h(){for(let w=0;w<a.length;w+=6){let M=a[w+0],T=a[w+2],E=a[w+4],b=Math.max(M,T,E),C=Math.min(M,T,E);b>.9&&C<.1&&(M<.2&&(a[w+0]+=1),T<.2&&(a[w+2]+=1),E<.2&&(a[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,M){let T=w*3;M.x=e[T+0],M.y=e[T+1],M.z=e[T+2]}function g(){let w=new G,M=new G,T=new G,E=new G,b=new We,C=new We,A=new We;for(let v=0,x=0;v<r.length;v+=9,x+=6){w.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),T.set(r[v+6],r[v+7],r[v+8]),b.set(a[x+0],a[x+1]),C.set(a[x+2],a[x+3]),A.set(a[x+4],a[x+5]),E.copy(w).add(M).add(T).divideScalar(3);let S=m(E);_(b,x+0,w,S),_(C,x+2,M,S),_(A,x+4,T,S)}}function _(w,M,T,E){E<0&&w.x===1&&(a[M]=w.x-1),T.x===0&&T.z===0&&(a[M]=E/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var gr=class n extends yo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ui=class n extends yo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},hn=class n extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let w=p*d-a;for(let M=0;M<c;M++){let T=M*h-r;g.push(T,-w,0),_.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let M=w+c*p,T=w+c*(p+1),E=w+1+c*(p+1),b=w+1+c*p;f.push(M,T,b),f.push(T,E,b)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},vr=class n extends Et{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new G,g=new We;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let w=p+m,M=w,T=w+i+1,E=w+i+2,b=w+1;o.push(M,T,b),o.push(T,E,b)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _o=class n extends Et{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new G,h=new G,d=new G;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,w=(s+1)*f+g;a.push(_,m,w),a.push(m,p,w)}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ot=class extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gl=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wl=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var xr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends xr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,o=2*t-i;break;case Ru:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:a=e,l=2*i-t;break;case Ru:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,w=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,T=f*m-f*_;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+w*a[c+E]+M*a[l+E]+T*a[h+E];return r}},Xl=class extends xr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},ql=class extends xr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rl(t,this.TimeBufferType),this.values=Rl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Rl(e.times,Array),values:Rl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case kl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Tv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=kl;var Gs=class extends di{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=oo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends di{};Zl.prototype.ValueTypeName="color";var Yl=class extends di{};Yl.prototype.ValueTypeName="number";var Jl=class extends xr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},bo=class extends di{InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends di{constructor(e,t,i){super(e,t,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=oo;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends di{};jl.prototype.ValueTypeName="vector";var Kl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Am=new Kl,Ql=class{constructor(e){this.manager=e!==void 0?e:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yr=class extends xa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Tu=new it,Cp=new G,Rp=new G,ec=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cp),Rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rp),t.updateMatrixWorld(),Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ip=new it,so=new G,Au=new G,Pu=class extends ec{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),so.setFromMatrixPosition(e.matrixWorld),i.position.copy(so),Au.copy(i.position),Au.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Au),i.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),Ip.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ip)}},Mo=class extends xa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xs=class extends go{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends ec{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var tc=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var nd="\\[\\]\\.:\\/",Av=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",Ev="[^"+nd.replace("\\.","")+"]",Cv=/((?:WC+[\/:])*)/.source.replace("WC",id),Rv=/(WCOD+)?/.source.replace("WCOD",Ev),Iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),Pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),Lv=new RegExp("^"+Cv+Rv+Iv+Pv+"$"),Dv=["material","materials","bones","map"],Du=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Av,"")}static parseTrackName(e){let t=Lv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Du;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lw=new Float32Array(1);var Pp=new it,wo=class{constructor(e,t,i=0,s=1/0){this.ray=new fo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pp),this}intersectObject(e,t=!0,i=[]){return Uu(e,this,i,t),i.sort(Lp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Uu(e[s],this,i,t);return i.sort(Lp),i}};function Lp(n,e){return n.distance-e.distance}function Uu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Uu(r[a],e,t,!0)}}function sd(n,e,t,i){let s=Uv(i);switch(t){case Wu:return n*e;case Xu:return n*e;case qu:return n*e*2;case gc:return n*e/s.components*s.byteLength;case vc:return n*e/s.components*s.byteLength;case Zu:return n*e*2/s.components*s.byteLength;case xc:return n*e*2/s.components*s.byteLength;case $u:return n*e*3/s.components*s.byteLength;case fi:return n*e*4/s.components*s.byteLength;case yc:return n*e*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Co:case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:case wc:return Math.max(n,16)*Math.max(e,8)/4;case _c:case Mc:return Math.max(n,8)*Math.max(e,8)/2;case Sc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Io:case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yu:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uv(n){switch(n){case Wi:case Vu:return{byteLength:1,components:1};case _a:case Hu:case ba:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Xs:case fc:case Ci:return{byteLength:4,components:1};case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);function Jm(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function kv(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let _=h[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Nv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fv=`#ifdef USE_ALPHAHASH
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
#endif`,Bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hv=`#ifdef USE_AOMAP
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
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wv=`#ifdef USE_BATCHING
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
#endif`,$v=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yv=`#ifdef USE_IRIDESCENCE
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
#endif`,Jv=`#ifdef USE_BUMPMAP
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rx=`#define PI 3.141592653589793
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
} // validated`,ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ox=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ex=`uniform bool receiveShadow;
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
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Ux=`struct PhysicalMaterial {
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
}`,kx=`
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sy=`#ifdef USE_NORMALMAP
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
#endif`,ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,my=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_y=`float getShadowMask() {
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
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ny=`uniform sampler2D t2D;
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`#include <common>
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
}`,Hy=`#if DEPTH_PACKING == 3200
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
}`,Gy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Ky=`#define LAMBERT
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
}`,Qy=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,n_=`#define NORMAL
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
}`,i_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,r_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,l_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,f_=`uniform float rotation;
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
}`,p_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Nv,alphahash_pars_fragment:Fv,alphamap_fragment:Bv,alphamap_pars_fragment:Ov,alphatest_fragment:zv,alphatest_pars_fragment:Vv,aomap_fragment:Hv,aomap_pars_fragment:Gv,batching_pars_vertex:Wv,batching_vertex:$v,begin_vertex:Xv,beginnormal_vertex:qv,bsdfs:Zv,iridescence_fragment:Yv,bumpmap_pars_fragment:Jv,clipping_planes_fragment:jv,clipping_planes_pars_fragment:Kv,clipping_planes_pars_vertex:Qv,clipping_planes_vertex:ex,color_fragment:tx,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:sx,common:rx,cube_uv_reflection_fragment:ax,defaultnormal_vertex:ox,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:dx,colorspace_pars_fragment:fx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Cx,envmap_vertex:xx,fog_vertex:yx,fog_pars_vertex:_x,fog_fragment:bx,fog_pars_fragment:Mx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Sx,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Ax,lights_pars_begin:Ex,lights_toon_fragment:Rx,lights_toon_pars_fragment:Ix,lights_phong_fragment:Px,lights_phong_pars_fragment:Lx,lights_physical_fragment:Dx,lights_physical_pars_fragment:Ux,lights_fragment_begin:kx,lights_fragment_maps:Nx,lights_fragment_end:Fx,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:Vx,map_fragment:Hx,map_pars_fragment:Gx,map_particle_fragment:Wx,map_particle_pars_fragment:$x,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Zx,morphcolor_vertex:Yx,morphnormal_vertex:Jx,morphtarget_pars_vertex:jx,morphtarget_vertex:Kx,normal_fragment_begin:Qx,normal_fragment_maps:ey,normal_pars_fragment:ty,normal_pars_vertex:ny,normal_vertex:iy,normalmap_pars_fragment:sy,clearcoat_normal_fragment_begin:ry,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ly,opaque_fragment:cy,packing:hy,premultiplied_alpha_fragment:uy,project_vertex:dy,dithering_fragment:fy,dithering_pars_fragment:py,roughnessmap_fragment:my,roughnessmap_pars_fragment:gy,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:xy,shadowmap_vertex:yy,shadowmask_pars_fragment:_y,skinbase_vertex:by,skinning_pars_vertex:My,skinning_vertex:wy,skinnormal_vertex:Sy,specularmap_fragment:Ty,specularmap_pars_fragment:Ay,tonemapping_fragment:Ey,tonemapping_pars_fragment:Cy,transmission_fragment:Ry,transmission_pars_fragment:Iy,uv_pars_fragment:Py,uv_pars_vertex:Ly,uv_vertex:Dy,worldpos_vertex:Uy,background_vert:ky,background_frag:Ny,backgroundCube_vert:Fy,backgroundCube_frag:By,cube_vert:Oy,cube_frag:zy,depth_vert:Vy,depth_frag:Hy,distanceRGBA_vert:Gy,distanceRGBA_frag:Wy,equirect_vert:$y,equirect_frag:Xy,linedashed_vert:qy,linedashed_frag:Zy,meshbasic_vert:Yy,meshbasic_frag:Jy,meshlambert_vert:jy,meshlambert_frag:Ky,meshmatcap_vert:Qy,meshmatcap_frag:e_,meshnormal_vert:t_,meshnormal_frag:n_,meshphong_vert:i_,meshphong_frag:s_,meshphysical_vert:r_,meshphysical_frag:a_,meshtoon_vert:o_,meshtoon_frag:l_,points_vert:c_,points_frag:h_,shadow_vert:u_,shadow_frag:d_,sprite_vert:f_,sprite_frag:p_},Se={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},$i={basic:{uniforms:bn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:bn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:bn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:bn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:bn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:bn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:bn([Se.points,Se.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:bn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:bn([Se.common,Se.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:bn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:bn([Se.sprite,Se.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:bn([Se.common,Se.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:bn([Se.lights,Se.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};$i.physical={uniforms:bn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Xc={r:0,b:0,g:0},Sr=new jn,m_=new it;function g_(n,e,t,i,s,r,a){let o=new Ve(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(M){let T=M.isScene===!0?M.background:null;return T&&T.isTexture&&(T=(M.backgroundBlurriness>0?t:e).get(T)),T}function _(M){let T=!1,E=g(M);E===null?p(o,l):E&&E.isColor&&(p(E,1),T=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,T){let E=g(T);E&&(E.isCubeTexture||E.mapping===So)?(u===void 0&&(u=new st(new zi(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:wr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Sr.copy(T.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler(Sr)),u.material.toneMapped=ft.getTransfer(E.colorSpace)!==wt,(h!==E||d!==E.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new st(new hn(2,2),new It({name:"BackgroundMaterial",uniforms:wr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ft.getTransfer(E.colorSpace)!==wt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,T){M.getRGB(Xc,td(n)),i.buffers.color.setClear(Xc.r,Xc.g,Xc.b,T,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:m,dispose:w}}function v_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(x,S,R,D,U){let F=!1,B=h(D,R,S);r!==B&&(r=B,c(r.object)),F=f(x,D,R,U),F&&g(x,D,R,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,T(x,S,R,D),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,S,R){let D=R.wireframe===!0,U=i[x.id];U===void 0&&(U={},i[x.id]=U);let F=U[S.id];F===void 0&&(F={},U[S.id]=F);let B=F[D];return B===void 0&&(B=d(l()),F[D]=B),B}function d(x){let S=[],R=[],D=[];for(let U=0;U<t;U++)S[U]=0,R[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:R,attributeDivisors:D,object:x,attributes:{},index:null}}function f(x,S,R,D){let U=r.attributes,F=S.attributes,B=0,j=R.getAttributes();for(let W in j)if(j[W].location>=0){let fe=U[W],re=F[W];if(re===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(re=x.instanceColor)),fe===void 0||fe.attribute!==re||re&&fe.data!==re.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function g(x,S,R,D){let U={},F=S.attributes,B=0,j=R.getAttributes();for(let W in j)if(j[W].location>=0){let fe=F[W];fe===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(fe=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(fe=x.instanceColor));let re={};re.attribute=fe,fe&&fe.data&&(re.data=fe.data),U[W]=re,B++}r.attributes=U,r.attributesNum=B,r.index=D}function _(){let x=r.newAttributes;for(let S=0,R=x.length;S<R;S++)x[S]=0}function m(x){p(x,0)}function p(x,S){let R=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;R[x]=1,D[x]===0&&(n.enableVertexAttribArray(x),D[x]=1),U[x]!==S&&(n.vertexAttribDivisor(x,S),U[x]=S)}function w(){let x=r.newAttributes,S=r.enabledAttributes;for(let R=0,D=S.length;R<D;R++)S[R]!==x[R]&&(n.disableVertexAttribArray(R),S[R]=0)}function M(x,S,R,D,U,F,B){B===!0?n.vertexAttribIPointer(x,S,R,U,F):n.vertexAttribPointer(x,S,R,D,U,F)}function T(x,S,R,D){_();let U=D.attributes,F=R.getAttributes(),B=S.defaultAttributeValues;for(let j in F){let W=F[j];if(W.location>=0){let he=U[j];if(he===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(he=x.instanceColor)),he!==void 0){let fe=he.normalized,re=he.itemSize,ye=e.get(he);if(ye===void 0)continue;let Ie=ye.buffer,se=ye.type,O=ye.bytesPerElement,q=se===n.INT||se===n.UNSIGNED_INT||he.gpuType===fc;if(he.isInterleavedBufferAttribute){let V=he.data,J=V.stride,Q=he.offset;if(V.isInstancedInterleavedBuffer){for(let oe=0;oe<W.locationSize;oe++)p(W.location+oe,V.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let oe=0;oe<W.locationSize;oe++)m(W.location+oe);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let oe=0;oe<W.locationSize;oe++)M(W.location+oe,re/W.locationSize,se,fe,J*O,(Q+re/W.locationSize*oe)*O,q)}else{if(he.isInstancedBufferAttribute){for(let V=0;V<W.locationSize;V++)p(W.location+V,he.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let V=0;V<W.locationSize;V++)m(W.location+V);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let V=0;V<W.locationSize;V++)M(W.location+V,re/W.locationSize,se,fe,re*O,re/W.locationSize*V*O,q)}}else if(B!==void 0){let fe=B[j];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(W.location,fe);break;case 3:n.vertexAttrib3fv(W.location,fe);break;case 4:n.vertexAttrib4fv(W.location,fe);break;default:n.vertexAttrib1fv(W.location,fe)}}}}w()}function E(){A();for(let x in i){let S=i[x];for(let R in S){let D=S[R];for(let U in D)u(D[U].object),delete D[U];delete S[R]}delete i[x]}}function b(x){if(i[x.id]===void 0)return;let S=i[x.id];for(let R in S){let D=S[R];for(let U in D)u(D[U].object),delete D[U];delete S[R]}delete i[x.id]}function C(x){for(let S in i){let R=i[S];if(R[x.id]===void 0)continue;let D=R[x.id];for(let U in D)u(D[U].object),delete D[U];delete R[x.id]}}function A(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function x_(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function y_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==fi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let A=C===ba&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Wi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ci&&!A)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:T,vertexTextures:E,maxSamples:b}}function __(n){let e=this,t=null,i=0,s=!1,r=!1,a=new li,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let w=r?0:i,M=w*4,T=p.clippingState||null;l.value=T,T=u(g,d,M,f);for(let E=0;E!==M;++E)T[E]=t[E];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,T=f;M!==_;++M,T+=4)a.copy(h[M]).applyMatrix4(w,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function b_(n){let e=new WeakMap;function t(a,o){return o===hc?a.mapping=_r:o===uc&&(a.mapping=br),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===hc||o===uc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Vl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var wa=4,Em=[.125,.215,.35,.446,.526,.582],Er=20,rd=new xs,Cm=new Ve,ad=null,od=0,ld=0,cd=!1,Ar=(1+Math.sqrt(5))/2,Ma=1/Ar,Rm=[new G(-Ar,Ma,0),new G(Ar,Ma,0),new G(-Ma,0,Ar),new G(Ma,0,Ar),new G(0,Ar,-Ma),new G(0,Ar,Ma),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],M_=new G,Yc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=M_}=r;ad=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ad,od,ld),this._renderer.xr.enabled=cd,e.scissorTest=!1,qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ad=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:ba,format:fi,colorSpace:fs,depthBuffer:!1},s=Im(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Im(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w_(r)),this._blurMaterial=S_(r,e,t)}return s}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,rd)}_sceneToCubeUV(e,t,i,s,r){let l=new En(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Cm),h.toneMapping=_s,h.autoClear=!1;let g=new cn({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),_=new st(new zi,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Cm),m=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let T=this._cubeSize;qc(s,M*T,w>2?T:0,T,T),h.setRenderTarget(s),m&&h.render(_,l),h.render(e,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===_r||e.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,rd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Rm[(s-r-1)%Rm.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new st(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Er-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Er;m>Er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let p=[],w=0;for(let C=0;C<Er;++C){let A=C/_,v=Math.exp(-A*A/2);p.push(v),C===0?w+=v:C<m&&(w+=2*v)}for(let C=0;C<p.length;C++)p[C]=p[C]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let T=this._sizeLods[s],E=3*T*(s>M-wa?s-M+wa:0),b=4*(this._cubeSize-T);qc(t,E,b,3*T,2*T),l.setRenderTarget(t),l.render(h,rd)}};function w_(n){let e=[],t=[],i=[],s=n,r=n-wa+1+Em.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-wa?l=Em[a-n+wa-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*f),M=new Float32Array(m*g*f),T=new Float32Array(p*g*f);for(let b=0;b<f;b++){let C=b%3*2/3-1,A=b>2?0:-1,v=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];w.set(v,_*g*b),M.set(d,m*g*b);let x=[b,b,b,b,b,b];T.set(x,p*g*b)}let E=new Et;E.setAttribute("position",new pt(w,_)),E.setAttribute("uv",new pt(M,m)),E.setAttribute("faceIndex",new pt(T,p)),e.push(E),s>wa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Im(n,e,t){let i=new hi(n,e,t);return i.texture.mapping=So,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function S_(n,e,t){let i=new Float32Array(Er),s=new G(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yd(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Pm(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yd(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Lm(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function yd(){return`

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
	`}function T_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===hc||l===uc,u=l===_r||l===br;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Yc(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Yc(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function A_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function E_(n,e,t,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,_=0;if(f!==null){let w=f.array;_=f.version;for(let M=0,T=w.length;M<T;M+=3){let E=w[M+0],b=w[M+1],C=w[M+2];d.push(E,b,b,C,C,E)}}else if(g!==void 0){let w=g.array;_=g.version;for(let M=0,T=w.length/3-1;M<T;M+=3){let E=M+0,b=M+1,C=M+2;d.push(E,b,b,C,C,E)}}else return;let m=new(ed(d)?mo:po)(d,1);m.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function C_(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function h(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*_[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function R_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function I_(n,e,t){let i=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let v=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let T=o.attributes.position.count*M,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let b=new Float32Array(T*E*4*h),C=new uo(b,T,E,h);C.type=Ci,C.needsUpdate=!0;let A=M*4;for(let x=0;x<h;x++){let S=m[x],R=p[x],D=w[x],U=T*E*4*x;for(let F=0;F<S.count;F++){let B=F*A;f===!0&&(s.fromBufferAttribute(S,F),b[U+B+0]=s.x,b[U+B+1]=s.y,b[U+B+2]=s.z,b[U+B+3]=0),g===!0&&(s.fromBufferAttribute(R,F),b[U+B+4]=s.x,b[U+B+5]=s.y,b[U+B+6]=s.z,b[U+B+7]=0),_===!0&&(s.fromBufferAttribute(D,F),b[U+B+8]=s.x,b[U+B+9]=s.y,b[U+B+10]=s.z,b[U+B+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new We(T,E)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function P_(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var jm=new Rn,Dm=new xo(1,1),Km=new uo,Qm=new Ol,e0=new vo,Um=[],km=[],Nm=new Float32Array(16),Fm=new Float32Array(9),Bm=new Float32Array(4);function Aa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Um[s];if(r===void 0&&(r=new Float32Array(s),Um[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jc(n,e){let t=km[e];t===void 0&&(t=new Int32Array(e),km[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function N_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;Bm.set(i),n.uniformMatrix2fv(this.addr,!1,Bm),Qt(t,i)}}function F_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;Fm.set(i),n.uniformMatrix3fv(this.addr,!1,Fm),Qt(t,i)}}function B_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;Nm.set(i),n.uniformMatrix4fv(this.addr,!1,Nm),Qt(t,i)}}function O_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function G_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function $_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function X_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function q_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Dm.compareFunction=ju,r=Dm):r=jm,t.setTexture2D(e||r,s)}function Z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Qm,s)}function Y_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||e0,s)}function J_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Km,s)}function j_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return U_;case 35666:return k_;case 35674:return N_;case 35675:return F_;case 35676:return B_;case 5124:case 35670:return O_;case 35667:case 35671:return z_;case 35668:case 35672:return V_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return W_;case 36295:return $_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return J_}}function K_(n,e){n.uniform1fv(this.addr,e)}function Q_(n,e){let t=Aa(e,this.size,2);n.uniform2fv(this.addr,t)}function eb(n,e){let t=Aa(e,this.size,3);n.uniform3fv(this.addr,t)}function tb(n,e){let t=Aa(e,this.size,4);n.uniform4fv(this.addr,t)}function nb(n,e){let t=Aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ib(n,e){let t=Aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sb(n,e){let t=Aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rb(n,e){n.uniform1iv(this.addr,e)}function ab(n,e){n.uniform2iv(this.addr,e)}function ob(n,e){n.uniform3iv(this.addr,e)}function lb(n,e){n.uniform4iv(this.addr,e)}function cb(n,e){n.uniform1uiv(this.addr,e)}function hb(n,e){n.uniform2uiv(this.addr,e)}function ub(n,e){n.uniform3uiv(this.addr,e)}function db(n,e){n.uniform4uiv(this.addr,e)}function fb(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||jm,r[a])}function pb(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qm,r[a])}function mb(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||e0,r[a])}function gb(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Km,r[a])}function vb(n){switch(n){case 5126:return K_;case 35664:return Q_;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ab;case 35668:case 35672:return ob;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}var ud=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=j_(t.type)}},dd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vb(t.type)}},fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},hd=/(\w+)(\])?(\[|\.)?/g;function Om(n,e){n.seq.push(e),n.map[e.id]=e}function xb(n,e,t){let i=n.name,s=i.length;for(hd.lastIndex=0;;){let r=hd.exec(i),a=hd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Om(t,c===void 0?new ud(o,n,e):new dd(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new fd(o),Om(t,h)),t=h}}}var Sa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);xb(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function zm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var yb=37297,_b=0;function bb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Vm=new Je;function Mb(n){ft._getMatrix(Vm,ft.workingColorSpace,n);let e=`mat3( ${Vm.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case lo:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+bb(n.getShaderSource(e),a)}else return s}function wb(n,e){let t=Mb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sb(n,e){let t;switch(e){case tm:t="Linear";break;case nm:t="Reinhard";break;case im:t="Cineon";break;case sm:t="ACESFilmic";break;case am:t="AgX";break;case om:t="Neutral";break;case rm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new G;function Tb(){ft.getLuminanceCoefficients(Zc);let n=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ab(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function Eb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Lo(n){return n!==""}function Gm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(n){return n.replace(Rb,Pb)}var Ib=new Map;function Pb(n,e){let t=Ke[e];if(t===void 0){let i=Ib.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pd(t)}var Lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $m(n){return n.replace(Lb,Db)}function Db(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xm(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ub(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ya?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function kb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _r:case br:e="ENVMAP_TYPE_CUBE";break;case So:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case br:e="ENVMAP_MODE_REFRACTION";break}return e}function Fb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ou:e="ENVMAP_BLENDING_MULTIPLY";break;case Qp:e="ENVMAP_BLENDING_MIX";break;case em:e="ENVMAP_BLENDING_ADD";break}return e}function Bb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Ob(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ub(t),c=kb(t),u=Nb(t),h=Fb(t),d=Bb(t),f=Ab(t),g=Eb(r),_=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),p.length>0&&(p+=`
`)):(m=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),p=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?Ke.tonemapping_pars_fragment:"",t.toneMapping!==_s?Sb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,wb("linearToOutputTexel",t.outputColorSpace),Tb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),a=pd(a),a=Gm(a,t),a=Wm(a,t),o=pd(o),o=Gm(o,t),o=Wm(o,t),a=$m(a),o=$m(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=w+m+a,T=w+p+o,E=zm(s,s.VERTEX_SHADER,M),b=zm(s,s.FRAGMENT_SHADER,T);s.attachShader(_,E),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(S){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(E).trim(),U=s.getShaderInfoLog(b).trim(),F=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,b);else{let j=Hm(s,E,"vertex"),W=Hm(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+R+`
`+j+`
`+W)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(D===""||U==="")&&(B=!1);B&&(S.diagnostics={runnable:F,programLog:R,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(E),s.deleteShader(b),A=new Sa(s,_),v=Cb(s,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,yb)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_b++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}var zb=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gd(e),t.set(e,i)),i}},gd=class{constructor(e){this.id=zb++,this.code=e,this.usedTimes=0}};function Vb(n,e,t,i,s,r,a){let o=new pa,l=new md,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,x,S,R,D){let U=R.fog,F=D.geometry,B=v.isMeshStandardMaterial?R.environment:null,j=(v.isMeshStandardMaterial?t:e).get(v.envMap||B),W=j&&j.mapping===So?j.image.height:null,he=g[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let fe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,re=fe!==void 0?fe.length:0,ye=0;F.morphAttributes.position!==void 0&&(ye=1),F.morphAttributes.normal!==void 0&&(ye=2),F.morphAttributes.color!==void 0&&(ye=3);let Ie,se,O,q;if(he){let bt=$i[he];Ie=bt.vertexShader,se=bt.fragmentShader}else Ie=v.vertexShader,se=v.fragmentShader,l.update(v),O=l.getVertexShaderID(v),q=l.getFragmentShaderID(v);let V=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),Q=D.isInstancedMesh===!0,oe=D.isBatchedMesh===!0,we=!!v.map,ce=!!v.matcap,ve=!!j,N=!!v.aoMap,be=!!v.lightMap,ze=!!v.bumpMap,Oe=!!v.normalMap,ke=!!v.displacementMap,lt=!!v.emissiveMap,Ne=!!v.metalnessMap,k=!!v.roughnessMap,I=v.anisotropy>0,y=v.clearcoat>0,P=v.dispersion>0,z=v.iridescence>0,H=v.sheen>0,K=v.transmission>0,ne=I&&!!v.anisotropyMap,ae=y&&!!v.clearcoatMap,Pe=y&&!!v.clearcoatNormalMap,$=y&&!!v.clearcoatRoughnessMap,ue=z&&!!v.iridescenceMap,_e=z&&!!v.iridescenceThicknessMap,Be=H&&!!v.sheenColorMap,Me=H&&!!v.sheenRoughnessMap,Fe=!!v.specularMap,$e=!!v.specularColorMap,_t=!!v.specularIntensityMap,X=K&&!!v.transmissionMap,Te=K&&!!v.thicknessMap,le=!!v.gradientMap,pe=!!v.alphaMap,Re=v.alphaTest>0,Ce=!!v.alphaHash,je=!!v.extensions,Ft=_s;v.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let vn={shaderID:he,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:se,defines:v.defines,customVertexShaderID:O,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:oe,batchingColor:oe&&D._colorsTexture!==null,instancing:Q,instancingColor:Q&&D.instanceColor!==null,instancingMorph:Q&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:fs,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:ce,envMap:ve,envMapMode:ve&&j.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:be,bumpMap:ze,normalMap:Oe,displacementMap:d&&ke,emissiveMap:lt,normalMapObjectSpace:Oe&&v.normalMapType===um,normalMapTangentSpace:Oe&&v.normalMapType===Ju,metalnessMap:Ne,roughnessMap:k,anisotropy:I,anisotropyMap:ne,clearcoat:y,clearcoatMap:ae,clearcoatNormalMap:Pe,clearcoatRoughnessMap:$,dispersion:P,iridescence:z,iridescenceMap:ue,iridescenceThicknessMap:_e,sheen:H,sheenColorMap:Be,sheenRoughnessMap:Me,specularMap:Fe,specularColorMap:$e,specularIntensityMap:_t,transmission:K,transmissionMap:X,thicknessMap:Te,gradientMap:le,opaque:v.transparent===!1&&v.blending===ci&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:Re,alphaHash:Ce,combine:v.combine,mapUv:we&&_(v.map.channel),aoMapUv:N&&_(v.aoMap.channel),lightMapUv:be&&_(v.lightMap.channel),bumpMapUv:ze&&_(v.bumpMap.channel),normalMapUv:Oe&&_(v.normalMap.channel),displacementMapUv:ke&&_(v.displacementMap.channel),emissiveMapUv:lt&&_(v.emissiveMap.channel),metalnessMapUv:Ne&&_(v.metalnessMap.channel),roughnessMapUv:k&&_(v.roughnessMap.channel),anisotropyMapUv:ne&&_(v.anisotropyMap.channel),clearcoatMapUv:ae&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(v.sheenRoughnessMap.channel),specularMapUv:Fe&&_(v.specularMap.channel),specularColorMapUv:$e&&_(v.specularColorMap.channel),specularIntensityMapUv:_t&&_(v.specularIntensityMap.channel),transmissionMapUv:X&&_(v.transmissionMap.channel),thicknessMapUv:Te&&_(v.thicknessMap.channel),alphaMapUv:pe&&_(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Oe||I),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(we||pe),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:J,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ye,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===wt,decodeVideoTextureEmissive:lt&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ct,flipSided:v.side===In,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return vn.vertexUv1s=c.has(1),vn.vertexUv2s=c.has(2),vn.vertexUv3s=c.has(3),c.clear(),vn}function p(v){let x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(let S in v.defines)x.push(S),x.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(w(x,v),M(x,v),x.push(n.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function w(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function M(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)}function T(v){let x=g[v.type],S;if(x){let R=$i[x];S=Sm.clone(R.uniforms)}else S=v.uniforms;return S}function E(v,x){let S;for(let R=0,D=u.length;R<D;R++){let U=u[R];if(U.cacheKey===x){S=U,++S.usedTimes;break}}return S===void 0&&(S=new Ob(n,x,v,r),u.push(S)),S}function b(v){if(--v.usedTimes===0){let x=u.indexOf(v);u[x]=u[u.length-1],u.pop(),v.destroy()}}function C(v){l.remove(v)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:T,acquireProgram:E,releaseProgram:b,releaseShaderCache:C,programs:u,dispose:A}}function Hb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,f,g,_,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function o(h,d,f,g,_,m){let p=a(h,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,_,m){let p=a(h,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Gb),i.length>1&&i.sort(d||qm),s.length>1&&s.sort(d||qm)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Wb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Zm,n.set(i,[a])):s>=r.length?(a=new Zm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function $b(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Ve};break;case"SpotLight":t={position:new G,direction:new G,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function Xb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qb=0;function Zb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Yb(n){let e=new $b,t=Xb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new it,a=new it;function o(c){let u=0,h=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,w=0,M=0,T=0,E=0,b=0,C=0;c.sort(Zb);for(let v=0,x=c.length;v<x;v++){let S=c[v],R=S.color,D=S.intensity,U=S.distance,F=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=R.r*D,h+=R.g*D,d+=R.b*D;else if(S.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(S.sh.coefficients[B],D);C++}else if(S.isDirectionalLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let j=S.shadow,W=t.get(S);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=S.shadow.matrix,w++}i.directional[f]=B,f++}else if(S.isSpotLight){let B=e.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(R).multiplyScalar(D),B.distance=U,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,i.spot[_]=B;let j=S.shadow;if(S.map&&(i.spotLightMap[E]=S.map,E++,j.updateMatrices(S),S.castShadow&&b++),i.spotLightMatrix[_]=j.matrix,S.castShadow){let W=t.get(S);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=F,T++}_++}else if(S.isRectAreaLight){let B=e.get(S);B.color.copy(R).multiplyScalar(D),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=B,m++}else if(S.isPointLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){let j=S.shadow,W=t.get(S);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=S.shadow.matrix,M++}i.point[g]=B,g++}else if(S.isHemisphereLight){let B=e.get(S);B.skyColor.copy(S.color).multiplyScalar(D),B.groundColor.copy(S.groundColor).multiplyScalar(D),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==T||A.numSpotMaps!==E||A.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=T+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=C,A.directionalLength=f,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=T,A.numSpotMaps=E,A.numLightProbes=C,i.version=qb++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let M=c[p];if(M.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),h++}else if(M.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let T=i.rectArea[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Ym(n){let e=new Yb(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Jb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ym(n),e.set(s,[o])):r>=a.length?(o=new Ym(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kb=`uniform sampler2D shadow_pass;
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
}`;function Qb(n,e,t){let i=new va,s=new We,r=new We,a=new ct,o=new Gl({depthPacking:hm}),l=new Wl,c={},u=t.maxTextureSize,h={[ds]:In,[In]:ds,[Ct]:Ct},d=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:jb,fragmentShader:Kb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new st(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(b,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let v=n.getRenderTarget(),x=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ys),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=p!==Gi&&this.type===Gi,U=p===Gi&&this.type!==Gi;for(let F=0,B=b.length;F<B;F++){let j=b[F],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let he=W.getFrameExtents();if(s.multiply(he),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,W.mapSize.y=r.y)),W.map===null||D===!0||U===!0){let re=this.type!==Gi?{minFilter:zn,magFilter:zn}:{};W.map!==null&&W.map.dispose(),W.map=new hi(s.x,s.y,re),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let fe=W.getViewportCount();for(let re=0;re<fe;re++){let ye=W.getViewport(re);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),R.viewport(a),W.updateMatrices(j,re),i=W.getFrustum(),T(C,A,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Gi&&w(W,A),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,x,S)};function w(b,C){let A=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new hi(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(C,null,A,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(C,null,A,f,_,null)}function M(b,C,A,v){let x=null,S=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(S!==void 0)x=S;else if(x=A.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let R=x.uuid,D=C.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let F=U[D];F===void 0&&(F=x.clone(),U[D]=F,C.addEventListener("dispose",E)),x=F}if(x.visible=C.visible,x.wireframe=C.wireframe,v===Gi?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:h[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let R=n.properties.get(x);R.light=A}return x}function T(b,C,A,v,x){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===Gi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let D=e.update(b),U=b.material;if(Array.isArray(U)){let F=D.groups;for(let B=0,j=F.length;B<j;B++){let W=F[B],he=U[W.materialIndex];if(he&&he.visible){let fe=M(b,he,v,x);b.onBeforeShadow(n,b,C,A,D,fe,W),n.renderBufferDirect(A,null,D,fe,b,W),b.onAfterShadow(n,b,C,A,D,fe,W)}}}else if(U.visible){let F=M(b,U,v,x);b.onBeforeShadow(n,b,C,A,D,F,null),n.renderBufferDirect(A,null,D,F,b,null),b.onAfterShadow(n,b,C,A,D,F,null)}}let R=b.children;for(let D=0,U=R.length;D<U;D++)T(R[D],C,A,v,x)}function E(b){b.target.removeEventListener("dispose",E);for(let A in c){let v=c[A],x=b.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}var e2={[ic]:sc,[rc]:lc,[ac]:cc,[dr]:oc,[sc]:ic,[lc]:rc,[cc]:ac,[oc]:dr};function t2(n,e){function t(){let X=!1,Te=new ct,le=null,pe=new ct(0,0,0,0);return{setMask:function(Re){le!==Re&&!X&&(n.colorMask(Re,Re,Re,Re),le=Re)},setLocked:function(Re){X=Re},setClear:function(Re,Ce,je,Ft,vn){vn===!0&&(Re*=Ft,Ce*=Ft,je*=Ft),Te.set(Re,Ce,je,Ft),pe.equals(Te)===!1&&(n.clearColor(Re,Ce,je,Ft),pe.copy(Te))},reset:function(){X=!1,le=null,pe.set(-1,0,0,0)}}}function i(){let X=!1,Te=!1,le=null,pe=null,Re=null;return{setReversed:function(Ce){if(Te!==Ce){let je=e.get("EXT_clip_control");Te?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let Ft=Re;Re=null,this.setClear(Ft)}Te=Ce},getReversed:function(){return Te},setTest:function(Ce){Ce?V(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(Ce){le!==Ce&&!X&&(n.depthMask(Ce),le=Ce)},setFunc:function(Ce){if(Te&&(Ce=e2[Ce]),pe!==Ce){switch(Ce){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Ce}},setLocked:function(Ce){X=Ce},setClear:function(Ce){Re!==Ce&&(Te&&(Ce=1-Ce),n.clearDepth(Ce),Re=Ce)},reset:function(){X=!1,le=null,pe=null,Re=null,Te=!1}}}function s(){let X=!1,Te=null,le=null,pe=null,Re=null,Ce=null,je=null,Ft=null,vn=null;return{setTest:function(bt){X||(bt?V(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(bt){Te!==bt&&!X&&(n.stencilMask(bt),Te=bt)},setFunc:function(bt,bi,is){(le!==bt||pe!==bi||Re!==is)&&(n.stencilFunc(bt,bi,is),le=bt,pe=bi,Re=is)},setOp:function(bt,bi,is){(Ce!==bt||je!==bi||Ft!==is)&&(n.stencilOp(bt,bi,is),Ce=bt,je=bi,Ft=is)},setLocked:function(bt){X=bt},setClear:function(bt){vn!==bt&&(n.clearStencil(bt),vn=bt)},reset:function(){X=!1,Te=null,le=null,pe=null,Re=null,Ce=null,je=null,Ft=null,vn=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,M=null,T=null,E=null,b=null,C=new Ve(0,0,0),A=0,v=!1,x=null,S=null,R=null,D=null,U=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=j>=2);let he=null,fe={},re=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),Ie=new ct().fromArray(re),se=new ct().fromArray(ye);function O(X,Te,le,pe){let Re=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(X,Ce),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<le;je++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(Te+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Ce}let q={};q[n.TEXTURE_2D]=O(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=O(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=O(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=O(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(n.DEPTH_TEST),a.setFunc(dr),ze(!1),Oe(ku),V(n.CULL_FACE),N(ys);function V(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function J(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function Q(X,Te){return h[X]!==Te?(n.bindFramebuffer(X,Te),h[X]=Te,X===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Te),X===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function oe(X,Te){let le=f,pe=!1;if(X){le=d.get(Te),le===void 0&&(le=[],d.set(Te,le));let Re=X.textures;if(le.length!==Re.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,je=Re.length;Ce<je;Ce++)le[Ce]=n.COLOR_ATTACHMENT0+Ce;le.length=Re.length,pe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,pe=!0);pe&&n.drawBuffers(le)}function we(X){return g!==X?(n.useProgram(X),g=X,!0):!1}let ce={[Os]:n.FUNC_ADD,[Np]:n.FUNC_SUBTRACT,[Fp]:n.FUNC_REVERSE_SUBTRACT};ce[Bp]=n.MIN,ce[Op]=n.MAX;let ve={[zp]:n.ZERO,[Vp]:n.ONE,[Hp]:n.SRC_COLOR,[Pl]:n.SRC_ALPHA,[Zp]:n.SRC_ALPHA_SATURATE,[Xp]:n.DST_COLOR,[Wp]:n.DST_ALPHA,[Gp]:n.ONE_MINUS_SRC_COLOR,[Ll]:n.ONE_MINUS_SRC_ALPHA,[qp]:n.ONE_MINUS_DST_COLOR,[$p]:n.ONE_MINUS_DST_ALPHA,[Yp]:n.CONSTANT_COLOR,[Jp]:n.ONE_MINUS_CONSTANT_COLOR,[jp]:n.CONSTANT_ALPHA,[Kp]:n.ONE_MINUS_CONSTANT_ALPHA};function N(X,Te,le,pe,Re,Ce,je,Ft,vn,bt){if(X===ys){_===!0&&(J(n.BLEND),_=!1);return}if(_===!1&&(V(n.BLEND),_=!0),X!==kp){if(X!==m||bt!==v){if((p!==Os||T!==Os)&&(n.blendEquation(n.FUNC_ADD),p=Os,T=Os),bt)switch(X){case ci:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case un:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case un:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}w=null,M=null,E=null,b=null,C.set(0,0,0),A=0,m=X,v=bt}return}Re=Re||Te,Ce=Ce||le,je=je||pe,(Te!==p||Re!==T)&&(n.blendEquationSeparate(ce[Te],ce[Re]),p=Te,T=Re),(le!==w||pe!==M||Ce!==E||je!==b)&&(n.blendFuncSeparate(ve[le],ve[pe],ve[Ce],ve[je]),w=le,M=pe,E=Ce,b=je),(Ft.equals(C)===!1||vn!==A)&&(n.blendColor(Ft.r,Ft.g,Ft.b,vn),C.copy(Ft),A=vn),m=X,v=!1}function be(X,Te){X.side===Ct?J(n.CULL_FACE):V(n.CULL_FACE);let le=X.side===In;Te&&(le=!le),ze(le),X.blending===ci&&X.transparent===!1?N(ys):N(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let pe=X.stencilWrite;o.setTest(pe),pe&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),lt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(X){x!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),x=X)}function Oe(X){X!==Dp?(V(n.CULL_FACE),X!==S&&(X===ku?n.cullFace(n.BACK):X===Up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),S=X}function ke(X){X!==R&&(B&&n.lineWidth(X),R=X)}function lt(X,Te,le){X?(V(n.POLYGON_OFFSET_FILL),(D!==Te||U!==le)&&(n.polygonOffset(Te,le),D=Te,U=le)):J(n.POLYGON_OFFSET_FILL)}function Ne(X){X?V(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function k(X){X===void 0&&(X=n.TEXTURE0+F-1),he!==X&&(n.activeTexture(X),he=X)}function I(X,Te,le){le===void 0&&(he===null?le=n.TEXTURE0+F-1:le=he);let pe=fe[le];pe===void 0&&(pe={type:void 0,texture:void 0},fe[le]=pe),(pe.type!==X||pe.texture!==Te)&&(he!==le&&(n.activeTexture(le),he=le),n.bindTexture(X,Te||q[X]),pe.type=X,pe.texture=Te)}function y(){let X=fe[he];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function H(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(X){Ie.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Ie.copy(X))}function Me(X){se.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),se.copy(X))}function Fe(X,Te){let le=c.get(Te);le===void 0&&(le=new WeakMap,c.set(Te,le));let pe=le.get(X);pe===void 0&&(pe=n.getUniformBlockIndex(Te,X.name),le.set(X,pe))}function $e(X,Te){let pe=c.get(Te).get(X);l.get(Te)!==pe&&(n.uniformBlockBinding(Te,pe,X.__bindingPointIndex),l.set(Te,pe))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},he=null,fe={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,M=null,T=null,E=null,b=null,C=new Ve(0,0,0),A=0,v=!1,x=null,S=null,R=null,D=null,U=null,Ie.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:V,disable:J,bindFramebuffer:Q,drawBuffers:oe,useProgram:we,setBlending:N,setMaterial:be,setFlipSided:ze,setCullFace:Oe,setLineWidth:ke,setPolygonOffset:lt,setScissorTest:Ne,activeTexture:k,bindTexture:I,unbindTexture:y,compressedTexImage2D:P,compressedTexImage3D:z,texImage2D:ue,texImage3D:_e,updateUBOMapping:Fe,uniformBlockBinding:$e,texStorage2D:Pe,texStorage3D:$,texSubImage2D:H,texSubImage3D:K,compressedTexSubImage2D:ne,compressedTexSubImage3D:ae,scissor:Be,viewport:Me,reset:_t}}function n2(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,I){return f?new OffscreenCanvas(k,I):ho("canvas")}function _(k,I,y){let P=1,z=Ne(k);if((z.width>y||z.height>y)&&(P=y/Math.max(z.width,z.height)),P<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let H=Math.floor(P*z.width),K=Math.floor(P*z.height);h===void 0&&(h=g(H,K));let ne=I?g(H,K):h;return ne.width=H,ne.height=K,ne.getContext("2d").drawImage(k,0,0,H,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+H+"x"+K+")."),ne}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){n.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(k,I,y,P,z=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let H=I;if(I===n.RED&&(y===n.FLOAT&&(H=n.R32F),y===n.HALF_FLOAT&&(H=n.R16F),y===n.UNSIGNED_BYTE&&(H=n.R8)),I===n.RED_INTEGER&&(y===n.UNSIGNED_BYTE&&(H=n.R8UI),y===n.UNSIGNED_SHORT&&(H=n.R16UI),y===n.UNSIGNED_INT&&(H=n.R32UI),y===n.BYTE&&(H=n.R8I),y===n.SHORT&&(H=n.R16I),y===n.INT&&(H=n.R32I)),I===n.RG&&(y===n.FLOAT&&(H=n.RG32F),y===n.HALF_FLOAT&&(H=n.RG16F),y===n.UNSIGNED_BYTE&&(H=n.RG8)),I===n.RG_INTEGER&&(y===n.UNSIGNED_BYTE&&(H=n.RG8UI),y===n.UNSIGNED_SHORT&&(H=n.RG16UI),y===n.UNSIGNED_INT&&(H=n.RG32UI),y===n.BYTE&&(H=n.RG8I),y===n.SHORT&&(H=n.RG16I),y===n.INT&&(H=n.RG32I)),I===n.RGB_INTEGER&&(y===n.UNSIGNED_BYTE&&(H=n.RGB8UI),y===n.UNSIGNED_SHORT&&(H=n.RGB16UI),y===n.UNSIGNED_INT&&(H=n.RGB32UI),y===n.BYTE&&(H=n.RGB8I),y===n.SHORT&&(H=n.RGB16I),y===n.INT&&(H=n.RGB32I)),I===n.RGBA_INTEGER&&(y===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),y===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),y===n.UNSIGNED_INT&&(H=n.RGBA32UI),y===n.BYTE&&(H=n.RGBA8I),y===n.SHORT&&(H=n.RGBA16I),y===n.INT&&(H=n.RGBA32I)),I===n.RGB&&y===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),I===n.RGBA){let K=z?lo:ft.getTransfer(P);y===n.FLOAT&&(H=n.RGBA32F),y===n.HALF_FLOAT&&(H=n.RGBA16F),y===n.UNSIGNED_BYTE&&(H=K===wt?n.SRGB8_ALPHA8:n.RGBA8),y===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),y===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function T(k,I){let y;return k?I===null||I===Xs||I===Mr?y=n.DEPTH24_STENCIL8:I===Ci?y=n.DEPTH32F_STENCIL8:I===_a&&(y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Xs||I===Mr?y=n.DEPTH_COMPONENT24:I===Ci?y=n.DEPTH_COMPONENT32F:I===_a&&(y=n.DEPTH_COMPONENT16),y}function E(k,I){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==zn&&k.minFilter!==Jn?Math.log2(Math.max(I.width,I.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?I.mipmaps.length:1}function b(k){let I=k.target;I.removeEventListener("dispose",b),A(I),I.isVideoTexture&&u.delete(I)}function C(k){let I=k.target;I.removeEventListener("dispose",C),x(I)}function A(k){let I=i.get(k);if(I.__webglInit===void 0)return;let y=k.source,P=d.get(y);if(P){let z=P[I.__cacheKey];z.usedTimes--,z.usedTimes===0&&v(k),Object.keys(P).length===0&&d.delete(y)}i.remove(k)}function v(k){let I=i.get(k);n.deleteTexture(I.__webglTexture);let y=k.source,P=d.get(y);delete P[I.__cacheKey],a.memory.textures--}function x(k){let I=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(I.__webglFramebuffer[P]))for(let z=0;z<I.__webglFramebuffer[P].length;z++)n.deleteFramebuffer(I.__webglFramebuffer[P][z]);else n.deleteFramebuffer(I.__webglFramebuffer[P]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[P])}else{if(Array.isArray(I.__webglFramebuffer))for(let P=0;P<I.__webglFramebuffer.length;P++)n.deleteFramebuffer(I.__webglFramebuffer[P]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let P=0;P<I.__webglColorRenderbuffer.length;P++)I.__webglColorRenderbuffer[P]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[P]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let y=k.textures;for(let P=0,z=y.length;P<z;P++){let H=i.get(y[P]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),a.memory.textures--),i.remove(y[P])}i.remove(k)}let S=0;function R(){S=0}function D(){let k=S;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),S+=1,k}function U(k){let I=[];return I.push(k.wrapS),I.push(k.wrapT),I.push(k.wrapR||0),I.push(k.magFilter),I.push(k.minFilter),I.push(k.anisotropy),I.push(k.internalFormat),I.push(k.format),I.push(k.type),I.push(k.generateMipmaps),I.push(k.premultiplyAlpha),I.push(k.flipY),I.push(k.unpackAlignment),I.push(k.colorSpace),I.join()}function F(k,I){let y=i.get(k);if(k.isVideoTexture&&ke(k),k.isRenderTargetTexture===!1&&k.version>0&&y.__version!==k.version){let P=k.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(y,k,I);return}}t.bindTexture(n.TEXTURE_2D,y.__webglTexture,n.TEXTURE0+I)}function B(k,I){let y=i.get(k);if(k.version>0&&y.__version!==k.version){se(y,k,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,y.__webglTexture,n.TEXTURE0+I)}function j(k,I){let y=i.get(k);if(k.version>0&&y.__version!==k.version){se(y,k,I);return}t.bindTexture(n.TEXTURE_3D,y.__webglTexture,n.TEXTURE0+I)}function W(k,I){let y=i.get(k);if(k.version>0&&y.__version!==k.version){O(y,k,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+I)}let he={[Dl]:n.REPEAT,[Bs]:n.CLAMP_TO_EDGE,[Ul]:n.MIRRORED_REPEAT},fe={[zn]:n.NEAREST,[lm]:n.NEAREST_MIPMAP_NEAREST,[To]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[dc]:n.LINEAR_MIPMAP_NEAREST,[$s]:n.LINEAR_MIPMAP_LINEAR},re={[dm]:n.NEVER,[xm]:n.ALWAYS,[fm]:n.LESS,[ju]:n.LEQUAL,[pm]:n.EQUAL,[vm]:n.GEQUAL,[mm]:n.GREATER,[gm]:n.NOTEQUAL};function ye(k,I){if(I.type===Ci&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Jn||I.magFilter===dc||I.magFilter===To||I.magFilter===$s||I.minFilter===Jn||I.minFilter===dc||I.minFilter===To||I.minFilter===$s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,he[I.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,he[I.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,he[I.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,fe[I.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,fe[I.minFilter]),I.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,re[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===zn||I.minFilter!==To&&I.minFilter!==$s||I.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Ie(k,I){let y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,I.addEventListener("dispose",b));let P=I.source,z=d.get(P);z===void 0&&(z={},d.set(P,z));let H=U(I);if(H!==k.__cacheKey){z[H]===void 0&&(z[H]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,y=!0),z[H].usedTimes++;let K=z[k.__cacheKey];K!==void 0&&(z[k.__cacheKey].usedTimes--,K.usedTimes===0&&v(I)),k.__cacheKey=H,k.__webglTexture=z[H].texture}return y}function se(k,I,y){let P=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(P=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(P=n.TEXTURE_3D);let z=Ie(k,I),H=I.source;t.bindTexture(P,k.__webglTexture,n.TEXTURE0+y);let K=i.get(H);if(H.version!==K.__version||z===!0){t.activeTexture(n.TEXTURE0+y);let ne=ft.getPrimaries(ft.workingColorSpace),ae=I.colorSpace===bs?null:ft.getPrimaries(I.colorSpace),Pe=I.colorSpace===bs||ne===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let $=_(I.image,!1,s.maxTextureSize);$=lt(I,$);let ue=r.convert(I.format,I.colorSpace),_e=r.convert(I.type),Be=M(I.internalFormat,ue,_e,I.colorSpace,I.isVideoTexture);ye(P,I);let Me,Fe=I.mipmaps,$e=I.isVideoTexture!==!0,_t=K.__version===void 0||z===!0,X=H.dataReady,Te=E(I,$);if(I.isDepthTexture)Be=T(I.format===fr,I.type),_t&&($e?t.texStorage2D(n.TEXTURE_2D,1,Be,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,Be,$.width,$.height,0,ue,_e,null));else if(I.isDataTexture)if(Fe.length>0){$e&&_t&&t.texStorage2D(n.TEXTURE_2D,Te,Be,Fe[0].width,Fe[0].height);for(let le=0,pe=Fe.length;le<pe;le++)Me=Fe[le],$e?X&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,ue,_e,Me.data):t.texImage2D(n.TEXTURE_2D,le,Be,Me.width,Me.height,0,ue,_e,Me.data);I.generateMipmaps=!1}else $e?(_t&&t.texStorage2D(n.TEXTURE_2D,Te,Be,$.width,$.height),X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,ue,_e,$.data)):t.texImage2D(n.TEXTURE_2D,0,Be,$.width,$.height,0,ue,_e,$.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){$e&&_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Be,Fe[0].width,Fe[0].height,$.depth);for(let le=0,pe=Fe.length;le<pe;le++)if(Me=Fe[le],I.format!==fi)if(ue!==null)if($e){if(X)if(I.layerUpdates.size>0){let Re=sd(Me.width,Me.height,I.format,I.type);for(let Ce of I.layerUpdates){let je=Me.data.subarray(Ce*Re/Me.data.BYTES_PER_ELEMENT,(Ce+1)*Re/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ce,Me.width,Me.height,1,ue,je)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,$.depth,ue,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Be,Me.width,Me.height,$.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,$.depth,ue,_e,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Be,Me.width,Me.height,$.depth,0,ue,_e,Me.data)}else{$e&&_t&&t.texStorage2D(n.TEXTURE_2D,Te,Be,Fe[0].width,Fe[0].height);for(let le=0,pe=Fe.length;le<pe;le++)Me=Fe[le],I.format!==fi?ue!==null?$e?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,ue,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Be,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?X&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,ue,_e,Me.data):t.texImage2D(n.TEXTURE_2D,le,Be,Me.width,Me.height,0,ue,_e,Me.data)}else if(I.isDataArrayTexture)if($e){if(_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Be,$.width,$.height,$.depth),X)if(I.layerUpdates.size>0){let le=sd($.width,$.height,I.format,I.type);for(let pe of I.layerUpdates){let Re=$.data.subarray(pe*le/$.data.BYTES_PER_ELEMENT,(pe+1)*le/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,$.width,$.height,1,ue,_e,Re)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ue,_e,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,$.width,$.height,$.depth,0,ue,_e,$.data);else if(I.isData3DTexture)$e?(_t&&t.texStorage3D(n.TEXTURE_3D,Te,Be,$.width,$.height,$.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ue,_e,$.data)):t.texImage3D(n.TEXTURE_3D,0,Be,$.width,$.height,$.depth,0,ue,_e,$.data);else if(I.isFramebufferTexture){if(_t)if($e)t.texStorage2D(n.TEXTURE_2D,Te,Be,$.width,$.height);else{let le=$.width,pe=$.height;for(let Re=0;Re<Te;Re++)t.texImage2D(n.TEXTURE_2D,Re,Be,le,pe,0,ue,_e,null),le>>=1,pe>>=1}}else if(Fe.length>0){if($e&&_t){let le=Ne(Fe[0]);t.texStorage2D(n.TEXTURE_2D,Te,Be,le.width,le.height)}for(let le=0,pe=Fe.length;le<pe;le++)Me=Fe[le],$e?X&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ue,_e,Me):t.texImage2D(n.TEXTURE_2D,le,Be,ue,_e,Me);I.generateMipmaps=!1}else if($e){if(_t){let le=Ne($);t.texStorage2D(n.TEXTURE_2D,Te,Be,le.width,le.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,_e,$)}else t.texImage2D(n.TEXTURE_2D,0,Be,ue,_e,$);m(I)&&p(P),K.__version=H.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function O(k,I,y){if(I.image.length!==6)return;let P=Ie(k,I),z=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+y);let H=i.get(z);if(z.version!==H.__version||P===!0){t.activeTexture(n.TEXTURE0+y);let K=ft.getPrimaries(ft.workingColorSpace),ne=I.colorSpace===bs?null:ft.getPrimaries(I.colorSpace),ae=I.colorSpace===bs||K===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Pe=I.isCompressedTexture||I.image[0].isCompressedTexture,$=I.image[0]&&I.image[0].isDataTexture,ue=[];for(let pe=0;pe<6;pe++)!Pe&&!$?ue[pe]=_(I.image[pe],!0,s.maxCubemapSize):ue[pe]=$?I.image[pe].image:I.image[pe],ue[pe]=lt(I,ue[pe]);let _e=ue[0],Be=r.convert(I.format,I.colorSpace),Me=r.convert(I.type),Fe=M(I.internalFormat,Be,Me,I.colorSpace),$e=I.isVideoTexture!==!0,_t=H.__version===void 0||P===!0,X=z.dataReady,Te=E(I,_e);ye(n.TEXTURE_CUBE_MAP,I);let le;if(Pe){$e&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Fe,_e.width,_e.height);for(let pe=0;pe<6;pe++){le=ue[pe].mipmaps;for(let Re=0;Re<le.length;Re++){let Ce=le[Re];I.format!==fi?Be!==null?$e?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,0,0,Ce.width,Ce.height,Be,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,Fe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,0,0,Ce.width,Ce.height,Be,Me,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,Fe,Ce.width,Ce.height,0,Be,Me,Ce.data)}}}else{if(le=I.mipmaps,$e&&_t){le.length>0&&Te++;let pe=Ne(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Fe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if($){$e?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ue[pe].width,ue[pe].height,Be,Me,ue[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Fe,ue[pe].width,ue[pe].height,0,Be,Me,ue[pe].data);for(let Re=0;Re<le.length;Re++){let je=le[Re].image[pe].image;$e?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,0,0,je.width,je.height,Be,Me,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,Fe,je.width,je.height,0,Be,Me,je.data)}}else{$e?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Be,Me,ue[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Fe,Be,Me,ue[pe]);for(let Re=0;Re<le.length;Re++){let Ce=le[Re];$e?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,0,0,Be,Me,Ce.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,Fe,Be,Me,Ce.image[pe])}}}m(I)&&p(n.TEXTURE_CUBE_MAP),H.__version=z.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function q(k,I,y,P,z,H){let K=r.convert(y.format,y.colorSpace),ne=r.convert(y.type),ae=M(y.internalFormat,K,ne,y.colorSpace),Pe=i.get(I),$=i.get(y);if($.__renderTarget=I,!Pe.__hasExternalTextures){let ue=Math.max(1,I.width>>H),_e=Math.max(1,I.height>>H);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,H,ae,ue,_e,I.depth,0,K,ne,null):t.texImage2D(z,H,ae,ue,_e,0,K,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Oe(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,P,z,$.__webglTexture,0,ze(I)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,P,z,$.__webglTexture,H),t.bindFramebuffer(n.FRAMEBUFFER,null)}function V(k,I,y){if(n.bindRenderbuffer(n.RENDERBUFFER,k),I.depthBuffer){let P=I.depthTexture,z=P&&P.isDepthTexture?P.type:null,H=T(I.stencilBuffer,z),K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=ze(I);Oe(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,H,I.width,I.height):y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,H,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,H,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,k)}else{let P=I.textures;for(let z=0;z<P.length;z++){let H=P[z],K=r.convert(H.format,H.colorSpace),ne=r.convert(H.type),ae=M(H.internalFormat,K,ne,H.colorSpace),Pe=ze(I);y&&Oe(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,ae,I.width,I.height):Oe(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,ae,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ae,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(k,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=i.get(I.depthTexture);P.__renderTarget=I,(!P.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),F(I.depthTexture,0);let z=P.__webglTexture,H=ze(I);if(I.depthTexture.format===ur)Oe(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0);else if(I.depthTexture.format===fr)Oe(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Q(k){let I=i.get(k),y=k.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==k.depthTexture){let P=k.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),P){let z=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,P.removeEventListener("dispose",z)};P.addEventListener("dispose",z),I.__depthDisposeCallback=z}I.__boundDepthTexture=P}if(k.depthTexture&&!I.__autoAllocateDepthBuffer){if(y)throw new Error("target.depthTexture not supported in Cube render targets");J(I.__webglFramebuffer,k)}else if(y){I.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[P]),I.__webglDepthbuffer[P]===void 0)I.__webglDepthbuffer[P]=n.createRenderbuffer(),V(I.__webglDepthbuffer[P],k,!1);else{let z=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=I.__webglDepthbuffer[P];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,H)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),V(I.__webglDepthbuffer,k,!1);else{let P=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(k,I,y){let P=i.get(k);I!==void 0&&q(P.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),y!==void 0&&Q(k)}function we(k){let I=k.texture,y=i.get(k),P=i.get(I);k.addEventListener("dispose",C);let z=k.textures,H=k.isWebGLCubeRenderTarget===!0,K=z.length>1;if(K||(P.__webglTexture===void 0&&(P.__webglTexture=n.createTexture()),P.__version=I.version,a.memory.textures++),H){y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(I.mipmaps&&I.mipmaps.length>0){y.__webglFramebuffer[ne]=[];for(let ae=0;ae<I.mipmaps.length;ae++)y.__webglFramebuffer[ne][ae]=n.createFramebuffer()}else y.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){y.__webglFramebuffer=[];for(let ne=0;ne<I.mipmaps.length;ne++)y.__webglFramebuffer[ne]=n.createFramebuffer()}else y.__webglFramebuffer=n.createFramebuffer();if(K)for(let ne=0,ae=z.length;ne<ae;ne++){let Pe=i.get(z[ne]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&Oe(k)===!1){y.__webglMultisampledFramebuffer=n.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let ne=0;ne<z.length;ne++){let ae=z[ne];y.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,y.__webglColorRenderbuffer[ne]);let Pe=r.convert(ae.format,ae.colorSpace),$=r.convert(ae.type),ue=M(ae.internalFormat,Pe,$,ae.colorSpace,k.isXRRenderTarget===!0),_e=ze(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ue,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,y.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(y.__webglDepthRenderbuffer=n.createRenderbuffer(),V(y.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture),ye(n.TEXTURE_CUBE_MAP,I);for(let ne=0;ne<6;ne++)if(I.mipmaps&&I.mipmaps.length>0)for(let ae=0;ae<I.mipmaps.length;ae++)q(y.__webglFramebuffer[ne][ae],k,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ae);else q(y.__webglFramebuffer[ne],k,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(I)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){for(let ne=0,ae=z.length;ne<ae;ne++){let Pe=z[ne],$=i.get(Pe);t.bindTexture(n.TEXTURE_2D,$.__webglTexture),ye(n.TEXTURE_2D,Pe),q(y.__webglFramebuffer,k,Pe,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,0),m(Pe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ne=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,P.__webglTexture),ye(ne,I),I.mipmaps&&I.mipmaps.length>0)for(let ae=0;ae<I.mipmaps.length;ae++)q(y.__webglFramebuffer[ae],k,I,n.COLOR_ATTACHMENT0,ne,ae);else q(y.__webglFramebuffer,k,I,n.COLOR_ATTACHMENT0,ne,0);m(I)&&p(ne),t.unbindTexture()}k.depthBuffer&&Q(k)}function ce(k){let I=k.textures;for(let y=0,P=I.length;y<P;y++){let z=I[y];if(m(z)){let H=w(k),K=i.get(z).__webglTexture;t.bindTexture(H,K),p(H),t.unbindTexture()}}}let ve=[],N=[];function be(k){if(k.samples>0){if(Oe(k)===!1){let I=k.textures,y=k.width,P=k.height,z=n.COLOR_BUFFER_BIT,H=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=i.get(k),ne=I.length>1;if(ne)for(let ae=0;ae<I.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let ae=0;ae<I.length;ae++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let Pe=i.get(I[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,y,P,0,0,y,P,z,n.NEAREST),l===!0&&(ve.length=0,N.length=0,ve.push(n.COLOR_ATTACHMENT0+ae),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ve.push(H),N.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let ae=0;ae<I.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let Pe=i.get(I[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let I=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function ze(k){return Math.min(s.maxSamples,k.samples)}function Oe(k){let I=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ke(k){let I=a.render.frame;u.get(k)!==I&&(u.set(k,I),k.update())}function lt(k,I){let y=k.colorSpace,P=k.format,z=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||y!==fs&&y!==bs&&(ft.getTransfer(y)===wt?(P!==fi||z!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",y)),I}function Ne(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=oe,this.setupRenderTarget=we,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Oe}function i2(n,e){function t(i,s=bs){let r,a=ft.getTransfer(s);if(i===Wi)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vu)return n.BYTE;if(i===Hu)return n.SHORT;if(i===_a)return n.UNSIGNED_SHORT;if(i===fc)return n.INT;if(i===Xs)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===ba)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===$u)return n.RGB;if(i===fi)return n.RGBA;if(i===Xu)return n.LUMINANCE;if(i===qu)return n.LUMINANCE_ALPHA;if(i===ur)return n.DEPTH_COMPONENT;if(i===fr)return n.DEPTH_STENCIL;if(i===gc)return n.RED;if(i===vc)return n.RED_INTEGER;if(i===Zu)return n.RG;if(i===xc)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===Ao||i===Eo||i===Co||i===Ro)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===bc||i===Mc||i===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sc||i===Tc||i===Ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sc||i===Tc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ec||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===kc||i===Nc||i===Fc||i===Bc||i===Oc||i===zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ec)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Io||i===Vc||i===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Io)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yu||i===Gc||i===Wc||i===$c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var s2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r2=`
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

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new It({vertexShader:s2,fragmentShader:r2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends ps{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,_=new vd,m=t.getContextAttributes(),p=null,w=null,M=[],T=[],E=new We,b=null,C=new En;C.viewport=new ct;let A=new En;A.viewport=new ct;let v=[C,A],x=new tc,S=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let O=M[se];return O===void 0&&(O=new ma,M[se]=O),O.getTargetRaySpace()},this.getControllerGrip=function(se){let O=M[se];return O===void 0&&(O=new ma,M[se]=O),O.getGripSpace()},this.getHand=function(se){let O=M[se];return O===void 0&&(O=new ma,M[se]=O),O.getHandSpace()};function D(se){let O=T.indexOf(se.inputSource);if(O===-1)return;let q=M[O];q!==void 0&&(q.update(se.inputSource,se.frame,c||a),q.dispatchEvent({type:se.type,data:se.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",F);for(let se=0;se<M.length;se++){let O=T[se];O!==null&&(T[se]=null,M[se].disconnect(O))}S=null,R=null,_.reset(),e.setRenderTarget(p),f=null,d=null,h=null,s=null,w=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,V=null,J=null;m.depth&&(J=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=m.stencil?fr:ur,V=m.stencil?Mr:Xs);let Q={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Q),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new hi(d.textureWidth,d.textureHeight,{format:fi,type:Wi,depthTexture:new xo(d.textureWidth,d.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new hi(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(se){for(let O=0;O<se.removed.length;O++){let q=se.removed[O],V=T.indexOf(q);V>=0&&(T[V]=null,M[V].disconnect(q))}for(let O=0;O<se.added.length;O++){let q=se.added[O],V=T.indexOf(q);if(V===-1){for(let Q=0;Q<M.length;Q++)if(Q>=T.length){T.push(q),V=Q;break}else if(T[Q]===null){T[Q]=q,V=Q;break}if(V===-1)break}let J=M[V];J&&J.connect(q)}}let B=new G,j=new G;function W(se,O,q){B.setFromMatrixPosition(O.matrixWorld),j.setFromMatrixPosition(q.matrixWorld);let V=B.distanceTo(j),J=O.projectionMatrix.elements,Q=q.projectionMatrix.elements,oe=J[14]/(J[10]-1),we=J[14]/(J[10]+1),ce=(J[9]+1)/J[5],ve=(J[9]-1)/J[5],N=(J[8]-1)/J[0],be=(Q[8]+1)/Q[0],ze=oe*N,Oe=oe*be,ke=V/(-N+be),lt=ke*-N;if(O.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(lt),se.translateZ(ke),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),J[10]===-1)se.projectionMatrix.copy(O.projectionMatrix),se.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let Ne=oe+ke,k=we+ke,I=ze-lt,y=Oe+(V-lt),P=ce*we/k*Ne,z=ve*we/k*Ne;se.projectionMatrix.makePerspective(I,y,P,z,Ne,k),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function he(se,O){O===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(O.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let O=se.near,q=se.far;_.texture!==null&&(_.depthNear>0&&(O=_.depthNear),_.depthFar>0&&(q=_.depthFar)),x.near=A.near=C.near=O,x.far=A.far=C.far=q,(S!==x.near||R!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,R=x.far),C.layers.mask=se.layers.mask|2,A.layers.mask=se.layers.mask|4,x.layers.mask=C.layers.mask|A.layers.mask;let V=se.parent,J=x.cameras;he(x,V);for(let Q=0;Q<J.length;Q++)he(J[Q],V);J.length===2?W(x,C,A):x.projectionMatrix.copy(C.projectionMatrix),fe(se,x,V)};function fe(se,O,q){q===null?se.matrix.copy(O.matrixWorld):(se.matrix.copy(q.matrixWorld),se.matrix.invert(),se.matrix.multiply(O.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(O.projectionMatrix),se.projectionMatrixInverse.copy(O.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=da*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let re=null;function ye(se,O){if(u=O.getViewerPose(c||a),g=O,u!==null){let q=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let V=!1;q.length!==x.cameras.length&&(x.cameras.length=0,V=!0);for(let oe=0;oe<q.length;oe++){let we=q[oe],ce=null;if(f!==null)ce=f.getViewport(we);else{let N=h.getViewSubImage(d,we);ce=N.viewport,oe===0&&(e.setRenderTargetTextures(w,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(w))}let ve=v[oe];ve===void 0&&(ve=new En,ve.layers.enable(oe),ve.viewport=new ct,v[oe]=ve),ve.matrix.fromArray(we.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(we.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ce.x,ce.y,ce.width,ce.height),oe===0&&(x.matrix.copy(ve.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),V===!0&&x.cameras.push(ve)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let oe=h.getDepthInformation(q[0]);oe&&oe.isValid&&oe.texture&&_.init(e,oe,s.renderState)}}for(let q=0;q<M.length;q++){let V=T[q],J=M[q];V!==null&&J!==void 0&&J.update(V,O,c||a)}re&&re(se,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),g=null}let Ie=new Jm;Ie.setAnimationLoop(ye),this.setAnimationLoop=function(se){re=se},this.dispose=function(){}}},Tr=new jn,a2=new it;function o2(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,td(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,M,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===In&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===In&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),M=w.envMap,T=w.envMapRotation;M&&(m.envMap.value=M,Tr.copy(T),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),m.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(Tr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function l2(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let T=M.program;i.uniformBlockBinding(w,T)}function c(w,M){let T=s[w.id];T===void 0&&(g(w),T=u(w),s[w.id]=T,w.addEventListener("dispose",m));let E=M.program;i.updateUBOMapping(w,E);let b=e.render.frame;r[w.id]!==b&&(d(w),r[w.id]=b)}function u(w){let M=h();w.__bindingPointIndex=M;let T=n.createBuffer(),E=w.__size,b=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,T),T}function h(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=s[w.id],T=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,C=T.length;b<C;b++){let A=Array.isArray(T[b])?T[b]:[T[b]];for(let v=0,x=A.length;v<x;v++){let S=A[v];if(f(S,b,v,E)===!0){let R=S.__offset,D=Array.isArray(S.value)?S.value:[S.value],U=0;for(let F=0;F<D.length;F++){let B=D[F],j=_(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,R+U,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,M,T,E){let b=w.value,C=M+"_"+T;if(E[C]===void 0)return typeof b=="number"||typeof b=="boolean"?E[C]=b:E[C]=b.clone(),!0;{let A=E[C];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return E[C]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(w){let M=w.uniforms,T=0,E=16;for(let C=0,A=M.length;C<A;C++){let v=Array.isArray(M[C])?M[C]:[M[C]];for(let x=0,S=v.length;x<S;x++){let R=v[x],D=Array.isArray(R.value)?R.value:[R.value];for(let U=0,F=D.length;U<F;U++){let B=D[U],j=_(B),W=T%E,he=W%j.boundary,fe=W+he;T+=he,fe!==0&&E-fe<j.storage&&(T+=E-fe),R.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=T,T+=j.storage}}}let b=T%E;return b>0&&(T+=E-b),w.__size=T,w.__cache={},this}function _(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let T=a.indexOf(M.__bindingPointIndex);a.splice(T,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ta=class{constructor(e={}){let{canvas:t=ym(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=_s,this.toneMappingExposure=1;let T=this,E=!1,b=0,C=0,A=null,v=-1,x=null,S=new ct,R=new ct,D=null,U=new Ve(0),F=0,B=t.width,j=t.height,W=1,he=null,fe=null,re=new ct(0,0,B,j),ye=new ct(0,0,B,j),Ie=!1,se=new va,O=!1,q=!1;this.transmissionResolutionScale=1;let V=new it,J=new it,Q=new G,oe=new ct,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ve(){return A===null?W:1}let N=i;function be(L,Z){return t.getContext(L,Z)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nc}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),N===null){let Z="webgl2";if(N=be(Z,L),N===null)throw be(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ze,Oe,ke,lt,Ne,k,I,y,P,z,H,K,ne,ae,Pe,$,ue,_e,Be,Me,Fe,$e,_t,X;function Te(){ze=new A_(N),ze.init(),$e=new i2(N,ze),Oe=new y_(N,ze,e,$e),ke=new t2(N,ze),Oe.reverseDepthBuffer&&d&&ke.buffers.depth.setReversed(!0),lt=new R_(N),Ne=new Hb,k=new n2(N,ze,ke,Ne,Oe,$e,lt),I=new b_(T),y=new T_(T),P=new kv(N),_t=new v_(N,P),z=new E_(N,P,lt,_t),H=new P_(N,z,P,lt),Be=new I_(N,Oe,k),$=new __(Ne),K=new Vb(T,I,y,ze,Oe,_t,$),ne=new o2(T,Ne),ae=new Wb,Pe=new Jb(ze),_e=new g_(T,I,y,ke,H,f,l),ue=new Qb(T,H,Oe),X=new l2(N,lt,Oe,ke),Me=new x_(N,ze,lt),Fe=new C_(N,ze,lt),lt.programs=K.programs,T.capabilities=Oe,T.extensions=ze,T.properties=Ne,T.renderLists=ae,T.shadowMap=ue,T.state=ke,T.info=lt}Te();let le=new xd(T,N);this.xr=le,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let L=ze.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ze.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(L){L!==void 0&&(W=L,this.setSize(B,j,!1))},this.getSize=function(L){return L.set(B,j)},this.setSize=function(L,Z,ee=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,j=Z,t.width=Math.floor(L*W),t.height=Math.floor(Z*W),ee===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(B*W,j*W).floor()},this.setDrawingBufferSize=function(L,Z,ee){B=L,j=Z,W=ee,t.width=Math.floor(L*ee),t.height=Math.floor(Z*ee),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(S)},this.getViewport=function(L){return L.copy(re)},this.setViewport=function(L,Z,ee,te){L.isVector4?re.set(L.x,L.y,L.z,L.w):re.set(L,Z,ee,te),ke.viewport(S.copy(re).multiplyScalar(W).round())},this.getScissor=function(L){return L.copy(ye)},this.setScissor=function(L,Z,ee,te){L.isVector4?ye.set(L.x,L.y,L.z,L.w):ye.set(L,Z,ee,te),ke.scissor(R.copy(ye).multiplyScalar(W).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(L){ke.setScissorTest(Ie=L)},this.setOpaqueSort=function(L){he=L},this.setTransparentSort=function(L){fe=L},this.getClearColor=function(L){return L.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ee=!0){let te=0;if(L){let Y=!1;if(A!==null){let xe=A.texture.format;Y=xe===yc||xe===xc||xe===vc}if(Y){let xe=A.texture.type,Ee=xe===Wi||xe===Xs||xe===_a||xe===Mr||xe===pc||xe===mc,De=_e.getClearColor(),Ue=_e.getClearAlpha(),qe=De.r,Ye=De.g,He=De.b;Ee?(g[0]=qe,g[1]=Ye,g[2]=He,g[3]=Ue,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=qe,_[1]=Ye,_[2]=He,_[3]=Ue,N.clearBufferiv(N.COLOR,0,_))}else te|=N.COLOR_BUFFER_BIT}Z&&(te|=N.DEPTH_BUFFER_BIT),ee&&(te|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),_e.dispose(),ae.dispose(),Pe.dispose(),Ne.dispose(),I.dispose(),y.dispose(),H.dispose(),_t.dispose(),X.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",Kf),le.removeEventListener("sessionend",Qf),sr.stop()};function pe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let L=lt.autoReset,Z=ue.enabled,ee=ue.autoUpdate,te=ue.needsUpdate,Y=ue.type;Te(),lt.autoReset=L,ue.enabled=Z,ue.autoUpdate=ee,ue.needsUpdate=te,ue.type=Y}function Ce(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function je(L){let Z=L.target;Z.removeEventListener("dispose",je),Ft(Z)}function Ft(L){vn(L),Ne.remove(L)}function vn(L){let Z=Ne.get(L).programs;Z!==void 0&&(Z.forEach(function(ee){K.releaseProgram(ee)}),L.isShaderMaterial&&K.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ee,te,Y,xe){Z===null&&(Z=we);let Ee=Y.isMesh&&Y.matrixWorld.determinant()<0,De=C1(L,Z,ee,te,Y);ke.setMaterial(te,Ee);let Ue=ee.index,qe=1;if(te.wireframe===!0){if(Ue=z.getWireframeAttribute(ee),Ue===void 0)return;qe=2}let Ye=ee.drawRange,He=ee.attributes.position,dt=Ye.start*qe,xt=(Ye.start+Ye.count)*qe;xe!==null&&(dt=Math.max(dt,xe.start*qe),xt=Math.min(xt,(xe.start+xe.count)*qe)),Ue!==null?(dt=Math.max(dt,0),xt=Math.min(xt,Ue.count)):He!=null&&(dt=Math.max(dt,0),xt=Math.min(xt,He.count));let Zt=xt-dt;if(Zt<0||Zt===1/0)return;_t.setup(Y,te,De,ee,Ue);let Bt,vt=Me;if(Ue!==null&&(Bt=P.get(Ue),vt=Fe,vt.setIndex(Bt)),Y.isMesh)te.wireframe===!0?(ke.setLineWidth(te.wireframeLinewidth*ve()),vt.setMode(N.LINES)):vt.setMode(N.TRIANGLES);else if(Y.isLine){let Ge=te.linewidth;Ge===void 0&&(Ge=1),ke.setLineWidth(Ge*ve()),Y.isLineSegments?vt.setMode(N.LINES):Y.isLineLoop?vt.setMode(N.LINE_LOOP):vt.setMode(N.LINE_STRIP)}else Y.isPoints?vt.setMode(N.POINTS):Y.isSprite&&vt.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))vt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ge=Y._multiDrawStarts,ln=Y._multiDrawCounts,yt=Y._multiDrawCount,Mi=Ue?P.get(Ue).bytesPerElement:1,qr=Ne.get(te).currentProgram.getUniforms();for(let qn=0;qn<yt;qn++)qr.setValue(N,"_gl_DrawID",qn),vt.render(Ge[qn]/Mi,ln[qn])}else if(Y.isInstancedMesh)vt.renderInstances(dt,Zt,Y.count);else if(ee.isInstancedBufferGeometry){let Ge=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ln=Math.min(ee.instanceCount,Ge);vt.renderInstances(dt,Zt,ln)}else vt.render(dt,Zt)};function bt(L,Z,ee){L.transparent===!0&&L.side===Ct&&L.forceSinglePass===!1?(L.side=In,L.needsUpdate=!0,ol(L,Z,ee),L.side=ds,L.needsUpdate=!0,ol(L,Z,ee),L.side=Ct):ol(L,Z,ee)}this.compile=function(L,Z,ee=null){ee===null&&(ee=L),p=Pe.get(ee),p.init(Z),M.push(p),ee.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),L!==ee&&L.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let te=new Set;return L.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xe=Y.material;if(xe)if(Array.isArray(xe))for(let Ee=0;Ee<xe.length;Ee++){let De=xe[Ee];bt(De,ee,Y),te.add(De)}else bt(xe,ee,Y),te.add(xe)}),p=M.pop(),te},this.compileAsync=function(L,Z,ee=null){let te=this.compile(L,Z,ee);return new Promise(Y=>{function xe(){if(te.forEach(function(Ee){Ne.get(Ee).currentProgram.isReady()&&te.delete(Ee)}),te.size===0){Y(L);return}setTimeout(xe,10)}ze.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let bi=null;function is(L){bi&&bi(L)}function Kf(){sr.stop()}function Qf(){sr.start()}let sr=new Jm;sr.setAnimationLoop(is),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(L){bi=L,le.setAnimationLoop(L),L===null?sr.stop():sr.start()},le.addEventListener("sessionstart",Kf),le.addEventListener("sessionend",Qf),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(Z),Z=le.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,Z,A),p=Pe.get(L,M.length),p.init(Z),M.push(p),J.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),se.setFromProjectionMatrix(J),q=this.localClippingEnabled,O=$.init(this.clippingPlanes,q),m=ae.get(L,w.length),m.init(),w.push(m),le.enabled===!0&&le.isPresenting===!0){let xe=T.xr.getDepthSensingMesh();xe!==null&&nu(xe,Z,-1/0,T.sortObjects)}nu(L,Z,0,T.sortObjects),m.finish(),T.sortObjects===!0&&m.sort(he,fe),ce=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ce&&_e.addToRenderList(m,L),this.info.render.frame++,O===!0&&$.beginShadows();let ee=p.state.shadowsArray;ue.render(ee,L,Z),O===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,Y=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let xe=Z.cameras;if(Y.length>0)for(let Ee=0,De=xe.length;Ee<De;Ee++){let Ue=xe[Ee];tp(te,Y,L,Ue)}ce&&_e.render(L);for(let Ee=0,De=xe.length;Ee<De;Ee++){let Ue=xe[Ee];ep(m,L,Ue,Ue.viewport)}}else Y.length>0&&tp(te,Y,L,Z),ce&&_e.render(L),ep(m,L,Z);A!==null&&C===0&&(k.updateMultisampleRenderTarget(A),k.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(T,L,Z),_t.resetDefaultState(),v=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],O===!0&&$.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function nu(L,Z,ee,te){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ee=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||se.intersectsSprite(L)){te&&oe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(J);let Ee=H.update(L),De=L.material;De.visible&&m.push(L,Ee,De,ee,oe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||se.intersectsObject(L))){let Ee=H.update(L),De=L.material;if(te&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),oe.copy(L.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),oe.copy(Ee.boundingSphere.center)),oe.applyMatrix4(L.matrixWorld).applyMatrix4(J)),Array.isArray(De)){let Ue=Ee.groups;for(let qe=0,Ye=Ue.length;qe<Ye;qe++){let He=Ue[qe],dt=De[He.materialIndex];dt&&dt.visible&&m.push(L,Ee,dt,ee,oe.z,He)}}else De.visible&&m.push(L,Ee,De,ee,oe.z,null)}}let xe=L.children;for(let Ee=0,De=xe.length;Ee<De;Ee++)nu(xe[Ee],Z,ee,te)}function ep(L,Z,ee,te){let Y=L.opaque,xe=L.transmissive,Ee=L.transparent;p.setupLightsView(ee),O===!0&&$.setGlobalState(T.clippingPlanes,ee),te&&ke.viewport(S.copy(te)),Y.length>0&&al(Y,Z,ee),xe.length>0&&al(xe,Z,ee),Ee.length>0&&al(Ee,Z,ee),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function tp(L,Z,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new hi(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?ba:Wi,minFilter:$s,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let xe=p.state.transmissionRenderTarget[te.id],Ee=te.viewport||S;xe.setSize(Ee.z*T.transmissionResolutionScale,Ee.w*T.transmissionResolutionScale);let De=T.getRenderTarget();T.setRenderTarget(xe),T.getClearColor(U),F=T.getClearAlpha(),F<1&&T.setClearColor(16777215,.5),T.clear(),ce&&_e.render(ee);let Ue=T.toneMapping;T.toneMapping=_s;let qe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),O===!0&&$.setGlobalState(T.clippingPlanes,te),al(L,ee,te),k.updateMultisampleRenderTarget(xe),k.updateRenderTargetMipmap(xe),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let He=0,dt=Z.length;He<dt;He++){let xt=Z[He],Zt=xt.object,Bt=xt.geometry,vt=xt.material,Ge=xt.group;if(vt.side===Ct&&Zt.layers.test(te.layers)){let ln=vt.side;vt.side=In,vt.needsUpdate=!0,np(Zt,ee,te,Bt,vt,Ge),vt.side=ln,vt.needsUpdate=!0,Ye=!0}}Ye===!0&&(k.updateMultisampleRenderTarget(xe),k.updateRenderTargetMipmap(xe))}T.setRenderTarget(De),T.setClearColor(U,F),qe!==void 0&&(te.viewport=qe),T.toneMapping=Ue}function al(L,Z,ee){let te=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,xe=L.length;Y<xe;Y++){let Ee=L[Y],De=Ee.object,Ue=Ee.geometry,qe=te===null?Ee.material:te,Ye=Ee.group;De.layers.test(ee.layers)&&np(De,Z,ee,Ue,qe,Ye)}}function np(L,Z,ee,te,Y,xe){L.onBeforeRender(T,Z,ee,te,Y,xe),L.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Y.onBeforeRender(T,Z,ee,te,L,xe),Y.transparent===!0&&Y.side===Ct&&Y.forceSinglePass===!1?(Y.side=In,Y.needsUpdate=!0,T.renderBufferDirect(ee,Z,te,Y,L,xe),Y.side=ds,Y.needsUpdate=!0,T.renderBufferDirect(ee,Z,te,Y,L,xe),Y.side=Ct):T.renderBufferDirect(ee,Z,te,Y,L,xe),L.onAfterRender(T,Z,ee,te,Y,xe)}function ol(L,Z,ee){Z.isScene!==!0&&(Z=we);let te=Ne.get(L),Y=p.state.lights,xe=p.state.shadowsArray,Ee=Y.state.version,De=K.getParameters(L,Y.state,xe,Z,ee),Ue=K.getProgramCacheKey(De),qe=te.programs;te.environment=L.isMeshStandardMaterial?Z.environment:null,te.fog=Z.fog,te.envMap=(L.isMeshStandardMaterial?y:I).get(L.envMap||te.environment),te.envMapRotation=te.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,qe===void 0&&(L.addEventListener("dispose",je),qe=new Map,te.programs=qe);let Ye=qe.get(Ue);if(Ye!==void 0){if(te.currentProgram===Ye&&te.lightsStateVersion===Ee)return sp(L,De),Ye}else De.uniforms=K.getUniforms(L),L.onBeforeCompile(De,T),Ye=K.acquireProgram(De,Ue),qe.set(Ue,Ye),te.uniforms=De.uniforms;let He=te.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(He.clippingPlanes=$.uniform),sp(L,De),te.needsLights=I1(L),te.lightsStateVersion=Ee,te.needsLights&&(He.ambientLightColor.value=Y.state.ambient,He.lightProbe.value=Y.state.probe,He.directionalLights.value=Y.state.directional,He.directionalLightShadows.value=Y.state.directionalShadow,He.spotLights.value=Y.state.spot,He.spotLightShadows.value=Y.state.spotShadow,He.rectAreaLights.value=Y.state.rectArea,He.ltc_1.value=Y.state.rectAreaLTC1,He.ltc_2.value=Y.state.rectAreaLTC2,He.pointLights.value=Y.state.point,He.pointLightShadows.value=Y.state.pointShadow,He.hemisphereLights.value=Y.state.hemi,He.directionalShadowMap.value=Y.state.directionalShadowMap,He.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,He.spotShadowMap.value=Y.state.spotShadowMap,He.spotLightMatrix.value=Y.state.spotLightMatrix,He.spotLightMap.value=Y.state.spotLightMap,He.pointShadowMap.value=Y.state.pointShadowMap,He.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=Ye,te.uniformsList=null,Ye}function ip(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=Sa.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function sp(L,Z){let ee=Ne.get(L);ee.outputColorSpace=Z.outputColorSpace,ee.batching=Z.batching,ee.batchingColor=Z.batchingColor,ee.instancing=Z.instancing,ee.instancingColor=Z.instancingColor,ee.instancingMorph=Z.instancingMorph,ee.skinning=Z.skinning,ee.morphTargets=Z.morphTargets,ee.morphNormals=Z.morphNormals,ee.morphColors=Z.morphColors,ee.morphTargetsCount=Z.morphTargetsCount,ee.numClippingPlanes=Z.numClippingPlanes,ee.numIntersection=Z.numClipIntersection,ee.vertexAlphas=Z.vertexAlphas,ee.vertexTangents=Z.vertexTangents,ee.toneMapping=Z.toneMapping}function C1(L,Z,ee,te,Y){Z.isScene!==!0&&(Z=we),k.resetTextureUnits();let xe=Z.fog,Ee=te.isMeshStandardMaterial?Z.environment:null,De=A===null?T.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fs,Ue=(te.isMeshStandardMaterial?y:I).get(te.envMap||Ee),qe=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ye=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),He=!!ee.morphAttributes.position,dt=!!ee.morphAttributes.normal,xt=!!ee.morphAttributes.color,Zt=_s;te.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Zt=T.toneMapping);let Bt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,vt=Bt!==void 0?Bt.length:0,Ge=Ne.get(te),ln=p.state.lights;if(O===!0&&(q===!0||L!==x)){let Tn=L===x&&te.id===v;$.setState(te,L,Tn)}let yt=!1;te.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==ln.state.version||Ge.outputColorSpace!==De||Y.isBatchedMesh&&Ge.batching===!1||!Y.isBatchedMesh&&Ge.batching===!0||Y.isBatchedMesh&&Ge.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ge.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ge.instancing===!1||!Y.isInstancedMesh&&Ge.instancing===!0||Y.isSkinnedMesh&&Ge.skinning===!1||!Y.isSkinnedMesh&&Ge.skinning===!0||Y.isInstancedMesh&&Ge.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ge.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ge.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ge.instancingMorph===!1&&Y.morphTexture!==null||Ge.envMap!==Ue||te.fog===!0&&Ge.fog!==xe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==$.numPlanes||Ge.numIntersection!==$.numIntersection)||Ge.vertexAlphas!==qe||Ge.vertexTangents!==Ye||Ge.morphTargets!==He||Ge.morphNormals!==dt||Ge.morphColors!==xt||Ge.toneMapping!==Zt||Ge.morphTargetsCount!==vt)&&(yt=!0):(yt=!0,Ge.__version=te.version);let Mi=Ge.currentProgram;yt===!0&&(Mi=ol(te,Z,Y));let qr=!1,qn=!1,Za=!1,Ut=Mi.getUniforms(),ri=Ge.uniforms;if(ke.useProgram(Mi.program)&&(qr=!0,qn=!0,Za=!0),te.id!==v&&(v=te.id,qn=!0),qr||x!==L){ke.buffers.depth.getReversed()?(V.copy(L.projectionMatrix),bm(V),Mm(V),Ut.setValue(N,"projectionMatrix",V)):Ut.setValue(N,"projectionMatrix",L.projectionMatrix),Ut.setValue(N,"viewMatrix",L.matrixWorldInverse);let On=Ut.map.cameraPosition;On!==void 0&&On.setValue(N,Q.setFromMatrixPosition(L.matrixWorld)),Oe.logarithmicDepthBuffer&&Ut.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ut.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),x!==L&&(x=L,qn=!0,Za=!0)}if(Y.isSkinnedMesh){Ut.setOptional(N,Y,"bindMatrix"),Ut.setOptional(N,Y,"bindMatrixInverse");let Tn=Y.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ut.setValue(N,"boneTexture",Tn.boneTexture,k))}Y.isBatchedMesh&&(Ut.setOptional(N,Y,"batchingTexture"),Ut.setValue(N,"batchingTexture",Y._matricesTexture,k),Ut.setOptional(N,Y,"batchingIdTexture"),Ut.setValue(N,"batchingIdTexture",Y._indirectTexture,k),Ut.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ut.setValue(N,"batchingColorTexture",Y._colorsTexture,k));let ai=ee.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&Be.update(Y,ee,Mi),(qn||Ge.receiveShadow!==Y.receiveShadow)&&(Ge.receiveShadow=Y.receiveShadow,Ut.setValue(N,"receiveShadow",Y.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(ri.envMap.value=Ue,ri.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Z.environment!==null&&(ri.envMapIntensity.value=Z.environmentIntensity),qn&&(Ut.setValue(N,"toneMappingExposure",T.toneMappingExposure),Ge.needsLights&&R1(ri,Za),xe&&te.fog===!0&&ne.refreshFogUniforms(ri,xe),ne.refreshMaterialUniforms(ri,te,W,j,p.state.transmissionRenderTarget[L.id]),Sa.upload(N,ip(Ge),ri,k)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Sa.upload(N,ip(Ge),ri,k),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ut.setValue(N,"center",Y.center),Ut.setValue(N,"modelViewMatrix",Y.modelViewMatrix),Ut.setValue(N,"normalMatrix",Y.normalMatrix),Ut.setValue(N,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Tn=te.uniformsGroups;for(let On=0,iu=Tn.length;On<iu;On++){let rr=Tn[On];X.update(rr,Mi),X.bind(rr,Mi)}}return Mi}function R1(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function I1(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,Z,ee){Ne.get(L.texture).__webglTexture=Z,Ne.get(L.depthTexture).__webglTexture=ee;let te=Ne.get(L);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ee===void 0,te.__autoAllocateDepthBuffer||ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){let ee=Ne.get(L);ee.__webglFramebuffer=Z,ee.__useDefaultFramebuffer=Z===void 0};let P1=N.createFramebuffer();this.setRenderTarget=function(L,Z=0,ee=0){A=L,b=Z,C=ee;let te=!0,Y=null,xe=!1,Ee=!1;if(L){let Ue=Ne.get(L);if(Ue.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(N.FRAMEBUFFER,null),te=!1;else if(Ue.__webglFramebuffer===void 0)k.setupRenderTarget(L);else if(Ue.__hasExternalTextures)k.rebindTextures(L,Ne.get(L.texture).__webglTexture,Ne.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let He=L.depthTexture;if(Ue.__boundDepthTexture!==He){if(He!==null&&Ne.has(He)&&(L.width!==He.image.width||L.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(L)}}let qe=L.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ee=!0);let Ye=Ne.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ye[Z])?Y=Ye[Z][ee]:Y=Ye[Z],xe=!0):L.samples>0&&k.useMultisampledRTT(L)===!1?Y=Ne.get(L).__webglMultisampledFramebuffer:Array.isArray(Ye)?Y=Ye[ee]:Y=Ye,S.copy(L.viewport),R.copy(L.scissor),D=L.scissorTest}else S.copy(re).multiplyScalar(W).floor(),R.copy(ye).multiplyScalar(W).floor(),D=Ie;if(ee!==0&&(Y=P1),ke.bindFramebuffer(N.FRAMEBUFFER,Y)&&te&&ke.drawBuffers(L,Y),ke.viewport(S),ke.scissor(R),ke.setScissorTest(D),xe){let Ue=Ne.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ue.__webglTexture,ee)}else if(Ee){let Ue=Ne.get(L.texture),qe=Z;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.__webglTexture,ee,qe)}else if(L!==null&&ee!==0){let Ue=Ne.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ue.__webglTexture,ee)}v=-1},this.readRenderTargetPixels=function(L,Z,ee,te,Y,xe,Ee){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ne.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(De=De[Ee]),De){ke.bindFramebuffer(N.FRAMEBUFFER,De);try{let Ue=L.texture,qe=Ue.format,Ye=Ue.type;if(!Oe.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-te&&ee>=0&&ee<=L.height-Y&&N.readPixels(Z,ee,te,Y,$e.convert(qe),$e.convert(Ye),xe)}finally{let Ue=A!==null?Ne.get(A).__webglFramebuffer:null;ke.bindFramebuffer(N.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ee,te,Y,xe,Ee){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ne.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(De=De[Ee]),De){let Ue=L.texture,qe=Ue.format,Ye=Ue.type;if(!Oe.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-te&&ee>=0&&ee<=L.height-Y){ke.bindFramebuffer(N.FRAMEBUFFER,De);let He=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.bufferData(N.PIXEL_PACK_BUFFER,xe.byteLength,N.STREAM_READ),N.readPixels(Z,ee,te,Y,$e.convert(qe),$e.convert(Ye),0);let dt=A!==null?Ne.get(A).__webglFramebuffer:null;ke.bindFramebuffer(N.FRAMEBUFFER,dt);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _m(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xe),N.deleteBuffer(He),N.deleteSync(xt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,ee=0){L.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);let te=Math.pow(2,-ee),Y=Math.floor(L.image.width*te),xe=Math.floor(L.image.height*te),Ee=Z!==null?Z.x:0,De=Z!==null?Z.y:0;k.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,ee,0,0,Ee,De,Y,xe),ke.unbindTexture()};let L1=N.createFramebuffer(),D1=N.createFramebuffer();this.copyTextureToTexture=function(L,Z,ee=null,te=null,Y=0,xe=null){L.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,L=arguments[1],Z=arguments[2],xe=arguments[3]||0,ee=null),xe===null&&(Y!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=Y,Y=0):xe=0);let Ee,De,Ue,qe,Ye,He,dt,xt,Zt,Bt=L.isCompressedTexture?L.mipmaps[xe]:L.image;if(ee!==null)Ee=ee.max.x-ee.min.x,De=ee.max.y-ee.min.y,Ue=ee.isBox3?ee.max.z-ee.min.z:1,qe=ee.min.x,Ye=ee.min.y,He=ee.isBox3?ee.min.z:0;else{let ai=Math.pow(2,-Y);Ee=Math.floor(Bt.width*ai),De=Math.floor(Bt.height*ai),L.isDataArrayTexture?Ue=Bt.depth:L.isData3DTexture?Ue=Math.floor(Bt.depth*ai):Ue=1,qe=0,Ye=0,He=0}te!==null?(dt=te.x,xt=te.y,Zt=te.z):(dt=0,xt=0,Zt=0);let vt=$e.convert(Z.format),Ge=$e.convert(Z.type),ln;Z.isData3DTexture?(k.setTexture3D(Z,0),ln=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(k.setTexture2DArray(Z,0),ln=N.TEXTURE_2D_ARRAY):(k.setTexture2D(Z,0),ln=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);let yt=N.getParameter(N.UNPACK_ROW_LENGTH),Mi=N.getParameter(N.UNPACK_IMAGE_HEIGHT),qr=N.getParameter(N.UNPACK_SKIP_PIXELS),qn=N.getParameter(N.UNPACK_SKIP_ROWS),Za=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Bt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Bt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),N.pixelStorei(N.UNPACK_SKIP_IMAGES,He);let Ut=L.isDataArrayTexture||L.isData3DTexture,ri=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let ai=Ne.get(L),Tn=Ne.get(Z),On=Ne.get(ai.__renderTarget),iu=Ne.get(Tn.__renderTarget);ke.bindFramebuffer(N.READ_FRAMEBUFFER,On.__webglFramebuffer),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,iu.__webglFramebuffer);for(let rr=0;rr<Ue;rr++)Ut&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(L).__webglTexture,Y,He+rr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(Z).__webglTexture,xe,Zt+rr)),N.blitFramebuffer(qe,Ye,Ee,De,dt,xt,Ee,De,N.DEPTH_BUFFER_BIT,N.NEAREST);ke.bindFramebuffer(N.READ_FRAMEBUFFER,null),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||L.isRenderTargetTexture||Ne.has(L)){let ai=Ne.get(L),Tn=Ne.get(Z);ke.bindFramebuffer(N.READ_FRAMEBUFFER,L1),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,D1);for(let On=0;On<Ue;On++)Ut?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ai.__webglTexture,Y,He+On):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ai.__webglTexture,Y),ri?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tn.__webglTexture,xe,Zt+On):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Tn.__webglTexture,xe),Y!==0?N.blitFramebuffer(qe,Ye,Ee,De,dt,xt,Ee,De,N.COLOR_BUFFER_BIT,N.NEAREST):ri?N.copyTexSubImage3D(ln,xe,dt,xt,Zt+On,qe,Ye,Ee,De):N.copyTexSubImage2D(ln,xe,dt,xt,qe,Ye,Ee,De);ke.bindFramebuffer(N.READ_FRAMEBUFFER,null),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ri?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(ln,xe,dt,xt,Zt,Ee,De,Ue,vt,Ge,Bt.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D(ln,xe,dt,xt,Zt,Ee,De,Ue,vt,Bt.data):N.texSubImage3D(ln,xe,dt,xt,Zt,Ee,De,Ue,vt,Ge,Bt):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xe,dt,xt,Ee,De,vt,Ge,Bt.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xe,dt,xt,Bt.width,Bt.height,vt,Bt.data):N.texSubImage2D(N.TEXTURE_2D,xe,dt,xt,Ee,De,vt,Ge,Bt);N.pixelStorei(N.UNPACK_ROW_LENGTH,yt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mi),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qr),N.pixelStorei(N.UNPACK_SKIP_ROWS,qn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Za),xe===0&&Z.generateMipmaps&&N.generateMipmap(ln),ke.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,ee=null,te=null,Y=0){return L.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,te=arguments[1]||null,L=arguments[2],Z=arguments[3],Y=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Z,ee,te,Y)},this.initRenderTarget=function(L){Ne.get(L).__webglFramebuffer===void 0&&k.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?k.setTextureCube(L,0):L.isData3DTexture?k.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?k.setTexture2DArray(L,0):k.setTexture2D(L,0),ke.unbindTexture()},this.resetState=function(){b=0,C=0,A=null,ke.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var zt=Math.PI,Ri=zt*2,t0=Math.sqrt(3)/2;function qi(n,e){let t=Math.floor(e),i=t&1?1-(e-t):e-t;return[n-2.25+.5*i,(e-3.5)*t0]}var sn=Array.from({length:40},(n,e)=>qi(e%5,Math.floor(e/5))),_d=Array.from({length:6},(n,e)=>[Math.sin(e*zt/3),Math.cos(e*zt/3)]),n0=32,i0=20,bd=n=>()=>(n=n*48271%2147483647)/2147483647;function jc(n,e,t){let i=document.createElement("canvas");i.width=n*t,i.height=e*t;let s=i.getContext("2d");s.scale(t,t),s.translate(n/2,e/2),s.lineJoin="round",s.lineCap="round";let r=(c,u,h,d,f,g=1,_=0)=>{s.beginPath(),s.ellipse(c,u,h,d,_,0,Ri),s.fillStyle=f,s.globalAlpha=g,s.fill()},a=(c,u,h,d,f)=>{let g=s.createRadialGradient(c,u,0,c,u,h);g.addColorStop(0,d),g.addColorStop(1,d+"00"),r(c,u,h,h,g,f)},o=(c,u,h,d=1)=>{s.globalAlpha=d,s.strokeStyle=h,s.lineWidth=u,s.stroke(c)};function l(){let c=new _n(i);return c.colorSpace=Jt,c.anisotropy=4,c}return{c:s,dot:r,glow:a,line:o,texture:l}}function Cr(n){return 3.96+.34*Math.cos(1.11*n)+.16*Math.sin(n*2.35)}function c2(n){let e=bd(735),{c:t,dot:i,glow:s,line:r,texture:a}=jc(n0,i0,72);t.fillStyle="#214660",t.fillRect(-16,-10,32,20);for(let o=0;o<960;o++){let l=e()*26-13,c=e()*18-9;s(l,c,.5+e()*2.2,o%5<2?"#0c303a":o%5===3?"#44a28c":"#318581",.56)}for(let o=0;o<11800;o++){let l=e()*24-12,c=e()*18-9;if(i(l,c,.03+e()*.16,.008+e()*.035,o%2?"#c5c15f":"#0a1c25",.18,e()*zt),o%9===1)for(let u=0;u<4;u++)i(l+e()*.17,c+e()*.17,.018,.052,u===2?"#f0d483":"#aebb47",.52,e()*1.7)}for(let o of[-1,1]){let l=new Path2D;for(let c=0;c<=200;c++){let u=c*.1-10;l.lineTo(o*(Cr(u*o)+(e()-.5)*.145),u)}for(let[c,u,h]of[[2.3,"#182d24",.23],[1.99,"#154735",.54],[1.76,"#b3a568",.74],[1.57,"#66caaa",1],[1.37,"#238f8d",1],[1.18,"#117478",1],[.89,"#136373",1],[.58,"#155369",.61]])r(l,c,u,h);for(let c=0;c<1300;c++){let u=e()*18-9,h=e()*1.43-.715,d=o*(Cr(u*o)+h),f=o*(Math.atan((Cr(u*o+.1)-Cr(u*o-.1))*5)*-o+.13);if(i(d,u,.005+e()*.013,.034+e()*.13,e()<.8?"#d3ffe4":"#041e3d",.1+e()*.22,f),c%5===0){let g=o*(Cr(u*o)+Math.sign(h)*(.7+e()*.12)),_=.072+e()*.092;i(g,u+.03,_,_*.85,"#093641",.6),i(g,u,_*.95,_*.8,e()<.5?"#597057":"#7a8564",.96),i(g-.02,u-.014,_*.76,_*.56,"#c7c080",.5)}}}for(let[o,l,c,u]of n){let h=(o==="biome0_3"?.28:o==="biome0_0"?.75:.54)*u;s(l+.05,c,h*1.72,"#081723",.8),s(l,c,h*.84,"#09131d",.9)}for(let o of[-1,1]){for(let l of[-3.1,0,3.1])s(3.2*o,l,.96,"#ffb73d",.37);for(let l=0;l<110;l++){let c=o*(3.13+e()*.71),u=e()*7.8-3.9;i(c,u,.06,.025,e()<.5?"#db7519":"#ffd667",.63,e()*zt)}}for(let o=0;o<10;o++)t.beginPath(),t.roundRect(-3.1-o*.035,-3.9-o*.035,6.51+o*.07,7.88+o*.07,.45),t.fillStyle="#04121d",t.globalAlpha=.135,t.fill();return a()}function h2(){let{c:n,dot:e,glow:t,line:i,texture:s}=jc(8,8,192),r=bd(4921),a=n.createLinearGradient(0,-4,0,4);a.addColorStop(0,"#625568"),a.addColorStop(.42,"#425770"),a.addColorStop(.66,"#29546a"),a.addColorStop(1,"#143851"),n.fillStyle=a,n.fillRect(-4,-4,8,8);for(let o=0;o<146;o++)t(r()*8-4,r()*8-4,.26+r()*.72,o%2?"#142939":"#8db3c3",.17);for(let[o,l]of sn){let c=new Path2D;for(let[h,d]of _d)c.lineTo(o+h*.53,l+d*.53);c.closePath(),n.globalAlpha=.025+r()*.105,n.fillStyle=r()>.5?"#091630":"#e7e4c4",n.fill(c),i(c,.056,"#253639",.14),i(c,.011,"#bbddf3",.52),n.save(),n.clip(c);let u=n.createLinearGradient(o-.26,l-.44,o+.34,l+.46);u.addColorStop(0,"#b3e8ff"),u.addColorStop(.31,"#93b7c3"),u.addColorStop(.56,"#243b4c"),u.addColorStop(1,"#060c1a"),n.fillStyle=u,n.globalAlpha=.184,n.fill(c),n.translate(o,l);for(let h=0;h<6;h++){n.rotate(zt/3);let d=new Path2D;if(d.moveTo(-.108,.446),d.lineTo(0,.507),d.lineTo(.108,.446),i(d,.023,"#152633",.56),i(d,.011,h%3?"#98c9d0":"#f6d69a",.51),h%3===0){let f=new Path2D;f.moveTo(0,.472),f.lineTo(.02,.44),f.lineTo(0,.406),f.lineTo(-.02,.44),f.closePath(),n.fillStyle="#ffda8a",n.globalAlpha=.34,n.fill(f)}}for(let h=0;h<4;h++){let d=h*.17-.23,f=new Path2D;f.moveTo(-.51,d-.13),f.bezierCurveTo(-.27,d-.045,-.11,d+.054,.13,d+.058),f.lineTo(.62,d+.22),i(f,.013+h*.006,h%2?"#b8c5c6":"#0d162a",.046)}n.restore();for(let h=0;h<3;h++){let[d,f]=_d[Math.floor(r()*6)],g=new Path2D;g.moveTo(o+d*.54,l+f*.54),g.lineTo(o+d*.45+.046,l+f*.438),g.lineTo(o+d*.388,l+f*.4),g.lineTo(o+d*.283-.015,l+f*.318),i(g,.012,"#1c3238",.22)}}for(let o of[.64,.74,1.34,1.41,1.56,2.52,2.58]){let l=new Path2D;l.arc(0,0,o,0,Ri),i(l,.034,"#15283b",.5),i(l,.017,"#f3d288",o>2?.31:.47)}for(let o=0;o<48;o++){let l=o*Ri/48;n.save(),n.rotate(l);let c=new Path2D;if(c.moveTo(0,1.43),c.lineTo(0,o%3?1.47:1.524),i(c,o%3?.014:.036,"#e4c679",.71),o%3===0){let u=new Path2D;u.moveTo(0,1.249),u.lineTo(.062,1.353),u.lineTo(0,1.41),u.lineTo(-.062,1.353),u.closePath(),n.fillStyle="#0a1a2c",n.globalAlpha=.58,n.fill(u),i(u,.013,"#e1bc77",.78),e(0,1.348,.018,.031,"#a2f6ec",.81)}if(o%6===0){let u=new Path2D;u.moveTo(0,.15),u.lineTo(-.22,.44),u.lineTo(0,o%12?.88:1.16),u.lineTo(.22,.44),u.closePath(),n.fillStyle="#183247",n.globalAlpha=.47,n.fill(u),i(u,.019,"#f7dc8e",.6);let h=new Path2D;h.moveTo(0,.15),h.lineTo(-.22,.44),h.lineTo(0,o%12?.88:1.16),n.fillStyle="#ffdc8d",n.globalAlpha=.33,n.fill(h)}n.restore()}for(let o=0;o<15544;o++){let l=r()*6-3,c=r()*7.5-3.75;e(l,c,.004+r()*.038,.002+r()*.011,o%2?"#ebdfaf":"#111e24",.04+r()*.13,r()*zt)}for(let o=0;o<320;o++){let l=o%2?1:-1,c=r()*8-4,u=l*(2.5+r()*.63);t(u,c,.054+r()*.3,"#1a4150",.45);for(let h=0;h<4;h++)e(u+r()*.12,c+r()*.07,.02,.011,"#6eb8b3",.48,r()*zt)}return s()}function u2(){let{c:n,dot:e,line:t,glow:i,texture:s}=jc(8,8,152);n.fillStyle="#101f34",n.fillRect(-4,-4,8,8);for(let r of[-1,1]){n.save(),n.scale(r,r);for(let a=0;a<4;a++){let o=t0*(2*a-3.5);n.save(),n.translate(2.78,o);let l=new Path2D;l.moveTo(0,-.54),l.lineTo(-.485,-.265),l.lineTo(-.485,.265),l.lineTo(0,.54),n.fillStyle="#203a50",n.globalAlpha=.72,n.fill(l),t(l,.024,"#967042",.83);let c=new Path2D;c.moveTo(0,-.374),c.lineTo(-.213,-.214),c.lineTo(-.351,0),c.lineTo(-.213,.214),c.lineTo(0,.374),t(c,.024,"#0e2429",.78),n.translate(-.02,0),t(c,.016,"#d7aa5d",.87);let u=new Path2D;u.moveTo(-.061,0),u.lineTo(-.186,-.098),u.lineTo(-.275,0),u.lineTo(-.186,.098),u.closePath(),n.fillStyle=o*r<0?"#874630":"#177269",n.globalAlpha=1,n.fill(u),t(u,.025,"#edba62",.79),i(-.169,0,.138,o*r<0?"#ff8148":"#3be5b8",.37),e(-.17,0,.037,.026,"#ffecb3"),n.restore()}for(let a=0;a<5;a++){let o=-2.25+a,l=new Path2D;l.moveTo(o-.342,3.588),l.lineTo(o,3.403),l.lineTo(o+.342,3.588),t(l,.024,"#a98048",.98),e(o,3.517,.041,.041,"#d89d4c",.85)}n.restore()}return s()}function d2(){let{c:n,texture:e}=jc(32,20,20),t=n.createLinearGradient(-14,0,14,0);for(let s of[-1,1])for(let[r,a]of[[2.9,"#06172000"],[4,"#0824311e"],[5.3,"#07273a48"],[7,"#09233e85"],[11,"#08172ab8"]])t.addColorStop(.5+s*r/28,a);n.fillStyle=t,n.fillRect(-16,-10,32,20);let i=n.createRadialGradient(0,0,3.4,0,0,8.5);return i.addColorStop(0,"#06152000"),i.addColorStop(.43,"#07152639"),i.addColorStop(1,"#02122390"),n.fillStyle=i,n.fillRect(-16,-10,32,20),e()}function f2(){let n=[],e=[],t=[],i=[],s=new G,r=new G;function a(c,u,h,d=1){s.subVectors(u,c).cross(r.subVectors(h,c)).normalize();for(let f of[c,u,h])n.push(...f),e.push(f.x/8+.5,.5-f.z/8),t.push(d,d,d),i.push(...s)}for(let[c,u]of sn){let h=new G(c,0,u),d=(m,p)=>_d.map(([w,M])=>new G(c+m*w,p,u+m*M)),f=d(.545,0),g=d(.567,-.032),_=d(.567,-.116);for(let m=0;m<6;m++){let p=(m+1)%6;a(h,f[m],f[p]),a(f[m],g[m],f[p],.78),a(f[p],g[m],g[p],.78),a(g[m],_[m],g[p],.47),a(g[p],_[m],_[p],.47)}}let o=new Et;for(let[c,u,h]of[["position",n,3],["uv",e,2],["color",t,3],["normal",i,3]])o.setAttribute(c,new rt(u,h));let l=new st(o,new Ot({map:h2(),roughness:.84,vertexColors:!0}));return l.receiveShadow=!0,l}function s0(n,e){let t=bd(9123),i=[],s=[],r=(x,S,R,D,U,F=!0)=>{let B=new st(x,S);return B.position.set(R,D,U),B.castShadow=F,B.receiveShadow=!0,n.add(B),B},a=new zi,o=new Map,l=x=>(o.has(x)||o.set(x,new Ot({color:x,roughness:.82})),o.get(x)),c=(x,S,R,D,U,F,B,j=0)=>{let W=r(a,l(B),x,R,S);return W.scale.set(D,F,U),W.rotation.y=j,W},u=new Map,h=(x,S,R,D,U,F,B,j=8)=>{let W=[D,U,F,j].join(",");return u.has(W)||u.set(W,new Vi(D,U,F,j)),r(u.get(W),l(B),x,R,S)};for(let x of[-1,1]){for(let S=0;S<7;S++)for(let R=0;R<13;R++){let D=-8.2+R*1.37+t()*.8,U=5.1+S*1.52+t()*.65;if(!(U<Cr(x*D)+.94||t()<.075)&&(i.push(["biome0_0",U*x,D,.5+t()*.62,t()*Ri,t()]),!(S>3)))for(let F=0;F<3;F++)i.push([F===0?"biome0_1":"biome0_3",x*(U+.72*t()-.49),D+.34+t()*.73,.42+t()*.5,t()*Ri,t()])}for(let S of[-3.1,0,3.1])for(let R of[-1,1])i.push(["biome0_1",x*3.4,S+R*.52,.31+t()*.23,t()*Ri,.5]),i.push(["biome0_3",x*3.38,S+R*.54,.47+t()*.23,t()*Ri,.5]);for(let S=0;S<28;S++){let R=-4.4+S*.34+t()*.23;if(Math.abs(R)<.74)continue;let D=x*(Cr(R*x)+.85+t()*.29);i.push([S%4?"biome0_1":"biome0_3",D,R,.35+t()*.54,t()*Ri,.6])}}for(let x of[-1,1])for(let S=0;S<5;S++)for(let R=0;R<6;R++){let D=R*1.28-3.27+t()*.72,U=x*(5.68+S*1.57+t()*.95);i.push(["biome0_0",D,U,.61+t()*.43,t()*Ri,t()])}let d=r(new hn(n0,i0),new Ot({map:c2(i)}),0,-.55,0,!1);d.rotation.x=-zt/2;let f=new At;for(let x of["biome0_0","biome0_1","biome0_3"]){let S=i.filter(U=>U[0]===x),R=e[x],D=new Nt(R.geometry,R.material,S.length);D.castShadow=D.receiveShadow=!0,S.forEach(([,U,F,B,j,W],he)=>{f.position.set(U,-.56,F),f.rotation.set(0,j,0),f.scale.setScalar(B),f.updateMatrix(),D.setMatrixAt(he,f.matrix);let fe=new Ve(x==="biome0_0"?W<.28?14189901:W<.66?4633276:8166059:10201546);D.setColorAt(he,fe.multiplyScalar((.54+W*.57)*(Math.abs(U)>8?.77:1)))}),n.add(D)}for(let x of[-1,1])for(let[S,R,D,U,F]of[["biome0_2",4.98,1.76,.64,.36],["landmark1",4.79,-.56,.74,-1.34],["biome0_2",5.56,-2.36,.63,.1]]){let B=e[S].clone();B.position.set(x*R,-.5,D),B.rotation.y=x*F,B.scale.setScalar(U),n.add(B)}let g=1846336,_=4216423,m=6714250,p=14000205,w=10117422;c(0,0,-.4,6.26,7.55,.47,g),c(0,0,-.244,6.34,7.62,.079,w),c(0,0,-.162,6.16,7.46,.136,2439228);let M=r(new hn(5.62,7.28),new Ot({map:u2()}),0,-.072,0,!1),T=M.geometry.attributes.uv;for(let x=0;x<T.count;x++)T.setXY(x,.5+(T.getX(x)-.5)*5.62/8,.5+(T.getY(x)-.5)*7.28/8);M.rotation.x=-zt/2,n.add(f2());let E=r(new hn(32,20),new cn({map:d2(),transparent:!0,depthTest:!1,depthWrite:!1}),0,0,0,!1);E.rotation.x=-zt/2,E.renderOrder=22;for(let x of[-1,1]){for(let S=0;S<12;S++){let R=(S-5.5)*.614;c(x*2.954,R,-.107,.351,.602,.263,S%3?_:m),c(x*2.954,R,.028,.292,.546,.036,g),c(x*2.954,R,.052,.082,.082,.018,p,zt/4),c(x*2.954,R-.16,.052,.014,.134,.016,w),c(x*2.954,R+.16,.052,.014,.134,.016,w)}for(let S of[-1,1]){let R=x*(2.955+S*.138);c(R,0,.053,.025,7.47,.046,p)}for(let S=0;S<10;S++){let R=(S-4.5)*.615;c(R,x*3.682,-.093,.598,.236,.253,S%3?_:m),c(R,x*3.684,.037,.521,.144,.036,g),c(R,x*3.684,.061,.084,.084,.032,p,zt/4)}c(0,x*3.795,-.047,6.18,.042,.087,p);for(let S of[-3.18,0,3.18]){let R=x*3.19,U=S===0?16757824:S>0?2617824:16738114;h(R,S,-.375,.39,.45,.37,g),h(R,S,-.144,.37,.42,.13,m),h(R,S,-.046,.36,.33,.06,w),h(R,S,.114,.292,.315,.29,_),h(R,S,.284,.345,.317,.082,p),h(R,S,.36,.277,.266,.084,g),h(R,S,.457,.318,.175,.156,w),h(R,S,.54,.313,.324,.044,p),h(R,S,.566,.239,.238,.024,3415580);for(let F=0;F<4;F++){let B=(F+.5)*zt/2,j=R+Math.sin(B)*.274,W=S+Math.cos(B)*.274;h(j,W,.603,.037,.051,.172,p,5),h(j,W,.729,0,.064,.125,w,5)}s.push({x:R,z:S,y:.62,color:U})}for(let S of[-1.6,1.6]){let R=3.315*x,D=S>0?1409913:10765881,U=new cn({color:S>0?8585195:16751191});for(let B=0;B<4;B++)c(R,S+(B-1.5)*.47,-.183,.275,.446,.223,B%2?g:_);c(R,S,-.046,.212,1.94,.075,w),c(R,S,.003,.156,1.91,.039,D),r(a,U,R,.025,S).scale.set(.026,.015,1.724);for(let B of[-.61,0,.61]){c(R,S+B,.05,.194,.194,.052,p,zt/4);let j=r(a,U,R,.086,S+B);j.scale.set(.104,.04,.104),j.rotation.y=zt/4}}}let b=new ui(1),C=new gr(1,0);for(let x of[-1,1]){let S=x<0?16741207:6091482,R=x<0?9514809:948604;for(let D=0;D<13;D++){let U=x*(3.894+D*.221);c(0,U,-.274-D*.01,2.035+.08*t(),.208,.128,D%3===0?6767160:7621688,t()*.012),c(0,U,-.197-D*.01,.799,.209,.017,R);for(let F of[-1,1])c(F*.378,U,-.185-D*.01,.041,.203,.016,p),h(F*.804,U,-.202-D*.01,.026,.027,.019,w,6)}for(let D of[-1,1]){for(let U=0;U<4;U++){let F=1.054*D,B=x*(4.008+U*.751);h(F,B,-.32,.115,.149,.622,g),h(F,B,-.075,.149,.141,.129,w),h(F,B,.018,.116,.131,.062,p),r(b,l(S),F,.119,B,!1).scale.set(.074,.141,.074)}c(1.052*D,x*5.121,-.126,.083,2.564,.089,w);for(let U=0;U<28;U++){let F=x*(4.11+t()*1.32),B=D*(1.351+t()*1.711),j=r(C,l([1061433,3564369,4882530,2448996][U%4]),B,-.4,F);j.scale.set(.14+.159*t(),.096+.196*t(),.166+.164*t()),j.rotation.y=t()*Ri,U%4===0&&r(b,l(U%8?14391634:12429912),B,-.154,F).scale.set(.051,.097,.063)}}for(let D=0;D<3;D++){let U=x*(4.21+D*.634);c(0,U,-.174-D*.029,.26,.26,.016,p,zt/4),c(0,U,-.163-D*.029,.203,.203,.018,R,zt/4),c(0,U,-.149-D*.029,.073,.073,.022,S,zt/4)}for(let D of[-3.18,0,3.18]){let U=x*3.19;for(let F=0;F<8;F++){let B=Ri*F/8,j=U+.319*Math.sin(B),W=D+.319*Math.cos(B);c(j,W,.157,.081,.037,.239,w,B),r(b,l(D<0?16749140:D>0?8060907:p),j,.252,W).scale.set(.045,.074,.045),h(U+.215*Math.sin(B),D+.215*Math.cos(B),.58,.059,.074,.033,F%2?5055775:1382706,6)}}for(let D=0;D<12;D++){let U=(D-5.5)*.614;for(let F of[-1,1])h(x*(2.954+F*.092),U-.235,.056,.015,.017,.019,p,6),h(x*(2.954+F*.092),U+.235,.056,.015,.017,.019,p,6);c(x*2.954,U,.065,.044,.044,.017,U<0?15692632:5492676,zt/4)}}let A=new Map;for(let x of n.children){if(!x.isMesh||x.isInstancedMesh||!x.material.isMeshStandardMaterial||x.material.map||x.material.vertexColors)continue;let S=x.geometry.uuid;A.has(S)||A.set(S,[]),A.get(S).push(x)}let v=new Ot({roughness:.79});for(let x of A.values()){if(x.length<3)continue;let S=new Nt(x[0].geometry,v,x.length);x.forEach((R,D)=>{R.updateMatrix(),S.setMatrixAt(D,R.matrix),S.setColorAt(D,R.material.color),n.remove(R)}),S.castShadow=S.receiveShadow=!0,n.add(S)}return s}function r0(n,e,t){let i={value:0},s={value:0},r=new It({transparent:!0,depthWrite:!1,side:Ct,uniforms:{clock:i},vertexShader:`uniform float clock;varying float high;varying vec3 tint;
 void main(){
   high=uv.y; tint=instanceColor;
   float seed=instanceMatrix[3].x*31.+instanceMatrix[3].z*6.4;
   float a=seed+clock*7.7;
   vec3 p=position;
   p.y=(.5+p.y)*(.91+.156*sin(a)+.11*sin(1.932*a));
   p.x+=high*high*(.43*sin(a-5.*high)+.23*cos(a*1.71));
   p.z+=high*.47*sin(a*.63+high*6.);
   gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
 }`,fragmentShader:`varying vec3 tint; varying float high;
 void main(){
   vec3 c=mix(vec3(1.,.959,.724),tint,smoothstep(.15,.83,high));
   gl_FragColor=vec4(c,1.-.91*smoothstep(.82,1.,high));
   #include <colorspace_fragment>
 }`});r.forceSinglePass=!0;let a=new Nt(new Vi(.018,1,1,8,7,!0),r,e.length*5),o=new Nt(new hn(1,1),new cn({transparent:!0,map:t,blending:un,opacity:.74,depthWrite:!1}),e.length),l=new At;e.forEach(({x:u,y:h,z:d,color:f},g)=>{let _=new Ve(f);for(let m=0;m<5;m++){let p=m*zt/2;l.position.set(u+(m?.099*Math.sin(p):0),h-.041,d+(m?.099*Math.cos(p):0)),l.scale.set(m?.077:.137,m?.277+.047*Math.sin(g+m):.502,m?.077:.128),l.rotation.set(0,g*1.553,m?.232*Math.cos(p):0),l.updateMatrix(),a.setMatrixAt(g*5+m,l.matrix),a.setColorAt(g*5+m,_)}o.setColorAt(g,_)}),a.frustumCulled=o.frustumCulled=!1,a.renderOrder=1,o.renderOrder=2,n.add(a,o);let c=new Nt(new hn(2.29,11.3),new It({transparent:!0,blending:un,depthWrite:!1,uniforms:{clock:i,molten:s},vertexShader:`varying vec2 world;
   void main(){
     vec4 p=instanceMatrix*vec4(position,1.);
     world=p.xz;
     gl_Position=projectionMatrix*modelViewMatrix*p;
   }`,fragmentShader:`varying vec2 world;uniform float clock,molten;
   void main(){
     float z=world.y*sign(world.x);
     float distance=abs(world.x);
     float u=distance-(3.96+.34*cos(z*1.11)+.16*sin(z*2.35));
     float bank=(1.-smoothstep(.42,.678,abs(u)))*smoothstep(3.52,3.83,distance);
     float v=z*2.96+clock*.91;
     float f=sin(u*43.+sin(2.38*v+u*5.2)*.94)+.85*cos(21.*u-v*2.45)+.49*sin(3.1*v+u*32.);
     float ripple=smoothstep(1.57,2.38,f);
     float light=smoothstep(1.1,2.3,f)*(.5+.5*cos(z*1.54+u*13.+clock));
     float reflection=.11*sin(v+3.*u);
     vec3 tone=mix(vec3(.30,.87,1.),vec3(1.,.51,.06),molten);
     gl_FragColor=vec4(tone,bank*(ripple*.34+light*.19+.027+reflection*.14));
   }`}),2);for(let u=0;u<2;u++){let h=new it().makeRotationX(-zt/2);h.setPosition(u?3.96:-3.96,-.54,0),c.setMatrixAt(u,h)}return c.renderOrder=-5,n.add(c),(u,h,d,f)=>{s.value=+(f==="lava"),i.value=u*(s.value?.58:1),c.visible=!d&&f!=="snow",e.forEach(({x:g,y:_,z:m},p)=>{let w=u*8.373+p*2.83;l.rotation.set(-Math.asin(h),0,0),l.position.set(g,_+.244,m+.094),l.scale.setScalar(1.139+.109*Math.sin(w)+.043*Math.cos(w*2.14)),l.updateMatrix(),o.setMatrixAt(p,l.matrix)}),o.instanceMatrix.needsUpdate=!0}}var p2=new G(0,1,0),a0=new G,Rr=new At,Md=2*Math.PI;function m2(n){let e=[],t=[],i=[],s=new Ve,r=(l,c,u,h)=>{e.push(l,c,u),s.setHex(h),t.push(s.r,s.g,s.b)},a=(l,c=7)=>{let u=-1;for(let[h,d,f]of l){let g=e.length/3;for(let _=0;_<c;_++){let m=Md*_/c;if(r(Math.cos(m)*d,h,Math.sin(m)*d,f),u!==-1){let p=(_+1)%c;i.push(u+_,g+_,g+p,u+_,g+p,u+p)}}u=g}};if(n==="bolt"){a([[-.293,.001,5648423],[-.278,.018,16105577],[.144,.017,15458999],[.15,.016,9986366]]),a([[.101,.016,8041945],[.096,.069,6064025],[.144,.06,16643272],[.317,.001,16777215]],4);for(let l=0;l<3;l++){let c=Md*l/3,u=e.length/3;for(let[h,d,f]of[[.01,-.244,10495539],[.069,-.287,16737599],[.061,-.189,16767369],[.01,-.146,16775629]])r(h*Math.cos(c),d,h*Math.sin(c),f);i.push(u,u+1,u+2,u,u+2,u+3)}}else n==="vial"?a([[-.141,.003,2375734],[-.115,.096,3561773],[-.047,.118,9038888],[.033,.109,12255092],[.068,.046,5482834],[.097,.046,16768666],[.116,.061,16773283],[.121,.048,10116143],[.148,.041,14851407],[.148,.001,16768909]],8):n==="shell"?a([[-.131,.003,2762292],[-.113,.065,2629940],[-.062,.113,3158338],[-.025,.122,16740654],[.014,.125,16762931],[.019,.122,3483703],[.084,.093,4736853],[.113,.048,12284996],[.151,.034,15174952],[.194,.01,16767603],[.2,.001,16777215]],10):a([[-.213,.002,11665407],[-.105,.061,6867455],[-.061,.083,8121599],[.037,.068,11337727],[.242,.003,16773078]],5);let o=new Et;return o.setIndex(i),o.setAttribute("position",new rt(e,3)),o.setAttribute("color",new rt(t,3)),o.computeVertexNormals(),o}var g2=["vial","bolt","shell","ice"],Ea=class{constructor(e){let t=new Ot({vertexColors:!0,metalness:.1,roughness:.48,side:Ct});this.groups=g2.map(i=>{let s=new Nt(m2(i),t,32);return s.instanceMatrix.setUsage(pi),s.frustumCulled=!1,s.count=0,s.visible=!1,e.add(s),s})}start(){for(let e of this.groups)e.count=0}put(e,t,i,s,r,a,o,l){let c=e.card===8?0:e.card===1||e.card===4||e.building===3?1:e.card===13||e.building===1?2:e.card===14?3:-1,u=this.groups[c];return!u||u.count>=32?!1:(Rr.position.set(t,i,s),a0.set(r,a,o).normalize(),Rr.quaternion.setFromUnitVectors(p2,a0),c===0||c===2?Rr.rotateZ(Md*l+e.seed):Rr.rotateY(7*l+e.seed),Rr.scale.setScalar((c===1&&e.building===3?1.2:1)*(e.displayScale??1)),Rr.updateMatrix(),u.setMatrixAt(u.count++,Rr.matrix),!0)}finish(){for(let e of this.groups)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0)}};var an=Math.PI,Hn=an*2,ht=Math.sin,dn=Math.cos,rn=n=>Math.min(1,Math.max(0,n)),Kc=new Ve,Ii=16774878;function v2(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d");for(let t=0;t<16;t++){e.save(),e.translate(t%4*256+128,(t>>2)*256+128),e.strokeStyle=e.fillStyle="#fff",e.lineWidth=5,e.shadowColor="#fff",e.lineCap=e.lineJoin="round";let i=(r,a=!0)=>{e.beginPath();for(let o=0;o<r.length;o+=2)e.lineTo(r[o],r[o+1]);a?(e.closePath(),e.fill()):e.stroke()},s=(r,a)=>{e.lineWidth=a,e.beginPath(),e.arc(0,0,r,0,Hn),e.stroke()};switch(t){case 0:{let r=e.createRadialGradient(0,0,0,0,0,121);for(let[a,o]of[[0,1],[.1,.78],[.28,.42],[.54,.16],[.8,.03],[1,0]])r.addColorStop(a,"rgba(255,255,255,"+o+")");e.fillStyle=r,e.fillRect(-128,-128,256,256);break}case 1:{let r=e.createLinearGradient(0,-126,0,126);[0,.1,.35,1,.35,.1,0].forEach((a,o)=>r.addColorStop([0,.18,.4,.5,.6,.82,1][o],"rgba(255,255,255,"+a+")")),e.fillStyle=r,e.fillRect(-128,-128,256,256);break}case 2:e.shadowBlur=16,i([0,-102,18,-18,97,0,18,18,0,102,-18,18,-97,0,-18,-18]);break;case 3:e.shadowBlur=12,s(103,5),s(95,2),s(69,3);for(let r=0;r<24;r++)e.rotate(Hn/24),r%3===0?(i([0,-116,13,-85,0,-34,-13,-85,0,-116],!1),i([0,-99,7,-84,0,-65,-7,-84])):i([-6,-84,0,-92,6,-84,0,-77]);break;case 4:e.shadowBlur=13,s(104,6),e.globalAlpha=.5,s(92,2);break;case 5:e.shadowBlur=25,i([0,-112,48,-9,0,110,-48,-9]);break;case 6:e.shadowBlur=19,e.fillRect(-25,-88,50,176),e.fillRect(-88,-25,176,50);break;case 7:e.shadowBlur=12,e.lineWidth=11;for(let r=0;r<6;r++)e.rotate(Hn/6),i([0,0,0,101],!1),i([-27,71,0,46,27,71],!1);break;case 8:e.shadowBlur=19,e.beginPath(),e.moveTo(0,98),e.bezierCurveTo(-92,62,-34,12,-41,-34),e.quadraticCurveTo(-19,-19,-12,12),e.bezierCurveTo(32,-37,3,-54,2,-107),e.bezierCurveTo(81,7,69,78,0,98),e.fill();break;case 9:e.shadowBlur=9,e.lineWidth=11;for(let r=0;r<2;r++){let a=1+60*r;i([-82,a,0,a-67,82,a,0,a-28])}break;case 10:{e.shadowBlur=6;let r=[];for(let a=0;a<10;a++){let o=a%2?50:104;r.push(o*ht(a*an/5),-o*dn(a*an/5))}i(r);break}case 11:i([-128,-128,128,-128,128,128,-128,128]);break;case 12:e.shadowBlur=14,e.beginPath(),e.moveTo(-108,-4),e.bezierCurveTo(-45,-104,42,-5,109,-5),e.bezierCurveTo(23,94,-71,60,-108,-4),e.fill();break;case 13:i([0,-119,65,12,19,-10,11,106,-11,106,-19,-10,-65,12]);break;case 14:e.shadowBlur=17,i([-22,-90,22,-90,22,24,-22,24]),i([-22,55,22,55,22,99,-22,99]);break;case 15:e.shadowBlur=14,s(87,4);for(let r=0;r<8;r++)e.rotate(Hn/8),i([0,117,-9,85,0,74,9,85]);break}e.restore()}return new _n(n)}function x2(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");return e.font="900 94px Arial",e.textAlign="center",e.textBaseline="middle",e.lineWidth=15,e.lineJoin="round",e.strokeStyle="#061022",e.fillStyle="#fff",[..."0123456789+−★"].forEach((t,i)=>{let s=i%4*128+64,r=(i>>2)*128+68;e.strokeText(t,s,r),e.fillText(t,s,r)}),new _n(n)}var Qc=class{constructor(e,t,i,s=!1){this.limit=i,this.count=0;let r=new Et,a=new Uint16Array(i*6);for(let c=0;c<i;c++){let u=c*4;a.set([u,u+1,u+2,u+2,u+1,u+3],c*6)}r.setIndex(new pt(a,1)),this.store=new ga(new Float32Array(i*4*9),9),this.store.setUsage(pi),this.b=this.store.array,r.setAttribute("position",new gs(this.store,3,0)),r.setAttribute("uv",new gs(this.store,2,3)),r.setAttribute("dye",new gs(this.store,4,5)),t.minFilter=Jn,t.generateMipmaps=!1;let o=new It({uniforms:{atlas:{value:t}},transparent:!0,side:Ct,depthWrite:!1,depthTest:!s,blending:s?ci:un,vertexShader:`attribute vec4 dye;varying vec4 col;varying vec2 v;
       void main(){v=uv;col=dye;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D atlas;varying vec4 col;varying vec2 v;
       void main(){gl_FragColor=texture2D(atlas,v)*col;}`});o.forceSinglePass=!0;let l=this.mesh=new st(r,o);l.renderOrder=s?12:4,l.frustumCulled=!1,l.visible=!1,e.add(l)}start(e){this.count=0,this.s=e,this.c=Math.sqrt(1-e*e)}quad(e,t,i,s,r,a,o,l,c,u,h,d){if(d<.005||this.count===this.limit)return;Kc.setHex(h,fs);let f=this.b,g=this.count++*36,_=e%4*.25,m=.75-(e>>2)*.25;for(let p=0;p<4;p++){let w=g+p*9,M=p&1?1:-1,T=p&2?1:-1;f[w]=t+M*r+T*l,f[w+1]=i+M*a+T*c,f[w+2]=s+M*o+T*u,f[w+3]=_+(M>0?.248:.002),f[w+4]=m+(T>0?.248:.002),f[w+5]=Kc.r,f[w+6]=Kc.g,f[w+7]=Kc.b,f[w+8]=d}}flat(e,t,i,s,r,a,o,l){let c=dn(a)*r*.5,u=ht(a)*r*.5;this.quad(e,t,i,s,c,0,u,u,0,-c,o,l)}spark(e,t,i,s,r,a,o,l,c){let u=dn(o)*.5,h=ht(o)*.5;this.quad(e,t,i,s,r*u,r*h*this.c,-r*h*this.s,-a*h,a*u*this.c,-a*u*this.s,l,c)}beam(e,t,i,s,r,a,o,l,c){let u=(s-e)*.5,h=(r-t)*.5,d=(a-i)*.5,f=h*this.c-d*this.s,g=o*.5/(Math.hypot(u,f)||1);this.quad(1,e+u,t+h,i+d,u,h,d,-f*g,u*g*this.c,-u*g*this.s,l,c)}finish(){this.mesh.visible=!!this.count,this.count&&(this.mesh.geometry.setDrawRange(0,this.count*6),this.store.clearUpdateRanges(),this.store.addUpdateRange(0,this.count*36),this.store.needsUpdate=!0)}};function l0(){return new It({transparent:!0,depthWrite:!1,blending:un,uniforms:{pulse:{value:0}},vertexShader:`varying vec3 vN,vP;void main(){
      vP=position;vN=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec3 vN,vP;uniform float pulse;
    void main(){
      float edge=pow(1.-max(0.,normalize(vN).z),2.15);
      float ripple=smoothstep(.72,1.,sin(8.*vP.y-2.5*pulse));
      float cell=fract(5.4*vP.y+.067*cos(pulse*.87))-.5;
      float seam=(1.-smoothstep(.0,.052,abs(cell)))*smoothstep(.34,.83,edge);
      vec3 tint=mix(vec3(.06,.49,1.),vec3(.63,.98,1.),edge);
      gl_FragColor=vec4(tint,.023+.69*edge+ripple*(.035+edge*.135)+seam*.27);
    }`})}function o0(n,e){return[6,13,19,22,27].includes(n)?16745767:[8,18,25,28].includes(n)?6682009:[7,9,20,23].includes(n)?13597183:[11,12,14,21].includes(n)?4573951:e||16763223}var y2={hit:.64,slash:.22,shot:.23,jump:.355,heal:.84,shield:.68,death:.61,cast:.68,upgrade:.87,equip:.65,legend:1.04,finale:.69},eh=class{constructor(e){this.pool=[],this.seed=0,this.ammo=new Ea(e),this.fx=new Qc(e,v2(),2048),this.text=new Qc(e,x2(),512,!0)}clear(){this.pool.length=0,this.ammo.start(),this.ammo.finish()}push(e){if(this.pool.length>=120||!Number.isFinite(e.x)||!Number.isFinite(e.y))return;let[t,i]=qi(e.x,e.y),[s,r]=e.tx==null?[t,i]:qi(e.tx,e.ty),a=e.type,o=e.card,l=e.amount?Math.abs(Math.round(e.amount)):0,c=e.color||16763511;(a==="shot"||a==="cast"||a==="slash")&&(c=o0(o,c)),a==="upgrade"&&(c=16761936),a==="equip"&&(c=9369599),a==="heal"&&(c=6749612);let u=0;if(l){let d=this.pool.find(f=>f.uid===e.uid&&f.age<.11&&f.amount&&f.type===a);if(d){d.amount+=l;return}u=this.pool.reduce((f,g)=>f+Number(g.amount&&g.uid===e.uid&&g.age<.315),0)%3}let h={type:a,card:o,x:t,z:i,tx:s,tz:r,color:c,uid:e.uid,amount:l,slot:u,age:0,life:y2[a]||.45,seed:++this.seed*1.718};a==="shot"&&(o===11||e.building===2?h.arc=!0:o===23?h.ray=!0:([7,8,13,22].includes(o)||e.building===1)&&(h.lob=!0,h.life=.5),e.span&&!h.arc&&!h.ray&&(h.life=e.span+(h.lob?.186:0),h.land=e.span/h.life)),h.flip=e.flip??1,h.building=e.building,h.delay=e.delay,this.pool.push(h)}numbers(e,t,i){let{amount:s,slot:r,tx:a,tz:o,type:l}=e,c=(l==="heal"?"+":"")+s,u=Math.min(.4,Math.max(.22,22/i))*(s>=200?1.14:1)*(1+.24*ht(an*rn(t*3))),h=o-.47*t,d=a+[-.165,.198,-.286][r]+.08*ht(e.seed)*t,f=.77+t*.74+(r===2?.31:0),g=this.text,_=(.226*c.length+.06)*u,m=.38*u,p=f*g.c-h*g.s;if(e.dx==null){let E=1/0;for(let[b,C]of[[0,0],[.12,.31],[-.19,.52],[0,-.32],[-.42,.14],[.45,0],[.12,.76],[-.52,-.27],[.52,.47]]){let A=Math.hypot(b,C);(p+C>3.25||Math.abs(d+b)>2.7)&&(A+=9);for(let v of this.boxes)Math.abs(d+b-v.x)<v.w+_&&Math.abs(p+C-v.v)<v.h+m&&(A+=2);if(A<E&&(E=A,e.dx=b,e.dy=C),!A)break}}d+=e.dx;let w=Math.min(e.dy,3.43-p-m);f+=w*g.c,this.boxes.push({x:d,v:p+w,w:_,h:m});let M=rn((1-t)*2.9),T=l==="heal"?9699260:l==="shield"?9234431:s>=200?16764265:16774617;for(let E=0;E<c.length;E++){let b=c[E]==="+"?10:+c[E];this.text.spark(b,d+u*.438*(E-(c.length-1)*.5),f,h-w*g.s,u,u,0,T,M)}}shoot(e,t){let{x:i,z:s,tx:r,tz:a,seed:o,card:l,color:c}=e,u=r-i,h=a-s,d=Math.hypot(u,h),f=this.fx;if(e.arc||e.ray){let A=Math.round(t*4),v=e.ray?1:Math.max(6,Math.floor(d*5)),x=1-t*t,S=i,R=s,D=.61;for(let U=1;U<=v;U++){let F=U/v,B=U===v?0:ht(o+U*171.81+A*48)*.106,j=i+F*u+B,W=s+F*h+B*1.2,he=.57+.08*ht(F*an)+B;f.beam(S,D,R,j,he,W,e.ray?.44:.165,c,x*.79),f.beam(S,D,R,j,he,W,e.ray?.12:.055,13565951,x),(U===3||U===8)&&f.beam(S,D,R,S-.16,D+.23,R+.13,.052,8977151,x),S=j,D=he,R=W}f.spark(0,r,.63,a,1.26,1.26,0,c,x*.85);return}let g=e.land??.61,_=e.lob?rn(t/g):t,m=Math.min(e.lob?1.18:.25,d*(e.lob?.316:.06)),p=l===13||e.building>=0?.86:.644,w=p+(.478-p)*_+4*_*(1-_)*m,M=i+_*u,T=s+_*h,E=.79/(d||1),b=rn(_-E),C=p+(.478-p)*b+4*b*(1-b)*m;if(_<1){let A=this.ammo.put(e,M,w,T,u,.478-p+4*m*(1-2*_),h,_);f.beam(i+b*u,C,s+b*h,M,w,T,e.lob?.133:.085,c,A?.42:.84),f.spark(0,M,w,T,.722,.722,0,c,A?.39:.89),A||f.spark(l===14?7:e.lob?8:5,M,w,T,e.lob?.32:.153,.3,Math.atan2(-u,-h),Ii,.97),e.lob&&f.flat(4,M,.038,T,.255+.15*w,0,c,.31);for(let v=1;v<=5;v++){let x=rn(_-E*v*.19),S=p+(.478-p)*x+4*x*(1-x)*m,R=.13-.018*v;f.spark(2,i+x*u+dn(o+v*3)*.054,S,s+x*h,R,R,_+v,c,.92)}}else{let A=rn((t-g)/(1-g)),v=1-A;f.flat(4,r,.068,a,.44+2.5*Math.sqrt(A),0,c,v),f.spark(0,r,.58,a,1.67,1.67,0,c,v*.68);for(let x=0;x<10;x++){let S=o+x*Hn/10,R=(.16+.73*A)*(.52+.23*(x%3));f.spark(l===8?12:8,r+R*dn(S),.36+A*(.35+.35*(x%3)),a+R*ht(S),.35*v,.67*v,-dn(S),x%2?c:Ii,v)}}}slash(e,t){let i=this.fx,s=Math.atan2(e.tx-e.x,e.tz-e.z),r=[5,6,16,19,21,22,25,26,27].includes(e.card),a=e.card===12||e.card===15,o=e.card===2||e.card===3,l=ht(an*Math.sqrt(t));if(r||e.card===10){let u=rn(t/.41),h=e.tx-e.x,d=e.tz-e.z,f=e.x+h*u,g=e.z+d*u,_=.652+ht(an*u)*.185-.32*u;if(i.beam(e.x,.667,e.z,f,_,g,.13,e.color,l*.84),i.spark(2,f,_,g,.314,.354,s,e.color,l),t>.31){let m=rn((t-.31)/.69);i.flat(e.card===26?15:4,e.tx,.075,e.tz,.37+1.23*Math.sqrt(m),0,e.color,.86*(1-m));for(let p=0;p<7;p++){let w=p*Hn/7+s,M=.147+m*.551;i.spark(e.card===21?7:e.card===25?12:5,e.tx+M*ht(w),.177+ht(m*an)*.493,e.tz+M*dn(w),.138*(1-m),.289*(1-m),w,e.color,1-m)}}return}let c=a?3:1;for(let u=0;u<c;u++){let h=0,d=0,f=0,g=a?.981:o?1.426:1.961,_=a?.829:o?.69:.858;for(let m=0;m<13;m++){let p=m/12,w=s+(g*(p-.83)+t*1.214)*e.flip,M=e.x+_*ht(w),T=e.z+_*dn(w),E=.691-(o?.514:.315)*p+.111*(u-(c-1)*.5),b=ht(p*an)**.63*l;m&&(i.beam(h,d,f,M,E,T,b*(a?.092:.184),e.color,b*.81),i.beam(h,d,f,M,E,T,b*(a?.045:.073),Ii,b)),h=M,d=E,f=T}}}burst(e,t){let{type:i,card:s,x:r,z:a,tx:o,tz:l,color:c,seed:u}=e,h=this.fx,d=1-t,f=i==="heal",g=i==="upgrade",_=i==="equip",m=i==="cast";if(i==="legend"){let[b,C]={25:[6352263,12],26:[7855615,7],27:[16744501,8],28:[16750274,2]}[s],A=rn((t-.18)*3.25),v=ht(an*t);h.flat(3,r,.06,a,.83+.49*v,-t*.72,16765532,rn(d*2)*.74),h.flat(4,r,.073,a,.69+1.22*A,t,b,v*.69);for(let x=0;x<8;x++){let S=x*Hn/8+t*1.72,R=.36+.24*v,D=r+dn(S)*R,U=a+ht(S)*R;h.beam(D,.07,U,D,1.36+d*.67,U,.108,16765288,d*.48);let F=.12+(1.112+.38*(x%2))*t;h.spark(x%2?C:5,D,F,U,.235,.284,S*.5,x%2?b:Ii,v)}h.spark(2,r,.89+t*.65,a,.75,.9,t,Ii,v);return}if(i==="finale"){let b=rn(4*t),C=Math.sqrt(t);h.flat(3,r,.047,a,1.25+1.46*C,t*.325,16757573,d*.86),h.flat(4,r,.063,a,.4+4.3*C,0,16768389,d*.84),h.spark(0,r,.42,a,2.1*d,2.1*d,0,16757844,d*d);for(let A of[-1,1]){let v=1.03*b;h.beam(r-A*v,.09,a+.72*v,r+A*v,.84,a-.72*v,.28*d,16748070,d),h.beam(r-A*v,.09,a+.72*v,r+A*v,.84,a-.72*v,.102*d,Ii,d)}for(let A=0;A<30;A++){let v=Hn*A/30+u,x=(.72+.35*(A%4))*C,S=r+dn(v)*x,R=a+ht(v)*x,D=.19+ht(t*an)*(.43+.11*(A%8));h.spark(A%4?5:2,S,D,R,.125*d,.33*d,A+t*4,A%3?16760405:Ii,d)}return}if(i==="death"){h.flat(4,r,.033,a,.61+1.22*t,0,c,.661*d*d);for(let b=0;b<9;b++){let C=u+b*Hn/9+t*1.37,A=.057+.32*ht(t*an)+.121*(b%3),v=.116+t*(.694+.227*(b%5));h.spark(b%3===0?2:5,r+A*ht(C),v,a+A*dn(C),.099*d,.239*d,C*.148,b%3?c:Ii,.879*d)}return}if(i==="hit"){if(t>.46)return;let b=t/.46,C=.83*(1-b);h.spark(0,o,.47,l,C,C,0,c,.8*(1-b));for(let A=0;A<5;A++){let v=u+Hn*A/5,x=.12+.39*b;h.spark(5,o+x*dn(v),.33+b*.51,l+x*ht(v),.078,.248*(1-b),-v,Ii,1-b)}return}if(i==="jump"){let b=(1-t)*.57;h.flat(4,r,.051,a,.53+t*.71,0,c,b),h.flat(0,o,.054,l,.37+t*.8,0,c,.67*ht(an*t));return}let p=m?s===26?3.92:[5,9,19,21,25].includes(s)?2.83:1.78:g?2.02:1.38;if(h.flat(m||g?3:f||_?15:4,r,.06,a,.47+(p-.47)*Math.sqrt(rn(t*1.75)),u+t*.79,c,rn(d*1.4)),h.spark(0,r,.48,a,p*.82,p*.82,0,c,.46*d),m||g||_){h.flat(4,r,.058,a,p*(.46+Math.sqrt(t)*.87),u,c,.68*d);for(let b=0;b<6;b++){let C=u+Hn*b/6,A=r+.43*ht(C),v=a+.43*dn(C);h.beam(A,.05,v,A,.29+ht(t*an)*1.31,v,.13,c,.37*d)}}if(g){let b=ht(an*rn(t*1.5))*.25+.49;h.spark(10,r,1+t*.76,a+.05,b,b,0,16759867,rn(d*4)),h.spark(9,r,.58+t*.69,a+.06,.44,.44,0,Ii,rn(d*3))}let w=g?19:m?15:f?7:9,M=m&&[14,12].includes(s),T=m&&[6,13,19,22].includes(s),E=m&&[25,28,8].includes(s);for(let b=0;b<w;b++){let C=u+Hn*b/w+(f?3.65:1.45)*t,A=f?.41+.04*ht(b):(.18+.55*t)*(b%3*.29+.61),v=f?.27+(t*1.32+b*.37)%1.34:.28+(.19+.19*(b%5))*ht(an*t)+t*.48,x=f?b%3?2:6:M?7:T?8:E?12:b%3?5:2,S=(f?.16:T?.27:M||E?.23:.14)*rn(d*1.8);h.spark(x,r+A*ht(C),v,a+A*dn(C),S,x===5?S*1.6:S,f?0:C,b%3||f?c:Ii,rn(2*d))}}tick(e,t,i,s,r){if(this.boxes=[],this.ammo.start(),this.fx.start(t),this.text.start(t),!s&&r)for(let o of r.values()){if(o.dying)continue;let l=this.fx,{x:c,z:u}=o.node.position,h=o.attack;if(o.star>=3&&!o.tower){let d=o.star===4,f=2.2*o.age+o.node.id;for(let g=0;g<(d?6:3);g++){let _=f+g*Hn/(d?6:3),m=(o.age*.7+g*.382)%1,p=(d?.157:.091)*ht(m*an);l.spark(d?5:2,c+.428*ht(_),.105+m*(d?.798:.42),u+.428*dn(_),p,p*1.44,.22*ht(_),d?14391039:16768884,.85)}}if(h&&h.age<h.contact){let d=h.age/h.contact,f=ht(an*d*.81),g=o0(o.card,o.side?16744519:5636069);if(h.cast){l.flat(15,c,.061,u,.871+.296*d,d*1.3,g,f*.85);for(let _=0;_<4;_++){let m=d*3.6+Hn*_/4,p=.523-.217*d;l.spark(2,c+p*ht(m),.177+.54*d,u+p*dn(m),.126,.165,m,g,f)}}}if(o.speed>.64&&!o.jump&&!o.tower&&![11,14,23,24,26].includes(o.card)){let d=o.distance*3.08%1,f=o.figure.rotation.y,g=.094+.27*d;l.flat(0,c-g*ht(f),.05,u-g*dn(f),.16+.379*d,f,13937782,.349*(1-d))}}let a=0;for(let o of this.pool){o.age+=o.delay??e,o.delay=void 0;let l=o.age/o.life;l>=1||(this.pool[a++]=o,s||(o.type==="shot"?this.shoot(o,l):o.type==="slash"?this.slash(o,l):this.burst(o,l)),o.amount&&o.type!=="death"&&this.numbers(o,l,i))}this.pool.length=a,this.ammo.finish(),this.fx.finish(),this.text.finish()}};var c0={frost:new ct(.12,.57,1,1),jade:new ct(.047,.88,.48,1),ember:new ct(1,.139,.028,1)},h0=new ct(0,0,0,0),th=n=>Object.hasOwn(c0,n)?c0[n]:h0,wd=`
 varying vec4 vAlloy;
 uniform float uPhase;
 uniform vec4 livery;
 uniform float renown;
 float glint(float x,float softness){
   float radius=fwidth(x)*.68+softness;
   return (1.-smoothstep(0.,radius,abs(x)))*softness/radius;
 }
 vec3 enamelLight(vec3 base, vec3 dye, vec3 N, vec3 V, float floorFade){
   float finish=floor(vAlloy.w+.5);
   float grey=1.-step(.45,abs(finish-1.));
   float gold=1.-step(.45,abs(finish-2.));
   float hide=1.-step(.45,abs(finish-3.));
   float gem=1.-step(.45,abs(finish-4.));
   float glow=1.-step(.45,abs(finish-5.));
   float wool=1.-step(.45,abs(finish-6.));
   float skin=1.-step(.45,abs(finish-7.));
   float metal=grey+gold;
   vec3 rankColour=renown>3.5?vec3(.69,.31,1.):renown>2.5?vec3(1.,.57,.087):vec3(.33,.75,1.);
   float veteran=step(1.5,renown);
   float brightness=dot(dye,vec3(.25,.62,.13));
   vec3 dyed=(.046+brightness*1.35)*livery.rgb+.15*dye;
   float plain=1.-step(.45,finish);
   float weave=livery.a*(.68*plain+.63*grey+.94*wool+.67*hide+.85*gem+.94*glow);
   base=mix(base,dyed,weave);
   dye=mix(dye,dyed,weave);
   vec3 plate=rankColour*(.087+.91*brightness)+.28*dye;
   base=mix(base,plate,veteran*(.36*grey+.61*gold));
   dye=mix(dye,plate,veteran*(.36*grey+.61*gold));
   vec3 R=reflect(-V,N);
   float facing=max(0.,dot(N,V));
   float edge=pow(1.-min(1.,facing),3.);
   float ceilLight=smoothstep(.04,.77,R.y);
   float strip=glint(R.x+.37*R.y+.19*R.z-.33,.105);
   float low=glint(R.y-.21*R.x+.06,.105);
   float key=pow(max(0.,dot(R,normalize(vec3(-.57,.82,.39)))),34.);
   float edgeSun=pow(max(0.,dot(R,normalize(vec3(.74,.49,-.41)))),18.);
   float luma=dot(dye,vec3(.21,.72,.07));
   vec3 reflection=mix(vec3(.10,.19,.32),vec3(.78,1.,1.16),ceilLight);
   reflection+=vec3(.45,.24,.14)*smoothstep(.44,.9,-R.y);
   reflection+=vec3(.43,.64,.85)*strip+vec3(.43,.24,.092)*low;
   vec3 tint=mix(vec3(.69,.86,1.),vec3(1.,.62,.21),gold);
   tint=mix(tint,rankColour,veteran*.81);
   // Cold sky fill in shadow. Warm glints stay on the raised edges.
   vec3 polished=dye*reflection + tint*reflection*(.08+.18*luma+.075*edge);
   vec3 shaded=mix(base,polished,.52*metal);
   shaded+=(.10+.86*metal+.63*gem+.035*hide)*key*mix(vec3(1.,.92,.76),tint,.48);
   shaded+=edgeSun*(metal*.54+gem*.66+.047)*vec3(1.,.68,.37);
   shaded+=gem*(dye*(.27+.68*edge)+strip*vec3(.45,.7,.86)*.51);
   shaded+=glow*dye*(1.16+.19*sin(3.9*uPhase+vAlloy.y*9.));
   shaded+=skin*(.45*dye*vec3(1.,.73,.65)+vec3(.094,.037,.021)*(.33+edge));
   float side=smoothstep(-.66,.35,N.x-.23*N.y);
   vec3 rim=mix(vec3(.17,.57,.99),vec3(1.,.67,.27),side);
   shaded+=edge*(.106+.26*metal+.13*wool+.12*gem)*rim*(.44+.56*smoothstep(-.9,.26,N.y));
   shaded+=edge*(.26*metal+.24*wool+.11*hide+.23*plain)*livery.rgb;
   shaded+=veteran*rankColour*(edge*(.13+.055*renown)+.16*strip*metal+.17*gem);
   #ifdef STUDIO
     // A finely hatched weave on cloth and a brushed grain on metal.
     // Local coordinates keep marks fixed to the rotating mesh. Filter the
     // grooves in screen space to keep them from shimmering on phone screens.
     vec3 q=vAlloy.xyz;
     float grain=dot(q,vec3(35.,440.,48.))+sin(q.z*44.+q.x*38.)*2.;
     float weft=dot(q,vec3(388.,-38.,251.));
     float hatch=sin(grain)*(1.-smoothstep(1.6,4.,fwidth(grain)));
     float warp=sin(weft)*(1.-smoothstep(1.6,4.,fwidth(weft)));
     shaded*=1.+hatch*(metal*.053+wool*.067+hide*.049)+warp*(wool*.045+hide*.026);
     float streak=glint(fract(4.3*q.x+8.8*q.y+q.z+sin(25.*q.z)*.056)-.5,.015);
     shaded+=streak*metal*max(0.,.54*sin(q.y*47.+q.x*12.))*tint*.34;
   #endif
   shaded*=floorFade;
   // Compress the highlights without greying the enamel.
   vec3 over=max(shaded-.74,0.);
   return max(vec3(0.),min(shaded,vec3(.74))+over/(1.+over*3.47));
 }
`,Sd=`
  attribute float temper;
  attribute float drape;
  varying vec4 vAlloy;
  uniform float uPhase;
  vec3 ripple(vec3 pt){
    float flex=abs(drape);
    // Keep the collar pinned. Crest tips and the loose hem trail the wind.
    if(flex>.001){
      float a=3.47*uPhase-4.4*flex+pt.x*7.9;
      float b=sin(a)*.024+sin(1.89*a+.57)*.009;
      pt.x+=flex*(.03*sin(2.42*uPhase+flex*.83)+b);
      pt.z+=flex*b*(drape<0.?.76:1.55);
      pt.y+=flex*.016*sin(a+.84);
    }
    return pt;
  }
`;function u0(n){let e=new Ot({vertexColors:!0,roughness:.72,metalness:.015,side:Ct}),t={value:h0},i={value:1};return e.userData.appearance=(s,r)=>{t.value=th(s),i.value=r},e.onBeforeCompile=s=>{s.uniforms.uPhase=n,s.uniforms.livery=t,s.uniforms.renown=i,s.vertexShader=Sd+s.vertexShader.replace("#include <begin_vertex>",`
     vAlloy=vec4(position,temper);
     vec3 transformed=ripple(position);
   `),s.fragmentShader=`#define STUDIO
`+wd+s.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 paintN=inverseTransformDirection(normal,viewMatrix);
     vec3 paintV=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
     outgoingLight=enamelLight(outgoingLight,diffuseColor.rgb,paintN,paintV,1.);
     #include <opaque_fragment>
   `)},e}async function Ed(n){let e;if(n.startsWith("/")||n.startsWith("./")||n.startsWith("https://")){let d=await fetch(n);if(!d.ok)throw Error("Не удалось получить модели");e=await d.arrayBuffer()}else{let d=atob(n);e=new Uint8Array(d.length);for(let f=0;f<d.length;f++)e[f]=d.charCodeAt(f)}let t=e instanceof Uint8Array?e:new Uint8Array(e),i=t[0]===31&&t[1]===139?await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():t.buffer,s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),a=s+7&-4,o=(d,f)=>{let g=new d(i,a,f);return a+=g.byteLength+3&-4,g},l=([d,f,...g],_)=>{let m=o(Uint16Array,d*3),p=o(Int8Array,d*3),w=o(Uint8Array,d*3),M=o(Uint16Array,f),T=g[6]===1?o(Uint8Array,d):new Uint8Array(d),E=new Float32Array(d*3),b=new Int8Array(d*3),C=new Float32Array(d*3);for(let S=0;S<3;S++){let R=g[S],D=g[3+S]/65535,U=0;for(let F=0;F<d;F++){let B=d*S+F,j=F*3+S;U=U+m[B]&65535,E[j]=R+D*U,b[j]=p[B],C[j]=(w[B]/255)**2}}let A=M.slice();for(let S=1;S<A.length;S++)A[S]+=A[S-1];let v=new Et;if(v.setAttribute("position",new pt(E,3)),v.setAttribute("normal",new pt(b,3,!0)),v.setAttribute("color",new pt(C,3)),!g[6])for(let S=0;S<d;S++){let[R,D,U]=[C[S*3],C[S*3+1],C[S*3+2]];T[S]=R>.3&&R>D*1.23&&D>U*2.7&&D>.108?2:U>.36&&D>.44&&R<D*.29?5:U>R&&U<R*3&&R>.09?1:0}v.setAttribute("temper",new pt(T,1));let x=new Int8Array(d);if(/_(cape|crest)$/.test(_)){let S=_.endsWith("_crest"),R=S?2:1;for(let D=0;D<d;D++){let U=1-(E[D*3+R]-g[R])/g[R+3];x[D]=Math.round((S?-127:127)*U*U)}}return v.setAttribute("drape",new pt(x,1,!0)),v.setIndex(new pt(A,1)),v},c=new Ot({vertexColors:!0,side:Ct,roughness:.74,metalness:.035}),u=d=>{let f=d.mesh?new st(l(d.mesh,d.name),c):new Cn;if(f.name=d.name,d.translation&&f.position.fromArray(d.translation),d.rotation&&f.quaternion.fromArray(d.rotation),d.scale&&f.scale.fromArray(d.scale),d.children)for(let g of d.children)f.add(u(g));return f},h=new Cn;for(let d of r)h.add(u(d));if(a!==i.byteLength)throw Error("Версия моделей устарела");return h}var Td=new Map,Ad=n=>/_grade[234]$/.test(n.name)?Number(n.name.at(-1)):1;function _2(n,e){if(Td.has(n))return Td.get(n);let t=e.reduce((_,m)=>_+m.geometry.attributes.position.count,0),i=e.reduce((_,m)=>_+m.geometry.index.count,0),s=new Float32Array(3*t),r=new Int8Array(3*t),a=new Uint8Array(3*t),o=new Uint8Array(t),l=new Uint8Array(t),c=new Int8Array(t),u=t<65536?new Uint16Array(i):new Uint32Array(i),h=0,d=0;e.forEach((_,m)=>{let{attributes:p,index:w}=_.geometry;s.set(p.position.array,3*h),r.set(p.normal.array,3*h),l.set(p.temper.array,h),c.set(p.drape.array,h);for(let M=0;M<p.color.array.length;M++)a[3*h+M]=Math.round(255*Math.sqrt(p.color.array[M]));o.fill(m,h,h+p.position.count);for(let M=0;M<w.count;M++)u[d++]=w.array[M]+h;h+=p.position.count});let f=new Et;f.setIndex(new pt(u,1)),f.setAttribute("position",new pt(s,3)),f.setAttribute("normal",new pt(r,3,!0)),f.setAttribute("pigment",new pt(a,3,!0)),f.setAttribute("part",new pt(o,1)),f.setAttribute("temper",new pt(l,1)),f.setAttribute("drape",new pt(c,1,!0));let g=[1,2,3,4].map(_=>{let m=e.reduce((w,M)=>w+(Ad(M)<=_?M.geometry.index.count:0),0);if(m===i)return f;let p=new Et;p.setIndex(f.index);for(let[w,M]of Object.entries(f.attributes))p.setAttribute(w,M);return p.setDrawRange(0,m),p});return Td.set(n,g),g}var b2=`
  ${Sd}
  uniform mat4 limb[24];
  attribute float part;
  attribute vec3 pigment;
  varying vec3 vPaint;
  varying vec3 vN;
  varying vec3 vWorld;
  varying float vAltitude;
  void main(){
    mat4 transform=limb[int(part)];
    vAlloy=vec4(position,temper);
    vec4 local=transform*vec4(ripple(position),1.);
    vec4 world=modelMatrix*local;
    vAltitude=local.y;
    vWorld=world.xyz;
    vN=normalize(mat3(modelMatrix)*mat3(transform)*normal);
    vPaint=pigment*pigment;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`,M2=`
 ${wd}
 uniform vec3 flash;
 uniform float alpha;
 uniform float ghost;
 uniform vec2 departure;
 varying vec3 vPaint;
 varying vec3 vN;
 varying vec3 vWorld;
 varying float vAltitude;
 void main(){
   vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.);
   vec3 eye=normalize(vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z));
   float rim=pow(1.-clamp(dot(N,eye),0.,1.),2.7);
   vec3 sun=normalize(vec3(-.6,.89,.34));
   float diffuse=dot(N,sun);
   float key=.5*max(diffuse,0.)+.5*smoothstep(-.07,.59,diffuse);
   float sky=smoothstep(-.95,.8,N.y);
   float ground=mix(.82,1.,smoothstep(.0,.44,vWorld.y));
   vec3 light=mix(vec3(.38,.33,.41),vec3(.62,.77,.94),sky);
   light+=vec3(.95,.76,.53)*key;
   vec3 shade=enamelLight(vPaint*light,vPaint,N,eye,ground);
   float value=dot(shade,vec3(.207,.708,.085));
   shade=mix(shade,mix(shade,vec3(value),.22)*vec3(.93,.79,.78)+vec3(.052,.009,.006)+rim*vec3(.34,.051,.003),ghost);
   shade*=.75+.25*smoothstep(.02,.31,abs(dot(N,eye)));
   shade+=flash;
   // Flecks of burnt enamel break off in the same rising wave as the sparks.
   // Test in model space so the dissolve stays attached during a leap.
   if(departure.x>0.){
     vec3 tile=fract(floor(vAlloy.xyz*18.7)*vec3(.1559,.1031,.2113));
     tile+=dot(tile,tile.yxz+33.33);
     float ember=fract((tile.x+tile.y)*tile.z);
     float edge=vAltitude+.246*(ember-.5)+.113-1.715*departure.x;
     if(edge<0.) discard;
     vec3 embers=mix(vec3(.29,1.,.96),vec3(1.,.54,.12),departure.y);
     shade=mix(shade,embers*(1.15+ember),1.-smoothstep(.0,.13,edge));
   }
   gl_FragColor=vec4(shade,alpha);
   #include <colorspace_fragment>
 }
`,w2=new it().makeScale(0,0,0);function d0(n,e){let t=[n,...n.children].filter(l=>l.isMesh).sort((l,c)=>Ad(l)-Ad(c));if(!t.length||t.length>24)throw Error("Неверная модель "+n.name);for(let l of t)l.layers.disableAll();let i=_2(n.name,t),s=Array.from({length:24},()=>new it),r={limb:{value:s},flash:{value:new Ve(0)},alpha:{value:1},ghost:{value:0},livery:{value:th()},renown:{value:1},uPhase:{value:0},departure:{value:new We}},a=new It({vertexShader:b2,fragmentShader:M2,uniforms:r,side:Ct});a.forceSinglePass=!0;let o=new st(i[0],a);return o.frustumCulled=!1,e.add(o),{depart(l,c,u){r.flash.value.setHex(0),u?(a.transparent=!0,r.alpha.value=1-l):r.departure.value.set(l,c)},set(l,c,u){o.geometry=i[c-1]||i[0],r.uPhase.value=n.userData.clock||0,a.transparent=l==="veil",r.alpha.value=l==="veil"?.4:1,r.ghost.value=+(l==="preview"),r.livery.value=th(u),r.renown.value=c,r.flash.value.setHex({veil:1397110,hit:11686188,cast:6767625,stun:3560327}[l]||0),n.updateMatrix();for(let h=0;h<t.length;h++){let d=t[h];if(!d.visible){s[h].copy(w2);continue}s[h].copy(n.matrix),d!==n&&(d.updateMatrix(),s[h].multiply(d.matrix))}},dispose(){a.dispose()}}}var nh=class{constructor(e){let t=new hn(1.94,1.94);this.params=new vs(new Float32Array(4*48),4).setUsage(pi),t.setAttribute("mark",this.params),this.feet=new vs(new Float32Array(4*48),4).setUsage(pi),this.cast=new vs(new Float32Array(4*48),4).setUsage(pi),t.setAttribute("feet",this.feet),t.setAttribute("penumbra",this.cast);let i=new It({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`attribute vec4 mark;attribute vec4 feet;attribute vec4 penumbra;
     varying vec4 data;varying vec2 p;varying vec4 soles;varying vec4 shade;
     void main(){p=(uv-.5)*vec2(1.94,-1.94);data=mark;soles=feet;shade=penumbra;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec4 data;varying vec2 p;varying vec4 soles;varying vec4 shade;uniform float time;
     float ellipse(vec2 c,vec2 axes){
       vec2 q=(p-c)/axes;return 1.-smoothstep(.0,1.,dot(q,q));
     }
     void main(){
       float d=length(p);
       float edge=1.-smoothstep(.004,.024,abs(d-.403));
       float disc=1.-smoothstep(.37,.412,d);
       float foot=max(ellipse(soles.xy,vec2(.116,.115)),ellipse(soles.zw,vec2(.116,.115)));
       float shadow=max(ellipse(shade.xy,vec2(.28,.225)),ellipse(shade.zw,vec2(.27,.211))*.91);
       shadow=max(.82*shadow,.79*ellipse(vec2(.051,-.015),vec2(.414,.276)));
       shadow=clamp(shadow+.52*foot,.0,.98)*data.y;
       vec3 c=mix(vec3(.028,.86,.746),vec3(1.,.153,.047),data.x);
       float shine=0.,rank=0.;
       if(d>.32&&d<.48&&data.w>1.5){
         float a=atan(p.y,p.x);
         float spin=a*3.-time*1.83;
         shine=pow(max(0.,sin(spin)),7.);
         float arc=smoothstep(.35,.67,cos((data.w+2.)*a+time*1.16));
         rank=(1.-smoothstep(.004,.021,abs(d-.455)))*arc;
       }
       float alpha=max(max(edge*.96,.149*disc),max(shadow,rank*.89));
       vec3 color=mix(c,vec3(.006,.011,.023),smoothstep(.04,.55,shadow));
       color=mix(color,c+shine*vec3(.65,.39,.17),edge);
       vec3 metal=data.w<2.5?vec3(.32,.85,1.):data.w<3.5?vec3(.99,.611,.163):vec3(.91,.34,1.);
       color=mix(color,metal,rank);
       gl_FragColor=vec4(color,alpha*data.z);
       #include <colorspace_fragment>
     }`}),s=this.mesh=new Nt(t,i,48);s.frustumCulled=!1,s.renderOrder=-2,s.count=0,s.instanceMatrix.setUsage(pi),e.add(s),this.m=new it().makeRotationX(-Math.PI/2),this.a=new G,this.b=new G}begin(e){this.mesh.count=0,this.mesh.material.uniforms.time.value=e}add(e,t,i,s,r,a,o){let l=this.mesh.count++;this.mesh.setMatrixAt(l,this.m.setPosition(e,.027,t)),this.params.setXYZW(l,i,Math.max(.16,.88-s*.57),r?.85:1,a);let c=o.body.userData.doll,u=o.body.scale.x*o.figure.scale.x,h=(g,_)=>_?g.copy(_.position).multiplyScalar(u).applyQuaternion(o.figure.quaternion):g.set(0,0,0),d=h(this.a,c.footR||c.legR),f=h(this.b,c.footL||c.legL);this.feet.setXYZW(l,d.x,d.z,f.x,f.z),h(d,c.head),h(f,c.body),this.cast.setXYZW(l,d.x+.361*(d.y+s),d.z-.147*d.y,f.x+.177,f.z-.062)}finish(){this.mesh.instanceMatrix.needsUpdate=this.params.needsUpdate=this.cast.needsUpdate=this.feet.needsUpdate=!0}};var ih=Math.PI,Rd=2*ih,{sin:Xe,cos:Kn,abs:Dr,min:v0,max:Pn}=Math,Ur=()=>new G,x0=()=>new Ei,en=Ur(),Zs=Ur(),Vt=Ur(),Ir=Ur(),Cd=Ur(),Lr=Ur(),Uo=Ur(),f0=new WeakMap,Ca=x0(),S2=x0(),y0=new jn,Ms=["R","L"],Ht=n=>n.userData.rest,Mn=(n,e,t)=>Po.smoothstep(n,e,t),T2=n=>v0(1,Pn(0,n)),A2=new Set(["hero2","troop0","enemy2","enemy4","enemy9","enemy13"]),E2=new Set(["hero1","hero3","troop2","troop4","enemy11"]),Do=new Set(["enemy5","enemy8","boss9"]),C2=new Set(["enemy7","boss4","boss5","boss6","boss11"]);function sh(n){if(n.userData.doll)return n.userData.doll;let e={};for(let t of n.children){let i=t.name.split("_").at(-1);t.userData.rest=t.position.clone(),t.userData.bindQuat=t.quaternion.clone(),t.userData.size=t.scale.clone(),e[i]=t}return n.userData.doll=e}function _0(n){for(let e of n.children)e.position.copy(Ht(e)),e.quaternion.copy(e.userData.bindQuat),e.scale.copy(e.userData.size),e.visible=!0}function Gt(n,e){n.position.sub(Ht(e)).applyQuaternion(e.quaternion).add(e.position),n.quaternion.premultiply(e.quaternion)}function Pr(n,e,t,i,s){n.position.x+=t*e,n.position.y+=i*e,n.position.z+=s*e}function p0(n,e,t){let i=n["arm"+e],s=n["fore"+e],r=n["hand"+e],a=Ht(i).distanceTo(Ht(s))+Ht(s).distanceTo(Ht(r));Vt.subVectors(r.position,i.position);let o=Vt.length();if(o<a*.92)return;Vt.multiplyScalar(1/o);let l=.053*t*(1-Math.exp(-(o-.92*a)/(.073*t)));i.position.addScaledVector(Vt,l);let c=(o-l)/a-.965;if(c<=0)return;let u=-a*(c-.106*(1-Math.exp(-c/.106)));Vt.multiplyScalar(u),r.position.add(Vt),e==="R"?(n.orbit&&n.orbit.position.add(Vt),n.blade&&n.blade.position.add(Vt)):(n.standard&&n.standard.position.add(Vt),n.book&&(n.book.position.add(Vt),n.wisps.position.add(Vt),n.leaf.position.add(Vt)))}function Id(n){let e=f0.get(n.geometry);if(!e){let i=n.geometry.attributes.position;e=[];for(let s=0;s<13;s++){let r=s*Rd/12;Vt.set(s===12?0:.79*Kn(r),-1,s===12?0:.79*Xe(r));let a=-1/0,o=-1;for(let l=0;l<i.count;l++){let c=Vt.dot(en.fromBufferAttribute(i,l));c>a&&(a=c,o=l)}en.fromBufferAttribute(i,o),e.some(l=>l.equals(en))||e.push(en.clone())}f0.set(n.geometry,e)}Vt.set(0,1,0).applyQuaternion(S2.copy(n.quaternion).invert()).multiply(n.scale);let t=0;for(let i of e)t=v0(t,Vt.dot(i)+n.position.y);n.position.y-=t}function m0(n,e,t,i){en.subVectors(Ht(e),Ht(n)),Zs.subVectors(i,t);let s=en.lengthSq(),r=Dr(en.y)>Dr(en.z)?"y":"z",a=Math.sqrt(Pn(1e-5,Zs.lengthSq()-s+en[r]*en[r]))/(Dr(en[r])||1);n.scale[r]=Pn(.2,a),en[r]*=n.scale[r],n.quaternion.setFromUnitVectors(en.normalize(),Zs.normalize()),n.position.copy(t)}function Pd(n,e,t,i,s){let r=n.position,a=t.position,o=Ht(n).distanceTo(Ht(e)),l=Ht(e).distanceTo(Ht(t));Vt.subVectors(a,r);let c=Pn(1e-5,Vt.length());Vt.divideScalar(c);let u=Pn(1,c/(o+l)),h=(c*c+(o*o-l*l)*u*u)/(2*c),d=Math.sqrt(Pn(0,(o*u)**2-h**2));s?Ir.set(i*.31,.07,1):Ir.set(i*.66,-.91,-.64),Ir.addScaledVector(Vt,-Ir.dot(Vt)),Ir.lengthSq()<1e-4&&Ir.set(i,0,0),Cd.copy(r).addScaledVector(Vt,h).addScaledVector(Ir.normalize(),d),m0(n,e,r,Cd),m0(e,t,Cd,a)}function g0(n,e){en.subVectors(Ht(e),Ht(n)),Zs.subVectors(e.position,n.position),n.scale.setScalar(Zs.length()/en.length()),n.quaternion.setFromUnitVectors(en.normalize(),Zs.normalize())}function R2(n,e,t,i,s,r,a){let{head:o,gaze:l,crest:c}=n;if(l){let u=(e+1.4)%5.84,h=i?0:Pn(Mn(u,1.48,1.56)*(1-Mn(u,1.56,1.68)),Mn(u,5.08,5.14)*(1-Mn(u,5.14,5.25)));l.scale.y=Pn(.034,1-h*.976-a*.39),Gt(l,o)}c&&(c.rotation.set(-.024*t+.16*s-.09*r,.05*Xe(e*3.1),-.053*Xe(e*2.7+.2)+a*.16),Gt(c,o)),n.grade2?.visible&&!n.grade2.name.startsWith("troop")&&Gt(n.grade2,o),n.grade3?.visible&&Gt(n.grade3,o)}function I2(n,e,t,i,s,r,a,o,l,c){for(let u=0;u<2;u++){let h=2*u-1,d=Ms[u],f=n["leg"+d],g=n["shin"+d],_=n["foot"+d];if(!_)continue;let m=Xe(i)*h,p=Pn(0,m)*s,w=Kn(i)*h*s,M=Pn(0,h)*Xe(ih*a)*.066,T=l*(h>0?1:-.39)+(.107*h+.017)*(1-s)+w*.193,E=p*(.34*w-.048)+.04*w;Pr(f,e,r,o,.032*t+.32*l),Pr(_,e,h*(.041+c*.024-.024*s),.125*p+M+.14*Dr(E),c===0?T*.53:T),_.rotation.set(E,h*(.24+.12*c-.17*s),0,"YXZ"),Id(_),Pd(f,g,_,h,!0),c===0&&(f.visible=g.visible=!1)}}function P2(n,e,t,i,s,r){let a=n.name,o=Dr(Ht(e.armR).x)/.245,{gather:l,drive:c,weight:u,anticipate:h,hit:d,follow:f,echo:g,loose:_,cast:m,flip:p,breathe:w,sway:M,pace:T,speed:E,stride:b}=s,{head:C,body:A,cape:v,handL:x,handR:S}=e,R=Xe(1.37*i+.46),D=w,U=A2.has(a),F=E2.has(a),B=!!e.shaft,j=a==="hero3",W=(ce,ve,N)=>Pr(S,o,ce,ve,N),he=(ce,ve,N)=>Pr(x,o,ce,ve,N),fe=.066+.044*M,re=.022*R+.028*b,ye=.038+.073*E-.107*r,Ie=.014*b,se=.059*u,O=-.043+.015*D+.027*Dr(b)-r*.045,q=.018*M+.039*b,V=.081*R,J=-.023+.039*Xe(i*1.94+.23),Q=-.021*M,oe=U?1:F?0:.45;if(U){let ce=p<0,ve=a!=="enemy13",N=m&&ve,be=a==="enemy4",ze=a==="enemy9",Oe=a==="enemy2",ke=be?.25:.41;fe+=-.18+(ce?.5:-.56)*h+(ce?-.42:.62)*d,ye+=-.173*h+(N?.128:.198)*d+.033*g,re+=(ce?.159:-.134)*h+(ce?-.092:.096)*d,O-=.043*u,Ie+=.18*d-.051*h,q+=.055*d,se+=.117*u,he(-.042-.212*(N?d:h),.066+.026*M+.087*h+.019*d,.083+.063*b+.154*(N?d:h)-.117*d),x.rotation.set(-.14-.119*h,.156-.13*D-.32*h,.061+.052*M,"YXZ"),be&&(x.position.copy(Ht(x)),he(.152-.252*h,-.071+.162*h+.061*d,.046+.087*h),x.rotation.set(.16-.18*h,.689-.756*h,-.156+.214*h,"YXZ")),W(-.009+.037*M,.061+.019*D-.044*b,-.036-.079*b),S.rotation.set(.158+.075*M,-.17,.23+.06*R,"YXZ"),N?(W(-.141*h,.259*u,-.112*d),S.rotation.x-=.662*u,S.rotation.z+=.41*u):be?(W(.09*d,.195*u,.286*d-.201*h),S.rotation.x+=1.38*u+.136*f,S.rotation.y-=.2*d,S.rotation.z-=.36*u):(W((ce?.216:-.103)*h+(ce?-.174:.185)*d,ke*h+.104*d-.078*f,.205*d-.164*h),S.rotation.x+=-(ze?1.31:.966)*h+(ze?1.71:1.415)*d+.284*f,S.rotation.y+=p*(-.48*h+.15*d),S.rotation.z+=p*((Oe?.74:.39)*h-.57*d)),e.blade&&Gt(e.blade,S),e.standard&&(x.position.copy(Ht(x)),he(.039,.098+.067*d,.091-.07*d),x.rotation.set(.026+.024*M,.086*D,-.085-.037*R),e.standard.rotation.y=.164*Xe(i*4.2)-.283*u,e.standard.rotation.x=.063*Kn(i*3.5),Gt(e.standard,x))}else if(B){let ce=.146*l*(1-_)-.145*_*(1-s.recover),ve=u;fe+=.061-1.135*ve,ye+=.022+.101*d-.116*h,re+=.056*h,V+=.78*ve,J+=.045+.063*ve,Ie+=.072*d,he(.017*(1-ve),-.133*(1-ve)+.084*ve+.026*D,.003+.057*ve),W(-ce-.039*h,-.131*(1-ve)+.099*ve+.024*D,-.527*ce-.07*b),x.rotation.z=(-.365+.063*M)*(1-ve),S.rotation.z=-.29*(1-ve),Gt(e.threadU,x),Gt(e.threadD,x),e.shaft.position.copy(S.position),en.subVectors(Ht(x),Ht(S)),Zs.subVectors(x.position,S.position),e.shaft.quaternion.setFromUnitVectors(en.normalize(),Zs.normalize()),g0(e.threadU,e.shaft),g0(e.threadD,e.shaft),e.shaft.visible=!t.attack||t.attack.age<t.attack.contact||t.attack.age>t.attack.duration*.815}else if(F){let ve=m||(a==="troop4"||a==="enemy11");if(fe+=.164-.53*h+.35*d,ye+=-.164*h+.124*d,O+=.074*u-.056*f,J+=-.126*h+.063*d,W(-.036-.087*h+.102*d,.02+.283*h+.056*d+.037*D,.137*d-.057*b),S.rotation.set(.053-.45*h+.712*d+.061*g,.11*d,.148+.128*h+.047*M),he(.06-.126*d,.028+.21*h+.071*u+.043*M,.062+.145*d),x.rotation.x=-.214*h+.117*d,ve&&(he(-.094*h,.12*d,.123*d),ye-=.083*d),j){for(let be of[e.book,e.leaf,e.wisps])be&&(Pr(be,o,.023*D,.057+.029*M+.11*u,.008),be.rotation.z=.041*M-.136*d,Gt(be,x));e.wisps.rotation.y+=i*2.2+Rd*c;let N=i*.42%1;e.leaf.rotation.z+=2.34*Xe(ih*Mn(N,.1,.76))}else e.orbit&&(e.orbit.rotation.y=i*1.73+Rd*c,e.orbit.position.y+=D*.033*o,Gt(e.orbit,S))}else if(a==="hero4"){let ce=.092*Xe(4.37*i)*(.68+.32*Kn(i))+.158*h-.133*d+.03*g;fe-=.116-.41*h+.473*d,ye+=-.139*h+.116*d,re+=.042*D-.124*d,Q=.074*M-.147*h,W(ce*1.08+.013,ce+.033*u,.047*d+.021),S.rotation.z=ce*1.36,he(.036*h,.099*u+.026*D,.018*d),x.rotation.z=.044*M-.112*d,se+=.069*u,O+=.089*u}else if(a==="hero5")fe+=-.198-.407*h+.381*d,ye+=-.312*h+.33*d-.049*g,re+=.179*h-.125*d,se+=.145*u,Ie+=.153*d,O+=.074*h-.046*d,W(-.061-.115*h+.197*d,.107+.467*h-.142*d+.018*D,.116*d-.25*h-.088*b),S.rotation.set(.024-1.16*h+1.78*d+.167*f+.044*g,.168*d,.372+.28*h-.299*d,"YXZ"),he(-.092+.021*d-.124*h,.053+.327*h+.055*d,.121*d-.138*h+.106*b),x.rotation.x=-.19*h+.38*d;else if(a==="troop3"||a==="enemy12"){let ce=e.barrel;fe+=.16-.58*h+.594*d,ye+=-.171*h+.22*d-.034*g,W(-.04-.128*h+.156*d,.067+.362*h+.117*d+.044*M,-.233*h+.247*d-.042*b),S.rotation.set(-1.252*h+1.14*d,-.162*d,.164+.17*h-.237*d),he(-.054+.11*h,-.082-.051*d+.024*D,.076*b+.109*h),ce&&(ce.rotation.x=.044*M+.441*u,ce.rotation.z=-.145*d,ce.position.y+=(-.123*d+.061*g)*o,Ie-=.097*d)}else if(a==="enemy10"){fe+=.29*h-.377*d,O+=.12+.071*D+.121*u,ye-=.145*h-.223*d;for(let ce of[-1,1]){let ve=ce>0?x:S;Pr(ve,o,ce*(.046+.111*h-.142*d),.051+.047*Xe(i*2.47+ce)+.216*h,.17*d),ve.rotation.z=-ce*(.22+.516*u);let N=e[ce>0?"wingL":"wingR"];N.rotation.z=ce*(.133+.344*Xe(i*4.57)+.38*h),N.rotation.y=ce*(.191*Kn(i*4.57)+.233*u)}}else{let ce=a==="enemy1",ve=a==="boss10",N=ce&&p<0?1:-1;fe+=N*(.586*h-.544*d),ye+=.101-.153*h+.226*d,Ie+=.24*d-.078*h,se+=.121*u;for(let be of[-1,1]){let ze=be>0?x:S,Oe=N===be;Pr(ze,o,-be*(.047+(Oe?.156:.046)*d),.039+.041*Xe(i*2.39+be)+(Oe?.25:.081)*h,(Oe?.234:-.148)*d-.124*h+.13*be*b),ze.rotation.set((ve?.08:.36)+(Oe?1.237*d-.76*h:.127*h),-.241*be,-be*(.28+Oe*.322*h-.514*d),"YXZ")}}if(t.stun&&(J+=.229,Q+=.145*Xe(i*9),O-=.042),t.showcase&&!t.calm){let ce=(i+1.34)%7.73,ve=Mn(ce,.6,1.57)*(1-Mn(ce,2.13,3.21))*(1-u);V-=.284*ve,J+=.079*ve,fe-=.114*ve}C.rotation.set(J-.49*ye+.049*d-(t.preview?.317:t.showcase?0:.104),V-.47*fe*(B?1-u:1),Q-.36*re+.11*r,"YXZ"),v&&v.rotation.set(.049*D+.174*E+.285*d,-.083*M-.38*fe-.067*g,.061*R),R2(e,i,w,t.calm,d,h,r);let we=Ht(A).y-.7*o;if(I2(e,o,b,T,E,q,u,O,se,oe),B||(p0(e,"R",o),p0(e,"L",o)),Pd(e.armR,e.foreR,S,-1,!1),Pd(e.armL,e.foreL,x,1,!1),!e.footR)for(let ce=0;ce<2;ce++)e["leg"+Ms[ce]].rotation.x=Xe(i*3.38+ce)*.15;Ca.setFromEuler(y0.set(ye,fe,re,"YXZ")),Lr.set(0,.52*o+we,0),Uo.set(q*o,O*o,Ie*o);for(let ce of n.children)e.footR&&/_(leg|shin|foot)[LR]$/.test(ce.name)||(ce.position.sub(Lr).applyQuaternion(Ca).add(Lr).add(Uo),ce.quaternion.premultiply(Ca))}function L2(n,e,t,i,s,r){let{head:a,body:o,armL:l,armR:c}=e,u=n.name,h=Ht(o).y/.7||1,{anticipate:d,hit:f,follow:g,weight:_,cast:m,flip:p,breathe:w,sway:M,pace:T,speed:E,stride:b}=s,C=f-.46*d,A=.022*w+.054*Dr(b),v=.029*w+.085*E+f*.171-.125*d,x=.044*M+.043*b,S=.059*M,R=0;a.rotation.set(.036*Xe(i*2.37)-.092*d+.093*f-(t.preview?.176:0),.091*Xe(1.69*i),.04*M);for(let U=0;U<2;U++){let F=U*2-1,B=Ms[U],j=e["arm"+B],W=e["leg"+B];j.rotation.set(-F*b*.23-.041*M,F*.049*w,F*.071*Xe(2.31*i+.8)),W.rotation.x=F*b*.37,W.position.y+=Pn(0,F*b)*.079*h}if(Do.has(u)){for(let F=0;F<2;F++){let B=Ms[F],j=F*2-1,W=e["arm"+B];W.rotation.x=-j*.48*b-.43*d+.211*f,W.position.y+=Pn(0,-j*b)*.082*h}let U=u==="enemy8";R=C*(U?.293:.234),v+=.026*f-.092*d,A+=Xe(_*ih)*.085-.052*d+.047*f,a.rotation.x+=f*(U?.135:.17)-d*.093,a.rotation.y+=.183*p*f,e.tail&&e.tail.rotation.set(.164*Xe(i*3.1)+_*.37,.504*Xe(i*4.43)+f*.513,0),e.mirror&&(e.mirror.rotation.y=i*.66,e.mirror.position.y+=.043*w*h),e.jaw&&(e.jaw.rotation.x=.066+.038*Xe(4*i)+.43*d-.061*f,Gt(e.jaw,a))}else if(u==="boss3"){let U=(t.distance||0)/.46;for(let F of Ms){for(let B of["leg"+F,"front"+F,"hub"+F+"A","hub"+F+"B"])e[B].rotation.x=U;e["arm"+F].rotation.set(.019*M-.17*d+.162*f,0,0)}A=0,S=0,x=0,v=.011*w+.063*f,a.rotation.x+=f*.344-.236*d,a.position.z+=(.372*f-.166*d)*h,R=.123*C}else if(u==="boss2"){for(let U=0;U<2;U++){let F=U*2-1,B=Ms[U],j=e["arm"+B],W=e["plate"+B],he=F===p||m?1:.13;j.rotation.set(-.114+.093*w+he*(d*.513-f*.367),-F*(.124+he*(.476*f-.19*d)),F*(.084*M-.164*d)),j.position.z+=h*he*C*.334,W&&Gt(W,j);let fe=e["claw"+B];fe&&(fe.rotation.y=F*(.38*d-.129*f),Gt(fe,j));for(let[re,ye]of["foreleg","hindleg"].entries()){let Ie=e[ye+B];if(Ie){let se=Xe(T+.99+re*2.37)*F*E;Ie.rotation.x=.293*se,Ie.position.y+=Pn(0,se)*h*.092}}}A+=.06*d,x+=p*C*.068}else if(["boss4","boss5","boss11"].includes(u)){let U=u==="boss4",F=u==="boss11",B=(U?17.1:F?3.6:5.8)*i,j=Xe(B),W=U?.4:F?.23:.49,he=.82*j+.18*Xe(2*B-.56);for(let fe=0;fe<2;fe++){let re=fe*2-1,ye=Ms[fe],Ie=e["wing"+ye]||e["arm"+ye];Ie.rotation.set(.066*Kn(B),re*(.162*Kn(B)+.28*d),re*(.06+W*he+.34*d-.122*f));let se=e["tip"+ye];se&&(se.rotation.z=re*(.27*Xe(B-.91)-.089*f),se.rotation.y=re*.113*Kn(B-.33),Gt(se,Ie)),Ie!==e["arm"+ye]&&(e["arm"+ye].rotation.x=-.19-.11*w-.28*f);let O=e["leg"+ye];O.rotation.x=.158+.074*Xe(i*3.37+re)-.241*_}e.swarm&&(e.swarm.rotation.y=i*1.65+f*.87),e.jaw&&(e.jaw.rotation.x=.043+.043*w+.361*_,Gt(e.jaw,a)),e.inferno&&(e.inferno.visible=f>.08,e.inferno.scale.z=.66+f*1.1,Gt(e.inferno,a)),A+=.111+(U?.046:.097)*Kn(B*(U?.5:1))+.107*d,v+=.113*f-.157*d,R=C*.215,!U&&!F&&(a.rotation.y+=.37*Xe(1.711*i)*(1-_),a.rotation.z+=.196*Xe(i*1.67+.12)*(1-_))}else if(u==="boss6"){A+=.14+.073*Xe(i*2.82)+.126*d,e.bell.rotation.z=Xe(i*3.1)*.201+.62*C*p,e.bell.rotation.x+=.216*f,c.rotation.x=-.266-.486*d+.568*f,l.rotation.x=-.173-.368*d-.281*f;for(let U=0;U<2;U++)e["leg"+Ms[U]].rotation.set(.178*Xe(i*4.31+U*2.4),.256*M,(U*2-1)*(.139+.087*w+.19*d))}else if(u==="boss8")S+=.482*C,c.rotation.set(.091-.12*d+.67*f,0,.088+.053*M+.18*d),l.rotation.set(-.182-.459*d+.447*f,.17*C,.123*w+.16*d),e.bloom.rotation.y=i*.63+_*1.08,a.rotation.z+=.126*Xe(1.84*i),A+=_*.09;else{let U=u==="boss7",F=u==="enemy7";for(let B=0;B<2;B++){let j=B*2-1,W=Ms[B],he=e["arm"+W],fe=e["fist"+W],ye=m||F||j===(U?-1:-p)?1:.21;he.rotation.x+=U&&j===-1?1.18*f-.833*d:-.116-ye*(.61*d+1.06*f),he.rotation.y-=j*(.096+ye*(.21*d-.28*f)),he.rotation.z+=j*ye*(.064+.438*d+.129*f),he.position.z+=.191*C*ye*h,fe&&(fe.rotation.x=-.283*d+.223*g,Gt(fe,he));let Ie=e["bark"+W];Ie&&(Ie.rotation.y=-j*(.196+.113*w+.629*_),Ie.position.x+=j*.114*_*h)}e.orbit&&(e.orbit.rotation.y=i*1.72+_*.193),F&&(A+=.124+.089*Xe(i*3.44)),S+=.23*C*p,R=.19*C,v+=.053*f-.062*d,A+=.116*d-.033*f}e.grade2?.visible&&Gt(e.grade2,a),e.grade3?.visible&&Gt(e.grade3,a);let D=u==="boss3"||Do.has(u);Ca.setFromEuler(y0.set(v-.106*r,S,x-(t.stun?.111:0),"YXZ")),Lr.copy(Ht(o)),Lr.y-=.093*h,Uo.set(.041*h*b,Pn(0,A)*h,R*h);for(let U of n.children){let F=/_(leg[LR]|foreleg[LR]|hindleg[LR])$/.test(U.name);if(F&&!C2.has(u)){Do.has(u)&&(U.position.z+=Uo.z*.53,U.rotation.x+=R*.37),u!=="boss3"&&Id(U);continue}u==="boss3"&&/_(front[LR]|hub[LR][AB])$/.test(U.name)||(D&&U===o&&(U.rotation.x=-.5*v),U.position.sub(Lr).applyQuaternion(Ca).add(Lr).add(Uo),U.quaternion.premultiply(Ca),(F||Do.has(u)&&(U===c||U===l))&&Id(U))}}function D2(n,e,t,i,s=!1){let r=sh(n),a=r.head;if(!a||n.name==="wardstone"){n.position.y=.045+.041*Xe(t*2.11),n.rotation.z=.061*Xe(t*1.32),r.ring&&(r.ring.rotation.y=t*.62),r.dial&&(r.dial.rotation.x=t*.47);return}let{age:o=0,contact:l=1,duration:c=2}=e.attack||{},h=Mn(o,0,.72*l)*(1-Mn(o,l,c)),d=Mn(o,l*.93,l+.06)*(1-Mn(o,l+.068,c)),f=n.name==="tower0_2"?0:s?.22*Xe(t*.71):e.angle||0,g=a.rotation.y,_=f-g,m=s?f:g+Math.atan2(Xe(_),Kn(_))*(1-Math.exp(-i*17));_0(n);let p=/^(reikorn|tower[45]_)/.test(n.name),w=p?.043*Kn(2.43*t):0;a.rotation.set((p?.036:.094)*h-.138*d,m,0,"YXZ");let M=.143*d;a.position.add(en.set(-Xe(m)*M,w+.073*d,-Kn(m)*M)),r.spindle&&(n.name==="tower3_1"?(r.spindle.position.z+=.137*h,r.spindle.visible=!e.attack||o<l||o>c*.76):(r.spindle.rotation.y=t*(n.name==="tower4_2"?1.91:.66)+h*1.41,r.spindle.position.y+=.043*Xe(3.43*t)+.067*h,n.name==="tower4_2"&&(r.spindle.scale.y=1+.088*Xe(9.4*t)+.059*Kn(13.11*t)+.157*h)),Gt(r.spindle,a)),r.wheel&&(r.wheel.rotation.x=t*.89,Gt(r.wheel,a))}function rh(n,e,t,i,s=0){let r=sh(n);if(e.calm&&(t=.59),n.userData.clock=t,!r.body||/^tower|^reikorn|^wardstone/.test(n.name))return D2(n,e,t,i,e.showcase);_0(n),r.grade2&&(r.grade2.visible=(e.level||1)>=2),r.grade3&&(r.grade3.visible=(e.level||1)>=3),r.grade4&&(r.grade4.visible=e.level>=4,r.grade4.rotation.z=t*.61,r.grade4.scale.setScalar(1+.036*Xe(2.34*t)));let{age:a=0,contact:o=1,duration:l=2,cast:c=!1,flip:u=1}=e.attack||{},h=a/o,d=Mn(h,0,.51),f=Mn(h,.43,1),g=Mn(h,.874,1.121),_=Mn(a,o+(l-o)*.213,l),m=d*(1-_),p=f*(1-_),w=d*(1-f),M=Mn(a,o,o+(l-o)*.39)*(1-_),T=Xe(Pn(0,a-o)*29)*p,E=T2(e.speed??(e.moving?1:0))*(1-.82*m),b=(e.distance||0)*(Do.has(n.name)?7.67:9.66)+(e.gait||0),C=E*Xe(b),A={gather:d,drive:f,recover:_,weight:m,anticipate:w,hit:p,follow:M,echo:T,loose:g,cast:c,flip:u,breathe:Xe(t*2.43),sway:Xe(t*1.96+.44),pace:b,speed:E,stride:C};r.handR&&r.handL?P2(n,r,e,t,A,s):L2(n,r,e,t,A,s),n.scale.setScalar(n.userData.scale||1),n.position.y=.004,n.rotation.x=0,n.rotation.z=0}var ah=["snow","lava","rain","fog"],U2=["Иней перевала","Жерло горы","Ливень в чаще","Долина туманов"];function b0(n,e){if(e==null)return(n.seed>>>8^n.seed)&3;let t=0;for(let i of String(e))t=Math.imul(t,31)+i.charCodeAt(0)>>>0;return(t^t>>>15)&3}var oh=(n,e)=>U2[b0(n,e)];function k2(n){if(n.phase!=="fight"||n.pairs.length!==1)return;let e=n.pairs[0],t=n.fights[0]?.frames?.at(-1);if(!t?.fx.length)return;let i=a=>a.hp>0&&(a.card>=0||a.card===-3||a.building===5),s=t.units.find(i)?.side;if(s==null||t.units.some(a=>a.side!==s&&i(a)))return;let r=n.players[e[1-s]].hp;if(!(!r||r>1+t.units.filter(a=>a.side===s&&a.card>=0&&a.hp>0).length))return t.units.find(a=>a.side!==s&&a.action==="dead"&&(a.card>=0||a.card===-3||a.building===5))?.uid}function M0(n,e,t){let i=n.pairs.find(r=>r.includes(e))||n.pairs[0],s=i?.[1]===e?1:0;return{weather:ah[b0(n,t)],styles:[n.players[i?.[s]]?.style,n.players[i?.[1-s]]?.style],finishUid:k2(n)}}var N2=`
uniform float region;
float grain(vec2 v){
  vec3 p=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float cloud(vec2 v){
  vec2 i=floor(v),f=fract(v);
  f=f*f*(3.-2.*f);
  return mix(mix(grain(i),grain(i+vec2(1.,0.)),f.x),
             mix(grain(i+vec2(0.,1.)),grain(i+1.),f.x),f.y);
}
vec3 regionLight(vec3 light, vec3 world, float up){
  vec2 p=world.xz;
  float radius=max(abs(p.x),abs(p.y)*.79);
  float outside=smoothstep(2.7,3.8,radius);
  float edge=smoothstep(1.7,3.3,radius);
  float sun=dot(light,vec3(.23,.66,.11));
  float mottled=cloud(p*2.7)+.42*cloud(p*8.6)+.19*cloud(p*32.);
  float sand=grain(floor(p*162.));
  float z=p.y*sign(p.x);
  float bank=abs(p.x)-(3.96+.34*cos(z*1.11)+.16*sin(z*2.35));
  float stream=(1.-smoothstep(.59,.79,abs(bank)))*(1.-step(-.544,world.y));
  if(region<.5){
    // Snow sticks to the tops of pine branches and the windward edges of
    // stone. The swept centre of the board stays clear of thick snow.
    float cap=smoothstep(.74,1.14,up*.55+mottled*.48+edge*.28+world.y*.08+.08*sand);
    vec3 ice=vec3(.40,.64,.92)*(.67+sun*.79+.14*sand);
    vec3 rock=mix(light,vec3(sun),.25)*vec3(.73,1.04,1.34)+vec3(.014,.047,.085);
    rock=mix(rock,ice,.73*cap*(.16+.84*edge));
    float crystal=1.-smoothstep(.006,.021,abs(cloud(p*4.6)-.54));
    return mix(rock,vec3(.12,.49,.83)*(.44+mottled*.58)+.13*crystal+.34*light,stream);
  }
  if(region<1.5){
    // Ridges stay dark. Molten rock shows through the ragged crust of the
    // river bed, between slabs of basalt and in narrow seams at the rim.
    float crust=cloud(vec2(bank*5.,z*3.)+.67*mottled)+.09*cloud(p*14.)+.006*sand;
    float vein=1.-smoothstep(.006,.032,abs(crust-.52));
    float fire=smoothstep(.19,.89,crust-.37*abs(bank));
    vec3 melt=mix(vec3(.115,.006,.007),vec3(1.,.106,.004),fire);
    melt+=vec3(.62,.54,.046)*(smoothstep(.61,.96,fire)+.44*vein);
    vec3 basalt=mix(light,vec3(sun),.45)*vec3(1.17,.54,.51)+vec3(.043,.011,.016);
    basalt+=vec3(.37,.042,.003)*smoothstep(.59,1.26,mottled)*edge;
    float joint=(1.-smoothstep(-.073,-.055,world.y))*(1.-smoothstep(2.72,2.95,radius));
    basalt+=vec3(.7,.117,.002)*joint*(.27+.73*fire);
    return mix(basalt,melt,stream);
  }
  if(region<2.5){
    vec3 wet=light*vec3(.56,.89,.97)+vec3(.004,.016,.026);
    float puddle=smoothstep(.68,1.09,mottled)*smoothstep(.85,.97,up);
    float lightRay=pow(abs(sin(p.x*.91+p.y*.46+mottled*.26)),12.);
    wet+=vec3(.16,.27,.39)*puddle*(.29+.44*lightRay+.084*sand);
    return wet+vec3(.01,.048,.083)*(1.-up);
  }
  float haze=smoothstep(.4,1.45,mottled+.26*outside);
  vec3 night=light*vec3(.95,.60,1.15)+vec3(.017,.009,.038);
  float veil=(.063+.45*outside+.23*edge)*haze;
  return mix(night,vec3(.23,.195,.44)+vec3(.039,.21,.16)*mottled,veil);
}
`;function w0(n){let e={value:0},t=new Set;n.traverse(i=>{i.material?.isMeshStandardMaterial&&t.add(i.material)});for(let i of t)i.onBeforeCompile=s=>{s.uniforms.region=e,s.fragmentShader=N2+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 here=cameraPosition-transposeMat3(mat3(viewMatrix))*vViewPosition;
      outgoingLight=regionLight(outgoingLight,here,inverseTransformDirection(normal,viewMatrix).y);
      #include <opaque_fragment>`)};return i=>{e.value=ah.indexOf(i)}}function S0(n){let e={clock:{value:0},zone:{value:0},field:{value:new We}},t=new It({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`
      uniform float zone,clock;
      uniform vec2 field;
      varying vec2 at;
      varying vec4 tint;
      varying float splash;
      void main(){
        float id=float(gl_InstanceID);
        float wind=fract(id*.618033+.09);
        float r=fract(sin(id*74.753)*1947.832);
        float seed=fract(id*.315173+r*.823);
        float life=fract(seed+clock*(.108+r*.068));
        float scale=.014+.022*r;
        vec2 loc=vec2(wind,life),quad=position.xy;
        at=quad;
        tint=vec4(.9,.973,1.,.42+.52*seed);
        splash=0.;
        if(zone<.5){
          loc.x=fract(wind-.133*life+.036*cos(seed*47.+clock*1.1));
          loc.y=1.-life;
          quad*=scale;
        }else if(zone<1.5){
          loc.x=fract(wind+.04*life+.01*sin(seed*54.+clock*3.));
          tint=mix(vec4(1.,.16,.05,.79),vec4(1.,.87,.18,1.),r);
          quad*=vec2(scale,1.6*scale);
        }else if(zone<2.5){
          life=fract(seed+clock*(1.12+r*.4));
          loc.y=1.-life;
          loc.x=fract(wind-.184*life);
          tint=vec4(.68,.89,1.,.14+.26*r);
          if(mod(id,5.)<1.){
            splash=life;
            loc.y=seed;
            quad*=vec2(.13,.074)*life;
            tint.a*=1.-life;
          }else{
            quad*=vec2(.011,.09+.104*r);
            quad.x+=quad.y*.184*field.x/field.y;
          }
        }else{
          loc=vec2(fract(wind+clock*(.025+r*.016)),seed+.049*sin(id+clock*.91));
          tint=vec4(.73,.79,1.,.23+.25*r);
          tint.a*=smoothstep(0.,.17,min(loc.x,1.-loc.x));
          quad*=vec2(1.6+1.5*r,.46+r*.53);
        }
        vec2 p=loc*2.-1.;
        float outer=smoothstep(1.7,3.1,max(abs(p.x)*field.x,abs(p.y)*field.y));
        tint.a*=(.36+.64*outer)*smoothstep(0.,.12,min(life,1.-life));
        gl_Position=vec4(p+quad/field,0.,1.);
      }`,fragmentShader:`
      varying vec2 at;
      varying vec4 tint;
      varying float splash;
      uniform float zone;
      void main(){
        float d=length(at);
        float a=1.-smoothstep(.18,1.,d);
        if(splash>0.)a=1.-smoothstep(.02,.21,abs(d-.73));
        else if(zone>2.5){
          float drift=at.y+.14*sin(at.x*6.)+.048*sin(at.x*18.);
          a=pow(max(0.,1.-length(vec2(at.x,drift))),2.);
        }
        gl_FragColor=vec4(tint.rgb,tint.a*a);
      }`}),i=new Nt(new hn(2,2),t,420);return i.frustumCulled=!1,i.renderOrder=6,n.add(i),(s,r,a,o)=>{if(i.visible=!o,o)return;let l=ah.indexOf(s);e.zone.value=l,e.clock.value=r,e.field.value.set(a.right,a.top),i.count=[232,139,420,42][l]}}var mi=(n,e,...t)=>({name:n,desc:e,levels:t}),tn=[mi("Кузня","Когда здоровье впервые падает ниже половины, боец лечится и ускоряет атаки на 3 с.","Лечение 25%, темп +20%","Лечение 45%, темп +40%","Лечение 80%, темп +80%"),mi("Дозор","Стражи наносят больше урона и получают меньше.","Урон +12%, защита 12%","Урон +25%, защита 25%","Урон +45%, защита 45%"),mi("Вольница","В начале боя в запас приходят новые бойцы Вольницы.","Один ценой 2","Двое ценой 2 и 3","Трое ценой 2, 3 и 4. Шанс двойного удара 30%"),mi("Прах","Пока особенность активна, каждая победа над вражеским бойцом навсегда усиливает Прах в этом матче.","За цель +1% здоровья и урона","За цель +2% здоровья и урона","За цель +4% здоровья и урона"),mi("Роща","Бойцы Рощи чаще атакуют. Самый раненый из них периодически скрывается на 1,6 с.","Темп +15%, укрытие раз в 5 с","Темп +30%, раз в 4 с","Темп +60%, раз в 3 с"),mi("Буря","Бойцы Бури усиливают удар и лечатся от урона. Сильнейший из них получает тройной бонус.","Урон и лечение +7%","Урон и лечение +14%","Урон и лечение +25%"),mi("Натиск","Через 5 с после начала боя ускоряются атаки и движение.","Скорость +30%","Скорость +55%","Скорость +100%"),mi("Оплот","Щит от максимального здоровья. Пока он цел, оглушение, замедление и смещение не действуют.","Щит 40%","Щит 85%","Щит 160%"),mi("Стрелки","Каждая следующая атака быстрее предыдущей. Бонус складывается до 10 раз.","За удар +5%","За удар +9%","За удар +14%"),mi("Мистики","Начинают с зарядом умения. При применении есть 50% шанса повторить его ещё раз.","Заряд ⅓","Заряд ⅔","Полный заряд"),mi("Тени","В начале боя прыгают в тыл. После добивания на 3 с растёт скорость атак.","Темп +50%","Темп +95%","Темп +180%"),mi("Артиллерия","Дальность +1. Каждый шаг до цели повышает урон от атаки.","За клетку +9%","За клетку +15%","За клетку +26%")],St=(n,e,t,i,s,r,a,o,l,c,u,h=!1)=>({name:n,model:e,cost:t,traits:[i,s],hp:r,atk:a,range:o,period:l,cd:c,desc:u,locked:h}),Le=[St("Щитоносец","troop0",2,1,7,720,54,1,1.05,4,"Стучит мечом по щиту. На 2 с заставляет врагов в двух шагах бить его."),St("Егерь","troop1",2,4,8,425,65,4,.93,3.8,"Пускает стрелу насквозь. Она поражает всех врагов на линии выстрела."),St("Лазутчик","enemy0",2,3,10,480,63,1,.75,4.2,"На миг исчезает и пронзает наиболее раненую соседнюю цель."),St("Карманник","enemy1",2,2,10,450,54,1,.72,4,"Каждый четвёртый удар бьёт дважды. Первая такая атака приносит 1/2/4/8 янтаря."),{...St("Меняла","enemy3",2,2,11,410,70,3,.99,4,"Прицельный выстрел замедляет врага. При продаже возвращает ещё 1/2/4/8 янтаря."),sale:!0},St("Шипоспин","enemy5",2,4,10,555,53,1,.88,4.4,"Осыпает соседей иглами и на 2 с отражает четверть входящего урона."),St("Гарт","enemy9",2,0,10,560,64,1,.86,4,"Бьёт обухом, оглушая на 1 с. Получает щит на 18% здоровья.",!0),St("Звездочёт","troop2",3,3,11,490,79,3,1.1,4.8,"Роняет комету на самую плотную группу. По соседним клеткам проходит половина урона."),St("Ядовар","troop3",3,2,8,505,55,3,.78,3.7,"Склянка на 3 с отравляет цель и соседей. Яд снимает долю их здоровья."),St("Ярл","enemy2",3,3,6,755,87,1,1,4,"Круговым взмахом задевает всех соседей. Погибший от взмаха враг оставляет тень."),St("Горнист","enemy4",3,0,7,815,65,1,1.12,4.4,"Даёт себе и самому раненому союзнику по щиту на 17% его здоровья."),St("Разряд","enemy7",3,5,8,510,62,3,.86,4.4,"Молния находит ещё двух врагов по цепочке. Каждый скачок ослабляет разряд."),St("Полярник","enemy8",3,5,10,610,75,1,.83,4.2,"Прыгает к дальней цели, кусает и замедляет её на 2 с."),St("Запальщик","enemy12",3,0,11,475,88,4,1.28,5,"Зажигательный снаряд на 3 с поджигает цель и врагов в соседних клетках."),St("Сова","boss5",3,1,8,470,72,4,.98,4,"Посылает ледяные перья в двух самых дальних врагов и замедляет их."),St("Клешня","boss2",3,2,6,720,85,1,.96,4.6,"Удерживает жертву клешнёй на 1,3 с. По раненым наносит двойной урон умением.",!0),St("Обсидиан","golem",3,3,7,850,72,1,1.14,4.4,"Возводит каменный щит. При гибели осколки поражают и оглушают соседей.",!0),St("Хорунжий","enemy13",3,1,6,735,83,1,.95,4.6,"Даёт ближайшим союзникам +25% к урону на 3 с. Бьёт по наиболее раненому соседу."),St("Хранительница","troop4",4,1,9,645,68,3,1,4.5,"Восстанавливает двум самым раненым союзникам здоровье в размере двух своих ударов."),St("Угольник","enemy6",4,0,6,855,90,1,.88,4.2,"Бьёт кулаком в землю. Оглушает соседей и отбрасывает основную цель."),St("Проводник","enemy11",4,3,9,580,80,3,1.04,5,"Призывает 1/2/2/3 теней перед собой. Каждая получает часть его здоровья и атаки."),St("Шквал","boss1",4,5,7,940,82,1,1.14,5.2,"Обрушивается на скопление врагов. Удар в радиусе клетки оглушает на 1 с."),St("Жаротаран","boss3",4,2,9,835,92,1,1,4.8,"Стреляет из обеих труб по дальнему врагу. Взрыв задевает его соседей."),St("Ночная заря","enemy10",4,5,11,565,92,3,.96,4.6,"Поражает врагов в полосе. Лечится на треть урона от этого заклинания.",!0),St("Матка ос","boss4",4,1,11,590,70,4,.91,4,"Выпускает рой из трёх ос. Если целей мало, остальные осы бьют повторно.",!0),St("Сердцедуб","boss0",5,4,7,1100,91,1,1.08,5,"Корни сковывают врагов рядом на 1,1 с. За каждого задетого врага дерево лечится."),St("Солист","boss6",5,5,6,905,102,1,.91,4,"Удар колокола поражает врагов в двух шагах и на 2 с ускоряет союзников рядом."),St("Кузнец гор","boss7",5,0,9,930,99,1,.98,7,"Ударяет молотом и закаляет случайного союзника, добавляя ему звезду до конца боя."),St("Цветочница","boss8",5,4,9,680,94,3,.96,4.5,"Выпускает два цветка в самых раненых врагов и исцеляет слабейшего союзника.")],Qn=(n,e)=>({name:n,desc:e}),Dn=[Qn("Пика перевала","Урон +10%. Первые три атаки отбрасывают цель на две клетки."),Qn("Зимнее солнце","Щит на 10% здоровья. Блокирует первые пять попаданий и контроль до последнего блока."),Qn("Серп раскола","Урон +10%. Первые три атаки задевают соседей цели."),Qn("Ловчая цепь","В начале боя притягивает самого дальнего противника и замедляет его на 3 с."),Qn("Искра горна","Скорость +10%. При гибели на 4 с ускоряет соседних союзников на 40%."),Qn("Живица","Щит на 10% здоровья. При гибели лечит союзников в двух шагах на 30% их здоровья."),Qn("Волчий зуб","Урон +18%. Лечит на 22% нанесённого урона."),Qn("Сумеречный шёлк","Ниже половины здоровья один раз дарит невидимость на 2 с и +45% к скорости атак на 4 с."),...tn.map(n=>Qn("Знак «"+n.name+"»","Добавляет особенность «"+n.name+"». Один боец не может получить её дважды.")),Qn("Заслон утёса","Блокирует первые пять попаданий, защищает от контроля и отбрасывает нападавшего."),Qn("Клинок изгнания","Первая обычная атака изгоняет одну цель за пределы поля независимо от здоровья."),Qn("Водоворот","Первые пять атак подтягивают врагов к цели и наносят урон по области."),Qn("Коготь сокола","Дальность +1. Первые восемь атак проходят на 80% быстрее и наносят на 20% больше урона.")],Ra=(n,e,t,i,s,r,a)=>({name:n,model:e,hp:t,atk:i,range:s,period:r,desc:a}),ti=[Ra("Жаровня","tower4_2",450,45,5,.9,"Каждое попадание в ту же цель усиливает следующее на 30%, до +150%."),Ra("Мортира","tower1_1",410,80,7,2.2,"Взрыв бьёт по дальней цели и соседям."),Ra("Громоотвод","tower5_3",530,62,3,.95,"Пока рядом нет врагов, скрыт. Молния бьёт сразу двоих."),Ra("Самострел","tower3_1",405,39,5,.55,"Расправляется с самым раненым врагом в пределах дальности."),Ra("Рудник","tower0_2",480,0,0,4,"Даёт янтарь каждые 4 с, пока стоит на поле."),Ra("Маяк душ","reikorn",540,0,0,3,"Каждые 3 с вызывает тень. Когда маяк падает, его защищает пробудившийся страж.")];function Fo(n,e=1,t=1){let i=typeof n=="object"?n:Le[n];if(!i)return{hp:450,atk:0,range:0,period:1};let s=(1.45+.045*((i.cost??3)-2))**(e-1)*(1+.02*(t-1));return{hp:Math.round(i.hp*s),atk:Math.round(i.atk*s),range:i.range,period:i.period}}function A0(n){let e=Le[n.card]?.traits??n.traits??[],t=n.gear;return t>=8&&t<20&&!e.includes(t-8)?[...e,t-8]:e}function Un(n){let e=Array(12).fill(0),t=new Set;for(let i of n.field)if(!(!i||i.building!=null))for(let s of A0(i)){let r=i.card*12+s;i.card>=0&&t.has(r)||(t.add(r),e[s]++)}return n.ruler===10&&e[0]++,n.ruler===2&&e[2]++,n.ruler===8&&e[3]++,e}var Da=Array.from({length:40},(n,e)=>e),La=n=>n%5,Ln=n=>Math.floor(n/5),T0=n=>La(n)-Math.floor(Ln(n)/2),Zi=n=>La(n)+.5*(Ln(n)&1),Ia=n=>Ln(n)*Math.sqrt(.75),Ji=Da.map(n=>Da.map(e=>{let t=T0(n)-T0(e),i=Ln(n)-Ln(e);return Math.max(Math.abs(t),Math.abs(i),Math.abs(t+i))})),ko=Da.map(n=>Da.filter(e=>Ji[n][e]===1)),Wt=(n,e)=>{let t=null,i=1/0;for(let s of n){let r=e(s);r<i&&(i=r,t=s)}return t},F2=n=>Math.min(3,Math.floor(n/2)),ei=(n,e,t,i)=>n===1?e:n===2?t:n===3?i:0,B2=[16750658,16767860,6881198,13081087,10874732,6414335],Ys=6022911,ws=16746821,Pa=16766570,Yi=13339903,lh=7339935,Ss=n=>n.hp/n.max,No=(n,e)=>n===0?e:39-e;function ch(n,e,t,i=1,s=1,r=!0){let a=[n,e],o=a.map(y=>Un(y).map(F2)),l=a.map(()=>({kills:0,summons:0,shields:0,echo:0,building:0,special:0,gold:0,first:null,souls:0,harm:{}})),c=[],u=[],h=Array(40).fill(null),d=[!1,!1],f=0,g=[],_=-100,m=(Number(s)^i*12345)>>>0,p=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,w=y=>y[Math.floor(p()*y.length)],M=y=>u.filter(P=>P.hp>0&&P.side===y),T=y=>M(y).filter(P=>P.card>=0),E=y=>M(1-y.side),b=y=>M(y.side),C=(y,P)=>Ji[y.cell][P.cell],A=y=>y.blocks>0||y.rank[7]&&y.shield>0,v=y=>h[y]==null;function x(y,P,z,H=null){let{card:K,gear:ne=null,building:ae=null,star:Pe=1}=z,$=H||Le[K]||ti[ae]||{model:"wardstone",hp:470,atk:0,range:0,period:1},ue=z.level??a[y].levels?.[K]??1,_e=Fo($,Pe,ue),Be=A0(z),Me=o[y].map((X,Te)=>Be.includes(Te)?X:0),Fe={..._e,card:K,gear:ne,building:ae,side:y,star:Pe,rank:Me,cell:P,uid:z.uid??_--,model:$.model,color:B2[Be[0]]??(y===0?Ys:ws),summon:!!H,mobile:K>=0||!!H,shield:0,blocks:0,castTime:$.cd?Math.round($.cd*10):0,energy:Me[9]/3,action:"idle",actionUntil:0,ready:3+Math.floor(p()*4),hits:0,target:null,stun:0,slow:0,veil:0,haste:0,boost:0,thorn:0,taunted:0,rage:0,steps:0,swing:null,travel:null,poisons:[],died:-1,fury:!1,resistance:ei(Me[1],.12,.25,.45),leech:ne===6?.22:0},$e=a[y],_t=($e.stacks||0)*ei(Me[3],.01,.02,.04);return Fe.max=Fe.hp=Math.round(Fe.hp*(1+_t)),Fe.atk*=(1+_t)*(1+Fe.resistance)*(ne===6?1.18:ne===0||ne===2?1.1:1),Me[11]&&Fe.range++,ne===23&&Fe.range++,(ne===1||ne===20)&&(Fe.blocks=5),$e.tile===No(y,P)&&t===18&&(Fe.veil=50),$e.tile===No(y,P)&&t===17&&(Fe.cursed=!0),u.push(Fe),h[P]=Fe,Fe}for(let y of[0,1]){a[y].field.forEach((K,ne)=>{K&&x(y,No(y,ne),K)});let P=T(y);if(t===10&&P.length){let K=Wt(P,ne=>ne.max);K.max*=2,K.hp=K.max,K.atk*=1.5}let z=P.filter(K=>K.rank[5]),H=Wt(z,K=>-K.hp-K.atk*7);for(let K of z){let ne=ei(K.rank[5],.07,.14,.25)*(K===H?3:1);K.atk*=1+ne,K.leech+=ne}for(let K of M(y))K.shield=Math.round(K.max*(ei(K.rank[7],.4,.85,1.6)+([1,5].includes(K.gear)?.1:0)))}function S(y){let P=y.travel;if(!P)return{x:La(y.cell),y:Ln(y.cell)};let z=(f-P.start)/(P.end-P.start);return{x:La(y.cell)+(La(P.to)-La(y.cell))*z,y:Ln(y.cell)+(Ln(P.to)-Ln(y.cell))*z}}function R(y,P,z,H=P.color,K){if(!r)return;let ne=S(P),ae={type:y,card:P.card,building:P.building,x:ne.x,y:ne.y,uid:P.uid,color:H};if(z){let Pe=S(z);ae.tx=Pe.x,ae.ty=Pe.y}K!=null&&(ae.amount=Math.round(K)),g.push(ae)}function D(){if(!r)return;let y=[];for(let P of u){if(P.hp<=0&&P.died!==f)continue;let{x:z,y:H}=S(P);y.push({uid:P.uid,side:P.side,card:P.card,building:P.building,model:P.model,x:z,y:H,star:P.star,hp:Math.ceil(P.hp),max:P.max,shield:Math.ceil(P.shield),blocks:P.blocks,gear:P.gear,action:P.hp<=0?"dead":P.travel?"move":P.actionUntil>f?P.action:"idle",target:P.target?.uid,mana:P.castTime?Math.min(1,P.energy):0,stun:P.stun>f,veil:F(P)})}c.push({t:f/10,units:y,fx:g}),g=[]}function U(y,P,z=4){y.action=P,y.actionUntil=f+z}function F(y){return y.veil>f||y.building===2&&!E(y).some(P=>C(y,P)<=3)}function B(y){y.travel&&(h[y.travel.to]=null,y.travel=null)}function j(y,P){return P==null||!v(P)?!1:(R("jump",y,{cell:P},y.color),B(y),h[y.cell]=null,y.cell=P,h[P]=y,!0)}function W(y,P,z=1,H=!1){if(!P.mobile||!P.hp||A(P))return;let K=H?-1:1,ne=P.cell;for(let ae=0;ae<z;ae++){let Pe=ko[ne].filter($=>v($)&&K*(Ji[y.cell][$]-Ji[y.cell][ne])>0);if(!Pe.length)break;ne=Wt(Pe,$=>-K*((Zi($)-Zi(y.cell))**2+(Ia($)-Ia(y.cell))**2))}ne!==P.cell&&j(P,ne)}function he(y,P){let z=y.rank,H=1+(y.gear===4?.1:0)+(a[y.side].ruler===10?(a[y.side].losses||0)*.12:0);return f>=50&&(H+=ei(z[6],.3,.55,1)),f<y.haste&&(H+=.4),P&&(H+=ei(z[4],.15,.3,.6)+Math.min(y.hits,10)*ei(z[8],.05,.09,.14),y.gear===23&&y.hits<8&&(H+=.8),y.rage>f&&(H+=ei(z[10],.5,.95,1.8)),y.forge>f&&(H+=ei(z[0],.2,.4,.8)),y.cloak>f&&(H+=.45)),H*(y.slow>f?.55:1)*(f>=200?2:1)}function fe(y,P){if(!y.mobile||y.travel||y.swing)return;let z=y.cell,H=P.cell,K=Ji[H],ne=new Set([z]),ae=[z],Pe=[],$=z;for(let _e=0;_e<ae.length;_e++){let Be=ae[_e];if(K[Be]<K[$]&&($=Be),K[Be]<=y.range)break;let Me=ko[Be].filter(Fe=>v(Fe)&&!ne.has(Fe)).sort((Fe,$e)=>K[Fe]-K[$e]||(y.side?$e-Fe:Fe-$e));for(let Fe of Me)ne.add(Fe),ae.push(Fe),Pe[Fe]=_e===0?Fe:Pe[Be]}let ue=Pe[$];ue!=null&&(h[ue]=y,y.travel={start:f,end:f+Math.max(2,Math.round((y.rank[10]?4:5)/he(y,!1))),to:ue})}function re(y,P){if(!y?.hp||P<=0)return;let z=Math.min(y.max-y.hp,Math.ceil(P));z&&(y.hp+=z,R("heal",y,null,lh,z))}function ye(y,P){if(!y?.hp)return;let z=Math.min(y.max*2-y.shield,Math.round(P));z>0&&(y.shield+=z,R("shield",y,null,Ys,z))}function Ie(y,P){!y.hp||A(y)||(y.stun=Math.max(y.stun,f+P),y.swing=null,B(y))}function se(y,P){A(y)||(y.slow=Math.max(y.slow,f+P))}function O(y){if(!y?.hp||y.star>=4)return;let P=1.45+.045*(Le[y.card].cost-2);y.star++,y.atk*=P,y.max=Math.round(y.max*P),y.hp=Math.min(y.max,Math.round(y.hp*P)),R("cast",y,null,Pa)}function q(y,P=!1){let z=Wt(Da.filter(v),ae=>Ji[y.cell][ae]*10+(y.side?7-Ln(ae):Ln(ae)));if(z==null||Ji[y.cell][z]>2||M(y.side).length>=13)return;let H=P?640+i*40:Math.round(y.max*.23),K=P?85+i*4:y.building===5?38+i*3:y.atk*.4,ne=x(y.side,z,{card:-3},{model:P?"enemy10":"enemy0",hp:H,atk:K,range:P?2:1,period:1});R("cast",ne,null,Yi),l[y.side].summons++}function V(y,P,z){if(!(y.died>=0)){if(y.died=f,B(y),h[y.cell]=null,R("death",y),P&&P.side!==y.side){let H=l[P.side];if(y.card>=0&&(H.kills++,H.first==null&&(H.first=y.card),o[P.side][3])){H.souls++;for(let K of M(P.side)){if(!K.rank[3])continue;let ne=ei(K.rank[3],.01,.02,.04),ae=1+ne/(1+ne*((a[P.side].stacks||0)+H.souls-1));K.atk*=ae,K.hp*=ae,K.max=Math.ceil(K.max*ae)}}(y.card>=0||y.summon)&&(z==="echo"&&H.echo++,z==="mark"&&H.special++,P.building!=null&&H.building++,P.rank?.[10]&&(P.rage=f+30),P.card===9&&z==="cast"&&!y.summon&&q(P))}if(y.gear===4||y.gear===5)for(let H of b(y).filter(K=>C(y,K)<=2))y.gear===5?re(H,H.max*.3):(H.haste=f+40,R("cast",H,null,ws));if(y.cursed||y.card===16){R("cast",y,null,y.cursed?ws:Yi);for(let H of E(y).filter(K=>C(y,K)<=2))Q(y,H,(y.cursed?y.max*.4:0)+(y.card===16?y.atk*2.7:0),"blast"),y.card===16&&Ie(H,12)}y.building===5&&q(y,!0)}}function J(y){let P=y.aura;y.aura=0;let z=(P===1||P===4?b(y):E(y)).filter(H=>C(y,H)<=2);l[y.side].shields+=z.length;for(let H of z)P===1&&(H.haste=301),P===2&&se(H,301),P===3&&H.poisons.push({by:y,until:301,dmg:Math.ceil(.035*H.max)}),P===4&&H.card>=0&&O(H),R("cast",H,null,[0,Pa,Ys,ws,Yi][P])}function Q(y,P,z,H="attack"){if(!P?.hp||z<=0)return 0;if(P.blocks>0&&H!=="exile"&&H!=="echo")return P.blocks--,R("shield",P,null,Ys),P.gear===20&&y?.hp&&W(P,y,2),0;let K=z*(1-P.resistance);if(y&&H!=="curse"&&(t===7&&y.card>=0&&T(y.side).length===1&&(K*=2),y.boost>f&&(K*=1.25)),P.shield>0){let ae=Math.min(P.shield,K);K-=ae,P.shield-=ae,P.shield<=0&&P.aura&&J(P)}let ne=Math.min(P.hp,Math.ceil(K));if(P.hp-=ne,ne&&y&&y.side!==P.side){let ae=l[y.side].harm,Pe=y.uid??"ruler",$=ae[Pe]??={card:y.card,building:y.building,model:y.model,star:y.star,amount:0};$.amount+=ne,P.hp<=0&&($.kills=($.kills||0)+1)}return ne?R("hit",P,null,y?.color||ws,ne):R("shield",P,null,Ys),ne&&y?.leech&&H!=="reflect"&&re(y,y.leech*ne),P.hp<=0?(V(P,y,H),ne):(P.actionUntil<=f&&U(P,"hurt",2),P.hp<P.max/2&&!P.fury&&(P.fury=!0,P.rank[0]&&(P.forge=f+30,re(P,P.max*ei(P.rank[0],.25,.45,.8))),P.gear===7&&(P.veil=f+20,P.cloak=f+40,R("cast",P,null,Yi))),ne&&P.thorn>f&&y?.hp&&H!=="reflect"&&Q(P,y,ne*.25,"reflect"),ne)}function oe(y){return E(y).filter(P=>!F(P))}function we(y){let P=oe(y);if(!P.length)return null;if(y.taunted>f&&P.includes(y.taunter))return y.taunter;if(y.building!=null){let z=P.filter(H=>C(y,H)<=y.range);return Wt(z,H=>y.building===1?-C(y,H):y.building===3?H.hp:C(y,H))}return y.target?.hp&&!F(y.target)&&C(y,y.target)<=y.range?y.target:Wt(P,z=>C(y,z)+Ss(z)*.1)}function ce(y,P){let z=Zi(P.cell)-Zi(y.cell),H=Ia(P.cell)-Ia(y.cell);return E(y).filter(K=>{let ne=Zi(K.cell)-Zi(y.cell),ae=Ia(K.cell)-Ia(y.cell);return ne*z+ae*H>=0&&Math.abs(ne*H-ae*z)<=.65*Math.hypot(z,H)})}function ve(y){return Wt(y,P=>-y.filter(z=>C(z,P)<=1).length)}function N(y,P){let z=oe(y),H=T(y.side).sort(($,ue)=>Ss($)-Ss(ue));if(!z.length||!y.hp)return;P?.hp||(P=Wt(z,$=>C(y,$)));let K=z.filter($=>C(y,$)<=1),ne=Wt(z,$=>-C(y,$)),ae=($,ue)=>Q(y,$,ue*y.atk,"cast"),Pe=($,ue,_e=y.color)=>(R("shot",y,$,_e),ae($,ue));switch(R("cast",y),U(y,"cast",5),y.card){case 0:for(let $ of z.filter(ue=>C(y,ue)<=2))A($)||($.taunter=y,$.taunted=f+20);ye(y,y.max*.1);break;case 1:R("shot",y,P,lh);for(let $ of ce(y,P))ae($,1.35);break;case 2:y.veil=f+10,ae(Wt(K,Ss)||P,1.7);break;case 3:break;case 4:Pe(P,1.25),se(P,20);break;case 5:for(let $ of K)ae($,1.2);y.thorn=f+20;break;case 6:ae(P,1.35),Ie(P,10),ye(y,.18*y.max);break;case 7:{let $=ve(z);Pe($,1.9),R("cast",$,null,Yi);for(let ue of z)ue!==$&&C($,ue)<=1&&ae(ue,.95);break}case 8:case 13:{let $=y.card===8;Pe(P,$?.5:1.05);for(let ue of z.filter(_e=>C(P,_e)<=1))ue.poisons.push({by:y,until:f+30,dmg:$?Math.min(y.atk*.75,ue.max*.045):y.atk*.4});break}case 9:for(let $ of K)ae($,1.45);break;case 10:ye(y,.17*y.max);{let $=H.find(ue=>ue!==y);$&&ye($,.17*$.max)}break;case 11:{let $=P,ue=1.35,_e=new Set;for(;$&&_e.size<3;){let Be=$;_e.add($),Pe($,ue,Ys),ue*=.75,$=Wt(z.filter(Me=>!_e.has(Me)&&C(Be,Me)<=3),Me=>C(Be,Me))}break}case 12:{let $=Wt(ko[ne.cell].filter(v),_e=>Ji[y.cell][_e]),ue=j(y,$)?ne:P;ae(ue,1.6),se(ue,20);break}case 14:for(let $ of z.sort((ue,_e)=>C(y,_e)-C(y,ue)).slice(0,2))Pe($,1.05,Ys),se($,15);break;case 15:Ie(P,13),ae(P,P.hp<P.max/2?2.3:1.15);break;case 16:ye(y,.22*y.max);break;case 17:for(let $ of H.filter(ue=>C(y,ue)<=2))$.boost=f+30;ae(Wt(K,Ss)||P,1.2);break;case 18:for(let $ of H.slice(0,2))re($,2*y.atk);break;case 19:for(let $ of K)ae($,1.1),Ie($,7);W(y,P);break;case 20:for(let $=0;$<[1,2,2,3][y.star-1];$++)q(y);break;case 21:{let $=ve(z),ue=Wt(ko[$.cell].filter(v),_e=>-z.filter(Be=>Ji[Be.cell][_e]<=1).length);C(y,$)>1&&j(y,ue);for(let _e of z)C(y,_e)<=1&&(ae(_e,1.3),Ie(_e,10));break}case 22:R("shot",y,ne,ws);for(let $ of z)C($,ne)<=1&&ae($,$===ne?1.8:.8);break;case 23:R("shot",y,P,Yi);for(let $ of ce(y,P))re(y,ae($,1.5)/3);break;case 24:for(let $=0;$<3;$++){let ue=z.filter(_e=>_e.hp>0);ue.length&&Pe(ue[$%ue.length],.85,Pa)}break;case 25:for(let $ of K)ae($,.85),Ie($,11),re(y,.075*y.max);break;case 26:for(let $ of z.filter(ue=>C(y,ue)<=2))ae($,1.25);for(let $ of b(y).filter(ue=>C(y,ue)<=2))$.haste=f+20;break;case 27:ae(P,1.45),O(w(H.filter($=>$!==y&&$.star<4)));break;case 28:for(let $ of z.sort((ue,_e)=>Ss(ue)-Ss(_e)).slice(0,2))Pe($,1.35,lh);re(H[0],1.4*y.atk)}}function be(y,P){if(!P?.hp||F(P))return;let z=y.gear;if(y.hits++,y.range>1?R("shot",y,P):y.card>=0&&R("slash",y,P),z===21&&y.hits===1){Q(y,P,1e9,"exile");return}let H=1+C(y,P)*ei(y.rank[11],.09,.15,.26),K=y.atk*H*(z===23&&y.hits<=8?1.2:1);if(y.rank[2]===3&&p()<.3&&(K*=2),y.building===0&&(y.focus=y.last===P?Math.min(5,y.focus+1):0,y.last=P,K*=1+.3*y.focus),y.card===3&&y.hits%4===0&&(K*=2,y.hits===4&&(l[y.side].gold+=2**(y.star-1),R("cast",y,null,Pa))),y.building===2){let ne=Wt(oe(y).filter(ae=>ae!==P&&C(y,ae)<=3),ae=>C(y,ae));ne&&(R("shot",y,ne,Ys),Q(y,ne,K*.8))}if(z===2&&y.hits<=3||z===22&&y.hits<=5||y.building===1){R("cast",P,null,z===22?Yi:ws);for(let ne of E(y))ne!==P&&(z===22&&C(ne,P)<=3&&W(P,ne,2,!0),C(P,ne)<=1&&Q(y,ne,K*.8))}Q(y,P,K),z===0&&y.hits<=3&&W(y,P,2)}function ze(y){if(y.hp<=0)return;if(f%10===0){if(y.cursed){let K=y.max*.09;R("hit",y,null,Yi,Math.min(K,y.hp)),y.hp=Math.max(0,y.hp-K),y.hp||V(y,null,"curse")}y.poisons=y.poisons.filter(K=>f<=K.until);for(let K of y.poisons)Q(K.by,y,K.dmg,"burn")}if(!y.hp||y.stun>f)return;if(y.building===4){if(f%40===0){let K=Math.ceil(y.star/2);l[y.side].gold+=K,l[y.side].building+=K,R("cast",y,null,Pa)}return}if(y.building===5){f%30===0&&q(y);return}if(!y.atk||(y.castTime&&y.card!==3&&(y.energy=Math.min(1,y.energy+1/y.castTime)),y.card===3&&(y.energy=y.hits%4/4),y.travel))return;if(y.swing){if(f>=y.swing.end){let{enemy:K,skill:ne}=y.swing;y.swing=null,ne?(y.energy=0,N(y,K),y.rank[9]&&p()<.5&&y.hp&&(y.repeat=f+3,y.ready=Math.max(y.ready,f+4))):be(y,K)}return}if(y.repeat&&f>=y.repeat){y.repeat=0,N(y,we(y));return}let P=we(y);if(y.target=P,!P)return;if(C(y,P)>y.range){fe(y,P);return}if(f<y.ready)return;let z=y.castTime>0&&y.energy>=.9999,H=z?4:Math.max(3,Math.round(10*y.period/he(y,!0)));y.ready=f+H,U(y,z?"cast":"hit",Math.min(4,H)),y.swing={enemy:P,skill:z,end:f+2}}function Oe(y){let P=a[y],z=T(y),H=T(1-y),K={side:y,cell:y?2:37,color:Yi};if(!z.length)return;if(P.ruler===5){let ae=P.echo>=8?3:P.echo>=4?2:P.echo>=2?1:0;if(f===60-ae*10){let Pe=Wt(H,$=>C(K,$));if(Pe){let $=H.filter(ue=>C(Pe,ue)<=1).sort((ue,_e)=>C(Pe,ue)-C(Pe,_e));for(let ue of $.slice(0,Math.max(1,ae)))R("shot",K,ue,Yi),Q(K,ue,1e9,"echo")}}}if(P.ruler===7&&(f===50||f===150)){let ae=Wt(z,Ss);ye(ae,.55*ae.max),ae.aura=p()<.07?4:1+Math.floor(p()*3),l[y].shields++}if(P.ruler===9&&P.mark!=null&&!d[y]){let ae=No(y,P.mark);if(E(K).some(Pe=>Pe.cell===ae)){d[y]=!0,K.cell=ae,K.color=ws,R("cast",K,null,ws);let Pe=260+i*42+f*3;for(let $ of E(K)){let ue=Ln($.cell)-Ln(ae),_e=Zi($.cell)-Zi(ae);Math.abs(Math.abs(ue)*.5-Math.abs(_e))<.1&&Q(K,$,Pe*($.cell===ae?2:1),"mark")}}}let ne=ei(o[y][4],50,40,30);if(ne&&f%ne===0){let ae=Wt(z.filter(Pe=>Pe.rank[4]),Ss);ae&&(ae.veil=f+16,R("cast",ae,null,lh))}}function ke(y){if(!y.mobile)return;if(y.rank[10]||t===4&&a[y.side].tile===No(y.side,y.cell)){let z=Wt(Da.filter(v),H=>(y.side?7-Ln(H):Ln(H))*3+Math.abs(Zi(H)-Zi(y.cell)));z!=null&&j(y,z)}if(y.gear===3){let z=Wt(oe(y).filter(H=>H.mobile&&!A(H)),H=>-C(y,H));z&&(R("shot",y,z,Pa),j(z,Wt(ko[y.cell].filter(v),H=>Ji[H][z.cell])),se(z,30))}}let lt=y=>u.some(P=>P.hp&&P.side===y&&(P.mobile||P.building===5)),Ne=y=>{for(let P=y.length-1;P>0;P--){let z=Math.floor(p()*(P+1)),H=y[P];y[P]=y[z],y[z]=H}return y};for(D();f<300&&lt(0)&&lt(1);){f++,f===1&&Ne(u.slice()).forEach(ke);for(let P of u)P.travel&&f>=P.travel.end&&(h[P.cell]=null,P.cell=P.travel.to,P.travel=null);let y=p()<.5?0:1;Oe(y),Oe(1-y);for(let P of Ne(u.filter(z=>z.hp)))ze(P);D()}let k=lt(0)===lt(1)?-1:+lt(1),I=k===-1?[1,1]:[0,0];return k>=0&&(I[1-k]=1+T(k).length),{frames:c,winner:k,damage:I,stats:l,duration:f/10}}var E0={gear:"M10 2H14L15 5 18 6 21 5 23 9 20 11V14L22 16 20 20 17 19 15 20 14 23H10L9 20 6 19 4 20 2 17 4 14V10L1 8 3 5 6 6 9 5ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12Z",copy:"M3 16V3H15V6 M8 8H21V22H8Z M11 12H18 M11 16H17",ping:"M12 22S4 14 4 10A8 8 0 1 1 20 10Q20 14 12 22ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10Z",crest:"M12 1 4 5V13Q4 18 12 23Q20 18 20 13V5Z M12 4V19M8 16 12 12 16 16M8 10 12 6 16 10M2 3 6 1M22 3 18 1",bow:"M3 4Q18 3 20 21L3 4M3 21 21 3M16 3H21V8M4 17 7 20",frost:"M12 2V22M3 7 21 17M3 17 21 7M9 4 12 7 15 4M9 20 12 17 15 20M4 11 8 10 7 6M20 13 16 14 17 18M4 13 8 14 7 18M20 11 16 10 17 6",sword:"M3 21 9 15M4 12 12 20M7 14 17 3 22 2 21 7 10 17M4 18 6 20",dark:"M12 2Q20 10 20 14A8 8 0 0 1 4 14Q4 10 8 7L9 12Q14 9 12 2ZM12 13 9 17 12 21 15 17Z",song:"M9 17V5L21 2V14M9 9 21 6M9 17A3.5 3 0 1 1 2 17A3.5 3 0 1 1 9 17M21 14A3.5 3 0 1 1 14 14A3.5 3 0 1 1 21 14",hammer:"M4 19 13 10 16 13 7 22ZM7 6 11 2 22 13 18 17ZM4 8 9 3M17 20 24 13",heart:"M12 21 3 12C-1 6 6 0 12 7C18 0 25 6 21 12Z",target:"M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12 M12 1V7M23 12H17M12 23V17M1 12H7 M14 12A2 2 0 1 1 10 12A2 2 0 1 1 14 12",shield:"M12 2 21 5V11Q21 17 12 22Q3 17 3 11V5Z M12 6V17M7 10H17",trap:"M3 7 7 13 10 6 13 13 17 6 21 12M3 17 6 20H18L21 17M2 3H7M22 3H17",arrow:"M2 12H21M15 5 22 12 15 19M2 8 6 12 2 16M7 8 11 12 7 16",star:"M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9Z M4 4 6 6M20 4 18 6M4 20 6 18M20 20 18 18",bolt:"M13 1 4 14H11L10 23 21 9H14Z",tower:"M4 22H20M6 22 8 10 5 8V3H8V6H11V3H13V6H16V3H19V8L16 10 18 22M8 11H16M11 21V17Q12 15 13 17V21",coins:"M19 11A8 8 0 1 1 3 11A8 8 0 1 1 19 11M11 6 8 11 11 16 14 11ZM22 9Q24 21 11 22",crown:"M3 6 8 11 12 3 16 11 21 6 18 18H6ZM6 21H18",map:"M2 5 9 2 15 5 22 2V19L15 22 9 19 2 22ZM9 2V19M15 5V22",sound:"M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19",mute:"M3 9H7L12 4V20L7 15H3ZM16 10 22 16M22 10 16 16",expand:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",help:"M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12 M9 9A3 3 0 1 1 13 12Q12 12 12 14 M12 17V17.5",close:"M5 5 19 19M19 5 5 19",check:"M3 12 9 18 21 5",flask:"M8 3H16M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M7 15H17",bomb:"M15 9 17 6 14 4 11 7A7.5 7.5 0 1 0 15 9M16 5Q16 1 20 3M21 6 22 8M7 11 6 13",team:"M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8 M5 21V19Q5 14 12 14Q19 14 19 19V21M3 6Q7 7 4 12M1 19Q1 15 4 15M21 6Q17 7 20 12M23 19Q23 15 20 15",gate:"M3 20V4H14V7M14 17V20H3M10 12H22M18 8 22 12 18 16",tree:"M12 1 5 10 9 10 3 18H21L15 10H19ZM12 18V23",wave:"M1 9Q4 13 8 9T16 9T24 9M1 15Q4 19 8 15T16 15T24 15",eye:"M2 12Q12 -2 22 12Q12 26 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12"},et=(n,e=22)=>'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(E0[n]||E0.star)+'"/></svg>';var Pi=(n,e,t,i,s,r)=>({name:n,model:e,hp:t,desc:i,quest:s,goals:r}),mt=[Pi("Ратмир","hero2",10,"После поражения возвращает в казну 4–8 ед. янтаря.","Потерять здоровье",[3,6,9]),Pi("Эйрен","hero1",11,"Первые два слияния каждого раунда приносят ещё по 2 ед. янтаря.","Провести слияния",[2,6,12]),Pi("Лисса","hero4",12,"+1 к роду «"+tn[2].name+"». Каждый поверженный боец с вероятностью 40% приводит новобранца этого рода.","Принять новобранцев рода",[1,6,14]),Pi("Белый Олень","boss9",7,"Со второго раунда даёт ещё одно место в отряде и по 1 ед. янтаря каждый раунд.","Выиграть раунды",[2,3,5]),Pi("Торвин","hero5",10,"Строит башни 1, 2, 3 и 4★ в раундах 1, 3, 5 и 8. Предел отряда снижен до пяти.","Добивания и добыча башен",[1,5,15]),Pi("Оракул","wardstone",10,"На 6-й секунде Эхо изгоняет врага. После 2, 4 и 8 добиваний срабатывает на секунду раньше и настигает до трёх целей.","Добить врагов Эхом",[2,4,8]),Pi("Сайлас","hero0",10,"В начале похода дарит реликвию «"+Dn[23].name+"». Передайте её своему лучшему стрелку.","Победить быстрее 10 секунд",[1,2,4]),Pi("Адмирал Нокс","boss10",10,"На 5-й и 15-й секундах боя прикрывает раненого союзника волшебным щитом.","Защитить бойцов щитами",[2,5,9]),Pi("Рейкорн","reikorn",10,"Маяк душ призывает бойцов и добавляет +1 к роду «"+tn[3].name+"». Маяк можно перемещать.","Призвать бойцов",[3,15,35]),Pi("Морвейн","hero3",9,"Отметьте клетку. Враг на ней вызывает перекрёстный удар силой 260 + 42 за раунд + 30 за секунду боя. В центре урон удваивается.","Сразить врагов меткой",[1,3,5]),Pi("Ард Кальдер","boss11",10,"+1 к роду «"+tn[0].name+"». За каждое поражение +12% к скорости движения и атак отряда.","Потерять здоровье",[3,6,9])],jt=(n,e)=>({name:n,desc:e}),fn=[jt("Три искры","За первые три слияния получите ещё 1, 2 и 3 ед. янтаря."),jt("Древний завет","Впервые начав бой с особенностью I, II и III ступени, получите 1, 3 и 10 ед. янтаря."),jt("Янтарная биржа","Первые три продажи бойцов 2★ приносят ещё 2, 3 и 4 ед. янтаря."),jt("Дар оружейника","Каждый предводитель начинает со случайным предметом снаряжения."),jt("Соколиная тропа","В начале боя воин с отмеченной клетки прыгает в тыл врага. Клетка меняется каждый раунд."),jt("Старый форпост","Все получают случайную башню 2★. После первого боя её уже нельзя перенести."),jt("Лес перемен","Крайний справа резервист в новом раунде становится другим бойцом той же цены и звёздности."),jt("Последний рубеж","Последний боец в строю наносит двойной урон."),jt("Зов дружины","Начните с дополнительным воином за 3 ед. янтаря. После каждого выбывания оставшиеся получают нового воина этой цены на звезду выше."),jt("Гостеприимство","Первая покупка каждого раунда бесплатна."),jt("Сердце исполина","В бою воин с наименьшим здоровьем получает +100% здоровья и +50% урона."),jt("Торговый тракт","За каждого проданного бойца в начале следующего раунда получите 1 ед. янтаря."),jt("Лесной идол","Каждый получает идола с двумя случайными особенностями. Он занимает место в строю и отвлекает врагов."),jt("Союз родов","В конце каждого боя получите 1 ед. янтаря за каждую активную особенность."),jt("Первая гвардия","Первая покупка в каждом раунде даёт бойца с двумя звёздами."),jt("Клятва пленника","Первый поверженный боец соперника переходит в ваш отряд как копия 1★."),jt("Тайный обоз","Крайнее правое предложение скрыто. За него всегда просят 3 ед. янтаря."),jt("Цена огня","Боец с отмеченной клетки постепенно теряет здоровье и взрывается при гибели. Мощность зависит от запаса здоровья."),jt("Туманная завеса","В начале сражения отмеченная клетка на 5 секунд скрывает бойца от врагов."),jt("Зеркальный ручей","Каждый новый раунд даёт копию 1★ бойца из крайней правой ячейки резерва.")],Js=Le.map((n,e)=>e),I0=Le.map(n=>n.cost===2?8:n.cost===3?6:4),zo=Array.from({length:25},(n,e)=>20+e),uh=zo.slice(0,20),Nd=zo.slice(20),O2=["Ольха","Север","Ясень","Руна","Альма","Шип","Рысь","Филин","Тень","Буревестник","Кремень","Ночь"],Wn=(n,e,t)=>Number.isInteger(n)&&n>=e&&n<=t,Oo=n=>n.players.filter(e=>e.hp>0),z2=n=>n.mod===4||n.mod===17||n.mod===18;function P0(n){let e=n.rng=n.rng+1831565813>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),(e^e>>>14)>>>0}var Fa=n=>P0(n)/4294967296,ni=(n,e)=>Math.floor(Fa(n)*e),kr=(n,e)=>e[ni(n,e.length)];function hh(n,e){for(let t=e.length-1;t>0;t--){let i=ni(n,t+1);[e[t],e[i]]=[e[i],e[t]]}return e}function V2(n,e,t){let i=e.map(t),s=Fa(n)*i.reduce((r,a)=>r+a,0);for(let r=0;r<e.length;r++)if((s-=i[r])<0)return e[r];return e.at(-1)}function Di(n,e,t=1,i={}){return{uid:++n.uid,card:e,star:t,gear:null,stock:0,...i}}function Tt(n,e){return Wn(e,0,39)?n.field[e]:Wn(e,40,44)?n.bench[e-40]:null}function Gn(n,e,t){e<40?n.field[e]=t:n.bench[e-40]=t}var Ba=n=>n.field.reduce((e,t)=>e+ +(t!=null&&t.card!==-2),0),Nr=(n,e)=>Math.min(n.round+1,e.ruler===4?5:6)+(e.ruler===3&&n.round>1?1:0)+e.extra,Ui=(n,e)=>n.mod===16&&e===2,js=(n,e,t)=>!e.bought&&n.mod===9?0:Ui(n,t)?3:Le[e.shop[t]]?.cost??0,Vo=(n,e,t)=>!e.bought&&n.mod===14?2:1;function ka(n){if(!n||n.card===-2)return 0;if(n.card===-1)return 1;let e=Le[n.card];return(e.cost+(e.sale?1:0))*2**(n.star-1)-1}function fh(n,e){let t=Le[e]?.range||1;return[...t<=1?[22,21,23,20,24,27,26,28]:t<=2?[27,26,28,25,29,32,31,33]:[32,36,38,30,34,37,35,39],...uh].find(s=>!n.field[s])}function L0(n,e){return!Le[e].locked||n.unlocked.includes(e)}function D0(n,e,t=!1){for(let r of e.shop)n.pool[r]++;e.shop=[];let i=new Set([...e.field,...e.bench].filter(Boolean).map(r=>r.card)),s=Un(e);for(let r=0;r<3;r++){let a=Js.filter(l=>L0(e,l)&&n.pool[l]>0&&!e.shop.includes(l));if(!a.length){for(let l of Js)Le[l].locked||n.pool[l]++;a=Js.filter(l=>!Le[l].locked&&!e.shop.includes(l))}if(t&&r===0){let l=a.filter(c=>!i.has(c)&&Le[c].cost<=4&&Le[c].traits.some(u=>s[u]>0));l.length&&(a=l)}let o=V2(n,a,l=>{let c=Le[l],u=n.round<=2?[1,1,.75,.48]:n.round<=4?[.85,1,1.1,.9]:[.7,.95,1.25,1.4];return n.pool[l]/I0[l]*u[c.cost-2]*(i.has(l)?1.45:c.traits.some(h=>s[h]%2)?1.16:1)});n.pool[o]--,e.shop.push(o)}}function Fd(n,e){e?.stock&&(n.pool[e.card]+=e.stock)}function Na(n,e){e.gear!=null&&(n.items.push(e.gear),e.gear=null)}function ph(n,e){if(!(e.card<0||e.star>=4))return zo.find(t=>{let i=Tt(n,t);return i&&i!==e&&i.card===e.card&&i.star===e.star})}function Bd(n,e,t,i){t.gear==null?t.gear=i.gear:Na(e,i),t.stock+=i.stock,t.star++,e.merges++,e.roundMerges++,e.gold++,e.mergeIncome>0&&(e.mergeIncome--,e.gold++),e.ruler===1&&e.roundMerges<=2&&(e.gold+=2),n.mod===0&&e.merges<=3&&(e.gold+=e.merges)}function mh(n,e){let t=new Map;for(let i of zo){let s=Tt(e,i);if(!s||s.card<0||s.star>=4)continue;let r=s.card*8+s.star;if(t.has(r))return Bd(n,e,t.get(r),s),Gn(e,i,null),mh(n,e);t.set(r,s)}}function dh(n,e,t){let i=ph(e,t);if(i!=null)Bd(n,e,Tt(e,i),t),mh(n,e);else{let s=Nd.find(r=>!Tt(e,r));s!=null?Gn(e,s,t):Ba(e)<Nr(n,e)?Gn(e,fh(e,t.card),t):(e.gold+=ka(t),e.overflow+=ka(t))}}function Dd(n,e,t,i){let r=[...t===4?[37,35,39,36,38]:t===5?[27,26,28,22,32]:[30,34,35,39,25,29],...uh].find(a=>!Tt(e,a));r!=null&&Gn(e,r,Di(n,-2,i,{building:t,fixed:!1}))}function H2(n,e,t,i,s=!1){if(!Wn(t,0,2))return"Такой карты нет.";if(i!=null&&!Wn(i,20,44))return"Выберите клетку на своей половине или в запасе.";let r=js(n,e,t),a=e.shop[t],o=Vo(n,e,t);if(r>e.gold)return"Не хватает янтаря.";let l=Nd.find(f=>!Tt(e,f)),c=n.phase==="deploy",u=c?ph(e,{card:a,star:o}):null,h=Ba(e)<Nr(n,e);if(!c&&i!=null&&i<40)return"Во время боя можно покупать только в резерв.";if(u==null){if(i==null&&(i=c&&h?fh(e,a):l),i==null)return"Запас полон. Продайте лишнего бойца.";let f=Tt(e,i);if(i<40&&!f&&!h)return"Отряд полон. Замените бойца или отправьте его в запас.";if(f&&(i>=40||f.card===-2||l==null))return"Это место занято."}let d=Di(n,a,o,{stock:1});return e.gold-=r,e.bought++,u!=null?(Bd(n,e,Tt(e,u),d),mh(n,e)):(Tt(e,i)&&Gn(e,l,Tt(e,i)),Gn(e,i,d)),s||(e.shop.splice(t,1),D0(n,e)),""}function U0(n,e,t,i){if(!Wn(t,20,44)||!Wn(i,20,44))return"Выберите место на своей стороне.";let s=Tt(e,t),r=Tt(e,i);return s?t===i?"":s.fixed||r?.fixed?"Башня уже закреплена.":s.card===-2&&i>=40||r?.card===-2&&t>=40?"Постройка должна остаться на поле.":t>=40&&i<40&&!r&&Ba(e)>=Nr(n,e)?"Отряд полон. Перетащите на бойца для замены.":(Gn(e,i,s),Gn(e,t,r),""):"Здесь нет бойца."}function Ud(n,e,t){let i=Tt(e,t);return!i||t<20?"Выберите бойца.":i.card===-2?"Постройки не продаются.":t<40&&n.phase==="fight"?"Этот боец ещё сражается.":(e.gold+=ka(i),n.mod===2&&i.star===2&&e.soldPairs<3&&(e.gold+=2+e.soldPairs++),n.mod===11&&e.trade++,Fd(n,i),Na(e,i),Gn(e,t,null),"")}function kd(n,e,t){let i=Tt(n,t);if(!i||t<20||i.card<0)return"Выберите бойца для снаряжения.";if(e===null)return i.gear==null?"У бойца нет снаряжения.":(Na(n,i),"");if(!Wn(e,0,n.items.length-1))return"Нет такого предмета.";let s=n.items[e];return s>=8&&s<=19&&Le[i.card].traits.includes(s-8)?"У этого бойца уже есть такая особенность.":(Na(n,i),i.gear=n.items.splice(e,1)[0],"")}function Ua(n,e){return kr(n,Js.filter(t=>!Le[t].locked&&Le[t].cost===e))}function k0(n){return[ni(n,6),ni(n,6)+6]}function G2(n,e){let t=e.stage,i=(u,h,d,f)=>({type:u,name:h,desc:d,value:f}),s=u=>i("item",Dn[u].name,Dn[u].desc,u),r=(u,h,d=!1)=>i("card",Le[u].name+" "+h+"★",d?"Присоединится к отряду. Копии откроются в лавке до конца матча.":Le[u].desc,{card:u,star:h,open:d}),a=()=>r(kr(n,Js.filter(u=>Le[u].locked&&!e.unlocked.includes(u))),t+1,!0),c=[[()=>i("gold","Клад","Получите 3 ед. янтаря немедленно.",3),()=>i("income","Жила","Получайте по 1 ед. янтаря в течение 5 раундов.",5),()=>r(Ua(n,2),1),()=>s(ni(n,8)),a],[()=>i("mergeIncome","Плавильня","Дополнительная единица янтаря за каждое из 10 следующих слияний.",10),()=>s(8+ni(n,12)),()=>{let u=e.field.filter(g=>g?.card>=0&&Le[g.card].cost<=3).map(g=>g.card),h=Fa(n)<.7?2:3,d=u.filter(g=>Le[g].cost===h),f=d.length?kr(n,d):u.length?kr(n,u):Ua(n,h);return r(f,2)},()=>{let u=k0(n);return i("idol","Идол союза",u.map(h=>tn[h].name).join(" и ")+". Занимает место в отряде.",u)},a],[()=>i("extra","Пятое знамя","Дополнительное место на поле до конца матча.",1),()=>s(20+ni(n,4)),()=>r(Ua(n,kr(n,[2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,4,4,4,5])),3),a]][t];return hh(n,c).slice(0,2).map(u=>u())}function gh(n,e){e.quest=[e.maxHp-e.hp,e.merges,e.recruits,e.wins,e.building,e.echo,e.quick,e.shields,e.summons,e.special,e.maxHp-e.hp][e.ruler],e.hp>0&&!e.choices&&e.stage<3&&e.quest>=mt[e.ruler].goals[e.stage]&&(e.choices=G2(n,e))}function W2(n,e,t){if(!Wn(t,0,1)||!e.choices)return"Награда пока недоступна.";let{type:i,value:s,name:r}=e.choices[t];return i==="item"?e.items.push(s):i==="card"?(s.open&&!e.unlocked.includes(s.card)&&e.unlocked.push(s.card),dh(n,e,Di(n,s.card,s.star))):i==="idol"?dh(n,e,Di(n,-1,1,{traits:s})):i==="income"&&n.phase==="deploy"?(e.income+=s-1,e.gold++):e[i]+=s,e.stage++,e.rewardNames.push(r),e.choices=null,""}function Fr(n,e,t,i=!1){if(!Wn(e,0,3)||!t||typeof t!="object")return"Неизвестный приказ.";let s=n.players[e],{type:r,slot:a,from:o,to:l}=t;if(!s||s.hp<=0||n.phase==="end")return"Ваш отряд больше не участвует.";if(n.phase==="deploy"&&r==="ready")return s.ready=!s.ready,"";if(n.phase==="deploy"&&s.ready)return"Сначала отмените готовность.";if(n.phase==="fight"&&r!=="buy"&&r!=="sell")return"Дождитесь следующей расстановки.";if(n.phase==="result"&&r!=="choice")return"Подождите начала раунда.";let c="";switch(r){case"buy":c=H2(n,s,a,l,i);break;case"move":c=U0(n,s,o,l);break;case"sell":c=Ud(n,s,o);break;case"equip":c=a==null?"Выберите предмет.":kd(s,a,l);break;case"unequip":c=kd(s,null,o);break;case"choice":c=W2(n,s,a);break;case"mark":if(s.ruler!==9||!Wn(l,0,39))return"Метка недоступна.";s.mark=l;break;default:return"Неизвестный приказ."}return!c&&!i&&gh(n,s),c}function $2(n,e,t,i,s){let r=mt[t].hp;return{id:n,name:e,ruler:t,bot:i,hp:r,maxHp:r,place:0,levels:Js.map(a=>Wn(s?.[a],1,6)?s[a]:1),gold:0,bought:0,soldPairs:0,trade:0,extra:0,income:0,mergeIncome:0,overflow:0,wins:0,losses:0,merges:0,roundMerges:0,stacks:0,echo:0,special:0,kills:0,quick:0,recruits:0,building:0,summons:0,shields:0,highest:0,field:Array(40).fill(null),bench:Array(5).fill(null),shop:[],unlocked:[],items:[],pending:[],reports:[],stage:0,quest:0,choices:null,rewardNames:[],tile:null,mark:t===9?17:null,ready:!1,last:null}}function N0({seed:n=1,mod:e,humans:t=[{name:"Страж",ruler:0}],humanOnly:i=!1}={}){if(i&&(t.length<2||t.length>4||t.some(l=>!l)))throw RangeError("Требуется от 2 до 4 участников");let s=i?t.length:4,r={seed:n>>>0,rng:n>>>0,uid:0,round:0,mod:0,players:[],pairs:[],fights:[],phase:"result",pool:[...I0]};r.mod=Wn(e,0,19)?e:ni(r,fn.length),r.order=hh(r,[0,1,2,3].slice(0,s));let a=hh(r,mt.map((l,c)=>c).filter(l=>!t.some(c=>c?.ruler===l))),o=hh(r,O2.filter(l=>!t.some(c=>c?.name===l)));for(let l=0;l<s;l++){let c=t[l],u=c?Wn(c.ruler,0,10)?c.ruler:0:a.pop(),h=c?String(c.name||"Страж "+(l+1)).slice(0,24):o.pop(),d=$2(l,h,u,!c,c?.levels);r.players.push(d),u===6&&d.items.push(23),u===8&&Dd(r,d,5,1),r.mod===3&&d.items.push(ni(r,8)),r.mod===5&&Dd(r,d,ni(r,5),2),r.mod===12&&(d.bench[0]=Di(r,-1,1,{traits:k0(r)}));let f=Ua(r,2);Gn(d,fh(d,f),Di(r,f)),r.mod===8&&dh(r,d,Di(r,Ua(r,3)))}return Od(r),r}function X2(n){let e=n.order.filter(t=>n.players[t].hp>0);if(e.length===4){let t=(n.round-1)%3+1;return[[e[0],e[t]],e.filter((i,s)=>s!==0&&s!==t)]}if(e.length===3){let t=e[(n.round-1)%3],i=e[n.round%3],s=e[(n.round+1)%3];return[[t,i],[s,i]]}return[e]}function q2(n,e){if(e.ready=!1,e.bought=0,e.roundMerges=0,e.overflow=0,e.gold+=5+(e.ruler===3&&n.round>1?1:0)+e.trade,e.trade=0,e.income>0&&(e.gold++,e.income--),z2(n)&&(e.tile=20+ni(n,20)),e.ruler===4){let i=[1,3,5,8].indexOf(n.round)+1;i&&Dd(n,e,ni(n,5),i)}let t=e.bench[4];if(t?.card>=0&&n.round>1){if(n.mod===6){let i=Js.filter(s=>t.card!==s&&L0(e,s)&&Le[t.card].cost===Le[s].cost);Fd(n,t),t.stock=0,t.card=kr(n,i),Le[t.card].traits.includes(t.gear-8)&&Na(e,t)}n.mod===19&&e.pending.push(Di(n,t.card))}mh(n,e);for(let i of e.pending)dh(n,e,i);e.pending=[],e.shop.length||D0(n,e,!0),gh(n,e)}function Od(n){if(n.phase==="result"){n.round++,n.phase="deploy",n.fights=[],n.pairs=X2(n);for(let e of Oo(n))q2(n,e);for(let e of Oo(n))e.bot&&zd(n,e.id)}}function F0(n,e,t){let i=Js.filter(a=>!Le[a].locked&&Le[a].traits[0]===2&&(t==null||Le[a].cost===t)),s=Di(n,kr(n,i)),r=e.bench.indexOf(null);r!==-1?e.bench[r]=s:e.pending.push(s),e.recruits++}function B0(n,e=!0){if(n.phase==="deploy"){n.phase="fight";for(let t of Oo(n)){t.ready=!1;for(let r of t.field)r?.card===-2&&r.building!==5&&(r.fixed=!0);let i=Un(t),s=Math.min(3,Math.floor(Math.max(...i)/2));if(n.mod===1)for(;t.highest<s;)t.gold+=[1,3,10][t.highest++];for(let r=0;r<Math.min(3,Math.floor(i[2]/2));r++)F0(n,t,2+r);gh(n,t)}n.fights=n.pairs.map(([t,i])=>{let s=P0(n);return{...ch(n.players[t],n.players[i],n.mod,n.round,s,e),seed:s}})}}function Z2(n,e,t,i){let s=t.stats[i],r=t.damage[i],a=t.winner===-1?null:t.winner===i;a?(e.wins++,t.duration<10&&e.quick++):a===!1&&e.losses++;let o=a===!1&&e.ruler===0?4+ni(n,5):0,l=o+(s.gold||0)+(n.mod===13?Un(e).filter(c=>c>=2).length:0);e.last={win:a,damage:r,gold:o,earned:l,overkill:Math.max(0,r-e.hp)},e.hp=Math.max(0,e.hp-r),e.gold+=l;for(let c of["kills","summons","shields","echo","building","special"])e[c]+=s[c]||0;if(e.stacks+=s.souls||0,e.hp>0){if(e.ruler===2)for(let c=0;c<s.kills;c++)Fa(n)<.4&&F0(n,e);n.mod===15&&Wn(s.first,0,Le.length-1)&&e.pending.push(Di(n,s.first))}gh(n,e)}function Y2(n,e){for(let t of e.shop)n.pool[t]++;e.shop=[];for(let t of[...e.field,...e.bench])Fd(n,t);e.pending=[],e.choices=null}function O0(n){if(n.phase!=="fight")return;let e=Oo(n),t=new Set;n.pairs.forEach((a,o)=>a.forEach((l,c)=>{if(t.has(l)||n.players[l].out)return;t.add(l);let u=n.fights[o],h=n.players[l];Z2(n,h,u,c);let d=Object.entries(u.stats[c].harm||{}).map(([f,g])=>({uid:f,card:g.card,kills:g.kills||0,name:Le[g.card]?.name||ti[g.building]?.name||(g.card===-3?"Призванный боец":mt[h.ruler].name),model:g.model||mt[h.ruler].model,star:g.star||0,amount:Math.round(g.amount)})).sort((f,g)=>g.amount-f.amount);h.reports.push({round:n.round,enemy:a[1-c],duration:u.duration,damage:h.last.damage,win:h.last.win,phantom:o>0&&n.pairs[0].includes(a[1]),out:u.damage[1-c],side:d})}));let i=e.filter(a=>!a.hp).sort((a,o)=>o.last.overkill-a.last.overkill||a.wins-o.wins||n.order.indexOf(o.id)-n.order.indexOf(a.id)),s=e.length;for(let a of i)a.place=s--,Y2(n,a);let r=Oo(n);if(n.phase=r.length<=1?"end":"result",r.length===1&&(r[0].place=1),n.mod===8&&n.phase==="result")for(let a=0;a<i.length;a++){let o=2+n.players.length-e.length+a;for(let l of r)l.pending.push(Di(n,Ua(n,3),o))}}var Li=n=>n.card<0?1.4:(1.3+Le[n.card].cost*.72)*1.46**(n.star-1),Bo=n=>(Le[n.card]?.range||1)>1;function C0(n,e){let t=Un({field:e,ruler:n.ruler}),i=e.filter(a=>!Bo(a)).length,s=t.reduce((a,o)=>a+(o>=2?1.38:0)+(o>=4?2:0)+(o>=6?3.5:0),0),r=e.length<2?0:i===0?-1.9:i===e.length?-.9:1;return e.reduce((a,o)=>a+Li(o),0)+s+r}function Ld(n,e){let t=[];for(let h of zo){let d=Tt(e,h);d&&d.card!==-2&&(Na(e,d),t.push(d),Gn(e,h,null))}t.sort((h,d)=>Li(d)-Li(h));let i=t.splice(0,Nr(n,e)),s=C0(e,i);for(let h=0;h<3;h++){let d=!1;for(let f=0;f<i.length;f++)for(let g=0;g<t.length;g++){let _=i[f];i[f]=t[g];let m=C0(e,i);m>s+.08?(s=m,d=!0,t[g]=_):i[f]=_}if(!d)break}i.sort((h,d)=>Li(d)-Li(h));let r=n.players[n.pairs.find(h=>h.includes(e.id)).find(h=>h!==e.id)],a=Un(r)[10]>=2,o=e.id%2===0,l=h=>o?h+4-2*(h%5):h,c=[22,20,24,26,28,21,23].map(l),u=(a?[26,28,32,31,33,30]:[31,38,34,35,27,30]).map(l);if(e.tile!=null){let h=i.filter(f=>!Bo(f)),d=n.mod===18&&i.find(Bo)||h[0]||i[0];d&&!e.field[e.tile]&&Gn(e,e.tile,d)}for(let h of i){if(e.tile!=null&&Tt(e,e.tile)===h)continue;let f=(Bo(h)?u:c).find(g=>!Tt(e,g));Gn(e,f??fh(e,h.card),h)}t.sort((h,d)=>Li(d)-Li(h));for(let h=0;h<t.length;h++)Gn(e,40+h,t[h]);if(n.mod===19||n.mod===6){let h=t.filter(f=>f.card>=0),d=n.mod===19?h[0]:h.at(-1);d&&U0(n,e,40+e.bench.indexOf(d),44)}e.items.sort((h,d)=>+(d>=8&&d<=19)-+(h>=8&&h<=19));for(let h=0;h<e.items.length;){let d=e.items[h],f=d>=8&&d<=19,g=[1,3,4,5,20].includes(d),_,m=-1/0;for(let p of uh){let w=e.field[p];if(!w||w.card<0||w.gear!=null||f&&Le[w.card].traits.includes(d-8))continue;let M=Li(w)+(Bo(w)!==g?2:0);M>m&&(_=p,m=M)}(_==null||kd(e,h,_))&&h++}if(e.ruler===9){let h=uh.filter(f=>r.field[f]?.card>=0),d=f=>Le[r.field[f].card].hp*1.5**(r.field[f].star-1);h.sort((f,g)=>d(f)-d(g)),e.mark=h.length?39-h[0]:17}}function R0(n,e){let t=s=>{switch(s.type){case"extra":return 10;case"item":return s.value>=20?8:s.value>=8&&Un(e)[s.value-8]%2?7:4;case"card":return s.value.star*1.6+Le[s.value.card].cost*.6+(ph(e,s.value)!=null?2:0);case"income":return e.hp>=6?5:2;case"mergeIncome":return e.hp>=6?5:3;default:return 3}},i=t(e.choices[0])+Fa(n)>=t(e.choices[1])?0:1;Fr(n,e.id,{type:"choice",slot:i})}function zd(n,e){let t=n.players[e];if(!(n.phase!=="deploy"||!t||t.hp<=0||t.ready)){Ld(n,t);for(let i=0;i<9;i++){for(;t.choices;)R0(n,t);let s=Un(t),r=Ba(t)<Nr(n,t),a=Nd.filter(u=>Tt(t,u)?.card>=0).sort((u,h)=>Li(Tt(t,u))-Li(Tt(t,h))),o=t.gold+a.reduce((u,h)=>u+ka(Tt(t,h)),0),l=null,c=-1/0;for(let u=0;u<3;u++){let h=js(n,t,u);if(h>o)continue;let d=Ui(n,u),f=d?-1:t.shop[u],g=Vo(n,t,u),_=!d&&ph(t,{card:f,star:g})!=null,m=d?0:Le[f].traits.reduce((E,b)=>E+(s[b]%2?1.8:0),0),p=d?3:Le[f].cost,w=t.hp<=4,M=r||_||h===0||g===2||m>1.5;if(h>t.gold&&!(r||_||w&&M)||!M&&t.gold<h+3&&!w)continue;let T=p*.65-h*.26+m+(_?6:0)+(g-1)*3+(h>t.gold?-1.5:0)+Fa(n)*(1+t.id*.28);T>c&&(c=T,l={slot:u,cost:h,card:f,match:_})}if(!l||!r&&!l.match&&c<3.2&&t.gold<6&&t.hp>4)break;if(!r&&!l.match&&t.bench.every(Boolean)&&a.length){let u=a.shift();if(Li(Tt(t,u))>4.5&&t.gold<6)break;Ud(n,t,u)}for(let u of a){if(t.gold>=l.cost)break;l.match&&Tt(t,u)?.card===l.card||Ud(n,t,u)}if(Fr(n,e,{type:"buy",slot:l.slot}))break;Ld(n,t)}for(;t.choices;)R0(n,t);Ld(n,t),t.ready=!0}}var V0=864e5,H0=n=>Math.floor(n/V0),G0=n=>{let e=new Date(n*V0);return e.getUTCFullYear()*12+e.getUTCMonth()},J2=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],Wd=["skin","frame","banner","title"],z0={skin:"Облик",frame:"Рамка",title:"Титул",banner:"Знамя"},gi={base:{tone:"#efbd65",cloth:"#265272",skin:"Походный",frame:"Чеканка",title:"Страж",banner:"Рубеж"},frost:{tone:"#80e5ff",cloth:"#1c5994",skin:"Ледостав",frame:"Иней",title:"Сын метели",banner:"Полярная звезда"},jade:{tone:"#61f1b3",cloth:"#176353",skin:"Малахит",frame:"Терновник",title:"Голос рощи",banner:"Древо клятв"},ember:{tone:"#ff8056",cloth:"#8d3037",skin:"Жар горна",frame:"Угли",title:"Владыка пламени",banner:"Огненная птица"},cup:{tone:"#ffdc72",cloth:"#632588",banner:"Солнце арены"}},Br=[40,100,170,250,340,440,550,670,800,940,1090,1250],xh=(n,e)=>n+"."+e,vh=["frost","jade","ember"],Vd=vh.map((n,e)=>vh.flatMap((t,i)=>{let s=vh[(i+e)%vh.length];return["frame","skin","title","banner"].map(r=>({slot:r,id:s,item:xh(r,s)}))})),$d=n=>Vd[(n+1)%Vd.length],j2=new Set(Vd[0].map(n=>n.item)),W0=n=>j2.has(n)||n==="banner.cup",Xd=(n,e,t)=>Wd.includes(e)&&typeof t=="string"&&(t==="base"||W0(xh(e,t))&&n.collection?.includes(xh(e,t))),Hd=(n,e)=>Number.isSafeInteger(n)&&n>0?Math.min(e,n):0,qd=n=>[["sword","В поход","Завершите матч",1,20,()=>1],[["team","Вместе сильнее","Завершите матч с четырьмя разными бойцами на поле",1,30,e=>+(new Set(e.cards).size>=4)],["shield","На страже","Сыграйте 10 раундов за день",10,30,e=>e.round],["target","Точный удар","Выиграйте 3 раунда за день",3,30,e=>e.wins]][n%3],[["crown","Борьба за трон","Займите первое или второе место",1,40,e=>+(e.place<=2)],["map","Долгий путь","Завершите 3 матча",3,40,()=>1],["bolt","Гроза арены","Выиграйте 6 раундов за день",6,40,e=>e.wins],["star","Во главе дружины","Дойдите до 7-го раунда",1,40,e=>+(e.round>=7)]][n%4]];function Oa(n,e=Date.now()){let t=H0(e),i=G0(t),s=n.seasonTrack;return n.seasonTrack={month:i,day:t,xp:s?.month===i?Hd(s.xp,1e8):0,progress:qd(t).map((r,a)=>s?.day===t?Hd(s.progress?.[a],r[3]):0)},n.collection=Array.isArray(n.collection)?[...new Set(n.collection.filter(W0))]:[],n.style=Object.fromEntries(Wd.map(r=>[r,Xd(n,r,n.style?.[r])?n.style[r]:"base"])),n}function $0(n,e,t){return Xd(n,e,t)?(n.style={...n.style,[e]:t},!0):!1}function X0(n,e){let t={xp:0,unlocks:[],quests:[],crowns:0},i=e.stamp??Date.now(),s=H0(i);(!n.seasonTrack||n.seasonTrack.day<s)&&Oa(n,i);let r=n.seasonTrack;if(e.surrendered||e.round<2||r.month!==G0(s))return t;t.xp=e.ranked?30:20,r.day===s&&qd(s).forEach(([,o,,l,c,u],h)=>{r.progress[h]>=l||(r.progress[h]=Math.min(l,r.progress[h]+u(e)),r.progress[h]===l&&(t.quests.push(o),t.xp+=c))});let a=r.xp;return r.xp+=t.xp,Br.forEach((o,l)=>{if(a>=o||o>r.xp)return;let{slot:c,id:u,item:h}=$d(r.month)[l];if(n.collection.includes(h)){t.crowns+=5;return}n.collection.push(h),t.unlocks.push(gi[u][c])}),t.crowns&&(n.crowns=(n.crowns||0)+t.crowns),t}var Ho=(n,e)=>{let t=n?.[e];return typeof t=="string"&&Object.hasOwn(gi,t)&&Object.hasOwn(gi[t],e)?t:"base"},q0=n=>Math.max(14,Hd(n,160)),K2=n=>String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),yh=n=>gi[Ho(n,"title")].title,Gd={base:"M24 13 14 29 20 26 11 39 21 35 24 48 27 35 37 39 28 26 34 29Z",frost:"M24 11 27 24 35 19 30 28 39 31 30 34 35 43 27 37 24 50 21 37 13 43 18 34 9 31 18 28 13 19 21 24ZM24 23 19 31 24 39 29 31Z",jade:"M24 46 21 39Q8 38 12 27L18 29Q11 19 18 19L21 23Q19 17 24 12Q29 17 27 23L30 19Q37 19 30 29L36 27Q40 38 27 39L24 46ZM24 19 22 32 16 30 23 37 25 37 32 30 26 32Z",ember:"M24 48 19 36 11 34 8 26 18 31 10 23 9 14 22 27 22 20 26 17 31 21 27 21 26 27 39 14 38 23 30 31 40 26 37 34 29 36Z",cup:"M24 12 27 21 35 17 33 26 40 30 33 34 35 43 27 39 24 49 21 39 13 43 15 34 8 30 15 26 13 17 21 21ZM24 22A8 8 0 1 0 24 38 8 8 0 1 0 24 22ZM24 25 28 30 24 35 20 30Z"};function _h(n){return n=Ho({banner:n},"banner"),{id:n,tone:gi[n].tone,cloth:gi[n].cloth,path:Gd[n]}}function Ks(n,e=40){let t=Ho(n,"banner"),{tone:i,cloth:s,banner:r}=gi[t],a=q0(e);return`<svg class="wcBanner" role="img" aria-label="Знамя «${r}»" width="${a}" height="${a*4/3}" viewBox="0 0 48 64">
 <path fill="${s}" stroke="${i}" stroke-width="1.5" d="M5 5H43V51L24 62 5 51Z"/>
 <path fill="#fff" opacity=".14" d="M5 5H24V62L5 51Z"/><path fill="#030b18" opacity=".22" d="M43 5V51L27 60Z"/>
 <path fill="none" stroke="${i}" opacity=".72" d="M8 9H40V49L24 58 8 49ZM10 45 12 48 24 55 36 48 38 45"/>
 <path fill="#0a1121" opacity=".54" transform="translate(0 2)" fill-rule="evenodd" d="${Gd[t]}"/>
 <path fill="${i}" fill-rule="evenodd" d="${Gd[t]}"/>
 <path fill="#ffdb8d" d="M0 5 4 1 8 3H40L44 1 48 5 44 8 40 6H8L4 8Z"/>
 <path stroke="#fff1cb" d="M8 4H40"/>
 </svg>`}var Q2={base:"M26 10 32 6 38 10 32 12Z",frost:"M28 10 32 0 36 10 32 14ZM24 12 21 4 27 9ZM40 12 43 4 37 9Z",jade:"M32 12Q26 4 18 6Q20 11 32 12Q38 4 46 6Q44 11 32 12ZM32 9 29 5 32 1 35 5Z",ember:"M20 5 27 8 25 2 32 8 39 2 37 8 44 5 40 11 32 14 24 11ZM32 1 30 4 32 6 34 4Z"};function Go(n,e,t=46){let i=Ho(e,"frame"),{tone:s,cloth:r}=gi[i],a=typeof n=="string"&&/^[a-z0-9_]+$/i.test(n)?n:"hero2";return`<span class="wcPortrait wc-${i}" style="--wc-size:${q0(t)}px;--wc-cloth:${r}">
 <i class="art portrait p-${a}"></i>
 <svg aria-hidden="true" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22.5" stroke="${r}" stroke-width="5"/>
 <circle cx="32" cy="32" r="24.5" stroke="${s}" stroke-width="1.8"/>
 <circle cx="32" cy="32" r="21.4" stroke="#ffe0a6" stroke-width="1.2"/>
 ${[0,90,180,270].map(o=>`<path transform="rotate(${o} 32 32)" d="${Q2[i]}" fill="${s}" stroke="${r}" stroke-width=".8"/>`).join("")}
 </svg></span>`}var Z0=n=>mt[n.selected??n.ruler]?.model||"hero2";function Zd(n){let e=n.style;return`<div class="wcIdentity wc-${Ho(e,"banner")}">${Go(Z0(n),e,64)}
 <div><strong>${K2(n.name)}</strong><small>${yh(e)}</small></div>${Ks(e,45)}</div>`}var Y0=(n,e)=>`<span class="wcMeter"><i style="width:${Math.min(100,n/e*100)}%"></i></span>`,eM=(n,e,t)=>e==="frame"?Go(Z0(n),{frame:t},52):e==="banner"?Ks({banner:t},38):e==="title"?`<span class="wcTitle">${et("crown",30)}</span>`:'<span class="wcSkin"><i class="art p-troop0"></i><i class="art p-enemy12"></i></span>';function J0(n,e,t,i=-1){let s=xh(e,t),r=Br[$d(n.seasonTrack.month).findIndex(g=>g.item===s)],a=i<0,o=n.style[e]===t,l=Xd(n,e,t),c=a?l:r<=n.seasonTrack.xp,u=!a&&!c&&(!i||n.seasonTrack.xp>=Br[i-1]),h=a?`data-a="dress:${s}" aria-pressed="${o}"`:'data-a="season:style"',d=c?a?o?"Выбрано":"Выбрать":"Получено":t==="cup"?"Кубок выходных":(l?"+5 корон · ":"")+r+" опыта",f=gi[t][e];return`<button class="wcReward wc-${t} ${u?"wcNext":""}" ${c?h:"disabled"} aria-label="${z0[e]} «${f}» · ${d}">
 ${a?"":`<small>${i+1} · ${z0[e]}</small>`}
 <span class="wcRewardArt" aria-hidden="true">${eM(n,e,t)}</span>
 <b>${f}</b><span class="wcStatus">${c&&(!a||o)?et("check",15):""}${d}</span>
 </button>`}function tM(n){let{month:e,xp:t}=n.seasonTrack,i=$d(e),s=Br.findIndex(l=>t<l),r=Br[s],a=r?gi[i[s].id][i[s].slot]:"",o=r?`«${a}» · ещё ${r-t} опыта`:"Все награды получены";return`<div class="wcPass">
 ${Ks({banner:r?i[s].id:"cup"},54)}
 <div><small>${J2[e%12]} · Бесплатный пропуск</small>
 <strong>${o}</strong>
 ${Y0(t,r||1)}
 <span>${t}${r?" / "+r:""} опыта · ${s<0?Br.length:s} из ${Br.length} наград</span></div></div>
 <p>Награды остаются навсегда. Каждый месяц меняется порядок наборов. За повторную награду вы получите 5 корон.</p>
 <div class="wcGrid">${i.map(({slot:l,id:c},u)=>J0(n,l,c,u)).join("")}</div>`}function nM(n){let{day:e,progress:t}=n.seasonTrack;return`<div class="wcIntro"><strong>Задания дня</strong><small>Обновление в 00:00 UTC</small></div>
 ${qd(e).map(([i,s,r,a,o],l)=>{let c=t[l]===a;return`<div class="wcQuest ${c?"wcDone":""}"><span>${et(c?"check":i,23)}</span>
  <div><strong>${s}</strong><p>${r}</p>
  <div>${Y0(t[l],a)}<small>${t[l]} / ${a}</small></div></div>
  <b>+${o}<small>${c?"Получено":"опыта"}</small></b></div>`}).join("")}`}function iM(n){return`${Zd(n)}
 <p>Выберите открытые награды. Облик меняет внешний вид всех бойцов отряда и сохраняет их характеристики.</p>
 ${Wd.map((e,t)=>`<h3>${["Облики бойцов","Рамки профиля","Знамёна","Титулы"][t]}</h3>
 <div class="wcGrid">${Object.keys(gi).filter(i=>gi[i][e]).map(i=>J0(n,e,i)).join("")}</div>`).join("")}`}function j0(n,e="pass"){return n.seasonTrack||(n=Oa({...n})),["pass","daily","style"].includes(e)||(e="pass"),`<section class="wcSeason"><nav aria-label="Сезон">
 ${[["pass","Пропуск"],["daily","Задания"],["style","Коллекция"]].map(([t,i])=>`<button data-a="season:${t}" aria-pressed="${e===t}">${i}</button>`).join("")}
 </nav>
 ${e==="style"?iM(n):e==="daily"?nM(n):tM(n)}
 ${e==="style"?"":'<p class="wcNote">Завершите матч из двух или более раундов. Общий поиск приносит 30 опыта, игра с ботами — 20. При сдаче опыт не начисляется. Все награды поступают автоматически.</p>'}
 </section>`}var $n=Math.PI,sM=2*$n,Ts=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),rM=[5174749,16742477],Yd=16767878,Jd=G,vi=new Jd,aM=new li(new Jd(0,1,0),0),K0=new wo,tg=(n,e=1,t=!1)=>new cn({color:n,opacity:e,transparent:!0,side:Ct,depthWrite:!1,blending:t?un:ci}),oM=new zi(1,1,1),Q0=new ui(1),lM=new gr(1,2);function Wo(n,e,t,i,s=1){let r=new st(n,tg(e,s));return r.scale.setScalar(t),r.position.y=i,r.rotation.x=-$n/2,r}function cM(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.26,"#ffffff95"),t.addColorStop(.64,"#ffffff2e"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,64,64),new _n(n)}var hM=(n,e=16777215,t=1,i=!1,s=!1)=>{let r=new pr(new Hs({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,depthTest:!s,blending:i?un:ci}));return s&&(r.renderOrder=10),r};function uM(n,e){let t=document.createElement("canvas");t.width=128,t.height=192;let i=t.getContext("2d"),s=i.createLinearGradient(0,20,128,20);(n?["#713022","#bc4b2e","#892b1a"]:["#185956","#218a7b","#093e48"]).forEach((l,c)=>s.addColorStop(c/2,l));let a=(l,c)=>{i.beginPath(),i.moveTo(c,0),i.lineTo(128-c,0),i.lineTo(128-c,189-c*1.65),i.lineTo(64,144-c),i.lineTo(c,189-c*1.65),i.fillStyle=l,i.fill()};a("#ffd87a",0),a(s,6),a(e?.tone||"#e8b252",12),a(e?.cloth||s,14);for(let l=0;l<15;l++){let c=8+l*8.01;i.fillStyle=l%3?"#ffe9a4aa":"#fffed9",i.fillRect(18,c,2,4),i.fillRect(108,c,2,4)}i.strokeStyle="#ffdf8a88",i.lineWidth=1.5;for(let l of[-1,1])i.beginPath(),i.moveTo(64,124),i.lineTo(64+l*31,146),i.lineTo(64+l*31,124),i.stroke(),i.beginPath(),i.moveTo(28+l*6+36,23),i.lineTo(64+l*12,16),i.lineTo(64+l*21,19),i.stroke();for(let l=0;l<64;l++){let c=.064*Math.cos(.4*l)+.1*Math.sin(.21*l);i.fillStyle=c>0?"rgba(246,242,225,"+c+")":"rgba(24,16,30,"+-c+")",i.fillRect(l*2,0,2,133)}i.strokeStyle=i.fillStyle=e?.tone||"#ffdf8a",i.lineWidth=3.1,i.lineJoin="round",e?(i.translate(10,4),i.scale(2.25,2.21),i.fill(new Path2D(e.path),"evenodd")):(i.translate(21,27),i.scale(1.48,1.48),i.stroke(new Path2D("M5 11 29 3 53 11V33Q53 49 29 63Q5 49 5 33Z")),i.fill(new Path2D("M29 12 16 31 25 27 14 43 27 37 29 53 31 37 44 43 33 27 42 31Z")));let o=new _n(t);return o.colorSpace=Jt,o}function dM(){let n=document.createElement("canvas");n.width=192,n.height=72;let e=n.getContext("2d"),t=new _n(n);t.colorSpace=Jt;let i=hM(t,16777215,1,!1,!0),s=(o,l,c,u,h,d)=>{e.fillStyle=d,e.beginPath(),e.roundRect(o,l,c,u,h),e.fill()},r="";return{o:i,update:(o,l)=>{let c=Ts(Math.round(100*o.hp/(o.max||o.hp||1)),0,100),u=Math.round(Ts(o.mana||0)*100),h=Ts(o.star||1,1,4),d=Ts(Math.round((o.shield||0)*100/(o.max||1)),0,100),f=[c,u,h,d,o.side,o.gear,o.stun,l].join("|");if(r===f)return;r=f,e.clearRect(0,0,192,72);let g="#101926";s(9,28,174,37,11,g),s(14,32,164,18,6,"#392b32"),s(14,32,1.64*c,18,6,o.side?"#ff6048":"#3be5b8"),s(14,32,1.64*c,6,3,o.side?"#ffad75":"#acffdc"),d&&s(14,41,1.64*d,8,4,"#c9e6ff"),u&&s(16,54,1.6*u,6,3,"#60aaff");let _=["#ffd580","#9eebff","#ffe34f","#eaadff"][h-1];e.lineJoin="round";for(let m=0;m<h;m++){let p=96+(m-(h-1)/2)*29;e.beginPath();for(let w=0;w<10;w++){let M=w%2?7:15;e.lineTo(p+Math.sin(w*$n/5)*M,17-Math.cos(w*$n/5)*M)}e.closePath(),e.lineWidth=6,e.strokeStyle=g,e.stroke(),e.fillStyle=_,e.fill()}o.gear!=null&&o.gear>=0&&(e.save(),e.translate(170,20),e.rotate($n/4),s(-15,-15,30,30,3,g),s(-11,-11,22,22,2,o.gear>=20?"#ffb024":o.gear>=8?"#d575ff":"#83d9ff"),s(-7,-7,8,8,1,"#fff"),e.restore()),o.stun&&(e.font="900 30px Arial",e.fillStyle="#ffe43e",e.lineWidth=6,e.strokeStyle=g,e.strokeText("!",15,25),e.fillText("!",15,25)),t.needsUpdate=!0,i.material.opacity=l?.72:1},dispose:()=>{t.dispose(),i.material.dispose()}}}function eg(n,e){let t=new Hi(16772567,e?1.83:2.62);t.position.set(-5.4,11,3.8);let i=new yr(13100543,9472678,e?1.36:2.02),s=new Hi(16764818,e?.65:2);s.position.set(1,3,-4),e&&(t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-10,right:10,bottom:-8,top:8,near:.01,far:32}),t.shadow.camera.updateProjectionMatrix(),t.shadow.normalBias=.018,t.shadow.bias=-2e-4),n.add(t,i,s)}var bh=class{constructor(e){this.canvas=e,this.renderer=new Ta({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ya,this.scene=new Vs,this.land=new Vs,this.land.background=new Ve(731180),eg(this.scene,!1),eg(this.land,!0),this.camera=new xs(-1,1,1,-1,.1,80),this.models={},this.actors=new Map,this.effects=new eh(this.scene),this.w=this.h=0,this.ground=new nh(this.scene),this.mobile=matchMedia("(pointer:coarse)").matches,this.economy=(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||6)<=3,this.quality="auto",this.scale=1,this.smoothing=16,this.samples=0,this.nextTune=0,this.glow=cM(),this.elapsed=0,this.ready=!1,this.canvas.addEventListener("webglcontextlost",()=>{this.cache=null,this.scene.background=null,this.w=0}),this.canvas.addEventListener("webglcontextrestored",()=>{this.w=0})}async load(){let e=await Promise.all([Ed(PACK.actors),Ed(PACK.world)]);for(let l of e){l.traverse(c=>{c.isMesh&&(c.receiveShadow=c.castShadow=!0)});for(let c of l.children)this.models[c.name]=c}(this.mobile||this.economy)&&this.land.children[0].shadow.mapSize.set(1024,1024);let t=s0(this.land,this.models);this.banks=r0(this.scene,t,this.glow),this.banners=[],this.fabrics=[new Map,new Map];let i=[0,1].map(l=>this.fabric(l));for(let l of[-1,1])for(let c of[-1,1]){let u=l*3.43,h=c*2.35,d=new Ot({color:14593623}),f=new st(new Vi(.023,.037,1.61,8),d);f.position.set(u,.34,h);let g=new st(oM,d);g.scale.set(.73,.055,.055),g.position.set(u+l*.29,1.012,h);let _=new st(Q0,d);_.scale.set(.087,.15,.087),_.position.set(u,1.147,h),this.land.add(f,_,g);let m=new st(new hn(.56,.909,13,16),new Ot({map:i[c<0?1:0],side:Ct,transparent:!0,alphaTest:.14,roughness:.86}));m.position.set(u+l*.308,.57,h+.02),m.userData.side=c<0?1:0,this.banners.push(m),this.scene.add(m)}this.climate=w0(this.land),this.veil=S0(this.scene);let s=new vr(.529,.554,6,1,$n/6),r=new mr(.535,6,$n/6);this.spots=new Nt(s,tg(rM[0],.3),20);let a=new it().makeRotationX(-$n/2);for(let l=0;l<20;l++)this.spots.setMatrixAt(l,a.setPosition(sn[l+20][0],.011,sn[l+20][1]));this.scene.add(this.spots),this.hover=Wo(r,Yd,1,.014,.33),this.focus=Wo(s,Yd,1,.02),this.rune=Wo(s,16105821,.82,.018,.89),this.core=Wo(new vr(.075,.15,4),16769430,1,.02),this.mark=Wo(new vr(.19,.28,4),16737107,1,.025),this.scene.add(this.hover,this.focus,this.rune,this.core,this.mark),this.motes=[];let o=new Nt(Q0,new cn({color:16769682,transparent:!0,opacity:.81}),132);for(let l=0;l<o.count;l++){let c=l%3,u=t[Math.floor(l/3)%t.length],h=c?(3.46+Math.random()*5.4)*(l%2?1:-1):u.x,d=c?Math.random()*10-5:u.z;this.motes.push({x:h,z:d,phase:Math.random()*sM,small:c}),o.setColorAt(l,new Ve(c?16768665:u.color))}o.frustumCulled=!1,this.sparks=o,this.scene.add(o),this.dust=new At,this.ready=!0}fabric(e,t){let i=this.fabrics[e],s=t||"base";if(i.has(s))return i.get(s);let r=_h(s);return i.has(r.id)||i.set(r.id,uM(e,r.id==="base"?null:r)),i.get(r.id)}qualityMode(e){this.quality!==e&&(this.quality=e,this.w=0,this.scale=1,this.samples=0)}tune(e,t){if(this.quality!=="auto"||e<=0||e>150||t<this.nextTune||(this.smoothing=this.smoothing*.92+e*.08,++this.samples<85))return;let i=this.smoothing>27?Math.max(.7,this.scale-.15):this.smoothing<18?Math.min(1,this.scale+.075):this.scale;Math.abs(this.scale-i)>.01&&(this.scale=i,this.w=0,this.nextTune=t+6500,this.samples=0)}resize(){let e=this.canvas.getBoundingClientRect();this.rect=e;let t=e.width,i=e.height;if(!t||!i)return!1;if(this.w===t&&this.h===i)return!0;this.w=t,this.h=i;let s=t/i,r=(s>1.3?50:53)*$n/180;this.depthScale=Math.sin(r);let a=Math.max(7.5*this.depthScale+.79,6.17/s),o=this.camera,l=-.17;o.position.set(0,22*Math.sin(r),22*Math.cos(r)+l),o.lookAt(0,0,l),o.left=-a*s/2,o.right=a*s/2,o.top=a/2,o.bottom=-a/2,this.px=i/a,o.clearViewOffset(),o.updateMatrixWorld();let c=this.quality==="low"||this.quality==="auto"&&this.economy,u=c?1:this.quality==="high"?2.4:this.mobile?2:1.88,h=Math.min(u,Math.max(this.quality==="high"?1.66:1.29,window.devicePixelRatio||1),2160/t,1780/i)*this.scale;return this.renderer.setPixelRatio(h),this.renderer.setSize(t,i,!1),this.cache?.dispose(),this.cache=new hi(Math.floor(t*h),Math.floor(i*h),{samples:c?0:4}),this.renderer.setRenderTarget(this.cache),this.renderer.render(this.land,o),this.renderer.setRenderTarget(null),this.scene.background=this.cache.texture,!0}project(e){if(!sn[e])return{x:-1,y:-1};!this.w&&this.ready&&this.resize();let[t,i]=sn[e],s=this.canvas.getBoundingClientRect();return vi.set(t,0,i).project(this.camera),{x:s.left+(1+vi.x)*s.width*.5,y:s.top+(1-vi.y)*s.height*.5}}hitUnit(e,t){let i=this.canvas.getBoundingClientRect();if(!this.ready||!i.height||!i.width)return;let s=1,r;for(let[a,o]of this.actors){if(o.dying)continue;vi.copy(o.node.position),vi.y+=o.height*.47,vi.project(this.camera);let l=(e-i.left-(1+vi.x)*i.width*.5)/(this.px*.43),c=(t-i.top-(1-vi.y)*i.height*.5)/(this.px*.5),u=l*l+c*c;u<s&&(s=u,r=a)}return r}pick(e,t,i=!1){let s=this.canvas.getBoundingClientRect();if(!this.ready||!s.width||!s.height||e<s.left||t<s.top||e>s.right||t>s.bottom||((this.w!==s.width||this.h!==s.height)&&this.resize(),K0.setFromCamera({x:(e-s.left)*2/s.width-1,y:1-(t-s.top)*2/s.height},this.camera),!K0.ray.intersectPlane(aM,vi)))return-1;let r=vi.x,a=vi.z,o=-1,l=1/0;for(let c=0;c<sn.length;c++){let[u,h]=sn[c],d=(u-r)**2+(h-a)**2;d<l&&(o=c,l=d)}if(!i&&l>.043){let c=1;for(let u of this.actors.values()){if(u.index<0||u.dying||u.side)continue;let[h,d]=sn[u.index],f=a-d,g=((r-h)/.307)**2+((f+.358)/.413)**2;g<c&&(o=u.index,l=0,c=g)}}return l<.33334?o:-1}createUnit(e,t,i){let s=(this.models[e.model]||this.models.troop0).clone();s.position.set(0,0,0),s.scale.setScalar(1);let r=new Vn().setFromObject(s),a=r.getSize(new Jd),o=/^tower|reikorn/.test(s.name),l=Math.min(1.119/a.y,1.279/a.x,1.146/a.z);s.scale.setScalar(l),s.userData.scale=l;let c=new Cn,u=new Cn;c.position.set(t,0,i);let h=dM(),d=d0(s,u),f=new st(lM,l0());f.scale.set(.509,.59,.509),f.position.y=.43;let g=o?.01:Math.max(-.008,-r.min.y*l);u.position.y=g,u.add(s),c.add(f,u,h.o),this.scene.add(c);let _={node:c,figure:u,body:s,skin:d,ward:f,title:h,tower:o,floor:g,card:e.card,height:a.y*l,side:e.side,index:-1,age:0,distance:0,death:0,dying:!1,hurt:0,attack:null,mode:"",key:e.model,star:e.star||1};return this.actors.set(e.uid,_),_}confirm(e,t){if(!(!e||!t))for(let i=20;i<40;i++){let s=e.field[i],r=t.field[i];if(!(s?.uid<0&&r?.uid>0&&s.card===r.card))continue;let a=this.actors.get(s.uid);!a||a.side!==0||this.actors.has(r.uid)||(this.actors.delete(s.uid),this.actors.set(r.uid,a))}}drop(e,t){this.actors.delete(e),this.scene.remove(t.node),t.ward.material.dispose(),t.skin.dispose(),t.title.dispose()}show(e,t,i,s,r){let[a,o]=qi(e.x,e.y),l=this.actors.get(e.uid);l&&(e.model!==l.key||l.side!==e.side||l.dying)&&(this.drop(e.uid,l),l=null);let c=!l;l||(l=this.createUnit(e,a,o));let{node:u,body:h,figure:d,ward:f,title:g,tower:_}=l,m=e.side===1&&i==="deploy",p=(e.star||1)>l.star;c&&!this.reduced&&Le[e.card]?.cost===5&&(this.effects.push({type:"legend",x:e.x,y:e.y,card:e.card}),l.entrance=.44),p&&(this.effects.push({type:"upgrade",x:e.x,y:e.y}),l.age=0),!c&&i==="deploy"&&l.gear!==e.gear&&e.gear!=null&&this.effects.push({type:"equip",x:e.x,y:e.y}),l.gear=e.gear,l.star=e.star||1,l.age+=s;let w=u.position.x,M=u.position.z,T=Math.hypot(a-w,o-M);i==="fight"&&T<.57&&!l.jump&&(l.distance+=T);let E=i==="fight"&&T>1e-4&&T<.57&&!l.jump;l.speed=(l.speed||0)+(+E-(l.speed||0))*(1-Math.exp(-s*17));let b=t.get(e.target),C=this.actions?.get(e.uid),A=e.side===1?-.215:i==="deploy"&&!_?.41:$n+.19;if(i==="fight")if(b||C?.aimX!=null){let[he,fe]=C?.aimX!=null?qi(C.aimX,C.aimY):qi(b.x,b.y);A=Math.atan2(he-a,fe-o)}else!c&&e.action==="move"&&l.distance>.001&&Math.hypot(a-w,o-M)>1e-4?A=Math.atan2(a-w,o-M):!c&&this.phase==="fight"&&(A=l.facing??A);u.position.set(a,0,o);let v=this.jumps?.get(e.uid);if(v&&(l.jump={from:qi(v.x,v.y),age:0}),l.jump&&i==="fight"){let he=Ts((l.jump.age+=s)/.28);u.position.x+=(l.jump.from[0]-a)*(1-he),u.position.z+=(l.jump.from[1]-o)*(1-he),he===1&&(l.jump=null)}else l.jump=null;l.index=i==="deploy"?Math.round(e.y)*5+Math.round(e.x):-1,l.facing=A;let x=A-d.rotation.y;d.rotation.y=_?0:c?A:d.rotation.y+Math.atan2(Math.sin(x),Math.cos(x))*(1-Math.exp(-s*21)),this.actions?l.attack=C||null:i==="deploy"?l.attack=null:(e.action==="hit"||e.action==="cast")&&l.mode!==e.action&&(l.attack={age:0,contact:.2,duration:.51,flip:1,cast:e.action==="cast"}),(e.action==="hurt"&&l.mode!=="hurt"||e.hp<l.hp)&&(l.hurt=.147),!this.actions&&l.attack&&(l.attack.age+=s)>=l.attack.duration&&(l.attack=null),l.hurt=Math.max(0,l.hurt-s),l.mode=e.action,l.hp=e.hp;let S=m?"preview":e.veil?"veil":l.hurt>.079?"hit":e.stun?"stun":l.attack?.cast&&l.attack.age<l.attack.contact?"cast":"",R={level:l.star,stun:!!e.stun,speed:l.speed,distance:l.distance,angle:A,attack:l.attack,calm:this.reduced,preview:i==="deploy"},D=r+u.id%337*.136;rh(h,R,D,s,l.hurt*6.7);let U=l.age<.33&&!this.reduced?Math.sin(l.age/.33*$n):0;l.entrance&&(l.entrance=this.reduced?0:Math.max(0,l.entrance-s));let F=l.jump?1.04*Math.sin($n*l.jump.age/.28):l.entrance?.51*(l.entrance/.44)**2:.112*U;l.skin.set(S,l.star,e.card>=0?this.styles[e.side]?.skin:void 0),d.position.y=l.floor+F,d.scale.setScalar(.966+.048*(l.star-1)+U*.076),this.ground.add(u.position.x,u.position.z,e.side,F,m,l.star,l),f.visible=e.shield>0||e.blocks>0,f.material.uniforms.pulse.value=this.reduced?0:r,g.o.position.set(0,Math.min(1.27,l.height*d.scale.y+.125)+F,-.115);let B=Ts(34/this.px,.688,.922);g.o.scale.set(B,B*.375,1);let W=(vi.copy(u.position).add(g.o.position).project(this.camera).y-1)*this.camera.top+B*.1875;W>0&&(g.o.position.z+=W/this.depthScale),g.update(e,m)}sync(e,t,i,s){let r=new Map(e.filter(a=>a.hp>0&&a.action!=="dead"&&Number.isFinite(a.x)&&Number.isFinite(a.y)).map(a=>[a.uid,a]));for(let[a,o]of this.actors)if(!r.has(a)){if(t!=="fight"||(o.death+=this.playDelta??i)>.44){this.drop(a,o);continue}o.dying||(o.departY=o.figure.position.y),o.dying=!0,o.title.o.visible=o.ward.visible=!1;let l=o.death/.44;o.skin.depart(l,o.side,this.reduced),this.reduced||(o.figure.rotation.x=-.113*Math.sin(Math.min(1,l*2.7)*$n),o.figure.position.y=o.departY+.112*l*l)}for(let a of r.values())this.show(a,r,t,i,s)}ambience(e){this.banks(e,this.depthScale,!this.sparks.visible||!e,this.weather);for(let[t,i]of this.banners.entries()){let s=i.geometry.attributes.position;for(let r=0;r<s.count;r++){let a=.4545-s.getY(r),o=s.getX(r),l=2.91*e-5.3*a+7.61*o+t;s.setZ(r,.019+a*(.276+Math.sin(l)*.122+Math.cos(l*1.67)*.034))}s.needsUpdate=!0,i.geometry.computeVertexNormals()}this.sparks.visible&&(this.motes.forEach(({x:t,z:i,phase:s,small:r},a)=>{let o=e*.6+s,l=(e*.69+s)%1,c=r?.43:.11,u=r?.013+.01*Math.sin(o*5.2):.026*(1-l);this.dust.position.set(t+c*Math.sin(2.1*o),r?.39+.5*Math.sin(o):.68+.74*l,i+Math.cos(o)*c),this.dust.rotation.set(o,s,o),this.dust.scale.set(u,u*1.45,u),this.dust.updateMatrix(),this.sparks.setMatrixAt(a,this.dust.matrix)}),this.sparks.instanceMatrix.needsUpdate=!0)}impact(e,t,i){if(!this.reduced&&t!=null){let o=e.find(l=>l.type==="death"&&l.uid===t);if(o){let[l,c]=qi(o.x,o.y);this.finale={x:l,z:c,age:0},this.effects.push({...o,type:"finale",delay:0})}}else this.finale=null;let s=this.camera,r=this.cache.texture,a=this.finale;if(a&&(a.age+=i)<.63){let o=a.age/.63,l=Math.sin($n*Math.sqrt(o))**2,c=1-.31*l,u=Ts(.5+a.x/(2*s.right)),h=Ts(.5+(.29-(a.z+.17)*this.depthScale)/(2*s.top)),d=(1-c)*u,f=(1-c)*(1-h);s.setViewOffset(1,1,d,f,c,c),r.repeat.set(c,c),r.offset.set(d,1-f-c),this.scene.backgroundIntensity=1-l*.44}else(s.view?.enabled||this.scene.backgroundIntensity!==1)&&(this.finale=null,s.clearViewOffset(),r.repeat.set(1,1),r.offset.set(0,0),this.scene.backgroundIntensity=1)}render({units:e=[],fx:t=[],actions:i,playDelta:s,phase:r="deploy",selected:a=-1,hover:o=-1,tile:l=null,mark:c=null,dragging:u=!1,dt:h=.016,weather:d="snow",styles:f=[],finishUid:g}={}){if(!this.ready||(this.weather!==d&&(this.weather=d,this.climate(d),this.w=0,this.canvas.dataset.weather=d),!this.resize()))return;this.styles=f;for(let w of this.banners){let M=w.userData.side;w.material.map=this.fabric(M,f[M]?.banner)}h=Ts(h,0,.098);let _=this.elapsed+=h,m=this.reduced||this.quality==="low"||this.quality==="auto"&&this.scale<.77;this.sparks.visible=!m,this.veil(d,_,this.camera,m||this.economy&&this.quality!=="high"),(!m||!this.ambienceTime||_-this.ambienceTime>.105)&&(this.ambienceTime=_,this.ambience(this.reduced?0:_));let p=r==="deploy";if(this.spots.visible=p,this.spots.material.opacity=u?.78+.135*Math.sin(_*5):.305,this.hover.visible=p&&!!sn[o],this.focus.visible=p&&!!sn[a],this.hover.visible){let[w,M]=sn[o];this.hover.position.set(w,.014,M),this.hover.material.color.setHex(o>=20?Yd:16741200)}if(this.focus.visible){let[w,M]=sn[a];this.focus.position.set(w,.034,M),this.focus.material.opacity=.83+.17*Math.sin(_*6)}if(this.mark.visible=p&&!!sn[c],this.mark.visible){let[w,M]=sn[c];this.mark.position.set(w,.032,M),this.mark.rotation.z=-_*.8,this.mark.scale.setScalar(1+.15*Math.sin(_*5))}if(this.rune.visible=this.core.visible=!!sn[l],this.rune.visible){let[w,M]=sn[l];this.rune.position.set(w,.023,M),this.core.position.set(w,.025,M),this.rune.scale.setScalar(.81+.048*Math.cos(_*3)),this.core.rotation.z=_}this.phase!==r&&this.effects.clear(),this.impact(t,g,h),this.actions=i,this.playDelta=s,this.jumps=new Map;for(let w of t)w.type==="jump"&&this.jumps.set(w.uid,w),this.effects.push(w);this.ground.begin(this.reduced?0:_),this.sync(e,r,h,_),this.ground.finish(),this.effects.tick(s??h,this.depthScale,this.px,this.reduced,this.actors),this.phase=r,this.renderer.render(this.scene,this.camera)}};var ng=["blade","arrow","blade","blade","bolt","cleave","cleave","spell","vial","cleave","cleave","shock","blade","mortar","ice","cleave","cleave","blade","ray","cleave","spell","cleave","mortar","shock","vial","cleave","cleave","cleave","ray"],ig=["fire","mortar","shock","bolt","buy","spell"],Kd=["blade","ice","arrow","heal","cleave","aura","bolt","shield","spell","mortar","fire"];function Mh(n){return n.leader!=null?Kd[n.leader]||"blade":n.building>=0&&n.building!=null?ig[n.building]||"spell":ng[n.card]||"blade"}var fM=["shield","arrow","veil","edge","bolt","vial","heavy","blast","vial","cleave","shield","thunder","ice","fire","ice","steel","shatter","aura","heal","heavy","spell","thunder","mortar","shock","vial","roots","chime","steel","heal"];function sg(n){switch(n){case"mortar":return"blast";case"fire":return"ember";case"bolt":case"arrow":return"stick";case"cleave":return"heavy";case"blade":return"steel";case"vial":case"ice":return"glass";case"shock":return"crackle";case"spell":return"aura";default:return"hit"}}function pM(n){return fM[n.card]||"aura"}function rg(n,e){return n?.leader?Kd[n.i]:n?.tower?ig[n.i]:n?ng[n.i]:Kd[e]}var mM={movement:["veil"],swish:["blade","cleave"],launch:["arrow","bolt","mortar","fire","vial","spell","shock","ice","ray"],contact:["hit","edge","steel","heavy","stick","glass","ember","crackle"],magic:["aura","heal","shield","chime"],power:["blast","thunder","shatter","roots"],down:["fall"]},jd=Object.fromEntries(Object.entries(mM).flatMap(([n,e])=>e.map(t=>[t,n]))),gM={movement:.32,swish:.2,launch:.15,contact:.12,magic:.32,power:.31,down:.38},vM={blade:.41,cleave:.49,arrow:.64,bolt:.58,mortar:.64,fire:.5,shock:.48,ice:.43,vial:.5,spell:.49,hit:.51,edge:.49,steel:.47,heavy:.57,stick:.48,shield:.55,shatter:.48,blast:.58,thunder:.54,aura:.46,heal:.38,veil:.46,fall:.51,glass:.54,ember:.54,crackle:.49,ray:.44,roots:.62,chime:.53},wh=class{constructor(e){this.emit=e,this.reset()}reset(){this.last={},this.budget=3,this.time=-1,this.cycle=0}perform(e,t){if(!e.length||(this.budget=Math.min(3,this.budget+(t-this.time)*7),this.time=t,this.budget<1))return;let i=[];for(let r of e){if(r.delay>.16)continue;let a,o;switch(r.type){case"jump":a="veil",o=4;break;case"slash":a=Mh(r),o=3;break;case"shot":a=Mh(r),o=a==="mortar"?7:5;break;case"cast":a=pM(r),o=6;break;case"heal":a="heal",o=r.amount>=45?5:1;break;case"shield":a="shield",o=5;break;case"death":a=r.card===16||r.card===-2?"shatter":"fall",o=8;break;case"hit":{a=r.contact||"hit";let l=this.cycle++;a==="steel"&&l%3===1&&(a="edge"),a==="heavy"&&l%3===2&&(a="hit"),a==="blast"&&t-(this.last.blast??-2)<.91&&(a="ember"),o=(jd[a]==="power"?7:r.contact?4:1)+Math.min(1.5,(r.amount||0)/180);break}default:continue}jd[a]&&i.push({sound:a,priority:o,x:r.x})}i.sort((r,a)=>a.priority-r.priority);let s=0;for(let{sound:r,priority:a,x:o}of i){let l=jd[r],c=r==="heal"?1.08:r==="shield"?.53:.24;if(t-(this.last[l]??-10)<gM[l]||t-(this.last[r]??-10)<c||t-(this.last.any??-10)<.046&&s===0&&a<6)continue;if(this.budget<1||s>=2)break;if(this.budget<1.48&&a<4)continue;let u=(s?.75:a<2?.56:1)*.62;this.emit(r,vM[r]*u,(o-2)*.215,a)&&(this.last[l]=this.last[r]=this.last.any=t,this.budget-=1,s++)}}};var Qd=new WeakMap,lg=(n,e,t)=>Math.max(e,Math.min(n,t)),xM=n=>[7,8,13,22].includes(n.card)||n.building===1;function ag(n){return!n||n.type!=="shot"||n.tx==null?0:n.building===2||n.card===11||n.card===23?.038:lg(.042*Math.hypot(n.tx-n.x,n.ty-n.y)+(xM(n)?.096:.032),.078,.293)}var og=new Set([5,6,9,10,15,16,19,21,22,25,26,27]);function yM(n){let e=new Map,t=new Map,i=[],s=n.map(()=>({clips:[],trails:[]}));for(let{fx:r,units:a,t:o}of n){let l=new Map;for(let u of r){if(u.type!=="shot"&&u.type!=="slash"&&u.type!=="cast")continue;let h=a.find(d=>d.uid===u.uid);!h||u.type==="cast"&&h.action!=="cast"||(l.has(h)||l.set(h,[]),l.get(h).push(u))}for(let[u,h]of l){let d=e.get(u.uid)||[],f=d.at(-1),g=h.find(b=>b.tx!=null);if(!g&&f?.cast&&o-f.impact<.29)continue;let _=u.action==="cast",m=a.find(b=>b.uid===u.target),p=Math.min(ag(g),.59*(o-(f?.impact??0))),w=(_?.294:og.has(u.card)?.254:.189)+(g?.type==="shot"?.045:0),M=o-p,T=Math.max(0,M-w,(f?.release??-.11)+.093,o-.46);if(T>=M-.032)continue;f&&(f.to=Math.min(f.to,T));let E={uid:u.uid,from:T,release:M,impact:o,to:M+(_?.417:og.has(u.card)?.349:.268),aimX:g?.tx??m?.x,aimY:g?.ty??m?.y,cast:_,flip:d.length%2?-1:1,flight:p};for(let b of h)t.set(b,E);d.push(E),e.set(u.uid,d)}let c=new Map;for(let u of r){let h=t.get(u),d=u.type==="shot",f=u.type==="slash";(d||f)&&u.tx!=null&&c.set(u.tx+","+u.ty,sg(Mh(u)));let g=u.type==="hit"?c.get(u.x+","+u.y):void 0,_=d?h?.flight??Math.min(o,ag(u)):f?.071:0,m=Math.max(0,o-_);i.push({...u,start:m,span:_,flip:h?.flip??1,...g?{contact:g}:{}})}}for(let r of e.values())for(let a of r)for(let o=Math.floor(a.from*10);o<s.length&&o<=Math.floor(a.to*10);o++)s[o].clips.push(a);for(let r of i)s[Math.min(s.length-1,Math.floor(r.start*10))].trails.push(r);for(let r of s)r.trails.sort((a,o)=>a.start-o.start);return s}function cg(n,e,t,i=!1){Qd.has(n)||Qd.set(n,yM(n));let s=Qd.get(n),r=lg(Math.floor(e*10),0,s.length-1),a=new Map,o=[];for(let l of s[r].clips){if(e<l.from||e>=l.to)continue;let c=l.aimX!=null&&l.aimY!=null;a.set(l.uid,{age:e-l.from,contact:l.release-l.from,duration:l.to-l.from,cast:l.cast,flip:l.flip,aimX:c&&i?4-l.aimX:l.aimX,aimY:c&&i?7-l.aimY:l.aimY})}for(let l=Math.max(r-4,0,Math.floor(t*10));l<=r;l++)for(let c of s[l].trails)c.start>t&&c.start<=e&&o.push({...c,delay:e-c.start});return{actions:a,events:o}}var{min:_M,max:ef,sin:za,cos:tf,PI:rf}=Math,bM=2*rf,As=new At,$t=new G,nf=new G,MM={troop1:{card:1},hero0:{card:1},enemy3:{card:4},troop3:{card:8,arc:.28},boss5:{card:14},enemy12:{card:13,arc:.41},tower1_1:{building:1,arc:.469},tower3_1:{building:3}},wM={hero0:6478586,hero1:5434106,hero2:16756279,hero3:7339995,hero4:16767857,hero5:16740647,troop0:9432063,troop1:6291376,troop2:12687103,troop3:10092374,troop4:16768911,enemy7:16776332,enemy8:9038591,enemy10:15162879,enemy11:11141004,golem:6619096,boss0:11987813,boss1:8384511,boss4:16768597,boss5:9100543,boss6:5569747,boss8:16747208,boss9:7196415,boss10:7667662,wardstone:4190207,tower5_3:11557886,tower3_1:6815682,reikorn:4259028},sf={transparent:!0,blending:un,depthWrite:!1,side:Ct};function SM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,"#fff"],[.047,"#fff9"],[.137,"#fff6"],[.36,"#fff2"],[1,"#fff0"]])t.addColorStop(i,s);e.fillStyle=t,e.fillRect(0,0,128,128),e.translate(64,64);for(let i=0;i<4;i++)e.rotate(rf/2),e.fillStyle="#fffb",e.beginPath(),e.moveTo(-2,0),e.lineTo(0,i%2?34:53),e.lineTo(2,0),e.fill();return new _n(n)}function TM(){let n=new Et,e=[],t=new pt(new Float32Array(16*3*3),3).setUsage(pi),i=[];for(let a=0;a<16;a++)for(let o=0;o<3;o++){let l=a*3+o;i.push(a/15,o/2),o<2&&a<15&&e.push(l,l+1,l+3,l+1,l+4,l+3)}n.setAttribute("position",t),n.setIndex(e),n.setAttribute("uv",new rt(i,2));let s=new It({...sf,uniforms:{shade:{value:new Ve},alpha:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 shade;uniform float alpha;
 void main(){
   float d=1.-v.y;
   float hot=exp(-92.*abs(d-.037));
   float a=pow(v.x,.81)*v.y*v.y*alpha;
   gl_FragColor=vec4(shade+vec3(.86,.95,1.)*hot,a*(.55+hot));
   #include <colorspace_fragment>
 }`});s.forceSinglePass=!0;let r=new st(n,s);return r.frustumCulled=!1,r.renderOrder=9,r}var hg={hero2:.965,hero5:.536,hero1:.73,hero3:.72,troop0:.96,troop2:.73,troop4:.73,troop3:.161,enemy0:.481,enemy1:.481,enemy2:.957,enemy4:.72,enemy9:.47,enemy11:.72,enemy13:.936,boss10:.421};function AM(n,e,t){let i=e.blade||(t?e.handL:e.handR),s=Math.abs(e.armR.userData.rest.x)/.245;$t.set(0,hg[n.name]*s,0),nf.set(0,.15*s,0),i.localToWorld($t),i.localToWorld(nf)}var Sh=class{constructor(e){this.base=new Cn,this.tex=SM(),this.spark=new pr(new Hs({...sf,map:this.tex})),this.spark.renderOrder=12,this.base.add(this.spark),this.strip=TM(),this.base.add(this.strip),this.debris=new Nt(new ui(1),new cn(sf),28),this.debris.frustumCulled=!1,this.debris.renderOrder=10,this.base.add(this.debris),this.ordnance=new Ea(this.base),this.muzzle=new G,this.charge=new Mo(16760661,0,2.4,1.6),e.add(this.base,this.charge),this.samples=Array.from({length:16},()=>({end:new G,start:new G})),this.base.visible=!1,this.length=0}reset(e){this.length=0,this.tint=wM[e]||16749878,this.strip.material.uniforms.shade.value.setHex(this.tint),this.spark.material.color.setHex(this.tint),this.charge.color.setHex(this.tint),this.debris.material.color.setHex(this.tint)}flight(e,t,i,s){let r=this.ordnance;if(r.start(),s&&t&&t.age>=t.contact&&i<.646){this.fired!==t&&(this.fired=t,this.muzzle.copy($t),this.yaw=e.rotation.y);let{x:a,y:o,z:l}=this.muzzle,c=za(this.yaw),u=tf(this.yaw),h=i/.646,d=h*2.85,f=s.arc||.055,g=Math.max(.15,o-.32),_=o+4*f*h*(1-h)-g*h*h,m=(1-Po.smoothstep(h,.74,1))*(s.card===1||s.card===4?1.27:1.04);r.put({...s,displayScale:m,seed:.3},a+c*d,_,l+u*d,c,(4*f*(1-2*h)-2*g*h)/2.85,u,h)}r.finish()}draw(e,t,i,s){let{base:r,spark:a,strip:o,debris:l,charge:c}=this;if(c.intensity=0,r.visible=!s,s)return;let u=sh(e),h=!!hg[e.name],{age:d=0,contact:f=1,duration:g=2,flip:_=1}=i||{},m=d/f,p=ef(0,(d-f)/(g-f)),w=za(rf*Math.sqrt(p)),M=ef(0,1-Math.abs(1-m)*2.34),T=M**2,E=e.userData.height,b=e.name,C=u.body?.userData.rest.y/.7;if(h)AM(e,u,e.name==="enemy1"&&_<0);else if(u.barrel)$t.set(-.361*C,1.086*C,-.106*C),u.barrel.localToWorld($t);else if(b==="tower1_1"||b==="tower3_1")$t.set(0,C*(b==="tower1_1"?1.056:.421),C*(b==="tower1_1"?.477:.88)),u.head.localToWorld($t);else if(u.fistR){let v=_<0&&b!=="boss7"?u.fistL:u.fistR;$t.set(0,-.394*C,.394*C),v.localToWorld($t)}else if(u.jaw||b==="boss3"||b==="boss5")$t.set(0,b==="boss5"?.195*C:0,(b==="boss3"?1.094:b==="boss5"?.791:.57)*C),u.head.localToWorld($t);else if(b==="boss2"||b==="boss8"||b==="boss6"){let v=b==="boss2"?_<0?u.clawR:u.clawL:u.armR;b==="boss2"&&$t.set((_===1?-.204:.204)*C,.463*C,.117*C),b==="boss8"&&$t.set(-.476*C,.6*C,.309*C),b==="boss6"&&$t.set(-.568*C,.455*C,.56*C),v.localToWorld($t)}else{let v=u.handL||u.spindle||u.head||u.body;$t.set(0,0,0),v.localToWorld($t),u.handL||($t.y=E*.693)}this.flight(e,i,p,MM[b]);let A=h&&["hero1","hero2","hero3","troop0","troop2","troop4","enemy4","enemy11"].includes(e.name);if(a.visible=!!i||A,a.position.copy($t),a.position.z+=.046,a.scale.setScalar(.235+.076*za(t*3.31)+.831*T),a.material.opacity=A?.31+.26*za(t*2.71)**6+T:M,a.material.rotation=.215*t,c.position.copy($t),c.position.z+=.169,c.intensity=T*.345+(A?.019:0),o.visible=!!i&&h&&m>.34&&p<.41,o.visible){(this.last!==i||this.length&&Math.abs(d-this.samples[0].when)>.115)&&(this.length=0),this.last=i;let v=this.samples,x=v.pop();for(v.unshift(x),x.end.copy($t),x.start.copy(nf),x.when=d,this.length=Math.min(16,this.length+1);this.length>1&&d-v[this.length-1].when>.15;)this.length--;let S=o.geometry.attributes.position;for(let D=0;D<16;D++){let U=v[Math.min(D,this.length-1)],F=(15-D)*3;S.setXYZ(F,U.start.x,U.start.y,U.start.z),As.position.lerpVectors(U.start,U.end,.68),S.setXYZ(F+1,As.position.x,As.position.y,As.position.z),S.setXYZ(F+2,U.end.x,U.end.y,U.end.z)}o.material.uniforms.alpha.value=ef(0,1-p*2.44)*_M(1,(m-.34)*2);let R=o.geometry.attributes.uv;for(let D=0;D<16;D++){let U=D>=this.length-1?0:Math.max(0,1-(d-v[D].when)/.15);for(let F=0;F<3;F++)R.setX((15-D)*3+F,U)}R.needsUpdate=!0,S.needsUpdate=!0}else this.length=0;if(l.visible=w>.01,l.visible){l.material.opacity=(1-p)**1.54;for(let v=0;v<l.count;v++){let x=v*bM*.382+_*p,S=.369+(.76+.103*(v%4))*Math.sqrt(p);As.position.set(S*tf(x),.04+w*(.26+.188*(v%6)),S*za(x));let R=.009+.003*(v%5);As.scale.set(R,.027+w*.06,R),As.rotation.set(-p*1.72*za(x),x,-w*.74*tf(x)),As.updateMatrix(),l.setMatrixAt(v,As.matrix)}l.instanceMatrix.needsUpdate=!0}}};var $o=Math.PI*2;function EM(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d");e.translate(512,512);let t=(a,o,l)=>{e.beginPath(),e.arc(0,0,a,0,$o),e.strokeStyle=l,e.lineWidth=o,e.stroke()},i=(a,o,l=0)=>{e.beginPath();for(let[c,u]of a)e.lineTo(c,u);e.closePath(),l?(e.strokeStyle=o,e.lineWidth=l,e.stroke()):(e.fillStyle=o,e.fill())},s=e.createRadialGradient(0,0,10,0,0,512);["#091931","#19344a","#246473","#11283d","#041521"].forEach((a,o)=>s.addColorStop([0,.58,.8,.86,1][o],a)),e.fillStyle=s,e.fillRect(-512,-512,1024,1024);for(let[a,o,l]of[[497,9,"#ffd994"],[472,3,"#b78140"],[411,4,"#b47a39"],[401,4,"#81feed"],[374,3,"#69b2bd"],[351,2,"#95baa5"],[236,4,"#31516a"]])t(a,o,l);for(let a=0;a<64;a++)e.rotate($o/64),i([[-2,-483],[2,-483],[2,-477],[-2,-477]],"#fff1c0"),!(a%2)&&(a%8?(i([[0,-466],[14,-442],[0,-421],[-14,-442]],a%4?"#c6a775":"#fdd891",4),i([[0,-453],[6,-442],[0,-431],[-6,-442]],a%4?"#ffc556":"#8cfff0")):(i([[0,-482],[28,-438],[0,-364],[-28,-438]],"#f4c26a"),i([[0,-470],[19,-438],[0,-390],[-19,-438]],"#131f2a"),i([[0,-459],[11,-438],[0,-415],[-11,-438]],"#8cfff0"),i([[0,-346],[50,-219],[0,-260],[-50,-219]],"#5da8a2",4)),a%4||i([[0,-331],[36,-225],[0,-179],[-36,-225]],"#3a7a86",3));let r=new _n(n);return r.colorSpace=Jt,r.anisotropy=4,r}function CM(){let n=[[.765,-.236,2504519],[.94,-.188,8933667],[.967,-.176,16766599],[.973,-.154,10052412],[.97,-.142,1189174],[.976,-.12,727856],[.975,-.077,2443866],[.971,-.065,14850114],[.997,-.053,16040817],[1,-.041,15117661],[.988,-.024,10248494],[.987,-.011,16768658],[.952,.006,13079895],[.919,.011,7553825],[.902,0,1585728]],e=[],t=[],i=[];for(let r=1;r<n.length;r++){let[a,o,l]=n[r],[c,u]=n[r-1],h=new Ve(l);for(let d=0;d<48;d++){let f=d*$o/48,g=(d+1)*$o/48,_=e.length/3;for(let[m,p,w]of[[f,c,u],[g,c,u],[g,a,o],[f,a,o]]){e.push(Math.sin(m)*p,w,Math.cos(m)*p);let M=.95+.064*Math.cos(d*1.72);t.push(h.r*M,h.g*M,h.b*M)}i.push(_,_+1,_+3,_+1,_+2,_+3)}}let s=new Et;return s.setAttribute("position",new rt(e,3)),s.setAttribute("color",new rt(t,3)),s.setIndex(i),s.computeVertexNormals(),new st(s,new Ot({vertexColors:!0,metalness:.22,roughness:.4}))}function RM(n){n.add(CM());let e=new st(new mr(.914,80),new Ot({map:EM(),roughness:.74,metalness:.14,emissive:137252}));e.position.y=.004,e.rotation.x=-Math.PI*.5,e.receiveShadow=!0,n.add(e);let t=new st(new _o(.971,.006,4,64),new cn({color:6810623}));t.rotation.x=Math.PI*.5,t.position.y=-.121,n.add(t);let i=new At,s=new Nt(new ui(1),new Ot({metalness:.19,roughness:.45}),48);for(let o=0;o<24;o++){let l=o*$o/24;i.position.set(.975*Math.sin(l),-.104,.975*Math.cos(l)),i.rotation.y=l,i.scale.set(o%3?.025:.074,o%3?.046:.095,.043),i.updateMatrix(),s.setMatrixAt(o,i.matrix),s.setColorAt(o,new Ve(o%3?14924656:16759113)),i.position.multiplyScalar(1.036),i.scale.multiplyScalar(o%3?.55:.62),i.updateMatrix(),s.setMatrixAt(24+o,i.matrix),s.setColorAt(24+o,new Ve(o%3?9685491:3727857))}n.add(s);let r=new Nt(new ui(1),new cn({transparent:!0,blending:un,depthWrite:!1}),56);for(let o=0;o<r.count;o++)r.setColorAt(o,new Ve(o%4===0?16767614:10154751));r.frustumCulled=!1,n.add(r);let a=new st(new Vi(1.03,.89,.82,48,1,!0),new It({side:Ct,blending:un,transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`varying vec2 v;
     void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v;uniform float time;
     void main(){
       float z=6.283185*v.x;
       float a=.68+.35*cos(10.*z+time+v.y*2.)+.15*cos(48.*z-time*1.1+v.y);
       a*=pow(1.-v.y,4.3)*.61;
       gl_FragColor=vec4(.08,.67,.86,a);
     }`}));return a.material.forceSinglePass=!0,a.position.y=.408,n.add(a),(o,l)=>{if(a.visible=r.visible=!l,!l){e.rotation.z=o*.046,a.material.uniforms.time.value=o;for(let c=0;c<r.count;c++){let u=(o*.27+c*.1387)%1,h=o*.25+c*2.398,d=.74+.14*Math.cos(c*3.73)+.136*Math.sin(h+u*4.3);i.position.set(d*Math.sin(h),.026+u*(.33+c%5*.21),d*Math.cos(h));let f=(.006+c%6*.0016)*Math.sin(u*Math.PI);i.scale.set(f,f*2.37,f),i.rotation.y=h,i.updateMatrix(),r.setMatrixAt(c,i.matrix)}r.instanceMatrix.needsUpdate=!0}}}var Th=class{constructor(e,t){this.canvas=e,this.models=t,this.cache={};let i=this.renderer=new Ta({canvas:e,alpha:!0,antialias:!0});i.shadowMap.enabled=!0,i.shadowMap.type=ya;let s=this.scene=new Vs;this.cam=new xs(-1,1,1,-1,.1,45),this.cam.position.set(0,2.4,7),this.cam.lookAt(0,.82,0);let r=new Hi(16772046,2.68),a=new Hi(16764544,4.3);r.position.set(-2.2,4,3),a.position.set(1,2,-3.3),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-2,right:2,top:2,bottom:-2}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.007;let o=new Hi(7593983,1.55);o.position.set(-2.5,.45,-1),s.add(r,a,o,new yr(14347007,9817831,1.33)),this.stage=RM(s),this.relic=new Sh(s),this.clock={value:0},this.enamel=u0(this.clock),this.spin=0,this.travel=0,this.march=0,this.zoom=0,e.addEventListener("pointerdown",l=>{e.setPointerCapture(l.pointerId),this.prev=l.clientX,this.drag=0}),e.addEventListener("pointermove",l=>{if(e.hasPointerCapture(l.pointerId)){let c=l.clientX-this.prev;this.spin+=c*.013,this.drag+=Math.abs(c),this.prev=l.clientX}}),e.addEventListener("pointerup",l=>{e.hasPointerCapture(l.pointerId)&&this.drag<7&&this.perform()})}perform(e=!1){this.flip=this.flip===1?-1:1,this.attack={age:0,contact:e?.63:.54,duration:e?1.38:1.21,cast:e,flip:this.flip}}setZoom(e){this.zoomed=!!e,e||(this.zoom=0)}change(e){if(e===this.hero?.name)return;this.hero&&this.scene.remove(this.hero);let t=this.cache[e];if(!t){t=this.models[e].clone(),t.position.set(0,0,0),t.scale.setScalar(1);let i=new Vn().setFromObject(t).getSize(new G);t.userData.scale=Math.min(1.88/i.y,2.1/Math.max(i.x,i.z)),t.scale.setScalar(t.userData.scale),t.userData.height=i.y*t.userData.scale,t.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.material=this.enamel)}),this.cache[e]=t}this.spin=0,this.scene.add(t),this.hero=t,this.arrival=.48,this.attack=null,this.flip=-1,this.march=0,this.relic.reset(e)}draw(e,t,i=!1,s="auto",r){this.quality!==s&&(this.quality=s,this.w=0),i&&(e=.7,this.arrival=0);let{clientWidth:a,clientHeight:o}=this.canvas;if(!a||!o||!this.hero)return;if(this.w!==a||this.h!==o){this.w=a,this.h=o,this.renderer.setPixelRatio(Math.min(s==="low"?1:s==="high"?2.5:2,Math.max(1.33,devicePixelRatio))),this.renderer.setSize(a,o,!1);let h=Math.max(2.62,2.38*o/a);Object.assign(this.cam,{left:-h*a/o/2,right:h*a/o/2,top:h/2,bottom:-h/2}),this.cam.updateProjectionMatrix()}if(this.arrival=Math.max(0,this.arrival-t),this.stage(e,i),this.clock.value=e,this.enamel.userData.appearance(this.studying?r:void 0,this.level||1),this.hero.rotation.y=this.spin-.32+.087*Math.sin(e*.72)-this.arrival**2*1.72,this.attack){let h=this.attack,d=h.age;h.age+=t,d<h.contact&&h.age>=h.contact&&this.onContact?.(),h.age>=h.duration&&(this.attack=null)}let l=this.attack;this.zoom+=((this.zoomed?1:0)-this.zoom)*(1-Math.exp(-t*13));let c=this.zoom;this.cam.zoom=(1+.61*c)/(1+(l?.105*Math.sin(Math.PI*l.age/l.duration)**2:0));let u=.82+c*(.691*this.hero.userData.height-.82);this.cam.position.y=u+1.58,this.cam.lookAt(0,u,0),this.cam.updateProjectionMatrix(),this.march+=((this.running?1:0)-this.march)*(1-Math.exp(-t*12)),this.travel+=t*this.march*.955,rh(this.hero,{level:this.level||1,showcase:!0,calm:i,attack:l,speed:this.march,distance:this.travel},e,t),this.relic.draw(this.hero,e,l,i||this.portrait),this.renderer.render(this.scene,this.cam)}};var af=n=>[n%5,Math.floor(n/5)],IM={snow:["#486b86","#88b7d1","#365877","#d5faff","#7794b0","#3d5d7e","#5288a0","#2c536f"],lava:["#401d26","#781f18","#1b1020","#ff9953","#803c30","#43222c","#5b3b40","#382d3a"],rain:["#213b52","#0b3443","#04101f","#67c9eb","#475877","#253752","#2d6477","#133d4c"],fog:["#342948","#483e66","#14162f","#e3c9ff","#675176","#3d3454","#47466b","#26314d"]},PM=["#ffcf77","#92eaff","#ffd45e","#df99ff"];function LM(n,e,t,i,s){let{w:r,cx:a,cy:o,weather:l}=e,c=l==="lava",u=l==="rain",h=l==="fog",d=f=>Math.abs(Math.sin(f*7145.9)*8274.18)%1;n.save();for(let f=0;f<(h?35:380);f++){let g=d(f)*i,_=d(f+417)*s,m=d(f+920),p=Math.max(Math.abs(g-a),Math.abs(_-o)*.8)>r*2.7;if(n.globalAlpha=(p?.89:.32)*(.25+.75*m),n.fillStyle=n.strokeStyle=t,n.beginPath(),h){let w=r*(.94+m*1.94);n.save(),n.translate(g,_),n.scale(1,.27);let M=n.createRadialGradient(0,0,0,0,0,w);M.addColorStop(0,t+"91"),M.addColorStop(1,t+"00"),n.fillStyle=M,n.arc(0,0,w,0,Math.PI*2),n.fill(),n.restore()}else u?(f%6===0?n.ellipse(g,_,r*m*.146,r*m*.067,0,0,Math.PI*2):(n.moveTo(g,_),n.lineTo(g-r*m*.054,_+r*m*.209)),n.stroke()):(n.ellipse(g,_,r*(.007+.017*m),r*(.007+.017*m)*(c?1.86:1),c?-.39:0,0,Math.PI*2),n.fill())}n.restore()}function DM(n,e,t){let i=n.bg,s=Math.min(1.75,devicePixelRatio||1);i.width=Math.ceil(s*e),i.height=Math.ceil(s*t);let r=i.getContext("2d");r.scale(s,s);let a=n.w,o=n.cx,l=n.cy,[c,u,h,d,f,g,_,m]=IM[n.weather],p=r.createRadialGradient(o,l,.3*a,o,l,4.8*a);p.addColorStop(0,c),p.addColorStop(.78,u),p.addColorStop(1,h),r.fillStyle=p,r.fillRect(0,0,e,t);for(let w=0;w<40;w++){let{x:M,y:T}=n.coord(...af(w));r.save(),r.translate(M,T),r.scale(a,a);let E=(C,A)=>{r.beginPath();for(let v=0;v<6;v++){let x=v*Math.PI/3;r.lineTo(Math.sin(x)*C,Math.cos(x)*C)}r.closePath(),r.fillStyle=A,r.fill()};E(.563,n.weather==="lava"?"#ff8149":w<20?"#96715f":"#348989");let b=r.createLinearGradient(-.25,-.5,.33,.51);b.addColorStop(0,w<20?f:_),b.addColorStop(1,w<20?g:m),E(.54,b),r.strokeStyle="#d3ecff1e",r.lineWidth=.013,r.stroke(),r.restore()}LM(r,n,d,e,t);for(let w of[0,1]){let M=_h(n.styles[w]?.banner);if(M.id==="base")continue;let T=o/a,E=T<3.36;for(let b of E?[w?1:-1]:[-1,1]){r.save(),r.translate(o+a*b*(E?2.54:3.076),l+a*(w?-1:1)*(E?3.11:2.08));let C=a*(E?.013:.015);r.scale(C,C),r.translate(-24,-32),r.fillStyle=M.cloth,r.strokeStyle=M.tone,r.lineWidth=2.5;let A=new Path2D("M5 5H43V51L24 62 5 51Z");r.fill(A),r.stroke(A),r.fillStyle=M.tone,r.fill(new Path2D(M.path),"evenodd"),r.restore()}}r.translate(o,l),r.scale(a,a),r.strokeStyle="#efc7865e",r.lineWidth=.014;for(let w of[.7,1.31,1.44,2.42])r.beginPath(),r.arc(0,0,w,0,Math.PI*2),r.stroke();for(let w=0;w<40;w++)r.rotate(Math.PI/20),r.beginPath(),r.moveTo(0,1.35),r.lineTo(0,w%5?1.39:1.45),r.stroke(),w%5===0&&(r.beginPath(),r.moveTo(0,.15),r.lineTo(-.21,.4),r.lineTo(0,1.14),r.lineTo(.21,.4),r.closePath(),r.stroke(),r.fillStyle="#efc78618",r.fill())}var Ah=class{constructor(e){this.root=e,this.nodes=new Map,this.bg=document.createElement("canvas"),e.append(this.bg),this.tiles=Array.from({length:40},(t,i)=>{let s=document.createElement("i");return e.append(s),s})}coord(e,t){let i=t%2;return{x:this.cx+this.w*(e-2.25+.5*(1-Math.abs(i-1))),y:this.cy+this.w*.866*(t-3.5)}}project(e){let{x:t,y:i}=this.coord(...af(e));return{x:this.left+t,y:this.top+i}}hitUnit(e,t){for(let[i,s]of this.nodes){let r=s.getBoundingClientRect();if(e>=r.left&&t>=r.top&&e<=r.right&&t<=r.bottom)return i}}pick(e,t){let i=this.w*.57,s=-1;for(let r=0;r<40;r++){let{x:a,y:o}=this.project(r),l=Math.hypot(a-e,o-t);l<i&&(i=l,s=r)}return s}spectacle(e,t,i){let s=document.createElement("em"),r=this.coord(e,t),a=this.w;s.className="summons",s.textContent=i?"⚔":"✦",s.style.fontSize=a*.48+"px",this.root.append(s);let o=l=>"translate("+r.x+"px,"+r.y+"px) translate(-50%,-50%) scale("+l+")";s.animate([{transform:o(.27),opacity:.86},{transform:o(.95),opacity:.91,offset:.29},{transform:o(i?2.16:1.41),opacity:0}],{duration:i?610:890,easing:"ease-out"}).onfinish=()=>s.remove(),i&&this.bg.animate([{filter:"brightness(1)"},{filter:"brightness(.52)"},{filter:"brightness(1)"}],{duration:610})}render({units:e,fx:t=[],selected:i,hover:s,tile:r,mark:a,phase:o,styles:l=[],weather:c="snow",finishUid:u}){let{width:h,height:d,left:f,top:g}=this.root.getBoundingClientRect();if(!(h&&d))return;let _=this.cx!==h/2||this.cy!==d/2||this.weather!==c||l[0]?.banner!==this.styles?.[0]?.banner||l[1]?.banner!==this.styles?.[1]?.banner;this.weather=c,this.styles=l,this.left=f,this.top=g,this.cx=h/2,this.cy=d/2,this.w=Math.min(h/5.86,d/7.56);let m=(E,{x:b,y:C})=>{E.style.transform="translate("+b+"px,"+C+"px) translate(-50%,-50%)"};_&&(this.root.dataset.weather=c,this.root.style.setProperty("--sz",this.w+"px"),DM(this,h,d),this.tiles.forEach((E,b)=>m(E,this.coord(...af(b)))));let p=[s,i,r,a].join(":");if(this.outline!==p&&(this.outline=p,this.tiles.forEach((E,b)=>E.className=s===b||i===b?"hot":b===a?"marked":b===r?"magic":"")),o==="deploy"&&this.preview===e&&!_)return;this.preview=o==="deploy"?e:null;let w=new Set,M=document.body.classList.contains("calm");for(let E of e){w.add(E.uid);let b=this.nodes.get(E.uid);b||(b=document.createElement("div"),b.innerHTML="<span></span><i></i><b></b>",this.nodes.set(E.uid,b),this.root.append(b),!M&&Le[E.card]?.cost===5&&this.spectacle(E.x,E.y,!1));let C=E.card>=0&&l[E.side]?.skin||"base",A=[E.model,E.side,E.hp,E.max,E.action,E.star,E.gear,E.shield,E.blocks,E.stun,o,C].join(":");b._paint!==A&&(b._paint=A,b.className="pawn p-"+E.model+(E.side?" rival":"")+(E.action==="dead"?" dead":"")+(E.shield>0||E.blocks?" guarded":"")+(E.stun?" stunned":""),b.style.opacity=E.side&&o==="deploy"?.83:E.action==="dead"?0:1,b.dataset.pose=E.action||"idle",b.dataset.skin=C,b.dataset.rank=E.star||1,b.style.setProperty("--metal",PM[(E.star||1)-1]),b.children[1].style.transform="scaleX("+Math.max(0,E.hp/E.max)+")",b.children[2].textContent="★".repeat(E.star||1)+(E.gear!=null?" ◆":"")),(_||E.x!==b._x||E.y!==b._y)&&(b._x=E.x,b._y=E.y,m(b,this.coord(E.x,E.y)))}for(let[E,b]of this.nodes)w.has(E)||(b.remove(),this.nodes.delete(E));let T=0;for(let E of t){if(!M&&u!=null&&E.type==="death"&&E.uid===u&&this.spectacle(E.x,E.y,!0),M||T>=15||!["heal","hit","shield","shot","cast","death","slash"].includes(E.type))continue;let b=document.createElement("em");T++;let C=this.coord(E.x,E.y),A=this.coord(E.tx??E.x,E.ty??E.y),v=E.type==="shot"||E.type==="slash",x=E.type==="cast";b.style.color=E.type==="heal"?"#8effbf":E.type==="shield"?"#88e7ff":"#ffdd96",b.textContent=E.amount?(E.type==="heal"?"+":"")+Math.round(E.amount):E.type==="slash"?"☄":v?"✦":E.type==="death"?"✧":"✷",b.style.fontSize=Math.min(20,Math.max(12,this.w*.235))+"px",this.root.append(b);let S=E.amount?(T%3-1)*this.w*.16:0,R=(D,U,F)=>"translate("+(D+S)+"px,"+U+"px) translate(-50%,-50%) scale("+F+")";b.animate([{transform:R(C.x,C.y-4,1),opacity:1},{transform:R(A.x,A.y-(E.amount?this.w*.74:0),x?3:1),opacity:0}],{duration:v?216:610,easing:"ease-out"}).onfinish=()=>b.remove()}}};var Or=n=>Math.max(0,Math.min(1,Number(n)||0));async function Eh(n){let e=await fetch(n,{signal:globalThis.AbortSignal?.timeout?.(16e3)});if(!e.ok)throw Error("audio unavailable");return e.arrayBuffer()}function Es(n,e,t,i=.035){let s=n.currentTime,r=e.gain;if(r.cancelAndHoldAtTime)r.cancelAndHoldAtTime(s);else{let a=r.value;r.cancelScheduledValues(s),r.setValueAtTime(a,s)}r.setTargetAtTime(t,s,i)}function Ch(){let n=new Audio;return n.preload="none",n.setAttribute("playsinline",""),n}var Qs="northern",of=PACK.songs,UM={skirmish:[0,12.8,38.4,25.6,51.2],finale:[0,12,24,36]},Xo=class{constructor(e,t,i){this.ctx=e,this.out=t,this.song=i,this.scene=Qs,this.volume=0,this.position=0,this.entry=0,this.count={skirmish:0,finale:0},this.active=!1,this.warmKey=null,this.memory=null,this.pending=new Map,this.failed={},this.local={},this.seek=0,e&&(this.stream=e.createGain(),this.stream.gain.value=0,e.createMediaElementSource(i).connect(this.stream).connect(t)),i.loop=!0,i.addEventListener("loadedmetadata",()=>{if(this.seek&&i.duration>this.seek)try{i.currentTime=this.seek}catch{}this.seek=0}),i.addEventListener("error",()=>this.recover()),i.addEventListener("waiting",()=>{clearTimeout(this.waiting),this.waiting=setTimeout(()=>{i.readyState<2&&!i.paused&&this.recover()},8500)}),i.addEventListener("playing",()=>clearTimeout(this.waiting))}async recover(){let e=this.streamKey;if(!(!this.active||!e||this.recovering||this.local[e]||Date.now()<(this.retryAt||0))){this.recovering=!0;try{let t=await Eh(of[e]);this.local[e]=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),this.streamKey===e&&(this.streamKey=null,this.refresh())}catch{this.retryAt=Date.now()+5e3}finally{this.recovering=!1}}}async warm(e){if(!e||e===Qs||!this.ctx||!this.active||this.memory?.key===e||this.pending.has(e)||Date.now()<(this.failed[e]||0))return;let t=Eh(of[e]).then(i=>this.ctx.decodeAudioData(i));this.pending.set(e,t);try{let i=await t;(this.scene===e||this.warmKey===e)&&(this.memory={key:e,buffer:i}),delete this.failed[e]}catch{this.failed[e]=Date.now()+15e3}finally{this.pending.delete(e),this.scene===e&&this.active&&this.refresh()}}change(e,t,i){if(this.scene!==e||this.entry!==i){this.scene=e,this.entry=i;let s=UM[e];this.position=s?s[this.count[e]++%s.length]:0,this.began=this.ctx?.currentTime??0}this.warmKey=t,this.refresh()}level(e){this.volume=e,this.ctx?Es(this.ctx,this.out,e,e?.049:.014):this.streamKey&&(this.song.volume=Or(e)),e||(clearTimeout(this.cut),this.cut=setTimeout(()=>{this.volume||this.pause()},100))}resume(){!this.volume||document.hidden||(clearTimeout(this.cut),this.active?this.streamKey===this.scene&&!this.voice&&this.song.paused&&this.open(this.scene):(this.active=!0,this.began=this.ctx?.currentTime??0,this.refresh()))}pause(){this.active=!1,clearTimeout(this.stopStream),clearTimeout(this.waiting),this.song.pause(),this.voice&&(this.position=this.where(),this.stopVoice(!0))}where(){return this.position+Math.max(0,(this.ctx?.currentTime??0)-this.began)}open(e){let t=this.song;if(this.streamKey!==e&&(this.streamKey===Qs&&(this.campAt=t.currentTime||0),this.streamKey=e,this.seek=e===Qs?this.campAt||0:this.position,t.src=this.local[e]||of[e]),t.error){this.recover();return}t.paused&&t.play()?.catch(i=>{i.name==="NotSupportedError"&&e===this.streamKey&&this.recover()})}stopVoice(e=!1){let t=this.voice;t&&(this.voice=null,e||Es(this.ctx,t.gain,0,.052),t.source.stop(this.ctx.currentTime+(e?0:.32)))}refresh(){if(!this.active||!this.volume||document.hidden)return;let e=this.ctx,t=this.song,i=this.scene,s=i!==Qs?i:this.warmKey;if((!s||s!==this.memory?.key)&&(this.memory=null),this.warm(s),!e){t.volume=Or(this.volume),this.open(i);return}if(this.voice?.key===i&&this.voice.entry===this.entry)return;if(clearTimeout(this.stopStream),this.stopVoice(),!(i!==Qs&&this.memory?.key===i)){let h=i!==Qs&&this.pending.has(i);this.open(h?Qs:i),Es(e,this.stream,h?.53:1,h?.046:.105);return}Es(e,this.stream,0,.037),this.stopStream=setTimeout(()=>{this.voice&&t.pause()},250);let a=e.createBufferSource(),o=e.createGain(),l=this.voice={source:a,gain:o,key:i,entry:this.entry};a.buffer=this.memory.buffer,a.loop=!0,o.gain.value=0,a.connect(o).connect(this.out),a.onended=()=>{a.disconnect(),o.disconnect(),this.voice===l&&(this.voice=null)};let c=this.where()-this.position,u=this.position+(c>.2?c:0);a.start(e.currentTime,u%a.buffer.duration),this.position=u,this.began=e.currentTime,Es(e,o,1,.009)}};var kM="northern",ug={click:["click",.49],move:["piece",.74],build:["buy",.73],sell:["sell",.64],equip:["equip",.72],ready:["ready",.64],wave:["launch",.63],tick:["tick",.54],learn:["learn",.54],pair:["merge",.74],clear:["roundWin",.66],leak:["roundLoss",.73]},dg=new Set(["pair","clear","leak","wave"]),lf=(n,e)=>{let t=n.createGain();return t.gain.value=0,t.connect(e),t},Rh=class{constructor(){this.last={},this.ctx=null,this.unlocked=!1,this.failedAt=0,this.music=this.sound=!0,this.musicVolume=24,this.sfxVolume=58,this.stage="menu",this.battle="skirmish",this.entry=0,this.preview="",this.voices=new Set,this.foley=new wh((t,i,s,r)=>this.emit(t,i,s,r,!0));let e=()=>this.unlock();for(let t of["pointerdown","touchend","keydown"])document.addEventListener(t,e,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>this.visible()),window.addEventListener("pagehide",()=>this.hide()),window.addEventListener("pageshow",()=>this.visible())}get volume(){return this.music?Or(this.musicVolume/100):0}get sfx(){return this.sound?Or(this.sfxVolume/100):0}get time(){return this.ctx?.currentTime??performance.now()/1e3}hide(){this.deck?.pause(),this.stopClips(),this.ctx?.state==="running"&&this.ctx.suspend().catch(()=>{})}visible(){document.hidden?this.hide():this.unlocked&&this.unlock()}setup(){if(typeof Audio!="function")return;let e=window.AudioContext||window.webkitAudioContext,t=Ch();if(e)try{let i=this.ctx=new e({latencyHint:"interactive"}),s=i.createDynamicsCompressor();s.threshold.value=-7,s.knee.value=7,s.ratio.value=10,s.attack.value=.003,s.release.value=.15,s.connect(i.destination),this.master=s,this.track=lf(i,s),this.effects=lf(i,s),this.stingers=lf(i,s),this.deck=new Xo(i,this.track,t),i.onstatechange=()=>{if(i.state==="running"&&!document.hidden&&this.pending){let r=this.pending;this.pending=null,performance.now()-r.time<350&&this.play(r.kind)}}}catch{this.ctx?.close().catch(()=>{}),this.ctx=null,t=Ch()}this.song=t,this.deck??=new Xo(null,null,t),this.update()}async loadCues(){this.loading=!0;try{let e=await Eh(PACK.sfx);if(this.ctx)try{this.sheet=await this.ctx.decodeAudioData(e.slice(0))}catch{}if(!this.sheet){let t=this.sprite=Ch();t.preload="auto",t.src=URL.createObjectURL(new Blob([e],{type:"audio/mpeg"}))}if(this.pending&&this.sheet&&this.ctx?.state==="running"){let t=this.pending;this.pending=null,performance.now()-t.time<350&&this.play(t.kind)}}catch{this.failedAt=Date.now()}finally{this.loading=!1}}unlock(){this.unlocked=!0,!(document.hidden||!this.volume&&!this.sfx)&&(this.song||this.setup(),this.song&&((this.ctx?.state==="suspended"||this.ctx?.state==="interrupted")&&this.ctx.resume().catch(()=>{}),this.deck.resume(),(this.sfx||this.stage!=="menu")&&!this.sheet&&!this.sprite&&!this.loading&&(!this.failedAt||Date.now()>this.failedAt+5e3)&&this.loadCues()))}levels(){if(!this.deck)return;let e=this.volume,t=this.sfx,i=this.preview?.95:this.stage==="end"?.26:this.stage==="result"?.52:this.stage==="fight"?1.08:this.stage==="deploy"?.78:.84;this.deck.level(e*i),this.ctx&&(Es(this.ctx,this.effects,t,.013),Es(this.ctx,this.stingers,Or(e*1.48),.012)),(!t||!e)&&this.stopClips(!t&&!e?null:e?"effects":"music")}apply(e){for(let t of["music","sound","musicVolume","sfxVolume"])this[t]=e[t];!this.volume&&this.preview&&this.audition(""),this.levels(),clearTimeout(this.off),this.unlocked&&(this.volume||this.sfx?this.unlock():this.off=setTimeout(()=>this.hide(),135))}phase(e,t=!1){this.stage=e,this.battle=t?"finale":"skirmish",e==="fight"?(this.entry++,this.foley.reset()):this.stopClips("combat"),(e==="menu"||e==="fight")&&this.stopClips("music"),this.update(),this.unlocked&&this.unlock()}audition(e){this.preview=this.volume&&Object.hasOwn(PACK.songs,e)?e:"",this.update()}update(){if(!this.deck)return;this.levels();let e=this.preview||(this.stage==="fight"?this.battle:kM),t=this.stage==="deploy"||this.stage==="result"?this.battle:null;this.deck.change(e,t,this.preview?-1:this.entry)}play(e){let t=e==="won"||e==="lost";if(document.hidden)return;if(t&&!this.volume)return this.play(e==="won"?"clear":"leak");if(!t&&!this.sfx)return;if(!(this.sheet||this.sprite)||this.sheet&&this.ctx?.state!=="running"){this.unlocked&&e!=="tick"&&(this.pending={kind:e,time:performance.now()});return}let[i,s]=t?[e,.84]:ug[e]||ug.click,r=this.time;r-(this.last[i]??-10)<(dg.has(e)?.26:.063)||this.emit(i,s,0,t?12:dg.has(e)?10:e==="click"?2:5,!1,t)&&(this.last[i]=r)}perform(e){this.sfx&&(this.sheet||this.sprite)&&!document.hidden&&!this.preview&&this.foley.perform(e,this.time)}pose(e,t){this.sfx&&!document.hidden&&this.emit(rg(e,t),.8,0,7)}stopClips(e=null){let t=i=>!e||e==="combat"&&i.combat||e==="music"&&i.musical||e==="effects"&&!i.musical;if(this.sprite&&this.spriteVoice&&t(this.spriteVoice)&&(clearTimeout(this.stopCue),this.sprite.pause(),this.spriteVoice=null),e||(this.pending=null),!!this.ctx)for(let i of this.voices)i.stopping||!t(i)||(i.stopping=!0,Es(this.ctx,i.gain,0,.009),i.src.stop(this.ctx.currentTime+.055))}emit(e,t,i=0,s=4,r=!1,a=!1){let o=PACK.cues[e];if(!o||!this.sheet&&!this.sprite||document.hidden)return!1;let[l,c]=o,u=this.time;if(this.sprite){let w=this.sprite;return w.readyState<1||this.spriteVoice&&u<this.spriteVoice.until&&s<this.spriteVoice.rank?!1:(clearTimeout(this.stopCue),this.spriteVoice={combat:r,musical:a,rank:s,until:u+(a?c:.12)},w.pause(),w.volume=Or((a?this.volume*1.48:this.sfx)*t),w.currentTime=l,w.play()?.catch(()=>{}),this.stopCue=setTimeout(()=>{w.pause(),this.spriteVoice=null},c*1e3),!0)}let h=this.ctx;if(!h||h.state!=="running"||this.voices.size>=(r?9:14))return!1;let d=h.createBufferSource(),f=h.createGain();d.buffer=this.sheet;let g=a||["merge","roundWin","roundLoss","tick"].includes(e)?1:1+(Math.random()-.5)*(r?.135:.045);d.playbackRate.value=g,f.gain.value=t,d.connect(f);let _=a?this.stingers:this.effects,m;i&&h.createStereoPanner?(m=h.createStereoPanner(),m.pan.value=Math.min(.52,Math.max(-.52,i)),f.connect(m).connect(_)):f.connect(_);let p={src:d,gain:f,combat:r,musical:a};return this.voices.add(p),d.onended=()=>{this.voices.delete(p),d.disconnect(),f.disconnect(),m?.disconnect()},d.start(u,l,c),!0}};var fg="wardens.conclave.v1",hf=["Медь I","Медь II","Медь III","Серебро I","Серебро II","Серебро III","Золото I","Золото II","Золото III","Алмаз"],Ih=[0,100,250,450,700,950,1300,1800,2350,3e3],qo=n=>Ih.findLastIndex(e=>e<=n),zr=n=>n===10?200:100,cf=()=>{let n=new Date;return n.getFullYear()*12+n.getMonth()};function Zo(){let n;try{n=JSON.parse(localStorage.getItem(fg))}catch{}return NM(n)}function NM(n){let e={name:"Страж",selected:0,open:[0,1],tokens:0,fame:0,best:0,crowns:0,games:0,podium:0,wins:0,marks:Array(29).fill(0),earned:[],history:[],season:cf(),quality:"auto",musicVolume:24,sfxVolume:58,effects:!globalThis.matchMedia?.("(prefers-reduced-motion:reduce)").matches,music:!0,sound:!0,hints:!0,flat:!1},t=n&&Array.isArray(n.marks)&&Array.isArray(n.open)?{...e,...n}:e;return Oa(t),t.season!==cf()&&(t.fame=Math.min(t.fame,1300),t.earned=t.earned.filter(i=>i<1300),t.season=cf()),t}function uf(n){try{return localStorage.setItem(fg,JSON.stringify(n)),!0}catch{return!1}}var er=n=>n.marks.map(e=>1+Math.min(5,Math.floor(e/3))),df=[50,100,150,200,250,350,450,550,700,800,950,1100,1250,1300,1450,1600,1800,2e3,2200,2350,2500,2700,2850,3e3],ff=n=>n<1300?20:25;function pg(n,e,t,i,s,r=0,a=null,o=4,l=!0,c={}){let h=((o===2?[0,60,-30]:o===3?[0,75,0,-35]:[0,90,45,20,10])[e.place]||0)+r,d=n.fame,f=er(n),g=0,_=0;if(s&&!c.surrendered){n.fame=Math.max(0,d+h),n.best=Math.max(n.best,n.fame),n.games++,n.wins+=+(e.place===1),n.podium+=+(e.place<=2),_=e.wins;for(let w of df)if(n.fame>=w&&!n.earned.includes(w)){let M=ff(w),T=Math.min(200-n.tokens,M);n.tokens+=T,g+=T,_+=M-T,n.earned.push(w)}n.crowns+=_;for(let w of new Set(e.field.filter(M=>M?.card>=0).map(M=>M.card)))n.marks[w]+=e.place<=2?2:1}let m=n.fame-d,p={ruler:e.ruler,place:e.place,diff:m,mod:t,round:i,rated:s,stamp:c.stamp??Date.now(),wins:e.wins,matchId:a,size:o};if(c.ranked&&(p.skill=c.skill),c.surrendered&&(p.surrendered=!0),s&&!c.surrendered){let w=X0(n,{...p,cards:e.field.filter(M=>M?.card>=0).map(M=>M.card),ranked:!!c.ranked});(w?.xp||w?.unlocks?.length)&&(p.progress=w)}return n.history=[p,...n.history].slice(0,20),l&&uf(n),{...p,tokens:g,crowns:_,ups:er(n).flatMap((w,M)=>w>f[M]?[M]:[])}}var mg="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",gg=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>mg[e%mg.length]).join("");var vg=n=>Object.fromEntries(["skin","frame","banner","title"].map(e=>{let t=n?.[e];return[e,["base","frost","jade","ember"].includes(t)||e==="banner"&&t==="cup"?t:"base"]})),ji=/^https?:$/.test(location.protocol)&&location.pathname.startsWith("/circle/");function FM(n,e){if(typeof BroadcastChannel=="function")try{let s=new BroadcastChannel(n);return s.onmessage=r=>e(r.data),s}catch{}let t=window.localStorage;function i(s){if(s.key!==n||!s.newValue)return;let r;try{r=JSON.parse(s.newValue)}catch{return}e(r)}return window.addEventListener("storage",i),{postMessage(s){t.setItem(n,JSON.stringify(s)),t.removeItem(n)},close(){window.removeEventListener("storage",i)}}}var Ph=class{constructor(e,t,i){if(this.host=!e,this.code=e||gg(6),this.id=gg(10),this.receive=i,this.me={...t,style:vg(t.style)},this.members=[{...this.me,id:this.id}],this.joined=this.host,this.last=Date.now(),this.active=!0,this.queue=Promise.resolve(),!ji)this.pipe=FM("wardens-circle-v1-"+this.code,s=>this.message(s)),this.connect();else{this.base="/room/"+this.code+"/"+this.id,this.downSince=this.last;let s=this.pipe=new EventSource(this.base);s.onopen=()=>{this.downSince=0,this.connect()},s.onmessage=r=>{let a;try{a=JSON.parse(r.data)}catch{return}this.message(a)},s.onerror=()=>{this.downSince||=Date.now(),s.readyState===EventSource.CLOSED&&this.finish("lost")}}this.tick=setInterval(()=>this.pulse(),1800)}pulse(){if(!this.active)return;let e=Date.now();if(this.downSince){e-this.downSince>10500&&this.finish("lost");return}if(!this.host){if(e-this.last>10500)return this.finish("lost");this.joined?this.post({type:"ping"},this.owner):this.connect();return}for(let t=this.members.length-1;t>0;t--){let i=this.members[t];!i.dropped&&e-i.last>10500&&this.drop(t)}this.post(this.playing?{type:"ping"}:{type:"lobby",members:this.members})}connect(){this.active&&(this.host?this.playing?this.receive("resync"):this.post({type:"lobby",members:this.members}):this.post({type:"join",member:this.me}))}post(e,t){if(!this.active||this.downSince)return;let i={...e,to:t,from:this.id};if(!ji){try{this.pipe.postMessage(i)}catch{queueMicrotask(()=>this.finish("lost"))}return}let s=JSON.stringify(i),r=e.type==="leave";this.queue=this.queue.then(async()=>{if(!this.active&&!r)return;let a=new AbortController,o=setTimeout(()=>a.abort(),10500);try{if(!(await fetch(this.base,{method:"POST",headers:{"Content-Type":"application/json"},body:s,keepalive:r,signal:a.signal})).ok)throw Error("offline")}finally{clearTimeout(o)}}).catch(()=>this.finish("lost"))}drop(e){let t=this.members[e];!t||t.dropped||(this.playing?(t.dropped=!0,this.post({type:"disconnected"},t.id),this.receive("drop",e)):(this.members.splice(e,1),this.post({type:"lobby",members:this.members}),this.receive("lobby")))}react(e){this.playing&&this.post({type:"react",k:e})}message(e){if(!(!this.active||!e||e.to&&e.to!==this.id||e.from===this.id)&&!(typeof e.from!="string"||!/^[A-Z2-9]{10}$/.test(e.from))){if(e.type==="react"){let t=this.members.findIndex(s=>s.id===e.from&&!s.dropped);if(!this.playing||t<0||!Number.isInteger(e.k)||e.k<0||e.k>=6)return;this.lastReaction??=[];let i=Date.now();if(this.lastReaction[t]>i-4e3)return;this.lastReaction[t]=i,this.onReact?.(t,e.k);return}if(this.host){let t=this.members.findIndex(s=>s.id===e.from),i=this.members[t];if(i?.dropped){e.type==="join"&&this.post({type:"full"},e.from);return}if(i&&(i.last=Date.now()),e.type==="join"){if(!i&&(this.playing||this.members.length===4))return this.post({type:"full"},e.from);if(!i){let s=e.member;if(!s||typeof s.name!="string"||!Number.isInteger(s.ruler)||s.ruler<0||s.ruler>10)return;this.members.push({id:e.from,name:s.name.slice(0,14),ruler:s.ruler,style:vg(s.style),paired:ji&&s.paired===!0,fame:Number.isSafeInteger(s.fame)?Math.max(0,Math.min(1e6,s.fame)):0,last:Date.now(),levels:Array(29).fill(1)})}this.post({type:"lobby",members:this.members},this.playing?e.from:void 0),this.receive(this.playing?"resync":"lobby");return}if(!i)return;e.type==="action"&&this.playing&&e.action&&typeof e.action=="object"&&this.receive("action",{id:t,action:e.action,round:e.round,phase:e.phase}),e.type==="leave"&&this.drop(t);return}if(!(this.owner&&e.from!==this.owner)){if(e.type==="full")return this.finish("full");if(e.type==="lobby"){let t=e.members;if(!Array.isArray(t)||t[0]?.id!==e.from||!t.some(i=>i?.id===this.id))return;this.owner=e.from,this.members=t,this.joined=!0,this.last=Date.now(),this.playing||this.receive("lobby");return}if(this.owner){if(this.last=Date.now(),e.type==="disconnected")return this.finish("lost");e.type==="state"&&(this.playing=!0,this.receive("state",e)),e.type==="notice"&&this.receive("notice",e.text),e.type==="leave"&&this.finish("leave")}}}}send(e,t,i=!1){if(!this.host||!this.active)return;this.playing=!0;let s=(e.fights||[]).map(({frames:r,...a})=>i?{...a,frames:r}:a);this.post({type:"state",state:{...e,fights:s},left:t,stamp:Date.now()})}finish(e){if(!this.active)return;let t=!e&&this.joined;t&&this.post({type:"leave"},this.owner),this.active=!1,clearInterval(this.tick),ji&&t?this.queue.finally(()=>this.pipe.close()):this.pipe.close(),e&&this.receive(e)}close(){this.finish()}};var Yo="wardens.circle.access.v1",Lh="";function Dh(){try{return sessionStorage.getItem(Yo)||localStorage.getItem(Yo)||Lh}catch{return Lh}}function pf(n="",e=!1){Lh=n;try{sessionStorage.removeItem(Yo),(e||!n)&&localStorage.removeItem(Yo),n&&(e?localStorage:sessionStorage).setItem(Yo,n),Lh=""}catch{}}var xg=location.origin==="https://zverevyou47-star.github.io";function Uh(n,e,t,i){let s=(xg?"https://wardens-circle.ilyachet57.chatgpt.site":"")+"/api/"+n,r=Dh();return fetch(s,{method:"POST",headers:{"Content-Type":xg?"text/plain;charset=UTF-8":"application/json"},cache:"no-store",credentials:"omit",redirect:"error",body:JSON.stringify({...e,session:r||void 0}),signal:t,keepalive:i})}async function yg(n,e){let t=new TextEncoder,i=n.normalize("NFC").trim().replace(/ +/g," ").toLowerCase(),s=await crypto.subtle.importKey("raw",t.encode(e),"PBKDF2",!1,["deriveBits"]),r=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:t.encode("wardens:login:v1:"+i),iterations:6e5},s,256);return Array.from(new Uint8Array(r),a=>a.toString(16).padStart(2,"0")).join("")}async function Ki(n){let e=new AbortController,t=setTimeout(()=>e.abort(),12e3);try{let i=await Uh("account",n,e.signal,!0);if(!i.ok)throw Error("offline");return await i.json()}finally{clearTimeout(t)}}var Mg=["music","sound","flat","effects","hints","wasMusic","wasSound","quality","musicVolume","sfxVolume","selected"],_g=n=>Object.fromEntries(Mg.map(e=>[e,n[e]])),bg=(n,e)=>{try{e?localStorage.setItem(n,JSON.stringify(e)):localStorage.removeItem(n)}catch{}},BM=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},kh=class{constructor(e,t,i){this.p=e,this.changed=t,this.notice=i,this.loading=PACK.online,this.id=null,this.pending=[]}adopt(e){if(e.error)throw Error(e.error);let t=this.id;this.active=e.active||null,this.id=e.id||null,this.login=e.login||"",this.signed=!!e.signed,this.id!==t&&(this.key="circle.unsent."+this.id,this.pending=this.id?BM(this.key)||[]:[],this.rev=0),!this.pending.length&&(this.skill=this.id?e.skill:null,!this.id&&t&&Object.assign(this.p,Zo()),this.id&&e.rev>=this.rev&&(Object.assign(this.p,e.profile),this.rev=e.rev,this.last=_g(this.p)))}async refresh(){if(!(!PACK.online||this.busy)){if(this.pending.length)return this.flush();this.busy=!0;try{let e=Dh(),t=await Ki({op:"read"});!this.pending.length&&Dh()===e&&(e&&!t.signed&&pf(),this.adopt(t)),this.offline=!1}catch{this.offline=!0}finally{this.busy=!1,this.loading=!1,this.changed()}this.pending.length&&this.flush()}}async authenticate(e,t,i,s,r){if(this.busy||this.pending.length)return"Идёт синхронизация. Попробуйте через мгновение.";this.busy=!0;try{if(e!=="logout"&&(!t||!i))return"Введите логин и пароль.";if(e==="register"&&(i.length<8||!i.trim()))return"Придумайте пароль от 8 символов.";let a=e==="logout"?void 0:await yg(t,i),o=await Ki({op:e,name:t,proof:a,guest:r});return o.error?o.error:e!=="logout"&&!(o.session&&o.id)?"Обновите страницу и повторите вход.":(pf(o.session,s),this.adopt(o),this.offline=!1,this.changed(),"")}catch{return"Не удалось связаться с сервером. Повторите попытку."}finally{this.busy=!1,this.pending.length&&this.flush()}}async user(e,t,i){if(this.busy||this.pending.length)return this.notice("Идёт синхронизация. Повторите через мгновение."),!1;this.busy=!0;try{let s=await Ki({op:e,name:t,id:this.id,guest:i});return s.error?(this.notice(s.error),!1):s.id?(this.adopt(s),this.offline=!1,this.changed(),!0):(this.notice("Войдите снова."),!1)}catch{return this.notice("Нет связи с сервером. Повторите попытку."),!1}finally{this.busy=!1}}save(){let e=_g(this.p),t={};for(let i of Mg)e[i]!==this.last?.[i]&&(t[i]=e[i]);this.last=e,Object.keys(t).length&&this.queue({op:"patch",values:t})}queue(e){this.pending.push({...e,id:this.id}),bg(this.key,this.pending),this.flush()}async flush(){if(!(this.busy||!this.id||!this.pending.length)){this.busy=!0;try{for(;this.pending.length;){let e=await Ki(this.pending[0]);if(e.error&&(this.notice(e.error,4e3),e.error.includes("Войдите")||e.error.includes("Аккаунт"))){this.adopt(await Ki({op:"read"}));break}this.pending.shift(),bg(this.key,this.pending.length?this.pending:null),this.pending.length||this.adopt(e.error?await Ki({op:"read"}):e)}this.offline=!1}catch{this.offline||this.notice("Нет связи. Сохранение повторится автоматически.",3200),this.offline=!0}finally{this.busy=!1,this.changed(),this.pending.length&&setTimeout(()=>this.flush(),4500)}}}};function wg(n,e,t){let i=n.players[e],s=typeof structuredClone=="function"?structuredClone(i):JSON.parse(JSON.stringify(i)),r={...n,players:n.players.slice(),uid:n.uid??-1e5,pool:Array(29).fill(0)};r.players[e]=s;for(let a of t){if(s.blind)return{error:"Дождитесь открытия тайного обоза."};if(a.type==="ready"&&!s.ready&&s.choices)return{error:"Сначала выберите дар."};if(a.type==="buy"){if(s.shopPending)return{error:"Лавка обновляется…"};if(Ui(n,a.slot)){let l=js(n,s,a.slot);if(s.gold<l)return{error:"Не хватает янтаря."};if(s.ready)return{error:"Сначала отмените готовность."};s.blind=s.shopPending=!0;continue}}let o=Fr(r,e,a,!0);if(o)return{error:o};a.type==="buy"&&(s.shopPending=!0)}return delete r.pool,{state:r}}var vf="wardens.queue.2",OM=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),n=>n.toString(16).padStart(2,"0")).join(""),Nh=()=>{try{let n=sessionStorage.getItem(vf);return/^[a-f0-9]{48}$/.test(n)?n:null}catch{return null}};function mf(n){try{n?sessionStorage.setItem(vf,n):sessionStorage.removeItem(vf)}catch{}}var gf=(n,e,t=!1)=>Uh("circle",n,e,t),Fh=class{constructor(e){this.host=!1,this.online=!0,this.active=!0,this.emit=e,this.seq=0,this.buffer=[],this.revision=0,this.failures=0,this.game=null,this.waiting=!0,this.networkSlow=!1,this.members=[],this.elapsed=0,this.count=0,this.started=Date.now(),this.pending=null,this.timer=0,this.flight=0,this.aborter=null,this.cancelled=!1,this.focus=()=>{!document.hidden&&!this.aborter&&this.active&&this.send()},document.addEventListener("visibilitychange",this.focus),window.addEventListener("online",this.focus)}start(e,t,i){this.token=e==="resume"?Nh():OM(),this.first={cmd:e==="resume"?"sync":e,ruler:t.selected,name:t.name,code:i},this.resuming=e==="resume"||e==="transfer",this.private=["create","join"].includes(e),mf(this.token),this.send()}pack(e,t,i){let[s,...r]=i;return{cmd:"order",action:s,after:r,round:e.round,phase:e.phase,bought:e.players[t].bought,seq:++this.seq}}order(e,t,i){if(!this.active||!this.playing||this.buffer.length>=8)return{error:"Ожидаем ответ сервера…"};let s=wg(e,t,[i]);return s.error||(this.pending?this.buffer.push(i):(this.pending=this.pack(e,t,[i]),this.emit("orders",!0),this.send())),s}launch(){!this.active||this.pending||(this.pending={cmd:"launch"},this.send())}cancel(){if(!(!this.active||this.cancelled)){if(this.resuming){this.close(!1),this.emit("closed");return}if(this.cancelled=!0,this.first&&this.aborter){this.withdraw=this.aborter,this.aborter=null,this.close(!1),this.emit("closed");return}this.first=null,this.pending={cmd:"cancel"},this.send()}}react(e){!this.active||!this.playing||this.phase==="end"||(this.reaction={k:e,nonce:Date.now()},!this.aborter&&!this.pending&&this.send())}request(e){return{v:2,token:this.token,game:this.game,revision:this.revision,...e}}async send(){if(!this.active)return;clearTimeout(this.timer);let e=++this.flight;this.aborter?.abort();let t=this.aborter=new AbortController,i=setTimeout(()=>t.abort(),7800),s=performance.now(),r=this.reaction&&Date.now()-this.reaction.nonce<4500?this.reaction:void 0;r||(this.reaction=null);let a;try{let u=await gf({...this.request(this.pending||this.first||{cmd:"sync"}),react:r},t.signal);if(!u.ok)throw Error("offline");if(a=await u.json(),a.kind==="retry")throw Error("busy")}catch{if(!this.active||this.flight!==e)return;if(++this.failures===1&&this.emit("slow",!0),this.cancelled){this.close(),this.emit("closed");return}if(this.failures>=6&&!this.playing){this.close(),this.emit("error","Сервер недоступен. Проверьте соединение и повторите поиск.");return}this.timer=setTimeout(()=>this.send(),Math.min(4e3,400*2**this.failures));return}finally{clearTimeout(i),this.aborter===t&&(this.aborter=null),this.withdraw===t&&gf(this.request({cmd:"leave"}),void 0,!0).catch(()=>{})}if(!this.active||this.flight!==e)return;this.reaction===r&&(this.reaction=null),this.failures&&this.emit("slow",!1);let o=this.pending;if(this.failures=0,this.pending=null,this.first=null,a.kind==="left"||a.kind==="error"||a.kind==="lost"){this.close(!1),a.kind==="left"?this.emit("closed"):this.emit("error",a.message||"Не удалось найти участников");return}if(this.resuming=!1,a.kind==="wait"){this.code=a.code||"",this.private=!!a.code,this.count=a.count,this.members=a.members,this.id=a.id,this.owner=a.id===0,this.wait=a.wait,this.startAt=Date.now()+(a.wait||0),this.elapsed=a.elapsed||0,Math.abs(Date.now()-this.started-this.elapsed*1e3)>1600&&(this.started=Date.now()-this.elapsed*1e3),this.emit("queue",this),this.timer=setTimeout(()=>this.send(),this.wait==null?1400:Math.min(1e3,this.wait+50));return}if(a.kind!=="match"){this.close(),this.emit("error","Проверьте соединение.");return}this.playing=!0,this.waiting=!1,this.private=!!a.private,this.id=a.id,this.game=a.game,this.revision=a.revision,this.seq=a.sequence;let l=a.state;if(l){this.phase=l.phase;let u=this.replayRound===l.round&&this.replays?.length;if(l.fights.length){if(!u){let h=l.players.map((d,f)=>({...d,...l.before?.[f]}));this.replays=l.fights.map((d,f)=>{let[g,_]=l.pairs[f];return ch(h[g],h[_],l.mod,l.round,d.seed).frames}),this.replayRound=l.round}l.fights.forEach((h,d)=>{h.frames=this.replays[d]})}else this.replays=null,this.replayRound=0}if(o?.cmd==="order"){let u=this.buffer.splice(0);if(u.length&&!a.error)if(!l||l.phase!==o.phase||l.round!==o.round||a.sequence!==o.seq||l.players[this.id].place)a.error="Расстановка завершена. Последние действия не приняты.";else{let h=wg(l,this.id,u);h.error?a.error=h.error:(this.pending=this.pack(l,this.id,u),a.state=h.state)}this.pending||this.emit("orders",!1)}if(a.left=Math.max(0,a.left-Math.min(.45,(performance.now()-s)/2e3)),this.emit("game",a),this.onReact)for(let u of a.reactions||[])this.reacted??=[],!(u.id===this.id||this.reacted[u.id]===u.at)&&(this.reacted[u.id]=u.at,this.onReact(u.id,u.k));if(a.error&&this.emit("notice",a.error),this.phase==="end"){mf(null),this.close(!1);return}if(!this.active)return;if(this.pending||this.reaction){this.send();return}let c=this.phase==="deploy"?890:2100;this.timer=setTimeout(()=>this.send(),Math.max(180,Math.min(c,a.left*1e3+60)))}close(e=!0){this.active&&(this.active=!1,this.aborter?.abort(),clearTimeout(this.timer),document.removeEventListener("visibilitychange",this.focus),window.removeEventListener("online",this.focus),Nh()===this.token&&mf(null),e&&gf(this.request({cmd:this.playing?"leave":"cancel"}),void 0,!0).catch(()=>{}))}};var Rg=V1(Eg(),1);function yf(n){let e=new URL(PACK.online?location.pathname:PACK.url+"/",PACK.online?location.href:PACK.url);return n&&e.searchParams.set("room",n),e.href}var Cg="",xf="";function Ig(n){let e=yf(n);if(Cg===e)return xf;let t=(0,Rg.default)(0,"M");t.addData(e,"Byte"),t.make();let i=t.getModuleCount(),s=i+8,r="";for(let a=0;a<i;a++)for(let o=0;o<i;){if(!t.isDark(a,o)){o++;continue}let l=o;do o++;while(o<i&&t.isDark(a,o));r+="M"+(l+4)+" "+(a+4)+"h"+(o-l)+"v1H"+(l+4)+"z"}return Cg=e,xf='<svg class="scan" viewBox="0 0 '+s+" "+s+'" role="img" aria-label="QR-код для входа в комнату" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+r+'" fill="#07182b"/></svg>',xf}var Ni="#ffd77d",Bh="#de933a",Jo="#8ab1cf",tr="#fff2ca",pn="#192439",tt=(n,e,t="",i=1.5)=>'<path d="'+n+'" fill="'+e+'"'+(t?' stroke="'+t+'" stroke-width="'+i+'"':"")+"/>",ki=(n,e,t=2)=>tt(n,"none",e,t),Vr=(n,e,t,i)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="'+i+'"/>',Fi=(n,e,t,i)=>'<g transform="translate('+n+" "+e+") scale("+t/6+')">'+tt("M0-8 6 0 0 8 -6 0Z",i,pn)+tt("M0-6 4 0 0-1 -4 0Z","#ffffff92")+tt("M0 0 4 1 0 6Z","#00000060")+"</g>",ii=[],_f=ki("M9 55 38 26","#612e28",8)+ki("M9 54 38 25","#b96935",4)+ki("M14 46 19 51M19 41 24 46M24 36 29 41",Ni,2);ii[0]=_f+tt("M28 34 31 16 58 5 48 32 30 37 40 24Z",Jo,pn,3)+tt("M30 33 32 17 58 5Z",tr)+tt("M35 32 57 7 47 28Z","#5ce8ee")+ki("M22 30 36 43",Ni,5)+Fi(30,34,6,"#43c9ea");ii[1]=tt("M32 4 39 15 54 10 49 25 61 32 49 39 54 54 39 49 32 61 25 49 10 54 15 39 3 32 15 25 10 10 25 15Z",Ni,pn,3)+Vr(32,32,19,Jo)+Vr(32,32,15,"#174474")+tt("M32 14 35 28 49 32 35 36 32 50 29 36 15 32 29 28Z","#a7fbff")+Fi(32,32,7,"#4de5fe");ii[2]=_f+tt("M7 39Q13 1 45 7L59 16 44 24Q35 53 7 47Q28 40 26 24Z",Jo,pn,3)+tt("M8 37Q15 4 45 8L57 16Q22 10 8 37Z",tr)+tt("M8 47Q34 42 39 18L45 22Q36 49 8 47Z","#d4e4ee")+Fi(36,25,7,"#ff6921");ii[3]=[0,1,2,3].map(n=>'<g transform="translate('+(13+11*n)+" "+(51-11*n)+') rotate(42)"><rect x="-6" y="-10" width="12" height="20" rx="6" fill="none" stroke="'+(n%2?Jo:Ni)+'" stroke-width="5"/></g>').join("")+tt("M42 13 54 5 61 12 57 31 49 19Z",tr,pn)+Fi(23,39,5,"#ff6361");ii[4]=tt("M33 2Q59 21 54 39L60 30Q64 54 33 60Q2 54 8 29L15 34Q8 25 24 12L27 25Q38 16 33 2Z","#fa5a23",pn,3)+tt("M35 15Q53 37 44 50L55 43Q47 59 30 56Q9 51 18 29L26 40Z","#ffb22e")+Fi(32,41,12,tr);ii[5]=tt("M24 9H40V22L53 40Q56 55 40 58H24Q8 55 11 40L24 22Z","#4aaf90",pn,3)+tt("M14 36Q31 27 50 36L52 46Q47 56 33 56Q13 56 13 44Z","#4ff58d")+ki("M26 26 18 39M28 52H38","#e3ffff",3)+tt("M20 6H44V15H20Z",Ni,pn)+ki("M31 33V49M23 41H39",tr,4);ii[6]=tt("M17 7 49 15Q56 49 12 60Q34 38 12 25Z","#eadab2",pn,3)+tt("M45 16Q52 42 18 57Q41 36 34 17Z",Jo)+ki("M16 19 47 27",Bh,9)+ki("M16 15 47 23",Ni,3)+Fi(32,21,7,"#e93953");ii[7]=tt("M28 5Q48 5 51 29L59 56 41 48 29 59 9 53 16 28Q14 9 28 5Z","#6e39ad",pn,3)+tt("M28 8 17 48 28 53 39 42 55 50 49 32 41 16Z","#ad6cfa")+tt("M19 23Q33 1 45 22L37 33 26 33Z",pn)+ki("M24 21 29 23M35 23 40 21","#80fdff",2.4)+Fi(32,35,6,"#ffd965");ii[20]=tt("M32 4 57 15 53 42 32 61 11 42 7 15Z",Bh,pn,3)+tt("M32 9 52 18 48 39 32 54 16 39 12 18Z","#324970",Ni,2)+tt("M32 11V52L47 38 51 18Z","#5e91b3")+tt("M13 21 32 31 51 21 48 31 32 40 16 31Z",Ni)+Fi(32,30,7,"#ff584a");ii[21]=_f+tt("M23 38 30 20 59 5 46 34 27 42Z","#9a7aff",pn,3)+tt("M26 36 31 21 59 5Z",tr)+tt("M29 36 53 12 42 30Z","#e6b2ff")+ki("M14 28 37 51",Bh,8)+ki("M15 26 39 50",Ni,3)+Fi(26,39,6,"#ad49ff");ii[22]=Vr(32,32,26,"#155780")+tt("M6 38Q2 13 32 6L23 14Q42 1 58 24Q44 13 35 22Q51 23 48 39Q45 50 30 45Q45 39 36 32Q28 24 19 35L23 29Q12 37 18 47Z","#6be8ff")+tt("M59 27Q59 55 29 58L36 51Q15 60 7 38Q22 48 27 39Q14 30 33 25Q24 33 34 39Q49 50 59 27Z","#cbf8ff")+Fi(32,33,5,"#54baff");ii[23]=tt("M7 37Q25 37 27 15L56 4Q36 22 51 30Q40 51 13 58Q31 47 32 34Z",Ni,pn,3)+tt("M8 29 12 10 20 21 38 9 22 29Z","#d5faff")+tt("M11 53Q22 45 29 31L15 37Z",tr)+tt("M37 33Q59 30 54 48L42 42Z",tr)+Fi(34,26,8,"#ff6c30");function Pg(n,e,t,i){let s=ii[n];return!s&&t&&(s=tt("M14 31 9 58 22 52 29 59 33 36 39 57 46 52 55 57 50 30Z",i,pn,3)+tt("M32 3 51 12 56 32 44 46 22 46 8 32 13 12Z",Bh,pn,3)+Vr(32,25,20,Ni)+Vr(32,25,17,pn)+Vr(32,25,14.5,i)+Vr(32,25,13,"#152237")+'<g transform="translate(21 14)" style="color:'+i+'">'+t+"</g>"),'<svg class="relicIcon" aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 64 64" fill="none" stroke-linejoin="round" stroke-linecap="round">'+(s||"")+"</svg>"}var Dg='<svg viewBox="0 0 40 40" width="32" height="32" fill="currentColor" aria-hidden="true"><g id="blade"><path d="M3 3l8 2 17 18-4 4L6 10Zm4.5 4 17.7 18 1.4-1.6Z" fill-rule="evenodd"/><path d="m22 30 9-9 3 2-4 4 7 6-4 4-6-7-3 3Z"/></g><use href="#blade" transform="translate(40 0) scale(-1 1)"/></svg>',zM={К:"M1 0H30L26 5L24 40L28 38L51 7L48 0H73L63 7L36 42L67 86L76 93H50L24 53L25 86L31 93H1L7 86L8 7Z",Р:"M2 0H41C79 0 84 54 40 57L24 58L25 86L32 93H1L7 86L8 7ZM25 8L24 50H34Q53 50 53 29Q53 8 34 8Z",У:"M0 0H31L27 6L46 49L63 6L58 0H81L74 7L42 77C35 95 26 98 11 92L8 71L15 79Q27 90 37 65L7 7Z",Г:"M1 0H67L65 23L55 9L25 8L26 86L33 93H1L7 86L8 6Z",З:"M5 6C25-6 63-4 63 21Q63 37 44 43C78 48 78 90 39 94Q20 97 3 88L1 64C13 94 48 94 48 68Q48 50 20 48L19 40Q44 39 44 22C44 2 18 1 5 26Z",Н:"M1 0H31L25 6L24 39H60L59 6L53 0H83L77 6L76 86L83 93H53L59 86L60 49H24L25 86L31 93H1L7 86L8 6Z",А:"M0 93L8 85L41-4L47 1L80 86L88 93H55L61 86L54 66H26L19 86L24 93ZM29 57H51L40 25Z",М:"M0 93L7 85L11 7L5 0H32L56 61L79 0H106L100 7L104 86L111 93H80L86 85L83 17L52 95L48 90L19 18L17 86L24 93Z",Ё:"M1 0H67L68 22L57 9L25 8L24 39H48L55 32V55L48 48H24L25 85L58 83L71 67L67 93H1L7 86L8 6ZM17-15L24-22L31-15L24-8ZM40-15L47-22L54-15L47-8Z"},Lg={К:76,Р:72,У:81,Г:68,З:69,Н:84,А:88,М:111,Ё:72},Oh=(n,e,t)=>{let i=Array.from(n).reduce((r,a)=>r+Lg[a]+3,-3),s=0;return`<g transform="translate(${(568-i*t)/2} ${e}) scale(${t})">${Array.from(n,r=>{let a=s;return s+=Lg[r]+3,`<path transform="translate(${a})" d="${zM[r]}"/>`}).join("")}</g>`},Ug=`<svg class="wordmark" viewBox="0 0 568 233" fill-rule="evenodd" aria-hidden="true">
 <defs>
 <linearGradient id="moonstone" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fffdea"/><stop offset=".46" stop-color="#fff2d6"/><stop offset=".52" stop-color="#f8dfa3"/><stop offset="1" stop-color="#ffefc7"/></linearGradient>
 <linearGradient id="goldleaf" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffecb3"/><stop offset=".33" stop-color="#ffda88"/><stop offset=".56" stop-color="#edb65f"/><stop offset=".85" stop-color="#ffda84"/><stop offset="1" stop-color="#e99636"/></linearGradient>
 <g id="letters">${Oh("КРУГ",9,1.03)}${Oh("ЗНАМЁН",133,1.02)}</g>
 <path id="wing" d="M4 62L84 59L91 53L99 61L91 69L83 63ZM49 71L78 70L92 78L108 62L92 46L80 52L50 51L89 47L92 43L113 62L92 81L77 73Z"/>
 </defs>
 <g fill="#e1ac59"><use href="#wing"/><use href="#wing" transform="translate(568 0) scale(-1 1)"/></g>
 <use href="#letters" transform="translate(0 5)" fill="#52301d" stroke="#351909" stroke-width="3"/>
 <use href="#letters" transform="translate(0 3)" fill="#ae6722" stroke="#93502a" stroke-width="2"/>
 <g stroke="#ffeda9" stroke-width=".92" fill="url(#moonstone)">${Oh("КРУГ",9,1.03)}</g>
 <g stroke="#ffebae" stroke-width="1" fill="url(#goldleaf)">${Oh("ЗНАМЁН",133,1.02)}</g>
 </svg>`,bf=`<svg class="sigil" viewBox="0 0 500 500" fill="none" stroke="currentColor" aria-hidden="true">
 <circle cx="250" cy="250" r="220" stroke-width=".65"/><circle cx="250" cy="250" r="214" stroke-dasharray="2 7"/>
 <circle cx="250" cy="250" r="200"/><circle cx="250" cy="250" r="196" opacity=".6" stroke-width=".6"/>
 ${Array.from({length:12},(n,e)=>`<g transform="rotate(${e*30} 250 250)"><path d="M250 6L260 40L250 55L240 40Z"/><path d="M250 22L254 39L250 45L246 39Z" fill="currentColor"/></g>`).join("")}</svg>`;var Cs=[["Бронза",-1/0,"#ffb980"],["Серебро",1050,"#d4e7f6"],["Золото",1120,"#ffda78"],["Платина",1200,"#6be8d5"],["Алмаз",1300,"#76caff"],["Мастер",1410,"#d8a0ff"],["Легенда",1530,"#ff986e"]],zh=n=>Cs.findLastIndex(([,e])=>n>=e);var Vh=5,kg=10;function Mf(n){let e=null;for(let t of n){let i=new Map;for(let s of t.reports||[])for(let r of s.side){if(!(r.card>=0)||r.uid==null)continue;let a=r.uid+"."+r.card,o=i.get(a)||{owner:t.id,card:r.card,star:0,damage:0,kills:0,rounds:0};o.damage+=r.amount,o.kills+=r.kills||0,o.star=Math.max(o.star,r.star),o.rounds++,i.set(a,o)}for(let s of i.values())(!e||s.damage>e.damage||s.damage===e.damage&&s.kills>e.kills)&&(e=s)}return e}var Rt=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),mn=(n,e="")=>`<i class="art p-${n} ${e}"></i>`,Sf=["hammer","crest","coins","dark","tree","bolt","sword","shield","bow","star","eye","bomb"],Gh=["#ff9b59","#7cdafa","#f8c253","#c49cf5","#aade82","#6fc6ff","#ff836f","#7cdacd","#e0e968","#cda7fd","#ec91be","#ffb984"],VM=n=>n>=8&&n<20?Sf[n-8]:["arrow","shield","hammer","trap","flask","heart","sword","dark"][n]||["crest","sword","wave","bow"][n-20]||"star",Va=(n,e=26)=>Pg(n,e,n>=8&&n<20?et(VM(n),22):null,Gh[n-8]),Ha=n=>"★".repeat(n),jo='<svg viewBox="0 0 24 28" class="amber" aria-hidden="true"><path fill="#dc821a" stroke="#ffda77" stroke-width="1.5" d="M12 1L21 8 20 20 12 27 3 21 2 9Z"/><path fill="#fff3a8" d="M12 2L8 10 3 9Z"/><path fill="#ffb623" d="M12 2L17 10H8Z"/><path fill="#fff9b0" d="M8 10H17L12 21Z"/><path fill="#9d4713" d="M20 20L12 26 17 10Z"/></svg>',Hr=(n,e=!0)=>`<span class="trait" style="--d:${Gh[n]}">${et(Sf[n],15)}${e?tn[n].name:""}</span>`,ge=(n,e,t="",i=t,s="")=>`<button data-a="${n}" class="${s} ${t?"":"ico"}" title="${Rt(i||t)}" aria-label="${Rt(i||t)}">${e?et(e,19):""}${t?`<span>${t}</span>`:""}</button>`,Tf='<svg viewBox="0 0 58 66" width="50" height="58" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 11 29 3 53 11V33Q53 49 29 63Q5 49 5 33ZM10 15 29 9 48 15V33Q48 45 29 57Q10 45 10 33Z"/><path fill="currentColor" stroke="none" d="M29 12 16 31 25 27 14 43 27 37 29 53 31 37 44 43 33 27 42 31Z"/></svg>';var HM=n=>ge("audio",n.sound||n.music?"sound":"mute","",n.sound||n.music?"Выключить звук":"Включить звук")+ge("settings","gear","","Настройки")+(document.fullscreenEnabled&&document.documentElement.requestFullscreen?ge("fullscreen","expand","","На весь экран"):""),Ga=n=>`<b class="hp">${et("heart",15)} ${n}</b>`,nr=(n,e="")=>mn(mt[n].model,"portrait "+e);function Ng(n,e){let t=e?.id&&Number.isFinite(e.skill)?'<span class="identitySkill">'+Rf(e.skill)+" · "+e.skill+" &nbsp; / &nbsp; </span>Слава":"Слава";return`<header class="mast">
 <button class="identity" data-a="profile" aria-label="Ваш профиль">${n.style?.banner&&n.style.banner!=="base"?Ks(n.style):Tf}
 <span><b>${PACK.online&&!e?.id?e?.signed?"Профиль":"Войти":Rt(n.name)}</b><small title="${e?.id?"Мастерство · "+(e.skill??1e3)+" · ":""}Слава · ${n.fame}">${e?.id?'<i class="connected"></i>':""}${t} ${et("star",13)} ${n.fame}</small></span></button>
 <div class="tools">${ge("guide","help","Как играть")}${HM(n)}</div></header>
 <section class="lure">
  <div class="overline"><i></i>Стражи рубежа<i></i></div>
  <h1 aria-label="Круг знамён">${Ug}</h1>
  <div class="launch">
    <button data-a="${e?.active?"transfer":"find"}" class="find" aria-label="${e?.active?"Продолжить матч":"Найти игру"}">${Dg}<span><b>${e?.active?"Продолжить":"Найти игру"}</b><small>${e?.active?"Матч на другом устройстве":"Онлайн · 4 игрока"}</small></span></button>
  </div>
  <div class="modes">${ge("room","team","С друзьями")}${ge("play","shield","С ботами","Турнир с тремя ботами")}</div>
  <button data-a="practice" class="practice">${et("target",18)} Тренировка</button>
 </section>
 <div class="showman">${bf}<canvas id="figure" tabindex="0" role="button" aria-label="Предводитель. Нажмите для показа действия или потяните для поворота"></canvas><div id="still"></div></div>
 <section id="chair"></section>
 <footer class="homeline">
  <div class="docket">${ge("ranking:0","crown","Рейтинг","Общий рейтинг и кубок выходных","ladderButton")}${ge("season:pass","crest","Сезон","Пропуск, задания и коллекция","seasonButton")}${ge("road","star","Слава","Путь славы")}${ge("book","map","Летопись","Бойцы, кланы и предметы")}</div>
  <div class="rail"></div>
  <button class="seals" data-a="rulers">${et("crown",19)}<span>Предводители</span> <b>${n.open.length} / ${mt.length}</b><i></i>${et("star",16)} ${n.tokens}</button>
 </footer>`}var GM=["После поражения даёт 4–8 ед. янтаря.","Первые два слияния в раунде дают по 2 ед. янтаря.","Вольница +1. Шанс найма за добивание — 40%.","Со 2-го раунда даёт +1 место и по 1 ед. янтаря.","Строит и улучшает башни. В отряде до 5 бойцов.","Эхо изгоняет врага на 6-й секунде боя.","Дарит реликвию «Коготь сокола» в начале матча.","На 5-й и 15-й секундах даёт раненому бойцу щит.","Прах +1. Маяк душ призывает бойцов.","Бьёт по метке. В центре метки урон удвоен.","Кузня +1. Каждое поражение ускоряет отряд на 12%."];function Fg(n){let e=n.selected,t=mt[e],i=n.open[(n.open.indexOf(e)+1)%n.open.length];return`<div class="heroName"><div class="nameRule"><i></i>Предводитель<i></i></div>
 <button data-a="rulers" title="${Rt(t.desc)}" class="change"><b>${t.name} ${Ga(t.hp)}</b><span>${GM[e]}</span></button>
 </div><button class="switch" data-a="next" title="Сменить предводителя" aria-label="Сменить предводителя">${nr(i)}${et("team",16)}</button>`}var Af=(n,e)=>`<i class="meter"><u style="width:${Math.min(100,n/Math.max(1,e)*100)}%"></u></i>`;function Pt(n,e,t="close"){return`<header class="pophead"><h2>${n}</h2>${t?ge(t,"close","","Закрыть"):""}</header><div class="popbody">${e}</div>`}function Bg(){return Pt("Первый поход",`<div class="tutorial"><div class="demomatch">${mn(Le[0].model)}<b>+</b>${mn(Le[0].model)}${et("arrow",25)}<div>${mn(Le[0].model)}<b>★★</b></div></div>
 <h3>Последнее знамя</h3><p>Для сетевой партии нажмите «Найти игру». В общем поиске нужны ровно четыре игрока. С друзьями можно играть вдвоём, втроём или вчетвером. В сетевом матче участвуют только люди. Все бойцы начинают с первого уровня. В каждой паре войска сражаются сами. За поражение предводитель теряет 1 здоровье и ещё по 1 за каждого уцелевшего бойца врага. При ничьей оба теряют 1 здоровье. При нуле вы выбываете. Когда остаётся трое, один играет с копией отряда соперника. Этот бой засчитывается только ему. В общем поиске место и сила соперников определяют изменение мастерства. За завершение матча дают славу и опыт пропуска. В комнате друзей рейтинг не меняется.</p>
 <h3>1. Нанимайте за янтарь ${jo}</h3><p>Нажмите карту или перетащите её на свою половину. Наведите курсор на бойца или нажмите значок «i» на телефоне. Вы увидите клан, класс и навык. После покупки вся тройка сменится. За раунд вы получаете 5 янтаря. Неизрасходованное остаётся. У всех общий запас копий. Лимит отряда растёт по раундам от 2 до 6. В резерве всегда 5 мест.</p>
 <h3>2. Соединяйте пары</h3><p>Два одинаковых бойца одного ранга автоматически дают следующую звезду и 1 янтарь. Всего четыре звезды. Разные бойцы с общим знаком включают бонусы за 2, 4 и 6. Резерв в расчёт не входит.</p>
 <h3>3. Защитите тыл</h3><p>Ставьте крепких бойцов ближе к середине, а стрелков позади. Переносите фигуры пальцем или выберите бойца и укажите клетку. Чтобы продать, выберите его и нажмите «Продать» либо перетащите в лавку.</p>
 <h3>4. Заберите награду</h3><p>Выполняйте задание предводителя. На каждом из трёх этапов выбирайте один из двух даров. Перетащите снаряжение на бойца. Поменять предмет можно во время расстановки.</p>
 <h3>5. Начните бой</h3><p>Нажмите «К бою» или дождитесь отсчёта. В сражении доступна торговля из резерва. Новые пары сольются перед следующей расстановкой. Переключайтесь между полями через портреты. В тренировке доступны все предводители и условия без ограничения времени на расстановку.</p>
 <p class="muted">1, 2, 3 — покупка · Пробел — готовность · P — пауза в одиночной игре · Esc — назад</p></div>${ge("close","check","Понятно","Понятно","gold wide")}`)}function Og(n){return Pt("Совет предводителей",`<div class="spread"><p>Все доступны в тренировке.</p><b class="token">${et("star",17)} ${n.tokens} / 200</b></div>
 <div class="roster">${mt.map((e,t)=>`<button class="rpick ${n.selected===t?"current":""}" data-a="ruler:${t}">${nr(t)}<div><strong>${e.name}</strong> ${Ga(e.hp)}<p>${e.desc}</p><small>${n.open.includes(t)?t===n.selected?"Выбран":"Выбрать":zr(t)+" печатей"}</small></div></button>`).join("")}</div>`)}function zg(n,e){let t=mt[e],i=n.open.includes(e);return Pt(t.name,`<div class="feature">${nr(e)}<div>${Ga(t.hp)}<p>${t.desc}</p></div></div>${ge("study:"+(Le.length+ti.length+e),"eye","Рассмотреть предводителя","","wide")}<h3>Задание</h3><p>${t.quest} · ${t.goals.join(" / ")}</p>
 ${i?ge("pick:"+e,"check","Выбрать предводителя","","gold wide"):ge("unlock:"+e,"star","Открыть за "+zr(e)+" печатей","","gold wide")}
 ${i?"":ge("trainR:"+e,"target","Проверить в тренировке","","wide")}`,"rulers")}function Ef(n,e=n.selected){let t=(i,s,r,a)=>`<label class="form">${s}<select id="${i}">${r.map((o,l)=>`<option value="${l}" ${a===l?"selected":""}>${o.name}</option>`).join("")}</select></label>`;return Pt("Тренировка",`<p>Без рейтинга и таймера расстановки. Можно попробовать любого предводителя и любое условие.</p>${t("practiceR","Предводитель",mt,e)}<p id="practiceRD">${mt[e].desc}</p>${t("practiceM","Правило матча",fn,3)}<p id="practiceMD">${fn[3].desc}</p>${ge("train","sword","Начать тренировку","","gold wide")}`)}function Cf(n,e=!1){let t=n.fame||n.games||n.history.length||n.open.length>2||n.tokens;return Pt("Профиль игрока",`<div class="authTabs">${ge("login","","Вход","",e?"":"chosen")}${ge("signup","","Регистрация","",e?"chosen":"")}</div>
 <form id="credentials" data-mode="${e?"register":"login"}" method="post">
 <label class="form">Логин<input required name="username" id="loginName" maxlength="14" minlength="2" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${e?"Придумайте логин":"Ваш логин"}"></label>
 ${e?"<small>От 2 до 14 символов. Это имя увидят соперники.</small>":""}
 <label class="form">Пароль<span class="passLine"><input required type="password" name="password" id="loginPassword" maxlength="128" minlength="8" autocomplete="${e?"new-password":"current-password"}" placeholder="${e?"От 8 символов":"Ваш пароль"}"><button type="button" aria-label="Показать пароль" data-a="showPass">${et("eye",21)}</button></span></label>
 ${e&&t?`<label class="importGuest"><input id="importGuest" type="checkbox" checked><span>Перенести прогресс этого браузера<small>Слава ${n.fame} · Матчи ${n.games}</small></span></label>`:""}
 <label class="remember"><input id="rememberMe" type="checkbox">Запомнить на 30 дней</label>
 <div role="alert" id="authError"></div>
 <button class="gold wide" type="submit" id="authSubmit">${et("check",18)}<span>${e?"Создать аккаунт":"Войти"}</span></button>
 </form>
 <p class="authTip">${e?"Сохраните логин и пароль. Восстановление по почте пока недоступно.":"На телефоне и компьютере используйте один логин и пароль."}</p>
 ${ge("guestProfile","team","Профиль гостя","","wide guestLink")}`)}function Vg(){return'<div class="seasonLinks">'+ge("road","star","Путь славы")+(PACK.online?ge("cup:0","crown","Кубок выходных"):"")+"</div>"}var Hg=n=>n>0?"+"+n:String(n),Rf=n=>Cs[zh(n)]?.[0]||"Бронза";function Gg(n){let[e,,t]=Cs[n],i=n>=3?'<path d="M22 30 3 19 8 39 22 49M58 30 77 19 72 39 58 49" fill="#14304a"/><path d="M6 28 20 38M74 28 60 38" fill="none"/>':"",s=n>=5?"M40 23 50 34 40 51 30 34Z":"M40 24 52 38 40 48 28 38Z";return`<svg class="leagueMark" viewBox="0 0 80 80" style="color:${t}" role="img" aria-label="${e}" fill="currentColor" stroke="currentColor" stroke-width="2">
 ${i}<path d="M17 19 40 9 63 19V41Q62 55 40 71Q18 55 17 41Z" fill="#10223d"/><path d="M22 22 40 14 58 22V42L40 63 22 42Z" opacity=".23"/>
 <path d="${s}"/><path d="M40 24 40 46 31 36Z" fill="#fff" opacity=".55" stroke="none"/>
 ${n===6?'<path d="M23 15 19 3 32 9 40 1 48 9 61 3 57 15Z"/>':""}
 ${Array.from({length:1+n%3},(r,a)=>`<circle cx="${40+(a-n%3/2)*10}" cy="55" r="2"/>`).join("")}</svg>`}function Wg(n){let e=zh(n),t=Cs[e+1],i=e?Cs[e][1]:950;return`<div class="skillCard">${Gg(e)}<div><small>Мастерство</small><strong>${Rf(n)} · ${n}</strong>${t?Af(Math.max(0,n-i),t[1]-i)+`<small>До лиги «${t[0]}» ещё ${t[1]-n}</small>`:"<small>Высшая лига</small>"}</div></div>`}var wf=n=>new Date(n).toLocaleDateString("ru-RU",{day:"numeric",month:"long",timeZone:"UTC"});function $g(n,e,t=!1,i){let s=n.mine,r=t?"cup:":"ranking:",a=`<nav class="arenaTabs">${ge("ranking:0","shield","Лиги","Рейтинг мастерства",t?"":"current")}${ge("cup:0","crown","Кубок выходных","",t?"current":"")}</nav>`,o=t?`<div class="cupIntro">${Ks({banner:"cup"},54)}<div><strong>${n.active?"Идёт турнир":"Итоги турнира"} · ${wf(n.start)}</strong>
 <small>${n.active?"До "+wf(n.end):"Следующий старт "+wf(n.next)} в 00:00 UTC</small>
 <b>${s?.score||0} / ${kg} очков · ${s?.games||0} / ${Vh} матчей</b></div></div>
 <p>Первые пять матчей из общего поиска за субботу и воскресенье приносят 5, 3, 1 или 0 очков по месту. За 10 очков вы получите знамя «Солнце арены».</p>
 <details class="leagueGuide"><summary>Правила зачёта</summary><p>Засчитываем результат в момент, когда определилось ваше место. Сдача и матч короче двух раундов расходуют попытку и дают 0 очков. При равенстве выше игрок с большим числом побед, затем с меньшим числом попыток, затем тот, кто набрал очки раньше.</p></details>
 ${i?.id?n.active&&s?.games!==Vh?ge(i.active?"transfer":"find","sword",i.active?"Продолжить матч":"Найти игру","","gold wide"):"":ge("profile","team","Войти для участия","","gold wide")}`:`${s?Wg(s.score):""}
 <p>Старт — 1 000. В общем поиске важны место и сила соперников. При равных силах изменения за четыре места составляют +30, +10, −10 и −30.</p>
 <details class="leagueGuide"><summary>Все лиги и правила</summary>
 <p>Каждый соперник ниже вас по итогам матча приносит очки, каждый выше — отнимает. Победа над сильным соперником ценнее. Для гостей принимаем 1 000. Рейтинг сохраняется у игроков с аккаунтом. Слава и опыт учитываются отдельно.</p>
 <div class="leagueList">${Cs.map(([u,h],d)=>`<div>${Gg(d)}<b>${u}</b><small>${d?"от "+h:"до "+(Cs[1][1]-1)}</small></div>`).join("")}</div></details>`,l=`<div class="rankSummary"><div><strong>${s?"Ваше место · "+s.pos:"Общий зачёт"}</strong><small>Участников · ${n.total}</small></div>${ge(r+e,"wave","Обновить")}</div>`,c=u=>`<div class="rankRow ${u.mine?"mine":""} ${u.pos<4?"medal place"+u.pos:""}"><b>${u.pos}</b><span>${Rt(u.name)}${u.mine?" · вы":""}${t?"":`<small style="color:${Cs[zh(u.score)][2]}">${Rf(u.score)}${u.style?.title&&u.style.title!=="base"?" · "+yh(u.style):""}</small>`}</span><span>${u.games}</span><span>${u.wins}</span><b>${u.score}</b></div>`;return Pt(t?"Кубок выходных":"Рейтинг игроков",a+o+l+`
 ${n.total?`<div class="rankRow titles"><span>№</span><span>Игрок</span><span>Игр</span><span>Побед</span><span>Очки</span></div>${n.items.map(c).join("")}${s&&!n.items.some(u=>u.mine)?c(s):""}`:'<p class="noRanks">'+(t?"Пока нет результатов турнира.":"Пока нет зарегистрированных игроков.")+"</p>"}
 <div class="rankingPages">${e?ge(r+(e-1),"","Назад"):""}${(e+1)*25<n.total?ge(r+(e+1),"","Дальше"):""}</div>
 ${s||t?"":ge("profile","team","Мой профиль","","wide gold")}`)}function If(n,e){let t=PACK.online?e?.id?`<div class="accountIntro">${Ks(n.style,34)}<div><strong>Логин · ${Rt(e.login||n.name)}</strong><small>${e.pending.length?"Сохранение…":e.offline?"Нет связи":"Прогресс синхронизирован"}</small></div></div>${ge("ranking:0","crown","Место в рейтинге","","wide")}${ge("logout","","Выйти из аккаунта","","wide guestLink")}`:`${ge("login","team","Войти","","wide gold")}<h3>Гость на этом устройстве</h3>`:`<a class="accountLink gold" href="${PACK.url}/?account=login">Открыть сетевой профиль</a>`;return Pt("Путь стража",`${Zd(n)}${ge("season:style","crest","Изменить оформление","","wide")}${e?.id&&Number.isFinite(e.skill)?Wg(e.skill):""}${t}<label class="form">Имя в игре<input id="nickname" value="${Rt(n.name)}" maxlength="14" autocomplete="off"></label>${ge("saveName","check","Сохранить имя","","wide")}
 <div class="numbers">${[["Матчей",n.games],["В двойке",n.podium],["Побед",n.wins],["Корон",n.crowns],["Рекорд",n.best],["Печатей",n.tokens]].map(([i,s])=>`<div><strong>${s}</strong>${i}</div>`).join("")}</div>
 <h3>Последние матчи</h3>${n.history.length?n.history.map(i=>`<div class="history">${nr(i.ruler)}<div><b>${mt[i.ruler].name} · ${i.place}-е место</b><small>${fn[i.mod].name} · ${i.round} раунд.</small>${Number.isFinite(i.skill)?"<small>Мастерство "+Hg(i.skill)+"</small>":""}</div><b>${i.rated?(i.diff>0?"+":"")+i.diff+" ✦":"Без рейтинга"}</b></div>`).join(""):"<p>Здесь появятся итоги первых сражений.</p>"}`)}function Xg(n){return Pt("Путь славы",`<div class="numbers">${[hf[qo(n.fame)],n.fame+" ✦",n.tokens+" / 200"].map((e,t)=>`<div><strong>${e}</strong>${["Ступень","Слава","Печати"][t]}</div>`).join("")}</div>
 <p>Дружеские матчи и тренировка не меняют славу. За места в турнире на четверых начисляется +90 / +45 / +20 / +10 славы. При сдаче слава не начисляется. Общий рейтинг учитывает только партии через «Найти игру». Печати за пройденные рубежи поступают автоматически. Потратьте их на предводителей, пока излишки не превратились в короны.</p>
 <p>Каждый месяц слава выше 1 300 снижается до этой отметки, награды верхней части пути обновляются. Войдите в аккаунт для синхронизации прогресса.</p>
 ${ge("rulers","crown","Совет предводителей","","wide")}${ge("season:daily","star","Задания дня","","wide")}<h3>Ступени и условия</h3>
 ${hf.map((e,t)=>`<div class="milestone ${n.fame>=Ih[t]?"achieved":""}"><b>${Ih[t]} ✦ &nbsp; ${e}</b><small>${fn[t*2].name} · ${fn[t*2+1].name}</small></div>`).join("")}
 <h3>Награды пути</h3><div class="milestones">${df.map(e=>`<div class="milestone ${n.earned.includes(e)?"achieved":""}"><b>${e} ✦</b><small>${n.earned.includes(e)?"Получено":"+"+ff(e)+" печ."}</small></div>`).join("")}</div>`)}function qg(n,e,t,i=!1,s=""){let r=(c,u)=>ge("toggle:"+c,n[c]?"check":"close",u+" · "+(n[c]?"Вкл":"Выкл"),"","wide "+(n[c]?"current":"")),a=(c,u,h)=>`<div class="level">${ge("toggle:"+c,n[c]&&n[h]?"sound":"mute","",u)}
 <label><span>${u}<output id="${h}">${n[c]?n[h]+"%":"Выкл"}</output></span>
 <input type="range" data-volume="${h}" data-sound="${c}" aria-label="${u}" value="${n[h]}" min="0" max="100" step="1"></label></div>`,o=`<label class="form">Графика<select id="quality">${[["auto","Авто · подстроить под устройство"],["high","Высокая · 3D"],["low","Экономная · 3D"],["flat","Двумерное поле · 2D"]].map(([c,u])=>`<option value="${c}" ${(n.flat?"flat":n.quality)===c?"selected":""}>${u}</option>`).join("")}</select></label>`,l='<div class="audition" role="group" aria-label="Послушать музыку">'+[["northern","Лагерь"],["skirmish","Бой"],["finale","Финал"]].map(([c,u])=>`<button data-a="audition:${c}" data-track="${c}" aria-pressed="${c===s}" aria-label="Послушать · ${u}" title="Послушать · ${u}" ${n.music&&n.musicVolume?"":"disabled"}><i aria-hidden="true"></i>${u}</button>`).join("")+"</div>";return Pt(e?t?"Настройки · игра продолжается":"Пауза":"Настройки",a("music","Музыка","musicVolume")+l+a("sound","Звуки игры","sfxVolume")+o+'<div class="twoPrefs">'+r("effects","Эффекты")+r("hints","Подсказки")+"</div>"+ge("guide","help","Как играть","","wide")+(document.fullscreenEnabled&&document.documentElement.requestFullscreen?ge("fullscreen","expand","На весь экран","","wide"):"")+(i?ge("log","wave","Разбор боёв","","wide"):"")+(e?ge("book","map","Летопись","","wide")+ge("quit","gate","Покинуть турнир","","wide danger"):"")+ge("close","check",e?"Продолжить":"Готово","","wide gold"))}var Wh=["Вызов","Сквозная стрела","Шаг во тьму","Ловкие руки","Холодный расчёт","Игольчатая броня","Удар обухом","Падение кометы","Ядовитая склянка","Пляска топора","Зов горна","Цепная молния","Ледяной прыжок","Огненный залп","Снежные перья","Мёртвая хватка","Каменный панцирь","Поднять знамя","Свет родника","Сотрясение","Зов теней","Грозовой прыжок","Двойной залп","Полярное сияние","Жалящий рой","Живые корни","Благовест","Закалка","Цветение"],Hh=n=>String(n).replace(".",","),Pf=n=>n<6?"Клан":"Класс",Zg=(n,e=1,t=1)=>{let i=Le[n],s=Fo(n,e,t);return`<strong>${i.name}</strong> <b class="token">${Ha(e)} · ${i.cost} ${jo}</b><div class="tags">${i.traits.map(r=>'<span class="traitText">'+Pf(r)+" "+Hr(r)+"</span>").join("")}</div>
 <div class="stats">${et("heart",14)} ${s.hp} ${et("sword",14)} ${s.atk} ${et("target",14)} ${s.range} ${et("bolt",14)} ${Hh(s.period)} с</div><p><b class="skillName">${Wh[n]}</b> · ${i.desc}</p>`},WM=(n,e)=>{let t=Math.min(3,Math.floor(e/2)),i=Math.min(6,t*2+2);return`<div class="affinity" style="--d:${Gh[n]}"><small>${Pf(n)} <b>${e}/${i}</b></small>${et(Sf[n],17)} ${tn[n].name}<div class="pips">${Array.from({length:6},(s,r)=>`<i class="${r<e?"lit":""}"></i>`).join("")}</div></div>`};function Lf(n,e,t){return Ui(n,t)?null:{card:e.shop[t],star:Vo(n,e,t),price:js(n,e,t)}}function $h(n,e){if(!e)return'<div class="fog"><strong>Тайный обоз</strong><p>Имя и особенности бойца откроются после покупки.</p></div>';let t=e.card,i=Le[t],s=i||ti[e.building],r=t===-3,a=r?e.model==="enemy10"?"Страж маяка":"Призванная тень":Ff(e),o=e.star||1,l=n.levels?.[t]||1,c=Un(n),u=Fo(s||t,o,l),h=Wh[t]||(r?"Призыв":s?"Орудие":"Стойкость"),d=s?.desc||(r?"Помогает призывателю до конца боя. Не занимает место в строю.":"Отвлекает врагов. Учитывается при подсчёте своих особенностей."),f=i?.traits||e.traits||[],g=[["heart","Здоровье",e.live?e.hp+" / "+e.max:u.hp],["sword","Урон",u.atk],["target","Дальность",u.range],["bolt","Интервал",Hh(u.period)+" с"]];return`<div class="dossier">
   <div class="dossierHead">${mn(e.model||Ko(e))}<div><strong>${a}</strong><div><b>${Ha(o)}</b>${i?" Ур. "+l:""} ${e.price!=null?"<span>"+jo+" "+e.price+"</span>":e.live?" · В бою":""}</div></div></div>
   ${f.length?'<div class="affinities">'+f.map(_=>WM(_,c[_])).join("")+"</div>":""}
   <div class="skill"><div>${et("star",17)} <b>${h}</b><small>${t===3?"Каждый 4-й удар":i?"Заряд · "+Hh(i.cd)+" с":""}</small></div><p>${d}</p></div>
   ${s?'<div class="metrics">'+g.map(([_,m,p])=>`<div><b>${et(_,14)} ${p}</b><small>${m}</small></div>`).join("")+"</div>":""}
   ${e.gear!=null?`<div class="worn">${Va(e.gear,23)} ${Dn[e.gear].name}<small>${Dn[e.gear].desc}</small></div>`:""}
 </div>`}function Df(n,e){return Pt("Сведения о бойце",$h(n,e)+ge("close","check","В строй","","gold wide"))}var Yg=(n,e=0)=>`${Hr(n)}<p>${tn[n].desc}</p>${tn[n].levels.map((t,i)=>`<small class="${e>=i*2+2?"achieved":""}">${i*2+2} ◆ ${t}</small>`).join("")}`;function Jg(n,e=0){let t=er(n);return Pt("Летопись",`<div class="tabs">${["Бойцы","Особенности","Снаряжение","Башни","Правила"].map((i,s)=>ge("book:"+s,"",i,i,s===e?"current":"")).join("")}</div>
 ${e===0?"<p>Здоровье, урон, дальность и время между ударами. В рейтинговой игре бойцы в строю на финише получают 1 очко опыта или 2 за место в двойке. Каждые 3 очка дают уровень, максимум 6. Каждый уровень добавляет 2% к базовому здоровью и урону. Редких наёмников открывают дары.</p>":""}
 <div class="catalog">${[Le,tn,Dn,ti,fn][e].map((i,s)=>`<article>${i.model?`<button class="studyMini" data-a="study:${s+(e===3?Le.length:0)}" aria-label="Рассмотреть · ${i.name}">${mn(i.model)}<span>${et("eye",14)}</span></button>`:e===2?Va(s,48):""}<div>${e?e===1?Yg(s):`<strong>${i.name}</strong><p>${i.desc}</p>`:Zg(s,1,t[s])+`<small>Ур. ${t[s]} ${i.locked?" · Из даров":""}</small>`}</div></article>`).join("")}</div>`)}function Uf(n,e){let t=n.private?"Комната друзей":n.resuming?"Возвращаемся в матч":"Поиск игры",i=n.private&&n.code,s=n.members.length?n.members:[{name:e.name,ruler:e.selected}],r=i?n.owner?"Позовите друзей":"Вы в комнате":n.resuming?"Синхронизация…":n.count?"В поиске · "+n.count+" / 4":"Подключаемся…",a=n.resuming?"Загружаем состояние игры…":n.private?n.owner?n.count>1?"Можно начинать или подождать остальных.":"Для старта нужен ещё один игрок.":"Ждём, пока создатель начнёт игру.":"Начнём, когда соберутся четыре игрока. Без ботов.";return Pt(t,`<div class="searchBody">
${i?`<div class="inviteRow">${Ig(n.code)}<div><strong>${r}</strong>
 <div class="codeLine"><b class="invite">${n.code}</b>${ge("copy","copy","","Скопировать код")}</div>
 <small>Отсканируйте код камерой телефона или отправьте ссылку.</small></div></div>`:`<div class="signal" aria-hidden="true">${bf}${Tf}</div><strong>${r}</strong><div class="timeLine" id="searchTime">0:00</div>`}
 <div class="waiting">${Array.from({length:4},(o,l)=>{let c=s[l];return`<div class="${c?"":"vacant"}">${c?nr(c.ruler):et("team",24)}<small>${c?(n.id??0)===l?"Вы":Rt(c.name):"···"}</small></div>`}).join("")}</div>
 <p>${a}</p>
 ${n.owner&&n.private&&n.count>1?ge("roomGo","sword","Начать игру","","gold wide"):""}
 ${PACK.online&&i?"<div data-allies></div>":""}
 ${n.private&&!i?"":ge("share","copy",i?"Скопировать приглашение":"Скопировать ссылку на игру","","wide")}
 ${navigator.share&&(!n.private||i)?ge("sendLink","team","Поделиться","","wide"):""}
 ${ge("stopSearch","close",n.private?"Покинуть комнату":"Отменить поиск","","wide")}
 </div>`,"stopSearch")}function kf(n){return Pt("С друзьями",`<div class="feature">${nr(n.selected)}<div><b>${Rt(n.name)}</b><p>${mt[n.selected].name}</p></div>${ge("profile","gear","","Имя")}</div>
 <p>${PACK.online?"Создайте комнату и отправьте друзьям ссылку или введите их код. Подключиться можно с телефона и компьютера.":ji?"Все игроки должны открыть игру по адресу одного сервера в общей сети.":"Откройте файл в соседней вкладке того же браузера. Для разных устройств запустите «Круг знамён — по сети.cmd» на компьютере и откройте указанный адрес на всех устройствах."}</p>
 ${PACK.online?"<p>От 2 до 4 человек. Закрытая игра без ботов и без изменения славы.</p>":"<p>От 2 до 4 участников. Остальные места займут боты. Все бойцы начинают с первого уровня. Обычная комната без рейтинга.</p>"}
 ${ji?'<label class="duo"><input type="checkbox" id="paired">Разрешить игру на славу вдвоём</label><p>Если оба согласны, хозяин может выбрать рейтинговый матч с двумя ботами. Соперник скрыт до начала боя. Разница славы меняет награду до 15 очков.</p>':""}
 ${ge("host","team","Создать комнату","","gold wide")}${PACK.online?"<div data-allies></div>":""}<label class="form">Код приглашения<input maxlength="6" placeholder="6 символов" autocapitalize="characters" id="invite" autocomplete="off"></label>${ge("join","arrow","Присоединиться","","wide")}`)}function Nf(n){return Pt("Сбор дружины",`<div class="spread"><h2 class="invite">${n.code}</h2>${ge("copy","copy","Код")}</div>
 <p>${n.joined?"Участники · "+n.members.length+" / 4":"Подключение…"}</p>
 ${n.members.map((e,t)=>`<div class="history">${nr(e.ruler)}<div><b>${Rt(e.name)} ${e.id===n.id?"· Вы":""}</b><small>${mt[e.ruler].name}</small></div>${t===0?"Хозяин":""}</div>`).join("")}
 ${n.host&&n.members.length===2&&n.members.every(e=>e.paired)?ge("duo","star","Играть на славу","","gold wide"):""}
 ${n.host?ge("begin","sword","Дружеская игра","","wide"):"<p>Ожидаем начала матча.</p>"}${ge("cancel","gate","Выйти","","wide")}`,"cancel")}var Ko=n=>Le[n.card]?.model||ti[n.building]?.model||"wardstone",Ff=n=>Le[n.card]?.name||ti[n.building]?.name||"Лесной идол";function jg(n,e,t,i,s){let r=ge("clear","close","","Скрыть");if(s>=0)return r+Yg(s,Un(e)[s])+"<p>"+Le.filter(o=>o.traits.includes(s)).map(o=>o.name).join(" · ")+"</p>";if(i>=0){let o=e.items[i];return o==null?"":r+`<b>${Va(o,29)} ${Dn[o].name}</b><p>${Dn[o].desc}</p><small>Нажмите на бойца, чтобы передать предмет</small>`}let a=Tt(e,t);return a?r+(a.card>=0?Zg(a.card,a.star,e.levels[a.card]):`<b>${Ff(a)} ${Ha(a.star)}</b><p>${ti[a.building]?.desc||a.traits.map(o=>Hr(o)).join(" ")}</p>`)+(a.gear!=null?`<p><b>${Dn[a.gear].name}</b> · ${Dn[a.gear].desc}</p>`:"")+`<div class="tags">${a.card!==-2?ge("sell","coins","Продать за "+(ka(a)+(n.mod===2&&a.star===2&&e.soldPairs<3?2+e.soldPairs:0))+(n.mod===11?" (+1 позже)":""),"","danger"):a.fixed?"Башня закреплена":"Можно переставить"} ${a.gear!=null?ge("take","shield","Снять"):""}</div>`:""}function Kg(n,e,t){let i=e.shop[t],s=Le[i],r=js(n,e,t),a=Ui(n,t);return Pt("Лавка бойцов",$h(e,Lf(n,e,t))+(a?"":`<div class="synergyHelp"><small>Бонусы за разных бойцов в строю</small>${s.traits.map(o=>`<details><summary>${Hr(o)} · ${Un(e)[o]} в строю</summary><p>${tn[o].desc}</p>${tn[o].levels.map((l,c)=>`<small class="${Un(e)[o]>=2*c+2?"achieved":""}">${2*c+2} ◆ ${l}</small>`).join("")}</details>`).join("")}</div>`+(n.pool?"<small>В общем запасе ещё "+n.pool[i]+" шт.</small>":""))+ge("hire:"+t,"coins","Нанять за "+r,"","gold wide")+(a?"":ge("shopStudy:"+t,"eye","Рассмотреть бойца","","wide")))}function Qg(n){let e=n>=Le.length,t=n>=Le.length+ti.length,i=t?mt:e?ti:Le,s=t?Le.length+ti.length:e?Le.length:0,r=n-s,a=i[r];return a?{index:n,entity:a,group:t?"Предводители":e?"Башни":"Бойцы",i:r,offset:s,leader:t,tower:!t&&e,count:i.length,prev:s+(r+i.length-1)%i.length,next:s+(r+1)%i.length}:void 0}function Bf(n,e,t=1){let{entity:i,i:s,leader:r,tower:a}=e,o=er(n)[s]||1,l=r||a?i:Fo(s,t,o);return(r?[["heart","Здоровье",i.hp]]:[["heart","Здоровье",l.hp],["sword","Урон",l.atk],["target","Дальность",l.range],["bolt","Интервал",Hh(l.period)+" с"]]).map(([u,h,d])=>`<div><small>${h}</small><b>${et(u,17)} ${d}</b></div>`).join("")}function e1(n,e){let{entity:t,group:i,i:s,leader:r,tower:a,count:o}=e,l=er(n)[s]||1,c=r||a&&s>=4?"Действие":"Атака",u=(h,d,f)=>`<button data-a="${h}" aria-label="${d}" class="folioArrow ${f}">${et("arrow",21)}</button>`;return Pt(i,`<div class="folio">
   <div class="folioStage">
     <div id="folioMount">${mn(t.model,"folioFallback")}</div>
     ${u("studyPrev","Назад","left")}${u("studyNext","Вперёд","right")}
     <div class="folioIndex">${String(s+1).padStart(2,"0")} <i></i> ${o}</div>
     <div class="folioHelp" hidden>Потяни, чтобы повернуть</div>
   </div>
   <section class="folioStory">
     <h3>${t.name}</h3>
     ${t.traits?`<div class="tags">${t.traits.map(h=>'<span class="traitText">'+Pf(h)+" "+Hr(h)+"</span>").join("")}</div>`:""}
     <div class="folioControl" hidden>${ge("studyAction",a?"star":"sword",c,"","gold")}${!a&&t.model!=="wardstone"&&t.model!=="reikorn"?ge("studyRun","wave","В движении"):""}${ge("studyZoom","eye","","Приблизить")}</div>
     ${a||r?"":`<div class="folioGrade" role="group" aria-label="Звёзды после объединения"><small>Ур. ${l}</small>${[1,2,3,4].map(h=>`<button data-a="studyRank:${h}" aria-pressed="${h===1}" aria-label="Показать ранг ${h}">${h} <span>★</span></button>`).join("")}</div>`}
     <div class="folioStats" aria-live="polite">${Bf(n,e)}</div>
     <div class="folioPower"><b>${r?"Талант предводителя":a?"Свойство постройки":Wh[s]}</b><p>${t.desc}</p></div>
     ${r?"<small>"+t.quest+"</small>":""}
   </section>
 </div>`,"studyBack")}function Of(n,e=!1){let t=mt[n.ruler];return Pt(t.name,`<div class="feature">${nr(n.ruler)}<div>${Ga(n.hp)}<p>${t.desc}</p></div></div><h3>${t.quest}</h3>
 ${t.goals.map((i,s)=>`<div class="milestone ${n.stage>s?"achieved":""}"><b>${n.rewardNames[s]||"Дар "+(s+1)}</b><small>${Math.min(i,n.quest)} / ${i}</small></div>`).join("")}
 ${n.choices&&e?"<p>Награду можно забрать во время расстановки.</p>":n.choices?"<h3>Выберите один дар</h3>"+n.choices.map((i,s)=>`<button class="reward" data-a="choice:${s}"><strong>${i.name}</strong><p>${i.desc}</p></button>`).join(""):ge("close","check","В строй","","gold wide")}`)}function t1(n,e){let i=e.reports.slice().reverse().map((s,r)=>{let{round:a,enemy:o,damage:l,win:c,duration:u,phantom:h,out:d,side:f}=s,g=n.players[o],_=c==null?"Ничья":c?"Победа":"Поражение",m=Math.max(1,...f.map(p=>p.amount));return`<details class="report" ${r?"":"open"}><summary>${a} · ${Rt(g.name)} ${h?"(эхо)":""} <b class="${c?"achieved":""}">${_} ${l?"−"+l+" ♥":d?"−"+d+" ♥":""}</b></summary>
   <div class="spread"><small>Бой длился ${u.toFixed(1)} с</small><small>Нанесённый урон</small></div>
   ${f.map(p=>`<div class="history">${mn(p.model)}<div><b>${Rt(p.name)}</b> <span class="token">${Ha(p.star)}</span>${Af(p.amount,m)}</div><b>${p.amount}</b></div>`).join("")||"<p>Отряд не нанёс урона.</p>"}
   </details>`}).join("");return Pt("Разбор боёв",`<p>Урон вашего отряда по здоровью противника. Щиты поглощают часть удара до подсчёта урона.</p>${i}`,e.place?"scores":"close")}function $M(n,e){let t=n.phase==="end",i=t?n.star||Mf(n.players):Mf([e]);if(!i||!Le[i.card])return"";let s=Le[i.card],r=n.players[i.owner];return`<section class="bestFighter">${mn(s.model)}
 <div><small>${et("crown",16)} ${t?"Лучший боец матча":"Лучший в вашем отряде"}</small>
 <strong>${s.name} <i>${Ha(i.star)}</i></strong>
 <span>${Rt(r.name)} · ${i.rounds} раунд.</span></div>
 <div><b>${i.damage.toLocaleString("ru-RU")}</b><small>урона</small><span>Побеждено · ${i.kills}</span></div></section>`}function XM(n){if(!n)return"";let{skill:e,progress:t,cup:i}=n,s=[];return Number.isFinite(e)&&s.push("Мастерство "+Hg(e)),t?.xp&&s.push("Опыт сезона +"+t.xp),t?.quests?.length&&s.push("Задания дня · "+t.quests.join(", ")),t?.unlocks?.length&&s.push("Получено · "+t.unlocks.join(", ")),i&&s.push(`Кубок +${i.points} · Всего ${i.score} · Матч ${i.number}/${Vh}`),i?.unlocked&&s.push("Открыто знамя «Солнце арены»"),s.length?'<div class="rewardSummary">'+s.map(r=>"<span>"+Rt(r)+"</span>").join("")+"</div>":""}function n1(n,e,t,i){return Pt(e.place===1?"Знамя удержано!":e.place+"-е место",`<div class="spread"><b>${fn[n.mod].name}</b><span>Раунд ${n.round}</span></div>
 ${$M(n,e)}
 <div class="numbers">${[["Побед",e.wins],["Слияний",e.merges],["Побеждено",e.kills]].map(([s,r])=>`<div><strong>${r}</strong>${s}</div>`).join("")}</div>
 ${n.players.slice().sort((s,r)=>(s.place||0)-(r.place||0)||r.hp-s.hp).map(s=>`<div class="history ${s===e?"achieved":""}">${Go(mt[s.ruler].model,s.style,46)}<div><b>${Rt(s.name)}${s===e?" · Вы":""}</b><small>${mt[s.ruler].name} · ${yh(s.style)}</small></div>${Ks(s.style,24)}${s.place?s.place+"-е место":Ga(s.hp)}</div>`).join("")}
 ${XM(t)}<p>${t?.rated?`Слава ${t.diff>0?"+":""}${t.diff} ✦ &nbsp; · &nbsp; Печати +${t.tokens} &nbsp; · &nbsp; Короны +${t.crowns+(t.progress?.crowns||0)}`:"Без изменения рейтинга"}</p>
 ${t?.ups.length?"<p>Новый уровень · "+t.ups.map(s=>Le[s].name).join(", ")+"</p>":""}
 ${ge("log","wave","Разбор боёв","","wide")}
 <div class="matchActions">${n.phase!=="end"?ge("watch","eye","Продолжить наблюдение","","wide gold"):i?PACK.online?ge("newSearch","sword","Найти новую игру","","wide gold"):"":ge("replay","sword","Снова в бой","","wide gold")}
 ${ge("quit","gate",i&&n.phase!=="end"?"Покинуть турнир":"В главное меню","","wide")}</div>`,n.phase==="end"?"":"watch")}function i1(n,e,t,i,s,r,a,o){let l=n.players[e],c=n.players[t],u=mt[l.ruler],h=fn[n.mod],d=n.phase,f=d==="deploy",g=d==="fight",_=n.pairs.find(re=>re.includes(t))||n.pairs[0],m=_.find(re=>re!==t),p=[l,...n.players.filter(re=>re!==l)].map(re=>`<button data-a="view:${re.id}" class="person ${t===re.id?"seen":""} ${re.id===m&&!(n.paired&&f)?"opponent":""} ${re.hp?"":"out"}" title="${Rt(re.name)} · ${mt[re.ruler].name}">${Go(mt[re.ruler].model,re.style,52)}<div><b>${re===l?"Вы":Rt(re.name)}</b><small>${mt[re.ruler].name}</small>${Af(re.hp,re.maxHp)}</div>${re.hp?Ga(re.hp):"<b>#"+re.place+"</b>"}${re.ready&&f?et("check",12):""}</button>`).join(""),w=f?"Расстановка":g?"Сражение":"Итоги",M=`<div class="clock"><small>Раунд ${n.round}</small><strong>${w}</strong><b class="seconds"></b><i class="meter"><u class="tick"></u></i></div>`,T=ge("task","crown",l.choices?"Выбрать дар":u.name+" · "+(l.stage<3?Math.min(l.quest,u.goals[l.stage])+"/"+u.goals[l.stage]:"✓"),u.desc,"task "+(l.choices?"gold":""))+(l.ruler===9&&f?ge("mark","target",o?"Укажите клетку":"Метка","","task "+(o?"current":"")):""),E=Un(c),b=tn.map((re,ye)=>ye).filter(re=>E[re]).sort((re,ye)=>E[ye]-E[re]).map(re=>`<button class="sign ${E[re]>=2?"active":""}" data-a="trait:${re}" title="${tn[re].name}">${Hr(re)}<b>${E[re]}<small>/${Math.min(6,Math.floor(E[re]/2)*2+2)}</small></b></button>`).join(""),C=l.items.map((re,ye)=>`<button class="item" data-item="${ye}" title="${Dn[re].name} · ${Dn[re].desc}">${Va(re,30)}<span>${Dn[re].name}</span></button>`).join(""),A=`<b class="size">${et("team",16)} ${Ba(c)}/${Nr(n,c)}</b>`,v=`<div class="boardtitle">${Tf} Круг знамён</div>
 <div class="people">${p}</div>
 <button class="condition" data-a="rule"><small>Правило матча</small><strong>${h.name}</strong><p>${h.desc}</p></button>
 <div class="tools">${ge("settings","gear","","Меню")+ge("guide","help","","Правила")+ge("book","map","","Летопись")+ge("audio",i.sound||i.music?"sound":"mute","","Звук")}</div>`,x=a?"":ge("speed","bolt","×"+s,"Скорость боя","turbo"),S=`${M}<div class="quest">${T}</div><div class="spread">${t===e?"Ваш отряд":Rt(c.name)} ${A}</div><div class="signs">${b||"<small>Выставьте бойцов</small>"}</div>
 <div class="stash"><small>Снаряжение</small>${C||"<p>Пока нет предметов</p>"}</div>
 <div class="footnote">${r?"Тренировка":n.paired?"Дуэль за славу":a?PACK.online?"Онлайн":"С друзьями":"Турнир"} ${x}</div>`,R=`<div class="people ${PACK.online&&a?"livePeople":""}">${p}</div>${M}${ge("settings","gear","","Меню")}`,D=`${A}${ge("rule","map","",h.name)}${T}${x}<div class="miniitems">${C}</div><div class="signs">${b}</div>`,U=l.bench.map((re,ye)=>`<button class="slot" data-cell="${40+ye}" aria-label="${re?Ff(re):"Пустая ячейка"}">${re?mn(Ko(re))+"<b>"+Ha(re.star)+(re.gear!=null?" ◆":"")+"</b>":"<i>◇</i>"}</button>`).join(""),F=l.shopPending?'<div class="reshuffle" role="status"><i></i><i></i><i></i><b>Обновляем лавку…</b></div>':l.shop.map((re,ye)=>{let Ie=Le[re],se=js(n,l,ye),O=Ui(n,ye),q=Vo(n,l,ye),V=!O&&[...l.field,...l.bench].some(oe=>oe?.card===re&&oe.star===q),J=O?"Тайный обоз":Ie.name,Q=O?"":", клан "+tn[Ie.traits[0]].name+", класс "+tn[Ie.traits[1]].name+", "+Wh[re];return`<div class="lot"><button data-slot="${ye}" class="buy cost${se} ${se>l.gold?"expensive":""} ${V?"pair":""}" aria-label="Нанять · ${J}${Q} · ${se} янтаря">
   ${O?"<em>?</em>":mn(Ie.model)}<div><b style="--chars:${J.length}">${O?"Обоз":J}</b><div class="tags">${O?"":Ie.traits.map(oe=>Hr(oe,!1)).join("")}${q===2?"★★":""}</div>${O?"":`<small style="color:${Gh[Ie.traits[0]]}">${tn[Ie.traits[0]].name}</small>`}</div>
   <span class="cost">${jo}${se}</span>${V?'<span class="up">⬆</span>':""}</button><button class="info" data-a="info:${ye}" aria-label="Сведения · ${J}"><i>i</i></button></div>`}).join(""),B=l.place?ge("scores","crown","Итоги"):t!==e?ge("view:"+e,"eye","К себе"):f?ge("ready",l.ready?"close":"sword",l.ready?"Назад":"К бою",l.ready?"Отменить готовность · Пробел":"Готовность · Пробел",l.ready?"":"gold"):g?`<span class="wait">${et("sword",17)} Автобой</span>`:a?"Новый раунд":ge("go","arrow","Дальше"),j=`<div class="bench"><small>Резерв</small>${U}<small>${l.bench.filter(Boolean).length} / 5</small></div>
 <div class="market"><div class="cash">${jo}<b>${l.gold}</b><small>Янтарь</small></div>
 <div class="cards">${F||"<span>Отряд выбыл из турнира</span>"}<div class="sellarea">${et("coins",22)} Продать</div></div><div class="go">${B}</div></div>`,W=c.last,he=o?"Укажите клетку для удара":t!==e?"Вы смотрите поле · "+Rt(c.name):f&&l.ready?"Ждём соперников…":n.paired&&f?"Соперник откроется в бою":i.hints&&f&&n.round===1&&l.bought===0?"Нажмите на карту в лавке или перетащите на поле":g&&i.hints&&n.round===1?"Покупки в бою попадают в резерв":"",fe=d==="result"&&W?`<div class="result ${W.win===!1?"defeat":""}"><strong>${W.win==null?"Ничья":W.win?"Победа":"Поражение"}</strong>${W.damage?"−"+W.damage+" здоровья":"Раунд "+n.round}${W.earned?" &nbsp; +"+W.earned+" янтаря":""}</div>`:he?`<span class="hint">${he}</span>`:"";return{left:v,right:S,top:R,pocket:D,banner:fe,dock:j}}var gn=n=>document.querySelector(n),ZM='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11a9 9 0 1 0-2 7M21 4v7h-7"/></svg>',Qi=(n,e,t,i="",s=t)=>`<button type="button" data-social="${n}" data-ref="${Rt(e)}" aria-label="${Rt(t)}" title="${Rt(t)}">${n==="list"?ZM:i?et(i,16):""}${Rt(s)}</button>`,Xh=n=>n.code&&!n.mine,Wa=n=>n.status==="in"||Xh(n);function YM(n,e,t){let{ref:i,name:s,status:r}=n,a=mt[n.ruler]||mt[0],o=a.name,l="";return r==="in"?(o="Заявка в друзья",l=Qi("accept",i,"Принять")+Qi("remove",i,"Отклонить заявку","close","")):r==="out"?(o="Заявка отправлена",l=Qi("remove",i,"Отозвать")):!e&&Xh(n)?(o="Зовёт в комнату",l=Qi("join",i,"Войти в комнату","sword","Войти")+Qi("dismiss",i,"Отклонить приглашение","close","")):t===i?(o="Убрать из друзей?",l=Qi("remove",i,"Убрать")+Qi("keep",i,"Оставить в друзьях","close","")):(e?.members.some(c=>c.name===s)?o="Уже в комнате":e?.count>=4?o="Комната полна":e&&n.mine&&n.code===e.code?o="Приглашение отправлено":l=Qi("invite",i,e?"Позвать в комнату":"Создать комнату и позвать","team","Позвать"),e||(l+=Qi("confirm",i,"Убрать из друзей","close",""))),`<div class="allyRow ${Wa(n)?"allyNew":""}">${mn(a.model,"portrait")}<div><b>${Rt(s)}</b><small>${o}</small></div>${l}</div>`}function JM({cloud:n,notify:e,run:t,beginOnline:i,sound:s,state:r}){let a=null,o=[],l=0,c=!1,u="",h="",d=null,f=!1,g="";function _(){let M=o.filter(Wa),T=r().room,E=gn('#home [data-a="room"]');E&&(M.length?E.dataset.requests=String(M.length):delete E.dataset.requests);let b=gn("[data-allies]");if(!b)return;if(!a){b.innerHTML=T?"":ge("profile","team","Войти для списка друзей","","wide");return}let C=o.filter(D=>D.status==="friend"),A=b.querySelector("details");A||(b.innerHTML=`<details><summary>${et("team",19)}<span></span><b></b></summary>
      <section><div class="allyHead"><small>${T?"Выберите друга для приглашения":"Добавить по игровому имени"}</small>${Qi("list","","Обновить список","","")}</div>
      ${T?"":`<form class="allySearch"><input id="friendName" aria-label="Игровое имя друга" placeholder="Имя друга" value="${Rt(h)}" maxlength="14" minlength="2" required autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit">Добавить</button></form>`}
      <small class="allyFeedback" role="status"></small><div class="allyList"></div></section></details>`,A=b.querySelector("details"),A.open=!!(M.length||T&&C.length),A.addEventListener("toggle",()=>{A.open&&Date.now()-l>2500&&m()})),A.querySelector("summary span").textContent=(T?"Пригласить друзей":"Друзья")+(C.length?" · "+C.length:"");let v=A.querySelector("summary b");v.textContent=M.length||"",A.querySelector(".allyFeedback").textContent=g||(c?"Обновляем список…":""),A.querySelector("section").setAttribute("aria-busy",String(c));let x=A.querySelector(".allyList"),R=o.slice().sort((D,U)=>Number(Wa(U))-Number(Wa(D))).map(D=>YM(D,T,u)).join("")||(c||g?"":`<small>${T?"Добавьте друзей перед созданием комнаты. Сейчас можно поделиться ссылкой.":"После принятия заявки вы сможете приглашать друг друга в игру."}</small>`);x._rows!==R&&(x.innerHTML=R,x._rows=R)}async function m(M="list",T={}){if(!a||c&&M==="list")return;if(c&&f){e("Дождитесь ответа сервера.");return}let E=a,b=c={};f=M!=="list",g="",f&&_();try{let C=await Ki({op:"social",id:E,action:M,...T});if(a!==E||n.id!==E||c!==b)return;if(C.error){g=C.error;return}if(!Array.isArray(C.contacts)){g="Список пока недоступен.";return}let A=o;o=C.contacts;let v=o.find(S=>Xh(S)&&!A.some(R=>R.ref===S.ref&&R.code===S.code));M==="request"&&(h="",gn("#friendName")&&(gn("#friendName").value=""));let x={request:"Заявка отправлена",accept:"Друг добавлен",invite:"Приглашение отправлено"}[M];if(x?e(x,1800):v&&!r().g&&!r().room&&!r().dialog&&e(v.name+" приглашает в игру · Откройте «С друзьями»",3600),o.some(S=>Wa(S)&&!A.some(R=>R.ref===S.ref&&Wa(R)&&R.code===S.code))){let S=gn("[data-allies] details");S&&(S.open=!0)}}catch{g="Нет связи. Обновите список позже."}finally{c===b&&(f&&g&&e(g,3200),l=Date.now(),c=!1,f=!1,_())}}function p(){n.id!==a&&(a=n.id,o=[],c=f=!1,l=0,h=u=g="",d=null,gn("[data-allies]")?.replaceChildren());let{g:M,room:T}=r(),E=gn("[data-allies]");if(d&&(T!==d.room||M)&&(d=null),_(),!(!a||document.hidden||M||T&&!E))if(d&&T.code){let b=d.ref;d=null,m("invite",{ref:b,code:T.code})}else Date.now()-l>(E?4200:18e3)&&m()}document.addEventListener("input",M=>{M.target.id==="friendName"&&(h=M.target.value)}),document.addEventListener("submit",M=>{M.target.matches(".allySearch")&&(M.preventDefault(),m("request",{name:gn("#friendName").value}))}),document.addEventListener("click",M=>{let T=M.target.closest("[data-social]");if(!T||a!==n.id||!a)return;let{social:E,ref:b}=T.dataset,C=o.find(x=>x.ref===b),{room:A,g:v}=r();if(!(v||f||!C&&E!=="list")){if(s("click"),u=E==="confirm"?b:"",E==="confirm"||E==="keep"){_();return}if(E==="join"){!A&&Xh(C)&&i("join",C.code);return}if(E==="invite"&&!A){t("host"),r().room&&(d={ref:b,room:r().room});return}m(E,{ref:b,code:A?.code})}});let w=new MutationObserver(p);for(let M of[gn("#home"),gn("#modal")])w.observe(M,{childList:!0});document.addEventListener("visibilitychange",p),setInterval(()=>{!document.hidden&&!r().g&&a&&!c&&(gn("[data-allies]")||Date.now()-l>=18e3)&&p()},5e3)}var zf=[["👋","Привет!"],["⚔️","В бой!"],["👏","Браво!"],["🔥","Огонь!"],["😮","Ого!"],["🤝","Хорошая игра!"]],jM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20 3 22l1-5a10 10 0 1 1 3 3Z"/><path d="M9 8v1m6-1v1m-8 4q5 7 10 0"/></svg>';function KM({state:n,sound:e,notify:t}){let i=gn("#match"),s=document.createElement("div"),r=document.createElement("div"),a=0,o=!1;s.className="rallyTray",s.hidden=!0,r.className="rallyFeed",r.setAttribute("role","status"),s.innerHTML=zf.map(([d,f],g)=>`<button data-react="${g}"><i>${d}</i>${f}</button>`).join("")+'<button data-react="mute" aria-pressed="false">Скрыть чужие реакции</button>',i.append(s,r);let l=()=>gn(".rallyButton");function c(d){s.hidden=!d,l()?.setAttribute("aria-expanded",String(d))}function u(d,f){let{g,id:_}=n(),m=g?.players[d];if(!m||!zf[f]||g.phase==="end"||o&&d!==_)return;let[p,w]=zf[f],M=document.createElement("div"),T=d===_?"Вы":m.name;M.innerHTML=`<b>${p}</b><span><small>${Rt(T)}</small>${w}</span>`,M.dataset.sender=String(d),r.querySelector('[data-sender="'+d+'"]')?.remove(),r.append(M),setTimeout(()=>M.remove(),2900)}let h=()=>{let{g:d,id:f,room:g}=n(),_=gn("#dock .bench>small:first-child");if(g&&(g.onReact=(p,w)=>{g===n().room&&u(p,w)}),!_||!d||d.players[f]?.place){c(!1);return}let m=document.createElement("button");m.className="rallyButton",m.title="Быстрые реакции",m.setAttribute("aria-label",m.title),m.setAttribute("aria-expanded",String(!s.hidden)),m.innerHTML=jM+"<span>Реакции</span>",_.replaceWith(m)};new MutationObserver(h).observe(gn("#dock"),{childList:!0}),new MutationObserver(()=>{i.hidden&&(c(!1),r.replaceChildren(),a=0)}).observe(i,{attributes:!0,attributeFilter:["hidden"]}),new MutationObserver(()=>{gn("#veil").hidden||c(!1)}).observe(gn("#veil"),{attributes:!0,attributeFilter:["hidden"]}),document.addEventListener("pointerdown",d=>{!s.hidden&&!d.target.closest(".rallyButton,.rallyTray")&&c(!1)},{passive:!0}),document.addEventListener("keydown",d=>{d.key==="Escape"&&!s.hidden&&(d.stopPropagation(),c(!1),l()?.focus())},!0),document.addEventListener("click",d=>{let f=d.target.closest(".rallyButton,[data-react]");if(!f)return;let{g,id:_,room:m}=n();if(!g||g.players[_]?.place)return;if(f.classList.contains("rallyButton")){e("click"),c(s.hidden);return}if(f.dataset.react==="mute"){o=!o,f.textContent=o?"Показывать чужие реакции":"Скрыть чужие реакции",f.setAttribute("aria-pressed",String(o)),o&&r.replaceChildren();return}if(c(!1),a>Date.now()){t("До следующей реакции · "+Math.ceil((a-Date.now())/1e3)+" с",950);return}let p=Number(f.dataset.react);e("click"),a=Date.now()+4200,u(_,p),m?.react(p)})}function s1(n){PACK.online&&JM(n),KM(n)}var me=n=>document.querySelector(n),f1=(n,e)=>{let t=me("#"+n);t._value!==e&&(t.innerHTML=e,t._value=e)},de=Zo(),Sn=new Rh,r1=new Ah(me("#flat")),p1=!1,qa=!1,Bn,Qe,Is,Ae,ie,Xt=0,qt=0,$r=1,_i=0,ir=0,xi="",es,Ze="",Hf=-1,Jh=null,Fn=-1,Bi=-1,Xa=-1,il=-1,ts=!1,wn=null,jh=[],$a=-1,a1,el,o1=performance.now(),qh=0,at=()=>ie?.players[Xt],Xn=n=>Sn.play(n),l1=n=>Xn({buy:"build",sell:"sell",move:"move",equip:"equip",unequip:"equip",ready:"ready",choice:"learn"}[n]||"click"),Qh=()=>{Sn.apply(de),document.body.classList.toggle("calm",!de.effects),Bn&&(Bn.reduced=!de.effects)},ot=(n,e=2400)=>{let t=me("#toast");t.hidden=!1,t.textContent=n,clearTimeout(a1),a1=setTimeout(()=>t.hidden=!0,e)},ut=new kh(de,()=>{if(Qh(),Xr(),!ie)ns();else if(es?.matchId&&ut.id){let n=de.history.find(e=>e.matchId===es.matchId);if(n){Object.assign(es,n);let e=Ze==="scores"&&me("#modal .popbody");if(e){let t=e.scrollTop;sl(),me("#modal .popbody").scrollTop=t}}}},ot),Gr=()=>{if(ut.id)return ut.save();uf(de)||ot("Браузер заблокировал сохранение прогресса")},Lt=null,m1="",g1=0;function ns(){me("#match").hidden=!0,me("#home").hidden=!1,document.body.classList.remove("inplay");let n=me("#figure");me("#home").innerHTML=Ng(de,ut),n&&me("#figure").replaceWith(n),rl()}function rl(){let n=mt[de.selected].model,e=!!Qe&&!de.flat&&!qa;if(document.body.classList.toggle("hasModels",e),me("#chair").innerHTML=Fg(de),me("#still").innerHTML=mn(n),me("#still").hidden=e,me("#figure").hidden=!e,Ze==="study"&&Lt){let t=me("#folioMount");t&&(t.classList.contains("live")!==e||e&&!t.contains(me("#figure")))&&v1()}else Qe?.change(n)}function v1(){let n=me("#folioMount");if(!n||!Lt)return;let e=!!Qe&&!de.flat&&!qa;n.classList.toggle("live",e),me("#modal").classList.add("gallery");for(let t of document.querySelectorAll(".folioHelp,.folioControl"))t.hidden=!e;if(e){me("#figure").hidden=!1,n.append(me("#figure")),Qe.change(Lt.entity.model),Qe.studying=!0,Qe.level=Lt.rating||1;for(let i of document.querySelectorAll(".folioControl [aria-pressed]"))i.setAttribute("aria-pressed","false");let t=me('.folioControl [data-a="studyZoom"]');t&&(t.setAttribute("aria-label","Приблизить"),t.title="Приблизить"),Qe.setZoom(!1),Qe.running=!1,Qe.travel=0,me("#figure").setAttribute("aria-label",Lt.entity.name+". Повернуть стрелками, показать действие пробелом")}}function x1(){if(!Lt)return;let n=me(".showman"),e=me("#figure");n&&e&&(n.append(e),e.setAttribute("aria-label","Предводитель. Нажмите для показа действия или потяните для поворота"),e.hidden=de.flat||qa||!Qe),Qe&&(Qe.studying=Qe.running=!1,Qe.travel=0,Qe.attack=null,Qe.level=1,Qe.setZoom(!1),Qe.change(mt[de.selected].model)),Lt=null}function Zh(n,e){let t=Qg(n);t&&(Ze!=="study"&&(g1=me("#modal .popbody")?.scrollTop||0,m1=e||(t.leader?"ruler:"+t.i:"book:"+(t.tower?3:0))),gt("study",e1(de,t),!0),Lt=t,v1())}function gt(n,e,t=!1){n!=="settings"&&Sn.preview&&Sn.audition(""),Lt&&(n==="study"?me(".showman").append(me("#figure")):x1()),Ze!==n&&(me("#toast").hidden=!0),Ps(),yi=null,Ze=n;let i=me("#modal");i.className=t?"big":"",i.innerHTML=e,me("#veil").hidden=!1,i.querySelector(".popbody").scrollTop=0}function kn(){Sn.preview&&Sn.audition(""),x1(),Ze="",me("#veil").hidden=!0,me("#modal").innerHTML=""}function Xf(){if(Jh===null)return;let{code:n,paired:e}=Jh;Jh=null,gt("room",kf(de)),me("#invite").value=n,me("#paired")&&(me("#paired").checked=e)}function Gf(){if(!Ze)return;let n=me("#modal .pophead button");n&&Nn(n.dataset.a)}function Rs(n,e=""){if(!PACK.online){let i=PACK.url+(n==="find"?"/?play=1":"/?friends=1");location.assign(i);return}if(Ae)return;let t=Ae=new Fh((i,s)=>{if(Ae===t){if(i==="queue"){let r=Ze==="queue"&&me("#modal .popbody"),a=Uf(t,de);(!r||me("#modal")._queue!==a)&&(gt("queue",a),me("#modal")._queue=a),y1()}if(i==="notice"&&ot(s),i==="orders"&&me("#match").classList.toggle("submitting",s),i==="slow"&&(me("#networkNote").hidden=!s,s&&ot("Восстанавливаем соединение…")),(i==="error"||i==="closed")&&(nl(),i==="error"&&ot(s,4200)),i==="game"){let r=ie,a=!ie;if(!s.state){Math.abs(_i-s.left)>.25&&(_i=s.left);return}ie=s.state,a&&(Xt=s.id,qf("online"),Xn("learn"));let o=at();o.style||(o.style=de.style),r?.phase==="deploy"&&qt===Xt&&ie.round===r.round&&Bn?.confirm(r.players[Xt],o);let l=o.merges-(r?.players[Xt]?.merges||0);!a&&l>0&&Wf(l),a||r.phase!==ie.phase||r.round!==ie.round||o.place&&!es?(tu(s.left,s.ttl),a&&!o.place&&ot((ie.round>1?"Вы снова в матче":oh(ie,Ae.game))+" · "+fn[ie.mod].name,2400)):(!ie.players[qt]?.hp&&ie.phase==="deploy"&&(qt=o.hp?Xt:ie.pairs[0][0]),Ze==="task"&&r.players[Xt].stage!==o.stage&&kn(),_i=s.left,ir=s.ttl,kt(),eu())}}});t.start(n,de,e),gt("queue",Uf(t,de))}function y1(){if(!Ae?.online||Ze!=="queue")return;let n=me("#searchTime"),e=Math.max(0,Math.floor((Date.now()-Ae.started)/1e3));if(!n)return;let t=Ae.wait!=null?"Старт через "+Math.max(0,Math.ceil((Ae.startAt-Date.now())/1e3))+" с":String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0");t!==n.textContent&&(n.textContent=t)}function Wf(n){Xn("pair"),ot(n===1?"Бойцы объединились!":"Объединений подряд · "+n,1e3)}async function c1(n=!1){let e=yf(Ae?.code);if(n&&navigator.share)try{await navigator.share({url:e,title:"Круг знамён",text:Ae.code?"Вступайте в мою комнату по ссылке. Код "+Ae.code:"Жду соперников в «Круге знамён». Нажмите «Найти игру»."});return}catch(t){if(t.name==="AbortError")return}navigator.clipboard?.writeText?navigator.clipboard.writeText(e).then(()=>ot("Ссылка скопирована")).catch(()=>ot(e,8e3)):ot(e,8e3)}function h1(n=""){try{Ae=new Ph(n,{name:de.name,ruler:de.selected,style:de.style,paired:ji&&!!me("#paired")?.checked,fame:de.fame,levels:Array(29).fill(1)},QM),gt("lobby",Nf(Ae))}catch{ot("Не удалось создать комнату в этом браузере")}}function tl(n=!1){Ae?.host&&Ae.send(ie,_i,n)}function QM(n,e){if(Ae){if(n==="lobby"&&!ie&&gt("lobby",Nf(Ae)),n==="lost"||n==="leave"||n==="full"){let t=n==="lost"?"Комната не найдена или потеряна связь":n==="full"?"Все места заняты или матч уже начался":"Хозяин закрыл комнату";if(ie?.phase==="end"){Ae.close(),Ae=null,sl();return}nl(),ot(t,3500);return}if(n==="notice"&&ot(e),n==="state"){let t=ie;ie=e.state,t||(Xt=Ae.members.findIndex(i=>i.id===Ae.id),qf("room")),t?.round===ie.round&&ie.fights.forEach((i,s)=>{i.frames??=t.fights[s]?.frames}),!t||t.round!==ie.round||t.phase!==ie.phase?tu(e.left):(_i=e.left,kt(),eu())}if(n==="resync"&&tl(!0),n==="action"&&ie&&e.round===ie.round&&e.phase===ie.phase&&!ie.players[e.id].bot){let t=Fr(ie,e.id,e.action);t?Ae.post({type:"notice",text:t},Ae.members[e.id].id):(kt(),tl())}if(n==="drop"&&ie&&ie.players[e]?.hp&&!ie.players[e].bot){let t=ie.players[e];t.bot=!0,ie.phase==="deploy"&&!t.ready&&zd(ie,e),ot(t.name+" покидает игру. Управление у бота."),kt(),tl()}}}function qf(n){kn(),xi=n,qt=Xt,es=null,$r=1,Hf=-1,me("#home").hidden=!0,me("#match").hidden=!1,document.body.classList.add("inplay"),me("#toast").hidden=!0}function Qo(n,e=de.selected,t,i=!1){let s=crypto.getRandomValues(new Uint32Array(1))[0];n==="play"&&(t=s%(2*qo(de.fame)+2));let r=n==="room"?Ae.members:[{name:de.name,ruler:e,levels:er(de)}];i&&(t=s%(2*qo(Math.min(...r.map(a=>a.fame)))+2)),Xt=0,ie=N0({mod:t,seed:s,humans:r}),r.forEach((a,o)=>{ie.players[o].style=a.style||de.style}),i&&(ie.paired=r.map(a=>a.fame)),qf(n),tu()}function nl(){Sn.phase("menu"),ut.id&&(ut.active=null,setTimeout(()=>ut.refresh(),650)),Ae?.close(),Ae=null,me("#match").classList.remove("submitting"),me("#networkNote").hidden=!0,kn(),on(),ie=null,es=null,xi="",ns()}function sl(){gt("scores",n1(ie,at(),es,xi==="room"||xi==="online"))}function eu(){let n=at();!n.place&&n.choices&&ie.phase==="deploy"&&!n.ready&&n.stage!==Hf&&!Ze&&(Hf=n.stage,Xn("learn"),gt("task",Of(n)))}function tu(n,e){on(),$a=-1,el=-1;let t=at(),i=ie.phase,s=i==="deploy",r=!!t.place&&!es;Sn.phase(r?"end":i,ie.players.filter(o=>o.hp>0).length<=2),(Ze==="task"||Ze==="offer"||Ze==="scout"||Ze==="study")&&kn(),i==="fight"&&(Xn("wave"),me("#toast").hidden=!0),!r&&!t.place&&i==="result"&&Xn(t.last?.win==null?"move":t.last.win?"clear":"leak"),(s||!ie.pairs.some(o=>o.includes(qt)))&&(qt=t.hp?Xt:ie.pairs[0][0]);let a=Math.max(0,...ie.fights.map(o=>o.duration));if(ir=s?xi==="train"&&!t.place?1/0:Math.min(30,10+ie.round*5)+(xi==="play"&&!de.games?10:0):i==="fight"?Math.max(a+.65,1.3):i==="result"?3.6:0,e!=null&&(ir=e),_i=n??ir,s&&ie.round===1&&de.hints&&(!Ae?.online||_i>12)&&ot(oh(ie,Ae?.game)+" · "+fn[ie.mod].name+" · "+fn[ie.mod].desc,3e3),t.place&&!es){let o=ie.paired?Math.max(-15,Math.min(15,Math.round((ie.paired[1-Xt]-ie.paired[Xt])/100))):0,l=xi==="online",c=l?Ae.game:ut.id?"local:"+crypto.randomUUID():null,u=c&&de.history.find(h=>h.matchId===c);es=u?{tokens:0,crowns:0,ups:[],...u}:pg(de,t,ie.mod,ie.round,xi==="play"||!!ie.paired||l&&!Ae.private,o,c,ie.players.length,!ut.id,{ranked:l&&!Ae.private}),ut.id&&l&&ut.refresh(),ut.id&&!l&&!u&&ut.queue({op:"finish",result:{game:c,round:ie.round,mod:ie.mod,ruler:t.ruler,wins:t.wins,place:t.place,rated:xi==="play",cards:t.field.filter(h=>h?.card>=0).map(h=>h.card)}}),Xn(t.place===1?"won":"lost"),sl()}else i==="end"&&sl();kt(),eu(),tl(i==="fight")}function _1(){!ie||Ae&&!Ae.host||ie.phase==="end"||(ie.phase==="deploy"?B0(ie):ie.phase==="fight"?O0(ie):Od(ie),tu())}function si(n){if(!ie||at().place)return;let e=at(),t=e.merges;if(Ae?.online){let i=Ae.order(ie,Xt,n);if(i.error){ot(i.error),on(),kt();return}n.type==="choice"&&kn(),ie=i.state,at().merges>t?Wf(at().merges-t):l1(n.type),on(),kt();return}if(Ae&&!Ae.host)Ae.post({type:"action",round:ie.round,phase:ie.phase,action:n});else{let i=Fr(ie,Xt,n);if(i){ot(i),kt();return}tl()}n.type==="choice"&&kn(),e.merges>t?Wf(e.merges-t):l1(n.type),on(),kt(),(!Ae||Ae.host)&&eu()}function on(){Ps(),yi=null,Fn=Bi=Xa=il=-1,ts=!1,wn=null,me("#drag").hidden=!0,me("#match").classList.remove("selling")}function Zf(){let n=jg(ie,Xa>=0?ie.players[qt]:at(),Fn,Bi,Xa);f1("detail",n),me("#detail").hidden=!n,document.querySelectorAll(".slot").forEach(e=>e.classList.toggle("selected",Fn===+e.dataset.cell)),document.querySelectorAll("[data-item]").forEach(e=>e.classList.toggle("selected",Bi===+e.dataset.item))}function kt(){let n=i1(ie,Xt,qt,de,$r,xi==="train",!!Ae,ts);for(let[t,i]of Object.entries(n))f1(t,i);let e=ie.pairs.find(t=>t.includes(qt))||ie.pairs[0];jh=[];for(let t of e){let i=+(t!==qt);i&&ie.paired&&ie.phase==="deploy"||ie.players[t].field.forEach((s,r)=>{if(!s)return;let a=i?39-r:r;jh.push({...s,side:i,model:Ko(s),x:a%5,y:Math.floor(a/5),star:s.star,hp:100,max:100,shield:0,gear:s.gear,action:"idle"})})}el=-1,b1(),Zf()}function b1(){let n=Math.max(0,Math.ceil(_i));if(n!==el){n>=1&&n<=3&&el===n+1&&ie.phase==="deploy"&&!at()?.ready&&!at()?.place&&!Ze&&Xn("tick");for(let e of document.querySelectorAll(".seconds"))e.textContent=Number.isFinite(n)?n:"∞",e.classList.toggle("urgent",n<=5&&ie.phase==="deploy");el=n}for(let e of document.querySelectorAll(".tick"))e.style.transform="scaleX("+(Number.isFinite(ir)&&ir?Math.max(0,_i/ir):1)+")"}function ew(n){let e=Math.max(0,n-o1)/1e3;if(o1=n,Ze==="queue"&&y1(),!ie||ie.phase==="end"||!Ae&&(Ze||document.hidden))return;let t=ie.phase==="deploy";_i-=(Ae?e:Math.min(e,.22))*(t?1:$r),(_i<=0||t&&ie.players.every(i=>!i.hp||i.ready))&&_1(),b1()}var Yh=-1,u1=null;function tw(){let n=Math.max(0,ie.pairs.findIndex(_=>_.includes(qt))),e=ie.pairs[n][1]===qt,t=ie.fights[n]?.frames;if(!t?.length)return{units:jh,fx:[]};let i=ie.phase==="fight"?Math.max(0,ir-_i):t.at(-1).t,s=Math.min(t.length-1,Math.floor(i*10)),r=t[s],a=t[s+1],o=Math.min(1,Math.max(0,(i-r.t)*10)),l=Is===Bn&&ie.phase==="fight",c=[];if(!l&&ie.phase==="fight"&&s>$a)for(let _=Math.max($a+1,s-3);_<=s;_++)c.push(...t[_].fx);let u=$a<0||u1!==t||Yh>i,h=ie.phase==="fight"&&Sn.sfx>0&&!Lt,d=l||h?cg(t,i,u?Math.max(-1,i-.068):Yh,e):null;l&&(c=d.events),h&&d.events.length&&Sn.perform(e?d.events.map(_=>({..._,x:4-_.x})):d.events);let f=u?0:i-Yh;u1=t,Yh=i,$a=s;let g=r.units.map(_=>{let m=a?.units.find(M=>M.uid===_.uid),p=_.x,w=_.y;return m&&Math.abs(m.x-p)<=1&&Math.abs(m.y-w)<=1&&(p+=(m.x-p)*o,w+=(m.y-w)*o),{..._,x:e?4-p:p,y:e?7-w:w,side:e?1-_.side:_.side}});return e&&(c=c.map(_=>({..._,x:4-_.x,y:7-_.y,tx:_.tx==null?void 0:4-_.tx,ty:_.ty==null?void 0:7-_.ty}))),{units:g,fx:c,actions:d?.actions,playDelta:l?f:void 0}}function Xr(){Bn?.qualityMode(de.quality||"auto"),Is=Bn?.ready&&!p1&&!de.flat?Bn:r1,me("#flat").hidden=Is!==r1,me("#arena").hidden=Is!==Bn}function M1(n){if(requestAnimationFrame(M1),document.hidden||!ie&&n-qh<31||Ze&&Ze!=="study"&&!Ae&&n-qh<78)return;let e=Math.min(.13,(n-qh)/1e3);if(qh=n,(!ie||Lt)&&(!de.flat&&!qa&&Qe?.draw(n/1e3,e,!de.effects,de.quality,Lt&&!Lt.tower&&!Lt.leader?de.style?.skin:void 0),!ie||!Ae))return;let t=ie.players[qt],i=ie.phase==="deploy";!Ze&&Is===Bn&&Bn.tune(e*1e3,n);let s=i?{units:jh,fx:[]}:tw();S1=s.units,Is.render({...s,...M0(ie,qt,Ae?.game),phase:i?"deploy":"fight",selected:Fn,hover:il,tile:t.tile,mark:t.mark,dragging:!!wn?.drag,time:n/1e3,dt:Ze&&!Ae?0:e*(i?1:$r)}),yi&&!Ze&&!wn&&ie.phase==="fight"&&n-(yi.last||0)>110&&(yi.last=n,Yf(me("#field"),yi.x,yi.y))}var Vf=0;async function $f(n,e=!1){if(!PACK.online){location.assign(PACK.url+"/?ranking=1");return}let t=++Vf,i=e?"Кубок выходных":"Рейтинг игроков";gt("ladder",Pt(i,"<p>Загружаем таблицу…</p>"));try{let s=await Ki({op:e?"cup":"board",page:n});if(!s.items)throw Error("offline");Ze==="ladder"&&t===Vf&&gt("ladder",$g(s,n,e,ut))}catch{Ze==="ladder"&&t===Vf&&gt("ladder",Pt(i,"<p>Не удалось загрузить таблицу.</p>"+ge((e?"cup:":"ranking:")+n,"wave","Повторить","","wide")))}}function d1(n,e=0){(!ut.id||!de.seasonTrack)&&Oa(de),gt("season",Pt("Сезон знамён",j0(de,n)+Vg()),!0),me("#modal .popbody").scrollTop=e}document.addEventListener("submit",async n=>{let e=n.target;if(e.id!=="credentials")return;n.preventDefault();let t=me("#authSubmit"),i=me("#authError");if(t.disabled)return;let s=e.dataset.mode;t.disabled=!0,i.textContent="";let r=t.querySelector("span"),a=r.textContent;r.textContent=s==="login"?"Входим…":"Создаём…";let o=await ut.authenticate(s,me("#loginName").value.trim(),me("#loginPassword").value,me("#rememberMe").checked,me("#importGuest")?.checked?Zo():void 0);if(t.disabled=!1,r.textContent=a,o){i.textContent=o,e.isConnected||ot(o);return}e.reset(),e.isConnected&&(kn(),ns(),Xf()),ot(s==="login"?"С возвращением, "+de.name+"!":"Профиль создан. Прогресс сохранён.")});async function nw(){let n=await ut.authenticate("logout");if(n){ot(n);return}kn(),ns(),ot("Вы вышли из аккаунта")}async function iw(){let n=me("#nickname")?.value.trim().slice(0,14)||"";if(ut.id){if(!await ut.user("rename",n)||!["profile","signup"].includes(Ze))return}else de.name=n||"Страж",Gr();kn(),ns(),Xf()}function Nn(n){let[e,t]=n.split(":"),i=+(t||0);if(ut.loading&&["play","train","find","room","profile","next","rulers","season"].includes(e)){ot("Открываем профиль…");return}["audio","toggle","audition","ready","sell","take","studyAction"].includes(e)||Xn("click");let s=()=>gt("settings",qg(de,!!ie,!!Ae,!!at()?.reports?.length,Sn.preview));switch(e){case"audition":Ze==="settings"&&(Sn.audition(Sn.preview===t?"":t),w1());break;case"close":{let r=["profile","login","signup"].includes(Ze);kn(),r&&Xf();break}case"guide":gt("guide",Bg());break;case"profile":Jh=Ze==="room"?{code:me("#invite").value,paired:!!me("#paired")?.checked}:null,PACK.online&&!ut.id?gt("login",Cf(de)):gt("profile",If(de,ut));break;case"guestProfile":gt("profile",If(de,ut));break;case"ranking":$f(i);break;case"cup":$f(i,!0);break;case"season":d1(t);break;case"dress":{if(Ze!=="season")break;let[r,a]=t.split(".");if(de.style[r]===a||!$0(de,r,a))break;ut.id?ut.queue({op:"patch",values:{dress:{slot:r,value:a}}}):Gr();let o=me("#modal .popbody").scrollTop;ns(),d1("style",o),Xn("equip");break}case"login":case"signup":gt(e,Cf(de,e==="signup"));break;case"showPass":{let r=me("#loginPassword");r.type=r.type==="password"?"text":"password",me('[data-a="showPass"]').setAttribute("aria-label",r.type==="text"?"Скрыть пароль":"Показать пароль");break}case"logout":nw();break;case"saveName":iw();break;case"book":gt("book",Jg(de,i),!0);break;case"study":Zh(i);break;case"shopStudy":ie&&!Ui(ie,i)&&at()?.shop[i]!=null&&Zh(at().shop[i],"info:"+i);break;case"studyPrev":Lt&&Zh(Lt.prev);break;case"studyNext":Lt&&Zh(Lt.next);break;case"studyBack":{if(!Lt)break;let r=m1;kn(),Nn(r||"book"),me("#modal .popbody")&&(me("#modal .popbody").scrollTop=g1);break}case"studyAction":Qe?.perform();break;case"studyRank":{if(!Lt||Lt.tower||Lt.leader||!Number.isInteger(i)||i<1||i>4)break;Lt.rating=i;for(let r of document.querySelectorAll(".folioGrade button"))r.setAttribute("aria-pressed",String(r.dataset.a===n));me(".folioStats").innerHTML=Bf(de,Lt,i),Qe&&!de.flat&&!qa&&i!==Qe.level&&(Qe.level=i,de.effects&&(Qe.arrival=.27));break}case"studyRun":Qe&&(Qe.running=!Qe.running,me('#modal [data-a="studyRun"]').setAttribute("aria-pressed",String(Qe.running)));break;case"studyZoom":if(Qe){Qe.setZoom(!Qe.zoomed);let r=me('#modal [data-a="studyZoom"]');r.setAttribute("aria-pressed",String(Qe.zoomed)),r.title=Qe.zoomed?"Отдалить":"Приблизить",r.setAttribute("aria-label",r.title)}break;case"road":gt("road",Xg(de));break;case"settings":s();break;case"fullscreen":(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>ot("Полный экран недоступен"));break;case"audio":case"toggle":e==="audio"?de.sound||de.music?(de.wasSound=de.sound,de.wasMusic=de.music,de.sound=de.music=!1):(de.sound=de.wasSound??!0,de.music=de.wasMusic??!0,!de.musicVolume&&de.music&&(de.musicVolume=24),!de.sfxVolume&&de.sound&&(de.sfxVolume=58)):(de[t]=!de[t],t==="music"&&de.music&&!de.musicVolume&&(de.musicVolume=24),t==="sound"&&de.sound&&!de.sfxVolume&&(de.sfxVolume=58)),Gr(),Qh(),Xr(),e==="toggle"&&t==="sound"&&de.sound&&Xn("move"),ie?kt():ns(),e==="toggle"&&s();break;case"practice":gt("practice",Ef(de));break;case"trainR":gt("practice",Ef(de,i));break;case"train":Qo("train",+me("#practiceR").value,+me("#practiceM").value);break;case"play":Qo("play");break;case"transfer":gt("transfer",Pt("Продолжить матч?","<p>Управление перейдёт на это устройство. На предыдущем устройстве откроется главное меню.</p>"+ge("takeover","sword","Продолжить здесь","","gold wide")+ge("close","close","Отмена","","wide")));break;case"takeover":ut.active&&Rs("transfer",ut.active);break;case"find":Rs("find");break;case"newSearch":nl(),Rs("find");break;case"share":c1();break;case"sendLink":c1(!0);break;case"openRoom":Rs("create");break;case"roomGo":Ae?.launch();break;case"stopSearch":Ae?.online&&Ae.cancel();break;case"room":gt("room",kf(de));break;case"host":PACK.online?Rs("create"):h1();break;case"join":{let r=me("#invite").value.trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(r)){ot("Проверьте код приглашения");return}PACK.online?Rs("join",r):h1(r);break}case"cancel":Ae?.close(),Ae=null,kn();break;case"duo":ji&&Ae?.host&&Ae.members.length===2&&Ae.members.every(r=>r.paired)?Qo("room",de.selected,void 0,!0):ot("Для рейтинговой игры нужны два согласия");break;case"begin":Ae?.host&&Ae.members.length>1?Qo("room"):ot("Пригласите ещё одного игрока");break;case"copy":navigator.clipboard?navigator.clipboard.writeText(Ae.code).then(()=>ot("Код скопирован")).catch(()=>ot("Код · "+Ae.code)):ot("Код · "+Ae.code);break;case"rulers":gt("rulers",Og(de),!0);break;case"ruler":gt("ruler",zg(de,i));break;case"unlock":if(de.tokens<zr(i)){ot("Нужно ещё "+(zr(i)-de.tokens)+" печатей");return}de.open.includes(i)||(de.tokens-=zr(i),de.open.push(i),Xn("learn"));case"pick":de.open.includes(i)&&(de.selected=i,Gr(),kn(),ns());break;case"prev":case"next":de.selected=de.open[(de.open.indexOf(de.selected)+de.open.length+(e==="next"?1:-1))%de.open.length],rl(),Gr();break;case"quit":if(ie.phase==="end"||at().place&&!Ae?.host){nl();break}gt("quit",Pt("Покинуть турнир?","<p>"+(Ae?.host?"Вы хозяин комнаты. Матч завершится у всех игроков.":Ae?.online?"Вы сдадитесь. Остальные участники смогут продолжить матч.":Ae?"Вашим отрядом продолжит управлять бот.":"Эта партия завершится без наград.")+"</p>"+ge("close","arrow","Продолжить","","wide gold")+ge("exit","gate","Выйти","","wide danger")));break;case"exit":nl();break;case"replay":Qo(xi,at().ruler,xi==="train"?ie.mod:void 0);break;case"task":gt("task",Of(at(),ie.phase==="fight"||at().ready));break;case"info":Jf(i);break;case"hire":kn(),si({type:"buy",slot:i});break;case"choice":si({type:"choice",slot:i});break;case"rule":gt("rule",Pt(fn[ie.mod].name,"<strong>"+oh(ie,Ae?.game)+"</strong><p>"+fn[ie.mod].desc+"</p>"+ge("close","check","В строй","","gold wide")));break;case"mark":{let r=!ts;on(),qt=Xt,ts=r,kt();break}case"clear":on(),kt();break;case"scores":sl();break;case"log":gt("log",t1(ie,at()));break;case"watch":kn(),Nn("view:"+ie.players.find(r=>r.hp).id);break;case"view":if(!ie.players[i].hp){ot("Этот отряд выбыл");return}on(),qt=i,$a=-1,kt();break;case"speed":$r=$r===1?2:$r===2?3:1,kt();break;case"go":ie.phase==="result"&&!Ae&&_1();break;case"ready":if(ie.phase!=="deploy")return;if(!at().ready&&at().choices){Nn("task");return}si({type:"ready"});break;case"trait":{let r=Xa;on(),i!==r&&(Xa=i),kt();break}case"sell":si({type:"sell",from:Fn});break;case"take":si({type:"unequip",from:Fn});break}}document.addEventListener("click",n=>{let e=n.target.closest("[data-a]");if(e)Nn(e.dataset.a);else if(n.detail===0&&!Ze&&ie){let t=n.target.closest("[data-slot],[data-cell],[data-item]");if(t?.dataset.slot!=null)Jf(+t.dataset.slot);else if(t?.dataset.cell!=null)jf(+t.dataset.cell);else if(t?.dataset.item!=null){let i=+t.dataset.item;on(),Bi=i,kt()}else n.target===me("#veil")&&Gf()}else n.target===me("#veil")&&Gf()});function w1(){for(let n of document.querySelectorAll("[data-track]"))n.disabled=!Sn.volume,n.setAttribute("aria-pressed",String(Sn.preview===n.dataset.track))}document.addEventListener("input",n=>{let e=n.target,t=e.dataset.volume,i=e.dataset.sound;if(!t||!i)return;de[t]=Number(e.value),de[i]=de[t]>0;let s=e.closest(".level");s.querySelector("output").value=de[t]+"%",s.querySelector("button").innerHTML=et(de[i]?"sound":"mute",19),Qh(),w1(),Gr()});document.addEventListener("change",n=>{if(n.target.id==="quality"){let e=n.target.value;de.flat=e==="flat",de.flat||(de.quality=e),Gr(),Xr(),ie?kt():rl(),!de.flat&&!Bn?.ready&&ot("Пока доступно только двумерное поле")}n.target.dataset.volume&&(n.target.dataset.sound==="sound"&&Xn("move"),ie?kt():ns()),n.target.id==="practiceR"&&(me("#practiceRD").textContent=mt[+n.target.value].desc),n.target.id==="practiceM"&&(me("#practiceMD").textContent=fn[+n.target.value].desc)});document.addEventListener("keydown",n=>{if(n.target.id==="figure"&&Qe){if(n.key==="ArrowLeft"||n.key==="ArrowRight"){n.preventDefault(),Qe.spin+=n.key==="ArrowLeft"?-.21:.21;return}if(n.code==="Space"||n.key==="Enter"){n.preventDefault(),n.repeat||Qe.perform();return}}if(Lt&&["ArrowLeft","ArrowRight"].includes(n.key)&&!n.altKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),n.repeat||Nn(n.key==="ArrowLeft"?"studyPrev":"studyNext");return}if(n.key==="Escape"){Ze?Gf():ie&&Nn(Fn>=0||Bi>=0||Xa>=0||ts?"clear":"settings");return}if(n.target.matches("input,select")){n.key==="Enter"&&n.target.id==="nickname"&&Nn("saveName"),n.key==="Enter"&&n.target.id==="invite"&&Nn("join");return}if(!(n.repeat||!ie||n.altKey||n.ctrlKey||n.metaKey)){if(n.code==="KeyP"){(!Ze||Ze==="settings")&&Nn(Ze?"close":"settings");return}Ze||n.code==="Space"&&n.target.matches("button:focus-visible")||(n.code==="Space"?(n.preventDefault(),Nn(ie.phase==="result"?"go":"ready")):["1","2","3"].includes(n.key)&&si({type:"buy",slot:+n.key-1}))}});var S1=[],Wr=null,T1=0,yi=null;function Ps(){clearTimeout(T1),Wr?.el&&Wr.el.removeAttribute("aria-describedby"),Wr=null,me("#inspect").hidden=!0}function A1(n,e){if(!ie||!Is)return;let t=Is.hitUnit(n,e),i=S1.find(o=>o.uid===t&&o.action!=="dead");if(!i)return;let s=ie.pairs.find(o=>o.includes(qt))||ie.pairs[0];if(!s)return;let r=i.side?s.find(o=>o!==qt):qt,a=ie.players[r];if(a)return{p:a,u:{...i,live:ie.phase!=="deploy"},key:"u"+t}}function sw(n,e,t){if(!ie||Ze||wn||ts||document.hidden)return;let i=n.closest(".lot"),s=n.closest("[data-cell]"),r=at();if(i){let a=+i.querySelector("[data-slot]").dataset.slot;if(r.shop[a]!=null)return{key:"s"+a+"-"+r.bought,p:r,u:Lf(ie,r,a),el:i}}if(s){let a=Tt(r,+s.dataset.cell);if(a)return{key:"b"+a.uid,p:r,u:a,el:s}}if(n.closest("#field"))return A1(e,t)}function Yf(n,e,t,i=!1){let s=sw(n,e,t);if(!s){Ps();return}if(Wr?.key===s.key&&Wr.el===s.el&&!i)return;Ps();let r=Wr=s,a=()=>{if(r!==Wr||Ze||wn||!ie||r.el&&!r.el.isConnected)return;let o=me("#inspect");o.innerHTML=$h(r.p,r.u),o.hidden=!1;let l=o.offsetWidth,c=o.offsetHeight,u=e+20,h=t-c*.56;if(r.el){r.el.setAttribute("aria-describedby","inspect");let d=r.el.getBoundingClientRect();u=d.left+(d.width-l)/2,h=d.top-c-10,h<7&&(d.right+l+15<innerWidth?u=d.right+9:d.left>l+15&&(u=d.left-l-9))}else u+l>innerWidth-8&&(u=e-20-l);o.style.left=Math.round(Math.max(7,Math.min(innerWidth-l-7,u)))+"px",o.style.top=Math.round(Math.max(7,Math.min(innerHeight-c-7,h)))+"px"};i?a():T1=setTimeout(a,105)}me("#match").addEventListener("pointermove",n=>{n.pointerType==="touch"||wn||Ze||(yi=n.target.closest("#field")?{x:n.clientX,y:n.clientY}:null,Yf(n.target,n.clientX,n.clientY))},{passive:!0});me("#match").addEventListener("pointerleave",()=>{yi=null,Ps()});me("#match").addEventListener("focusin",n=>{n.target.matches("[data-cell]:focus-visible,.buy:focus-visible,.info:focus-visible")&&Yf(n.target,0,0,!0)});me("#match").addEventListener("focusout",Ps);window.addEventListener("resize",()=>{yi=null,Ps()});window.addEventListener("blur",()=>{yi=null,Ps()});document.addEventListener("pointerdown",()=>{yi=null,Ps()},{capture:!0,passive:!0});function Jf(n){!ie||at()?.place||at()?.shopPending||at()?.shop[n]==null||(on(),Zf(),gt("offer",Kg(ie,at(),n)))}var Kh=(n,e=!1)=>{let t=document.elementFromPoint(n.clientX,n.clientY),i=t?.closest("[data-cell]");return i?+i.dataset.cell:t?.closest("#field")?Is.pick(n.clientX,n.clientY,e)??-1:t?.closest(".cards")?-2:-1};function jf(n){if(ts&&n>=0&&n<40){si({type:"mark",to:n});return}if(n<20){on(),kt();return}if(Bi>=0){si({type:"equip",slot:Bi,to:n});return}if(Fn>=0&&Fn!==n&&ie.phase==="deploy"){si({type:"move",from:Fn,to:n});return}let e=Fn!==n&&Tt(at(),n);on(),e&&(Fn=n),kt()}me("#match").addEventListener("pointerdown",n=>{if(wn||Ze||n.button!==0||!ie||n.target.closest("[data-a],#detail"))return;let e=n.target.closest("[data-slot],[data-cell],[data-item],#field");if(!e)return;if(e.id==="field"&&!ts&&Fn<0&&Bi<0){let o=A1(n.clientX,n.clientY);if(o&&(Xt!==qt||o.u.side||ie.phase!=="deploy"||at().place)){n.preventDefault(),gt("scout",Df(o.p,o.u));return}}if(at().place)return;if(Xt!==qt){Nn("view:"+Xt);return}let t=Kh(n),i=e.hasAttribute("data-slot")?+e.dataset.slot:null,s=e.hasAttribute("data-item")?+e.dataset.item:null,r=t>=20?Tt(at(),t):null;if(ie.phase==="fight"&&t>=0&&t<40)return;if(ts&&e.id==="field"){jf(Kh(n,!0));return}n.preventDefault();let a=wn={x:n.clientX,y:n.clientY,from:t,slot:i,item:s,u:r,pid:n.pointerId};i!=null?setTimeout(()=>{wn!==a||wn.drag||Ze||at().place||!at().shop.length||Jf(i)},430):r&&n.pointerType==="touch"&&!ts&&Bi<0&&setTimeout(()=>{wn!==a||wn.drag||Ze||(on(),Zf(),gt("scout",Df(at(),r)))},445)});me("#dock").addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointermove",n=>{let e=wn;if(!e||e.pid!==n.pointerId||!e.u&&e.slot==null&&e.item==null)return;let t=me("#drag");!e.drag&&Math.hypot(n.clientX-e.x,n.clientY-e.y)>7&&(e.drag=!0,me("#detail").hidden=!0,e.u&&e.u.card!==-2&&me("#match").classList.add("selling"),t.innerHTML=e.item!=null?Va(at().items[e.item],47):e.u?mn(Ko(e.u)):Ui(ie,e.slot)?"?":mn(Le[at().shop[e.slot]].model),t.hidden=!1),e.drag&&(t.style.transform="translate("+n.clientX+"px,"+n.clientY+"px) translate(-50%,-75%)",il=Kh(n,!0),document.querySelectorAll(".slot").forEach(i=>i.classList.toggle("selected",+i.dataset.cell===il)))});document.addEventListener("pointercancel",()=>{wn&&(on(),kt())});document.addEventListener("pointerup",n=>{let e=wn;if(!e||e.pid!==n.pointerId)return;let t=Kh(n,!0);if(wn=null,il=-1,me("#drag").hidden=!0,me("#match").classList.remove("selling"),Ze){on(),kt();return}if(e.drag)on(),t===-2&&e.u?si({type:"sell",from:e.from}):t>=20?si(e.slot!=null?{type:"buy",slot:e.slot,to:t}:e.item!=null?{type:"equip",slot:e.item,to:t}:{type:"move",from:e.from,to:t}):(kt(),t>=0&&ot("Перетащите на свою половину поля"));else if(e.slot!=null)si({type:"buy",slot:e.slot});else if(e.item!=null)if(Fn>=20)si({type:"equip",slot:e.item,to:Fn});else{let i=Bi;on(),i!==e.item&&(Bi=e.item),kt()}else jf(e.from)});window.addEventListener("pagehide",()=>{Ae?.online||Ae?.close()});window.addEventListener("pageshow",n=>{n.persisted&&Ae?.online&&Ae.focus()});me("#dust").innerHTML=Array.from({length:42},(n,e)=>`<i style="left:${Math.random()*100}%;top:${Math.random()*95}%;animation-delay:-${e*2.35}s;animation-duration:${6+Math.random()*9}s"></i>`).join("");s1({cloud:ut,notify:ot,run:Nn,beginOnline:Rs,sound:Xn,state:()=>({g:ie,id:Xt,room:Ae,dialog:Ze})});Qh();ns();Xr();async function rw(){let n=new URLSearchParams(location.search);await ut.refresh(),Nh()?Rs("resume"):n.has("account")?Nn(!ut.id&&n.get("account")==="signup"?"signup":"profile"):n.has("ranking")?$f(0):n.has("room")||n.has("friends")?(Nn("room"),n.has("room")&&(me("#invite").value=(n.get("room")||"").slice(0,6).toUpperCase())):n.has("play")&&Rs("find"),(n.has("room")||n.has("play")||n.has("friends")||n.has("account")||n.has("ranking"))&&history.replaceState(null,"",location.pathname)}if(PACK.online){rw();let n=()=>{!document.hidden&&!ie&&!Ae&&!Ze&&!ut.loading&&ut.refresh()};window.addEventListener("online",n),document.addEventListener("visibilitychange",n),setInterval(()=>{(ut.id||ut.offline)&&n()},2e4)}setInterval(()=>ew(performance.now()),33);requestAnimationFrame(M1);function E1(n,e){n.addEventListener("webglcontextlost",t=>{t.preventDefault(),e(!0)}),n.addEventListener("webglcontextrestored",()=>e(!1))}E1(me("#arena"),n=>{p1=n,Xr(),ie&&!de.flat&&n&&ot("Временно включено облегчённое поле")});E1(me("#figure"),n=>{qa=n,Qe&&(Qe.w=0),rl()});async function aw(){try{Bn=new bh(me("#arena")),Bn.reduced=!de.effects,await Bn.load(),Xr(),Qe=new Th(me("#figure"),Bn.models),Qe.onContact=()=>Sn.pose(Lt,de.selected),rl()}catch(n){console.warn("Задействован запасной режим",n),Xr()}}aw();})();
