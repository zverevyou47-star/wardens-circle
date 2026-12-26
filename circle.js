const PACK={"url":"https://zverevyou47-star.github.io/wardens-circle","online":true,"actors":"./actors.bin?v=5ffa3a2f5ab0","world":"./world.bin?v=6d62f9966cab","songs":{"northern":"./northern.mp3?v=2f349e17f1e7","skirmish":"./skirmish.mp3?v=80e18d7219e8","finale":"./finale.mp3?v=163736e71e26"},"sfx":"./tabletop.mp3?v=21a687ee067a","cues":{"click":[0.06,0.14],"piece":[0.3,0.3],"buy":[0.7,0.4],"sell":[1.2,0.48],"equip":[1.78,0.43],"learn":[2.31,0.72],"merge":[3.13,1.36],"launch":[4.59,0.62],"ready":[5.31,0.36],"tick":[5.77,0.16],"blade":[6.03,0.19],"cleave":[6.32,0.26],"steel":[6.68,0.39],"edge":[7.17,0.3],"hit":[7.57,0.25],"heavy":[7.92,0.43],"shield":[8.45,0.63],"shatter":[9.18,0.63],"arrow":[9.91,0.29],"bolt":[10.3,0.31],"stick":[10.71,0.28],"mortar":[11.09,0.7],"blast":[11.89,0.85],"fire":[12.84,0.46],"shock":[13.4,0.32],"thunder":[13.82,0.59],"ice":[14.51,0.43],"vial":[15.04,0.38],"spell":[15.52,0.41],"aura":[16.03,0.74],"heal":[16.87,0.67],"veil":[17.64,0.32],"fall":[18.06,0.51],"ray":[18.67,0.32],"ember":[19.09,0.39],"crackle":[19.58,0.31],"glass":[19.99,0.38],"roots":[20.47,0.54],"chime":[21.11,0.88],"roundWin":[22.09,1.08],"roundLoss":[23.27,0.74],"won":[24.11,2.9],"lost":[27.11,3.29]}};
(()=>{var Lg=Object.create;var Tf=Object.defineProperty;var Dg=Object.getOwnPropertyDescriptor;var Ug=Object.getOwnPropertyNames;var Ng=Object.getPrototypeOf,Fg=Object.prototype.hasOwnProperty;var kg=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var Bg=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ug(t))!Fg.call(n,s)&&s!==e&&Tf(n,s,{get:()=>t[s],enumerable:!(i=Dg(t,s))||i.enumerable});return n};var Og=(n,t,e)=>(e=n!=null?Lg(Ng(n)):{},Bg(t||!n||!n.__esModule?Tf(e,"default",{value:n,enumerable:!0}):e,n));var C0=kg((A0,E0)=>{var T0=function(){var n=function(b,M){var T=236,P=17,S=b,E=e[M],A=null,y=0,v=null,w=[],C={},U=function(O,q){y=S*4+17,A=function(V){for(var J=new Array(V),Q=0;Q<V;Q+=1){J[Q]=new Array(V);for(var ot=0;ot<V;ot+=1)J[Q][ot]=null}return J}(y),D(0,0),D(y-7,0),D(0,y-7),K(),B(),ht(O,q),S>=7&&W(O),v==null&&(v=xt(S,E,w)),dt(v,q)},D=function(O,q){for(var V=-1;V<=7;V+=1)if(!(O+V<=-1||y<=O+V))for(var J=-1;J<=7;J+=1)q+J<=-1||y<=q+J||(0<=V&&V<=6&&(J==0||J==6)||0<=J&&J<=6&&(V==0||V==6)||2<=V&&V<=4&&2<=J&&J<=4?A[O+V][q+J]=!0:A[O+V][q+J]=!1)},k=function(){for(var O=0,q=0,V=0;V<8;V+=1){U(!0,V);var J=s.getLostPoint(C);(V==0||O>J)&&(O=J,q=V)}return q},B=function(){for(var O=8;O<y-8;O+=1)A[O][6]==null&&(A[O][6]=O%2==0);for(var q=8;q<y-8;q+=1)A[6][q]==null&&(A[6][q]=q%2==0)},K=function(){for(var O=s.getPatternPosition(S),q=0;q<O.length;q+=1)for(var V=0;V<O.length;V+=1){var J=O[q],Q=O[V];if(A[J][Q]==null)for(var ot=-2;ot<=2;ot+=1)for(var wt=-2;wt<=2;wt+=1)ot==-2||ot==2||wt==-2||wt==2||ot==0&&wt==0?A[J+ot][Q+wt]=!0:A[J+ot][Q+wt]=!1}},W=function(O){for(var q=s.getBCHTypeNumber(S),V=0;V<18;V+=1){var J=!O&&(q>>V&1)==1;A[Math.floor(V/3)][V%3+y-8-3]=J}for(var V=0;V<18;V+=1){var J=!O&&(q>>V&1)==1;A[V%3+y-8-3][Math.floor(V/3)]=J}},ht=function(O,q){for(var V=E<<3|q,J=s.getBCHTypeInfo(V),Q=0;Q<15;Q+=1){var ot=!O&&(J>>Q&1)==1;Q<6?A[Q][8]=ot:Q<8?A[Q+1][8]=ot:A[y-15+Q][8]=ot}for(var Q=0;Q<15;Q+=1){var ot=!O&&(J>>Q&1)==1;Q<8?A[8][y-Q-1]=ot:Q<9?A[8][15-Q-1+1]=ot:A[8][15-Q-1]=ot}A[y-8][8]=!O},dt=function(O,q){for(var V=-1,J=y-1,Q=7,ot=0,wt=s.getMaskFunction(q),ct=y-1;ct>0;ct-=2)for(ct==6&&(ct-=1);;){for(var gt=0;gt<2;gt+=1)if(A[J][ct-gt]==null){var F=!1;ot<O.length&&(F=(O[ot]>>>Q&1)==1);var bt=wt(J,ct-gt);bt&&(F=!F),A[J][ct-gt]=F,Q-=1,Q==-1&&(ot+=1,Q=7)}if(J+=V,J<0||y<=J){J-=V,V=-V;break}}},st=function(O,q){for(var V=0,J=0,Q=0,ot=new Array(q.length),wt=new Array(q.length),ct=0;ct<q.length;ct+=1){var gt=q[ct].dataCount,F=q[ct].totalCount-gt;J=Math.max(J,gt),Q=Math.max(Q,F),ot[ct]=new Array(gt);for(var bt=0;bt<ot[ct].length;bt+=1)ot[ct][bt]=255&O.getBuffer()[bt+V];V+=gt;var zt=s.getErrorCorrectPolynomial(F),Ot=o(ot[ct],zt.getLength()-1),Nt=Ot.mod(zt);wt[ct]=new Array(zt.getLength()-1);for(var bt=0;bt<wt[ct].length;bt+=1){var ae=bt+Nt.getLength()-wt[ct].length;wt[ct][bt]=ae>=0?Nt.getAt(ae):0}}for(var Ft=0,bt=0;bt<q.length;bt+=1)Ft+=q[bt].totalCount;for(var N=new Array(Ft),R=0,bt=0;bt<J;bt+=1)for(var ct=0;ct<q.length;ct+=1)bt<ot[ct].length&&(N[R]=ot[ct][bt],R+=1);for(var bt=0;bt<Q;bt+=1)for(var ct=0;ct<q.length;ct+=1)bt<wt[ct].length&&(N[R]=wt[ct][bt],R+=1);return N},xt=function(O,q,V){for(var J=a.getRSBlocks(O,q),Q=l(),ot=0;ot<V.length;ot+=1){var wt=V[ot];Q.put(wt.getMode(),4),Q.put(wt.getLength(),s.getLengthInBits(wt.getMode(),O)),wt.write(Q)}for(var ct=0,ot=0;ot<J.length;ot+=1)ct+=J[ot].dataCount;if(Q.getLengthInBits()>ct*8)throw"code length overflow. ("+Q.getLengthInBits()+">"+ct*8+")";for(Q.getLengthInBits()+4<=ct*8&&Q.put(0,4);Q.getLengthInBits()%8!=0;)Q.putBit(!1);for(;!(Q.getLengthInBits()>=ct*8||(Q.put(T,8),Q.getLengthInBits()>=ct*8));)Q.put(P,8);return st(Q,J)};C.addData=function(O,q){q=q||"Byte";var V=null;switch(q){case"Numeric":V=c(O);break;case"Alphanumeric":V=h(O);break;case"Byte":V=u(O);break;case"Kanji":V=d(O);break;default:throw"mode:"+q}w.push(V),v=null},C.isDark=function(O,q){if(O<0||y<=O||q<0||y<=q)throw O+","+q;return A[O][q]},C.getModuleCount=function(){return y},C.make=function(){if(S<1){for(var O=1;O<40;O++){for(var q=a.getRSBlocks(O,E),V=l(),J=0;J<w.length;J++){var Q=w[J];V.put(Q.getMode(),4),V.put(Q.getLength(),s.getLengthInBits(Q.getMode(),O)),Q.write(V)}for(var ot=0,J=0;J<q.length;J++)ot+=q[J].dataCount;if(V.getLengthInBits()<=ot*8)break}S=O}U(!1,k())},C.createTableTag=function(O,q){O=O||2,q=typeof q>"u"?O*4:q;var V="";V+='<table style="',V+=" border-width: 0px; border-style: none;",V+=" border-collapse: collapse;",V+=" padding: 0px; margin: "+q+"px;",V+='">',V+="<tbody>";for(var J=0;J<C.getModuleCount();J+=1){V+="<tr>";for(var Q=0;Q<C.getModuleCount();Q+=1)V+='<td style="',V+=" border-width: 0px; border-style: none;",V+=" border-collapse: collapse;",V+=" padding: 0px; margin: 0px;",V+=" width: "+O+"px;",V+=" height: "+O+"px;",V+=" background-color: ",V+=C.isDark(J,Q)?"#000000":"#ffffff",V+=";",V+='"/>';V+="</tr>"}return V+="</tbody>",V+="</table>",V},C.createSvgTag=function(O,q,V,J){var Q={};typeof arguments[0]=="object"&&(Q=arguments[0],O=Q.cellSize,q=Q.margin,V=Q.alt,J=Q.title),O=O||2,q=typeof q>"u"?O*4:q,V=typeof V=="string"?{text:V}:V||{},V.text=V.text||null,V.id=V.text?V.id||"qrcode-description":null,J=typeof J=="string"?{text:J}:J||{},J.text=J.text||null,J.id=J.text?J.id||"qrcode-title":null;var ot=C.getModuleCount()*O+q*2,wt,ct,gt,F,bt="",zt;for(zt="l"+O+",0 0,"+O+" -"+O+",0 0,-"+O+"z ",bt+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',bt+=Q.scalable?"":' width="'+ot+'px" height="'+ot+'px"',bt+=' viewBox="0 0 '+ot+" "+ot+'" ',bt+=' preserveAspectRatio="xMinYMin meet"',bt+=J.text||V.text?' role="img" aria-labelledby="'+Rt([J.id,V.id].join(" ").trim())+'"':"",bt+=">",bt+=J.text?'<title id="'+Rt(J.id)+'">'+Rt(J.text)+"</title>":"",bt+=V.text?'<description id="'+Rt(V.id)+'">'+Rt(V.text)+"</description>":"",bt+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',bt+='<path d="',gt=0;gt<C.getModuleCount();gt+=1)for(F=gt*O+q,wt=0;wt<C.getModuleCount();wt+=1)C.isDark(gt,wt)&&(ct=wt*O+q,bt+="M"+ct+","+F+zt);return bt+='" stroke="transparent" fill="black"/>',bt+="</svg>",bt},C.createDataURL=function(O,q){O=O||2,q=typeof q>"u"?O*4:q;var V=C.getModuleCount()*O+q*2,J=q,Q=V-q;return p(V,V,function(ot,wt){if(J<=ot&&ot<Q&&J<=wt&&wt<Q){var ct=Math.floor((ot-J)/O),gt=Math.floor((wt-J)/O);return C.isDark(gt,ct)?0:1}else return 1})},C.createImgTag=function(O,q,V){O=O||2,q=typeof q>"u"?O*4:q;var J=C.getModuleCount()*O+q*2,Q="";return Q+="<img",Q+=' src="',Q+=C.createDataURL(O,q),Q+='"',Q+=' width="',Q+=J,Q+='"',Q+=' height="',Q+=J,Q+='"',V&&(Q+=' alt="',Q+=Rt(V),Q+='"'),Q+="/>",Q};var Rt=function(O){for(var q="",V=0;V<O.length;V+=1){var J=O.charAt(V);switch(J){case"<":q+="&lt;";break;case">":q+="&gt;";break;case"&":q+="&amp;";break;case'"':q+="&quot;";break;default:q+=J;break}}return q},it=function(O){var q=1;O=typeof O>"u"?q*2:O;var V=C.getModuleCount()*q+O*2,J=O,Q=V-O,ot,wt,ct,gt,F,bt={"██":"█","█ ":"▀"," █":"▄","  ":" "},zt={"██":"▀","█ ":"▀"," █":" ","  ":" "},Ot="";for(ot=0;ot<V;ot+=2){for(ct=Math.floor((ot-J)/q),gt=Math.floor((ot+1-J)/q),wt=0;wt<V;wt+=1)F="█",J<=wt&&wt<Q&&J<=ot&&ot<Q&&C.isDark(ct,Math.floor((wt-J)/q))&&(F=" "),J<=wt&&wt<Q&&J<=ot+1&&ot+1<Q&&C.isDark(gt,Math.floor((wt-J)/q))?F+=" ":F+="█",Ot+=O<1&&ot+1>=Q?zt[F]:bt[F];Ot+=`
`}return V%2&&O>0?Ot.substring(0,Ot.length-V-1)+Array(V+1).join("▀"):Ot.substring(0,Ot.length-1)};return C.createASCII=function(O,q){if(O=O||1,O<2)return it(q);O-=1,q=typeof q>"u"?O*2:q;var V=C.getModuleCount()*O+q*2,J=q,Q=V-q,ot,wt,ct,gt,F=Array(O+1).join("██"),bt=Array(O+1).join("  "),zt="",Ot="";for(ot=0;ot<V;ot+=1){for(ct=Math.floor((ot-J)/O),Ot="",wt=0;wt<V;wt+=1)gt=1,J<=wt&&wt<Q&&J<=ot&&ot<Q&&C.isDark(ct,Math.floor((wt-J)/O))&&(gt=0),Ot+=gt?F:bt;for(ct=0;ct<O;ct+=1)zt+=Ot+`
`}return zt.substring(0,zt.length-1)},C.renderTo2dContext=function(O,q){q=q||2;for(var V=C.getModuleCount(),J=0;J<V;J++)for(var Q=0;Q<V;Q++)O.fillStyle=C.isDark(J,Q)?"black":"white",O.fillRect(J*q,Q*q,q,q)},C};n.stringToBytesFuncs={default:function(b){for(var M=[],T=0;T<b.length;T+=1){var P=b.charCodeAt(T);M.push(P&255)}return M}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(b,M){var T=function(){for(var S=_(b),E=function(){var B=S.read();if(B==-1)throw"eof";return B},A=0,y={};;){var v=S.read();if(v==-1)break;var w=E(),C=E(),U=E(),D=String.fromCharCode(v<<8|w),k=C<<8|U;y[D]=k,A+=1}if(A!=M)throw A+" != "+M;return y}(),P=63;return function(S){for(var E=[],A=0;A<S.length;A+=1){var y=S.charCodeAt(A);if(y<128)E.push(y);else{var v=T[S.charAt(A)];typeof v=="number"?(v&255)==v?E.push(v):(E.push(v>>>8),E.push(v&255)):E.push(P)}}return E}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=function(){var b=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],M=1335,T=7973,P=21522,S={},E=function(A){for(var y=0;A!=0;)y+=1,A>>>=1;return y};return S.getBCHTypeInfo=function(A){for(var y=A<<10;E(y)-E(M)>=0;)y^=M<<E(y)-E(M);return(A<<10|y)^P},S.getBCHTypeNumber=function(A){for(var y=A<<12;E(y)-E(T)>=0;)y^=T<<E(y)-E(T);return A<<12|y},S.getPatternPosition=function(A){return b[A-1]},S.getMaskFunction=function(A){switch(A){case i.PATTERN000:return function(y,v){return(y+v)%2==0};case i.PATTERN001:return function(y,v){return y%2==0};case i.PATTERN010:return function(y,v){return v%3==0};case i.PATTERN011:return function(y,v){return(y+v)%3==0};case i.PATTERN100:return function(y,v){return(Math.floor(y/2)+Math.floor(v/3))%2==0};case i.PATTERN101:return function(y,v){return y*v%2+y*v%3==0};case i.PATTERN110:return function(y,v){return(y*v%2+y*v%3)%2==0};case i.PATTERN111:return function(y,v){return(y*v%3+(y+v)%2)%2==0};default:throw"bad maskPattern:"+A}},S.getErrorCorrectPolynomial=function(A){for(var y=o([1],0),v=0;v<A;v+=1)y=y.multiply(o([1,r.gexp(v)],0));return y},S.getLengthInBits=function(A,y){if(1<=y&&y<10)switch(A){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+A}else if(y<27)switch(A){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+A}else if(y<41)switch(A){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+A}else throw"type:"+y},S.getLostPoint=function(A){for(var y=A.getModuleCount(),v=0,w=0;w<y;w+=1)for(var C=0;C<y;C+=1){for(var U=0,D=A.isDark(w,C),k=-1;k<=1;k+=1)if(!(w+k<0||y<=w+k))for(var B=-1;B<=1;B+=1)C+B<0||y<=C+B||k==0&&B==0||D==A.isDark(w+k,C+B)&&(U+=1);U>5&&(v+=3+U-5)}for(var w=0;w<y-1;w+=1)for(var C=0;C<y-1;C+=1){var K=0;A.isDark(w,C)&&(K+=1),A.isDark(w+1,C)&&(K+=1),A.isDark(w,C+1)&&(K+=1),A.isDark(w+1,C+1)&&(K+=1),(K==0||K==4)&&(v+=3)}for(var w=0;w<y;w+=1)for(var C=0;C<y-6;C+=1)A.isDark(w,C)&&!A.isDark(w,C+1)&&A.isDark(w,C+2)&&A.isDark(w,C+3)&&A.isDark(w,C+4)&&!A.isDark(w,C+5)&&A.isDark(w,C+6)&&(v+=40);for(var C=0;C<y;C+=1)for(var w=0;w<y-6;w+=1)A.isDark(w,C)&&!A.isDark(w+1,C)&&A.isDark(w+2,C)&&A.isDark(w+3,C)&&A.isDark(w+4,C)&&!A.isDark(w+5,C)&&A.isDark(w+6,C)&&(v+=40);for(var W=0,C=0;C<y;C+=1)for(var w=0;w<y;w+=1)A.isDark(w,C)&&(W+=1);var ht=Math.abs(100*W/y/y-50)/5;return v+=ht*10,v},S}(),r=function(){for(var b=new Array(256),M=new Array(256),T=0;T<8;T+=1)b[T]=1<<T;for(var T=8;T<256;T+=1)b[T]=b[T-4]^b[T-5]^b[T-6]^b[T-8];for(var T=0;T<255;T+=1)M[b[T]]=T;var P={};return P.glog=function(S){if(S<1)throw"glog("+S+")";return M[S]},P.gexp=function(S){for(;S<0;)S+=255;for(;S>=256;)S-=255;return b[S]},P}();function o(b,M){if(typeof b.length>"u")throw b.length+"/"+M;var T=function(){for(var S=0;S<b.length&&b[S]==0;)S+=1;for(var E=new Array(b.length-S+M),A=0;A<b.length-S;A+=1)E[A]=b[A+S];return E}(),P={};return P.getAt=function(S){return T[S]},P.getLength=function(){return T.length},P.multiply=function(S){for(var E=new Array(P.getLength()+S.getLength()-1),A=0;A<P.getLength();A+=1)for(var y=0;y<S.getLength();y+=1)E[A+y]^=r.gexp(r.glog(P.getAt(A))+r.glog(S.getAt(y)));return o(E,0)},P.mod=function(S){if(P.getLength()-S.getLength()<0)return P;for(var E=r.glog(P.getAt(0))-r.glog(S.getAt(0)),A=new Array(P.getLength()),y=0;y<P.getLength();y+=1)A[y]=P.getAt(y);for(var y=0;y<S.getLength();y+=1)A[y]^=r.gexp(r.glog(S.getAt(y))+E);return o(A,0).mod(S)},P}var a=function(){var b=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],M=function(S,E){var A={};return A.totalCount=S,A.dataCount=E,A},T={},P=function(S,E){switch(E){case e.L:return b[(S-1)*4+0];case e.M:return b[(S-1)*4+1];case e.Q:return b[(S-1)*4+2];case e.H:return b[(S-1)*4+3];default:return}};return T.getRSBlocks=function(S,E){var A=P(S,E);if(typeof A>"u")throw"bad rs block @ typeNumber:"+S+"/errorCorrectionLevel:"+E;for(var y=A.length/3,v=[],w=0;w<y;w+=1)for(var C=A[w*3+0],U=A[w*3+1],D=A[w*3+2],k=0;k<C;k+=1)v.push(M(U,D));return v},T}(),l=function(){var b=[],M=0,T={};return T.getBuffer=function(){return b},T.getAt=function(P){var S=Math.floor(P/8);return(b[S]>>>7-P%8&1)==1},T.put=function(P,S){for(var E=0;E<S;E+=1)T.putBit((P>>>S-E-1&1)==1)},T.getLengthInBits=function(){return M},T.putBit=function(P){var S=Math.floor(M/8);b.length<=S&&b.push(0),P&&(b[S]|=128>>>M%8),M+=1},T},c=function(b){var M=t.MODE_NUMBER,T=b,P={};P.getMode=function(){return M},P.getLength=function(A){return T.length},P.write=function(A){for(var y=T,v=0;v+2<y.length;)A.put(S(y.substring(v,v+3)),10),v+=3;v<y.length&&(y.length-v==1?A.put(S(y.substring(v,v+1)),4):y.length-v==2&&A.put(S(y.substring(v,v+2)),7))};var S=function(A){for(var y=0,v=0;v<A.length;v+=1)y=y*10+E(A.charAt(v));return y},E=function(A){if("0"<=A&&A<="9")return A.charCodeAt(0)-48;throw"illegal char :"+A};return P},h=function(b){var M=t.MODE_ALPHA_NUM,T=b,P={};P.getMode=function(){return M},P.getLength=function(E){return T.length},P.write=function(E){for(var A=T,y=0;y+1<A.length;)E.put(S(A.charAt(y))*45+S(A.charAt(y+1)),11),y+=2;y<A.length&&E.put(S(A.charAt(y)),6)};var S=function(E){if("0"<=E&&E<="9")return E.charCodeAt(0)-48;if("A"<=E&&E<="Z")return E.charCodeAt(0)-65+10;switch(E){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+E}};return P},u=function(b){var M=t.MODE_8BIT_BYTE,T=b,P=n.stringToBytes(b),S={};return S.getMode=function(){return M},S.getLength=function(E){return P.length},S.write=function(E){for(var A=0;A<P.length;A+=1)E.put(P[A],8)},S},d=function(b){var M=t.MODE_KANJI,T=b,P=n.stringToBytesFuncs.SJIS;if(!P)throw"sjis not supported.";(function(A,y){var v=P(A);if(v.length!=2||(v[0]<<8|v[1])!=y)throw"sjis not supported."})("友",38726);var S=P(b),E={};return E.getMode=function(){return M},E.getLength=function(A){return~~(S.length/2)},E.write=function(A){for(var y=S,v=0;v+1<y.length;){var w=(255&y[v])<<8|255&y[v+1];if(33088<=w&&w<=40956)w-=33088;else if(57408<=w&&w<=60351)w-=49472;else throw"illegal char at "+(v+1)+"/"+w;w=(w>>>8&255)*192+(w&255),A.put(w,13),v+=2}if(v<y.length)throw"illegal char at "+(v+1)},E},f=function(){var b=[],M={};return M.writeByte=function(T){b.push(T&255)},M.writeShort=function(T){M.writeByte(T),M.writeByte(T>>>8)},M.writeBytes=function(T,P,S){P=P||0,S=S||T.length;for(var E=0;E<S;E+=1)M.writeByte(T[E+P])},M.writeString=function(T){for(var P=0;P<T.length;P+=1)M.writeByte(T.charCodeAt(P))},M.toByteArray=function(){return b},M.toString=function(){var T="";T+="[";for(var P=0;P<b.length;P+=1)P>0&&(T+=","),T+=b[P];return T+="]",T},M},x=function(){var b=0,M=0,T=0,P="",S={},E=function(y){P+=String.fromCharCode(A(y&63))},A=function(y){if(!(y<0)){if(y<26)return 65+y;if(y<52)return 97+(y-26);if(y<62)return 48+(y-52);if(y==62)return 43;if(y==63)return 47}throw"n:"+y};return S.writeByte=function(y){for(b=b<<8|y&255,M+=8,T+=1;M>=6;)E(b>>>M-6),M-=6},S.flush=function(){if(M>0&&(E(b<<6-M),b=0,M=0),T%3!=0)for(var y=3-T%3,v=0;v<y;v+=1)P+="="},S.toString=function(){return P},S},_=function(b){var M=b,T=0,P=0,S=0,E={};E.read=function(){for(;S<8;){if(T>=M.length){if(S==0)return-1;throw"unexpected end of file./"+S}var y=M.charAt(T);if(T+=1,y=="=")return S=0,-1;if(y.match(/^\s$/))continue;P=P<<6|A(y.charCodeAt(0)),S+=6}var v=P>>>S-8&255;return S-=8,v};var A=function(y){if(65<=y&&y<=90)return y-65;if(97<=y&&y<=122)return y-97+26;if(48<=y&&y<=57)return y-48+52;if(y==43)return 62;if(y==47)return 63;throw"c:"+y};return E},m=function(b,M){var T=b,P=M,S=new Array(b*M),E={};E.setPixel=function(w,C,U){S[C*T+w]=U},E.write=function(w){w.writeString("GIF87a"),w.writeShort(T),w.writeShort(P),w.writeByte(128),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(255),w.writeByte(255),w.writeByte(255),w.writeString(","),w.writeShort(0),w.writeShort(0),w.writeShort(T),w.writeShort(P),w.writeByte(0);var C=2,U=y(C);w.writeByte(C);for(var D=0;U.length-D>255;)w.writeByte(255),w.writeBytes(U,D,255),D+=255;w.writeByte(U.length-D),w.writeBytes(U,D,U.length-D),w.writeByte(0),w.writeString(";")};var A=function(w){var C=w,U=0,D=0,k={};return k.write=function(B,K){if(B>>>K)throw"length over";for(;U+K>=8;)C.writeByte(255&(B<<U|D)),K-=8-U,B>>>=8-U,D=0,U=0;D=B<<U|D,U=U+K},k.flush=function(){U>0&&C.writeByte(D)},k},y=function(w){for(var C=1<<w,U=(1<<w)+1,D=w+1,k=v(),B=0;B<C;B+=1)k.add(String.fromCharCode(B));k.add(String.fromCharCode(C)),k.add(String.fromCharCode(U));var K=f(),W=A(K);W.write(C,D);var ht=0,dt=String.fromCharCode(S[ht]);for(ht+=1;ht<S.length;){var st=String.fromCharCode(S[ht]);ht+=1,k.contains(dt+st)?dt=dt+st:(W.write(k.indexOf(dt),D),k.size()<4095&&(k.size()==1<<D&&(D+=1),k.add(dt+st)),dt=st)}return W.write(k.indexOf(dt),D),W.write(U,D),W.flush(),K.toByteArray()},v=function(){var w={},C=0,U={};return U.add=function(D){if(U.contains(D))throw"dup key:"+D;w[D]=C,C+=1},U.size=function(){return C},U.indexOf=function(D){return w[D]},U.contains=function(D){return typeof w[D]<"u"},U};return E},p=function(b,M,T){for(var P=m(b,M),S=0;S<M;S+=1)for(var E=0;E<b;E+=1)P.setPixel(E,S,T(E,S));var A=f();P.write(A);for(var y=x(),v=A.toByteArray(),w=0;w<v.length;w+=1)y.writeByte(v[w]);return y.flush(),"data:image/gif;base64,"+y};return n}();(function(){T0.stringToBytesFuncs["UTF-8"]=function(n){function t(e){for(var i=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return t(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof A0=="object"&&(E0.exports=n())})(function(){return T0})});var Xl="174";var Qf=0,vu=1,tp=2;var xu=1,da=2,zi=3,ss=0,Tn=1,Te=2,us=0,ai=1,on=2,yu=3,_u=4,ep=5,Ps=100,np=101,ip=102,sp=103,rp=104,ap=200,op=201,lp=202,cp=203,bl=204,Ml=205,hp=206,up=207,dp=208,fp=209,pp=210,mp=211,gp=212,vp=213,xp=214,ql=0,Yl=1,Zl=2,sr=3,Jl=4,Kl=5,jl=6,Ql=7,bu=0,yp=1,_p=2,ds=0,bp=1,Mp=2,wp=3,Sp=4,Tp=5,Ap=6,Ep=7;var Mu=300,dr=301,fr=302,tc=303,ec=304,go=306,wl=1e3,Is=1001,Sl=1002,Fn=1003,Cp=1004;var vo=1005;var Xn=1006,nc=1007;var ks=1008;var Vi=1009,wu=1010,Su=1011,fa=1012,ic=1013,Bs=1014,Ti=1015,pa=1016,sc=1017,rc=1018,pr=1020,Tu=35902,Au=1021,Eu=1022,hi=1023,Cu=1024,Ru=1025,ir=1026,rr=1027,ac=1028,oc=1029,Iu=1030,lc=1031;var cc=1033,xo=33776,yo=33777,_o=33778,bo=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,vc=37808,xc=37809,yc=37810,_c=37811,bc=37812,Mc=37813,wc=37814,Sc=37815,Tc=37816,Ac=37817,Ec=37818,Cc=37819,Rc=37820,Ic=37821,Mo=36492,Pc=36494,Lc=36495,Pu=36283,Dc=36284,Uc=36285,Nc=36286;var Qa=2300,Tl=2301,_l=2302,cu=2400,hu=2401,uu=2402;var Rp=3200,Ip=3201;var Lu=0,Pp=1,fs="",Ye="srgb",rs="srgb-linear",to="linear",_e="srgb";var nr=7680;var du=519,Lp=512,Dp=513,Up=514,Du=515,Np=516,Fp=517,kp=518,Bp=519,Al=35044,ui=35048;var Uu="300 es",Fi=2e3,eo=2001;var as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=1234567,Ka=Math.PI/180,ra=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Nu(n,t){return(n%t+t)%t}function zg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Vg(n,t,e){return n!==t?(e-n)/(t-n):0}function ja(n,t,e){return(1-e)*n+e*t}function Hg(n,t,e,i){return ja(n,t,1-Math.exp(-e*i))}function Gg(n,t=1){return t-Math.abs(Nu(n,t*2)-t)}function Wg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $g(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qg(n,t){return n+Math.random()*(t-n)}function Yg(n){return n*(.5-Math.random())}function Zg(n){n!==void 0&&(Af=n);let t=Af+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jg(n){return n*Ka}function Kg(n){return n*ra}function jg(n){return(n&n-1)===0&&n!==0}function Qg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function t1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function e1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var wo={DEG2RAD:Ka,RAD2DEG:ra,generateUUID:ns,clamp:ee,euclideanModulo:Nu,mapLinear:zg,inverseLerp:Vg,lerp:ja,damp:Hg,pingpong:Gg,smoothstep:Wg,smootherstep:$g,randInt:Xg,randFloat:qg,randFloatSpread:Yg,seededRandom:Zg,degToRad:Jg,radToDeg:Kg,isPowerOfTwo:jg,ceilPowerOfTwo:Qg,floorPowerOfTwo:t1,setQuaternionFromProperEuler:e1,normalize:xe,denormalize:wi},$t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],_=s[0],m=s[3],p=s[6],b=s[1],M=s[4],T=s[7],P=s[2],S=s[5],E=s[8];return r[0]=o*_+a*b+l*P,r[3]=o*m+a*M+l*S,r[6]=o*p+a*T+l*E,r[1]=c*_+h*b+u*P,r[4]=c*m+h*M+u*S,r[7]=c*p+h*T+u*E,r[2]=d*_+f*b+x*P,r[5]=d*m+f*M+x*S,r[8]=d*p+f*T+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,x=e*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zh.makeScale(t,e)),this}rotate(t){return this.premultiply(zh.makeRotation(-t)),this}translate(t,e){return this.premultiply(zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zh=new Zt;function Fu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Op(){let n=no("canvas");return n.style.display="block",n}var Ef={};function Os(n){n in Ef||(Ef[n]=!0,console.warn(n))}function zp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Vp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Cf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n1(){let n={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?to:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rs]:{primaries:t,whitePoint:i,transfer:to,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),n}var ce=n1();function is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vr,El=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vr===void 0&&(Vr=no("canvas")),Vr.width=t.width,Vr.height=t.height;let i=Vr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vr}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(is(e[i]/255)*255):e[i]=is(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i1=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vh(s[o].image)):r.push(Vh(s[o]))}else r=Vh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var s1=0,wn=class n extends as{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Is,s=Is,r=Xn,o=ks,a=hi,l=Vi,c=n.DEFAULT_ANISOTROPY,h=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=ns(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wl:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wl:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Mu;wn.DEFAULT_ANISOTROPY=1;var ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,T=(f+1)/2,P=(p+1)/2,S=(h+d)/4,E=(u+_)/4,A=(x+m)/4;return M>T&&M>P?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=E/i):T>P?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=S/s,r=A/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=E/r,s=A/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-x)*(m-x)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends as{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new wn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new aa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},io=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==x){let m=1-a,p=l*d+c*f+h*x+u*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let P=Math.sqrt(M),S=Math.atan2(P,p*b);m=Math.sin(m*S)/P,a=Math.sin(a*S)/P}let T=a*b;if(l=l*m+d*T,c=c*m+f*T,h=h*m+x*T,u=u*m+_*T,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-a*f,t[e+2]=c*x+h*f+a*d-l*u,t[e+3]=h*x-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new G,If=new Si,kn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Va),Qo.subVectors(this.max,Va),Hr.subVectors(t.a,Va),Gr.subVectors(t.b,Va),Wr.subVectors(t.c,Va),Ss.subVectors(Gr,Hr),Ts.subVectors(Wr,Gr),js.subVectors(Hr,Wr);let e=[0,-Ss.z,Ss.y,0,-Ts.z,Ts.y,0,-js.z,js.y,Ss.z,0,-Ss.x,Ts.z,0,-Ts.x,js.z,0,-js.x,-Ss.y,Ss.x,0,-Ts.y,Ts.x,0,-js.y,js.x,0];return!Gh(e,Hr,Gr,Wr,Qo)||(e=[1,0,0,0,1,0,0,0,1],!Gh(e,Hr,Gr,Wr,Qo))?!1:(tl.crossVectors(Ss,Ts),e=[tl.x,tl.y,tl.z],Gh(e,Hr,Gr,Wr,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ji=[new G,new G,new G,new G,new G,new G,new G,new G],_i=new G,jo=new kn,Hr=new G,Gr=new G,Wr=new G,Ss=new G,Ts=new G,js=new G,Va=new G,Qo=new G,tl=new G,Qs=new G;function Gh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Qs.fromArray(n,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=i.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var r1=new kn,Ha=new G,Wh=new G,Ls=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):r1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);let e=Ha.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ha,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(Wh)),this.expandByPoint(Ha.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ki=new G,$h=new G,el=new G,As=new G,Xh=new G,nl=new G,qh=new G,so=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){$h.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),As.copy(this.origin).sub($h);let r=t.distanceTo(e)*.5,o=-this.direction.dot(el),a=As.dot(this.direction),l=-As.dot(el),c=As.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($h).addScaledVector(el,d),f}intersectSphere(t,e){Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,s,r){Xh.subVectors(e,t),nl.subVectors(i,t),qh.crossVectors(Xh,nl);let o=this.direction.dot(qh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,t);let l=a*this.direction.dot(nl.crossVectors(As,nl));if(l<0)return null;let c=a*this.direction.dot(Xh.cross(As));if(c<0||l+c>o)return null;let h=-a*As.dot(qh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,x,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,x,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),o=1/$r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,x=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=x+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,_=c*u;e[0]=d+_*a,e[4]=x*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,x=a*h,_=a*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a1,t,o1)}lookAt(t,e,i){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Es.crossVectors(i,Wn),Es.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Es.crossVectors(i,Wn)),Es.normalize(),il.crossVectors(Wn,Es),s[0]=Es.x,s[4]=il.x,s[8]=Wn.x,s[1]=Es.y,s[5]=il.y,s[9]=Wn.y,s[2]=Es.z,s[6]=il.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],_=i[6],m=i[10],p=i[14],b=i[3],M=i[7],T=i[11],P=i[15],S=s[0],E=s[4],A=s[8],y=s[12],v=s[1],w=s[5],C=s[9],U=s[13],D=s[2],k=s[6],B=s[10],K=s[14],W=s[3],ht=s[7],dt=s[11],st=s[15];return r[0]=o*S+a*v+l*D+c*W,r[4]=o*E+a*w+l*k+c*ht,r[8]=o*A+a*C+l*B+c*dt,r[12]=o*y+a*U+l*K+c*st,r[1]=h*S+u*v+d*D+f*W,r[5]=h*E+u*w+d*k+f*ht,r[9]=h*A+u*C+d*B+f*dt,r[13]=h*y+u*U+d*K+f*st,r[2]=x*S+_*v+m*D+p*W,r[6]=x*E+_*w+m*k+p*ht,r[10]=x*A+_*C+m*B+p*dt,r[14]=x*y+_*U+m*K+p*st,r[3]=b*S+M*v+T*D+P*W,r[7]=b*E+M*w+T*k+P*ht,r[11]=b*A+M*C+T*B+P*dt,r[15]=b*y+M*U+T*K+P*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],_=t[7],m=t[11],p=t[15];return x*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,M=x*d*c-h*m*c-x*l*f+o*m*f+h*l*p-o*d*p,T=h*_*c-x*u*c+x*a*f-o*_*f-h*a*p+o*u*p,P=x*u*l-h*_*l-x*a*d+o*_*d+h*a*m-o*u*m,S=e*b+i*M+s*T+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=b*E,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*E,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*E,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*E,t[4]=M*E,t[5]=(h*m*r-x*d*r+x*s*f-e*m*f-h*s*p+e*d*p)*E,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*p-e*l*p)*E,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*E,t[8]=T*E,t[9]=(x*u*r-h*_*r-x*i*f+e*_*f+h*i*p-e*u*p)*E,t[10]=(o*_*r-x*a*r+x*i*c-e*_*c-o*i*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*E,t[12]=P*E,t[13]=(h*_*s-x*u*s+x*i*d-e*_*d-h*i*m+e*u*m)*E,t[14]=(x*a*s-o*_*s-x*i*l+e*_*l+o*i*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,x=r*u,_=o*h,m=o*u,p=a*u,b=l*c,M=l*h,T=l*u,P=i.x,S=i.y,E=i.z;return s[0]=(1-(_+p))*P,s[1]=(f+T)*P,s[2]=(x-M)*P,s[3]=0,s[4]=(f-T)*S,s[5]=(1-(d+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(x+M)*E,s[9]=(m-b)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),a=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);let c=1/r,h=1/o,u=1/a;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Fi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,x;if(a===Fi)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===eo)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Fi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,x,_;if(a===Fi)x=(o+r)*u,_=-2*u;else if(a===eo)x=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},$r=new G,bi=new ne,a1=new G(0,0,0),o1=new G(1,1,1),Es=new G,il=new G,Wn=new G,Pf=new ne,Lf=new Si,qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l1=0,Df=new G,Xr=new Si,ji=new ne,sl=new G,Ga=new G,c1=new G,h1=new Si,Uf=new G(1,0,0),Nf=new G(0,1,0),Ff=new G(0,0,1),kf={type:"added"},u1={type:"removed"},qr={type:"childadded",child:null},Yh={type:"childremoved",child:null},we=class n extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new qn,i=new Si,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Zt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(Uf,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Df.copy(t).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uf,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sl.copy(t):sl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Ga,sl,this.up):ji.lookAt(sl,Ga,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(ji),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kf),qr.child=t,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u1),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kf),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,t,c1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,h1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};we.DEFAULT_UP=new G(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new G,Qi=new G,Zh=new G,ts=new G,Yr=new G,Zr=new G,Bf=new G,Jh=new G,Kh=new G,jh=new G,Qh=new ye,tu=new ye,eu=new ye,es=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mi.subVectors(s,e),Qi.subVectors(i,e),Zh.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(Qi),l=Mi.dot(Zh),c=Qi.dot(Qi),h=Qi.dot(Zh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qh.setScalar(0),tu.setScalar(0),eu.setScalar(0),Qh.fromBufferAttribute(t,e),tu.fromBufferAttribute(t,i),eu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qh,r.x),o.addScaledVector(tu,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),Qi.subVectors(t,e),Mi.cross(Qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Mi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,i),Zr.subVectors(r,i),Jh.subVectors(t,i);let l=Yr.dot(Jh),c=Zr.dot(Jh);if(l<=0&&c<=0)return e.copy(i);Kh.subVectors(t,s);let h=Yr.dot(Kh),u=Zr.dot(Kh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Yr,o);jh.subVectors(t,r);let f=Yr.dot(jh),x=Zr.dot(jh);if(x>=0&&f<=x)return e.copy(r);let _=f*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Zr,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Bf.subVectors(r,s),a=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Bf,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},rl={h:0,s:0,l:0};function nu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Nu(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=nu(o,r,t+1/3),this.g=nu(o,r,t),this.b=nu(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=Gp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ce.fromWorkingColorSpace(fn.copy(this),t),Math.round(ee(fn.r*255,0,255))*65536+Math.round(ee(fn.g*255,0,255))*256+Math.round(ee(fn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(fn.copy(this),e);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ye){ce.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,s=fn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(rl);let i=ja(Cs.h,rl.h,e),s=ja(Cs.s,rl.s,e),r=ja(Cs.l,rl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Vt;Vt.NAMES=Gp;var d1=0,os=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=ai,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Ml,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ai&&(i.blending=this.blending),this.side!==ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==Ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},an=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new G,al=new $t,f1=0,he=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Al,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)al.fromBufferAttribute(this,e),al.applyMatrix3(t),this.setXY(e,al.x,al.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}};var ro=class extends he{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ao=class extends he{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends he{constructor(t,e,i){super(new Float32Array(t),e,i)}},p1=0,si=new ne,iu=new we,Jr=new G,$n=new kn,Wa=new kn,en=new G,Se=class n extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?ao:ro)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wa.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors($n.min,Wa.min),$n.expandByPoint(en),en.addVectors($n.max,Wa.max),$n.expandByPoint(en)):($n.expandByPoint(Wa.min),$n.expandByPoint(Wa.max))}$n.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Jr.fromBufferAttribute(t,c),en.add(Jr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new G,l[A]=new G;let c=new G,h=new G,u=new G,d=new $t,f=new $t,x=new $t,_=new G,m=new G;function p(A,y,v){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,y),x.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(w),a[A].add(_),a[y].add(_),a[v].add(_),l[A].add(m),l[y].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,y=b.length;A<y;++A){let v=b[A],w=v.start,C=v.count;for(let U=w,D=w+C;U<D;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new G,T=new G,P=new G,S=new G;function E(A){P.fromBufferAttribute(s,A),S.copy(P);let y=a[A];M.copy(y),M.sub(P.multiplyScalar(P.dot(y))).normalize(),T.crossVectors(S,y);let w=T.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,w)}for(let A=0,y=b.length;A<y;++A){let v=b[A],w=v.start,C=v.count;for(let U=w,D=w+C;U<D;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new he(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Of=new ne,tr=new so,ol=new Ls,zf=new G,ll=new G,cl=new G,hl=new G,su=new G,ul=new G,Vf=new G,dl=new G,ie=class extends we{constructor(t=new Se,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(su.fromBufferAttribute(u,t),o?ul.addScaledVector(su,h):ul.addScaledVector(su.sub(e),h))}e.add(ul)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(ol.containsPoint(tr.origin)===!1&&(tr.intersectSphere(ol,zf)===null||tr.origin.distanceToSquared(zf)>(t.far-t.near)**2))&&(Of.copy(r).invert(),tr.copy(t.ray).applyMatrix4(Of),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let m=d[x],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let T=b,P=M;T<P;T+=3){let S=a.getX(T),E=a.getX(T+1),A=a.getX(T+2);s=fl(this,p,t,i,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),T=a.getX(m+2);s=fl(this,o,t,i,c,h,u,b,M,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let m=d[x],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=b,P=M;T<P;T+=3){let S=T,E=T+1,A=T+2;s=fl(this,p,t,i,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let b=m,M=m+1,T=m+2;s=fl(this,o,t,i,c,h,u,b,M,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function m1(n,t,e,i,s,r,o,a){let l;if(t.side===Tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ss,a),l===null)return null;dl.copy(a),dl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(dl);return c<e.near||c>e.far?null:{distance:c,point:dl.clone(),object:n}}function fl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ll),n.getVertexPosition(l,cl),n.getVertexPosition(c,hl);let h=m1(n,t,e,i,ll,cl,hl,Vf);if(h){let u=new G;es.getBarycoord(Vf,ll,cl,hl,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,l,c,u,new $t)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,u,new $t)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};es.getNormal(ll,cl,hl,d.normal),h.face=d,h.barycoord=u}return h}var ki=class n extends Se{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function x(_,m,p,b,M,T,P,S,E,A,y){let v=T/E,w=P/A,C=T/2,U=P/2,D=S/2,k=E+1,B=A+1,K=0,W=0,ht=new G;for(let dt=0;dt<B;dt++){let st=dt*w-U;for(let xt=0;xt<k;xt++){let Rt=xt*v-C;ht[_]=Rt*b,ht[m]=st*M,ht[p]=D,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[m]=0,ht[p]=S>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(xt/E),u.push(1-dt/A),K+=1}}for(let dt=0;dt<A;dt++)for(let st=0;st<E;st++){let xt=d+st+k*dt,Rt=d+st+k*(dt+1),it=d+(st+1)+k*(dt+1),O=d+(st+1)+k*dt;l.push(xt,Rt,O),l.push(Rt,it,O),W+=6}a.addGroup(f,W,y),f+=W,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=mr(n[e]);for(let s in i)t[s]=i[s]}return t}function g1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ku(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Wp={clone:mr,merge:mn},v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=g1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},oo=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new G,Hf=new $t,Gf=new $t,bn=class extends oo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,Hf,Gf),e.subVectors(Gf,Hf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kr=-90,jr=1,Il=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Kr,jr,t,e);s.layers=this.layers,this.add(s);let r=new bn(Kr,jr,t,e);r.layers=this.layers,this.add(r);let o=new bn(Kr,jr,t,e);o.layers=this.layers,this.add(o);let a=new bn(Kr,jr,t,e);a.layers=this.layers,this.add(a);let l=new bn(Kr,jr,t,e);l.layers=this.layers,this.add(l);let c=new bn(Kr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},lo=class extends wn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:dr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pl=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:us});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===ks&&(e.minFilter=Xn),new Il(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Mn=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},y1={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ds=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new G,ls=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Us=class extends os{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qr,$a=new G,ta=new G,ea=new G,na=new $t,Xa=new $t,$p=new ne,pl=new G,qa=new G,ml=new G,Wf=new $t,ru=new $t,$f=new $t,ar=class extends we{constructor(t=new Us){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ca(e,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new ls(i,3,0,!1)),Qr.setAttribute("uv",new ls(i,2,3,!1))}this.geometry=Qr,this.material=t,this.center=new $t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),$p.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-ea.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;gl(pl.set(-.5,-.5,0),ea,o,ta,s,r),gl(qa.set(.5,-.5,0),ea,o,ta,s,r),gl(ml.set(.5,.5,0),ea,o,ta,s,r),Wf.set(0,0),ru.set(1,0),$f.set(1,1);let a=t.ray.intersectTriangle(pl,qa,ml,!1,$a);if(a===null&&(gl(qa.set(-.5,.5,0),ea,o,ta,s,r),ru.set(0,1),a=t.ray.intersectTriangle(pl,ml,qa,!1,$a),a===null))return;let l=t.ray.origin.distanceTo($a);l<t.near||l>t.far||e.push({distance:l,point:$a.clone(),uv:es.getInterpolation($a,pl,qa,ml,Wf,ru,$f,new $t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function gl(n,t,e,i,s,r){na.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Xa.x=r*na.x-s*na.y,Xa.y=s*na.x+r*na.y):Xa.copy(na),n.copy(t),n.x+=Xa.x,n.y+=Xa.y,n.applyMatrix4($p)}var Ll=class extends wn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Fn,h=Fn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class extends he{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ia=new ne,Xf=new ne,vl=[],qf=new kn,_1=new ne,Ya=new ie,Za=new Ls,Ve=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ia),qf.copy(t.boundingBox).applyMatrix4(ia),this.boundingBox.union(qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ia),Za.copy(t.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(Za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),t.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ia),Xf.multiplyMatrices(i,ia),Ya.matrixWorld=Xf,Ya.raycast(t,vl);for(let o=0,a=vl.length;o<a;o++){let l=vl[o];l.instanceId=r,l.object=this,e.push(l)}vl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(s*this.count),s,this.count,ac,Ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},au=new G,b1=new G,M1=new Zt,ri=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=au.subVectors(i,e).cross(b1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(au),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||M1.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Ls,xl=new G,ha=class{constructor(t=new ri,e=new ri,i=new ri,s=new ri,r=new ri,o=new ri){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],_=s[10],m=s[11],p=s[12],b=s[13],M=s[14],T=s[15];if(i[0].setComponents(l-r,d-c,m-f,T-p).normalize(),i[1].setComponents(l+r,d+c,m+f,T+p).normalize(),i[2].setComponents(l+o,d+h,m+x,T+b).normalize(),i[3].setComponents(l-o,d-h,m-x,T-b).normalize(),i[4].setComponents(l-a,d-u,m-_,T-M).normalize(),e===Fi)i[5].setComponents(l+a,d+u,m+_,T+M).normalize();else if(e===eo)i[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xl.x=s.normal.x>0?t.max.x:t.min.x,xl.y=s.normal.y>0?t.max.y:t.min.y,xl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pn=class extends wn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},co=class extends wn{constructor(t,e,i,s,r,o,a,l,c,h=ir){if(h!==ir&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ir&&(i=Bs),i===void 0&&h===rr&&(i=pr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var or=class n extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,h=new $t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bi=class n extends Se{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,_=[],m=i/2,p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function b(){let T=new G,P=new G,S=0,E=(e-t)/i;for(let A=0;A<=r;A++){let y=[],v=A/r,w=v*(e-t)+t;for(let C=0;C<=s;C++){let U=C/s,D=U*l+a,k=Math.sin(D),B=Math.cos(D);P.x=w*k,P.y=-v*i+m,P.z=w*B,u.push(P.x,P.y,P.z),T.set(k,E,B).normalize(),d.push(T.x,T.y,T.z),f.push(U,1-v),y.push(x++)}_.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let v=_[y][A],w=_[y+1][A],C=_[y+1][A+1],U=_[y][A+1];(t>0||y!==0)&&(h.push(v,w,U),S+=3),(e>0||y!==r-1)&&(h.push(w,C,U),S+=3)}c.addGroup(p,S,0),p+=S}function M(T){let P=x,S=new $t,E=new G,A=0,y=T===!0?t:e,v=T===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),x++;let w=x;for(let C=0;C<=s;C++){let D=C/s*l+a,k=Math.cos(D),B=Math.sin(D);E.x=y*B,E.y=m*v,E.z=y*k,u.push(E.x,E.y,E.z),d.push(0,v,0),S.x=k*.5+.5,S.y=B*.5*v+.5,f.push(S.x,S.y),x++}for(let C=0;C<s;C++){let U=P+C,D=w+C;T===!0?h.push(D,D+1,U):h.push(D+1,D,U),A+=3}c.addGroup(p,A,T===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ho=class n extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new G,T=new G,P=new G;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],T),f(e[S+2],P),l(M,T,P,b)}function l(b,M,T,P){let S=P+1,E=[];for(let A=0;A<=S;A++){E[A]=[];let y=b.clone().lerp(T,A/S),v=M.clone().lerp(T,A/S),w=S-A;for(let C=0;C<=w;C++)C===0&&A===S?E[A][C]=y:E[A][C]=y.clone().lerp(v,C/w)}for(let A=0;A<S;A++)for(let y=0;y<2*(S-A)-1;y++){let v=Math.floor(y/2);y%2===0?(d(E[A][v+1]),d(E[A+1][v]),d(E[A][v])):(d(E[A][v+1]),d(E[A+1][v+1]),d(E[A+1][v]))}}function c(b){let M=new G;for(let T=0;T<r.length;T+=3)M.x=r[T+0],M.y=r[T+1],M.z=r[T+2],M.normalize().multiplyScalar(b),r[T+0]=M.x,r[T+1]=M.y,r[T+2]=M.z}function h(){let b=new G;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let T=m(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;o.push(T,1-P)}x(),u()}function u(){for(let b=0;b<o.length;b+=6){let M=o[b+0],T=o[b+2],P=o[b+4],S=Math.max(M,T,P),E=Math.min(M,T,P);S>.9&&E<.1&&(M<.2&&(o[b+0]+=1),T<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,M){let T=b*3;M.x=t[T+0],M.y=t[T+1],M.z=t[T+2]}function x(){let b=new G,M=new G,T=new G,P=new G,S=new $t,E=new $t,A=new $t;for(let y=0,v=0;y<r.length;y+=9,v+=6){b.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),T.set(r[y+6],r[y+7],r[y+8]),S.set(o[v+0],o[v+1]),E.set(o[v+2],o[v+3]),A.set(o[v+4],o[v+5]),P.copy(b).add(M).add(T).divideScalar(3);let w=m(P);_(S,v+0,b,w),_(E,v+2,M,w),_(A,v+4,T,w)}}function _(b,M,T,P){P<0&&b.x===1&&(o[M]=b.x-1),T.x===0&&T.z===0&&(o[M]=P/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var lr=class n extends ho{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},li=class n extends ho{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Sn=class n extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],x=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let M=0;M<c;M++){let T=M*u-r;x.push(T,-b,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let M=b+c*p,T=b+c*(p+1),P=b+1+c*(p+1),S=b+1+c*p;f.push(M,T,S),f.push(T,P,S)}this.setIndex(f),this.setAttribute("position",new se(x,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},cr=class n extends Se{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new G,x=new $t;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let b=p+m,M=b,T=b+i+1,P=b+i+2,S=b+1;a.push(M,T,S),a.push(T,P,S)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var uo=class n extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new G,u=new G,d=new G;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let _=x/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let _=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,b=(s+1)*f+x;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ke=class extends os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Dl=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yl(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function w1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:r=t,a=2*e-i;break;case uu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hu:o=t,l=2*i-e;break;case uu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),_=x*x,m=_*x,p=-d*m+2*d*_-d*x,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*x+1,M=(-1-f)*m+(1.5+f)*_+.5*x,T=f*m-f*_;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+b*o[c+P]+M*o[l+P]+T*o[u+P];return r}},Fl=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},kl=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yl(e,this.TimeBufferType),this.values=yl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yl(t.times,Array),values:yl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&w1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let _=e[u+x];if(_!==e[d+x]||_!==e[f+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Tl;var Ns=class extends ci{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Qa;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends ci{};Bl.prototype.ValueTypeName="color";var Ol=class extends ci{};Ol.prototype.ValueTypeName="number";var zl=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Si.slerpFlat(r,0,o,c-a,o,c,l);return r}},fo=class extends ci{InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ci{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Qa;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends ci{};Vl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},Xp=new Hl,Gl=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ur=class extends ua{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ou=new ne,Yf=new G,Zf=new G,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yf),Zf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zf),e.updateMatrixWorld(),ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ou)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jf=new ne,Ja=new G,lu=new G,fu=class extends Wl{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $t(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ja.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ja),lu.copy(i.position),lu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(lu),i.updateMatrixWorld(),s.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Jf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jf)}},po=class extends ua{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hs=class extends oo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pu=class extends Wl{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oi=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new pu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $l=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var Bu="\\[\\]\\.:\\/",S1=new RegExp("["+Bu+"]","g"),Ou="[^"+Bu+"]",T1="[^"+Bu.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",Ou),E1=/(WCOD+)?/.source.replace("WCOD",T1),C1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),R1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),I1=new RegExp("^"+A1+E1+C1+R1+"$"),P1=["material","materials","bones","map"],mu=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S1,"")}static parseTrackName(t){let e=I1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);P1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=mu;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Kf=new ne,mo=class{constructor(t,e,i=0,s=1/0){this.ray=new so(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kf),this}intersectObject(t,e=!0,i=[]){return gu(t,this,i,e),i.sort(jf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)gu(t[s],this,i,e);return i.sort(jf),i}};function jf(n,t){return n.distance-t.distance}function gu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)gu(r[o],t,e,!0)}}function zu(n,t,e,i){let s=L1(i);switch(e){case Au:return n*t;case Cu:return n*t;case Ru:return n*t*2;case ac:return n*t/s.components*s.byteLength;case oc:return n*t/s.components*s.byteLength;case Iu:return n*t*2/s.components*s.byteLength;case lc:return n*t*2/s.components*s.byteLength;case Eu:return n*t*3/s.components*s.byteLength;case hi:return n*t*4/s.components*s.byteLength;case cc:return n*t*4/s.components*s.byteLength;case xo:case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _o:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:case fc:return Math.max(n,16)*Math.max(t,8)/4;case hc:case dc:return Math.max(n,8)*Math.max(t,8)/2;case pc:case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mo:case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Pu:case Dc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Uc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L1(n){switch(n){case Vi:case wu:return{byteLength:1,components:1};case fa:case Su:case pa:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case Bs:case ic:case Ti:return{byteLength:4,components:1};case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xl);function gm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function D1(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],_=u[f];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var U1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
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
#endif`,F1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z1=`#ifdef USE_AOMAP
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
#endif`,V1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H1=`#ifdef USE_BATCHING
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
#endif`,G1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,Y1=`#ifdef USE_BUMPMAP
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,iv=`#define PI 3.141592653589793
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
} // validated`,sv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rv=`vec3 transformedNormal = objectNormal;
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
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bv=`#ifdef USE_GRADIENTMAP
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
}`,Mv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tv=`uniform bool receiveShadow;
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
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pv=`PhysicalMaterial material;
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
#endif`,Lv=`struct PhysicalMaterial {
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
}`,Dv=`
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gv=`#if defined( USE_POINTS_UV )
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
#endif`,Wv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zv=`#ifdef USE_MORPHTARGETS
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
#endif`,Jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,ty=`#define NORMAL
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
}`,ey=`#define PHONG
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
}`,ny=`#define PHONG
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
}`,iy=`#define STANDARD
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
}`,sy=`#define STANDARD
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
}`,ry=`#define TOON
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
}`,ay=`#define TOON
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
}`,oy=`uniform float size;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 color;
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
}`,uy=`uniform float rotation;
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
}`,dy=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:U1,alphahash_pars_fragment:N1,alphamap_fragment:F1,alphamap_pars_fragment:k1,alphatest_fragment:B1,alphatest_pars_fragment:O1,aomap_fragment:z1,aomap_pars_fragment:V1,batching_pars_vertex:H1,batching_vertex:G1,begin_vertex:W1,beginnormal_vertex:$1,bsdfs:X1,iridescence_fragment:q1,bumpmap_pars_fragment:Y1,clipping_planes_fragment:Z1,clipping_planes_pars_fragment:J1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:j1,color_fragment:Q1,color_pars_fragment:tv,color_pars_vertex:ev,color_vertex:nv,common:iv,cube_uv_reflection_fragment:sv,defaultnormal_vertex:rv,displacementmap_pars_vertex:av,displacementmap_vertex:ov,emissivemap_fragment:lv,emissivemap_pars_fragment:cv,colorspace_fragment:hv,colorspace_pars_fragment:uv,envmap_fragment:dv,envmap_common_pars_fragment:fv,envmap_pars_fragment:pv,envmap_pars_vertex:mv,envmap_physical_pars_fragment:Av,envmap_vertex:gv,fog_vertex:vv,fog_pars_vertex:xv,fog_fragment:yv,fog_pars_fragment:_v,gradientmap_pars_fragment:bv,lightmap_pars_fragment:Mv,lights_lambert_fragment:wv,lights_lambert_pars_fragment:Sv,lights_pars_begin:Tv,lights_toon_fragment:Ev,lights_toon_pars_fragment:Cv,lights_phong_fragment:Rv,lights_phong_pars_fragment:Iv,lights_physical_fragment:Pv,lights_physical_pars_fragment:Lv,lights_fragment_begin:Dv,lights_fragment_maps:Uv,lights_fragment_end:Nv,logdepthbuf_fragment:Fv,logdepthbuf_pars_fragment:kv,logdepthbuf_pars_vertex:Bv,logdepthbuf_vertex:Ov,map_fragment:zv,map_pars_fragment:Vv,map_particle_fragment:Hv,map_particle_pars_fragment:Gv,metalnessmap_fragment:Wv,metalnessmap_pars_fragment:$v,morphinstance_vertex:Xv,morphcolor_vertex:qv,morphnormal_vertex:Yv,morphtarget_pars_vertex:Zv,morphtarget_vertex:Jv,normal_fragment_begin:Kv,normal_fragment_maps:jv,normal_pars_fragment:Qv,normal_pars_vertex:tx,normal_vertex:ex,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ax,opaque_fragment:ox,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:dx,roughnessmap_fragment:fx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:vx,shadowmask_pars_fragment:xx,skinbase_vertex:yx,skinning_pars_vertex:_x,skinning_vertex:bx,skinnormal_vertex:Mx,specularmap_fragment:wx,specularmap_pars_fragment:Sx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ax,transmission_fragment:Ex,transmission_pars_fragment:Cx,uv_pars_fragment:Rx,uv_pars_vertex:Ix,uv_vertex:Px,worldpos_vertex:Lx,background_vert:Dx,background_frag:Ux,backgroundCube_vert:Nx,backgroundCube_frag:Fx,cube_vert:kx,cube_frag:Bx,depth_vert:Ox,depth_frag:zx,distanceRGBA_vert:Vx,distanceRGBA_frag:Hx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:$x,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:Kx,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:ty,meshphong_vert:ey,meshphong_frag:ny,meshphysical_vert:iy,meshphysical_frag:sy,meshtoon_vert:ry,meshtoon_frag:ay,points_vert:oy,points_frag:ly,shadow_vert:cy,shadow_frag:hy,sprite_vert:uy,sprite_frag:dy},St={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Hi={basic:{uniforms:mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Vt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:mn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:mn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Vt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:mn([St.points,St.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:mn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:mn([St.common,St.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:mn([St.sprite,St.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:mn([St.common,St.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:mn([St.lights,St.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Hi.physical={uniforms:mn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Fc={r:0,b:0,g:0},gr=new qn,fy=new ne;function py(n,t,e,i,s,r,o){let a=new Vt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(M){let T=M.isScene===!0?M.background:null;return T&&T.isTexture&&(T=(M.backgroundBlurriness>0?e:t).get(T)),T}function _(M){let T=!1,P=x(M);P===null?p(a,l):P&&P.isColor&&(p(P,1),T=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,T){let P=x(T);P&&(P.isCubeTexture||P.mapping===go)?(h===void 0&&(h=new ie(new ki(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:mr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gr.copy(T.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fy.makeRotationFromEuler(gr)),h.material.toneMapped=ce.getTransfer(P.colorSpace)!==_e,(u!==P||d!==P.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new ie(new Sn(2,2),new Le({name:"BackgroundMaterial",uniforms:mr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ce.getTransfer(P.colorSpace)!==_e,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,T){M.getRGB(Fc,ku(n)),i.buffers.color.setClear(Fc.r,Fc.g,Fc.b,T,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),l=T,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m,dispose:b}}function my(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(v,w,C,U,D){let k=!1,B=u(U,C,w);r!==B&&(r=B,c(r.object)),k=f(v,U,C,D),k&&x(v,U,C,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,T(v,w,C,U),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,w,C){let U=C.wireframe===!0,D=i[v.id];D===void 0&&(D={},i[v.id]=D);let k=D[w.id];k===void 0&&(k={},D[w.id]=k);let B=k[U];return B===void 0&&(B=d(l()),k[U]=B),B}function d(v){let w=[],C=[],U=[];for(let D=0;D<e;D++)w[D]=0,C[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,w,C,U){let D=r.attributes,k=w.attributes,B=0,K=C.getAttributes();for(let W in K)if(K[W].location>=0){let dt=D[W],st=k[W];if(st===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(st=v.instanceColor)),dt===void 0||dt.attribute!==st||st&&dt.data!==st.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function x(v,w,C,U){let D={},k=w.attributes,B=0,K=C.getAttributes();for(let W in K)if(K[W].location>=0){let dt=k[W];dt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(dt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(dt=v.instanceColor));let st={};st.attribute=dt,dt&&dt.data&&(st.data=dt.data),D[W]=st,B++}r.attributes=D,r.attributesNum=B,r.index=U}function _(){let v=r.newAttributes;for(let w=0,C=v.length;w<C;w++)v[w]=0}function m(v){p(v,0)}function p(v,w){let C=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;C[v]=1,U[v]===0&&(n.enableVertexAttribArray(v),U[v]=1),D[v]!==w&&(n.vertexAttribDivisor(v,w),D[v]=w)}function b(){let v=r.newAttributes,w=r.enabledAttributes;for(let C=0,U=w.length;C<U;C++)w[C]!==v[C]&&(n.disableVertexAttribArray(C),w[C]=0)}function M(v,w,C,U,D,k,B){B===!0?n.vertexAttribIPointer(v,w,C,D,k):n.vertexAttribPointer(v,w,C,U,D,k)}function T(v,w,C,U){_();let D=U.attributes,k=C.getAttributes(),B=w.defaultAttributeValues;for(let K in k){let W=k[K];if(W.location>=0){let ht=D[K];if(ht===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),ht!==void 0){let dt=ht.normalized,st=ht.itemSize,xt=t.get(ht);if(xt===void 0)continue;let Rt=xt.buffer,it=xt.type,O=xt.bytesPerElement,q=it===n.INT||it===n.UNSIGNED_INT||ht.gpuType===ic;if(ht.isInterleavedBufferAttribute){let V=ht.data,J=V.stride,Q=ht.offset;if(V.isInstancedInterleavedBuffer){for(let ot=0;ot<W.locationSize;ot++)p(W.location+ot,V.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ot=0;ot<W.locationSize;ot++)m(W.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let ot=0;ot<W.locationSize;ot++)M(W.location+ot,st/W.locationSize,it,dt,J*O,(Q+st/W.locationSize*ot)*O,q)}else{if(ht.isInstancedBufferAttribute){for(let V=0;V<W.locationSize;V++)p(W.location+V,ht.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let V=0;V<W.locationSize;V++)m(W.location+V);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let V=0;V<W.locationSize;V++)M(W.location+V,st/W.locationSize,it,dt,st*O,st/W.locationSize*V*O,q)}}else if(B!==void 0){let dt=B[K];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(W.location,dt);break;case 3:n.vertexAttrib3fv(W.location,dt);break;case 4:n.vertexAttrib4fv(W.location,dt);break;default:n.vertexAttrib1fv(W.location,dt)}}}}b()}function P(){A();for(let v in i){let w=i[v];for(let C in w){let U=w[C];for(let D in U)h(U[D].object),delete U[D];delete w[C]}delete i[v]}}function S(v){if(i[v.id]===void 0)return;let w=i[v.id];for(let C in w){let U=w[C];for(let D in U)h(U[D].object),delete U[D];delete w[C]}delete i[v.id]}function E(v){for(let w in i){let C=i[w];if(C[v.id]===void 0)continue;let U=C[v.id];for(let D in U)h(U[D].object),delete U[D];delete C[v.id]}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function gy(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)o(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let x=0;for(let _=0;_<u;_++)x+=h[_]*d[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==hi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===pa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Vi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ti&&!A)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=x>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:T,vertexTextures:P,maxSamples:S}}function xy(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ri,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,M=b*4,T=p.clippingState||null;l.value=T,T=h(x,d,M,f);for(let P=0;P!==M;++P)T[P]=e[P];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,T=f;M!==_;++M,T+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function yy(n){let t=new WeakMap;function e(o,a){return a===tc?o.mapping=dr:a===ec&&(o.mapping=fr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tc||a===ec)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ga=4,qp=[.125,.215,.35,.446,.526,.582],yr=20,Vu=new hs,Yp=new Vt,Hu=null,Gu=0,Wu=0,$u=!1,xr=(1+Math.sqrt(5))/2,ma=1/xr,Zp=[new G(-xr,ma,0),new G(xr,ma,0),new G(-ma,0,xr),new G(ma,0,xr),new G(0,xr,-ma),new G(0,xr,ma),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],_y=new G,Oc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=_y}=r;Hu=this._renderer.getRenderTarget(),Gu=this._renderer.getActiveCubeFace(),Wu=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hu,Gu,Wu),this._renderer.xr.enabled=$u,t.scissorTest=!1,kc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===dr||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hu=this._renderer.getRenderTarget(),Gu=this._renderer.getActiveCubeFace(),Wu=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:pa,format:hi,colorSpace:rs,depthBuffer:!1},s=Jp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=by(r)),this._blurMaterial=My(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Vu)}_sceneToCubeUV(t,e,i,s,r){let l=new bn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Yp),u.toneMapping=ds,u.autoClear=!1;let x=new an({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),_=new ie(new ki,x),m=!1,p=t.background;p?p.isColor&&(x.color.copy(p),t.background=null,m=!0):(x.color.copy(Yp),m=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;kc(s,M*T,b>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===dr||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;kc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Vu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zp[(s-r-1)%Zp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ie(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*yr-1),_=r/x,m=isFinite(r)?1+Math.floor(h*_):yr;m>yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yr}`);let p=[],b=0;for(let E=0;E<yr;++E){let A=E/_,y=Math.exp(-A*A/2);p.push(y),E===0?b+=y:E<m&&(b+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let T=this._sizeLods[s],P=3*T*(s>M-ga?s-M+ga:0),S=4*(this._cubeSize-T);kc(e,P,S,3*T,2*T),l.setRenderTarget(e),l.render(u,Vu)}};function by(n){let t=[],e=[],i=[],s=n,r=n-ga+1+qp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ga?l=qp[o-n+ga-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,_=3,m=2,p=1,b=new Float32Array(_*x*f),M=new Float32Array(m*x*f),T=new Float32Array(p*x*f);for(let S=0;S<f;S++){let E=S%3*2/3-1,A=S>2?0:-1,y=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];b.set(y,_*x*S),M.set(d,m*x*S);let v=[S,S,S,S,S,S];T.set(v,p*x*S)}let P=new Se;P.setAttribute("position",new he(b,_)),P.setAttribute("uv",new he(M,m)),P.setAttribute("faceIndex",new he(T,p)),t.push(P),s>ga&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Jp(n,t,e){let i=new oi(n,t,e);return i.texture.mapping=go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function My(n,t,e){let i=new Float32Array(yr),s=new G(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ed(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Kp(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ed(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function jp(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function ed(){return`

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
	`}function wy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===tc||l===ec,h=l===dr||l===fr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Oc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Oc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Sy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Os("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ty(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,x=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let M=0,T=b.length;M<T;M+=3){let P=b[M+0],S=b[M+1],E=b[M+2];d.push(P,S,S,E,E,P)}}else if(x!==void 0){let b=x.array;_=x.version;for(let M=0,T=b.length/3-1;M<T;M+=3){let P=M+0,S=M+1,E=M+2;d.push(P,S,S,E,E,P)}}else return;let m=new(Fu(d)?ao:ro)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ay(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,d*o,x),e.update(f,i,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,i,1)}function u(d,f,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,x);let p=0;for(let b=0;b<x;b++)p+=f[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ey(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Cy(n,t,e){let i=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let y=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),x===!0&&(M=2),_===!0&&(M=3);let T=a.attributes.position.count*M,P=1;T>t.maxTextureSize&&(P=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*P*4*u),E=new io(S,T,P,u);E.type=Ti,E.needsUpdate=!0;let A=M*4;for(let v=0;v<u;v++){let w=m[v],C=p[v],U=b[v],D=T*P*4*v;for(let k=0;k<w.count;k++){let B=k*A;f===!0&&(s.fromBufferAttribute(w,k),S[D+B+0]=s.x,S[D+B+1]=s.y,S[D+B+2]=s.z,S[D+B+3]=0),x===!0&&(s.fromBufferAttribute(C,k),S[D+B+4]=s.x,S[D+B+5]=s.y,S[D+B+6]=s.z,S[D+B+7]=0),_===!0&&(s.fromBufferAttribute(U,k),S[D+B+8]=s.x,S[D+B+9]=s.y,S[D+B+10]=s.z,S[D+B+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new $t(T,P)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ry(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var vm=new wn,Qp=new co(1,1),xm=new io,ym=new Rl,_m=new lo,tm=[],em=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);function ya(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zc(n,t){let e=em[t];e===void 0&&(e=new Int32Array(t),em[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Iy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function Dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function Uy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;sm.set(i),n.uniformMatrix2fv(this.addr,!1,sm),je(e,i)}}function Ny(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;im.set(i),n.uniformMatrix3fv(this.addr,!1,im),je(e,i)}}function Fy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;nm.set(i),n.uniformMatrix4fv(this.addr,!1,nm),je(e,i)}}function ky(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function Oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function Vy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function Gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function Wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function $y(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qp.compareFunction=Du,r=Qp):r=vm,e.setTexture2D(t||r,s)}function Xy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ym,s)}function qy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_m,s)}function Yy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xm,s)}function Zy(n){switch(n){case 5126:return Iy;case 35664:return Py;case 35665:return Ly;case 35666:return Dy;case 35674:return Uy;case 35675:return Ny;case 35676:return Fy;case 5124:case 35670:return ky;case 35667:case 35671:return By;case 35668:case 35672:return Oy;case 35669:case 35673:return zy;case 5125:return Vy;case 36294:return Hy;case 36295:return Gy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Yy}}function Jy(n,t){n.uniform1fv(this.addr,t)}function Ky(n,t){let e=ya(t,this.size,2);n.uniform2fv(this.addr,e)}function jy(n,t){let e=ya(t,this.size,3);n.uniform3fv(this.addr,e)}function Qy(n,t){let e=ya(t,this.size,4);n.uniform4fv(this.addr,e)}function t_(n,t){let e=ya(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function e_(n,t){let e=ya(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function n_(n,t){let e=ya(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function i_(n,t){n.uniform1iv(this.addr,t)}function s_(n,t){n.uniform2iv(this.addr,t)}function r_(n,t){n.uniform3iv(this.addr,t)}function a_(n,t){n.uniform4iv(this.addr,t)}function o_(n,t){n.uniform1uiv(this.addr,t)}function l_(n,t){n.uniform2uiv(this.addr,t)}function c_(n,t){n.uniform3uiv(this.addr,t)}function h_(n,t){n.uniform4uiv(this.addr,t)}function u_(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vm,r[o])}function d_(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ym,r[o])}function f_(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_m,r[o])}function p_(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xm,r[o])}function m_(n){switch(n){case 5126:return Jy;case 35664:return Ky;case 35665:return jy;case 35666:return Qy;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var qu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zy(e.type)}},Yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}},Zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function rm(n,t){n.seq.push(t),n.map[t.id]=t}function g_(n,t,e){let i=n.name,s=i.length;for(Xu.lastIndex=0;;){let r=Xu.exec(i),o=Xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rm(e,c===void 0?new qu(a,n,t):new Yu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Zu(a),rm(e,u)),e=u}}}var va=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);g_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function am(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var v_=37297,x_=0;function y_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var om=new Zt;function __(n){ce._getMatrix(om,ce.workingColorSpace,n);let t=`mat3( ${om.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case to:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+y_(n.getShaderSource(t),o)}else return s}function b_(n,t){let e=__(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function M_(n,t){let e;switch(t){case bp:e="Linear";break;case Mp:e="Reinhard";break;case wp:e="Cineon";break;case Sp:e="ACESFilmic";break;case Ap:e="AgX";break;case Ep:e="Neutral";break;case Tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new G;function w_(){ce.getLuminanceCoefficients(Bc);let n=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function T_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function A_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function So(n){return n!==""}function cm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(n){return n.replace(E_,R_)}var C_=new Map;function R_(n,t){let e=jt[t];if(e===void 0){let i=C_.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ju(e)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(n){return n.replace(I_,P_)}function P_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function L_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===da?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function D_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case dr:case fr:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function U_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case fr:t="ENVMAP_MODE_REFRACTION";break}return t}function N_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bu:t="ENVMAP_BLENDING_MULTIPLY";break;case yp:t="ENVMAP_BLENDING_MIX";break;case _p:t="ENVMAP_BLENDING_ADD";break}return t}function F_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function k_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=L_(e),c=D_(e),h=U_(e),u=N_(e),d=F_(e),f=S_(e),x=T_(r),_=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(So).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(So).join(`
`),p.length>0&&(p+=`
`)):(m=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ds?"#define TONE_MAPPING":"",e.toneMapping!==ds?jt.tonemapping_pars_fragment:"",e.toneMapping!==ds?M_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,b_("linearToOutputTexel",e.outputColorSpace),w_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),o=Ju(o),o=cm(o,e),o=hm(o,e),a=Ju(a),a=cm(a,e),a=hm(a,e),o=um(o),a=um(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+o,T=b+p+a,P=am(s,s.VERTEX_SHADER,M),S=am(s,s.FRAGMENT_SHADER,T);s.attachShader(_,P),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(w){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(P).trim(),D=s.getShaderInfoLog(S).trim(),k=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,P,S);else{let K=lm(s,P,"vertex"),W=lm(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+C+`
`+K+`
`+W)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(U===""||D==="")&&(B=!1);B&&(w.diagnostics={runnable:k,programLog:C,vertexShader:{log:U,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(P),s.deleteShader(S),A=new va(s,_),y=A_(s,_)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,v_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=S,this}var B_=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ju(t),e.set(t,i)),i}},ju=class{constructor(t){this.id=B_++,this.code=t,this.usedTimes=0}};function O_(n,t,e,i,s,r,o){let a=new oa,l=new Ku,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,w,C,U){let D=C.fog,k=U.geometry,B=y.isMeshStandardMaterial?C.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),W=K&&K.mapping===go?K.image.height:null,ht=x[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let dt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,st=dt!==void 0?dt.length:0,xt=0;k.morphAttributes.position!==void 0&&(xt=1),k.morphAttributes.normal!==void 0&&(xt=2),k.morphAttributes.color!==void 0&&(xt=3);let Rt,it,O,q;if(ht){let ve=Hi[ht];Rt=ve.vertexShader,it=ve.fragmentShader}else Rt=y.vertexShader,it=y.fragmentShader,l.update(y),O=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);let V=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),Q=U.isInstancedMesh===!0,ot=U.isBatchedMesh===!0,wt=!!y.map,ct=!!y.matcap,gt=!!K,F=!!y.aoMap,bt=!!y.lightMap,zt=!!y.bumpMap,Ot=!!y.normalMap,Nt=!!y.displacementMap,ae=!!y.emissiveMap,Ft=!!y.metalnessMap,N=!!y.roughnessMap,R=y.anisotropy>0,g=y.clearcoat>0,I=y.dispersion>0,z=y.iridescence>0,H=y.sheen>0,j=y.transmission>0,nt=R&&!!y.anisotropyMap,rt=g&&!!y.clearcoatMap,It=g&&!!y.clearcoatNormalMap,$=g&&!!y.clearcoatRoughnessMap,ut=z&&!!y.iridescenceMap,_t=z&&!!y.iridescenceThicknessMap,Bt=H&&!!y.sheenColorMap,Mt=H&&!!y.sheenRoughnessMap,kt=!!y.specularMap,Wt=!!y.specularColorMap,ge=!!y.specularIntensityMap,X=j&&!!y.transmissionMap,Tt=j&&!!y.thicknessMap,lt=!!y.gradientMap,ft=!!y.alphaMap,Ct=y.alphaTest>0,Et=!!y.alphaHash,Kt=!!y.extensions,Ne=ds;y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let un={shaderID:ht,shaderType:y.type,shaderName:y.name,vertexShader:Rt,fragmentShader:it,defines:y.defines,customVertexShaderID:O,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ot,batchingColor:ot&&U._colorsTexture!==null,instancing:Q,instancingColor:Q&&U.instanceColor!==null,instancingMorph:Q&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:rs,alphaToCoverage:!!y.alphaToCoverage,map:wt,matcap:ct,envMap:gt,envMapMode:gt&&K.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:bt,bumpMap:zt,normalMap:Ot,displacementMap:d&&Nt,emissiveMap:ae,normalMapObjectSpace:Ot&&y.normalMapType===Pp,normalMapTangentSpace:Ot&&y.normalMapType===Lu,metalnessMap:Ft,roughnessMap:N,anisotropy:R,anisotropyMap:nt,clearcoat:g,clearcoatMap:rt,clearcoatNormalMap:It,clearcoatRoughnessMap:$,dispersion:I,iridescence:z,iridescenceMap:ut,iridescenceThicknessMap:_t,sheen:H,sheenColorMap:Bt,sheenRoughnessMap:Mt,specularMap:kt,specularColorMap:Wt,specularIntensityMap:ge,transmission:j,transmissionMap:X,thicknessMap:Tt,gradientMap:lt,opaque:y.transparent===!1&&y.blending===ai&&y.alphaToCoverage===!1,alphaMap:ft,alphaTest:Ct,alphaHash:Et,combine:y.combine,mapUv:wt&&_(y.map.channel),aoMapUv:F&&_(y.aoMap.channel),lightMapUv:bt&&_(y.lightMap.channel),bumpMapUv:zt&&_(y.bumpMap.channel),normalMapUv:Ot&&_(y.normalMap.channel),displacementMapUv:Nt&&_(y.displacementMap.channel),emissiveMapUv:ae&&_(y.emissiveMap.channel),metalnessMapUv:Ft&&_(y.metalnessMap.channel),roughnessMapUv:N&&_(y.roughnessMap.channel),anisotropyMapUv:nt&&_(y.anisotropyMap.channel),clearcoatMapUv:rt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:It&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&_(y.sheenRoughnessMap.channel),specularMapUv:kt&&_(y.specularMap.channel),specularColorMapUv:Wt&&_(y.specularColorMap.channel),specularIntensityMapUv:ge&&_(y.specularIntensityMap.channel),transmissionMapUv:X&&_(y.transmissionMap.channel),thicknessMapUv:Tt&&_(y.thicknessMap.channel),alphaMapUv:ft&&_(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ot||R),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(wt||ft),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:J,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:xt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:wt&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:ae&&y.emissiveMap.isVideoTexture===!0&&ce.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Te,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Kt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&y.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return un.vertexUv1s=c.has(1),un.vertexUv2s=c.has(2),un.vertexUv3s=c.has(3),c.clear(),un}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)v.push(w),v.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(b(v,y),M(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function b(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function M(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function T(y){let v=x[y.type],w;if(v){let C=Hi[v];w=Wp.clone(C.uniforms)}else w=y.uniforms;return w}function P(y,v){let w;for(let C=0,U=h.length;C<U;C++){let D=h[C];if(D.cacheKey===v){w=D,++w.usedTimes;break}}return w===void 0&&(w=new k_(n,v,y,r),h.push(w)),w}function S(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function E(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:T,acquireProgram:P,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function z_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function V_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,x,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,x,_,m){let p=o(u,d,f,x,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,x,_,m){let p=o(u,d,f,x,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||V_),i.length>1&&i.sort(d||fm),s.length>1&&s.sort(d||fm)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function H_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new pm,n.set(i,[o])):s>=r.length?(o=new pm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function G_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Vt};break;case"SpotLight":e={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function W_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $_=0;function X_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function q_(n){let t=new G_,e=W_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new ne,o=new ne;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,x=0,_=0,m=0,p=0,b=0,M=0,T=0,P=0,S=0,E=0;c.sort(X_);for(let y=0,v=c.length;y<v;y++){let w=c[y],C=w.color,U=w.intensity,D=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=C.r*U,u+=C.g*U,d+=C.b*U;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],U);E++}else if(w.isDirectionalLight){let B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let K=w.shadow,W=e.get(w);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=w.shadow.matrix,b++}i.directional[f]=B,f++}else if(w.isSpotLight){let B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(C).multiplyScalar(U),B.distance=D,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[_]=B;let K=w.shadow;if(w.map&&(i.spotLightMap[P]=w.map,P++,K.updateMatrices(w),w.castShadow&&S++),i.spotLightMatrix[_]=K.matrix,w.castShadow){let W=e.get(w);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=k,T++}_++}else if(w.isRectAreaLight){let B=t.get(w);B.color.copy(C).multiplyScalar(U),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=B,m++}else if(w.isPointLight){let B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let K=w.shadow,W=e.get(w);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,i.pointShadow[x]=W,i.pointShadowMap[x]=k,i.pointShadowMatrix[x]=w.shadow.matrix,M++}i.point[x]=B,x++}else if(w.isHemisphereLight){let B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(U),B.groundColor.copy(w.groundColor).multiplyScalar(U),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==x||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==T||A.numSpotMaps!==P||A.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=T+P-S,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,A.directionalLength=f,A.pointLength=x,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=T,A.numSpotMaps=P,A.numLightProbes=E,i.version=$_++)}function l(c,h){let u=0,d=0,f=0,x=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let M=c[p];if(M.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(M.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function mm(n){let t=new q_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Y_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new mm(n),t.set(s,[a])):r>=o.length?(a=new mm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function K_(n,t,e){let i=new ha,s=new $t,r=new $t,o=new ye,a=new Dl({depthPacking:Ip}),l=new Ul,c={},h=e.maxTextureSize,u={[ss]:Tn,[Tn]:ss,[Te]:Te},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Se;x.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=n.getRenderTarget(),v=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),C=n.state;C.setBlending(us),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=p!==zi&&this.type===zi,D=p===zi&&this.type!==zi;for(let k=0,B=S.length;k<B;k++){let K=S[k],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ht=W.getFrameExtents();if(s.multiply(ht),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,W.mapSize.y=r.y)),W.map===null||U===!0||D===!0){let st=this.type!==zi?{minFilter:Fn,magFilter:Fn}:{};W.map!==null&&W.map.dispose(),W.map=new oi(s.x,s.y,st),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let dt=W.getViewportCount();for(let st=0;st<dt;st++){let xt=W.getViewport(st);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),C.viewport(o),W.updateMatrices(K,st),i=W.getFrustum(),T(E,A,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===zi&&b(W,A),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,v,w)};function b(S,E){let A=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new oi(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,A,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,A,f,_,null)}function M(S,E,A,y){let v=null,w=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)v=w;else if(v=A.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let C=v.uuid,U=E.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let k=D[U];k===void 0&&(k=v.clone(),D[U]=k,E.addEventListener("dispose",P)),v=k}if(v.visible=E.visible,v.wireframe=E.wireframe,y===zi?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let C=n.properties.get(v);C.light=A}return v}function T(S,E,A,y,v){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===zi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let U=t.update(S),D=S.material;if(Array.isArray(D)){let k=U.groups;for(let B=0,K=k.length;B<K;B++){let W=k[B],ht=D[W.materialIndex];if(ht&&ht.visible){let dt=M(S,ht,y,v);S.onBeforeShadow(n,S,E,A,U,dt,W),n.renderBufferDirect(A,null,U,dt,S,W),S.onAfterShadow(n,S,E,A,U,dt,W)}}}else if(D.visible){let k=M(S,D,y,v);S.onBeforeShadow(n,S,E,A,U,k,null),n.renderBufferDirect(A,null,U,k,S,null),S.onAfterShadow(n,S,E,A,U,k,null)}}let C=S.children;for(let U=0,D=C.length;U<D;U++)T(C[U],E,A,y,v)}function P(S){S.target.removeEventListener("dispose",P);for(let A in c){let y=c[A],v=S.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var j_={[ql]:Yl,[Zl]:jl,[Jl]:Ql,[sr]:Kl,[Yl]:ql,[jl]:Zl,[Ql]:Jl,[Kl]:sr};function Q_(n,t){function e(){let X=!1,Tt=new ye,lt=null,ft=new ye(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!X&&(n.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){X=Ct},setClear:function(Ct,Et,Kt,Ne,un){un===!0&&(Ct*=Ne,Et*=Ne,Kt*=Ne),Tt.set(Ct,Et,Kt,Ne),ft.equals(Tt)===!1&&(n.clearColor(Ct,Et,Kt,Ne),ft.copy(Tt))},reset:function(){X=!1,lt=null,ft.set(-1,0,0,0)}}}function i(){let X=!1,Tt=!1,lt=null,ft=null,Ct=null;return{setReversed:function(Et){if(Tt!==Et){let Kt=t.get("EXT_clip_control");Tt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let Ne=Ct;Ct=null,this.setClear(Ne)}Tt=Et},getReversed:function(){return Tt},setTest:function(Et){Et?V(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(Et){lt!==Et&&!X&&(n.depthMask(Et),lt=Et)},setFunc:function(Et){if(Tt&&(Et=j_[Et]),ft!==Et){switch(Et){case ql:n.depthFunc(n.NEVER);break;case Yl:n.depthFunc(n.ALWAYS);break;case Zl:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Et}},setLocked:function(Et){X=Et},setClear:function(Et){Ct!==Et&&(Tt&&(Et=1-Et),n.clearDepth(Et),Ct=Et)},reset:function(){X=!1,lt=null,ft=null,Ct=null,Tt=!1}}}function s(){let X=!1,Tt=null,lt=null,ft=null,Ct=null,Et=null,Kt=null,Ne=null,un=null;return{setTest:function(ve){X||(ve?V(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(ve){Tt!==ve&&!X&&(n.stencilMask(ve),Tt=ve)},setFunc:function(ve,xi,Zi){(lt!==ve||ft!==xi||Ct!==Zi)&&(n.stencilFunc(ve,xi,Zi),lt=ve,ft=xi,Ct=Zi)},setOp:function(ve,xi,Zi){(Et!==ve||Kt!==xi||Ne!==Zi)&&(n.stencilOp(ve,xi,Zi),Et=ve,Kt=xi,Ne=Zi)},setLocked:function(ve){X=ve},setClear:function(ve){un!==ve&&(n.clearStencil(ve),un=ve)},reset:function(){X=!1,Tt=null,lt=null,ft=null,Ct=null,Et=null,Kt=null,Ne=null,un=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,_=!1,m=null,p=null,b=null,M=null,T=null,P=null,S=null,E=new Vt(0,0,0),A=0,y=!1,v=null,w=null,C=null,U=null,D=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=K>=2);let ht=null,dt={},st=n.getParameter(n.SCISSOR_BOX),xt=n.getParameter(n.VIEWPORT),Rt=new ye().fromArray(st),it=new ye().fromArray(xt);function O(X,Tt,lt,ft){let Ct=new Uint8Array(4),Et=n.createTexture();n.bindTexture(X,Et),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<lt;Kt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(Tt+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Et}let q={};q[n.TEXTURE_2D]=O(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=O(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=O(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=O(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(n.DEPTH_TEST),o.setFunc(sr),zt(!1),Ot(vu),V(n.CULL_FACE),F(us);function V(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function J(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function Q(X,Tt){return u[X]!==Tt?(n.bindFramebuffer(X,Tt),u[X]=Tt,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Tt),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function ot(X,Tt){let lt=f,ft=!1;if(X){lt=d.get(Tt),lt===void 0&&(lt=[],d.set(Tt,lt));let Ct=X.textures;if(lt.length!==Ct.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,Kt=Ct.length;Et<Kt;Et++)lt[Et]=n.COLOR_ATTACHMENT0+Et;lt.length=Ct.length,ft=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,ft=!0);ft&&n.drawBuffers(lt)}function wt(X){return x!==X?(n.useProgram(X),x=X,!0):!1}let ct={[Ps]:n.FUNC_ADD,[np]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};ct[sp]=n.MIN,ct[rp]=n.MAX;let gt={[ap]:n.ZERO,[op]:n.ONE,[lp]:n.SRC_COLOR,[bl]:n.SRC_ALPHA,[pp]:n.SRC_ALPHA_SATURATE,[dp]:n.DST_COLOR,[hp]:n.DST_ALPHA,[cp]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[fp]:n.ONE_MINUS_DST_COLOR,[up]:n.ONE_MINUS_DST_ALPHA,[mp]:n.CONSTANT_COLOR,[gp]:n.ONE_MINUS_CONSTANT_COLOR,[vp]:n.CONSTANT_ALPHA,[xp]:n.ONE_MINUS_CONSTANT_ALPHA};function F(X,Tt,lt,ft,Ct,Et,Kt,Ne,un,ve){if(X===us){_===!0&&(J(n.BLEND),_=!1);return}if(_===!1&&(V(n.BLEND),_=!0),X!==ep){if(X!==m||ve!==y){if((p!==Ps||T!==Ps)&&(n.blendEquation(n.FUNC_ADD),p=Ps,T=Ps),ve)switch(X){case ai:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case on:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _u:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case on:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _u:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,M=null,P=null,S=null,E.set(0,0,0),A=0,m=X,y=ve}return}Ct=Ct||Tt,Et=Et||lt,Kt=Kt||ft,(Tt!==p||Ct!==T)&&(n.blendEquationSeparate(ct[Tt],ct[Ct]),p=Tt,T=Ct),(lt!==b||ft!==M||Et!==P||Kt!==S)&&(n.blendFuncSeparate(gt[lt],gt[ft],gt[Et],gt[Kt]),b=lt,M=ft,P=Et,S=Kt),(Ne.equals(E)===!1||un!==A)&&(n.blendColor(Ne.r,Ne.g,Ne.b,un),E.copy(Ne),A=un),m=X,y=!1}function bt(X,Tt){X.side===Te?J(n.CULL_FACE):V(n.CULL_FACE);let lt=X.side===Tn;Tt&&(lt=!lt),zt(lt),X.blending===ai&&X.transparent===!1?F(us):F(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let ft=X.stencilWrite;a.setTest(ft),ft&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ae(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(X){v!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),v=X)}function Ot(X){X!==Qf?(V(n.CULL_FACE),X!==w&&(X===vu?n.cullFace(n.BACK):X===tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),w=X}function Nt(X){X!==C&&(B&&n.lineWidth(X),C=X)}function ae(X,Tt,lt){X?(V(n.POLYGON_OFFSET_FILL),(U!==Tt||D!==lt)&&(n.polygonOffset(Tt,lt),U=Tt,D=lt)):J(n.POLYGON_OFFSET_FILL)}function Ft(X){X?V(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function N(X){X===void 0&&(X=n.TEXTURE0+k-1),ht!==X&&(n.activeTexture(X),ht=X)}function R(X,Tt,lt){lt===void 0&&(ht===null?lt=n.TEXTURE0+k-1:lt=ht);let ft=dt[lt];ft===void 0&&(ft={type:void 0,texture:void 0},dt[lt]=ft),(ft.type!==X||ft.texture!==Tt)&&(ht!==lt&&(n.activeTexture(lt),ht=lt),n.bindTexture(X,Tt||q[X]),ft.type=X,ft.texture=Tt)}function g(){let X=dt[ht];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function H(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function j(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function It(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _t(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Bt(X){Rt.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Rt.copy(X))}function Mt(X){it.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),it.copy(X))}function kt(X,Tt){let lt=c.get(Tt);lt===void 0&&(lt=new WeakMap,c.set(Tt,lt));let ft=lt.get(X);ft===void 0&&(ft=n.getUniformBlockIndex(Tt,X.name),lt.set(X,ft))}function Wt(X,Tt){let ft=c.get(Tt).get(X);l.get(Tt)!==ft&&(n.uniformBlockBinding(Tt,ft,X.__bindingPointIndex),l.set(Tt,ft))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,dt={},u={},d=new WeakMap,f=[],x=null,_=!1,m=null,p=null,b=null,M=null,T=null,P=null,S=null,E=new Vt(0,0,0),A=0,y=!1,v=null,w=null,C=null,U=null,D=null,Rt.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:J,bindFramebuffer:Q,drawBuffers:ot,useProgram:wt,setBlending:F,setMaterial:bt,setFlipSided:zt,setCullFace:Ot,setLineWidth:Nt,setPolygonOffset:ae,setScissorTest:Ft,activeTexture:N,bindTexture:R,unbindTexture:g,compressedTexImage2D:I,compressedTexImage3D:z,texImage2D:ut,texImage3D:_t,updateUBOMapping:kt,uniformBlockBinding:Wt,texStorage2D:It,texStorage3D:$,texSubImage2D:H,texSubImage3D:j,compressedTexSubImage2D:nt,compressedTexSubImage3D:rt,scissor:Bt,viewport:Mt,reset:ge}}function tb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,R){return f?new OffscreenCanvas(N,R):no("canvas")}function _(N,R,g){let I=1,z=Ft(N);if((z.width>g||z.height>g)&&(I=g/Math.max(z.width,z.height)),I<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let H=Math.floor(I*z.width),j=Math.floor(I*z.height);u===void 0&&(u=x(H,j));let nt=R?x(H,j):u;return nt.width=H,nt.height=j,nt.getContext("2d").drawImage(N,0,0,H,j),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+H+"x"+j+")."),nt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){n.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(N,R,g,I,z=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let H=R;if(R===n.RED&&(g===n.FLOAT&&(H=n.R32F),g===n.HALF_FLOAT&&(H=n.R16F),g===n.UNSIGNED_BYTE&&(H=n.R8)),R===n.RED_INTEGER&&(g===n.UNSIGNED_BYTE&&(H=n.R8UI),g===n.UNSIGNED_SHORT&&(H=n.R16UI),g===n.UNSIGNED_INT&&(H=n.R32UI),g===n.BYTE&&(H=n.R8I),g===n.SHORT&&(H=n.R16I),g===n.INT&&(H=n.R32I)),R===n.RG&&(g===n.FLOAT&&(H=n.RG32F),g===n.HALF_FLOAT&&(H=n.RG16F),g===n.UNSIGNED_BYTE&&(H=n.RG8)),R===n.RG_INTEGER&&(g===n.UNSIGNED_BYTE&&(H=n.RG8UI),g===n.UNSIGNED_SHORT&&(H=n.RG16UI),g===n.UNSIGNED_INT&&(H=n.RG32UI),g===n.BYTE&&(H=n.RG8I),g===n.SHORT&&(H=n.RG16I),g===n.INT&&(H=n.RG32I)),R===n.RGB_INTEGER&&(g===n.UNSIGNED_BYTE&&(H=n.RGB8UI),g===n.UNSIGNED_SHORT&&(H=n.RGB16UI),g===n.UNSIGNED_INT&&(H=n.RGB32UI),g===n.BYTE&&(H=n.RGB8I),g===n.SHORT&&(H=n.RGB16I),g===n.INT&&(H=n.RGB32I)),R===n.RGBA_INTEGER&&(g===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),g===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),g===n.UNSIGNED_INT&&(H=n.RGBA32UI),g===n.BYTE&&(H=n.RGBA8I),g===n.SHORT&&(H=n.RGBA16I),g===n.INT&&(H=n.RGBA32I)),R===n.RGB&&g===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),R===n.RGBA){let j=z?to:ce.getTransfer(I);g===n.FLOAT&&(H=n.RGBA32F),g===n.HALF_FLOAT&&(H=n.RGBA16F),g===n.UNSIGNED_BYTE&&(H=j===_e?n.SRGB8_ALPHA8:n.RGBA8),g===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),g===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function T(N,R){let g;return N?R===null||R===Bs||R===pr?g=n.DEPTH24_STENCIL8:R===Ti?g=n.DEPTH32F_STENCIL8:R===fa&&(g=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Bs||R===pr?g=n.DEPTH_COMPONENT24:R===Ti?g=n.DEPTH_COMPONENT32F:R===fa&&(g=n.DEPTH_COMPONENT16),g}function P(N,R){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Fn&&N.minFilter!==Xn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function S(N){let R=N.target;R.removeEventListener("dispose",S),A(R),R.isVideoTexture&&h.delete(R)}function E(N){let R=N.target;R.removeEventListener("dispose",E),v(R)}function A(N){let R=i.get(N);if(R.__webglInit===void 0)return;let g=N.source,I=d.get(g);if(I){let z=I[R.__cacheKey];z.usedTimes--,z.usedTimes===0&&y(N),Object.keys(I).length===0&&d.delete(g)}i.remove(N)}function y(N){let R=i.get(N);n.deleteTexture(R.__webglTexture);let g=N.source,I=d.get(g);delete I[R.__cacheKey],o.memory.textures--}function v(N){let R=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(R.__webglFramebuffer[I]))for(let z=0;z<R.__webglFramebuffer[I].length;z++)n.deleteFramebuffer(R.__webglFramebuffer[I][z]);else n.deleteFramebuffer(R.__webglFramebuffer[I]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[I])}else{if(Array.isArray(R.__webglFramebuffer))for(let I=0;I<R.__webglFramebuffer.length;I++)n.deleteFramebuffer(R.__webglFramebuffer[I]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let I=0;I<R.__webglColorRenderbuffer.length;I++)R.__webglColorRenderbuffer[I]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[I]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let g=N.textures;for(let I=0,z=g.length;I<z;I++){let H=i.get(g[I]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(g[I])}i.remove(N)}let w=0;function C(){w=0}function U(){let N=w;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),w+=1,N}function D(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function k(N,R){let g=i.get(N);if(N.isVideoTexture&&Nt(N),N.isRenderTargetTexture===!1&&N.version>0&&g.__version!==N.version){let I=N.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(g,N,R);return}}e.bindTexture(n.TEXTURE_2D,g.__webglTexture,n.TEXTURE0+R)}function B(N,R){let g=i.get(N);if(N.version>0&&g.__version!==N.version){it(g,N,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,g.__webglTexture,n.TEXTURE0+R)}function K(N,R){let g=i.get(N);if(N.version>0&&g.__version!==N.version){it(g,N,R);return}e.bindTexture(n.TEXTURE_3D,g.__webglTexture,n.TEXTURE0+R)}function W(N,R){let g=i.get(N);if(N.version>0&&g.__version!==N.version){O(g,N,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,g.__webglTexture,n.TEXTURE0+R)}let ht={[wl]:n.REPEAT,[Is]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},dt={[Fn]:n.NEAREST,[Cp]:n.NEAREST_MIPMAP_NEAREST,[vo]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[nc]:n.LINEAR_MIPMAP_NEAREST,[ks]:n.LINEAR_MIPMAP_LINEAR},st={[Lp]:n.NEVER,[Bp]:n.ALWAYS,[Dp]:n.LESS,[Du]:n.LEQUAL,[Up]:n.EQUAL,[kp]:n.GEQUAL,[Np]:n.GREATER,[Fp]:n.NOTEQUAL};function xt(N,R){if(R.type===Ti&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Xn||R.magFilter===nc||R.magFilter===vo||R.magFilter===ks||R.minFilter===Xn||R.minFilter===nc||R.minFilter===vo||R.minFilter===ks)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,ht[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,ht[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,ht[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,dt[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,dt[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,st[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Fn||R.minFilter!==vo&&R.minFilter!==ks||R.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let g=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Rt(N,R){let g=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",S));let I=R.source,z=d.get(I);z===void 0&&(z={},d.set(I,z));let H=D(R);if(H!==N.__cacheKey){z[H]===void 0&&(z[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,g=!0),z[H].usedTimes++;let j=z[N.__cacheKey];j!==void 0&&(z[N.__cacheKey].usedTimes--,j.usedTimes===0&&y(R)),N.__cacheKey=H,N.__webglTexture=z[H].texture}return g}function it(N,R,g){let I=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(I=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(I=n.TEXTURE_3D);let z=Rt(N,R),H=R.source;e.bindTexture(I,N.__webglTexture,n.TEXTURE0+g);let j=i.get(H);if(H.version!==j.__version||z===!0){e.activeTexture(n.TEXTURE0+g);let nt=ce.getPrimaries(ce.workingColorSpace),rt=R.colorSpace===fs?null:ce.getPrimaries(R.colorSpace),It=R.colorSpace===fs||nt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let $=_(R.image,!1,s.maxTextureSize);$=ae(R,$);let ut=r.convert(R.format,R.colorSpace),_t=r.convert(R.type),Bt=M(R.internalFormat,ut,_t,R.colorSpace,R.isVideoTexture);xt(I,R);let Mt,kt=R.mipmaps,Wt=R.isVideoTexture!==!0,ge=j.__version===void 0||z===!0,X=H.dataReady,Tt=P(R,$);if(R.isDepthTexture)Bt=T(R.format===rr,R.type),ge&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Bt,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,Bt,$.width,$.height,0,ut,_t,null));else if(R.isDataTexture)if(kt.length>0){Wt&&ge&&e.texStorage2D(n.TEXTURE_2D,Tt,Bt,kt[0].width,kt[0].height);for(let lt=0,ft=kt.length;lt<ft;lt++)Mt=kt[lt],Wt?X&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Mt.width,Mt.height,ut,_t,Mt.data):e.texImage2D(n.TEXTURE_2D,lt,Bt,Mt.width,Mt.height,0,ut,_t,Mt.data);R.generateMipmaps=!1}else Wt?(ge&&e.texStorage2D(n.TEXTURE_2D,Tt,Bt,$.width,$.height),X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,ut,_t,$.data)):e.texImage2D(n.TEXTURE_2D,0,Bt,$.width,$.height,0,ut,_t,$.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Wt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Bt,kt[0].width,kt[0].height,$.depth);for(let lt=0,ft=kt.length;lt<ft;lt++)if(Mt=kt[lt],R.format!==hi)if(ut!==null)if(Wt){if(X)if(R.layerUpdates.size>0){let Ct=zu(Mt.width,Mt.height,R.format,R.type);for(let Et of R.layerUpdates){let Kt=Mt.data.subarray(Et*Ct/Mt.data.BYTES_PER_ELEMENT,(Et+1)*Ct/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Et,Mt.width,Mt.height,1,ut,Kt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Mt.width,Mt.height,$.depth,ut,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,Bt,Mt.width,Mt.height,$.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Mt.width,Mt.height,$.depth,ut,_t,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,Bt,Mt.width,Mt.height,$.depth,0,ut,_t,Mt.data)}else{Wt&&ge&&e.texStorage2D(n.TEXTURE_2D,Tt,Bt,kt[0].width,kt[0].height);for(let lt=0,ft=kt.length;lt<ft;lt++)Mt=kt[lt],R.format!==hi?ut!==null?Wt?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,Mt.width,Mt.height,ut,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,Bt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?X&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Mt.width,Mt.height,ut,_t,Mt.data):e.texImage2D(n.TEXTURE_2D,lt,Bt,Mt.width,Mt.height,0,ut,_t,Mt.data)}else if(R.isDataArrayTexture)if(Wt){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Bt,$.width,$.height,$.depth),X)if(R.layerUpdates.size>0){let lt=zu($.width,$.height,R.format,R.type);for(let ft of R.layerUpdates){let Ct=$.data.subarray(ft*lt/$.data.BYTES_PER_ELEMENT,(ft+1)*lt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,$.width,$.height,1,ut,_t,Ct)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ut,_t,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,$.width,$.height,$.depth,0,ut,_t,$.data);else if(R.isData3DTexture)Wt?(ge&&e.texStorage3D(n.TEXTURE_3D,Tt,Bt,$.width,$.height,$.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ut,_t,$.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,$.width,$.height,$.depth,0,ut,_t,$.data);else if(R.isFramebufferTexture){if(ge)if(Wt)e.texStorage2D(n.TEXTURE_2D,Tt,Bt,$.width,$.height);else{let lt=$.width,ft=$.height;for(let Ct=0;Ct<Tt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Bt,lt,ft,0,ut,_t,null),lt>>=1,ft>>=1}}else if(kt.length>0){if(Wt&&ge){let lt=Ft(kt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Bt,lt.width,lt.height)}for(let lt=0,ft=kt.length;lt<ft;lt++)Mt=kt[lt],Wt?X&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,ut,_t,Mt):e.texImage2D(n.TEXTURE_2D,lt,Bt,ut,_t,Mt);R.generateMipmaps=!1}else if(Wt){if(ge){let lt=Ft($);e.texStorage2D(n.TEXTURE_2D,Tt,Bt,lt.width,lt.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,_t,$)}else e.texImage2D(n.TEXTURE_2D,0,Bt,ut,_t,$);m(R)&&p(I),j.__version=H.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function O(N,R,g){if(R.image.length!==6)return;let I=Rt(N,R),z=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+g);let H=i.get(z);if(z.version!==H.__version||I===!0){e.activeTexture(n.TEXTURE0+g);let j=ce.getPrimaries(ce.workingColorSpace),nt=R.colorSpace===fs?null:ce.getPrimaries(R.colorSpace),rt=R.colorSpace===fs||j===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let It=R.isCompressedTexture||R.image[0].isCompressedTexture,$=R.image[0]&&R.image[0].isDataTexture,ut=[];for(let ft=0;ft<6;ft++)!It&&!$?ut[ft]=_(R.image[ft],!0,s.maxCubemapSize):ut[ft]=$?R.image[ft].image:R.image[ft],ut[ft]=ae(R,ut[ft]);let _t=ut[0],Bt=r.convert(R.format,R.colorSpace),Mt=r.convert(R.type),kt=M(R.internalFormat,Bt,Mt,R.colorSpace),Wt=R.isVideoTexture!==!0,ge=H.__version===void 0||I===!0,X=z.dataReady,Tt=P(R,_t);xt(n.TEXTURE_CUBE_MAP,R);let lt;if(It){Wt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,kt,_t.width,_t.height);for(let ft=0;ft<6;ft++){lt=ut[ft].mipmaps;for(let Ct=0;Ct<lt.length;Ct++){let Et=lt[Ct];R.format!==hi?Bt!==null?Wt?X&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,0,0,Et.width,Et.height,Bt,Et.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,kt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,0,0,Et.width,Et.height,Bt,Mt,Et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,kt,Et.width,Et.height,0,Bt,Mt,Et.data)}}}else{if(lt=R.mipmaps,Wt&&ge){lt.length>0&&Tt++;let ft=Ft(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,kt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if($){Wt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,ut[ft].width,ut[ft].height,Bt,Mt,ut[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,kt,ut[ft].width,ut[ft].height,0,Bt,Mt,ut[ft].data);for(let Ct=0;Ct<lt.length;Ct++){let Kt=lt[Ct].image[ft].image;Wt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,0,0,Kt.width,Kt.height,Bt,Mt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,kt,Kt.width,Kt.height,0,Bt,Mt,Kt.data)}}else{Wt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Bt,Mt,ut[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,kt,Bt,Mt,ut[ft]);for(let Ct=0;Ct<lt.length;Ct++){let Et=lt[Ct];Wt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,0,0,Bt,Mt,Et.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,kt,Bt,Mt,Et.image[ft])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),H.__version=z.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function q(N,R,g,I,z,H){let j=r.convert(g.format,g.colorSpace),nt=r.convert(g.type),rt=M(g.internalFormat,j,nt,g.colorSpace),It=i.get(R),$=i.get(g);if($.__renderTarget=R,!It.__hasExternalTextures){let ut=Math.max(1,R.width>>H),_t=Math.max(1,R.height>>H);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?e.texImage3D(z,H,rt,ut,_t,R.depth,0,j,nt,null):e.texImage2D(z,H,rt,ut,_t,0,j,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Ot(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,I,z,$.__webglTexture,0,zt(R)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,I,z,$.__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function V(N,R,g){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){let I=R.depthTexture,z=I&&I.isDepthTexture?I.type:null,H=T(R.stencilBuffer,z),j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=zt(R);Ot(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,H,R.width,R.height):g?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,H,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,H,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,N)}else{let I=R.textures;for(let z=0;z<I.length;z++){let H=I[z],j=r.convert(H.format,H.colorSpace),nt=r.convert(H.type),rt=M(H.internalFormat,j,nt,H.colorSpace),It=zt(R);g&&Ot(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,rt,R.width,R.height):Ot(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,rt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,rt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let I=i.get(R.depthTexture);I.__renderTarget=R,(!I.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);let z=I.__webglTexture,H=zt(R);if(R.depthTexture.format===ir)Ot(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0);else if(R.depthTexture.format===rr)Ot(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Q(N){let R=i.get(N),g=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let I=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),I){let z=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,I.removeEventListener("dispose",z)};I.addEventListener("dispose",z),R.__depthDisposeCallback=z}R.__boundDepthTexture=I}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(g)throw new Error("target.depthTexture not supported in Cube render targets");J(R.__webglFramebuffer,N)}else if(g){R.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[I]),R.__webglDepthbuffer[I]===void 0)R.__webglDepthbuffer[I]=n.createRenderbuffer(),V(R.__webglDepthbuffer[I],N,!1);else{let z=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=R.__webglDepthbuffer[I];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,H)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),V(R.__webglDepthbuffer,N,!1);else{let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(N,R,g){let I=i.get(N);R!==void 0&&q(I.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),g!==void 0&&Q(N)}function wt(N){let R=N.texture,g=i.get(N),I=i.get(R);N.addEventListener("dispose",E);let z=N.textures,H=N.isWebGLCubeRenderTarget===!0,j=z.length>1;if(j||(I.__webglTexture===void 0&&(I.__webglTexture=n.createTexture()),I.__version=R.version,o.memory.textures++),H){g.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(R.mipmaps&&R.mipmaps.length>0){g.__webglFramebuffer[nt]=[];for(let rt=0;rt<R.mipmaps.length;rt++)g.__webglFramebuffer[nt][rt]=n.createFramebuffer()}else g.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){g.__webglFramebuffer=[];for(let nt=0;nt<R.mipmaps.length;nt++)g.__webglFramebuffer[nt]=n.createFramebuffer()}else g.__webglFramebuffer=n.createFramebuffer();if(j)for(let nt=0,rt=z.length;nt<rt;nt++){let It=i.get(z[nt]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Ot(N)===!1){g.__webglMultisampledFramebuffer=n.createFramebuffer(),g.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let nt=0;nt<z.length;nt++){let rt=z[nt];g.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,g.__webglColorRenderbuffer[nt]);let It=r.convert(rt.format,rt.colorSpace),$=r.convert(rt.type),ut=M(rt.internalFormat,It,$,rt.colorSpace,N.isXRRenderTarget===!0),_t=zt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ut,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,g.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(g.__webglDepthRenderbuffer=n.createRenderbuffer(),V(g.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture),xt(n.TEXTURE_CUBE_MAP,R);for(let nt=0;nt<6;nt++)if(R.mipmaps&&R.mipmaps.length>0)for(let rt=0;rt<R.mipmaps.length;rt++)q(g.__webglFramebuffer[nt][rt],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,rt);else q(g.__webglFramebuffer[nt],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(j){for(let nt=0,rt=z.length;nt<rt;nt++){let It=z[nt],$=i.get(It);e.bindTexture(n.TEXTURE_2D,$.__webglTexture),xt(n.TEXTURE_2D,It),q(g.__webglFramebuffer,N,It,n.COLOR_ATTACHMENT0+nt,n.TEXTURE_2D,0),m(It)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,I.__webglTexture),xt(nt,R),R.mipmaps&&R.mipmaps.length>0)for(let rt=0;rt<R.mipmaps.length;rt++)q(g.__webglFramebuffer[rt],N,R,n.COLOR_ATTACHMENT0,nt,rt);else q(g.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,nt,0);m(R)&&p(nt),e.unbindTexture()}N.depthBuffer&&Q(N)}function ct(N){let R=N.textures;for(let g=0,I=R.length;g<I;g++){let z=R[g];if(m(z)){let H=b(N),j=i.get(z).__webglTexture;e.bindTexture(H,j),p(H),e.unbindTexture()}}}let gt=[],F=[];function bt(N){if(N.samples>0){if(Ot(N)===!1){let R=N.textures,g=N.width,I=N.height,z=n.COLOR_BUFFER_BIT,H=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=i.get(N),nt=R.length>1;if(nt)for(let rt=0;rt<R.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let rt=0;rt<R.length;rt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let It=i.get(R[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,g,I,0,0,g,I,z,n.NEAREST),l===!0&&(gt.length=0,F.length=0,gt.push(n.COLOR_ATTACHMENT0+rt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(gt.push(H),F.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let rt=0;rt<R.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let It=i.get(R[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function zt(N){return Math.min(s.maxSamples,N.samples)}function Ot(N){let R=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Nt(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function ae(N,R){let g=N.colorSpace,I=N.format,z=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||g!==rs&&g!==fs&&(ce.getTransfer(g)===_e?(I!==hi||z!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",g)),R}function Ft(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=C,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=ot,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Ot}function eb(n,t){function e(i,s=fs){let r,o=ce.getTransfer(s);if(i===Vi)return n.UNSIGNED_BYTE;if(i===sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wu)return n.BYTE;if(i===Su)return n.SHORT;if(i===fa)return n.UNSIGNED_SHORT;if(i===ic)return n.INT;if(i===Bs)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===pa)return n.HALF_FLOAT;if(i===Au)return n.ALPHA;if(i===Eu)return n.RGB;if(i===hi)return n.RGBA;if(i===Cu)return n.LUMINANCE;if(i===Ru)return n.LUMINANCE_ALPHA;if(i===ir)return n.DEPTH_COMPONENT;if(i===rr)return n.DEPTH_STENCIL;if(i===ac)return n.RED;if(i===oc)return n.RED_INTEGER;if(i===Iu)return n.RG;if(i===lc)return n.RG_INTEGER;if(i===cc)return n.RGBA_INTEGER;if(i===xo||i===yo||i===_o||i===bo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hc||i===uc||i===dc||i===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pc||i===mc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vc||i===xc||i===yc||i===_c||i===bc||i===Mc||i===wc||i===Sc||i===Tc||i===Ac||i===Ec||i===Cc||i===Rc||i===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_c)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ac)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mo||i===Pc||i===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mo)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pu||i===Dc||i===Uc||i===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ib=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Le({vertexShader:nb,fragmentShader:ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},td=class extends as{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,_=new Qu,m=e.getContextAttributes(),p=null,b=null,M=[],T=[],P=new $t,S=null,E=new bn;E.viewport=new ye;let A=new bn;A.viewport=new ye;let y=[E,A],v=new $l,w=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let O=M[it];return O===void 0&&(O=new la,M[it]=O),O.getTargetRaySpace()},this.getControllerGrip=function(it){let O=M[it];return O===void 0&&(O=new la,M[it]=O),O.getGripSpace()},this.getHand=function(it){let O=M[it];return O===void 0&&(O=new la,M[it]=O),O.getHandSpace()};function U(it){let O=T.indexOf(it.inputSource);if(O===-1)return;let q=M[O];q!==void 0&&(q.update(it.inputSource,it.frame,c||o),q.dispatchEvent({type:it.type,data:it.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let it=0;it<M.length;it++){let O=T[it];O!==null&&(T[it]=null,M[it].disconnect(O))}w=null,C=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,V=null,J=null;m.depth&&(J=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?rr:ir,V=m.stencil?pr:Bs);let Q={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Q),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new oi(d.textureWidth,d.textureHeight,{format:hi,type:Vi,depthTexture:new co(d.textureWidth,d.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new oi(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(it){for(let O=0;O<it.removed.length;O++){let q=it.removed[O],V=T.indexOf(q);V>=0&&(T[V]=null,M[V].disconnect(q))}for(let O=0;O<it.added.length;O++){let q=it.added[O],V=T.indexOf(q);if(V===-1){for(let Q=0;Q<M.length;Q++)if(Q>=T.length){T.push(q),V=Q;break}else if(T[Q]===null){T[Q]=q,V=Q;break}if(V===-1)break}let J=M[V];J&&J.connect(q)}}let B=new G,K=new G;function W(it,O,q){B.setFromMatrixPosition(O.matrixWorld),K.setFromMatrixPosition(q.matrixWorld);let V=B.distanceTo(K),J=O.projectionMatrix.elements,Q=q.projectionMatrix.elements,ot=J[14]/(J[10]-1),wt=J[14]/(J[10]+1),ct=(J[9]+1)/J[5],gt=(J[9]-1)/J[5],F=(J[8]-1)/J[0],bt=(Q[8]+1)/Q[0],zt=ot*F,Ot=ot*bt,Nt=V/(-F+bt),ae=Nt*-F;if(O.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(ae),it.translateZ(Nt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),J[10]===-1)it.projectionMatrix.copy(O.projectionMatrix),it.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let Ft=ot+Nt,N=wt+Nt,R=zt-ae,g=Ot+(V-ae),I=ct*wt/N*Ft,z=gt*wt/N*Ft;it.projectionMatrix.makePerspective(R,g,I,z,Ft,N),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function ht(it,O){O===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(O.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let O=it.near,q=it.far;_.texture!==null&&(_.depthNear>0&&(O=_.depthNear),_.depthFar>0&&(q=_.depthFar)),v.near=A.near=E.near=O,v.far=A.far=E.far=q,(w!==v.near||C!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,C=v.far),E.layers.mask=it.layers.mask|2,A.layers.mask=it.layers.mask|4,v.layers.mask=E.layers.mask|A.layers.mask;let V=it.parent,J=v.cameras;ht(v,V);for(let Q=0;Q<J.length;Q++)ht(J[Q],V);J.length===2?W(v,E,A):v.projectionMatrix.copy(E.projectionMatrix),dt(it,v,V)};function dt(it,O,q){q===null?it.matrix.copy(O.matrixWorld):(it.matrix.copy(q.matrixWorld),it.matrix.invert(),it.matrix.multiply(O.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(O.projectionMatrix),it.projectionMatrixInverse.copy(O.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=ra*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let st=null;function xt(it,O){if(h=O.getViewerPose(c||o),x=O,h!==null){let q=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let V=!1;q.length!==v.cameras.length&&(v.cameras.length=0,V=!0);for(let ot=0;ot<q.length;ot++){let wt=q[ot],ct=null;if(f!==null)ct=f.getViewport(wt);else{let F=u.getViewSubImage(d,wt);ct=F.viewport,ot===0&&(t.setRenderTargetTextures(b,F.colorTexture,d.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(b))}let gt=y[ot];gt===void 0&&(gt=new bn,gt.layers.enable(ot),gt.viewport=new ye,y[ot]=gt),gt.matrix.fromArray(wt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(wt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(ct.x,ct.y,ct.width,ct.height),ot===0&&(v.matrix.copy(gt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),V===!0&&v.cameras.push(gt)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let ot=u.getDepthInformation(q[0]);ot&&ot.isValid&&ot.texture&&_.init(t,ot,s.renderState)}}for(let q=0;q<M.length;q++){let V=T[q],J=M[q];V!==null&&J!==void 0&&J.update(V,O,c||o)}st&&st(it,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),x=null}let Rt=new gm;Rt.setAnimationLoop(xt),this.setAnimationLoop=function(it){st=it},this.dispose=function(){}}},vr=new qn,sb=new ne;function rb(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ku(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,T=b.envMapRotation;M&&(m.envMap.value=M,vr.copy(T),vr.x*=-1,vr.y*=-1,vr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),m.envMapRotation.value.setFromMatrix4(sb.makeRotationFromEuler(vr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ab(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let T=M.program;i.uniformBlockBinding(b,T)}function c(b,M){let T=s[b.id];T===void 0&&(x(b),T=h(b),s[b.id]=T,b.addEventListener("dispose",m));let P=M.program;i.updateUBOMapping(b,P);let S=t.render.frame;r[b.id]!==S&&(d(b),r[b.id]=S)}function h(b){let M=u();b.__bindingPointIndex=M;let T=n.createBuffer(),P=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,P,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,T),T}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let M=s[b.id],T=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,E=T.length;S<E;S++){let A=Array.isArray(T[S])?T[S]:[T[S]];for(let y=0,v=A.length;y<v;y++){let w=A[y];if(f(w,S,y,P)===!0){let C=w.__offset,U=Array.isArray(w.value)?w.value:[w.value],D=0;for(let k=0;k<U.length;k++){let B=U[k],K=_(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,C+D,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,D),D+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,M,T,P){let S=b.value,E=M+"_"+T;if(P[E]===void 0)return typeof S=="number"||typeof S=="boolean"?P[E]=S:P[E]=S.clone(),!0;{let A=P[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return P[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function x(b){let M=b.uniforms,T=0,P=16;for(let E=0,A=M.length;E<A;E++){let y=Array.isArray(M[E])?M[E]:[M[E]];for(let v=0,w=y.length;v<w;v++){let C=y[v],U=Array.isArray(C.value)?C.value:[C.value];for(let D=0,k=U.length;D<k;D++){let B=U[D],K=_(B),W=T%P,ht=W%K.boundary,dt=W+ht;T+=ht,dt!==0&&P-dt<K.storage&&(T+=P-dt),C.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=T,T+=K.storage}}}let S=T%P;return S>0&&(T+=P-S),b.__size=T,b.__cache={},this}function _(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let T=o.indexOf(M.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var xa=class{constructor(t={}){let{canvas:e=Op(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=ds,this.toneMappingExposure=1;let T=this,P=!1,S=0,E=0,A=null,y=-1,v=null,w=new ye,C=new ye,U=null,D=new Vt(0),k=0,B=e.width,K=e.height,W=1,ht=null,dt=null,st=new ye(0,0,B,K),xt=new ye(0,0,B,K),Rt=!1,it=new ha,O=!1,q=!1;this.transmissionResolutionScale=1;let V=new ne,J=new ne,Q=new G,ot=new ye,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function gt(){return A===null?W:1}let F=i;function bt(L,Y){return e.getContext(L,Y)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xl}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Et,!1),F===null){let Y="webgl2";if(F=bt(Y,L),F===null)throw bt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let zt,Ot,Nt,ae,Ft,N,R,g,I,z,H,j,nt,rt,It,$,ut,_t,Bt,Mt,kt,Wt,ge,X;function Tt(){zt=new Sy(F),zt.init(),Wt=new eb(F,zt),Ot=new vy(F,zt,t,Wt),Nt=new Q_(F,zt),Ot.reverseDepthBuffer&&d&&Nt.buffers.depth.setReversed(!0),ae=new Ey(F),Ft=new z_,N=new tb(F,zt,Nt,Ft,Ot,Wt,ae),R=new yy(T),g=new wy(T),I=new D1(F),ge=new my(F,I),z=new Ty(F,I,ae,ge),H=new Ry(F,z,I,ae),Bt=new Cy(F,Ot,N),$=new xy(Ft),j=new O_(T,R,g,zt,Ot,ge,$),nt=new rb(T,Ft),rt=new H_,It=new Y_(zt),_t=new py(T,R,g,Nt,H,f,l),ut=new K_(T,H,Ot),X=new ab(F,ae,Ot,Nt),Mt=new gy(F,zt,ae),kt=new Ay(F,zt,ae),ae.programs=j.programs,T.capabilities=Ot,T.extensions=zt,T.properties=Ft,T.renderLists=rt,T.shadowMap=ut,T.state=Nt,T.info=ae}Tt();let lt=new td(T,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=zt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=zt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(L){L!==void 0&&(W=L,this.setSize(B,K,!1))},this.getSize=function(L){return L.set(B,K)},this.setSize=function(L,Y,tt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,K=Y,e.width=Math.floor(L*W),e.height=Math.floor(Y*W),tt===!0&&(e.style.width=L+"px",e.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(B*W,K*W).floor()},this.setDrawingBufferSize=function(L,Y,tt){B=L,K=Y,W=tt,e.width=Math.floor(L*tt),e.height=Math.floor(Y*tt),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(w)},this.getViewport=function(L){return L.copy(st)},this.setViewport=function(L,Y,tt,et){L.isVector4?st.set(L.x,L.y,L.z,L.w):st.set(L,Y,tt,et),Nt.viewport(w.copy(st).multiplyScalar(W).round())},this.getScissor=function(L){return L.copy(xt)},this.setScissor=function(L,Y,tt,et){L.isVector4?xt.set(L.x,L.y,L.z,L.w):xt.set(L,Y,tt,et),Nt.scissor(C.copy(xt).multiplyScalar(W).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(L){Nt.setScissorTest(Rt=L)},this.setOpaqueSort=function(L){ht=L},this.setTransparentSort=function(L){dt=L},this.getClearColor=function(L){return L.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(L=!0,Y=!0,tt=!0){let et=0;if(L){let Z=!1;if(A!==null){let vt=A.texture.format;Z=vt===cc||vt===lc||vt===oc}if(Z){let vt=A.texture.type,At=vt===Vi||vt===Bs||vt===fa||vt===pr||vt===sc||vt===rc,Lt=_t.getClearColor(),Dt=_t.getClearAlpha(),qt=Lt.r,Yt=Lt.g,Ht=Lt.b;At?(x[0]=qt,x[1]=Yt,x[2]=Ht,x[3]=Dt,F.clearBufferuiv(F.COLOR,0,x)):(_[0]=qt,_[1]=Yt,_[2]=Ht,_[3]=Dt,F.clearBufferiv(F.COLOR,0,_))}else et|=F.COLOR_BUFFER_BIT}Y&&(et|=F.DEPTH_BUFFER_BIT),tt&&(et|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),_t.dispose(),rt.dispose(),It.dispose(),Ft.dispose(),R.dispose(),g.dispose(),H.dispose(),ge.dispose(),X.dispose(),j.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",xf),lt.removeEventListener("sessionend",yf),Js.stop()};function ft(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let L=ae.autoReset,Y=ut.enabled,tt=ut.autoUpdate,et=ut.needsUpdate,Z=ut.type;Tt(),ae.autoReset=L,ut.enabled=Y,ut.autoUpdate=tt,ut.needsUpdate=et,ut.type=Z}function Et(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Kt(L){let Y=L.target;Y.removeEventListener("dispose",Kt),Ne(Y)}function Ne(L){un(L),Ft.remove(L)}function un(L){let Y=Ft.get(L).programs;Y!==void 0&&(Y.forEach(function(tt){j.releaseProgram(tt)}),L.isShaderMaterial&&j.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,tt,et,Z,vt){Y===null&&(Y=wt);let At=Z.isMesh&&Z.matrixWorld.determinant()<0,Lt=Ag(L,Y,tt,et,Z);Nt.setMaterial(et,At);let Dt=tt.index,qt=1;if(et.wireframe===!0){if(Dt=z.getWireframeAttribute(tt),Dt===void 0)return;qt=2}let Yt=tt.drawRange,Ht=tt.attributes.position,le=Yt.start*qt,pe=(Yt.start+Yt.count)*qt;vt!==null&&(le=Math.max(le,vt.start*qt),pe=Math.min(pe,(vt.start+vt.count)*qt)),Dt!==null?(le=Math.max(le,0),pe=Math.min(pe,Dt.count)):Ht!=null&&(le=Math.max(le,0),pe=Math.min(pe,Ht.count));let Xe=pe-le;if(Xe<0||Xe===1/0)return;ge.setup(Z,et,Lt,tt,Dt);let Fe,ue=Mt;if(Dt!==null&&(Fe=I.get(Dt),ue=kt,ue.setIndex(Fe)),Z.isMesh)et.wireframe===!0?(Nt.setLineWidth(et.wireframeLinewidth*gt()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(Z.isLine){let Gt=et.linewidth;Gt===void 0&&(Gt=1),Nt.setLineWidth(Gt*gt()),Z.isLineSegments?ue.setMode(F.LINES):Z.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else Z.isPoints?ue.setMode(F.POINTS):Z.isSprite&&ue.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ue.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Gt=Z._multiDrawStarts,rn=Z._multiDrawCounts,me=Z._multiDrawCount,yi=Dt?I.get(Dt).bytesPerElement:1,zr=Ft.get(et).currentProgram.getUniforms();for(let Gn=0;Gn<me;Gn++)zr.setValue(F,"_gl_DrawID",Gn),ue.render(Gt[Gn]/yi,rn[Gn])}else if(Z.isInstancedMesh)ue.renderInstances(le,Xe,Z.count);else if(tt.isInstancedBufferGeometry){let Gt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,rn=Math.min(tt.instanceCount,Gt);ue.renderInstances(le,Xe,rn)}else ue.render(le,Xe)};function ve(L,Y,tt){L.transparent===!0&&L.side===Te&&L.forceSinglePass===!1?(L.side=Tn,L.needsUpdate=!0,Ko(L,Y,tt),L.side=ss,L.needsUpdate=!0,Ko(L,Y,tt),L.side=Te):Ko(L,Y,tt)}this.compile=function(L,Y,tt=null){tt===null&&(tt=L),p=It.get(tt),p.init(Y),M.push(p),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),L!==tt&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let et=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let vt=Z.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){let Lt=vt[At];ve(Lt,tt,Z),et.add(Lt)}else ve(vt,tt,Z),et.add(vt)}),p=M.pop(),et},this.compileAsync=function(L,Y,tt=null){let et=this.compile(L,Y,tt);return new Promise(Z=>{function vt(){if(et.forEach(function(At){Ft.get(At).currentProgram.isReady()&&et.delete(At)}),et.size===0){Z(L);return}setTimeout(vt,10)}zt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let xi=null;function Zi(L){xi&&xi(L)}function xf(){Js.stop()}function yf(){Js.start()}let Js=new gm;Js.setAnimationLoop(Zi),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(L){xi=L,lt.setAnimationLoop(L),L===null?Js.stop():Js.start()},lt.addEventListener("sessionstart",xf),lt.addEventListener("sessionend",yf),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(Y),Y=lt.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,Y,A),p=It.get(L,M.length),p.init(Y),M.push(p),J.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),it.setFromProjectionMatrix(J),q=this.localClippingEnabled,O=$.init(this.clippingPlanes,q),m=rt.get(L,b.length),m.init(),b.push(m),lt.enabled===!0&&lt.isPresenting===!0){let vt=T.xr.getDepthSensingMesh();vt!==null&&Bh(vt,Y,-1/0,T.sortObjects)}Bh(L,Y,0,T.sortObjects),m.finish(),T.sortObjects===!0&&m.sort(ht,dt),ct=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ct&&_t.addToRenderList(m,L),this.info.render.frame++,O===!0&&$.beginShadows();let tt=p.state.shadowsArray;ut.render(tt,L,Y),O===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let vt=Y.cameras;if(Z.length>0)for(let At=0,Lt=vt.length;At<Lt;At++){let Dt=vt[At];bf(et,Z,L,Dt)}ct&&_t.render(L);for(let At=0,Lt=vt.length;At<Lt;At++){let Dt=vt[At];_f(m,L,Dt,Dt.viewport)}}else Z.length>0&&bf(et,Z,L,Y),ct&&_t.render(L),_f(m,L,Y);A!==null&&E===0&&(N.updateMultisampleRenderTarget(A),N.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(T,L,Y),ge.resetDefaultState(),y=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],O===!0&&$.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Bh(L,Y,tt,et){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)tt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||it.intersectsSprite(L)){et&&ot.setFromMatrixPosition(L.matrixWorld).applyMatrix4(J);let At=H.update(L),Lt=L.material;Lt.visible&&m.push(L,At,Lt,tt,ot.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||it.intersectsObject(L))){let At=H.update(L),Lt=L.material;if(et&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ot.copy(L.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),ot.copy(At.boundingSphere.center)),ot.applyMatrix4(L.matrixWorld).applyMatrix4(J)),Array.isArray(Lt)){let Dt=At.groups;for(let qt=0,Yt=Dt.length;qt<Yt;qt++){let Ht=Dt[qt],le=Lt[Ht.materialIndex];le&&le.visible&&m.push(L,At,le,tt,ot.z,Ht)}}else Lt.visible&&m.push(L,At,Lt,tt,ot.z,null)}}let vt=L.children;for(let At=0,Lt=vt.length;At<Lt;At++)Bh(vt[At],Y,tt,et)}function _f(L,Y,tt,et){let Z=L.opaque,vt=L.transmissive,At=L.transparent;p.setupLightsView(tt),O===!0&&$.setGlobalState(T.clippingPlanes,tt),et&&Nt.viewport(w.copy(et)),Z.length>0&&Jo(Z,Y,tt),vt.length>0&&Jo(vt,Y,tt),At.length>0&&Jo(At,Y,tt),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function bf(L,Y,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new oi(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?pa:Vi,minFilter:ks,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let vt=p.state.transmissionRenderTarget[et.id],At=et.viewport||w;vt.setSize(At.z*T.transmissionResolutionScale,At.w*T.transmissionResolutionScale);let Lt=T.getRenderTarget();T.setRenderTarget(vt),T.getClearColor(D),k=T.getClearAlpha(),k<1&&T.setClearColor(16777215,.5),T.clear(),ct&&_t.render(tt);let Dt=T.toneMapping;T.toneMapping=ds;let qt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),O===!0&&$.setGlobalState(T.clippingPlanes,et),Jo(L,tt,et),N.updateMultisampleRenderTarget(vt),N.updateRenderTargetMipmap(vt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ht=0,le=Y.length;Ht<le;Ht++){let pe=Y[Ht],Xe=pe.object,Fe=pe.geometry,ue=pe.material,Gt=pe.group;if(ue.side===Te&&Xe.layers.test(et.layers)){let rn=ue.side;ue.side=Tn,ue.needsUpdate=!0,Mf(Xe,tt,et,Fe,ue,Gt),ue.side=rn,ue.needsUpdate=!0,Yt=!0}}Yt===!0&&(N.updateMultisampleRenderTarget(vt),N.updateRenderTargetMipmap(vt))}T.setRenderTarget(Lt),T.setClearColor(D,k),qt!==void 0&&(et.viewport=qt),T.toneMapping=Dt}function Jo(L,Y,tt){let et=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,vt=L.length;Z<vt;Z++){let At=L[Z],Lt=At.object,Dt=At.geometry,qt=et===null?At.material:et,Yt=At.group;Lt.layers.test(tt.layers)&&Mf(Lt,Y,tt,Dt,qt,Yt)}}function Mf(L,Y,tt,et,Z,vt){L.onBeforeRender(T,Y,tt,et,Z,vt),L.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(T,Y,tt,et,L,vt),Z.transparent===!0&&Z.side===Te&&Z.forceSinglePass===!1?(Z.side=Tn,Z.needsUpdate=!0,T.renderBufferDirect(tt,Y,et,Z,L,vt),Z.side=ss,Z.needsUpdate=!0,T.renderBufferDirect(tt,Y,et,Z,L,vt),Z.side=Te):T.renderBufferDirect(tt,Y,et,Z,L,vt),L.onAfterRender(T,Y,tt,et,Z,vt)}function Ko(L,Y,tt){Y.isScene!==!0&&(Y=wt);let et=Ft.get(L),Z=p.state.lights,vt=p.state.shadowsArray,At=Z.state.version,Lt=j.getParameters(L,Z.state,vt,Y,tt),Dt=j.getProgramCacheKey(Lt),qt=et.programs;et.environment=L.isMeshStandardMaterial?Y.environment:null,et.fog=Y.fog,et.envMap=(L.isMeshStandardMaterial?g:R).get(L.envMap||et.environment),et.envMapRotation=et.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,qt===void 0&&(L.addEventListener("dispose",Kt),qt=new Map,et.programs=qt);let Yt=qt.get(Dt);if(Yt!==void 0){if(et.currentProgram===Yt&&et.lightsStateVersion===At)return Sf(L,Lt),Yt}else Lt.uniforms=j.getUniforms(L),L.onBeforeCompile(Lt,T),Yt=j.acquireProgram(Lt,Dt),qt.set(Dt,Yt),et.uniforms=Lt.uniforms;let Ht=et.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ht.clippingPlanes=$.uniform),Sf(L,Lt),et.needsLights=Cg(L),et.lightsStateVersion=At,et.needsLights&&(Ht.ambientLightColor.value=Z.state.ambient,Ht.lightProbe.value=Z.state.probe,Ht.directionalLights.value=Z.state.directional,Ht.directionalLightShadows.value=Z.state.directionalShadow,Ht.spotLights.value=Z.state.spot,Ht.spotLightShadows.value=Z.state.spotShadow,Ht.rectAreaLights.value=Z.state.rectArea,Ht.ltc_1.value=Z.state.rectAreaLTC1,Ht.ltc_2.value=Z.state.rectAreaLTC2,Ht.pointLights.value=Z.state.point,Ht.pointLightShadows.value=Z.state.pointShadow,Ht.hemisphereLights.value=Z.state.hemi,Ht.directionalShadowMap.value=Z.state.directionalShadowMap,Ht.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ht.spotShadowMap.value=Z.state.spotShadowMap,Ht.spotLightMatrix.value=Z.state.spotLightMatrix,Ht.spotLightMap.value=Z.state.spotLightMap,Ht.pointShadowMap.value=Z.state.pointShadowMap,Ht.pointShadowMatrix.value=Z.state.pointShadowMatrix),et.currentProgram=Yt,et.uniformsList=null,Yt}function wf(L){if(L.uniformsList===null){let Y=L.currentProgram.getUniforms();L.uniformsList=va.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Sf(L,Y){let tt=Ft.get(L);tt.outputColorSpace=Y.outputColorSpace,tt.batching=Y.batching,tt.batchingColor=Y.batchingColor,tt.instancing=Y.instancing,tt.instancingColor=Y.instancingColor,tt.instancingMorph=Y.instancingMorph,tt.skinning=Y.skinning,tt.morphTargets=Y.morphTargets,tt.morphNormals=Y.morphNormals,tt.morphColors=Y.morphColors,tt.morphTargetsCount=Y.morphTargetsCount,tt.numClippingPlanes=Y.numClippingPlanes,tt.numIntersection=Y.numClipIntersection,tt.vertexAlphas=Y.vertexAlphas,tt.vertexTangents=Y.vertexTangents,tt.toneMapping=Y.toneMapping}function Ag(L,Y,tt,et,Z){Y.isScene!==!0&&(Y=wt),N.resetTextureUnits();let vt=Y.fog,At=et.isMeshStandardMaterial?Y.environment:null,Lt=A===null?T.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:rs,Dt=(et.isMeshStandardMaterial?g:R).get(et.envMap||At),qt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Yt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ht=!!tt.morphAttributes.position,le=!!tt.morphAttributes.normal,pe=!!tt.morphAttributes.color,Xe=ds;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Xe=T.toneMapping);let Fe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ue=Fe!==void 0?Fe.length:0,Gt=Ft.get(et),rn=p.state.lights;if(O===!0&&(q===!0||L!==v)){let yn=L===v&&et.id===y;$.setState(et,L,yn)}let me=!1;et.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==rn.state.version||Gt.outputColorSpace!==Lt||Z.isBatchedMesh&&Gt.batching===!1||!Z.isBatchedMesh&&Gt.batching===!0||Z.isBatchedMesh&&Gt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Gt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Gt.instancing===!1||!Z.isInstancedMesh&&Gt.instancing===!0||Z.isSkinnedMesh&&Gt.skinning===!1||!Z.isSkinnedMesh&&Gt.skinning===!0||Z.isInstancedMesh&&Gt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Gt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Gt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Gt.instancingMorph===!1&&Z.morphTexture!==null||Gt.envMap!==Dt||et.fog===!0&&Gt.fog!==vt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==$.numPlanes||Gt.numIntersection!==$.numIntersection)||Gt.vertexAlphas!==qt||Gt.vertexTangents!==Yt||Gt.morphTargets!==Ht||Gt.morphNormals!==le||Gt.morphColors!==pe||Gt.toneMapping!==Xe||Gt.morphTargetsCount!==ue)&&(me=!0):(me=!0,Gt.__version=et.version);let yi=Gt.currentProgram;me===!0&&(yi=Ko(et,Y,Z));let zr=!1,Gn=!1,za=!1,Pe=yi.getUniforms(),ni=Gt.uniforms;if(Nt.useProgram(yi.program)&&(zr=!0,Gn=!0,za=!0),et.id!==y&&(y=et.id,Gn=!0),zr||v!==L){Nt.buffers.depth.getReversed()?(V.copy(L.projectionMatrix),Vp(V),Hp(V),Pe.setValue(F,"projectionMatrix",V)):Pe.setValue(F,"projectionMatrix",L.projectionMatrix),Pe.setValue(F,"viewMatrix",L.matrixWorldInverse);let Nn=Pe.map.cameraPosition;Nn!==void 0&&Nn.setValue(F,Q.setFromMatrixPosition(L.matrixWorld)),Ot.logarithmicDepthBuffer&&Pe.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Pe.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),v!==L&&(v=L,Gn=!0,za=!0)}if(Z.isSkinnedMesh){Pe.setOptional(F,Z,"bindMatrix"),Pe.setOptional(F,Z,"bindMatrixInverse");let yn=Z.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Pe.setValue(F,"boneTexture",yn.boneTexture,N))}Z.isBatchedMesh&&(Pe.setOptional(F,Z,"batchingTexture"),Pe.setValue(F,"batchingTexture",Z._matricesTexture,N),Pe.setOptional(F,Z,"batchingIdTexture"),Pe.setValue(F,"batchingIdTexture",Z._indirectTexture,N),Pe.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Pe.setValue(F,"batchingColorTexture",Z._colorsTexture,N));let ii=tt.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&Bt.update(Z,tt,yi),(Gn||Gt.receiveShadow!==Z.receiveShadow)&&(Gt.receiveShadow=Z.receiveShadow,Pe.setValue(F,"receiveShadow",Z.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(ni.envMap.value=Dt,ni.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&Y.environment!==null&&(ni.envMapIntensity.value=Y.environmentIntensity),Gn&&(Pe.setValue(F,"toneMappingExposure",T.toneMappingExposure),Gt.needsLights&&Eg(ni,za),vt&&et.fog===!0&&nt.refreshFogUniforms(ni,vt),nt.refreshMaterialUniforms(ni,et,W,K,p.state.transmissionRenderTarget[L.id]),va.upload(F,wf(Gt),ni,N)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(va.upload(F,wf(Gt),ni,N),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Pe.setValue(F,"center",Z.center),Pe.setValue(F,"modelViewMatrix",Z.modelViewMatrix),Pe.setValue(F,"normalMatrix",Z.normalMatrix),Pe.setValue(F,"modelMatrix",Z.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let yn=et.uniformsGroups;for(let Nn=0,Oh=yn.length;Nn<Oh;Nn++){let Ks=yn[Nn];X.update(Ks,yi),X.bind(Ks,yi)}}return yi}function Eg(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function Cg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,Y,tt){Ft.get(L.texture).__webglTexture=Y,Ft.get(L.depthTexture).__webglTexture=tt;let et=Ft.get(L);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Y){let tt=Ft.get(L);tt.__webglFramebuffer=Y,tt.__useDefaultFramebuffer=Y===void 0};let Rg=F.createFramebuffer();this.setRenderTarget=function(L,Y=0,tt=0){A=L,S=Y,E=tt;let et=!0,Z=null,vt=!1,At=!1;if(L){let Dt=Ft.get(L);if(Dt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(F.FRAMEBUFFER,null),et=!1;else if(Dt.__webglFramebuffer===void 0)N.setupRenderTarget(L);else if(Dt.__hasExternalTextures)N.rebindTextures(L,Ft.get(L.texture).__webglTexture,Ft.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ht=L.depthTexture;if(Dt.__boundDepthTexture!==Ht){if(Ht!==null&&Ft.has(Ht)&&(L.width!==Ht.image.width||L.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(L)}}let qt=L.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(At=!0);let Yt=Ft.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[Y])?Z=Yt[Y][tt]:Z=Yt[Y],vt=!0):L.samples>0&&N.useMultisampledRTT(L)===!1?Z=Ft.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?Z=Yt[tt]:Z=Yt,w.copy(L.viewport),C.copy(L.scissor),U=L.scissorTest}else w.copy(st).multiplyScalar(W).floor(),C.copy(xt).multiplyScalar(W).floor(),U=Rt;if(tt!==0&&(Z=Rg),Nt.bindFramebuffer(F.FRAMEBUFFER,Z)&&et&&Nt.drawBuffers(L,Z),Nt.viewport(w),Nt.scissor(C),Nt.setScissorTest(U),vt){let Dt=Ft.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Dt.__webglTexture,tt)}else if(At){let Dt=Ft.get(L.texture),qt=Y;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,tt,qt)}else if(L!==null&&tt!==0){let Dt=Ft.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,tt)}y=-1},this.readRenderTargetPixels=function(L,Y,tt,et,Z,vt,At){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){Nt.bindFramebuffer(F.FRAMEBUFFER,Lt);try{let Dt=L.texture,qt=Dt.format,Yt=Dt.type;if(!Ot.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-et&&tt>=0&&tt<=L.height-Z&&F.readPixels(Y,tt,et,Z,Wt.convert(qt),Wt.convert(Yt),vt)}finally{let Dt=A!==null?Ft.get(A).__webglFramebuffer:null;Nt.bindFramebuffer(F.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(L,Y,tt,et,Z,vt,At){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){let Dt=L.texture,qt=Dt.format,Yt=Dt.type;if(!Ot.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=L.width-et&&tt>=0&&tt<=L.height-Z){Nt.bindFramebuffer(F.FRAMEBUFFER,Lt);let Ht=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ht),F.bufferData(F.PIXEL_PACK_BUFFER,vt.byteLength,F.STREAM_READ),F.readPixels(Y,tt,et,Z,Wt.convert(qt),Wt.convert(Yt),0);let le=A!==null?Ft.get(A).__webglFramebuffer:null;Nt.bindFramebuffer(F.FRAMEBUFFER,le);let pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zp(F,pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ht),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,vt),F.deleteBuffer(Ht),F.deleteSync(pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Y=null,tt=0){L.isTexture!==!0&&(Os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,L=arguments[1]);let et=Math.pow(2,-tt),Z=Math.floor(L.image.width*et),vt=Math.floor(L.image.height*et),At=Y!==null?Y.x:0,Lt=Y!==null?Y.y:0;N.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,tt,0,0,At,Lt,Z,vt),Nt.unbindTexture()};let Ig=F.createFramebuffer(),Pg=F.createFramebuffer();this.copyTextureToTexture=function(L,Y,tt=null,et=null,Z=0,vt=null){L.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,L=arguments[1],Y=arguments[2],vt=arguments[3]||0,tt=null),vt===null&&(Z!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=Z,Z=0):vt=0);let At,Lt,Dt,qt,Yt,Ht,le,pe,Xe,Fe=L.isCompressedTexture?L.mipmaps[vt]:L.image;if(tt!==null)At=tt.max.x-tt.min.x,Lt=tt.max.y-tt.min.y,Dt=tt.isBox3?tt.max.z-tt.min.z:1,qt=tt.min.x,Yt=tt.min.y,Ht=tt.isBox3?tt.min.z:0;else{let ii=Math.pow(2,-Z);At=Math.floor(Fe.width*ii),Lt=Math.floor(Fe.height*ii),L.isDataArrayTexture?Dt=Fe.depth:L.isData3DTexture?Dt=Math.floor(Fe.depth*ii):Dt=1,qt=0,Yt=0,Ht=0}et!==null?(le=et.x,pe=et.y,Xe=et.z):(le=0,pe=0,Xe=0);let ue=Wt.convert(Y.format),Gt=Wt.convert(Y.type),rn;Y.isData3DTexture?(N.setTexture3D(Y,0),rn=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(N.setTexture2DArray(Y,0),rn=F.TEXTURE_2D_ARRAY):(N.setTexture2D(Y,0),rn=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);let me=F.getParameter(F.UNPACK_ROW_LENGTH),yi=F.getParameter(F.UNPACK_IMAGE_HEIGHT),zr=F.getParameter(F.UNPACK_SKIP_PIXELS),Gn=F.getParameter(F.UNPACK_SKIP_ROWS),za=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Fe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ht);let Pe=L.isDataArrayTexture||L.isData3DTexture,ni=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){let ii=Ft.get(L),yn=Ft.get(Y),Nn=Ft.get(ii.__renderTarget),Oh=Ft.get(yn.__renderTarget);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Oh.__webglFramebuffer);for(let Ks=0;Ks<Dt;Ks++)Pe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(L).__webglTexture,Z,Ht+Ks),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(Y).__webglTexture,vt,Xe+Ks)),F.blitFramebuffer(qt,Yt,At,Lt,le,pe,At,Lt,F.DEPTH_BUFFER_BIT,F.NEAREST);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||Ft.has(L)){let ii=Ft.get(L),yn=Ft.get(Y);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,Ig),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pg);for(let Nn=0;Nn<Dt;Nn++)Pe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ii.__webglTexture,Z,Ht+Nn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ii.__webglTexture,Z),ni?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,yn.__webglTexture,vt,Xe+Nn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yn.__webglTexture,vt),Z!==0?F.blitFramebuffer(qt,Yt,At,Lt,le,pe,At,Lt,F.COLOR_BUFFER_BIT,F.NEAREST):ni?F.copyTexSubImage3D(rn,vt,le,pe,Xe+Nn,qt,Yt,At,Lt):F.copyTexSubImage2D(rn,vt,le,pe,qt,Yt,At,Lt);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ni?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(rn,vt,le,pe,Xe,At,Lt,Dt,ue,Gt,Fe.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(rn,vt,le,pe,Xe,At,Lt,Dt,ue,Fe.data):F.texSubImage3D(rn,vt,le,pe,Xe,At,Lt,Dt,ue,Gt,Fe):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,vt,le,pe,At,Lt,ue,Gt,Fe.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,vt,le,pe,Fe.width,Fe.height,ue,Fe.data):F.texSubImage2D(F.TEXTURE_2D,vt,le,pe,At,Lt,ue,Gt,Fe);F.pixelStorei(F.UNPACK_ROW_LENGTH,me),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yi),F.pixelStorei(F.UNPACK_SKIP_PIXELS,zr),F.pixelStorei(F.UNPACK_SKIP_ROWS,Gn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,za),vt===0&&Y.generateMipmaps&&F.generateMipmap(rn),Nt.unbindTexture()},this.copyTextureToTexture3D=function(L,Y,tt=null,et=null,Z=0){return L.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,L=arguments[2],Y=arguments[3],Z=arguments[4]||0),Os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Y,tt,et,Z)},this.initRenderTarget=function(L){Ft.get(L).__webglFramebuffer===void 0&&N.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?N.setTextureCube(L,0):L.isData3DTexture?N.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?N.setTexture2DArray(L,0):N.setTexture2D(L,0),Nt.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,Nt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Be=Math.PI,Ai=Be*2,bm=Math.sqrt(3)/2;function ms(n,t){let e=Math.floor(t),i=e&1?1-(t-e):t-e;return[n-2.25+.5*i,(t-3.5)*bm]}var nn=Array.from({length:40},(n,t)=>ms(t%5,Math.floor(t/5))),nd=Array.from({length:6},(n,t)=>[Math.sin(t*Be/3),Math.cos(t*Be/3)]),Mm=32,wm=20,id=n=>()=>(n=n*48271%2147483647)/2147483647;function Vc(n,t,e){let i=document.createElement("canvas");i.width=n*e,i.height=t*e;let s=i.getContext("2d");s.scale(e,e),s.translate(n/2,t/2),s.lineJoin="round",s.lineCap="round";let r=(c,h,u,d,f,x=1,_=0)=>{s.beginPath(),s.ellipse(c,h,u,d,_,0,Ai),s.fillStyle=f,s.globalAlpha=x,s.fill()},o=(c,h,u,d,f)=>{let x=s.createRadialGradient(c,h,0,c,h,u);x.addColorStop(0,d),x.addColorStop(1,d+"00"),r(c,h,u,u,x,f)},a=(c,h,u,d=1)=>{s.globalAlpha=d,s.strokeStyle=u,s.lineWidth=h,s.stroke(c)};function l(){let c=new pn(i);return c.colorSpace=Ye,c.anisotropy=4,c}return{c:s,dot:r,glow:o,line:a,texture:l}}function _r(n){return 3.96+.34*Math.cos(1.11*n)+.16*Math.sin(n*2.35)}function ob(n){let t=id(735),{c:e,dot:i,glow:s,line:r,texture:o}=Vc(Mm,wm,72);e.fillStyle="#214660",e.fillRect(-16,-10,32,20);for(let a=0;a<960;a++){let l=t()*26-13,c=t()*18-9;s(l,c,.5+t()*2.2,a%5<2?"#0c303a":a%5===3?"#44a28c":"#318581",.56)}for(let a=0;a<11800;a++){let l=t()*24-12,c=t()*18-9;if(i(l,c,.03+t()*.16,.008+t()*.035,a%2?"#c5c15f":"#0a1c25",.18,t()*Be),a%9===1)for(let h=0;h<4;h++)i(l+t()*.17,c+t()*.17,.018,.052,h===2?"#f0d483":"#aebb47",.52,t()*1.7)}for(let a of[-1,1]){let l=new Path2D;for(let c=0;c<=200;c++){let h=c*.1-10;l.lineTo(a*(_r(h*a)+(t()-.5)*.145),h)}for(let[c,h,u]of[[2.3,"#182d24",.23],[1.99,"#154735",.54],[1.76,"#b3a568",.74],[1.57,"#66caaa",1],[1.37,"#238f8d",1],[1.18,"#117478",1],[.89,"#136373",1],[.58,"#155369",.61]])r(l,c,h,u);for(let c=0;c<1300;c++){let h=t()*18-9,u=t()*1.43-.715,d=a*(_r(h*a)+u),f=a*(Math.atan((_r(h*a+.1)-_r(h*a-.1))*5)*-a+.13);if(i(d,h,.005+t()*.013,.034+t()*.13,t()<.8?"#d3ffe4":"#041e3d",.1+t()*.22,f),c%5===0){let x=a*(_r(h*a)+Math.sign(u)*(.7+t()*.12)),_=.072+t()*.092;i(x,h+.03,_,_*.85,"#093641",.6),i(x,h,_*.95,_*.8,t()<.5?"#597057":"#7a8564",.96),i(x-.02,h-.014,_*.76,_*.56,"#c7c080",.5)}}}for(let[a,l,c,h]of n){let u=(a==="biome0_3"?.28:a==="biome0_0"?.75:.54)*h;s(l+.05,c,u*1.72,"#081723",.8),s(l,c,u*.84,"#09131d",.9)}for(let a of[-1,1]){for(let l of[-3.1,0,3.1])s(3.2*a,l,.96,"#ffb73d",.37);for(let l=0;l<110;l++){let c=a*(3.13+t()*.71),h=t()*7.8-3.9;i(c,h,.06,.025,t()<.5?"#db7519":"#ffd667",.63,t()*Be)}}for(let a=0;a<10;a++)e.beginPath(),e.roundRect(-3.1-a*.035,-3.9-a*.035,6.51+a*.07,7.88+a*.07,.45),e.fillStyle="#04121d",e.globalAlpha=.135,e.fill();return o()}function lb(){let{c:n,dot:t,glow:e,line:i,texture:s}=Vc(8,8,192),r=id(4921),o=n.createLinearGradient(0,-4,0,4);o.addColorStop(0,"#625568"),o.addColorStop(.42,"#425770"),o.addColorStop(.66,"#29546a"),o.addColorStop(1,"#143851"),n.fillStyle=o,n.fillRect(-4,-4,8,8);for(let a=0;a<146;a++)e(r()*8-4,r()*8-4,.26+r()*.72,a%2?"#142939":"#8db3c3",.17);for(let[a,l]of nn){let c=new Path2D;for(let[u,d]of nd)c.lineTo(a+u*.53,l+d*.53);c.closePath(),n.globalAlpha=.025+r()*.105,n.fillStyle=r()>.5?"#091630":"#e7e4c4",n.fill(c),i(c,.056,"#253639",.14),i(c,.011,"#bbddf3",.52),n.save(),n.clip(c);let h=n.createLinearGradient(a-.26,l-.44,a+.34,l+.46);h.addColorStop(0,"#b3e8ff"),h.addColorStop(.31,"#93b7c3"),h.addColorStop(.56,"#243b4c"),h.addColorStop(1,"#060c1a"),n.fillStyle=h,n.globalAlpha=.184,n.fill(c),n.translate(a,l);for(let u=0;u<6;u++){n.rotate(Be/3);let d=new Path2D;if(d.moveTo(-.108,.446),d.lineTo(0,.507),d.lineTo(.108,.446),i(d,.023,"#152633",.56),i(d,.011,u%3?"#98c9d0":"#f6d69a",.51),u%3===0){let f=new Path2D;f.moveTo(0,.472),f.lineTo(.02,.44),f.lineTo(0,.406),f.lineTo(-.02,.44),f.closePath(),n.fillStyle="#ffda8a",n.globalAlpha=.34,n.fill(f)}}for(let u=0;u<4;u++){let d=u*.17-.23,f=new Path2D;f.moveTo(-.51,d-.13),f.bezierCurveTo(-.27,d-.045,-.11,d+.054,.13,d+.058),f.lineTo(.62,d+.22),i(f,.013+u*.006,u%2?"#b8c5c6":"#0d162a",.046)}n.restore();for(let u=0;u<3;u++){let[d,f]=nd[Math.floor(r()*6)],x=new Path2D;x.moveTo(a+d*.54,l+f*.54),x.lineTo(a+d*.45+.046,l+f*.438),x.lineTo(a+d*.388,l+f*.4),x.lineTo(a+d*.283-.015,l+f*.318),i(x,.012,"#1c3238",.22)}}for(let a of[.64,.74,1.34,1.41,1.56,2.52,2.58]){let l=new Path2D;l.arc(0,0,a,0,Ai),i(l,.034,"#15283b",.5),i(l,.017,"#f3d288",a>2?.31:.47)}for(let a=0;a<48;a++){let l=a*Ai/48;n.save(),n.rotate(l);let c=new Path2D;if(c.moveTo(0,1.43),c.lineTo(0,a%3?1.47:1.524),i(c,a%3?.014:.036,"#e4c679",.71),a%3===0){let h=new Path2D;h.moveTo(0,1.249),h.lineTo(.062,1.353),h.lineTo(0,1.41),h.lineTo(-.062,1.353),h.closePath(),n.fillStyle="#0a1a2c",n.globalAlpha=.58,n.fill(h),i(h,.013,"#e1bc77",.78),t(0,1.348,.018,.031,"#a2f6ec",.81)}if(a%6===0){let h=new Path2D;h.moveTo(0,.15),h.lineTo(-.22,.44),h.lineTo(0,a%12?.88:1.16),h.lineTo(.22,.44),h.closePath(),n.fillStyle="#183247",n.globalAlpha=.47,n.fill(h),i(h,.019,"#f7dc8e",.6);let u=new Path2D;u.moveTo(0,.15),u.lineTo(-.22,.44),u.lineTo(0,a%12?.88:1.16),n.fillStyle="#ffdc8d",n.globalAlpha=.33,n.fill(u)}n.restore()}for(let a=0;a<15544;a++){let l=r()*6-3,c=r()*7.5-3.75;t(l,c,.004+r()*.038,.002+r()*.011,a%2?"#ebdfaf":"#111e24",.04+r()*.13,r()*Be)}for(let a=0;a<320;a++){let l=a%2?1:-1,c=r()*8-4,h=l*(2.5+r()*.63);e(h,c,.054+r()*.3,"#1a4150",.45);for(let u=0;u<4;u++)t(h+r()*.12,c+r()*.07,.02,.011,"#6eb8b3",.48,r()*Be)}return s()}function cb(){let{c:n,dot:t,line:e,glow:i,texture:s}=Vc(8,8,152);n.fillStyle="#101f34",n.fillRect(-4,-4,8,8);for(let r of[-1,1]){n.save(),n.scale(r,r);for(let o=0;o<4;o++){let a=bm*(2*o-3.5);n.save(),n.translate(2.78,a);let l=new Path2D;l.moveTo(0,-.54),l.lineTo(-.485,-.265),l.lineTo(-.485,.265),l.lineTo(0,.54),n.fillStyle="#203a50",n.globalAlpha=.72,n.fill(l),e(l,.024,"#967042",.83);let c=new Path2D;c.moveTo(0,-.374),c.lineTo(-.213,-.214),c.lineTo(-.351,0),c.lineTo(-.213,.214),c.lineTo(0,.374),e(c,.024,"#0e2429",.78),n.translate(-.02,0),e(c,.016,"#d7aa5d",.87);let h=new Path2D;h.moveTo(-.061,0),h.lineTo(-.186,-.098),h.lineTo(-.275,0),h.lineTo(-.186,.098),h.closePath(),n.fillStyle=a*r<0?"#874630":"#177269",n.globalAlpha=1,n.fill(h),e(h,.025,"#edba62",.79),i(-.169,0,.138,a*r<0?"#ff8148":"#3be5b8",.37),t(-.17,0,.037,.026,"#ffecb3"),n.restore()}for(let o=0;o<5;o++){let a=-2.25+o,l=new Path2D;l.moveTo(a-.342,3.588),l.lineTo(a,3.403),l.lineTo(a+.342,3.588),e(l,.024,"#a98048",.98),t(a,3.517,.041,.041,"#d89d4c",.85)}n.restore()}return s()}function hb(){let{c:n,texture:t}=Vc(32,20,20),e=n.createLinearGradient(-14,0,14,0);for(let s of[-1,1])for(let[r,o]of[[2.9,"#06172000"],[4,"#0824311e"],[5.3,"#07273a48"],[7,"#09233e85"],[11,"#08172ab8"]])e.addColorStop(.5+s*r/28,o);n.fillStyle=e,n.fillRect(-16,-10,32,20);let i=n.createRadialGradient(0,0,3.4,0,0,8.5);return i.addColorStop(0,"#06152000"),i.addColorStop(.43,"#07152639"),i.addColorStop(1,"#02122390"),n.fillStyle=i,n.fillRect(-16,-10,32,20),t()}function ub(){let n=[],t=[],e=[],i=[],s=new G,r=new G;function o(c,h,u,d=1){s.subVectors(h,c).cross(r.subVectors(u,c)).normalize();for(let f of[c,h,u])n.push(...f),t.push(f.x/8+.5,.5-f.z/8),e.push(d,d,d),i.push(...s)}for(let[c,h]of nn){let u=new G(c,0,h),d=(m,p)=>nd.map(([b,M])=>new G(c+m*b,p,h+m*M)),f=d(.545,0),x=d(.567,-.032),_=d(.567,-.116);for(let m=0;m<6;m++){let p=(m+1)%6;o(u,f[m],f[p]),o(f[m],x[m],f[p],.78),o(f[p],x[m],x[p],.78),o(x[m],_[m],x[p],.47),o(x[p],_[m],_[p],.47)}}let a=new Se;for(let[c,h,u]of[["position",n,3],["uv",t,2],["color",e,3],["normal",i,3]])a.setAttribute(c,new se(h,u));let l=new ie(a,new ke({map:lb(),roughness:.84,vertexColors:!0}));return l.receiveShadow=!0,l}function Sm(n,t){let e=id(9123),i=[],s=[],r=(v,w,C,U,D,k=!0)=>{let B=new ie(v,w);return B.position.set(C,U,D),B.castShadow=k,B.receiveShadow=!0,n.add(B),B},o=new ki,a=new Map,l=v=>(a.has(v)||a.set(v,new ke({color:v,roughness:.82})),a.get(v)),c=(v,w,C,U,D,k,B,K=0)=>{let W=r(o,l(B),v,C,w);return W.scale.set(U,k,D),W.rotation.y=K,W},h=new Map,u=(v,w,C,U,D,k,B,K=8)=>{let W=[U,D,k,K].join(",");return h.has(W)||h.set(W,new Bi(U,D,k,K)),r(h.get(W),l(B),v,C,w)};for(let v of[-1,1]){for(let w=0;w<7;w++)for(let C=0;C<13;C++){let U=-8.2+C*1.37+e()*.8,D=5.1+w*1.52+e()*.65;if(!(D<_r(v*U)+.94||e()<.075)&&(i.push(["biome0_0",D*v,U,.5+e()*.62,e()*Ai,e()]),!(w>3)))for(let k=0;k<3;k++)i.push([k===0?"biome0_1":"biome0_3",v*(D+.72*e()-.49),U+.34+e()*.73,.42+e()*.5,e()*Ai,e()])}for(let w of[-3.1,0,3.1])for(let C of[-1,1])i.push(["biome0_1",v*3.4,w+C*.52,.31+e()*.23,e()*Ai,.5]),i.push(["biome0_3",v*3.38,w+C*.54,.47+e()*.23,e()*Ai,.5]);for(let w=0;w<28;w++){let C=-4.4+w*.34+e()*.23;if(Math.abs(C)<.74)continue;let U=v*(_r(C*v)+.85+e()*.29);i.push([w%4?"biome0_1":"biome0_3",U,C,.35+e()*.54,e()*Ai,.6])}}for(let v of[-1,1])for(let w=0;w<5;w++)for(let C=0;C<6;C++){let U=C*1.28-3.27+e()*.72,D=v*(5.68+w*1.57+e()*.95);i.push(["biome0_0",U,D,.61+e()*.43,e()*Ai,e()])}let d=r(new Sn(Mm,wm),new ke({map:ob(i)}),0,-.55,0,!1);d.rotation.x=-Be/2;let f=new we;for(let v of["biome0_0","biome0_1","biome0_3"]){let w=i.filter(D=>D[0]===v),C=t[v],U=new Ve(C.geometry,C.material,w.length);U.castShadow=U.receiveShadow=!0,w.forEach(([,D,k,B,K,W],ht)=>{f.position.set(D,-.56,k),f.rotation.set(0,K,0),f.scale.setScalar(B),f.updateMatrix(),U.setMatrixAt(ht,f.matrix);let dt=new Vt(v==="biome0_0"?W<.28?14189901:W<.66?4633276:8166059:10201546);U.setColorAt(ht,dt.multiplyScalar((.54+W*.57)*(Math.abs(D)>8?.77:1)))}),n.add(U)}for(let v of[-1,1])for(let[w,C,U,D,k]of[["biome0_2",4.98,1.76,.64,.36],["landmark1",4.79,-.56,.74,-1.34],["biome0_2",5.56,-2.36,.63,.1]]){let B=t[w].clone();B.position.set(v*C,-.5,U),B.rotation.y=v*k,B.scale.setScalar(D),n.add(B)}let x=1846336,_=4216423,m=6714250,p=14000205,b=10117422;c(0,0,-.4,6.26,7.55,.47,x),c(0,0,-.244,6.34,7.62,.079,b),c(0,0,-.162,6.16,7.46,.136,2439228);let M=r(new Sn(5.62,7.28),new ke({map:cb()}),0,-.072,0,!1),T=M.geometry.attributes.uv;for(let v=0;v<T.count;v++)T.setXY(v,.5+(T.getX(v)-.5)*5.62/8,.5+(T.getY(v)-.5)*7.28/8);M.rotation.x=-Be/2,n.add(ub());let P=r(new Sn(32,20),new an({map:hb(),transparent:!0,depthTest:!1,depthWrite:!1}),0,0,0,!1);P.rotation.x=-Be/2,P.renderOrder=22;for(let v of[-1,1]){for(let w=0;w<12;w++){let C=(w-5.5)*.614;c(v*2.954,C,-.107,.351,.602,.263,w%3?_:m),c(v*2.954,C,.028,.292,.546,.036,x),c(v*2.954,C,.052,.082,.082,.018,p,Be/4),c(v*2.954,C-.16,.052,.014,.134,.016,b),c(v*2.954,C+.16,.052,.014,.134,.016,b)}for(let w of[-1,1]){let C=v*(2.955+w*.138);c(C,0,.053,.025,7.47,.046,p)}for(let w=0;w<10;w++){let C=(w-4.5)*.615;c(C,v*3.682,-.093,.598,.236,.253,w%3?_:m),c(C,v*3.684,.037,.521,.144,.036,x),c(C,v*3.684,.061,.084,.084,.032,p,Be/4)}c(0,v*3.795,-.047,6.18,.042,.087,p);for(let w of[-3.18,0,3.18]){let C=v*3.19,D=w===0?16757824:w>0?2617824:16738114;u(C,w,-.375,.39,.45,.37,x),u(C,w,-.144,.37,.42,.13,m),u(C,w,-.046,.36,.33,.06,b),u(C,w,.114,.292,.315,.29,_),u(C,w,.284,.345,.317,.082,p),u(C,w,.36,.277,.266,.084,x),u(C,w,.457,.318,.175,.156,b),u(C,w,.54,.313,.324,.044,p),u(C,w,.566,.239,.238,.024,3415580);for(let k=0;k<4;k++){let B=(k+.5)*Be/2,K=C+Math.sin(B)*.274,W=w+Math.cos(B)*.274;u(K,W,.603,.037,.051,.172,p,5),u(K,W,.729,0,.064,.125,b,5)}s.push({x:C,z:w,y:.62,color:D})}for(let w of[-1.6,1.6]){let C=3.315*v,U=w>0?1409913:10765881,D=new an({color:w>0?8585195:16751191});for(let B=0;B<4;B++)c(C,w+(B-1.5)*.47,-.183,.275,.446,.223,B%2?x:_);c(C,w,-.046,.212,1.94,.075,b),c(C,w,.003,.156,1.91,.039,U),r(o,D,C,.025,w).scale.set(.026,.015,1.724);for(let B of[-.61,0,.61]){c(C,w+B,.05,.194,.194,.052,p,Be/4);let K=r(o,D,C,.086,w+B);K.scale.set(.104,.04,.104),K.rotation.y=Be/4}}}let S=new li(1),E=new lr(1,0);for(let v of[-1,1]){let w=v<0?16741207:6091482,C=v<0?9514809:948604;for(let U=0;U<13;U++){let D=v*(3.894+U*.221);c(0,D,-.274-U*.01,2.035+.08*e(),.208,.128,U%3===0?6767160:7621688,e()*.012),c(0,D,-.197-U*.01,.799,.209,.017,C);for(let k of[-1,1])c(k*.378,D,-.185-U*.01,.041,.203,.016,p),u(k*.804,D,-.202-U*.01,.026,.027,.019,b,6)}for(let U of[-1,1]){for(let D=0;D<4;D++){let k=1.054*U,B=v*(4.008+D*.751);u(k,B,-.32,.115,.149,.622,x),u(k,B,-.075,.149,.141,.129,b),u(k,B,.018,.116,.131,.062,p),r(S,l(w),k,.119,B,!1).scale.set(.074,.141,.074)}c(1.052*U,v*5.121,-.126,.083,2.564,.089,b);for(let D=0;D<28;D++){let k=v*(4.11+e()*1.32),B=U*(1.351+e()*1.711),K=r(E,l([1061433,3564369,4882530,2448996][D%4]),B,-.4,k);K.scale.set(.14+.159*e(),.096+.196*e(),.166+.164*e()),K.rotation.y=e()*Ai,D%4===0&&r(S,l(D%8?14391634:12429912),B,-.154,k).scale.set(.051,.097,.063)}}for(let U=0;U<3;U++){let D=v*(4.21+U*.634);c(0,D,-.174-U*.029,.26,.26,.016,p,Be/4),c(0,D,-.163-U*.029,.203,.203,.018,C,Be/4),c(0,D,-.149-U*.029,.073,.073,.022,w,Be/4)}for(let U of[-3.18,0,3.18]){let D=v*3.19;for(let k=0;k<8;k++){let B=Ai*k/8,K=D+.319*Math.sin(B),W=U+.319*Math.cos(B);c(K,W,.157,.081,.037,.239,b,B),r(S,l(U<0?16749140:U>0?8060907:p),K,.252,W).scale.set(.045,.074,.045),u(D+.215*Math.sin(B),U+.215*Math.cos(B),.58,.059,.074,.033,k%2?5055775:1382706,6)}}for(let U=0;U<12;U++){let D=(U-5.5)*.614;for(let k of[-1,1])u(v*(2.954+k*.092),D-.235,.056,.015,.017,.019,p,6),u(v*(2.954+k*.092),D+.235,.056,.015,.017,.019,p,6);c(v*2.954,D,.065,.044,.044,.017,D<0?15692632:5492676,Be/4)}}let A=new Map;for(let v of n.children){if(!v.isMesh||v.isInstancedMesh||!v.material.isMeshStandardMaterial||v.material.map||v.material.vertexColors)continue;let w=v.geometry.uuid;A.has(w)||A.set(w,[]),A.get(w).push(v)}let y=new ke({roughness:.79});for(let v of A.values()){if(v.length<3)continue;let w=new Ve(v[0].geometry,y,v.length);v.forEach((C,U)=>{C.updateMatrix(),w.setMatrixAt(U,C.matrix),w.setColorAt(U,C.material.color),n.remove(C)}),w.castShadow=w.receiveShadow=!0,n.add(w)}return s}function Tm(n,t,e){let i={value:0},s=new Le({transparent:!0,depthWrite:!1,side:Te,uniforms:{clock:i},vertexShader:`uniform float clock;varying float high;varying vec3 tint;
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
 }`});s.forceSinglePass=!0;let r=new Ve(new Bi(.018,1,1,8,7,!0),s,t.length*5),o=new Ve(new Sn(1,1),new an({transparent:!0,map:e,blending:on,opacity:.74,depthWrite:!1}),t.length),a=new we;t.forEach(({x:c,y:h,z:u,color:d},f)=>{let x=new Vt(d);for(let _=0;_<5;_++){let m=_*Be/2;a.position.set(c+(_?.099*Math.sin(m):0),h-.041,u+(_?.099*Math.cos(m):0)),a.scale.set(_?.077:.137,_?.277+.047*Math.sin(f+_):.502,_?.077:.128),a.rotation.set(0,f*1.553,_?.232*Math.cos(m):0),a.updateMatrix(),r.setMatrixAt(f*5+_,a.matrix),r.setColorAt(f*5+_,x)}o.setColorAt(f,x)}),r.frustumCulled=o.frustumCulled=!1,r.renderOrder=1,o.renderOrder=2,n.add(r,o);let l=new Ve(new Sn(2.29,11.3),new Le({transparent:!0,blending:on,depthWrite:!1,uniforms:{clock:i},vertexShader:`varying vec2 world;
   void main(){
     vec4 p=instanceMatrix*vec4(position,1.);
     world=p.xz;
     gl_Position=projectionMatrix*modelViewMatrix*p;
   }`,fragmentShader:`varying vec2 world;uniform float clock;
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
     gl_FragColor=vec4(.30,.87,1.,bank*(ripple*.34+light*.19+.027+reflection*.14));
   }`}),2);for(let c=0;c<2;c++){let h=new ne().makeRotationX(-Be/2);h.setPosition(c?3.96:-3.96,-.54,0),l.setMatrixAt(c,h)}return l.renderOrder=-5,n.add(l),(c,h,u)=>{i.value=c,l.visible=!u,t.forEach(({x:d,y:f,z:x},_)=>{let m=c*8.373+_*2.83;a.rotation.set(-Math.asin(h),0,0),a.position.set(d,f+.244,x+.094),a.scale.setScalar(1.139+.109*Math.sin(m)+.043*Math.cos(m*2.14)),a.updateMatrix(),o.setMatrixAt(_,a.matrix)}),o.instanceMatrix.needsUpdate=!0}}var db=new G(0,1,0),Am=new G,br=new we,sd=2*Math.PI;function fb(n){let t=[],e=[],i=[],s=new Vt,r=(l,c,h,u)=>{t.push(l,c,h),s.setHex(u),e.push(s.r,s.g,s.b)},o=(l,c=7)=>{let h=-1;for(let[u,d,f]of l){let x=t.length/3;for(let _=0;_<c;_++){let m=sd*_/c;if(r(Math.cos(m)*d,u,Math.sin(m)*d,f),h!==-1){let p=(_+1)%c;i.push(h+_,x+_,x+p,h+_,x+p,h+p)}}h=x}};if(n==="bolt"){o([[-.293,.001,5648423],[-.278,.018,16105577],[.144,.017,15458999],[.15,.016,9986366]]),o([[.101,.016,8041945],[.096,.069,6064025],[.144,.06,16643272],[.317,.001,16777215]],4);for(let l=0;l<3;l++){let c=sd*l/3,h=t.length/3;for(let[u,d,f]of[[.01,-.244,10495539],[.069,-.287,16737599],[.061,-.189,16767369],[.01,-.146,16775629]])r(u*Math.cos(c),d,u*Math.sin(c),f);i.push(h,h+1,h+2,h,h+2,h+3)}}else n==="vial"?o([[-.141,.003,2375734],[-.115,.096,3561773],[-.047,.118,9038888],[.033,.109,12255092],[.068,.046,5482834],[.097,.046,16768666],[.116,.061,16773283],[.121,.048,10116143],[.148,.041,14851407],[.148,.001,16768909]],8):n==="shell"?o([[-.131,.003,2762292],[-.113,.065,2629940],[-.062,.113,3158338],[-.025,.122,16740654],[.014,.125,16762931],[.019,.122,3483703],[.084,.093,4736853],[.113,.048,12284996],[.151,.034,15174952],[.194,.01,16767603],[.2,.001,16777215]],10):o([[-.213,.002,11665407],[-.105,.061,6867455],[-.061,.083,8121599],[.037,.068,11337727],[.242,.003,16773078]],5);let a=new Se;return a.setIndex(i),a.setAttribute("position",new se(t,3)),a.setAttribute("color",new se(e,3)),a.computeVertexNormals(),a}var pb=["vial","bolt","shell","ice"],_a=class{constructor(t){let e=new ke({vertexColors:!0,metalness:.1,roughness:.48,side:Te});this.groups=pb.map(i=>{let s=new Ve(fb(i),e,32);return s.instanceMatrix.setUsage(ui),s.frustumCulled=!1,s.count=0,s.visible=!1,t.add(s),s})}start(){for(let t of this.groups)t.count=0}put(t,e,i,s,r,o,a,l){let c=t.card===8?0:t.card===1||t.card===4||t.building===3?1:t.card===13||t.building===1?2:t.card===14?3:-1,h=this.groups[c];return!h||h.count>=32?!1:(br.position.set(e,i,s),Am.set(r,o,a).normalize(),br.quaternion.setFromUnitVectors(db,Am),c===0||c===2?br.rotateZ(sd*l+t.seed):br.rotateY(7*l+t.seed),br.scale.setScalar((c===1&&t.building===3?1.2:1)*(t.displayScale??1)),br.updateMatrix(),h.setMatrixAt(h.count++,br.matrix),!0)}finish(){for(let t of this.groups)t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0)}};var En=Math.PI,Ei=En*2,Ae=Math.sin,Bn=Math.cos,An=n=>Math.min(1,Math.max(0,n)),Hc=new Vt,Mr=16774878;function mb(){let n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d");for(let e=0;e<16;e++){t.save(),t.translate(e%4*256+128,(e>>2)*256+128),t.strokeStyle=t.fillStyle="#fff",t.lineWidth=5,t.shadowColor="#fff",t.lineCap=t.lineJoin="round";let i=(r,o=!0)=>{t.beginPath();for(let a=0;a<r.length;a+=2)t.lineTo(r[a],r[a+1]);o?(t.closePath(),t.fill()):t.stroke()},s=(r,o)=>{t.lineWidth=o,t.beginPath(),t.arc(0,0,r,0,Ei),t.stroke()};switch(e){case 0:{let r=t.createRadialGradient(0,0,0,0,0,121);for(let[o,a]of[[0,1],[.1,.78],[.28,.42],[.54,.16],[.8,.03],[1,0]])r.addColorStop(o,"rgba(255,255,255,"+a+")");t.fillStyle=r,t.fillRect(-128,-128,256,256);break}case 1:{let r=t.createLinearGradient(0,-126,0,126);[0,.1,.35,1,.35,.1,0].forEach((o,a)=>r.addColorStop([0,.18,.4,.5,.6,.82,1][a],"rgba(255,255,255,"+o+")")),t.fillStyle=r,t.fillRect(-128,-128,256,256);break}case 2:t.shadowBlur=16,i([0,-102,18,-18,97,0,18,18,0,102,-18,18,-97,0,-18,-18]);break;case 3:t.shadowBlur=12,s(103,5),s(95,2),s(69,3);for(let r=0;r<24;r++)t.rotate(Ei/24),r%3===0?(i([0,-116,13,-85,0,-34,-13,-85,0,-116],!1),i([0,-99,7,-84,0,-65,-7,-84])):i([-6,-84,0,-92,6,-84,0,-77]);break;case 4:t.shadowBlur=13,s(104,6),t.globalAlpha=.5,s(92,2);break;case 5:t.shadowBlur=25,i([0,-112,48,-9,0,110,-48,-9]);break;case 6:t.shadowBlur=19,t.fillRect(-25,-88,50,176),t.fillRect(-88,-25,176,50);break;case 7:t.shadowBlur=12,t.lineWidth=11;for(let r=0;r<6;r++)t.rotate(Ei/6),i([0,0,0,101],!1),i([-27,71,0,46,27,71],!1);break;case 8:t.shadowBlur=19,t.beginPath(),t.moveTo(0,98),t.bezierCurveTo(-92,62,-34,12,-41,-34),t.quadraticCurveTo(-19,-19,-12,12),t.bezierCurveTo(32,-37,3,-54,2,-107),t.bezierCurveTo(81,7,69,78,0,98),t.fill();break;case 9:t.shadowBlur=9,t.lineWidth=11;for(let r=0;r<2;r++){let o=1+60*r;i([-82,o,0,o-67,82,o,0,o-28])}break;case 10:{t.shadowBlur=6;let r=[];for(let o=0;o<10;o++){let a=o%2?50:104;r.push(a*Ae(o*En/5),-a*Bn(o*En/5))}i(r);break}case 11:i([-128,-128,128,-128,128,128,-128,128]);break;case 12:t.shadowBlur=14,t.beginPath(),t.moveTo(-108,-4),t.bezierCurveTo(-45,-104,42,-5,109,-5),t.bezierCurveTo(23,94,-71,60,-108,-4),t.fill();break;case 13:i([0,-119,65,12,19,-10,11,106,-11,106,-19,-10,-65,12]);break;case 14:t.shadowBlur=17,i([-22,-90,22,-90,22,24,-22,24]),i([-22,55,22,55,22,99,-22,99]);break;case 15:t.shadowBlur=14,s(87,4);for(let r=0;r<8;r++)t.rotate(Ei/8),i([0,117,-9,85,0,74,9,85]);break}t.restore()}return new pn(n)}function gb(){let n=document.createElement("canvas");n.width=n.height=512;let t=n.getContext("2d");return t.font="900 94px Arial",t.textAlign="center",t.textBaseline="middle",t.lineWidth=15,t.lineJoin="round",t.strokeStyle="#061022",t.fillStyle="#fff",[..."0123456789+−★"].forEach((e,i)=>{let s=i%4*128+64,r=(i>>2)*128+68;t.strokeText(e,s,r),t.fillText(e,s,r)}),new pn(n)}var Gc=class{constructor(t,e,i,s=!1){this.limit=i,this.count=0;let r=new Se,o=new Uint16Array(i*6);for(let c=0;c<i;c++){let h=c*4;o.set([h,h+1,h+2,h+2,h+1,h+3],c*6)}r.setIndex(new he(o,1)),this.store=new ca(new Float32Array(i*4*9),9),this.store.setUsage(ui),this.b=this.store.array,r.setAttribute("position",new ls(this.store,3,0)),r.setAttribute("uv",new ls(this.store,2,3)),r.setAttribute("dye",new ls(this.store,4,5)),e.minFilter=Xn,e.generateMipmaps=!1;let a=new Le({uniforms:{atlas:{value:e}},transparent:!0,side:Te,depthWrite:!1,depthTest:!s,blending:s?ai:on,vertexShader:`attribute vec4 dye;varying vec4 col;varying vec2 v;
       void main(){v=uv;col=dye;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D atlas;varying vec4 col;varying vec2 v;
       void main(){gl_FragColor=texture2D(atlas,v)*col;}`});a.forceSinglePass=!0;let l=this.mesh=new ie(r,a);l.renderOrder=s?12:4,l.frustumCulled=!1,l.visible=!1,t.add(l)}start(t){this.count=0,this.s=t,this.c=Math.sqrt(1-t*t)}quad(t,e,i,s,r,o,a,l,c,h,u,d){if(d<.005||this.count===this.limit)return;Hc.setHex(u,rs);let f=this.b,x=this.count++*36,_=t%4*.25,m=.75-(t>>2)*.25;for(let p=0;p<4;p++){let b=x+p*9,M=p&1?1:-1,T=p&2?1:-1;f[b]=e+M*r+T*l,f[b+1]=i+M*o+T*c,f[b+2]=s+M*a+T*h,f[b+3]=_+(M>0?.248:.002),f[b+4]=m+(T>0?.248:.002),f[b+5]=Hc.r,f[b+6]=Hc.g,f[b+7]=Hc.b,f[b+8]=d}}flat(t,e,i,s,r,o,a,l){let c=Bn(o)*r*.5,h=Ae(o)*r*.5;this.quad(t,e,i,s,c,0,h,h,0,-c,a,l)}spark(t,e,i,s,r,o,a,l,c){let h=Bn(a)*.5,u=Ae(a)*.5;this.quad(t,e,i,s,r*h,r*u*this.c,-r*u*this.s,-o*u,o*h*this.c,-o*h*this.s,l,c)}beam(t,e,i,s,r,o,a,l,c){let h=(s-t)*.5,u=(r-e)*.5,d=(o-i)*.5,f=u*this.c-d*this.s,x=a*.5/(Math.hypot(h,f)||1);this.quad(1,t+h,e+u,i+d,h,u,d,-f*x,h*x*this.c,-h*x*this.s,l,c)}finish(){this.mesh.visible=!!this.count,this.count&&(this.mesh.geometry.setDrawRange(0,this.count*6),this.store.clearUpdateRanges(),this.store.addUpdateRange(0,this.count*36),this.store.needsUpdate=!0)}};function Cm(){return new Le({transparent:!0,depthWrite:!1,blending:on,uniforms:{pulse:{value:0}},vertexShader:`varying vec3 vN,vP;void main(){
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
    }`})}function Em(n,t){return[6,13,19,22,27].includes(n)?16745767:[8,18,25,28].includes(n)?6682009:[7,9,20,23].includes(n)?13597183:[11,12,14,21].includes(n)?4573951:t||16763223}var vb={hit:.64,slash:.22,shot:.23,jump:.355,heal:.84,shield:.68,death:.61,cast:.68,upgrade:.87,equip:.65},Wc=class{constructor(t){this.pool=[],this.seed=0,this.ammo=new _a(t),this.fx=new Gc(t,mb(),2048),this.text=new Gc(t,gb(),512,!0)}clear(){this.pool.length=0,this.ammo.start(),this.ammo.finish()}push(t){if(this.pool.length>=120||!Number.isFinite(t.x)||!Number.isFinite(t.y))return;let[e,i]=ms(t.x,t.y),[s,r]=t.tx==null?[e,i]:ms(t.tx,t.ty),o=t.type,a=t.card,l=t.amount?Math.abs(Math.round(t.amount)):0,c=t.color||16763511;(o==="shot"||o==="cast"||o==="slash")&&(c=Em(a,c)),o==="upgrade"&&(c=16761936),o==="equip"&&(c=9369599),o==="heal"&&(c=6749612);let h=0;if(l){let d=this.pool.find(f=>f.uid===t.uid&&f.age<.11&&f.amount&&f.type===o);if(d){d.amount+=l;return}h=this.pool.reduce((f,x)=>f+Number(x.amount&&x.uid===t.uid&&x.age<.315),0)%3}let u={type:o,card:a,x:e,z:i,tx:s,tz:r,color:c,uid:t.uid,amount:l,slot:h,age:0,life:vb[o]||.45,seed:++this.seed*1.718};o==="shot"&&(a===11||t.building===2?u.arc=!0:a===23?u.ray=!0:([7,8,13,22].includes(a)||t.building===1)&&(u.lob=!0,u.life=.5),t.span&&!u.arc&&!u.ray&&(u.life=t.span+(u.lob?.186:0),u.land=t.span/u.life)),u.flip=t.flip??1,u.building=t.building,u.delay=t.delay,this.pool.push(u)}numbers(t,e,i){let{amount:s,slot:r,tx:o,tz:a,type:l}=t,c=(l==="heal"?"+":"")+s,h=Math.min(.4,Math.max(.22,22/i))*(s>=200?1.14:1)*(1+.24*Ae(En*An(e*3))),u=a-.47*e,d=o+[-.165,.198,-.286][r]+.08*Ae(t.seed)*e,f=.77+e*.74+(r===2?.31:0),x=this.text,_=(.226*c.length+.06)*h,m=.38*h,p=f*x.c-u*x.s;if(t.dx==null){let P=1/0;for(let[S,E]of[[0,0],[.12,.31],[-.19,.52],[0,-.32],[-.42,.14],[.45,0],[.12,.76],[-.52,-.27],[.52,.47]]){let A=Math.hypot(S,E);(p+E>3.25||Math.abs(d+S)>2.7)&&(A+=9);for(let y of this.boxes)Math.abs(d+S-y.x)<y.w+_&&Math.abs(p+E-y.v)<y.h+m&&(A+=2);if(A<P&&(P=A,t.dx=S,t.dy=E),!A)break}}d+=t.dx;let b=Math.min(t.dy,3.43-p-m);f+=b*x.c,this.boxes.push({x:d,v:p+b,w:_,h:m});let M=An((1-e)*2.9),T=l==="heal"?9699260:l==="shield"?9234431:s>=200?16764265:16774617;for(let P=0;P<c.length;P++){let S=c[P]==="+"?10:+c[P];this.text.spark(S,d+h*.438*(P-(c.length-1)*.5),f,u-b*x.s,h,h,0,T,M)}}shoot(t,e){let{x:i,z:s,tx:r,tz:o,seed:a,card:l,color:c}=t,h=r-i,u=o-s,d=Math.hypot(h,u),f=this.fx;if(t.arc||t.ray){let A=Math.round(e*4),y=t.ray?1:Math.max(6,Math.floor(d*5)),v=1-e*e,w=i,C=s,U=.61;for(let D=1;D<=y;D++){let k=D/y,B=D===y?0:Ae(a+D*171.81+A*48)*.106,K=i+k*h+B,W=s+k*u+B*1.2,ht=.57+.08*Ae(k*En)+B;f.beam(w,U,C,K,ht,W,t.ray?.44:.165,c,v*.79),f.beam(w,U,C,K,ht,W,t.ray?.12:.055,13565951,v),(D===3||D===8)&&f.beam(w,U,C,w-.16,U+.23,C+.13,.052,8977151,v),w=K,U=ht,C=W}f.spark(0,r,.63,o,1.26,1.26,0,c,v*.85);return}let x=t.land??.61,_=t.lob?An(e/x):e,m=Math.min(t.lob?1.18:.25,d*(t.lob?.316:.06)),p=l===13||t.building>=0?.86:.644,b=p+(.478-p)*_+4*_*(1-_)*m,M=i+_*h,T=s+_*u,P=.79/(d||1),S=An(_-P),E=p+(.478-p)*S+4*S*(1-S)*m;if(_<1){let A=this.ammo.put(t,M,b,T,h,.478-p+4*m*(1-2*_),u,_);f.beam(i+S*h,E,s+S*u,M,b,T,t.lob?.133:.085,c,A?.42:.84),f.spark(0,M,b,T,.722,.722,0,c,A?.39:.89),A||f.spark(l===14?7:t.lob?8:5,M,b,T,t.lob?.32:.153,.3,Math.atan2(-h,-u),Mr,.97),t.lob&&f.flat(4,M,.038,T,.255+.15*b,0,c,.31);for(let y=1;y<=5;y++){let v=An(_-P*y*.19),w=p+(.478-p)*v+4*v*(1-v)*m,C=.13-.018*y;f.spark(2,i+v*h+Bn(a+y*3)*.054,w,s+v*u,C,C,_+y,c,.92)}}else{let A=An((e-x)/(1-x)),y=1-A;f.flat(4,r,.068,o,.44+2.5*Math.sqrt(A),0,c,y),f.spark(0,r,.58,o,1.67,1.67,0,c,y*.68);for(let v=0;v<10;v++){let w=a+v*Ei/10,C=(.16+.73*A)*(.52+.23*(v%3));f.spark(l===8?12:8,r+C*Bn(w),.36+A*(.35+.35*(v%3)),o+C*Ae(w),.35*y,.67*y,-Bn(w),v%2?c:Mr,y)}}}slash(t,e){let i=this.fx,s=Math.atan2(t.tx-t.x,t.tz-t.z),r=[5,6,16,19,21,22,25,26,27].includes(t.card),o=t.card===12||t.card===15,a=t.card===2||t.card===3,l=Ae(En*Math.sqrt(e));if(r||t.card===10){let h=An(e/.41),u=t.tx-t.x,d=t.tz-t.z,f=t.x+u*h,x=t.z+d*h,_=.652+Ae(En*h)*.185-.32*h;if(i.beam(t.x,.667,t.z,f,_,x,.13,t.color,l*.84),i.spark(2,f,_,x,.314,.354,s,t.color,l),e>.31){let m=An((e-.31)/.69);i.flat(t.card===26?15:4,t.tx,.075,t.tz,.37+1.23*Math.sqrt(m),0,t.color,.86*(1-m));for(let p=0;p<7;p++){let b=p*Ei/7+s,M=.147+m*.551;i.spark(t.card===21?7:t.card===25?12:5,t.tx+M*Ae(b),.177+Ae(m*En)*.493,t.tz+M*Bn(b),.138*(1-m),.289*(1-m),b,t.color,1-m)}}return}let c=o?3:1;for(let h=0;h<c;h++){let u=0,d=0,f=0,x=o?.981:a?1.426:1.961,_=o?.829:a?.69:.858;for(let m=0;m<13;m++){let p=m/12,b=s+(x*(p-.83)+e*1.214)*t.flip,M=t.x+_*Ae(b),T=t.z+_*Bn(b),P=.691-(a?.514:.315)*p+.111*(h-(c-1)*.5),S=Ae(p*En)**.63*l;m&&(i.beam(u,d,f,M,P,T,S*(o?.092:.184),t.color,S*.81),i.beam(u,d,f,M,P,T,S*(o?.045:.073),Mr,S)),u=M,d=P,f=T}}}burst(t,e){let{type:i,card:s,x:r,z:o,tx:a,tz:l,color:c,seed:h}=t,u=this.fx,d=1-e,f=i==="heal",x=i==="upgrade",_=i==="equip",m=i==="cast";if(i==="death"){u.flat(4,r,.033,o,.61+1.22*e,0,c,.661*d*d);for(let S=0;S<9;S++){let E=h+S*Ei/9+e*1.37,A=.057+.32*Ae(e*En)+.121*(S%3),y=.116+e*(.694+.227*(S%5));u.spark(S%3===0?2:5,r+A*Ae(E),y,o+A*Bn(E),.099*d,.239*d,E*.148,S%3?c:Mr,.879*d)}return}if(i==="hit"){if(e>.46)return;let S=e/.46,E=.83*(1-S);u.spark(0,a,.47,l,E,E,0,c,.8*(1-S));for(let A=0;A<5;A++){let y=h+Ei*A/5,v=.12+.39*S;u.spark(5,a+v*Bn(y),.33+S*.51,l+v*Ae(y),.078,.248*(1-S),-y,Mr,1-S)}return}if(i==="jump"){let S=(1-e)*.57;u.flat(4,r,.051,o,.53+e*.71,0,c,S),u.flat(0,a,.054,l,.37+e*.8,0,c,.67*Ae(En*e));return}let p=m?s===26?3.92:[5,9,19,21,25].includes(s)?2.83:1.78:x?2.02:1.38;if(u.flat(m||x?3:f||_?15:4,r,.06,o,.47+(p-.47)*Math.sqrt(An(e*1.75)),h+e*.79,c,An(d*1.4)),u.spark(0,r,.48,o,p*.82,p*.82,0,c,.46*d),m||x||_){u.flat(4,r,.058,o,p*(.46+Math.sqrt(e)*.87),h,c,.68*d);for(let S=0;S<6;S++){let E=h+Ei*S/6,A=r+.43*Ae(E),y=o+.43*Bn(E);u.beam(A,.05,y,A,.29+Ae(e*En)*1.31,y,.13,c,.37*d)}}if(x){let S=Ae(En*An(e*1.5))*.25+.49;u.spark(10,r,1+e*.76,o+.05,S,S,0,16759867,An(d*4)),u.spark(9,r,.58+e*.69,o+.06,.44,.44,0,Mr,An(d*3))}let b=x?19:m?15:f?7:9,M=m&&[14,12].includes(s),T=m&&[6,13,19,22].includes(s),P=m&&[25,28,8].includes(s);for(let S=0;S<b;S++){let E=h+Ei*S/b+(f?3.65:1.45)*e,A=f?.41+.04*Ae(S):(.18+.55*e)*(S%3*.29+.61),y=f?.27+(e*1.32+S*.37)%1.34:.28+(.19+.19*(S%5))*Ae(En*e)+e*.48,v=f?S%3?2:6:M?7:T?8:P?12:S%3?5:2,w=(f?.16:T?.27:M||P?.23:.14)*An(d*1.8);u.spark(v,r+A*Ae(E),y,o+A*Bn(E),w,v===5?w*1.6:w,f?0:E,S%3||f?c:Mr,An(2*d))}}tick(t,e,i,s,r){if(this.boxes=[],this.ammo.start(),this.fx.start(e),this.text.start(e),!s&&r)for(let a of r.values()){if(a.dying)continue;let l=this.fx,{x:c,z:h}=a.node.position,u=a.attack;if(u&&u.age<u.contact){let d=u.age/u.contact,f=Ae(En*d*.81),x=Em(a.card,a.side?16744519:5636069);if(u.cast){l.flat(15,c,.061,h,.871+.296*d,d*1.3,x,f*.85);for(let _=0;_<4;_++){let m=d*3.6+Ei*_/4,p=.523-.217*d;l.spark(2,c+p*Ae(m),.177+.54*d,h+p*Bn(m),.126,.165,m,x,f)}}}if(a.speed>.64&&!a.jump&&!a.tower&&![11,14,23,24,26].includes(a.card)){let d=a.distance*3.08%1,f=a.figure.rotation.y,x=.094+.27*d;l.flat(0,c-x*Ae(f),.05,h-x*Bn(f),.16+.379*d,f,13937782,.349*(1-d))}}let o=0;for(let a of this.pool){a.age+=a.delay??t,a.delay=void 0;let l=a.age/a.life;l>=1||(this.pool[o++]=a,s||(a.type==="shot"?this.shoot(a,l):a.type==="slash"?this.slash(a,l):this.burst(a,l)),a.amount&&a.type!=="death"&&this.numbers(a,l,i))}this.pool.length=o,this.ammo.finish(),this.fx.finish(),this.text.finish()}};var rd=`
 varying vec4 vAlloy;
 uniform float uPhase;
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
`,ad=`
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
`;function Rm(n){let t=new ke({vertexColors:!0,roughness:.72,metalness:.015,side:Te});return t.onBeforeCompile=e=>{e.uniforms.uPhase=n,e.vertexShader=ad+e.vertexShader.replace("#include <begin_vertex>",`
     vAlloy=vec4(position,temper);
     vec3 transformed=ripple(position);
   `),e.fragmentShader=`#define STUDIO
`+rd+e.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 paintN=inverseTransformDirection(normal,viewMatrix);
     vec3 paintV=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
     outgoingLight=enamelLight(outgoingLight,diffuseColor.rgb,paintN,paintV,1.);
     #include <opaque_fragment>
   `)},t}async function cd(n){let t;if(n.startsWith("/")||n.startsWith("./")||n.startsWith("https://")){let d=await fetch(n);if(!d.ok)throw Error("Не удалось получить модели");t=await d.arrayBuffer()}else{let d=atob(n);t=new Uint8Array(d.length);for(let f=0;f<d.length;f++)t[f]=d.charCodeAt(f)}let e=t instanceof Uint8Array?t:new Uint8Array(t),i=e[0]===31&&e[1]===139?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e.buffer,s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=s+7&-4,a=(d,f)=>{let x=new d(i,o,f);return o+=x.byteLength+3&-4,x},l=([d,f,...x],_)=>{let m=a(Uint16Array,d*3),p=a(Int8Array,d*3),b=a(Uint8Array,d*3),M=a(Uint16Array,f),T=x[6]===1?a(Uint8Array,d):new Uint8Array(d),P=new Float32Array(d*3),S=new Int8Array(d*3),E=new Float32Array(d*3);for(let w=0;w<3;w++){let C=x[w],U=x[3+w]/65535,D=0;for(let k=0;k<d;k++){let B=d*w+k,K=k*3+w;D=D+m[B]&65535,P[K]=C+U*D,S[K]=p[B],E[K]=(b[B]/255)**2}}let A=M.slice();for(let w=1;w<A.length;w++)A[w]+=A[w-1];let y=new Se;if(y.setAttribute("position",new he(P,3)),y.setAttribute("normal",new he(S,3,!0)),y.setAttribute("color",new he(E,3)),!x[6])for(let w=0;w<d;w++){let[C,U,D]=[E[w*3],E[w*3+1],E[w*3+2]];T[w]=C>.3&&C>U*1.23&&U>D*2.7&&U>.108?2:D>.36&&U>.44&&C<U*.29?5:D>C&&D<C*3&&C>.09?1:0}y.setAttribute("temper",new he(T,1));let v=new Int8Array(d);if(/_(cape|crest)$/.test(_)){let w=_.endsWith("_crest"),C=w?2:1;for(let U=0;U<d;U++){let D=1-(P[U*3+C]-x[C])/x[C+3];v[U]=Math.round((w?-127:127)*D*D)}}return y.setAttribute("drape",new he(v,1,!0)),y.setIndex(new he(A,1)),y},c=new ke({vertexColors:!0,side:Te,roughness:.74,metalness:.035}),h=d=>{let f=d.mesh?new ie(l(d.mesh,d.name),c):new Mn;if(f.name=d.name,d.translation&&f.position.fromArray(d.translation),d.rotation&&f.quaternion.fromArray(d.rotation),d.scale&&f.scale.fromArray(d.scale),d.children)for(let x of d.children)f.add(h(x));return f},u=new Mn;for(let d of r)u.add(h(d));if(o!==i.byteLength)throw Error("Версия моделей устарела");return u}var od=new Map,ld=n=>/_grade[234]$/.test(n.name)?Number(n.name.at(-1)):1;function xb(n,t){if(od.has(n))return od.get(n);let e=t.reduce((_,m)=>_+m.geometry.attributes.position.count,0),i=t.reduce((_,m)=>_+m.geometry.index.count,0),s=new Float32Array(3*e),r=new Int8Array(3*e),o=new Uint8Array(3*e),a=new Uint8Array(e),l=new Uint8Array(e),c=new Int8Array(e),h=e<65536?new Uint16Array(i):new Uint32Array(i),u=0,d=0;t.forEach((_,m)=>{let{attributes:p,index:b}=_.geometry;s.set(p.position.array,3*u),r.set(p.normal.array,3*u),l.set(p.temper.array,u),c.set(p.drape.array,u);for(let M=0;M<p.color.array.length;M++)o[3*u+M]=Math.round(255*Math.sqrt(p.color.array[M]));a.fill(m,u,u+p.position.count);for(let M=0;M<b.count;M++)h[d++]=b.array[M]+u;u+=p.position.count});let f=new Se;f.setIndex(new he(h,1)),f.setAttribute("position",new he(s,3)),f.setAttribute("normal",new he(r,3,!0)),f.setAttribute("pigment",new he(o,3,!0)),f.setAttribute("part",new he(a,1)),f.setAttribute("temper",new he(l,1)),f.setAttribute("drape",new he(c,1,!0));let x=[1,2,3,4].map(_=>{let m=t.reduce((b,M)=>b+(ld(M)<=_?M.geometry.index.count:0),0);if(m===i)return f;let p=new Se;p.setIndex(f.index);for(let[b,M]of Object.entries(f.attributes))p.setAttribute(b,M);return p.setDrawRange(0,m),p});return od.set(n,x),x}var yb=`
  ${ad}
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
`,_b=`
 ${rd}
 uniform vec3 flash;
 uniform float alpha;
 uniform float ghost;
 uniform float champion;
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
   shade+=champion*vec3(.09,.32,.5)*rim;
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
`,bb=new ne().makeScale(0,0,0);function Im(n,t){let e=[n,...n.children].filter(l=>l.isMesh).sort((l,c)=>ld(l)-ld(c));if(!e.length||e.length>24)throw Error("Неверная модель "+n.name);for(let l of e)l.layers.disableAll();let i=xb(n.name,e),s=Array.from({length:24},()=>new ne),r={limb:{value:s},flash:{value:new Vt(0)},alpha:{value:1},ghost:{value:0},champion:{value:0},uPhase:{value:0},departure:{value:new $t}},o=new Le({vertexShader:yb,fragmentShader:_b,uniforms:r,side:Te});o.forceSinglePass=!0;let a=new ie(i[0],o);return a.frustumCulled=!1,t.add(a),{depart(l,c,h){r.flash.value.setHex(0),h?(o.transparent=!0,r.alpha.value=1-l):r.departure.value.set(l,c)},set(l,c){a.geometry=i[c-1]||i[0],r.uPhase.value=n.userData.clock||0,o.transparent=l==="veil",r.alpha.value=l==="veil"?.4:1,r.ghost.value=+(l==="preview"),r.champion.value=c>=3?1:0,r.flash.value.setHex({veil:1397110,hit:11686188,cast:6767625,stun:3560327}[l]||0),n.updateMatrix();for(let h=0;h<e.length;h++){let u=e[h];if(!u.visible){s[h].copy(bb);continue}s[h].copy(n.matrix),u!==n&&(u.updateMatrix(),s[h].multiply(u.matrix))}},dispose(){o.dispose()}}}var $c=class{constructor(t){let e=new Sn(1.94,1.94);this.params=new cs(new Float32Array(4*48),4).setUsage(ui),e.setAttribute("mark",this.params),this.feet=new cs(new Float32Array(4*48),4).setUsage(ui),this.cast=new cs(new Float32Array(4*48),4).setUsage(ui),e.setAttribute("feet",this.feet),e.setAttribute("penumbra",this.cast);let i=new Le({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`attribute vec4 mark;attribute vec4 feet;attribute vec4 penumbra;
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
         rank=(1.-smoothstep(.004,.017,abs(d-.448)))*smoothstep(.38,.67,cos(6.*a+time*1.16))*step(2.5,data.w);
       }
       float alpha=max(max(edge*.96,.149*disc),max(shadow,rank*.89));
       vec3 color=mix(c,vec3(.006,.011,.023),smoothstep(.04,.55,shadow));
       color=mix(color,c+shine*vec3(.65,.39,.17),edge);
       color=mix(color,mix(vec3(.99,.611,.163),vec3(.91,.34,1.),step(3.5,data.w)),rank);
       gl_FragColor=vec4(color,alpha*data.z);
       #include <colorspace_fragment>
     }`}),s=this.mesh=new Ve(e,i,48);s.frustumCulled=!1,s.renderOrder=-2,s.count=0,s.instanceMatrix.setUsage(ui),t.add(s),this.m=new ne().makeRotationX(-Math.PI/2),this.a=new G,this.b=new G}begin(t){this.mesh.count=0,this.mesh.material.uniforms.time.value=t}add(t,e,i,s,r,o,a){let l=this.mesh.count++;this.mesh.setMatrixAt(l,this.m.setPosition(t,.027,e)),this.params.setXYZW(l,i,Math.max(.16,.88-s*.57),r?.85:1,o);let c=a.body.userData.doll,h=a.body.scale.x*a.figure.scale.x,u=(x,_)=>_?x.copy(_.position).multiplyScalar(h).applyQuaternion(a.figure.quaternion):x.set(0,0,0),d=u(this.a,c.footR||c.legR),f=u(this.b,c.footL||c.legL);this.feet.setXYZW(l,d.x,d.z,f.x,f.z),u(d,c.head),u(f,c.body),this.cast.setXYZW(l,d.x+.361*(d.y+s),d.z-.147*d.y,f.x+.177,f.z-.062)}finish(){this.mesh.instanceMatrix.needsUpdate=this.params.needsUpdate=this.cast.needsUpdate=this.feet.needsUpdate=!0}};var Xc=Math.PI,ud=2*Xc,{sin:Xt,cos:Yn,abs:Ar,min:Nm,max:Cn}=Math,Er=()=>new G,Fm=()=>new Si,Qe=Er(),zs=Er(),Oe=Er(),wr=Er(),hd=Er(),Tr=Er(),Ao=Er(),Pm=new WeakMap,ba=Fm(),Mb=Fm(),km=new qn,gs=["R","L"],ze=n=>n.userData.rest,gn=(n,t,e)=>wo.smoothstep(n,t,e),wb=n=>Nm(1,Cn(0,n)),Sb=new Set(["hero2","troop0","enemy2","enemy4","enemy9","enemy13"]),Tb=new Set(["hero1","hero3","troop2","troop4","enemy11"]),To=new Set(["enemy5","enemy8","boss9"]),Ab=new Set(["enemy7","boss4","boss5","boss6","boss11"]);function qc(n){if(n.userData.doll)return n.userData.doll;let t={};for(let e of n.children){let i=e.name.split("_").at(-1);e.userData.rest=e.position.clone(),e.userData.bindQuat=e.quaternion.clone(),e.userData.size=e.scale.clone(),t[i]=e}return n.userData.doll=t}function Bm(n){for(let t of n.children)t.position.copy(ze(t)),t.quaternion.copy(t.userData.bindQuat),t.scale.copy(t.userData.size),t.visible=!0}function He(n,t){n.position.sub(ze(t)).applyQuaternion(t.quaternion).add(t.position),n.quaternion.premultiply(t.quaternion)}function Sr(n,t,e,i,s){n.position.x+=e*t,n.position.y+=i*t,n.position.z+=s*t}function Lm(n,t,e){let i=n["arm"+t],s=n["fore"+t],r=n["hand"+t],o=ze(i).distanceTo(ze(s))+ze(s).distanceTo(ze(r));Oe.subVectors(r.position,i.position);let a=Oe.length();if(a<o*.92)return;Oe.multiplyScalar(1/a);let l=.053*e*(1-Math.exp(-(a-.92*o)/(.073*e)));i.position.addScaledVector(Oe,l);let c=(a-l)/o-.965;if(c<=0)return;let h=-o*(c-.106*(1-Math.exp(-c/.106)));Oe.multiplyScalar(h),r.position.add(Oe),t==="R"?(n.orbit&&n.orbit.position.add(Oe),n.blade&&n.blade.position.add(Oe)):(n.standard&&n.standard.position.add(Oe),n.book&&(n.book.position.add(Oe),n.wisps.position.add(Oe),n.leaf.position.add(Oe)))}function dd(n){let t=Pm.get(n.geometry);if(!t){let i=n.geometry.attributes.position;t=[];for(let s=0;s<13;s++){let r=s*ud/12;Oe.set(s===12?0:.79*Yn(r),-1,s===12?0:.79*Xt(r));let o=-1/0,a=-1;for(let l=0;l<i.count;l++){let c=Oe.dot(Qe.fromBufferAttribute(i,l));c>o&&(o=c,a=l)}Qe.fromBufferAttribute(i,a),t.some(l=>l.equals(Qe))||t.push(Qe.clone())}Pm.set(n.geometry,t)}Oe.set(0,1,0).applyQuaternion(Mb.copy(n.quaternion).invert()).multiply(n.scale);let e=0;for(let i of t)e=Nm(e,Oe.dot(i)+n.position.y);n.position.y-=e}function Dm(n,t,e,i){Qe.subVectors(ze(t),ze(n)),zs.subVectors(i,e);let s=Qe.lengthSq(),r=Ar(Qe.y)>Ar(Qe.z)?"y":"z",o=Math.sqrt(Cn(1e-5,zs.lengthSq()-s+Qe[r]*Qe[r]))/(Ar(Qe[r])||1);n.scale[r]=Cn(.2,o),Qe[r]*=n.scale[r],n.quaternion.setFromUnitVectors(Qe.normalize(),zs.normalize()),n.position.copy(e)}function fd(n,t,e,i,s){let r=n.position,o=e.position,a=ze(n).distanceTo(ze(t)),l=ze(t).distanceTo(ze(e));Oe.subVectors(o,r);let c=Cn(1e-5,Oe.length());Oe.divideScalar(c);let h=Cn(1,c/(a+l)),u=(c*c+(a*a-l*l)*h*h)/(2*c),d=Math.sqrt(Cn(0,(a*h)**2-u**2));s?wr.set(i*.31,.07,1):wr.set(i*.66,-.91,-.64),wr.addScaledVector(Oe,-wr.dot(Oe)),wr.lengthSq()<1e-4&&wr.set(i,0,0),hd.copy(r).addScaledVector(Oe,u).addScaledVector(wr.normalize(),d),Dm(n,t,r,hd),Dm(t,e,hd,o)}function Um(n,t){Qe.subVectors(ze(t),ze(n)),zs.subVectors(t.position,n.position),n.scale.setScalar(zs.length()/Qe.length()),n.quaternion.setFromUnitVectors(Qe.normalize(),zs.normalize())}function Eb(n,t,e,i,s,r,o){let{head:a,gaze:l,crest:c}=n;if(l){let h=(t+1.4)%5.84,u=i?0:Cn(gn(h,1.48,1.56)*(1-gn(h,1.56,1.68)),gn(h,5.08,5.14)*(1-gn(h,5.14,5.25)));l.scale.y=Cn(.034,1-u*.976-o*.39),He(l,a)}c&&(c.rotation.set(-.024*e+.16*s-.09*r,.05*Xt(t*3.1),-.053*Xt(t*2.7+.2)+o*.16),He(c,a)),n.grade2?.visible&&!n.grade2.name.startsWith("troop")&&He(n.grade2,a),n.grade3?.visible&&He(n.grade3,a)}function Cb(n,t,e,i,s,r,o,a,l,c){for(let h=0;h<2;h++){let u=2*h-1,d=gs[h],f=n["leg"+d],x=n["shin"+d],_=n["foot"+d];if(!_)continue;let m=Xt(i)*u,p=Cn(0,m)*s,b=Yn(i)*u*s,M=Cn(0,u)*Xt(Xc*o)*.066,T=l*(u>0?1:-.39)+(.107*u+.017)*(1-s)+b*.193,P=p*(.34*b-.048)+.04*b;Sr(f,t,r,a,.032*e+.32*l),Sr(_,t,u*(.041+c*.024-.024*s),.125*p+M+.14*Ar(P),c===0?T*.53:T),_.rotation.set(P,u*(.24+.12*c-.17*s),0,"YXZ"),dd(_),fd(f,x,_,u,!0),c===0&&(f.visible=x.visible=!1)}}function Rb(n,t,e,i,s,r){let o=n.name,a=Ar(ze(t.armR).x)/.245,{gather:l,drive:c,weight:h,anticipate:u,hit:d,follow:f,echo:x,loose:_,cast:m,flip:p,breathe:b,sway:M,pace:T,speed:P,stride:S}=s,{head:E,body:A,cape:y,handL:v,handR:w}=t,C=Xt(1.37*i+.46),U=b,D=Sb.has(o),k=Tb.has(o),B=!!t.shaft,K=o==="hero3",W=(ct,gt,F)=>Sr(w,a,ct,gt,F),ht=(ct,gt,F)=>Sr(v,a,ct,gt,F),dt=.066+.044*M,st=.022*C+.028*S,xt=.038+.073*P-.107*r,Rt=.014*S,it=.059*h,O=-.043+.015*U+.027*Ar(S)-r*.045,q=.018*M+.039*S,V=.081*C,J=-.023+.039*Xt(i*1.94+.23),Q=-.021*M,ot=D?1:k?0:.45;if(D){let ct=p<0,gt=o!=="enemy13",F=m&&gt,bt=o==="enemy4",zt=o==="enemy9",Ot=o==="enemy2",Nt=bt?.25:.41;dt+=-.18+(ct?.5:-.56)*u+(ct?-.42:.62)*d,xt+=-.173*u+(F?.128:.198)*d+.033*x,st+=(ct?.159:-.134)*u+(ct?-.092:.096)*d,O-=.043*h,Rt+=.18*d-.051*u,q+=.055*d,it+=.117*h,ht(-.042-.212*(F?d:u),.066+.026*M+.087*u+.019*d,.083+.063*S+.154*(F?d:u)-.117*d),v.rotation.set(-.14-.119*u,.156-.13*U-.32*u,.061+.052*M,"YXZ"),bt&&(v.position.copy(ze(v)),ht(.152-.252*u,-.071+.162*u+.061*d,.046+.087*u),v.rotation.set(.16-.18*u,.689-.756*u,-.156+.214*u,"YXZ")),W(-.009+.037*M,.061+.019*U-.044*S,-.036-.079*S),w.rotation.set(.158+.075*M,-.17,.23+.06*C,"YXZ"),F?(W(-.141*u,.259*h,-.112*d),w.rotation.x-=.662*h,w.rotation.z+=.41*h):bt?(W(.09*d,.195*h,.286*d-.201*u),w.rotation.x+=1.38*h+.136*f,w.rotation.y-=.2*d,w.rotation.z-=.36*h):(W((ct?.216:-.103)*u+(ct?-.174:.185)*d,Nt*u+.104*d-.078*f,.205*d-.164*u),w.rotation.x+=-(zt?1.31:.966)*u+(zt?1.71:1.415)*d+.284*f,w.rotation.y+=p*(-.48*u+.15*d),w.rotation.z+=p*((Ot?.74:.39)*u-.57*d)),t.blade&&He(t.blade,w),t.standard&&(v.position.copy(ze(v)),ht(.039,.098+.067*d,.091-.07*d),v.rotation.set(.026+.024*M,.086*U,-.085-.037*C),t.standard.rotation.y=.164*Xt(i*4.2)-.283*h,t.standard.rotation.x=.063*Yn(i*3.5),He(t.standard,v))}else if(B){let ct=.146*l*(1-_)-.145*_*(1-s.recover),gt=h;dt+=.061-1.135*gt,xt+=.022+.101*d-.116*u,st+=.056*u,V+=.78*gt,J+=.045+.063*gt,Rt+=.072*d,ht(.017*(1-gt),-.133*(1-gt)+.084*gt+.026*U,.003+.057*gt),W(-ct-.039*u,-.131*(1-gt)+.099*gt+.024*U,-.527*ct-.07*S),v.rotation.z=(-.365+.063*M)*(1-gt),w.rotation.z=-.29*(1-gt),He(t.threadU,v),He(t.threadD,v),t.shaft.position.copy(w.position),Qe.subVectors(ze(v),ze(w)),zs.subVectors(v.position,w.position),t.shaft.quaternion.setFromUnitVectors(Qe.normalize(),zs.normalize()),Um(t.threadU,t.shaft),Um(t.threadD,t.shaft),t.shaft.visible=!e.attack||e.attack.age<e.attack.contact||e.attack.age>e.attack.duration*.815}else if(k){let gt=m||(o==="troop4"||o==="enemy11");if(dt+=.164-.53*u+.35*d,xt+=-.164*u+.124*d,O+=.074*h-.056*f,J+=-.126*u+.063*d,W(-.036-.087*u+.102*d,.02+.283*u+.056*d+.037*U,.137*d-.057*S),w.rotation.set(.053-.45*u+.712*d+.061*x,.11*d,.148+.128*u+.047*M),ht(.06-.126*d,.028+.21*u+.071*h+.043*M,.062+.145*d),v.rotation.x=-.214*u+.117*d,gt&&(ht(-.094*u,.12*d,.123*d),xt-=.083*d),K){for(let bt of[t.book,t.leaf,t.wisps])bt&&(Sr(bt,a,.023*U,.057+.029*M+.11*h,.008),bt.rotation.z=.041*M-.136*d,He(bt,v));t.wisps.rotation.y+=i*2.2+ud*c;let F=i*.42%1;t.leaf.rotation.z+=2.34*Xt(Xc*gn(F,.1,.76))}else t.orbit&&(t.orbit.rotation.y=i*1.73+ud*c,t.orbit.position.y+=U*.033*a,He(t.orbit,w))}else if(o==="hero4"){let ct=.092*Xt(4.37*i)*(.68+.32*Yn(i))+.158*u-.133*d+.03*x;dt-=.116-.41*u+.473*d,xt+=-.139*u+.116*d,st+=.042*U-.124*d,Q=.074*M-.147*u,W(ct*1.08+.013,ct+.033*h,.047*d+.021),w.rotation.z=ct*1.36,ht(.036*u,.099*h+.026*U,.018*d),v.rotation.z=.044*M-.112*d,it+=.069*h,O+=.089*h}else if(o==="hero5")dt+=-.198-.407*u+.381*d,xt+=-.312*u+.33*d-.049*x,st+=.179*u-.125*d,it+=.145*h,Rt+=.153*d,O+=.074*u-.046*d,W(-.061-.115*u+.197*d,.107+.467*u-.142*d+.018*U,.116*d-.25*u-.088*S),w.rotation.set(.024-1.16*u+1.78*d+.167*f+.044*x,.168*d,.372+.28*u-.299*d,"YXZ"),ht(-.092+.021*d-.124*u,.053+.327*u+.055*d,.121*d-.138*u+.106*S),v.rotation.x=-.19*u+.38*d;else if(o==="troop3"||o==="enemy12"){let ct=t.barrel;dt+=.16-.58*u+.594*d,xt+=-.171*u+.22*d-.034*x,W(-.04-.128*u+.156*d,.067+.362*u+.117*d+.044*M,-.233*u+.247*d-.042*S),w.rotation.set(-1.252*u+1.14*d,-.162*d,.164+.17*u-.237*d),ht(-.054+.11*u,-.082-.051*d+.024*U,.076*S+.109*u),ct&&(ct.rotation.x=.044*M+.441*h,ct.rotation.z=-.145*d,ct.position.y+=(-.123*d+.061*x)*a,Rt-=.097*d)}else if(o==="enemy10"){dt+=.29*u-.377*d,O+=.12+.071*U+.121*h,xt-=.145*u-.223*d;for(let ct of[-1,1]){let gt=ct>0?v:w;Sr(gt,a,ct*(.046+.111*u-.142*d),.051+.047*Xt(i*2.47+ct)+.216*u,.17*d),gt.rotation.z=-ct*(.22+.516*h);let F=t[ct>0?"wingL":"wingR"];F.rotation.z=ct*(.133+.344*Xt(i*4.57)+.38*u),F.rotation.y=ct*(.191*Yn(i*4.57)+.233*h)}}else{let ct=o==="enemy1",gt=o==="boss10",F=ct&&p<0?1:-1;dt+=F*(.586*u-.544*d),xt+=.101-.153*u+.226*d,Rt+=.24*d-.078*u,it+=.121*h;for(let bt of[-1,1]){let zt=bt>0?v:w,Ot=F===bt;Sr(zt,a,-bt*(.047+(Ot?.156:.046)*d),.039+.041*Xt(i*2.39+bt)+(Ot?.25:.081)*u,(Ot?.234:-.148)*d-.124*u+.13*bt*S),zt.rotation.set((gt?.08:.36)+(Ot?1.237*d-.76*u:.127*u),-.241*bt,-bt*(.28+Ot*.322*u-.514*d),"YXZ")}}if(e.stun&&(J+=.229,Q+=.145*Xt(i*9),O-=.042),e.showcase&&!e.calm){let ct=(i+1.34)%7.73,gt=gn(ct,.6,1.57)*(1-gn(ct,2.13,3.21))*(1-h);V-=.284*gt,J+=.079*gt,dt-=.114*gt}E.rotation.set(J-.49*xt+.049*d-(e.preview?.317:e.showcase?0:.104),V-.47*dt*(B?1-h:1),Q-.36*st+.11*r,"YXZ"),y&&y.rotation.set(.049*U+.174*P+.285*d,-.083*M-.38*dt-.067*x,.061*C),Eb(t,i,b,e.calm,d,u,r);let wt=ze(A).y-.7*a;if(Cb(t,a,S,T,P,q,h,O,it,ot),B||(Lm(t,"R",a),Lm(t,"L",a)),fd(t.armR,t.foreR,w,-1,!1),fd(t.armL,t.foreL,v,1,!1),!t.footR)for(let ct=0;ct<2;ct++)t["leg"+gs[ct]].rotation.x=Xt(i*3.38+ct)*.15;ba.setFromEuler(km.set(xt,dt,st,"YXZ")),Tr.set(0,.52*a+wt,0),Ao.set(q*a,O*a,Rt*a);for(let ct of n.children)t.footR&&/_(leg|shin|foot)[LR]$/.test(ct.name)||(ct.position.sub(Tr).applyQuaternion(ba).add(Tr).add(Ao),ct.quaternion.premultiply(ba))}function Ib(n,t,e,i,s,r){let{head:o,body:a,armL:l,armR:c}=t,h=n.name,u=ze(a).y/.7||1,{anticipate:d,hit:f,follow:x,weight:_,cast:m,flip:p,breathe:b,sway:M,pace:T,speed:P,stride:S}=s,E=f-.46*d,A=.022*b+.054*Ar(S),y=.029*b+.085*P+f*.171-.125*d,v=.044*M+.043*S,w=.059*M,C=0;o.rotation.set(.036*Xt(i*2.37)-.092*d+.093*f-(e.preview?.176:0),.091*Xt(1.69*i),.04*M);for(let D=0;D<2;D++){let k=D*2-1,B=gs[D],K=t["arm"+B],W=t["leg"+B];K.rotation.set(-k*S*.23-.041*M,k*.049*b,k*.071*Xt(2.31*i+.8)),W.rotation.x=k*S*.37,W.position.y+=Cn(0,k*S)*.079*u}if(To.has(h)){for(let k=0;k<2;k++){let B=gs[k],K=k*2-1,W=t["arm"+B];W.rotation.x=-K*.48*S-.43*d+.211*f,W.position.y+=Cn(0,-K*S)*.082*u}let D=h==="enemy8";C=E*(D?.293:.234),y+=.026*f-.092*d,A+=Xt(_*Xc)*.085-.052*d+.047*f,o.rotation.x+=f*(D?.135:.17)-d*.093,o.rotation.y+=.183*p*f,t.tail&&t.tail.rotation.set(.164*Xt(i*3.1)+_*.37,.504*Xt(i*4.43)+f*.513,0),t.mirror&&(t.mirror.rotation.y=i*.66,t.mirror.position.y+=.043*b*u),t.jaw&&(t.jaw.rotation.x=.066+.038*Xt(4*i)+.43*d-.061*f,He(t.jaw,o))}else if(h==="boss3"){let D=(e.distance||0)/.46;for(let k of gs){for(let B of["leg"+k,"front"+k,"hub"+k+"A","hub"+k+"B"])t[B].rotation.x=D;t["arm"+k].rotation.set(.019*M-.17*d+.162*f,0,0)}A=0,w=0,v=0,y=.011*b+.063*f,o.rotation.x+=f*.344-.236*d,o.position.z+=(.372*f-.166*d)*u,C=.123*E}else if(h==="boss2"){for(let D=0;D<2;D++){let k=D*2-1,B=gs[D],K=t["arm"+B],W=t["plate"+B],ht=k===p||m?1:.13;K.rotation.set(-.114+.093*b+ht*(d*.513-f*.367),-k*(.124+ht*(.476*f-.19*d)),k*(.084*M-.164*d)),K.position.z+=u*ht*E*.334,W&&He(W,K);let dt=t["claw"+B];dt&&(dt.rotation.y=k*(.38*d-.129*f),He(dt,K));for(let[st,xt]of["foreleg","hindleg"].entries()){let Rt=t[xt+B];if(Rt){let it=Xt(T+.99+st*2.37)*k*P;Rt.rotation.x=.293*it,Rt.position.y+=Cn(0,it)*u*.092}}}A+=.06*d,v+=p*E*.068}else if(["boss4","boss5","boss11"].includes(h)){let D=h==="boss4",k=h==="boss11",B=(D?17.1:k?3.6:5.8)*i,K=Xt(B),W=D?.4:k?.23:.49,ht=.82*K+.18*Xt(2*B-.56);for(let dt=0;dt<2;dt++){let st=dt*2-1,xt=gs[dt],Rt=t["wing"+xt]||t["arm"+xt];Rt.rotation.set(.066*Yn(B),st*(.162*Yn(B)+.28*d),st*(.06+W*ht+.34*d-.122*f));let it=t["tip"+xt];it&&(it.rotation.z=st*(.27*Xt(B-.91)-.089*f),it.rotation.y=st*.113*Yn(B-.33),He(it,Rt)),Rt!==t["arm"+xt]&&(t["arm"+xt].rotation.x=-.19-.11*b-.28*f);let O=t["leg"+xt];O.rotation.x=.158+.074*Xt(i*3.37+st)-.241*_}t.swarm&&(t.swarm.rotation.y=i*1.65+f*.87),t.jaw&&(t.jaw.rotation.x=.043+.043*b+.361*_,He(t.jaw,o)),t.inferno&&(t.inferno.visible=f>.08,t.inferno.scale.z=.66+f*1.1,He(t.inferno,o)),A+=.111+(D?.046:.097)*Yn(B*(D?.5:1))+.107*d,y+=.113*f-.157*d,C=E*.215,!D&&!k&&(o.rotation.y+=.37*Xt(1.711*i)*(1-_),o.rotation.z+=.196*Xt(i*1.67+.12)*(1-_))}else if(h==="boss6"){A+=.14+.073*Xt(i*2.82)+.126*d,t.bell.rotation.z=Xt(i*3.1)*.201+.62*E*p,t.bell.rotation.x+=.216*f,c.rotation.x=-.266-.486*d+.568*f,l.rotation.x=-.173-.368*d-.281*f;for(let D=0;D<2;D++)t["leg"+gs[D]].rotation.set(.178*Xt(i*4.31+D*2.4),.256*M,(D*2-1)*(.139+.087*b+.19*d))}else if(h==="boss8")w+=.482*E,c.rotation.set(.091-.12*d+.67*f,0,.088+.053*M+.18*d),l.rotation.set(-.182-.459*d+.447*f,.17*E,.123*b+.16*d),t.bloom.rotation.y=i*.63+_*1.08,o.rotation.z+=.126*Xt(1.84*i),A+=_*.09;else{let D=h==="boss7",k=h==="enemy7";for(let B=0;B<2;B++){let K=B*2-1,W=gs[B],ht=t["arm"+W],dt=t["fist"+W],xt=m||k||K===(D?-1:-p)?1:.21;ht.rotation.x+=D&&K===-1?1.18*f-.833*d:-.116-xt*(.61*d+1.06*f),ht.rotation.y-=K*(.096+xt*(.21*d-.28*f)),ht.rotation.z+=K*xt*(.064+.438*d+.129*f),ht.position.z+=.191*E*xt*u,dt&&(dt.rotation.x=-.283*d+.223*x,He(dt,ht));let Rt=t["bark"+W];Rt&&(Rt.rotation.y=-K*(.196+.113*b+.629*_),Rt.position.x+=K*.114*_*u)}t.orbit&&(t.orbit.rotation.y=i*1.72+_*.193),k&&(A+=.124+.089*Xt(i*3.44)),w+=.23*E*p,C=.19*E,y+=.053*f-.062*d,A+=.116*d-.033*f}t.grade2?.visible&&He(t.grade2,o),t.grade3?.visible&&He(t.grade3,o);let U=h==="boss3"||To.has(h);ba.setFromEuler(km.set(y-.106*r,w,v-(e.stun?.111:0),"YXZ")),Tr.copy(ze(a)),Tr.y-=.093*u,Ao.set(.041*u*S,Cn(0,A)*u,C*u);for(let D of n.children){let k=/_(leg[LR]|foreleg[LR]|hindleg[LR])$/.test(D.name);if(k&&!Ab.has(h)){To.has(h)&&(D.position.z+=Ao.z*.53,D.rotation.x+=C*.37),h!=="boss3"&&dd(D);continue}h==="boss3"&&/_(front[LR]|hub[LR][AB])$/.test(D.name)||(U&&D===a&&(D.rotation.x=-.5*y),D.position.sub(Tr).applyQuaternion(ba).add(Tr).add(Ao),D.quaternion.premultiply(ba),(k||To.has(h)&&(D===c||D===l))&&dd(D))}}function Pb(n,t,e,i,s=!1){let r=qc(n),o=r.head;if(!o||n.name==="wardstone"){n.position.y=.045+.041*Xt(e*2.11),n.rotation.z=.061*Xt(e*1.32),r.ring&&(r.ring.rotation.y=e*.62),r.dial&&(r.dial.rotation.x=e*.47);return}let{age:a=0,contact:l=1,duration:c=2}=t.attack||{},u=gn(a,0,.72*l)*(1-gn(a,l,c)),d=gn(a,l*.93,l+.06)*(1-gn(a,l+.068,c)),f=n.name==="tower0_2"?0:s?.22*Xt(e*.71):t.angle||0,x=o.rotation.y,_=f-x,m=s?f:x+Math.atan2(Xt(_),Yn(_))*(1-Math.exp(-i*17));Bm(n);let p=/^(reikorn|tower[45]_)/.test(n.name),b=p?.043*Yn(2.43*e):0;o.rotation.set((p?.036:.094)*u-.138*d,m,0,"YXZ");let M=.143*d;o.position.add(Qe.set(-Xt(m)*M,b+.073*d,-Yn(m)*M)),r.spindle&&(n.name==="tower3_1"?(r.spindle.position.z+=.137*u,r.spindle.visible=!t.attack||a<l||a>c*.76):(r.spindle.rotation.y=e*(n.name==="tower4_2"?1.91:.66)+u*1.41,r.spindle.position.y+=.043*Xt(3.43*e)+.067*u,n.name==="tower4_2"&&(r.spindle.scale.y=1+.088*Xt(9.4*e)+.059*Yn(13.11*e)+.157*u)),He(r.spindle,o)),r.wheel&&(r.wheel.rotation.x=e*.89,He(r.wheel,o))}function Yc(n,t,e,i,s=0){let r=qc(n);if(t.calm&&(e=.59),n.userData.clock=e,!r.body||/^tower|^reikorn|^wardstone/.test(n.name))return Pb(n,t,e,i,t.showcase);Bm(n),r.grade2&&(r.grade2.visible=(t.level||1)>=2),r.grade3&&(r.grade3.visible=(t.level||1)>=3),r.grade4&&(r.grade4.visible=t.level>=4,r.grade4.rotation.z=e*.61,r.grade4.scale.setScalar(1+.036*Xt(2.34*e)));let{age:o=0,contact:a=1,duration:l=2,cast:c=!1,flip:h=1}=t.attack||{},u=o/a,d=gn(u,0,.51),f=gn(u,.43,1),x=gn(u,.874,1.121),_=gn(o,a+(l-a)*.213,l),m=d*(1-_),p=f*(1-_),b=d*(1-f),M=gn(o,a,a+(l-a)*.39)*(1-_),T=Xt(Cn(0,o-a)*29)*p,P=wb(t.speed??(t.moving?1:0))*(1-.82*m),S=(t.distance||0)*(To.has(n.name)?7.67:9.66)+(t.gait||0),E=P*Xt(S),A={gather:d,drive:f,recover:_,weight:m,anticipate:b,hit:p,follow:M,echo:T,loose:x,cast:c,flip:h,breathe:Xt(e*2.43),sway:Xt(e*1.96+.44),pace:S,speed:P,stride:E};r.handR&&r.handL?Rb(n,r,t,e,A,s):Ib(n,r,t,e,A,s),n.scale.setScalar(n.userData.scale||1),n.position.y=.004,n.rotation.x=0,n.rotation.z=0}var Zn=Math.PI,Lb=2*Zn,Cr=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Db=[5174749,16742477],pd=16767878,md=G,di=new md,Ub=new ri(new md(0,1,0),0),Om=new mo,Gm=(n,t=1,e=!1)=>new an({color:n,opacity:t,transparent:!0,side:Te,depthWrite:!1,blending:e?on:ai}),Nb=new ki(1,1,1),zm=new li(1),Fb=new lr(1,2);function Eo(n,t,e,i,s=1){let r=new ie(n,Gm(t,s));return r.scale.setScalar(e),r.position.y=i,r.rotation.x=-Zn/2,r}function kb(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.26,"#ffffff95"),e.addColorStop(.64,"#ffffff2e"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,64,64),new pn(n)}var Bb=(n,t=16777215,e=1,i=!1,s=!1)=>{let r=new ar(new Us({map:n,color:t,transparent:!0,opacity:e,depthWrite:!1,depthTest:!s,blending:i?on:ai}));return s&&(r.renderOrder=10),r};function Vm(n){let t=document.createElement("canvas");t.width=128,t.height=192;let e=t.getContext("2d"),i=e.createLinearGradient(0,20,128,20);(n?["#713022","#bc4b2e","#892b1a"]:["#185956","#218a7b","#093e48"]).forEach((a,l)=>i.addColorStop(l/2,a));let r=(a,l)=>{e.beginPath(),e.moveTo(l,0),e.lineTo(128-l,0),e.lineTo(128-l,189-l*1.65),e.lineTo(64,144-l),e.lineTo(l,189-l*1.65),e.fillStyle=a,e.fill()};r("#ffd87a",0),r(i,6),r("#e8b252",12),r(i,14);for(let a=0;a<15;a++){let l=8+a*8.01;e.fillStyle=a%3?"#ffe9a4aa":"#fffed9",e.fillRect(18,l,2,4),e.fillRect(108,l,2,4)}e.strokeStyle="#ffdf8a88",e.lineWidth=1.5;for(let a of[-1,1])e.beginPath(),e.moveTo(64,124),e.lineTo(64+a*31,146),e.lineTo(64+a*31,124),e.stroke(),e.beginPath(),e.moveTo(28+a*6+36,23),e.lineTo(64+a*12,16),e.lineTo(64+a*21,19),e.stroke();for(let a=0;a<64;a++){let l=.064*Math.cos(.4*a)+.1*Math.sin(.21*a);e.fillStyle=l>0?"rgba(246,242,225,"+l+")":"rgba(24,16,30,"+-l+")",e.fillRect(a*2,0,2,133)}e.strokeStyle=e.fillStyle="#ffdf8a",e.lineWidth=3.1,e.lineJoin="round",e.translate(21,27),e.scale(1.48,1.48),e.stroke(new Path2D("M5 11 29 3 53 11V33Q53 49 29 63Q5 49 5 33Z")),e.fill(new Path2D("M29 12 16 31 25 27 14 43 27 37 29 53 31 37 44 43 33 27 42 31Z"));let o=new pn(t);return o.colorSpace=Ye,o}function Ob(){let n=document.createElement("canvas");n.width=192,n.height=72;let t=n.getContext("2d"),e=new pn(n);e.colorSpace=Ye;let i=Bb(e,16777215,1,!1,!0),s=(a,l,c,h,u,d)=>{t.fillStyle=d,t.beginPath(),t.roundRect(a,l,c,h,u),t.fill()},r="";return{o:i,update:(a,l)=>{let c=Cr(Math.round(100*a.hp/(a.max||a.hp||1)),0,100),h=Math.round(Cr(a.mana||0)*100),u=Cr(a.star||1,1,4),d=Cr(Math.round((a.shield||0)*100/(a.max||1)),0,100),f=[c,h,u,d,a.side,a.gear,a.stun,l].join("|");if(r===f)return;r=f,t.clearRect(0,0,192,72);let x="#101926";s(9,28,174,37,11,x),s(14,32,164,18,6,"#392b32"),s(14,32,1.64*c,18,6,a.side?"#ff6048":"#3be5b8"),s(14,32,1.64*c,6,3,a.side?"#ffad75":"#acffdc"),d&&s(14,41,1.64*d,8,4,"#c9e6ff"),h&&s(16,54,1.6*h,6,3,"#60aaff");let _=["#ffd580","#9eebff","#ffe34f","#eaadff"][u-1];t.lineJoin="round";for(let m=0;m<u;m++){let p=96+(m-(u-1)/2)*29;t.beginPath();for(let b=0;b<10;b++){let M=b%2?7:15;t.lineTo(p+Math.sin(b*Zn/5)*M,17-Math.cos(b*Zn/5)*M)}t.closePath(),t.lineWidth=6,t.strokeStyle=x,t.stroke(),t.fillStyle=_,t.fill()}a.gear!=null&&a.gear>=0&&(t.save(),t.translate(170,20),t.rotate(Zn/4),s(-15,-15,30,30,3,x),s(-11,-11,22,22,2,a.gear>=20?"#ffb024":a.gear>=8?"#d575ff":"#83d9ff"),s(-7,-7,8,8,1,"#fff"),t.restore()),a.stun&&(t.font="900 30px Arial",t.fillStyle="#ffe43e",t.lineWidth=6,t.strokeStyle=x,t.strokeText("!",15,25),t.fillText("!",15,25)),e.needsUpdate=!0,i.material.opacity=l?.72:1},dispose:()=>{e.dispose(),i.material.dispose()}}}function Hm(n,t){let e=new Oi(16772567,t?1.83:2.62);e.position.set(-5.4,11,3.8);let i=new ur(13100543,9472678,t?1.36:2.02),s=new Oi(16764818,t?.65:2);s.position.set(1,3,-4),t&&(e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-10,right:10,bottom:-8,top:8,near:.01,far:32}),e.shadow.camera.updateProjectionMatrix(),e.shadow.normalBias=.018,e.shadow.bias=-2e-4),n.add(e,i,s)}var Zc=class{constructor(t){this.canvas=t,this.renderer=new xa({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=da,this.scene=new Ds,this.land=new Ds,this.land.background=new Vt(731180),Hm(this.scene,!1),Hm(this.land,!0),this.camera=new hs(-1,1,1,-1,.1,80),this.models={},this.actors=new Map,this.effects=new Wc(this.scene),this.w=this.h=0,this.ground=new $c(this.scene),this.mobile=matchMedia("(pointer:coarse)").matches,this.economy=(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||6)<=3,this.quality="auto",this.scale=1,this.smoothing=16,this.samples=0,this.nextTune=0,this.glow=kb(),this.elapsed=0,this.ready=!1,this.canvas.addEventListener("webglcontextlost",()=>{this.cache=null,this.scene.background=null,this.w=0}),this.canvas.addEventListener("webglcontextrestored",()=>{this.w=0})}async load(){let t=await Promise.all([cd(PACK.actors),cd(PACK.world)]);for(let l of t){l.traverse(c=>{c.isMesh&&(c.receiveShadow=c.castShadow=!0)});for(let c of l.children)this.models[c.name]=c}(this.mobile||this.economy)&&this.land.children[0].shadow.mapSize.set(1024,1024);let e=Sm(this.land,this.models);this.banks=Tm(this.scene,e,this.glow),this.banners=[];let i=[Vm(0),Vm(1)];for(let l of[-1,1])for(let c of[-1,1]){let h=l*3.43,u=c*2.35,d=new ke({color:14593623}),f=new ie(new Bi(.023,.037,1.61,8),d);f.position.set(h,.34,u);let x=new ie(Nb,d);x.scale.set(.73,.055,.055),x.position.set(h+l*.29,1.012,u);let _=new ie(zm,d);_.scale.set(.087,.15,.087),_.position.set(h,1.147,u),this.land.add(f,_,x);let m=new ie(new Sn(.56,.909,13,16),new ke({map:i[c<0?1:0],side:Te,transparent:!0,alphaTest:.14,roughness:.86}));m.position.set(h+l*.308,.57,u+.02),this.banners.push(m),this.scene.add(m)}let s=new cr(.529,.554,6,1,Zn/6),r=new or(.535,6,Zn/6);this.spots=new Ve(s,Gm(Db[0],.3),20);let o=new ne().makeRotationX(-Zn/2);for(let l=0;l<20;l++)this.spots.setMatrixAt(l,o.setPosition(nn[l+20][0],.011,nn[l+20][1]));this.scene.add(this.spots),this.hover=Eo(r,pd,1,.014,.33),this.focus=Eo(s,pd,1,.02),this.rune=Eo(s,16105821,.82,.018,.89),this.core=Eo(new cr(.075,.15,4),16769430,1,.02),this.mark=Eo(new cr(.19,.28,4),16737107,1,.025),this.scene.add(this.hover,this.focus,this.rune,this.core,this.mark),this.motes=[];let a=new Ve(zm,new an({color:16769682,transparent:!0,opacity:.81}),132);for(let l=0;l<a.count;l++){let c=l%3,h=e[Math.floor(l/3)%e.length],u=c?(3.46+Math.random()*5.4)*(l%2?1:-1):h.x,d=c?Math.random()*10-5:h.z;this.motes.push({x:u,z:d,phase:Math.random()*Lb,small:c}),a.setColorAt(l,new Vt(c?16768665:h.color))}a.frustumCulled=!1,this.sparks=a,this.scene.add(a),this.dust=new we,this.ready=!0}qualityMode(t){this.quality!==t&&(this.quality=t,this.w=0,this.scale=1,this.samples=0)}tune(t,e){if(this.quality!=="auto"||t<=0||t>150||e<this.nextTune||(this.smoothing=this.smoothing*.92+t*.08,++this.samples<85))return;let i=this.smoothing>27?Math.max(.7,this.scale-.15):this.smoothing<18?Math.min(1,this.scale+.075):this.scale;Math.abs(this.scale-i)>.01&&(this.scale=i,this.w=0,this.nextTune=e+6500,this.samples=0)}resize(){let t=this.canvas.getBoundingClientRect();this.rect=t;let e=t.width,i=t.height;if(!e||!i)return!1;if(this.w===e&&this.h===i)return!0;this.w=e,this.h=i;let s=e/i,r=(s>1.3?50:53)*Zn/180;this.depthScale=Math.sin(r);let o=Math.max(7.5*this.depthScale+.79,6.17/s),a=this.camera,l=-.17;a.position.set(0,22*Math.sin(r),22*Math.cos(r)+l),a.lookAt(0,0,l),a.left=-o*s/2,a.right=o*s/2,a.top=o/2,a.bottom=-o/2,this.px=i/o,a.updateProjectionMatrix(),a.updateMatrixWorld();let c=this.quality==="low"||this.quality==="auto"&&this.economy,h=c?1:this.quality==="high"?2.4:this.mobile?2:1.88,u=Math.min(h,Math.max(this.quality==="high"?1.66:1.29,window.devicePixelRatio||1),2160/e,1780/i)*this.scale;return this.renderer.setPixelRatio(u),this.renderer.setSize(e,i,!1),this.cache?.dispose(),this.cache=new oi(Math.floor(e*u),Math.floor(i*u),{samples:c?0:4}),this.renderer.setRenderTarget(this.cache),this.renderer.render(this.land,a),this.renderer.setRenderTarget(null),this.scene.background=this.cache.texture,!0}project(t){if(!nn[t])return{x:-1,y:-1};!this.w&&this.ready&&this.resize();let[e,i]=nn[t],s=this.canvas.getBoundingClientRect();return di.set(e,0,i).project(this.camera),{x:s.left+(1+di.x)*s.width*.5,y:s.top+(1-di.y)*s.height*.5}}hitUnit(t,e){let i=this.canvas.getBoundingClientRect();if(!this.ready||!i.height||!i.width)return;let s=1,r;for(let[o,a]of this.actors){if(a.dying)continue;di.copy(a.node.position),di.y+=a.height*.47,di.project(this.camera);let l=(t-i.left-(1+di.x)*i.width*.5)/(this.px*.43),c=(e-i.top-(1-di.y)*i.height*.5)/(this.px*.5),h=l*l+c*c;h<s&&(s=h,r=o)}return r}pick(t,e,i=!1){let s=this.canvas.getBoundingClientRect();if(!this.ready||!s.width||!s.height||t<s.left||e<s.top||t>s.right||e>s.bottom||((this.w!==s.width||this.h!==s.height)&&this.resize(),Om.setFromCamera({x:(t-s.left)*2/s.width-1,y:1-(e-s.top)*2/s.height},this.camera),!Om.ray.intersectPlane(Ub,di)))return-1;let r=di.x,o=di.z,a=-1,l=1/0;for(let c=0;c<nn.length;c++){let[h,u]=nn[c],d=(h-r)**2+(u-o)**2;d<l&&(a=c,l=d)}if(!i&&l>.043){let c=1;for(let h of this.actors.values()){if(h.index<0||h.dying||h.side)continue;let[u,d]=nn[h.index],f=o-d,x=((r-u)/.307)**2+((f+.358)/.413)**2;x<c&&(a=h.index,l=0,c=x)}}return l<.33334?a:-1}createUnit(t,e,i){let s=(this.models[t.model]||this.models.troop0).clone();s.position.set(0,0,0),s.scale.setScalar(1);let r=new kn().setFromObject(s),o=r.getSize(new md),a=/^tower|reikorn/.test(s.name),l=Math.min(1.119/o.y,1.279/o.x,1.146/o.z);s.scale.setScalar(l),s.userData.scale=l;let c=new Mn,h=new Mn;c.position.set(e,0,i);let u=Ob(),d=Im(s,h),f=new ie(Fb,Cm());f.scale.set(.509,.59,.509),f.position.y=.43;let x=a?.01:Math.max(-.008,-r.min.y*l);h.position.y=x,h.add(s),c.add(f,h,u.o),this.scene.add(c);let _={node:c,figure:h,body:s,skin:d,ward:f,title:u,tower:a,floor:x,card:t.card,height:o.y*l,side:t.side,index:-1,age:0,distance:0,death:0,dying:!1,hurt:0,attack:null,mode:"",key:t.model,star:t.star||1};return this.actors.set(t.uid,_),_}confirm(t,e){if(!(!t||!e))for(let i=20;i<40;i++){let s=t.field[i],r=e.field[i];if(!(s?.uid<0&&r?.uid>0&&s.card===r.card))continue;let o=this.actors.get(s.uid);!o||o.side!==0||this.actors.has(r.uid)||(this.actors.delete(s.uid),this.actors.set(r.uid,o))}}drop(t,e){this.actors.delete(t),this.scene.remove(e.node),e.ward.material.dispose(),e.skin.dispose(),e.title.dispose()}show(t,e,i,s,r){let[o,a]=ms(t.x,t.y),l=this.actors.get(t.uid);l&&(t.model!==l.key||l.side!==t.side||l.dying)&&(this.drop(t.uid,l),l=null);let c=!l;l||(l=this.createUnit(t,o,a));let{node:h,body:u,figure:d,ward:f,title:x,tower:_}=l,m=t.side===1&&i==="deploy";(t.star||1)>l.star&&(this.effects.push({type:"upgrade",x:t.x,y:t.y}),l.age=0),!c&&i==="deploy"&&l.gear!==t.gear&&t.gear!=null&&this.effects.push({type:"equip",x:t.x,y:t.y}),l.gear=t.gear,l.star=t.star||1,l.age+=s;let b=h.position.x,M=h.position.z,T=Math.hypot(o-b,a-M);i==="fight"&&T<.57&&!l.jump&&(l.distance+=T);let P=i==="fight"&&T>1e-4&&T<.57&&!l.jump;l.speed=(l.speed||0)+(+P-(l.speed||0))*(1-Math.exp(-s*17));let S=e.get(t.target),E=this.actions?.get(t.uid),A=t.side===1?-.215:i==="deploy"&&!_?.41:Zn+.19;if(i==="fight")if(S||E?.aimX!=null){let[ht,dt]=E?.aimX!=null?ms(E.aimX,E.aimY):ms(S.x,S.y);A=Math.atan2(ht-o,dt-a)}else!c&&t.action==="move"&&l.distance>.001&&Math.hypot(o-b,a-M)>1e-4?A=Math.atan2(o-b,a-M):!c&&this.phase==="fight"&&(A=l.facing??A);h.position.set(o,0,a);let y=this.jumps?.get(t.uid);if(y&&(l.jump={from:ms(y.x,y.y),age:0}),l.jump&&i==="fight"){let ht=Cr((l.jump.age+=s)/.28);h.position.x+=(l.jump.from[0]-o)*(1-ht),h.position.z+=(l.jump.from[1]-a)*(1-ht),ht===1&&(l.jump=null)}else l.jump=null;l.index=i==="deploy"?Math.round(t.y)*5+Math.round(t.x):-1,l.facing=A;let v=A-d.rotation.y;d.rotation.y=_?0:c?A:d.rotation.y+Math.atan2(Math.sin(v),Math.cos(v))*(1-Math.exp(-s*21)),this.actions?l.attack=E||null:i==="deploy"?l.attack=null:(t.action==="hit"||t.action==="cast")&&l.mode!==t.action&&(l.attack={age:0,contact:.2,duration:.51,flip:1,cast:t.action==="cast"}),(t.action==="hurt"&&l.mode!=="hurt"||t.hp<l.hp)&&(l.hurt=.147),!this.actions&&l.attack&&(l.attack.age+=s)>=l.attack.duration&&(l.attack=null),l.hurt=Math.max(0,l.hurt-s),l.mode=t.action,l.hp=t.hp;let w=m?"preview":t.veil?"veil":l.hurt>.079?"hit":t.stun?"stun":l.attack?.cast&&l.attack.age<l.attack.contact?"cast":"",C={level:l.star,stun:!!t.stun,speed:l.speed,distance:l.distance,angle:A,attack:l.attack,calm:this.reduced,preview:i==="deploy"},U=r+h.id%337*.136;Yc(u,C,U,s,l.hurt*6.7);let D=l.age<.33&&!this.reduced?Math.sin(l.age/.33*Zn):0,k=l.jump?1.04*Math.sin(Zn*l.jump.age/.28):.112*D;l.skin.set(w,l.star),d.position.y=l.floor+k,d.scale.setScalar(.966+.048*(l.star-1)+D*.076),this.ground.add(h.position.x,h.position.z,t.side,k,m,l.star,l),f.visible=t.shield>0||t.blocks>0,f.material.uniforms.pulse.value=this.reduced?0:r,x.o.position.set(0,Math.min(1.27,l.height*d.scale.y+.125)+k,-.115);let B=Cr(34/this.px,.688,.922);x.o.scale.set(B,B*.375,1);let W=(di.copy(h.position).add(x.o.position).project(this.camera).y-1)*this.camera.top+B*.1875;W>0&&(x.o.position.z+=W/this.depthScale),x.update(t,m)}sync(t,e,i,s){let r=new Map(t.filter(o=>o.hp>0&&o.action!=="dead"&&Number.isFinite(o.x)&&Number.isFinite(o.y)).map(o=>[o.uid,o]));for(let[o,a]of this.actors)if(!r.has(o)){if(e!=="fight"||(a.death+=this.playDelta??i)>.44){this.drop(o,a);continue}a.dying||(a.departY=a.figure.position.y),a.dying=!0,a.title.o.visible=a.ward.visible=!1;let l=a.death/.44;a.skin.depart(l,a.side,this.reduced),this.reduced||(a.figure.rotation.x=-.113*Math.sin(Math.min(1,l*2.7)*Zn),a.figure.position.y=a.departY+.112*l*l)}for(let o of r.values())this.show(o,r,e,i,s)}ambience(t){this.banks(t,this.depthScale,!this.sparks.visible||!t);for(let[e,i]of this.banners.entries()){let s=i.geometry.attributes.position;for(let r=0;r<s.count;r++){let o=.4545-s.getY(r),a=s.getX(r),l=2.91*t-5.3*o+7.61*a+e;s.setZ(r,.019+o*(.276+Math.sin(l)*.122+Math.cos(l*1.67)*.034))}s.needsUpdate=!0,i.geometry.computeVertexNormals()}this.sparks.visible&&(this.motes.forEach(({x:e,z:i,phase:s,small:r},o)=>{let a=t*.6+s,l=(t*.69+s)%1,c=r?.43:.11,h=r?.013+.01*Math.sin(a*5.2):.026*(1-l);this.dust.position.set(e+c*Math.sin(2.1*a),r?.39+.5*Math.sin(a):.68+.74*l,i+Math.cos(a)*c),this.dust.rotation.set(a,s,a),this.dust.scale.set(h,h*1.45,h),this.dust.updateMatrix(),this.sparks.setMatrixAt(o,this.dust.matrix)}),this.sparks.instanceMatrix.needsUpdate=!0)}render({units:t=[],fx:e=[],actions:i,playDelta:s,phase:r="deploy",selected:o=-1,hover:a=-1,tile:l=null,mark:c=null,dragging:h=!1,dt:u=.016}={}){if(!this.ready||!this.resize())return;u=Cr(u,0,.098);let d=this.elapsed+=u,f=this.reduced||this.quality==="low"||this.quality==="auto"&&this.scale<.77;this.sparks.visible=!f,(!f||!this.ambienceTime||d-this.ambienceTime>.105)&&(this.ambienceTime=d,this.ambience(this.reduced?0:d));let x=r==="deploy";if(this.spots.visible=x,this.spots.material.opacity=h?.78+.135*Math.sin(d*5):.305,this.hover.visible=x&&!!nn[a],this.focus.visible=x&&!!nn[o],this.hover.visible){let[_,m]=nn[a];this.hover.position.set(_,.014,m),this.hover.material.color.setHex(a>=20?pd:16741200)}if(this.focus.visible){let[_,m]=nn[o];this.focus.position.set(_,.034,m),this.focus.material.opacity=.83+.17*Math.sin(d*6)}if(this.mark.visible=x&&!!nn[c],this.mark.visible){let[_,m]=nn[c];this.mark.position.set(_,.032,m),this.mark.rotation.z=-d*.8,this.mark.scale.setScalar(1+.15*Math.sin(d*5))}if(this.rune.visible=this.core.visible=!!nn[l],this.rune.visible){let[_,m]=nn[l];this.rune.position.set(_,.023,m),this.core.position.set(_,.025,m),this.rune.scale.setScalar(.81+.048*Math.cos(d*3)),this.core.rotation.z=d}this.phase!==r&&this.effects.clear(),this.actions=i,this.playDelta=s,this.jumps=new Map;for(let _ of e)_.type==="jump"&&this.jumps.set(_.uid,_),this.effects.push(_);this.ground.begin(this.reduced?0:d),this.sync(t,r,u,d),this.ground.finish(),this.effects.tick(s??u,this.depthScale,this.px,this.reduced,this.actors),this.phase=r,this.renderer.render(this.scene,this.camera)}};var Wm=["blade","arrow","blade","blade","bolt","cleave","cleave","spell","vial","cleave","cleave","shock","blade","mortar","ice","cleave","cleave","blade","ray","cleave","spell","cleave","mortar","shock","vial","cleave","cleave","cleave","ray"],$m=["fire","mortar","shock","bolt","buy","spell"],vd=["blade","ice","arrow","heal","cleave","aura","bolt","shield","spell","mortar","fire"];function Jc(n){return n.leader!=null?vd[n.leader]||"blade":n.building>=0&&n.building!=null?$m[n.building]||"spell":Wm[n.card]||"blade"}var zb=["shield","arrow","veil","edge","bolt","vial","heavy","blast","vial","cleave","shield","thunder","ice","fire","ice","steel","shatter","aura","heal","heavy","spell","thunder","mortar","shock","vial","roots","chime","steel","heal"];function Xm(n){switch(n){case"mortar":return"blast";case"fire":return"ember";case"bolt":case"arrow":return"stick";case"cleave":return"heavy";case"blade":return"steel";case"vial":case"ice":return"glass";case"shock":return"crackle";case"spell":return"aura";default:return"hit"}}function Vb(n){return zb[n.card]||"aura"}function qm(n,t){return n?.leader?vd[n.i]:n?.tower?$m[n.i]:n?Wm[n.i]:vd[t]}var Hb={movement:["veil"],swish:["blade","cleave"],launch:["arrow","bolt","mortar","fire","vial","spell","shock","ice","ray"],contact:["hit","edge","steel","heavy","stick","glass","ember","crackle"],magic:["aura","heal","shield","chime"],power:["blast","thunder","shatter","roots"],down:["fall"]},gd=Object.fromEntries(Object.entries(Hb).flatMap(([n,t])=>t.map(e=>[e,n]))),Gb={movement:.32,swish:.2,launch:.15,contact:.12,magic:.32,power:.31,down:.38},Wb={blade:.41,cleave:.49,arrow:.64,bolt:.58,mortar:.64,fire:.5,shock:.48,ice:.43,vial:.5,spell:.49,hit:.51,edge:.49,steel:.47,heavy:.57,stick:.48,shield:.55,shatter:.48,blast:.58,thunder:.54,aura:.46,heal:.38,veil:.46,fall:.51,glass:.54,ember:.54,crackle:.49,ray:.44,roots:.62,chime:.53},Kc=class{constructor(t){this.emit=t,this.reset()}reset(){this.last={},this.budget=3,this.time=-1,this.cycle=0}perform(t,e){if(!t.length||(this.budget=Math.min(3,this.budget+(e-this.time)*7),this.time=e,this.budget<1))return;let i=[];for(let r of t){if(r.delay>.16)continue;let o,a;switch(r.type){case"jump":o="veil",a=4;break;case"slash":o=Jc(r),a=3;break;case"shot":o=Jc(r),a=o==="mortar"?7:5;break;case"cast":o=Vb(r),a=6;break;case"heal":o="heal",a=r.amount>=45?5:1;break;case"shield":o="shield",a=5;break;case"death":o=r.card===16||r.card===-2?"shatter":"fall",a=8;break;case"hit":{o=r.contact||"hit";let l=this.cycle++;o==="steel"&&l%3===1&&(o="edge"),o==="heavy"&&l%3===2&&(o="hit"),o==="blast"&&e-(this.last.blast??-2)<.91&&(o="ember"),a=(gd[o]==="power"?7:r.contact?4:1)+Math.min(1.5,(r.amount||0)/180);break}default:continue}gd[o]&&i.push({sound:o,priority:a,x:r.x})}i.sort((r,o)=>o.priority-r.priority);let s=0;for(let{sound:r,priority:o,x:a}of i){let l=gd[r],c=r==="heal"?1.08:r==="shield"?.53:.24;if(e-(this.last[l]??-10)<Gb[l]||e-(this.last[r]??-10)<c||e-(this.last.any??-10)<.046&&s===0&&o<6)continue;if(this.budget<1||s>=2)break;if(this.budget<1.48&&o<4)continue;let h=(s?.75:o<2?.56:1)*.62;this.emit(r,Wb[r]*h,(a-2)*.215,o)&&(this.last[l]=this.last[r]=this.last.any=e,this.budget-=1,s++)}}};var xd=new WeakMap,Jm=(n,t,e)=>Math.max(t,Math.min(n,e)),$b=n=>[7,8,13,22].includes(n.card)||n.building===1;function Ym(n){return!n||n.type!=="shot"||n.tx==null?0:n.building===2||n.card===11||n.card===23?.038:Jm(.042*Math.hypot(n.tx-n.x,n.ty-n.y)+($b(n)?.096:.032),.078,.293)}var Zm=new Set([5,6,9,10,15,16,19,21,22,25,26,27]);function Xb(n){let t=new Map,e=new Map,i=[],s=n.map(()=>({clips:[],trails:[]}));for(let{fx:r,units:o,t:a}of n){let l=new Map;for(let h of r){if(h.type!=="shot"&&h.type!=="slash"&&h.type!=="cast")continue;let u=o.find(d=>d.uid===h.uid);!u||h.type==="cast"&&u.action!=="cast"||(l.has(u)||l.set(u,[]),l.get(u).push(h))}for(let[h,u]of l){let d=t.get(h.uid)||[],f=d.at(-1),x=u.find(S=>S.tx!=null);if(!x&&f?.cast&&a-f.impact<.29)continue;let _=h.action==="cast",m=o.find(S=>S.uid===h.target),p=Math.min(Ym(x),.59*(a-(f?.impact??0))),b=(_?.294:Zm.has(h.card)?.254:.189)+(x?.type==="shot"?.045:0),M=a-p,T=Math.max(0,M-b,(f?.release??-.11)+.093,a-.46);if(T>=M-.032)continue;f&&(f.to=Math.min(f.to,T));let P={uid:h.uid,from:T,release:M,impact:a,to:M+(_?.417:Zm.has(h.card)?.349:.268),aimX:x?.tx??m?.x,aimY:x?.ty??m?.y,cast:_,flip:d.length%2?-1:1,flight:p};for(let S of u)e.set(S,P);d.push(P),t.set(h.uid,d)}let c=new Map;for(let h of r){let u=e.get(h),d=h.type==="shot",f=h.type==="slash";(d||f)&&h.tx!=null&&c.set(h.tx+","+h.ty,Xm(Jc(h)));let x=h.type==="hit"?c.get(h.x+","+h.y):void 0,_=d?u?.flight??Math.min(a,Ym(h)):f?.071:0,m=Math.max(0,a-_);i.push({...h,start:m,span:_,flip:u?.flip??1,...x?{contact:x}:{}})}}for(let r of t.values())for(let o of r)for(let a=Math.floor(o.from*10);a<s.length&&a<=Math.floor(o.to*10);a++)s[a].clips.push(o);for(let r of i)s[Math.min(s.length-1,Math.floor(r.start*10))].trails.push(r);for(let r of s)r.trails.sort((o,a)=>o.start-a.start);return s}function Km(n,t,e,i=!1){xd.has(n)||xd.set(n,Xb(n));let s=xd.get(n),r=Jm(Math.floor(t*10),0,s.length-1),o=new Map,a=[];for(let l of s[r].clips){if(t<l.from||t>=l.to)continue;let c=l.aimX!=null&&l.aimY!=null;o.set(l.uid,{age:t-l.from,contact:l.release-l.from,duration:l.to-l.from,cast:l.cast,flip:l.flip,aimX:c&&i?4-l.aimX:l.aimX,aimY:c&&i?7-l.aimY:l.aimY})}for(let l=Math.max(r-4,0,Math.floor(e*10));l<=r;l++)for(let c of s[l].trails)c.start>e&&c.start<=t&&a.push({...c,delay:t-c.start});return{actions:o,events:a}}var{min:qb,max:yd,sin:Ma,cos:_d,PI:wd}=Math,Yb=2*wd,vs=new we,Ge=new G,bd=new G,Zb={troop1:{card:1},hero0:{card:1},enemy3:{card:4},troop3:{card:8,arc:.28},boss5:{card:14},enemy12:{card:13,arc:.41},tower1_1:{building:1,arc:.469},tower3_1:{building:3}},Jb={hero0:6478586,hero1:5434106,hero2:16756279,hero3:7339995,hero4:16767857,hero5:16740647,troop0:9432063,troop1:6291376,troop2:12687103,troop3:10092374,troop4:16768911,enemy7:16776332,enemy8:9038591,enemy10:15162879,enemy11:11141004,golem:6619096,boss0:11987813,boss1:8384511,boss4:16768597,boss5:9100543,boss6:5569747,boss8:16747208,boss9:7196415,boss10:7667662,wardstone:4190207,tower5_3:11557886,tower3_1:6815682,reikorn:4259028},Md={transparent:!0,blending:on,depthWrite:!1,side:Te};function Kb(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,"#fff"],[.047,"#fff9"],[.137,"#fff6"],[.36,"#fff2"],[1,"#fff0"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,128,128),t.translate(64,64);for(let i=0;i<4;i++)t.rotate(wd/2),t.fillStyle="#fffb",t.beginPath(),t.moveTo(-2,0),t.lineTo(0,i%2?34:53),t.lineTo(2,0),t.fill();return new pn(n)}function jb(){let n=new Se,t=[],e=new he(new Float32Array(16*3*3),3).setUsage(ui),i=[];for(let o=0;o<16;o++)for(let a=0;a<3;a++){let l=o*3+a;i.push(o/15,a/2),a<2&&o<15&&t.push(l,l+1,l+3,l+1,l+4,l+3)}n.setAttribute("position",e),n.setIndex(t),n.setAttribute("uv",new se(i,2));let s=new Le({...Md,uniforms:{shade:{value:new Vt},alpha:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 shade;uniform float alpha;
 void main(){
   float d=1.-v.y;
   float hot=exp(-92.*abs(d-.037));
   float a=pow(v.x,.81)*v.y*v.y*alpha;
   gl_FragColor=vec4(shade+vec3(.86,.95,1.)*hot,a*(.55+hot));
   #include <colorspace_fragment>
 }`});s.forceSinglePass=!0;let r=new ie(n,s);return r.frustumCulled=!1,r.renderOrder=9,r}var jm={hero2:.965,hero5:.536,hero1:.73,hero3:.72,troop0:.96,troop2:.73,troop4:.73,troop3:.161,enemy0:.481,enemy1:.481,enemy2:.957,enemy4:.72,enemy9:.47,enemy11:.72,enemy13:.936,boss10:.421};function Qb(n,t,e){let i=t.blade||(e?t.handL:t.handR),s=Math.abs(t.armR.userData.rest.x)/.245;Ge.set(0,jm[n.name]*s,0),bd.set(0,.15*s,0),i.localToWorld(Ge),i.localToWorld(bd)}var jc=class{constructor(t){this.base=new Mn,this.tex=Kb(),this.spark=new ar(new Us({...Md,map:this.tex})),this.spark.renderOrder=12,this.base.add(this.spark),this.strip=jb(),this.base.add(this.strip),this.debris=new Ve(new li(1),new an(Md),28),this.debris.frustumCulled=!1,this.debris.renderOrder=10,this.base.add(this.debris),this.ordnance=new _a(this.base),this.muzzle=new G,this.charge=new po(16760661,0,2.4,1.6),t.add(this.base,this.charge),this.samples=Array.from({length:16},()=>({end:new G,start:new G})),this.base.visible=!1,this.length=0}reset(t){this.length=0,this.tint=Jb[t]||16749878,this.strip.material.uniforms.shade.value.setHex(this.tint),this.spark.material.color.setHex(this.tint),this.charge.color.setHex(this.tint),this.debris.material.color.setHex(this.tint)}flight(t,e,i,s){let r=this.ordnance;if(r.start(),s&&e&&e.age>=e.contact&&i<.646){this.fired!==e&&(this.fired=e,this.muzzle.copy(Ge),this.yaw=t.rotation.y);let{x:o,y:a,z:l}=this.muzzle,c=Ma(this.yaw),h=_d(this.yaw),u=i/.646,d=u*2.85,f=s.arc||.055,x=Math.max(.15,a-.32),_=a+4*f*u*(1-u)-x*u*u,m=(1-wo.smoothstep(u,.74,1))*(s.card===1||s.card===4?1.27:1.04);r.put({...s,displayScale:m,seed:.3},o+c*d,_,l+h*d,c,(4*f*(1-2*u)-2*x*u)/2.85,h,u)}r.finish()}draw(t,e,i,s){let{base:r,spark:o,strip:a,debris:l,charge:c}=this;if(c.intensity=0,r.visible=!s,s)return;let h=qc(t),u=!!jm[t.name],{age:d=0,contact:f=1,duration:x=2,flip:_=1}=i||{},m=d/f,p=yd(0,(d-f)/(x-f)),b=Ma(wd*Math.sqrt(p)),M=yd(0,1-Math.abs(1-m)*2.34),T=M**2,P=t.userData.height,S=t.name,E=h.body?.userData.rest.y/.7;if(u)Qb(t,h,t.name==="enemy1"&&_<0);else if(h.barrel)Ge.set(-.361*E,1.086*E,-.106*E),h.barrel.localToWorld(Ge);else if(S==="tower1_1"||S==="tower3_1")Ge.set(0,E*(S==="tower1_1"?1.056:.421),E*(S==="tower1_1"?.477:.88)),h.head.localToWorld(Ge);else if(h.fistR){let y=_<0&&S!=="boss7"?h.fistL:h.fistR;Ge.set(0,-.394*E,.394*E),y.localToWorld(Ge)}else if(h.jaw||S==="boss3"||S==="boss5")Ge.set(0,S==="boss5"?.195*E:0,(S==="boss3"?1.094:S==="boss5"?.791:.57)*E),h.head.localToWorld(Ge);else if(S==="boss2"||S==="boss8"||S==="boss6"){let y=S==="boss2"?_<0?h.clawR:h.clawL:h.armR;S==="boss2"&&Ge.set((_===1?-.204:.204)*E,.463*E,.117*E),S==="boss8"&&Ge.set(-.476*E,.6*E,.309*E),S==="boss6"&&Ge.set(-.568*E,.455*E,.56*E),y.localToWorld(Ge)}else{let y=h.handL||h.spindle||h.head||h.body;Ge.set(0,0,0),y.localToWorld(Ge),h.handL||(Ge.y=P*.693)}this.flight(t,i,p,Zb[S]);let A=u&&["hero1","hero2","hero3","troop0","troop2","troop4","enemy4","enemy11"].includes(t.name);if(o.visible=!!i||A,o.position.copy(Ge),o.position.z+=.046,o.scale.setScalar(.235+.076*Ma(e*3.31)+.831*T),o.material.opacity=A?.31+.26*Ma(e*2.71)**6+T:M,o.material.rotation=.215*e,c.position.copy(Ge),c.position.z+=.169,c.intensity=T*.345+(A?.019:0),a.visible=!!i&&u&&m>.34&&p<.41,a.visible){(this.last!==i||this.length&&Math.abs(d-this.samples[0].when)>.115)&&(this.length=0),this.last=i;let y=this.samples,v=y.pop();for(y.unshift(v),v.end.copy(Ge),v.start.copy(bd),v.when=d,this.length=Math.min(16,this.length+1);this.length>1&&d-y[this.length-1].when>.15;)this.length--;let w=a.geometry.attributes.position;for(let U=0;U<16;U++){let D=y[Math.min(U,this.length-1)],k=(15-U)*3;w.setXYZ(k,D.start.x,D.start.y,D.start.z),vs.position.lerpVectors(D.start,D.end,.68),w.setXYZ(k+1,vs.position.x,vs.position.y,vs.position.z),w.setXYZ(k+2,D.end.x,D.end.y,D.end.z)}a.material.uniforms.alpha.value=yd(0,1-p*2.44)*qb(1,(m-.34)*2);let C=a.geometry.attributes.uv;for(let U=0;U<16;U++){let D=U>=this.length-1?0:Math.max(0,1-(d-y[U].when)/.15);for(let k=0;k<3;k++)C.setX((15-U)*3+k,D)}C.needsUpdate=!0,w.needsUpdate=!0}else this.length=0;if(l.visible=b>.01,l.visible){l.material.opacity=(1-p)**1.54;for(let y=0;y<l.count;y++){let v=y*Yb*.382+_*p,w=.369+(.76+.103*(y%4))*Math.sqrt(p);vs.position.set(w*_d(v),.04+b*(.26+.188*(y%6)),w*Ma(v));let C=.009+.003*(y%5);vs.scale.set(C,.027+b*.06,C),vs.rotation.set(-p*1.72*Ma(v),v,-b*.74*_d(v)),vs.updateMatrix(),l.setMatrixAt(y,vs.matrix)}l.instanceMatrix.needsUpdate=!0}}};var Co=Math.PI*2;function tM(){let n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d");t.translate(512,512);let e=(o,a,l)=>{t.beginPath(),t.arc(0,0,o,0,Co),t.strokeStyle=l,t.lineWidth=a,t.stroke()},i=(o,a,l=0)=>{t.beginPath();for(let[c,h]of o)t.lineTo(c,h);t.closePath(),l?(t.strokeStyle=a,t.lineWidth=l,t.stroke()):(t.fillStyle=a,t.fill())},s=t.createRadialGradient(0,0,10,0,0,512);["#091931","#19344a","#246473","#11283d","#041521"].forEach((o,a)=>s.addColorStop([0,.58,.8,.86,1][a],o)),t.fillStyle=s,t.fillRect(-512,-512,1024,1024);for(let[o,a,l]of[[497,9,"#ffd994"],[472,3,"#b78140"],[411,4,"#b47a39"],[401,4,"#81feed"],[374,3,"#69b2bd"],[351,2,"#95baa5"],[236,4,"#31516a"]])e(o,a,l);for(let o=0;o<64;o++)t.rotate(Co/64),i([[-2,-483],[2,-483],[2,-477],[-2,-477]],"#fff1c0"),!(o%2)&&(o%8?(i([[0,-466],[14,-442],[0,-421],[-14,-442]],o%4?"#c6a775":"#fdd891",4),i([[0,-453],[6,-442],[0,-431],[-6,-442]],o%4?"#ffc556":"#8cfff0")):(i([[0,-482],[28,-438],[0,-364],[-28,-438]],"#f4c26a"),i([[0,-470],[19,-438],[0,-390],[-19,-438]],"#131f2a"),i([[0,-459],[11,-438],[0,-415],[-11,-438]],"#8cfff0"),i([[0,-346],[50,-219],[0,-260],[-50,-219]],"#5da8a2",4)),o%4||i([[0,-331],[36,-225],[0,-179],[-36,-225]],"#3a7a86",3));let r=new pn(n);return r.colorSpace=Ye,r.anisotropy=4,r}function eM(){let n=[[.765,-.236,2504519],[.94,-.188,8933667],[.967,-.176,16766599],[.973,-.154,10052412],[.97,-.142,1189174],[.976,-.12,727856],[.975,-.077,2443866],[.971,-.065,14850114],[.997,-.053,16040817],[1,-.041,15117661],[.988,-.024,10248494],[.987,-.011,16768658],[.952,.006,13079895],[.919,.011,7553825],[.902,0,1585728]],t=[],e=[],i=[];for(let r=1;r<n.length;r++){let[o,a,l]=n[r],[c,h]=n[r-1],u=new Vt(l);for(let d=0;d<48;d++){let f=d*Co/48,x=(d+1)*Co/48,_=t.length/3;for(let[m,p,b]of[[f,c,h],[x,c,h],[x,o,a],[f,o,a]]){t.push(Math.sin(m)*p,b,Math.cos(m)*p);let M=.95+.064*Math.cos(d*1.72);e.push(u.r*M,u.g*M,u.b*M)}i.push(_,_+1,_+3,_+1,_+2,_+3)}}let s=new Se;return s.setAttribute("position",new se(t,3)),s.setAttribute("color",new se(e,3)),s.setIndex(i),s.computeVertexNormals(),new ie(s,new ke({vertexColors:!0,metalness:.22,roughness:.4}))}function nM(n){n.add(eM());let t=new ie(new or(.914,80),new ke({map:tM(),roughness:.74,metalness:.14,emissive:137252}));t.position.y=.004,t.rotation.x=-Math.PI*.5,t.receiveShadow=!0,n.add(t);let e=new ie(new uo(.971,.006,4,64),new an({color:6810623}));e.rotation.x=Math.PI*.5,e.position.y=-.121,n.add(e);let i=new we,s=new Ve(new li(1),new ke({metalness:.19,roughness:.45}),48);for(let a=0;a<24;a++){let l=a*Co/24;i.position.set(.975*Math.sin(l),-.104,.975*Math.cos(l)),i.rotation.y=l,i.scale.set(a%3?.025:.074,a%3?.046:.095,.043),i.updateMatrix(),s.setMatrixAt(a,i.matrix),s.setColorAt(a,new Vt(a%3?14924656:16759113)),i.position.multiplyScalar(1.036),i.scale.multiplyScalar(a%3?.55:.62),i.updateMatrix(),s.setMatrixAt(24+a,i.matrix),s.setColorAt(24+a,new Vt(a%3?9685491:3727857))}n.add(s);let r=new Ve(new li(1),new an({transparent:!0,blending:on,depthWrite:!1}),56);for(let a=0;a<r.count;a++)r.setColorAt(a,new Vt(a%4===0?16767614:10154751));r.frustumCulled=!1,n.add(r);let o=new ie(new Bi(1.03,.89,.82,48,1,!0),new Le({side:Te,blending:on,transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`varying vec2 v;
     void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v;uniform float time;
     void main(){
       float z=6.283185*v.x;
       float a=.68+.35*cos(10.*z+time+v.y*2.)+.15*cos(48.*z-time*1.1+v.y);
       a*=pow(1.-v.y,4.3)*.61;
       gl_FragColor=vec4(.08,.67,.86,a);
     }`}));return o.material.forceSinglePass=!0,o.position.y=.408,n.add(o),(a,l)=>{if(o.visible=r.visible=!l,!l){t.rotation.z=a*.046,o.material.uniforms.time.value=a;for(let c=0;c<r.count;c++){let h=(a*.27+c*.1387)%1,u=a*.25+c*2.398,d=.74+.14*Math.cos(c*3.73)+.136*Math.sin(u+h*4.3);i.position.set(d*Math.sin(u),.026+h*(.33+c%5*.21),d*Math.cos(u));let f=(.006+c%6*.0016)*Math.sin(h*Math.PI);i.scale.set(f,f*2.37,f),i.rotation.y=u,i.updateMatrix(),r.setMatrixAt(c,i.matrix)}r.instanceMatrix.needsUpdate=!0}}}var Qc=class{constructor(t,e){this.canvas=t,this.models=e,this.cache={};let i=this.renderer=new xa({canvas:t,alpha:!0,antialias:!0});i.shadowMap.enabled=!0,i.shadowMap.type=da;let s=this.scene=new Ds;this.cam=new hs(-1,1,1,-1,.1,45),this.cam.position.set(0,2.4,7),this.cam.lookAt(0,.82,0);let r=new Oi(16772046,2.68),o=new Oi(16764544,4.3);r.position.set(-2.2,4,3),o.position.set(1,2,-3.3),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-2,right:2,top:2,bottom:-2}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.007;let a=new Oi(7593983,1.55);a.position.set(-2.5,.45,-1),s.add(r,o,a,new ur(14347007,9817831,1.33)),this.stage=nM(s),this.relic=new jc(s),this.clock={value:0},this.enamel=Rm(this.clock),this.spin=0,this.travel=0,this.march=0,this.zoom=0,t.addEventListener("pointerdown",l=>{t.setPointerCapture(l.pointerId),this.prev=l.clientX,this.drag=0}),t.addEventListener("pointermove",l=>{if(t.hasPointerCapture(l.pointerId)){let c=l.clientX-this.prev;this.spin+=c*.013,this.drag+=Math.abs(c),this.prev=l.clientX}}),t.addEventListener("pointerup",l=>{t.hasPointerCapture(l.pointerId)&&this.drag<7&&this.perform()})}perform(t=!1){this.flip=this.flip===1?-1:1,this.attack={age:0,contact:t?.63:.54,duration:t?1.38:1.21,cast:t,flip:this.flip}}setZoom(t){this.zoomed=!!t,t||(this.zoom=0)}change(t){if(t===this.hero?.name)return;this.hero&&this.scene.remove(this.hero);let e=this.cache[t];if(!e){e=this.models[t].clone(),e.position.set(0,0,0),e.scale.setScalar(1);let i=new kn().setFromObject(e).getSize(new G);e.userData.scale=Math.min(1.88/i.y,2.1/Math.max(i.x,i.z)),e.scale.setScalar(e.userData.scale),e.userData.height=i.y*e.userData.scale,e.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.material=this.enamel)}),this.cache[t]=e}this.spin=0,this.scene.add(e),this.hero=e,this.arrival=.48,this.attack=null,this.flip=-1,this.march=0,this.relic.reset(t)}draw(t,e,i=!1,s="auto"){this.quality!==s&&(this.quality=s,this.w=0),i&&(t=.7,this.arrival=0);let{clientWidth:r,clientHeight:o}=this.canvas;if(!r||!o||!this.hero)return;if(this.w!==r||this.h!==o){this.w=r,this.h=o,this.renderer.setPixelRatio(Math.min(s==="low"?1:s==="high"?2.5:2,Math.max(1.33,devicePixelRatio))),this.renderer.setSize(r,o,!1);let h=Math.max(2.62,2.38*o/r);Object.assign(this.cam,{left:-h*r/o/2,right:h*r/o/2,top:h/2,bottom:-h/2}),this.cam.updateProjectionMatrix()}if(this.arrival=Math.max(0,this.arrival-e),this.stage(t,i),this.clock.value=t,this.hero.rotation.y=this.spin-.32+.087*Math.sin(t*.72)-this.arrival**2*1.72,this.attack){let h=this.attack,u=h.age;h.age+=e,u<h.contact&&h.age>=h.contact&&this.onContact?.(),h.age>=h.duration&&(this.attack=null)}let a=this.attack;this.zoom+=((this.zoomed?1:0)-this.zoom)*(1-Math.exp(-e*13));let l=this.zoom;this.cam.zoom=(1+.61*l)/(1+(a?.105*Math.sin(Math.PI*a.age/a.duration)**2:0));let c=.82+l*(.691*this.hero.userData.height-.82);this.cam.position.y=c+1.58,this.cam.lookAt(0,c,0),this.cam.updateProjectionMatrix(),this.march+=((this.running?1:0)-this.march)*(1-Math.exp(-e*12)),this.travel+=e*this.march*.955,Yc(this.hero,{level:this.level||1,showcase:!0,calm:i,attack:a,speed:this.march,distance:this.travel},t,e),this.relic.draw(this.hero,t,a,i||this.portrait),this.renderer.render(this.scene,this.cam)}};var Sd=n=>[n%5,Math.floor(n/5)];function iM(n,t,e){let i=n.bg,s=Math.min(1.75,devicePixelRatio||1);i.width=Math.ceil(s*t),i.height=Math.ceil(s*e);let r=i.getContext("2d");r.scale(s,s);let o=n.w,a=n.cx,l=n.cy,c=r.createRadialGradient(a,l,.3*o,a,l,4.8*o);c.addColorStop(0,"#213b52"),c.addColorStop(.78,"#0b2236"),c.addColorStop(1,"#04101f"),r.fillStyle=c,r.fillRect(0,0,t,e);for(let h=0;h<40;h++){let{x:u,y:d}=n.coord(...Sd(h));r.save(),r.translate(u,d),r.scale(o,o);let f=(_,m)=>{r.beginPath();for(let p=0;p<6;p++){let b=p*Math.PI/3;r.lineTo(Math.sin(b)*_,Math.cos(b)*_)}r.closePath(),r.fillStyle=m,r.fill()};f(.563,h<20?"#96715f":"#348989");let x=r.createLinearGradient(-.25,-.5,.33,.51);x.addColorStop(0,h<20?"#675872":"#336579"),x.addColorStop(1,h<20?"#3d455d":"#174158"),f(.54,x),r.strokeStyle="#d3ecff1e",r.lineWidth=.013,r.stroke(),r.restore()}r.translate(a,l),r.scale(o,o),r.strokeStyle="#efc7865e",r.lineWidth=.014;for(let h of[.7,1.31,1.44,2.42])r.beginPath(),r.arc(0,0,h,0,Math.PI*2),r.stroke();for(let h=0;h<40;h++)r.rotate(Math.PI/20),r.beginPath(),r.moveTo(0,1.35),r.lineTo(0,h%5?1.39:1.45),r.stroke(),h%5===0&&(r.beginPath(),r.moveTo(0,.15),r.lineTo(-.21,.4),r.lineTo(0,1.14),r.lineTo(.21,.4),r.closePath(),r.stroke(),r.fillStyle="#efc78618",r.fill())}var th=class{constructor(t){this.root=t,this.nodes=new Map,this.bg=document.createElement("canvas"),t.append(this.bg),this.tiles=Array.from({length:40},(e,i)=>{let s=document.createElement("i");return t.append(s),s})}coord(t,e){let i=e%2;return{x:this.cx+this.w*(t-2.25+.5*(1-Math.abs(i-1))),y:this.cy+this.w*.866*(e-3.5)}}project(t){let{x:e,y:i}=this.coord(...Sd(t));return{x:this.left+e,y:this.top+i}}hitUnit(t,e){for(let[i,s]of this.nodes){let r=s.getBoundingClientRect();if(t>=r.left&&e>=r.top&&t<=r.right&&e<=r.bottom)return i}}pick(t,e){let i=this.w*.57,s=-1;for(let r=0;r<40;r++){let{x:o,y:a}=this.project(r),l=Math.hypot(o-t,a-e);l<i&&(i=l,s=r)}return s}render({units:t,fx:e,selected:i,hover:s,tile:r,mark:o,phase:a}){let{width:l,height:c,left:h,top:u}=this.root.getBoundingClientRect();if(!(l&&c))return;let d=this.cx!==l/2||this.cy!==c/2;this.left=h,this.top=u,this.cx=l/2,this.cy=c/2,this.w=Math.min(l/5.86,c/7.56);let f=(b,{x:M,y:T})=>{b.style.transform="translate("+M+"px,"+T+"px) translate(-50%,-50%)"};d&&(this.root.style.setProperty("--sz",this.w+"px"),iM(this,l,c),this.tiles.forEach((b,M)=>f(b,this.coord(...Sd(M)))));let x=[s,i,r,o].join(":");if(this.outline!==x&&(this.outline=x,this.tiles.forEach((b,M)=>b.className=s===M||i===M?"hot":M===o?"marked":M===r?"magic":"")),a==="deploy"&&this.preview===t&&!d)return;this.preview=a==="deploy"?t:null;let _=new Set;for(let b of t){_.add(b.uid);let M=this.nodes.get(b.uid);M||(M=document.createElement("div"),M.innerHTML="<span></span><i></i><b></b>",this.nodes.set(b.uid,M),this.root.append(M));let T=[b.model,b.side,b.hp,b.max,b.action,b.star,b.gear,b.shield,b.blocks,b.stun,a].join(":");M._paint!==T&&(M._paint=T,M.className="pawn p-"+b.model+(b.side?" rival":"")+(b.action==="dead"?" dead":"")+(b.shield>0||b.blocks?" guarded":"")+(b.stun?" stunned":""),M.style.opacity=b.side&&a==="deploy"?.83:b.action==="dead"?0:1,M.dataset.pose=b.action||"idle",M.children[1].style.transform="scaleX("+Math.max(0,b.hp/b.max)+")",M.children[2].textContent="★".repeat(b.star||1)+(b.gear!=null?" ◆":"")),(d||b.x!==M._x||b.y!==M._y)&&(M._x=b.x,M._y=b.y,f(M,this.coord(b.x,b.y)))}for(let[b,M]of this.nodes)_.has(b)||(M.remove(),this.nodes.delete(b));let m=0,p=document.body.classList.contains("calm");for(let b of e){if(p||m>=15||!["heal","hit","shield","shot","cast","death","slash"].includes(b.type))continue;let M=document.createElement("em");m++;let T=this.coord(b.x,b.y),P=this.coord(b.tx??b.x,b.ty??b.y),S=b.type==="shot"||b.type==="slash",E=b.type==="cast";M.style.color=b.type==="heal"?"#8effbf":b.type==="shield"?"#88e7ff":"#ffdd96",M.textContent=b.amount?(b.type==="heal"?"+":"")+Math.round(b.amount):b.type==="slash"?"☄":S?"✦":b.type==="death"?"✧":"✷",M.style.fontSize=Math.min(20,Math.max(12,this.w*.235))+"px",this.root.append(M);let A=b.amount?(m%3-1)*this.w*.16:0,y=(v,w,C)=>"translate("+(v+A)+"px,"+w+"px) translate(-50%,-50%) scale("+C+")";M.animate([{transform:y(T.x,T.y-4,1),opacity:1},{transform:y(P.x,P.y-(b.amount?this.w*.74:0),E?3:1),opacity:0}],{duration:S?216:610,easing:"ease-out"}).onfinish=()=>M.remove()}}};var Rr=n=>Math.max(0,Math.min(1,Number(n)||0));async function eh(n){let t=await fetch(n,{signal:globalThis.AbortSignal?.timeout?.(16e3)});if(!t.ok)throw Error("audio unavailable");return t.arrayBuffer()}function xs(n,t,e,i=.035){let s=n.currentTime,r=t.gain;if(r.cancelAndHoldAtTime)r.cancelAndHoldAtTime(s);else{let o=r.value;r.cancelScheduledValues(s),r.setValueAtTime(o,s)}r.setTargetAtTime(e,s,i)}function nh(){let n=new Audio;return n.preload="none",n.setAttribute("playsinline",""),n}var Vs="northern",Td=PACK.songs,sM={skirmish:[0,12.8,38.4,25.6,51.2],finale:[0,12,24,36]},Ro=class{constructor(t,e,i){this.ctx=t,this.out=e,this.song=i,this.scene=Vs,this.volume=0,this.position=0,this.entry=0,this.count={skirmish:0,finale:0},this.active=!1,this.warmKey=null,this.memory=null,this.pending=new Map,this.failed={},this.local={},this.seek=0,t&&(this.stream=t.createGain(),this.stream.gain.value=0,t.createMediaElementSource(i).connect(this.stream).connect(e)),i.loop=!0,i.addEventListener("loadedmetadata",()=>{if(this.seek&&i.duration>this.seek)try{i.currentTime=this.seek}catch{}this.seek=0}),i.addEventListener("error",()=>this.recover()),i.addEventListener("waiting",()=>{clearTimeout(this.waiting),this.waiting=setTimeout(()=>{i.readyState<2&&!i.paused&&this.recover()},8500)}),i.addEventListener("playing",()=>clearTimeout(this.waiting))}async recover(){let t=this.streamKey;if(!(!this.active||!t||this.recovering||this.local[t]||Date.now()<(this.retryAt||0))){this.recovering=!0;try{let e=await eh(Td[t]);this.local[t]=URL.createObjectURL(new Blob([e],{type:"audio/mpeg"})),this.streamKey===t&&(this.streamKey=null,this.refresh())}catch{this.retryAt=Date.now()+5e3}finally{this.recovering=!1}}}async warm(t){if(!t||t===Vs||!this.ctx||!this.active||this.memory?.key===t||this.pending.has(t)||Date.now()<(this.failed[t]||0))return;let e=eh(Td[t]).then(i=>this.ctx.decodeAudioData(i));this.pending.set(t,e);try{let i=await e;(this.scene===t||this.warmKey===t)&&(this.memory={key:t,buffer:i}),delete this.failed[t]}catch{this.failed[t]=Date.now()+15e3}finally{this.pending.delete(t),this.scene===t&&this.active&&this.refresh()}}change(t,e,i){if(this.scene!==t||this.entry!==i){this.scene=t,this.entry=i;let s=sM[t];this.position=s?s[this.count[t]++%s.length]:0,this.began=this.ctx?.currentTime??0}this.warmKey=e,this.refresh()}level(t){this.volume=t,this.ctx?xs(this.ctx,this.out,t,t?.049:.014):this.streamKey&&(this.song.volume=Rr(t)),t||(clearTimeout(this.cut),this.cut=setTimeout(()=>{this.volume||this.pause()},100))}resume(){!this.volume||document.hidden||(clearTimeout(this.cut),this.active?this.streamKey===this.scene&&!this.voice&&this.song.paused&&this.open(this.scene):(this.active=!0,this.began=this.ctx?.currentTime??0,this.refresh()))}pause(){this.active=!1,clearTimeout(this.stopStream),clearTimeout(this.waiting),this.song.pause(),this.voice&&(this.position=this.where(),this.stopVoice(!0))}where(){return this.position+Math.max(0,(this.ctx?.currentTime??0)-this.began)}open(t){let e=this.song;if(this.streamKey!==t&&(this.streamKey===Vs&&(this.campAt=e.currentTime||0),this.streamKey=t,this.seek=t===Vs?this.campAt||0:this.position,e.src=this.local[t]||Td[t]),e.error){this.recover();return}e.paused&&e.play()?.catch(i=>{i.name==="NotSupportedError"&&t===this.streamKey&&this.recover()})}stopVoice(t=!1){let e=this.voice;e&&(this.voice=null,t||xs(this.ctx,e.gain,0,.052),e.source.stop(this.ctx.currentTime+(t?0:.32)))}refresh(){if(!this.active||!this.volume||document.hidden)return;let t=this.ctx,e=this.song,i=this.scene,s=i!==Vs?i:this.warmKey;if((!s||s!==this.memory?.key)&&(this.memory=null),this.warm(s),!t){e.volume=Rr(this.volume),this.open(i);return}if(this.voice?.key===i&&this.voice.entry===this.entry)return;if(clearTimeout(this.stopStream),this.stopVoice(),!(i!==Vs&&this.memory?.key===i)){let u=i!==Vs&&this.pending.has(i);this.open(u?Vs:i),xs(t,this.stream,u?.53:1,u?.046:.105);return}xs(t,this.stream,0,.037),this.stopStream=setTimeout(()=>{this.voice&&e.pause()},250);let o=t.createBufferSource(),a=t.createGain(),l=this.voice={source:o,gain:a,key:i,entry:this.entry};o.buffer=this.memory.buffer,o.loop=!0,a.gain.value=0,o.connect(a).connect(this.out),o.onended=()=>{o.disconnect(),a.disconnect(),this.voice===l&&(this.voice=null)};let c=this.where()-this.position,h=this.position+(c>.2?c:0);o.start(t.currentTime,h%o.buffer.duration),this.position=h,this.began=t.currentTime,xs(t,a,1,.009)}};var rM="northern",Qm={click:["click",.49],move:["piece",.74],build:["buy",.73],sell:["sell",.64],equip:["equip",.72],ready:["ready",.64],wave:["launch",.63],tick:["tick",.54],learn:["learn",.54],pair:["merge",.74],clear:["roundWin",.66],leak:["roundLoss",.73]},t0=new Set(["pair","clear","leak","wave"]),Ad=(n,t)=>{let e=n.createGain();return e.gain.value=0,e.connect(t),e},ih=class{constructor(){this.last={},this.ctx=null,this.unlocked=!1,this.failedAt=0,this.music=this.sound=!0,this.musicVolume=24,this.sfxVolume=58,this.stage="menu",this.battle="skirmish",this.entry=0,this.preview="",this.voices=new Set,this.foley=new Kc((e,i,s,r)=>this.emit(e,i,s,r,!0));let t=()=>this.unlock();for(let e of["pointerdown","touchend","keydown"])document.addEventListener(e,t,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>this.visible()),window.addEventListener("pagehide",()=>this.hide()),window.addEventListener("pageshow",()=>this.visible())}get volume(){return this.music?Rr(this.musicVolume/100):0}get sfx(){return this.sound?Rr(this.sfxVolume/100):0}get time(){return this.ctx?.currentTime??performance.now()/1e3}hide(){this.deck?.pause(),this.stopClips(),this.ctx?.state==="running"&&this.ctx.suspend().catch(()=>{})}visible(){document.hidden?this.hide():this.unlocked&&this.unlock()}setup(){if(typeof Audio!="function")return;let t=window.AudioContext||window.webkitAudioContext,e=nh();if(t)try{let i=this.ctx=new t({latencyHint:"interactive"}),s=i.createDynamicsCompressor();s.threshold.value=-7,s.knee.value=7,s.ratio.value=10,s.attack.value=.003,s.release.value=.15,s.connect(i.destination),this.master=s,this.track=Ad(i,s),this.effects=Ad(i,s),this.stingers=Ad(i,s),this.deck=new Ro(i,this.track,e),i.onstatechange=()=>{if(i.state==="running"&&!document.hidden&&this.pending){let r=this.pending;this.pending=null,performance.now()-r.time<350&&this.play(r.kind)}}}catch{this.ctx?.close().catch(()=>{}),this.ctx=null,e=nh()}this.song=e,this.deck??=new Ro(null,null,e),this.update()}async loadCues(){this.loading=!0;try{let t=await eh(PACK.sfx);if(this.ctx)try{this.sheet=await this.ctx.decodeAudioData(t.slice(0))}catch{}if(!this.sheet){let e=this.sprite=nh();e.preload="auto",e.src=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"}))}if(this.pending&&this.sheet&&this.ctx?.state==="running"){let e=this.pending;this.pending=null,performance.now()-e.time<350&&this.play(e.kind)}}catch{this.failedAt=Date.now()}finally{this.loading=!1}}unlock(){this.unlocked=!0,!(document.hidden||!this.volume&&!this.sfx)&&(this.song||this.setup(),this.song&&((this.ctx?.state==="suspended"||this.ctx?.state==="interrupted")&&this.ctx.resume().catch(()=>{}),this.deck.resume(),(this.sfx||this.stage!=="menu")&&!this.sheet&&!this.sprite&&!this.loading&&(!this.failedAt||Date.now()>this.failedAt+5e3)&&this.loadCues()))}levels(){if(!this.deck)return;let t=this.volume,e=this.sfx,i=this.preview?.95:this.stage==="end"?.26:this.stage==="result"?.52:this.stage==="fight"?1.08:this.stage==="deploy"?.78:.84;this.deck.level(t*i),this.ctx&&(xs(this.ctx,this.effects,e,.013),xs(this.ctx,this.stingers,Rr(t*1.48),.012)),(!e||!t)&&this.stopClips(!e&&!t?null:t?"effects":"music")}apply(t){for(let e of["music","sound","musicVolume","sfxVolume"])this[e]=t[e];!this.volume&&this.preview&&this.audition(""),this.levels(),clearTimeout(this.off),this.unlocked&&(this.volume||this.sfx?this.unlock():this.off=setTimeout(()=>this.hide(),135))}phase(t,e=!1){this.stage=t,this.battle=e?"finale":"skirmish",t==="fight"?(this.entry++,this.foley.reset()):this.stopClips("combat"),(t==="menu"||t==="fight")&&this.stopClips("music"),this.update(),this.unlocked&&this.unlock()}audition(t){this.preview=this.volume&&Object.hasOwn(PACK.songs,t)?t:"",this.update()}update(){if(!this.deck)return;this.levels();let t=this.preview||(this.stage==="fight"?this.battle:rM),e=this.stage==="deploy"||this.stage==="result"?this.battle:null;this.deck.change(t,e,this.preview?-1:this.entry)}play(t){let e=t==="won"||t==="lost";if(document.hidden)return;if(e&&!this.volume)return this.play(t==="won"?"clear":"leak");if(!e&&!this.sfx)return;if(!(this.sheet||this.sprite)||this.sheet&&this.ctx?.state!=="running"){this.unlocked&&t!=="tick"&&(this.pending={kind:t,time:performance.now()});return}let[i,s]=e?[t,.84]:Qm[t]||Qm.click,r=this.time;r-(this.last[i]??-10)<(t0.has(t)?.26:.063)||this.emit(i,s,0,e?12:t0.has(t)?10:t==="click"?2:5,!1,e)&&(this.last[i]=r)}perform(t){this.sfx&&(this.sheet||this.sprite)&&!document.hidden&&!this.preview&&this.foley.perform(t,this.time)}pose(t,e){this.sfx&&!document.hidden&&this.emit(qm(t,e),.8,0,7)}stopClips(t=null){let e=i=>!t||t==="combat"&&i.combat||t==="music"&&i.musical||t==="effects"&&!i.musical;if(this.sprite&&this.spriteVoice&&e(this.spriteVoice)&&(clearTimeout(this.stopCue),this.sprite.pause(),this.spriteVoice=null),t||(this.pending=null),!!this.ctx)for(let i of this.voices)i.stopping||!e(i)||(i.stopping=!0,xs(this.ctx,i.gain,0,.009),i.src.stop(this.ctx.currentTime+.055))}emit(t,e,i=0,s=4,r=!1,o=!1){let a=PACK.cues[t];if(!a||!this.sheet&&!this.sprite||document.hidden)return!1;let[l,c]=a,h=this.time;if(this.sprite){let b=this.sprite;return b.readyState<1||this.spriteVoice&&h<this.spriteVoice.until&&s<this.spriteVoice.rank?!1:(clearTimeout(this.stopCue),this.spriteVoice={combat:r,musical:o,rank:s,until:h+(o?c:.12)},b.pause(),b.volume=Rr((o?this.volume*1.48:this.sfx)*e),b.currentTime=l,b.play()?.catch(()=>{}),this.stopCue=setTimeout(()=>{b.pause(),this.spriteVoice=null},c*1e3),!0)}let u=this.ctx;if(!u||u.state!=="running"||this.voices.size>=(r?9:14))return!1;let d=u.createBufferSource(),f=u.createGain();d.buffer=this.sheet;let x=o||["merge","roundWin","roundLoss","tick"].includes(t)?1:1+(Math.random()-.5)*(r?.135:.045);d.playbackRate.value=x,f.gain.value=e,d.connect(f);let _=o?this.stingers:this.effects,m;i&&u.createStereoPanner?(m=u.createStereoPanner(),m.pan.value=Math.min(.52,Math.max(-.52,i)),f.connect(m).connect(_)):f.connect(_);let p={src:d,gain:f,combat:r,musical:o};return this.voices.add(p),d.onended=()=>{this.voices.delete(p),d.disconnect(),f.disconnect(),m?.disconnect()},d.start(h,l,c),!0}};var fi=(n,t,...e)=>({name:n,desc:t,levels:e}),tn=[fi("Кузня","Когда здоровье впервые падает ниже половины, боец лечится и ускоряет атаки на 3 с.","Лечение 25%, темп +20%","Лечение 45%, темп +40%","Лечение 80%, темп +80%"),fi("Дозор","Стражи наносят больше урона и получают меньше.","Урон +12%, защита 12%","Урон +25%, защита 25%","Урон +45%, защита 45%"),fi("Вольница","В начале боя в запас приходят новые бойцы Вольницы.","Один ценой 2","Двое ценой 2 и 3","Трое ценой 2, 3 и 4. Шанс двойного удара 30%"),fi("Прах","Пока особенность активна, каждая победа над вражеским бойцом навсегда усиливает Прах в этом матче.","За цель +1% здоровья и урона","За цель +2% здоровья и урона","За цель +4% здоровья и урона"),fi("Роща","Бойцы Рощи чаще атакуют. Самый раненый из них периодически скрывается на 1,6 с.","Темп +15%, укрытие раз в 5 с","Темп +30%, раз в 4 с","Темп +60%, раз в 3 с"),fi("Буря","Бойцы Бури усиливают удар и лечатся от урона. Сильнейший из них получает тройной бонус.","Урон и лечение +7%","Урон и лечение +14%","Урон и лечение +25%"),fi("Натиск","Через 5 с после начала боя ускоряются атаки и движение.","Скорость +30%","Скорость +55%","Скорость +100%"),fi("Оплот","Щит от максимального здоровья. Пока он цел, оглушение, замедление и смещение не действуют.","Щит 40%","Щит 85%","Щит 160%"),fi("Стрелки","Каждая следующая атака быстрее предыдущей. Бонус складывается до 10 раз.","За удар +5%","За удар +9%","За удар +14%"),fi("Мистики","Начинают с зарядом умения. При применении есть 50% шанса повторить его ещё раз.","Заряд ⅓","Заряд ⅔","Полный заряд"),fi("Тени","В начале боя прыгают в тыл. После добивания на 3 с растёт скорость атак.","Темп +50%","Темп +95%","Темп +180%"),fi("Артиллерия","Дальность +1. Каждый шаг до цели повышает урон от атаки.","За клетку +9%","За клетку +15%","За клетку +26%")],be=(n,t,e,i,s,r,o,a,l,c,h,u=!1)=>({name:n,model:t,cost:e,traits:[i,s],hp:r,atk:o,range:a,period:l,cd:c,desc:h,locked:u}),Ut=[be("Щитоносец","troop0",2,1,7,720,54,1,1.05,4,"Стучит мечом по щиту. На 2 с заставляет врагов в двух шагах бить его."),be("Егерь","troop1",2,4,8,425,65,4,.93,3.8,"Пускает стрелу насквозь. Она поражает всех врагов на линии выстрела."),be("Лазутчик","enemy0",2,3,10,480,63,1,.75,4.2,"На миг исчезает и пронзает наиболее раненую соседнюю цель."),be("Карманник","enemy1",2,2,10,450,54,1,.72,4,"Каждый четвёртый удар бьёт дважды. Первая такая атака приносит 1/2/4/8 янтаря."),{...be("Меняла","enemy3",2,2,11,410,70,3,.99,4,"Прицельный выстрел замедляет врага. При продаже возвращает ещё 1/2/4/8 янтаря."),sale:!0},be("Шипоспин","enemy5",2,4,10,555,53,1,.88,4.4,"Осыпает соседей иглами и на 2 с отражает четверть входящего урона."),be("Гарт","enemy9",2,0,10,560,64,1,.86,4,"Бьёт обухом, оглушая на 1 с. Получает щит на 18% здоровья.",!0),be("Звездочёт","troop2",3,3,11,490,79,3,1.1,4.8,"Роняет комету на самую плотную группу. По соседним клеткам проходит половина урона."),be("Ядовар","troop3",3,2,8,505,55,3,.78,3.7,"Склянка на 3 с отравляет цель и соседей. Яд снимает долю их здоровья."),be("Ярл","enemy2",3,3,6,755,87,1,1,4,"Круговым взмахом задевает всех соседей. Погибший от взмаха враг оставляет тень."),be("Горнист","enemy4",3,0,7,815,65,1,1.12,4.4,"Даёт себе и самому раненому союзнику по щиту на 17% его здоровья."),be("Разряд","enemy7",3,5,8,510,62,3,.86,4.4,"Молния находит ещё двух врагов по цепочке. Каждый скачок ослабляет разряд."),be("Полярник","enemy8",3,5,10,610,75,1,.83,4.2,"Прыгает к дальней цели, кусает и замедляет её на 2 с."),be("Запальщик","enemy12",3,0,11,475,88,4,1.28,5,"Зажигательный снаряд на 3 с поджигает цель и врагов в соседних клетках."),be("Сова","boss5",3,1,8,470,72,4,.98,4,"Посылает ледяные перья в двух самых дальних врагов и замедляет их."),be("Клешня","boss2",3,2,6,720,85,1,.96,4.6,"Удерживает жертву клешнёй на 1,3 с. По раненым наносит двойной урон умением.",!0),be("Обсидиан","golem",3,3,7,850,72,1,1.14,4.4,"Возводит каменный щит. При гибели осколки поражают и оглушают соседей.",!0),be("Хорунжий","enemy13",3,1,6,735,83,1,.95,4.6,"Даёт ближайшим союзникам +25% к урону на 3 с. Бьёт по наиболее раненому соседу."),be("Хранительница","troop4",4,1,9,645,68,3,1,4.5,"Восстанавливает двум самым раненым союзникам здоровье в размере двух своих ударов."),be("Угольник","enemy6",4,0,6,855,90,1,.88,4.2,"Бьёт кулаком в землю. Оглушает соседей и отбрасывает основную цель."),be("Проводник","enemy11",4,3,9,580,80,3,1.04,5,"Призывает 1/2/2/3 теней перед собой. Каждая получает часть его здоровья и атаки."),be("Шквал","boss1",4,5,7,940,82,1,1.14,5.2,"Обрушивается на скопление врагов. Удар в радиусе клетки оглушает на 1 с."),be("Жаротаран","boss3",4,2,9,835,92,1,1,4.8,"Стреляет из обеих труб по дальнему врагу. Взрыв задевает его соседей."),be("Ночная заря","enemy10",4,5,11,565,92,3,.96,4.6,"Поражает врагов в полосе. Лечится на треть урона от этого заклинания.",!0),be("Матка ос","boss4",4,1,11,590,70,4,.91,4,"Выпускает рой из трёх ос. Если целей мало, остальные осы бьют повторно.",!0),be("Сердцедуб","boss0",5,4,7,1100,91,1,1.08,5,"Корни сковывают врагов рядом на 1,1 с. За каждого задетого врага дерево лечится."),be("Солист","boss6",5,5,6,905,102,1,.91,4,"Удар колокола поражает врагов в двух шагах и на 2 с ускоряет союзников рядом."),be("Кузнец гор","boss7",5,0,9,930,99,1,.98,7,"Ударяет молотом и закаляет случайного союзника, добавляя ему звезду до конца боя."),be("Цветочница","boss8",5,4,9,680,94,3,.96,4.5,"Выпускает два цветка в самых раненых врагов и исцеляет слабейшего союзника.")],Jn=(n,t)=>({name:n,desc:t}),In=[Jn("Пика перевала","Урон +10%. Первые три атаки отбрасывают цель на две клетки."),Jn("Зимнее солнце","Щит на 10% здоровья. Блокирует первые пять попаданий и контроль до последнего блока."),Jn("Серп раскола","Урон +10%. Первые три атаки задевают соседей цели."),Jn("Ловчая цепь","В начале боя притягивает самого дальнего противника и замедляет его на 3 с."),Jn("Искра горна","Скорость +10%. При гибели на 4 с ускоряет соседних союзников на 40%."),Jn("Живица","Щит на 10% здоровья. При гибели лечит союзников в двух шагах на 30% их здоровья."),Jn("Волчий зуб","Урон +18%. Лечит на 22% нанесённого урона."),Jn("Сумеречный шёлк","Ниже половины здоровья один раз дарит невидимость на 2 с и +45% к скорости атак на 4 с."),...tn.map(n=>Jn("Знак «"+n.name+"»","Добавляет особенность «"+n.name+"». Один боец не может получить её дважды.")),Jn("Заслон утёса","Блокирует первые пять попаданий, защищает от контроля и отбрасывает нападавшего."),Jn("Клинок изгнания","Первая обычная атака изгоняет одну цель за пределы поля независимо от здоровья."),Jn("Водоворот","Первые пять атак подтягивают врагов к цели и наносят урон по области."),Jn("Коготь сокола","Дальность +1. Первые восемь атак проходят на 80% быстрее и наносят на 20% больше урона.")],wa=(n,t,e,i,s,r,o)=>({name:n,model:t,hp:e,atk:i,range:s,period:r,desc:o}),jn=[wa("Жаровня","tower4_2",450,45,5,.9,"Каждое попадание в ту же цель усиливает следующее на 30%, до +150%."),wa("Мортира","tower1_1",410,80,7,2.2,"Взрыв бьёт по дальней цели и соседям."),wa("Громоотвод","tower5_3",530,62,3,.95,"Пока рядом нет врагов, скрыт. Молния бьёт сразу двоих."),wa("Самострел","tower3_1",405,39,5,.55,"Расправляется с самым раненым врагом в пределах дальности."),wa("Рудник","tower0_2",480,0,0,4,"Даёт янтарь каждые 4 с, пока стоит на поле."),wa("Маяк душ","reikorn",540,0,0,3,"Каждые 3 с вызывает тень. Когда маяк падает, его защищает пробудившийся страж.")];function Lo(n,t=1,e=1){let i=typeof n=="object"?n:Ut[n];if(!i)return{hp:450,atk:0,range:0,period:1};let s=(1.45+.045*((i.cost??3)-2))**(t-1)*(1+.02*(e-1));return{hp:Math.round(i.hp*s),atk:Math.round(i.atk*s),range:i.range,period:i.period}}function n0(n){let t=Ut[n.card]?.traits??n.traits??[],e=n.gear;return e>=8&&e<20&&!t.includes(e-8)?[...t,e-8]:t}function Pn(n){let t=Array(12).fill(0),e=new Set;for(let i of n.field)if(!(!i||i.building!=null))for(let s of n0(i)){let r=i.card*12+s;i.card>=0&&e.has(r)||(e.add(r),t[s]++)}return n.ruler===10&&t[0]++,n.ruler===2&&t[2]++,n.ruler===8&&t[3]++,t}var Ea=Array.from({length:40},(n,t)=>t),Aa=n=>n%5,Rn=n=>Math.floor(n/5),e0=n=>Aa(n)-Math.floor(Rn(n)/2),Gi=n=>Aa(n)+.5*(Rn(n)&1),Sa=n=>Rn(n)*Math.sqrt(.75),$i=Ea.map(n=>Ea.map(t=>{let e=e0(n)-e0(t),i=Rn(n)-Rn(t);return Math.max(Math.abs(e),Math.abs(i),Math.abs(e+i))})),Io=Ea.map(n=>Ea.filter(t=>$i[n][t]===1)),We=(n,t)=>{let e=null,i=1/0;for(let s of n){let r=t(s);r<i&&(i=r,e=s)}return e},aM=n=>Math.min(3,Math.floor(n/2)),Kn=(n,t,e,i)=>n===1?t:n===2?e:n===3?i:0,oM=[16750658,16767860,6881198,13081087,10874732,6414335],Hs=6022911,ys=16746821,Ta=16766570,Wi=13339903,sh=7339935,_s=n=>n.hp/n.max,Po=(n,t)=>n===0?t:39-t;function rh(n,t,e,i=1,s=1,r=!0){let o=[n,t],a=o.map(g=>Pn(g).map(aM)),l=o.map(()=>({kills:0,summons:0,shields:0,echo:0,building:0,special:0,gold:0,first:null,souls:0,harm:{}})),c=[],h=[],u=Array(40).fill(null),d=[!1,!1],f=0,x=[],_=-100,m=(Number(s)^i*12345)>>>0,p=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,b=g=>g[Math.floor(p()*g.length)],M=g=>h.filter(I=>I.hp>0&&I.side===g),T=g=>M(g).filter(I=>I.card>=0),P=g=>M(1-g.side),S=g=>M(g.side),E=(g,I)=>$i[g.cell][I.cell],A=g=>g.blocks>0||g.rank[7]&&g.shield>0,y=g=>u[g]==null;function v(g,I,z,H=null){let{card:j,gear:nt=null,building:rt=null,star:It=1}=z,$=H||Ut[j]||jn[rt]||{model:"wardstone",hp:470,atk:0,range:0,period:1},ut=z.level??o[g].levels?.[j]??1,_t=Lo($,It,ut),Bt=n0(z),Mt=a[g].map((X,Tt)=>Bt.includes(Tt)?X:0),kt={..._t,card:j,gear:nt,building:rt,side:g,star:It,rank:Mt,cell:I,uid:z.uid??_--,model:$.model,color:oM[Bt[0]]??(g===0?Hs:ys),summon:!!H,mobile:j>=0||!!H,shield:0,blocks:0,castTime:$.cd?Math.round($.cd*10):0,energy:Mt[9]/3,action:"idle",actionUntil:0,ready:3+Math.floor(p()*4),hits:0,target:null,stun:0,slow:0,veil:0,haste:0,boost:0,thorn:0,taunted:0,rage:0,steps:0,swing:null,travel:null,poisons:[],died:-1,fury:!1,resistance:Kn(Mt[1],.12,.25,.45),leech:nt===6?.22:0},Wt=o[g],ge=(Wt.stacks||0)*Kn(Mt[3],.01,.02,.04);return kt.max=kt.hp=Math.round(kt.hp*(1+ge)),kt.atk*=(1+ge)*(1+kt.resistance)*(nt===6?1.18:nt===0||nt===2?1.1:1),Mt[11]&&kt.range++,nt===23&&kt.range++,(nt===1||nt===20)&&(kt.blocks=5),Wt.tile===Po(g,I)&&e===18&&(kt.veil=50),Wt.tile===Po(g,I)&&e===17&&(kt.cursed=!0),h.push(kt),u[I]=kt,kt}for(let g of[0,1]){o[g].field.forEach((j,nt)=>{j&&v(g,Po(g,nt),j)});let I=T(g);if(e===10&&I.length){let j=We(I,nt=>nt.max);j.max*=2,j.hp=j.max,j.atk*=1.5}let z=I.filter(j=>j.rank[5]),H=We(z,j=>-j.hp-j.atk*7);for(let j of z){let nt=Kn(j.rank[5],.07,.14,.25)*(j===H?3:1);j.atk*=1+nt,j.leech+=nt}for(let j of M(g))j.shield=Math.round(j.max*(Kn(j.rank[7],.4,.85,1.6)+([1,5].includes(j.gear)?.1:0)))}function w(g){let I=g.travel;if(!I)return{x:Aa(g.cell),y:Rn(g.cell)};let z=(f-I.start)/(I.end-I.start);return{x:Aa(g.cell)+(Aa(I.to)-Aa(g.cell))*z,y:Rn(g.cell)+(Rn(I.to)-Rn(g.cell))*z}}function C(g,I,z,H=I.color,j){if(!r)return;let nt=w(I),rt={type:g,card:I.card,building:I.building,x:nt.x,y:nt.y,uid:I.uid,color:H};if(z){let It=w(z);rt.tx=It.x,rt.ty=It.y}j!=null&&(rt.amount=Math.round(j)),x.push(rt)}function U(){if(!r)return;let g=[];for(let I of h){if(I.hp<=0&&I.died!==f)continue;let{x:z,y:H}=w(I);g.push({uid:I.uid,side:I.side,card:I.card,building:I.building,model:I.model,x:z,y:H,star:I.star,hp:Math.ceil(I.hp),max:I.max,shield:Math.ceil(I.shield),blocks:I.blocks,gear:I.gear,action:I.hp<=0?"dead":I.travel?"move":I.actionUntil>f?I.action:"idle",target:I.target?.uid,mana:I.castTime?Math.min(1,I.energy):0,stun:I.stun>f,veil:k(I)})}c.push({t:f/10,units:g,fx:x}),x=[]}function D(g,I,z=4){g.action=I,g.actionUntil=f+z}function k(g){return g.veil>f||g.building===2&&!P(g).some(I=>E(g,I)<=3)}function B(g){g.travel&&(u[g.travel.to]=null,g.travel=null)}function K(g,I){return I==null||!y(I)?!1:(C("jump",g,{cell:I},g.color),B(g),u[g.cell]=null,g.cell=I,u[I]=g,!0)}function W(g,I,z=1,H=!1){if(!I.mobile||!I.hp||A(I))return;let j=H?-1:1,nt=I.cell;for(let rt=0;rt<z;rt++){let It=Io[nt].filter($=>y($)&&j*($i[g.cell][$]-$i[g.cell][nt])>0);if(!It.length)break;nt=We(It,$=>-j*((Gi($)-Gi(g.cell))**2+(Sa($)-Sa(g.cell))**2))}nt!==I.cell&&K(I,nt)}function ht(g,I){let z=g.rank,H=1+(g.gear===4?.1:0)+(o[g.side].ruler===10?(o[g.side].losses||0)*.12:0);return f>=50&&(H+=Kn(z[6],.3,.55,1)),f<g.haste&&(H+=.4),I&&(H+=Kn(z[4],.15,.3,.6)+Math.min(g.hits,10)*Kn(z[8],.05,.09,.14),g.gear===23&&g.hits<8&&(H+=.8),g.rage>f&&(H+=Kn(z[10],.5,.95,1.8)),g.forge>f&&(H+=Kn(z[0],.2,.4,.8)),g.cloak>f&&(H+=.45)),H*(g.slow>f?.55:1)*(f>=200?2:1)}function dt(g,I){if(!g.mobile||g.travel||g.swing)return;let z=g.cell,H=I.cell,j=$i[H],nt=new Set([z]),rt=[z],It=[],$=z;for(let _t=0;_t<rt.length;_t++){let Bt=rt[_t];if(j[Bt]<j[$]&&($=Bt),j[Bt]<=g.range)break;let Mt=Io[Bt].filter(kt=>y(kt)&&!nt.has(kt)).sort((kt,Wt)=>j[kt]-j[Wt]||(g.side?Wt-kt:kt-Wt));for(let kt of Mt)nt.add(kt),rt.push(kt),It[kt]=_t===0?kt:It[Bt]}let ut=It[$];ut!=null&&(u[ut]=g,g.travel={start:f,end:f+Math.max(2,Math.round((g.rank[10]?4:5)/ht(g,!1))),to:ut})}function st(g,I){if(!g?.hp||I<=0)return;let z=Math.min(g.max-g.hp,Math.ceil(I));z&&(g.hp+=z,C("heal",g,null,sh,z))}function xt(g,I){if(!g?.hp)return;let z=Math.min(g.max*2-g.shield,Math.round(I));z>0&&(g.shield+=z,C("shield",g,null,Hs,z))}function Rt(g,I){!g.hp||A(g)||(g.stun=Math.max(g.stun,f+I),g.swing=null,B(g))}function it(g,I){A(g)||(g.slow=Math.max(g.slow,f+I))}function O(g){if(!g?.hp||g.star>=4)return;let I=1.45+.045*(Ut[g.card].cost-2);g.star++,g.atk*=I,g.max=Math.round(g.max*I),g.hp=Math.min(g.max,Math.round(g.hp*I)),C("cast",g,null,Ta)}function q(g,I=!1){let z=We(Ea.filter(y),rt=>$i[g.cell][rt]*10+(g.side?7-Rn(rt):Rn(rt)));if(z==null||$i[g.cell][z]>2||M(g.side).length>=13)return;let H=I?640+i*40:Math.round(g.max*.23),j=I?85+i*4:g.building===5?38+i*3:g.atk*.4,nt=v(g.side,z,{card:-3},{model:I?"enemy10":"enemy0",hp:H,atk:j,range:I?2:1,period:1});C("cast",nt,null,Wi),l[g.side].summons++}function V(g,I,z){if(!(g.died>=0)){if(g.died=f,B(g),u[g.cell]=null,C("death",g),I&&I.side!==g.side){let H=l[I.side];if(g.card>=0&&(H.kills++,H.first==null&&(H.first=g.card),a[I.side][3])){H.souls++;for(let j of M(I.side)){if(!j.rank[3])continue;let nt=Kn(j.rank[3],.01,.02,.04),rt=1+nt/(1+nt*((o[I.side].stacks||0)+H.souls-1));j.atk*=rt,j.hp*=rt,j.max=Math.ceil(j.max*rt)}}(g.card>=0||g.summon)&&(z==="echo"&&H.echo++,z==="mark"&&H.special++,I.building!=null&&H.building++,I.rank?.[10]&&(I.rage=f+30),I.card===9&&z==="cast"&&!g.summon&&q(I))}if(g.gear===4||g.gear===5)for(let H of S(g).filter(j=>E(g,j)<=2))g.gear===5?st(H,H.max*.3):(H.haste=f+40,C("cast",H,null,ys));if(g.cursed||g.card===16){C("cast",g,null,g.cursed?ys:Wi);for(let H of P(g).filter(j=>E(g,j)<=2))Q(g,H,(g.cursed?g.max*.4:0)+(g.card===16?g.atk*2.7:0),"blast"),g.card===16&&Rt(H,12)}g.building===5&&q(g,!0)}}function J(g){let I=g.aura;g.aura=0;let z=(I===1||I===4?S(g):P(g)).filter(H=>E(g,H)<=2);l[g.side].shields+=z.length;for(let H of z)I===1&&(H.haste=301),I===2&&it(H,301),I===3&&H.poisons.push({by:g,until:301,dmg:Math.ceil(.035*H.max)}),I===4&&H.card>=0&&O(H),C("cast",H,null,[0,Ta,Hs,ys,Wi][I])}function Q(g,I,z,H="attack"){if(!I?.hp||z<=0)return 0;if(I.blocks>0&&H!=="exile"&&H!=="echo")return I.blocks--,C("shield",I,null,Hs),I.gear===20&&g?.hp&&W(I,g,2),0;let j=z*(1-I.resistance);if(g&&H!=="curse"&&(e===7&&g.card>=0&&T(g.side).length===1&&(j*=2),g.boost>f&&(j*=1.25)),I.shield>0){let rt=Math.min(I.shield,j);j-=rt,I.shield-=rt,I.shield<=0&&I.aura&&J(I)}let nt=Math.min(I.hp,Math.ceil(j));if(I.hp-=nt,nt&&g&&g.side!==I.side){let rt=l[g.side].harm,It=g.uid??"ruler",$=rt[It]??={card:g.card,building:g.building,model:g.model,star:g.star,amount:0};$.amount+=nt}return nt?C("hit",I,null,g?.color||ys,nt):C("shield",I,null,Hs),nt&&g?.leech&&H!=="reflect"&&st(g,g.leech*nt),I.hp<=0?(V(I,g,H),nt):(I.actionUntil<=f&&D(I,"hurt",2),I.hp<I.max/2&&!I.fury&&(I.fury=!0,I.rank[0]&&(I.forge=f+30,st(I,I.max*Kn(I.rank[0],.25,.45,.8))),I.gear===7&&(I.veil=f+20,I.cloak=f+40,C("cast",I,null,Wi))),nt&&I.thorn>f&&g?.hp&&H!=="reflect"&&Q(I,g,nt*.25,"reflect"),nt)}function ot(g){return P(g).filter(I=>!k(I))}function wt(g){let I=ot(g);if(!I.length)return null;if(g.taunted>f&&I.includes(g.taunter))return g.taunter;if(g.building!=null){let z=I.filter(H=>E(g,H)<=g.range);return We(z,H=>g.building===1?-E(g,H):g.building===3?H.hp:E(g,H))}return g.target?.hp&&!k(g.target)&&E(g,g.target)<=g.range?g.target:We(I,z=>E(g,z)+_s(z)*.1)}function ct(g,I){let z=Gi(I.cell)-Gi(g.cell),H=Sa(I.cell)-Sa(g.cell);return P(g).filter(j=>{let nt=Gi(j.cell)-Gi(g.cell),rt=Sa(j.cell)-Sa(g.cell);return nt*z+rt*H>=0&&Math.abs(nt*H-rt*z)<=.65*Math.hypot(z,H)})}function gt(g){return We(g,I=>-g.filter(z=>E(z,I)<=1).length)}function F(g,I){let z=ot(g),H=T(g.side).sort(($,ut)=>_s($)-_s(ut));if(!z.length||!g.hp)return;I?.hp||(I=We(z,$=>E(g,$)));let j=z.filter($=>E(g,$)<=1),nt=We(z,$=>-E(g,$)),rt=($,ut)=>Q(g,$,ut*g.atk,"cast"),It=($,ut,_t=g.color)=>(C("shot",g,$,_t),rt($,ut));switch(C("cast",g),D(g,"cast",5),g.card){case 0:for(let $ of z.filter(ut=>E(g,ut)<=2))A($)||($.taunter=g,$.taunted=f+20);xt(g,g.max*.1);break;case 1:C("shot",g,I,sh);for(let $ of ct(g,I))rt($,1.35);break;case 2:g.veil=f+10,rt(We(j,_s)||I,1.7);break;case 3:break;case 4:It(I,1.25),it(I,20);break;case 5:for(let $ of j)rt($,1.2);g.thorn=f+20;break;case 6:rt(I,1.35),Rt(I,10),xt(g,.18*g.max);break;case 7:{let $=gt(z);It($,1.9),C("cast",$,null,Wi);for(let ut of z)ut!==$&&E($,ut)<=1&&rt(ut,.95);break}case 8:case 13:{let $=g.card===8;It(I,$?.5:1.05);for(let ut of z.filter(_t=>E(I,_t)<=1))ut.poisons.push({by:g,until:f+30,dmg:$?Math.min(g.atk*.75,ut.max*.045):g.atk*.4});break}case 9:for(let $ of j)rt($,1.45);break;case 10:xt(g,.17*g.max);{let $=H.find(ut=>ut!==g);$&&xt($,.17*$.max)}break;case 11:{let $=I,ut=1.35,_t=new Set;for(;$&&_t.size<3;){let Bt=$;_t.add($),It($,ut,Hs),ut*=.75,$=We(z.filter(Mt=>!_t.has(Mt)&&E(Bt,Mt)<=3),Mt=>E(Bt,Mt))}break}case 12:{let $=We(Io[nt.cell].filter(y),_t=>$i[g.cell][_t]),ut=K(g,$)?nt:I;rt(ut,1.6),it(ut,20);break}case 14:for(let $ of z.sort((ut,_t)=>E(g,_t)-E(g,ut)).slice(0,2))It($,1.05,Hs),it($,15);break;case 15:Rt(I,13),rt(I,I.hp<I.max/2?2.3:1.15);break;case 16:xt(g,.22*g.max);break;case 17:for(let $ of H.filter(ut=>E(g,ut)<=2))$.boost=f+30;rt(We(j,_s)||I,1.2);break;case 18:for(let $ of H.slice(0,2))st($,2*g.atk);break;case 19:for(let $ of j)rt($,1.1),Rt($,7);W(g,I);break;case 20:for(let $=0;$<[1,2,2,3][g.star-1];$++)q(g);break;case 21:{let $=gt(z),ut=We(Io[$.cell].filter(y),_t=>-z.filter(Bt=>$i[Bt.cell][_t]<=1).length);E(g,$)>1&&K(g,ut);for(let _t of z)E(g,_t)<=1&&(rt(_t,1.3),Rt(_t,10));break}case 22:C("shot",g,nt,ys);for(let $ of z)E($,nt)<=1&&rt($,$===nt?1.8:.8);break;case 23:C("shot",g,I,Wi);for(let $ of ct(g,I))st(g,rt($,1.5)/3);break;case 24:for(let $=0;$<3;$++){let ut=z.filter(_t=>_t.hp>0);ut.length&&It(ut[$%ut.length],.85,Ta)}break;case 25:for(let $ of j)rt($,.85),Rt($,11),st(g,.075*g.max);break;case 26:for(let $ of z.filter(ut=>E(g,ut)<=2))rt($,1.25);for(let $ of S(g).filter(ut=>E(g,ut)<=2))$.haste=f+20;break;case 27:rt(I,1.45),O(b(H.filter($=>$!==g&&$.star<4)));break;case 28:for(let $ of z.sort((ut,_t)=>_s(ut)-_s(_t)).slice(0,2))It($,1.35,sh);st(H[0],1.4*g.atk)}}function bt(g,I){if(!I?.hp||k(I))return;let z=g.gear;if(g.hits++,g.range>1?C("shot",g,I):g.card>=0&&C("slash",g,I),z===21&&g.hits===1){Q(g,I,1e9,"exile");return}let H=1+E(g,I)*Kn(g.rank[11],.09,.15,.26),j=g.atk*H*(z===23&&g.hits<=8?1.2:1);if(g.rank[2]===3&&p()<.3&&(j*=2),g.building===0&&(g.focus=g.last===I?Math.min(5,g.focus+1):0,g.last=I,j*=1+.3*g.focus),g.card===3&&g.hits%4===0&&(j*=2,g.hits===4&&(l[g.side].gold+=2**(g.star-1),C("cast",g,null,Ta))),g.building===2){let nt=We(ot(g).filter(rt=>rt!==I&&E(g,rt)<=3),rt=>E(g,rt));nt&&(C("shot",g,nt,Hs),Q(g,nt,j*.8))}if(z===2&&g.hits<=3||z===22&&g.hits<=5||g.building===1){C("cast",I,null,z===22?Wi:ys);for(let nt of P(g))nt!==I&&(z===22&&E(nt,I)<=3&&W(I,nt,2,!0),E(I,nt)<=1&&Q(g,nt,j*.8))}Q(g,I,j),z===0&&g.hits<=3&&W(g,I,2)}function zt(g){if(g.hp<=0)return;if(f%10===0){if(g.cursed){let j=g.max*.09;C("hit",g,null,Wi,Math.min(j,g.hp)),g.hp=Math.max(0,g.hp-j),g.hp||V(g,null,"curse")}g.poisons=g.poisons.filter(j=>f<=j.until);for(let j of g.poisons)Q(j.by,g,j.dmg,"burn")}if(!g.hp||g.stun>f)return;if(g.building===4){if(f%40===0){let j=Math.ceil(g.star/2);l[g.side].gold+=j,l[g.side].building+=j,C("cast",g,null,Ta)}return}if(g.building===5){f%30===0&&q(g);return}if(!g.atk||(g.castTime&&g.card!==3&&(g.energy=Math.min(1,g.energy+1/g.castTime)),g.card===3&&(g.energy=g.hits%4/4),g.travel))return;if(g.swing){if(f>=g.swing.end){let{enemy:j,skill:nt}=g.swing;g.swing=null,nt?(g.energy=0,F(g,j),g.rank[9]&&p()<.5&&g.hp&&(g.repeat=f+3,g.ready=Math.max(g.ready,f+4))):bt(g,j)}return}if(g.repeat&&f>=g.repeat){g.repeat=0,F(g,wt(g));return}let I=wt(g);if(g.target=I,!I)return;if(E(g,I)>g.range){dt(g,I);return}if(f<g.ready)return;let z=g.castTime>0&&g.energy>=.9999,H=z?4:Math.max(3,Math.round(10*g.period/ht(g,!0)));g.ready=f+H,D(g,z?"cast":"hit",Math.min(4,H)),g.swing={enemy:I,skill:z,end:f+2}}function Ot(g){let I=o[g],z=T(g),H=T(1-g),j={side:g,cell:g?2:37,color:Wi};if(!z.length)return;if(I.ruler===5){let rt=I.echo>=8?3:I.echo>=4?2:I.echo>=2?1:0;if(f===60-rt*10){let It=We(H,$=>E(j,$));if(It){let $=H.filter(ut=>E(It,ut)<=1).sort((ut,_t)=>E(It,ut)-E(It,_t));for(let ut of $.slice(0,Math.max(1,rt)))C("shot",j,ut,Wi),Q(j,ut,1e9,"echo")}}}if(I.ruler===7&&(f===50||f===150)){let rt=We(z,_s);xt(rt,.55*rt.max),rt.aura=p()<.07?4:1+Math.floor(p()*3),l[g].shields++}if(I.ruler===9&&I.mark!=null&&!d[g]){let rt=Po(g,I.mark);if(P(j).some(It=>It.cell===rt)){d[g]=!0,j.cell=rt,j.color=ys,C("cast",j,null,ys);let It=260+i*42+f*3;for(let $ of P(j)){let ut=Rn($.cell)-Rn(rt),_t=Gi($.cell)-Gi(rt);Math.abs(Math.abs(ut)*.5-Math.abs(_t))<.1&&Q(j,$,It*($.cell===rt?2:1),"mark")}}}let nt=Kn(a[g][4],50,40,30);if(nt&&f%nt===0){let rt=We(z.filter(It=>It.rank[4]),_s);rt&&(rt.veil=f+16,C("cast",rt,null,sh))}}function Nt(g){if(!g.mobile)return;if(g.rank[10]||e===4&&o[g.side].tile===Po(g.side,g.cell)){let z=We(Ea.filter(y),H=>(g.side?7-Rn(H):Rn(H))*3+Math.abs(Gi(H)-Gi(g.cell)));z!=null&&K(g,z)}if(g.gear===3){let z=We(ot(g).filter(H=>H.mobile&&!A(H)),H=>-E(g,H));z&&(C("shot",g,z,Ta),K(z,We(Io[g.cell].filter(y),H=>$i[H][z.cell])),it(z,30))}}let ae=g=>h.some(I=>I.hp&&I.side===g&&(I.mobile||I.building===5)),Ft=g=>{for(let I=g.length-1;I>0;I--){let z=Math.floor(p()*(I+1)),H=g[I];g[I]=g[z],g[z]=H}return g};for(U();f<300&&ae(0)&&ae(1);){f++,f===1&&Ft(h.slice()).forEach(Nt);for(let I of h)I.travel&&f>=I.travel.end&&(u[I.cell]=null,I.cell=I.travel.to,I.travel=null);let g=p()<.5?0:1;Ot(g),Ot(1-g);for(let I of Ft(h.filter(z=>z.hp)))zt(I);U()}let N=ae(0)===ae(1)?-1:+ae(1),R=N===-1?[1,1]:[0,0];return N>=0&&(R[1-N]=1+T(N).length),{frames:c,winner:N,damage:R,stats:l,duration:f/10}}var Ci=(n,t,e,i,s,r)=>({name:n,model:t,hp:e,desc:i,quest:s,goals:r}),Ee=[Ci("Ратмир","hero2",10,"После поражения возвращает в казну 4–8 ед. янтаря.","Потерять здоровье",[3,6,9]),Ci("Эйрен","hero1",11,"Первые два слияния каждого раунда приносят ещё по 2 ед. янтаря.","Провести слияния",[2,6,12]),Ci("Лисса","hero4",12,"+1 к роду «"+tn[2].name+"». Каждый поверженный боец с вероятностью 40% приводит новобранца этого рода.","Принять новобранцев рода",[1,6,14]),Ci("Белый Олень","boss9",7,"Со второго раунда даёт ещё одно место в отряде и по 1 ед. янтаря каждый раунд.","Выиграть раунды",[2,3,5]),Ci("Торвин","hero5",10,"Строит башни 1, 2, 3 и 4★ в раундах 1, 3, 5 и 8. Предел отряда снижен до пяти.","Добивания и добыча башен",[1,5,15]),Ci("Оракул","wardstone",10,"На 6-й секунде Эхо изгоняет врага. После 2, 4 и 8 добиваний срабатывает на секунду раньше и настигает до трёх целей.","Добить врагов Эхом",[2,4,8]),Ci("Сайлас","hero0",10,"В начале похода дарит реликвию «"+In[23].name+"». Передайте её своему лучшему стрелку.","Победить быстрее 10 секунд",[1,2,4]),Ci("Адмирал Нокс","boss10",10,"На 5-й и 15-й секундах боя прикрывает раненого союзника волшебным щитом.","Защитить бойцов щитами",[2,5,9]),Ci("Рейкорн","reikorn",10,"Маяк душ призывает бойцов и добавляет +1 к роду «"+tn[3].name+"». Маяк можно перемещать.","Призвать бойцов",[3,15,35]),Ci("Морвейн","hero3",9,"Отметьте клетку. Враг на ней вызывает перекрёстный удар силой 260 + 42 за раунд + 30 за секунду боя. В центре урон удваивается.","Сразить врагов меткой",[1,3,5]),Ci("Ард Кальдер","boss11",10,"+1 к роду «"+tn[0].name+"». За каждое поражение +12% к скорости движения и атак отряда.","Потерять здоровье",[3,6,9])],Ze=(n,t)=>({name:n,desc:t}),ln=[Ze("Три искры","За первые три слияния получите ещё 1, 2 и 3 ед. янтаря."),Ze("Древний завет","Впервые начав бой с особенностью I, II и III ступени, получите 1, 3 и 10 ед. янтаря."),Ze("Янтарная биржа","Первые три продажи бойцов 2★ приносят ещё 2, 3 и 4 ед. янтаря."),Ze("Дар оружейника","Каждый предводитель начинает со случайным предметом снаряжения."),Ze("Соколиная тропа","В начале боя воин с отмеченной клетки прыгает в тыл врага. Клетка меняется каждый раунд."),Ze("Старый форпост","Все получают случайную башню 2★. После первого боя её уже нельзя перенести."),Ze("Лес перемен","Крайний справа резервист в новом раунде становится другим бойцом той же цены и звёздности."),Ze("Последний рубеж","Последний боец в строю наносит двойной урон."),Ze("Зов дружины","Начните с дополнительным воином за 3 ед. янтаря. После каждого выбывания оставшиеся получают нового воина этой цены на звезду выше."),Ze("Гостеприимство","Первая покупка каждого раунда бесплатна."),Ze("Сердце исполина","В бою воин с наименьшим здоровьем получает +100% здоровья и +50% урона."),Ze("Торговый тракт","За каждого проданного бойца в начале следующего раунда получите 1 ед. янтаря."),Ze("Лесной идол","Каждый получает идола с двумя случайными особенностями. Он занимает место в строю и отвлекает врагов."),Ze("Союз родов","В конце каждого боя получите 1 ед. янтаря за каждую активную особенность."),Ze("Первая гвардия","Первая покупка в каждом раунде даёт бойца с двумя звёздами."),Ze("Клятва пленника","Первый поверженный боец соперника переходит в ваш отряд как копия 1★."),Ze("Тайный обоз","Крайнее правое предложение скрыто. За него всегда просят 3 ед. янтаря."),Ze("Цена огня","Боец с отмеченной клетки постепенно теряет здоровье и взрывается при гибели. Мощность зависит от запаса здоровья."),Ze("Туманная завеса","В начале сражения отмеченная клетка на 5 секунд скрывает бойца от врагов."),Ze("Зеркальный ручей","Каждый новый раунд даёт копию 1★ бойца из крайней правой ячейки резерва.")],Gs=Ut.map((n,t)=>t),r0=Ut.map(n=>n.cost===2?8:n.cost===3?6:4),No=Array.from({length:25},(n,t)=>20+t),oh=No.slice(0,20),Pd=No.slice(20),lM=["Ольха","Север","Ясень","Руна","Альма","Шип","Рысь","Филин","Тень","Буревестник","Кремень","Ночь"],zn=(n,t,e)=>Number.isInteger(n)&&n>=t&&n<=e,Uo=n=>n.players.filter(t=>t.hp>0),cM=n=>n.mod===4||n.mod===17||n.mod===18;function a0(n){let t=n.rng=n.rng+1831565813>>>0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),(t^t>>>14)>>>0}var Pa=n=>a0(n)/4294967296,Qn=(n,t)=>Math.floor(Pa(n)*t),Ir=(n,t)=>t[Qn(n,t.length)];function ah(n,t){for(let e=t.length-1;e>0;e--){let i=Qn(n,e+1);[t[e],t[i]]=[t[i],t[e]]}return t}function hM(n,t,e){let i=t.map(e),s=Pa(n)*i.reduce((r,o)=>r+o,0);for(let r=0;r<t.length;r++)if((s-=i[r])<0)return t[r];return t.at(-1)}function Ii(n,t,e=1,i={}){return{uid:++n.uid,card:t,star:e,gear:null,stock:0,...i}}function Me(n,t){return zn(t,0,39)?n.field[t]:zn(t,40,44)?n.bench[t-40]:null}function On(n,t,e){t<40?n.field[t]=e:n.bench[t-40]=e}var La=n=>n.field.reduce((t,e)=>t+ +(e!=null&&e.card!==-2),0),Pr=(n,t)=>Math.min(n.round+1,t.ruler===4?5:6)+(t.ruler===3&&n.round>1?1:0)+t.extra,Pi=(n,t)=>n.mod===16&&t===2,Ws=(n,t,e)=>!t.bought&&n.mod===9?0:Pi(n,e)?3:Ut[t.shop[e]]?.cost??0,Fo=(n,t,e)=>!t.bought&&n.mod===14?2:1;function Ra(n){if(!n||n.card===-2)return 0;if(n.card===-1)return 1;let t=Ut[n.card];return(t.cost+(t.sale?1:0))*2**(n.star-1)-1}function ch(n,t){let e=Ut[t]?.range||1;return[...e<=1?[22,21,23,20,24,27,26,28]:e<=2?[27,26,28,25,29,32,31,33]:[32,36,38,30,34,37,35,39],...oh].find(s=>!n.field[s])}function o0(n,t){return!Ut[t].locked||n.unlocked.includes(t)}function l0(n,t,e=!1){for(let r of t.shop)n.pool[r]++;t.shop=[];let i=new Set([...t.field,...t.bench].filter(Boolean).map(r=>r.card)),s=Pn(t);for(let r=0;r<3;r++){let o=Gs.filter(l=>o0(t,l)&&n.pool[l]>0&&!t.shop.includes(l));if(!o.length){for(let l of Gs)Ut[l].locked||n.pool[l]++;o=Gs.filter(l=>!Ut[l].locked&&!t.shop.includes(l))}if(e&&r===0){let l=o.filter(c=>!i.has(c)&&Ut[c].cost<=4&&Ut[c].traits.some(h=>s[h]>0));l.length&&(o=l)}let a=hM(n,o,l=>{let c=Ut[l],h=n.round<=2?[1,1,.75,.48]:n.round<=4?[.85,1,1.1,.9]:[.7,.95,1.25,1.4];return n.pool[l]/r0[l]*h[c.cost-2]*(i.has(l)?1.45:c.traits.some(u=>s[u]%2)?1.16:1)});n.pool[a]--,t.shop.push(a)}}function Ld(n,t){t?.stock&&(n.pool[t.card]+=t.stock)}function Ia(n,t){t.gear!=null&&(n.items.push(t.gear),t.gear=null)}function hh(n,t){if(!(t.card<0||t.star>=4))return No.find(e=>{let i=Me(n,e);return i&&i!==t&&i.card===t.card&&i.star===t.star})}function Dd(n,t,e,i){e.gear==null?e.gear=i.gear:Ia(t,i),e.stock+=i.stock,e.star++,t.merges++,t.roundMerges++,t.gold++,t.mergeIncome>0&&(t.mergeIncome--,t.gold++),t.ruler===1&&t.roundMerges<=2&&(t.gold+=2),n.mod===0&&t.merges<=3&&(t.gold+=t.merges)}function uh(n,t){let e=new Map;for(let i of No){let s=Me(t,i);if(!s||s.card<0||s.star>=4)continue;let r=s.card*8+s.star;if(e.has(r))return Dd(n,t,e.get(r),s),On(t,i,null),uh(n,t);e.set(r,s)}}function lh(n,t,e){let i=hh(t,e);if(i!=null)Dd(n,t,Me(t,i),e),uh(n,t);else{let s=Pd.find(r=>!Me(t,r));s!=null?On(t,s,e):La(t)<Pr(n,t)?On(t,ch(t,e.card),e):(t.gold+=Ra(e),t.overflow+=Ra(e))}}function Cd(n,t,e,i){let r=[...e===4?[37,35,39,36,38]:e===5?[27,26,28,22,32]:[30,34,35,39,25,29],...oh].find(o=>!Me(t,o));r!=null&&On(t,r,Ii(n,-2,i,{building:e,fixed:!1}))}function uM(n,t,e,i,s=!1){if(!zn(e,0,2))return"Такой карты нет.";if(i!=null&&!zn(i,20,44))return"Выберите клетку на своей половине или в запасе.";let r=Ws(n,t,e),o=t.shop[e],a=Fo(n,t,e);if(r>t.gold)return"Не хватает янтаря.";let l=Pd.find(f=>!Me(t,f)),c=n.phase==="deploy",h=c?hh(t,{card:o,star:a}):null,u=La(t)<Pr(n,t);if(!c&&i!=null&&i<40)return"Во время боя можно покупать только в резерв.";if(h==null){if(i==null&&(i=c&&u?ch(t,o):l),i==null)return"Запас полон. Продайте лишнего бойца.";let f=Me(t,i);if(i<40&&!f&&!u)return"Отряд полон. Замените бойца или отправьте его в запас.";if(f&&(i>=40||f.card===-2||l==null))return"Это место занято."}let d=Ii(n,o,a,{stock:1});return t.gold-=r,t.bought++,h!=null?(Dd(n,t,Me(t,h),d),uh(n,t)):(Me(t,i)&&On(t,l,Me(t,i)),On(t,i,d)),s||(t.shop.splice(e,1),l0(n,t)),""}function c0(n,t,e,i){if(!zn(e,20,44)||!zn(i,20,44))return"Выберите место на своей стороне.";let s=Me(t,e),r=Me(t,i);return s?e===i?"":s.fixed||r?.fixed?"Башня уже закреплена.":s.card===-2&&i>=40||r?.card===-2&&e>=40?"Постройка должна остаться на поле.":e>=40&&i<40&&!r&&La(t)>=Pr(n,t)?"Отряд полон. Перетащите на бойца для замены.":(On(t,i,s),On(t,e,r),""):"Здесь нет бойца."}function Rd(n,t,e){let i=Me(t,e);return!i||e<20?"Выберите бойца.":i.card===-2?"Постройки не продаются.":e<40&&n.phase==="fight"?"Этот боец ещё сражается.":(t.gold+=Ra(i),n.mod===2&&i.star===2&&t.soldPairs<3&&(t.gold+=2+t.soldPairs++),n.mod===11&&t.trade++,Ld(n,i),Ia(t,i),On(t,e,null),"")}function Id(n,t,e){let i=Me(n,e);if(!i||e<20||i.card<0)return"Выберите бойца для снаряжения.";if(t===null)return i.gear==null?"У бойца нет снаряжения.":(Ia(n,i),"");if(!zn(t,0,n.items.length-1))return"Нет такого предмета.";let s=n.items[t];return s>=8&&s<=19&&Ut[i.card].traits.includes(s-8)?"У этого бойца уже есть такая особенность.":(Ia(n,i),i.gear=n.items.splice(t,1)[0],"")}function Ca(n,t){return Ir(n,Gs.filter(e=>!Ut[e].locked&&Ut[e].cost===t))}function h0(n){return[Qn(n,6),Qn(n,6)+6]}function dM(n,t){let e=t.stage,i=(h,u,d,f)=>({type:h,name:u,desc:d,value:f}),s=h=>i("item",In[h].name,In[h].desc,h),r=(h,u,d=!1)=>i("card",Ut[h].name+" "+u+"★",d?"Присоединится к отряду. Копии откроются в лавке до конца матча.":Ut[h].desc,{card:h,star:u,open:d}),o=()=>r(Ir(n,Gs.filter(h=>Ut[h].locked&&!t.unlocked.includes(h))),e+1,!0),c=[[()=>i("gold","Клад","Получите 3 ед. янтаря немедленно.",3),()=>i("income","Жила","Получайте по 1 ед. янтаря в течение 5 раундов.",5),()=>r(Ca(n,2),1),()=>s(Qn(n,8)),o],[()=>i("mergeIncome","Плавильня","Дополнительная единица янтаря за каждое из 10 следующих слияний.",10),()=>s(8+Qn(n,12)),()=>{let h=t.field.filter(x=>x?.card>=0&&Ut[x.card].cost<=3).map(x=>x.card),u=Pa(n)<.7?2:3,d=h.filter(x=>Ut[x].cost===u),f=d.length?Ir(n,d):h.length?Ir(n,h):Ca(n,u);return r(f,2)},()=>{let h=h0(n);return i("idol","Идол союза",h.map(u=>tn[u].name).join(" и ")+". Занимает место в отряде.",h)},o],[()=>i("extra","Пятое знамя","Дополнительное место на поле до конца матча.",1),()=>s(20+Qn(n,4)),()=>r(Ca(n,Ir(n,[2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,4,4,4,5])),3),o]][e];return ah(n,c).slice(0,2).map(h=>h())}function dh(n,t){t.quest=[t.maxHp-t.hp,t.merges,t.recruits,t.wins,t.building,t.echo,t.quick,t.shields,t.summons,t.special,t.maxHp-t.hp][t.ruler],t.hp>0&&!t.choices&&t.stage<3&&t.quest>=Ee[t.ruler].goals[t.stage]&&(t.choices=dM(n,t))}function fM(n,t,e){if(!zn(e,0,1)||!t.choices)return"Награда пока недоступна.";let{type:i,value:s,name:r}=t.choices[e];return i==="item"?t.items.push(s):i==="card"?(s.open&&!t.unlocked.includes(s.card)&&t.unlocked.push(s.card),lh(n,t,Ii(n,s.card,s.star))):i==="idol"?lh(n,t,Ii(n,-1,1,{traits:s})):i==="income"&&n.phase==="deploy"?(t.income+=s-1,t.gold++):t[i]+=s,t.stage++,t.rewardNames.push(r),t.choices=null,""}function Lr(n,t,e,i=!1){if(!zn(t,0,3)||!e||typeof e!="object")return"Неизвестный приказ.";let s=n.players[t],{type:r,slot:o,from:a,to:l}=e;if(!s||s.hp<=0||n.phase==="end")return"Ваш отряд больше не участвует.";if(n.phase==="deploy"&&r==="ready")return s.ready=!s.ready,"";if(n.phase==="deploy"&&s.ready)return"Сначала отмените готовность.";if(n.phase==="fight"&&r!=="buy"&&r!=="sell")return"Дождитесь следующей расстановки.";if(n.phase==="result"&&r!=="choice")return"Подождите начала раунда.";let c="";switch(r){case"buy":c=uM(n,s,o,l,i);break;case"move":c=c0(n,s,a,l);break;case"sell":c=Rd(n,s,a);break;case"equip":c=o==null?"Выберите предмет.":Id(s,o,l);break;case"unequip":c=Id(s,null,a);break;case"choice":c=fM(n,s,o);break;case"mark":if(s.ruler!==9||!zn(l,0,39))return"Метка недоступна.";s.mark=l;break;default:return"Неизвестный приказ."}return!c&&!i&&dh(n,s),c}function pM(n,t,e,i,s){let r=Ee[e].hp;return{id:n,name:t,ruler:e,bot:i,hp:r,maxHp:r,place:0,levels:Gs.map(o=>zn(s?.[o],1,6)?s[o]:1),gold:0,bought:0,soldPairs:0,trade:0,extra:0,income:0,mergeIncome:0,overflow:0,wins:0,losses:0,merges:0,roundMerges:0,stacks:0,echo:0,special:0,kills:0,quick:0,recruits:0,building:0,summons:0,shields:0,highest:0,field:Array(40).fill(null),bench:Array(5).fill(null),shop:[],unlocked:[],items:[],pending:[],reports:[],stage:0,quest:0,choices:null,rewardNames:[],tile:null,mark:e===9?17:null,ready:!1,last:null}}function u0({seed:n=1,mod:t,humans:e=[{name:"Страж",ruler:0}],humanOnly:i=!1}={}){if(i&&(e.length<2||e.length>4||e.some(l=>!l)))throw RangeError("Требуется от 2 до 4 участников");let s=i?e.length:4,r={seed:n>>>0,rng:n>>>0,uid:0,round:0,mod:0,players:[],pairs:[],fights:[],phase:"result",pool:[...r0]};r.mod=zn(t,0,19)?t:Qn(r,ln.length),r.order=ah(r,[0,1,2,3].slice(0,s));let o=ah(r,Ee.map((l,c)=>c).filter(l=>!e.some(c=>c?.ruler===l))),a=ah(r,lM.filter(l=>!e.some(c=>c?.name===l)));for(let l=0;l<s;l++){let c=e[l],h=c?zn(c.ruler,0,10)?c.ruler:0:o.pop(),u=c?String(c.name||"Страж "+(l+1)).slice(0,24):a.pop(),d=pM(l,u,h,!c,c?.levels);r.players.push(d),h===6&&d.items.push(23),h===8&&Cd(r,d,5,1),r.mod===3&&d.items.push(Qn(r,8)),r.mod===5&&Cd(r,d,Qn(r,5),2),r.mod===12&&(d.bench[0]=Ii(r,-1,1,{traits:h0(r)}));let f=Ca(r,2);On(d,ch(d,f),Ii(r,f)),r.mod===8&&lh(r,d,Ii(r,Ca(r,3)))}return Ud(r),r}function mM(n){let t=n.order.filter(e=>n.players[e].hp>0);if(t.length===4){let e=(n.round-1)%3+1;return[[t[0],t[e]],t.filter((i,s)=>s!==0&&s!==e)]}if(t.length===3){let e=t[(n.round-1)%3],i=t[n.round%3],s=t[(n.round+1)%3];return[[e,i],[s,i]]}return[t]}function gM(n,t){if(t.ready=!1,t.bought=0,t.roundMerges=0,t.overflow=0,t.gold+=5+(t.ruler===3&&n.round>1?1:0)+t.trade,t.trade=0,t.income>0&&(t.gold++,t.income--),cM(n)&&(t.tile=20+Qn(n,20)),t.ruler===4){let i=[1,3,5,8].indexOf(n.round)+1;i&&Cd(n,t,Qn(n,5),i)}let e=t.bench[4];if(e?.card>=0&&n.round>1){if(n.mod===6){let i=Gs.filter(s=>e.card!==s&&o0(t,s)&&Ut[e.card].cost===Ut[s].cost);Ld(n,e),e.stock=0,e.card=Ir(n,i),Ut[e.card].traits.includes(e.gear-8)&&Ia(t,e)}n.mod===19&&t.pending.push(Ii(n,e.card))}uh(n,t);for(let i of t.pending)lh(n,t,i);t.pending=[],t.shop.length||l0(n,t,!0),dh(n,t)}function Ud(n){if(n.phase==="result"){n.round++,n.phase="deploy",n.fights=[],n.pairs=mM(n);for(let t of Uo(n))gM(n,t);for(let t of Uo(n))t.bot&&Nd(n,t.id)}}function d0(n,t,e){let i=Gs.filter(o=>!Ut[o].locked&&Ut[o].traits[0]===2&&(e==null||Ut[o].cost===e)),s=Ii(n,Ir(n,i)),r=t.bench.indexOf(null);r!==-1?t.bench[r]=s:t.pending.push(s),t.recruits++}function f0(n,t=!0){if(n.phase==="deploy"){n.phase="fight";for(let e of Uo(n)){e.ready=!1;for(let r of e.field)r?.card===-2&&r.building!==5&&(r.fixed=!0);let i=Pn(e),s=Math.min(3,Math.floor(Math.max(...i)/2));if(n.mod===1)for(;e.highest<s;)e.gold+=[1,3,10][e.highest++];for(let r=0;r<Math.min(3,Math.floor(i[2]/2));r++)d0(n,e,2+r);dh(n,e)}n.fights=n.pairs.map(([e,i])=>{let s=a0(n);return{...rh(n.players[e],n.players[i],n.mod,n.round,s,t),seed:s}})}}function vM(n,t,e,i){let s=e.stats[i],r=e.damage[i],o=e.winner===-1?null:e.winner===i;o?(t.wins++,e.duration<10&&t.quick++):o===!1&&t.losses++;let a=o===!1&&t.ruler===0?4+Qn(n,5):0,l=a+(s.gold||0)+(n.mod===13?Pn(t).filter(c=>c>=2).length:0);t.last={win:o,damage:r,gold:a,earned:l,overkill:Math.max(0,r-t.hp)},t.hp=Math.max(0,t.hp-r),t.gold+=l;for(let c of["kills","summons","shields","echo","building","special"])t[c]+=s[c]||0;if(t.stacks+=s.souls||0,t.hp>0){if(t.ruler===2)for(let c=0;c<s.kills;c++)Pa(n)<.4&&d0(n,t);n.mod===15&&zn(s.first,0,Ut.length-1)&&t.pending.push(Ii(n,s.first))}dh(n,t)}function xM(n,t){for(let e of t.shop)n.pool[e]++;t.shop=[];for(let e of[...t.field,...t.bench])Ld(n,e);t.pending=[],t.choices=null}function p0(n){if(n.phase!=="fight")return;let t=Uo(n),e=new Set;n.pairs.forEach((o,a)=>o.forEach((l,c)=>{if(e.has(l)||n.players[l].out)return;e.add(l);let h=n.fights[a],u=n.players[l];vM(n,u,h,c);let d=Object.values(h.stats[c].harm||{}).map(f=>({name:Ut[f.card]?.name||jn[f.building]?.name||(f.card===-3?"Призванный боец":Ee[u.ruler].name),model:f.model||Ee[u.ruler].model,star:f.star||0,amount:Math.round(f.amount)})).sort((f,x)=>x.amount-f.amount);u.reports.push({round:n.round,enemy:o[1-c],duration:h.duration,damage:u.last.damage,win:u.last.win,phantom:a>0&&n.pairs[0].includes(o[1]),out:h.damage[1-c],side:d})}));let i=t.filter(o=>!o.hp).sort((o,a)=>a.last.overkill-o.last.overkill||o.wins-a.wins||n.order.indexOf(a.id)-n.order.indexOf(o.id)),s=t.length;for(let o of i)o.place=s--,xM(n,o);let r=Uo(n);if(n.phase=r.length<=1?"end":"result",r.length===1&&(r[0].place=1),n.mod===8&&n.phase==="result")for(let o=0;o<i.length;o++){let a=2+n.players.length-t.length+o;for(let l of r)l.pending.push(Ii(n,Ca(n,3),a))}}var Ri=n=>n.card<0?1.4:(1.3+Ut[n.card].cost*.72)*1.46**(n.star-1),Do=n=>(Ut[n.card]?.range||1)>1;function i0(n,t){let e=Pn({field:t,ruler:n.ruler}),i=t.filter(o=>!Do(o)).length,s=e.reduce((o,a)=>o+(a>=2?1.38:0)+(a>=4?2:0)+(a>=6?3.5:0),0),r=t.length<2?0:i===0?-1.9:i===t.length?-.9:1;return t.reduce((o,a)=>o+Ri(a),0)+s+r}function Ed(n,t){let e=[];for(let u of No){let d=Me(t,u);d&&d.card!==-2&&(Ia(t,d),e.push(d),On(t,u,null))}e.sort((u,d)=>Ri(d)-Ri(u));let i=e.splice(0,Pr(n,t)),s=i0(t,i);for(let u=0;u<3;u++){let d=!1;for(let f=0;f<i.length;f++)for(let x=0;x<e.length;x++){let _=i[f];i[f]=e[x];let m=i0(t,i);m>s+.08?(s=m,d=!0,e[x]=_):i[f]=_}if(!d)break}i.sort((u,d)=>Ri(d)-Ri(u));let r=n.players[n.pairs.find(u=>u.includes(t.id)).find(u=>u!==t.id)],o=Pn(r)[10]>=2,a=t.id%2===0,l=u=>a?u+4-2*(u%5):u,c=[22,20,24,26,28,21,23].map(l),h=(o?[26,28,32,31,33,30]:[31,38,34,35,27,30]).map(l);if(t.tile!=null){let u=i.filter(f=>!Do(f)),d=n.mod===18&&i.find(Do)||u[0]||i[0];d&&!t.field[t.tile]&&On(t,t.tile,d)}for(let u of i){if(t.tile!=null&&Me(t,t.tile)===u)continue;let f=(Do(u)?h:c).find(x=>!Me(t,x));On(t,f??ch(t,u.card),u)}e.sort((u,d)=>Ri(d)-Ri(u));for(let u=0;u<e.length;u++)On(t,40+u,e[u]);if(n.mod===19||n.mod===6){let u=e.filter(f=>f.card>=0),d=n.mod===19?u[0]:u.at(-1);d&&c0(n,t,40+t.bench.indexOf(d),44)}t.items.sort((u,d)=>+(d>=8&&d<=19)-+(u>=8&&u<=19));for(let u=0;u<t.items.length;){let d=t.items[u],f=d>=8&&d<=19,x=[1,3,4,5,20].includes(d),_,m=-1/0;for(let p of oh){let b=t.field[p];if(!b||b.card<0||b.gear!=null||f&&Ut[b.card].traits.includes(d-8))continue;let M=Ri(b)+(Do(b)!==x?2:0);M>m&&(_=p,m=M)}(_==null||Id(t,u,_))&&u++}if(t.ruler===9){let u=oh.filter(f=>r.field[f]?.card>=0),d=f=>Ut[r.field[f].card].hp*1.5**(r.field[f].star-1);u.sort((f,x)=>d(f)-d(x)),t.mark=u.length?39-u[0]:17}}function s0(n,t){let e=s=>{switch(s.type){case"extra":return 10;case"item":return s.value>=20?8:s.value>=8&&Pn(t)[s.value-8]%2?7:4;case"card":return s.value.star*1.6+Ut[s.value.card].cost*.6+(hh(t,s.value)!=null?2:0);case"income":return t.hp>=6?5:2;case"mergeIncome":return t.hp>=6?5:3;default:return 3}},i=e(t.choices[0])+Pa(n)>=e(t.choices[1])?0:1;Lr(n,t.id,{type:"choice",slot:i})}function Nd(n,t){let e=n.players[t];if(!(n.phase!=="deploy"||!e||e.hp<=0||e.ready)){Ed(n,e);for(let i=0;i<9;i++){for(;e.choices;)s0(n,e);let s=Pn(e),r=La(e)<Pr(n,e),o=Pd.filter(h=>Me(e,h)?.card>=0).sort((h,u)=>Ri(Me(e,h))-Ri(Me(e,u))),a=e.gold+o.reduce((h,u)=>h+Ra(Me(e,u)),0),l=null,c=-1/0;for(let h=0;h<3;h++){let u=Ws(n,e,h);if(u>a)continue;let d=Pi(n,h),f=d?-1:e.shop[h],x=Fo(n,e,h),_=!d&&hh(e,{card:f,star:x})!=null,m=d?0:Ut[f].traits.reduce((P,S)=>P+(s[S]%2?1.8:0),0),p=d?3:Ut[f].cost,b=e.hp<=4,M=r||_||u===0||x===2||m>1.5;if(u>e.gold&&!(r||_||b&&M)||!M&&e.gold<u+3&&!b)continue;let T=p*.65-u*.26+m+(_?6:0)+(x-1)*3+(u>e.gold?-1.5:0)+Pa(n)*(1+e.id*.28);T>c&&(c=T,l={slot:h,cost:u,card:f,match:_})}if(!l||!r&&!l.match&&c<3.2&&e.gold<6&&e.hp>4)break;if(!r&&!l.match&&e.bench.every(Boolean)&&o.length){let h=o.shift();if(Ri(Me(e,h))>4.5&&e.gold<6)break;Rd(n,e,h)}for(let h of o){if(e.gold>=l.cost)break;l.match&&Me(e,h)?.card===l.card||Rd(n,e,h)}if(Lr(n,t,{type:"buy",slot:l.slot}))break;Ed(n,e)}for(;e.choices;)s0(n,e);Ed(n,e),e.ready=!0}}var m0="wardens.conclave.v1",fh=["Медь I","Медь II","Медь III","Серебро I","Серебро II","Серебро III","Золото I","Золото II","Золото III","Алмаз"],ko=[0,100,250,450,700,950,1300,1800,2350,3e3],Da=n=>ko.findLastIndex(t=>t<=n),Dr=n=>n===10?200:100,Fd=()=>{let n=new Date;return n.getFullYear()*12+n.getMonth()};function Bo(){let n;try{n=JSON.parse(localStorage.getItem(m0))}catch{}return yM(n)}function yM(n){let t={name:"Страж",selected:0,open:[0,1],tokens:0,fame:0,best:0,crowns:0,games:0,podium:0,wins:0,marks:Array(29).fill(0),earned:[],history:[],season:Fd(),quality:"auto",musicVolume:24,sfxVolume:58,effects:!globalThis.matchMedia?.("(prefers-reduced-motion:reduce)").matches,music:!0,sound:!0,hints:!0,flat:!1};if(!n||!Array.isArray(n.marks)||!Array.isArray(n.open))return t;let e={...t,...n};return e.season!==Fd()&&(e.fame=Math.min(e.fame,1300),e.earned=e.earned.filter(i=>i<1300),e.season=Fd()),e}function kd(n){try{return localStorage.setItem(m0,JSON.stringify(n)),!0}catch{return!1}}var $s=n=>n.marks.map(t=>1+Math.min(5,Math.floor(t/3))),Bd=[50,100,150,200,250,350,450,550,700,800,950,1100,1250,1300,1450,1600,1800,2e3,2200,2350,2500,2700,2850,3e3],Od=n=>n<1300?20:25;function g0(n,t,e,i,s,r=0,o=null,a=4,l=!0){let h=((a===2?[0,60,-30]:a===3?[0,75,0,-35]:[0,90,45,-20,-40])[t.place]||0)+r,u=n.fame,d=$s(n),f=0,x=0;if(s){n.fame=Math.max(0,u+h),n.best=Math.max(n.best,n.fame),n.games++,n.wins+=+(t.place===1),n.podium+=+(t.place<=2),x=t.wins;for(let p of Bd)if(n.fame>=p&&!n.earned.includes(p)){let b=Od(p),M=Math.min(200-n.tokens,b);n.tokens+=M,f+=M,x+=b-M,n.earned.push(p)}n.crowns+=x;for(let p of new Set(t.field.filter(b=>b?.card>=0).map(b=>b.card)))n.marks[p]+=t.place<=2?2:1}let _=n.fame-u,m={ruler:t.ruler,place:t.place,diff:_,mod:e,round:i,rated:s,stamp:Date.now(),wins:t.wins,matchId:o,size:a};return n.history=[m,...n.history].slice(0,20),l&&kd(n),{...m,tokens:f,crowns:x,ups:$s(n).flatMap((p,b)=>p>d[b]?[b]:[])}}var v0="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",x0=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),t=>v0[t%v0.length]).join("");var Xi=/^https?:$/.test(location.protocol)&&location.pathname.startsWith("/circle/");function _M(n,t){if(typeof BroadcastChannel=="function")try{let s=new BroadcastChannel(n);return s.onmessage=r=>t(r.data),s}catch{}let e=window.localStorage;function i(s){if(s.key!==n||!s.newValue)return;let r;try{r=JSON.parse(s.newValue)}catch{return}t(r)}return window.addEventListener("storage",i),{postMessage(s){e.setItem(n,JSON.stringify(s)),e.removeItem(n)},close(){window.removeEventListener("storage",i)}}}var ph=class{constructor(t,e,i){if(this.host=!t,this.code=t||x0(6),this.id=x0(10),this.receive=i,this.members=[{...e,id:this.id}],this.me=e,this.joined=this.host,this.last=Date.now(),this.active=!0,this.queue=Promise.resolve(),!Xi)this.pipe=_M("wardens-circle-v1-"+this.code,s=>this.message(s)),this.connect();else{this.base="/room/"+this.code+"/"+this.id,this.downSince=this.last;let s=this.pipe=new EventSource(this.base);s.onopen=()=>{this.downSince=0,this.connect()},s.onmessage=r=>{let o;try{o=JSON.parse(r.data)}catch{return}this.message(o)},s.onerror=()=>{this.downSince||=Date.now(),s.readyState===EventSource.CLOSED&&this.finish("lost")}}this.tick=setInterval(()=>this.pulse(),1800)}pulse(){if(!this.active)return;let t=Date.now();if(this.downSince){t-this.downSince>10500&&this.finish("lost");return}if(!this.host){if(t-this.last>10500)return this.finish("lost");this.joined?this.post({type:"ping"},this.owner):this.connect();return}for(let e=this.members.length-1;e>0;e--){let i=this.members[e];!i.dropped&&t-i.last>10500&&this.drop(e)}this.post(this.playing?{type:"ping"}:{type:"lobby",members:this.members})}connect(){this.active&&(this.host?this.playing?this.receive("resync"):this.post({type:"lobby",members:this.members}):this.post({type:"join",member:this.me}))}post(t,e){if(!this.active||this.downSince)return;let i={...t,to:e,from:this.id};if(!Xi){try{this.pipe.postMessage(i)}catch{queueMicrotask(()=>this.finish("lost"))}return}let s=JSON.stringify(i),r=t.type==="leave";this.queue=this.queue.then(async()=>{if(!this.active&&!r)return;let o=new AbortController,a=setTimeout(()=>o.abort(),10500);try{if(!(await fetch(this.base,{method:"POST",headers:{"Content-Type":"application/json"},body:s,keepalive:r,signal:o.signal})).ok)throw Error("offline")}finally{clearTimeout(a)}}).catch(()=>this.finish("lost"))}drop(t){let e=this.members[t];!e||e.dropped||(this.playing?(e.dropped=!0,this.post({type:"disconnected"},e.id),this.receive("drop",t)):(this.members.splice(t,1),this.post({type:"lobby",members:this.members}),this.receive("lobby")))}message(t){if(!(!this.active||!t||t.to&&t.to!==this.id||t.from===this.id)&&!(typeof t.from!="string"||!/^[A-Z2-9]{10}$/.test(t.from))){if(this.host){let e=this.members.findIndex(s=>s.id===t.from),i=this.members[e];if(i?.dropped){t.type==="join"&&this.post({type:"full"},t.from);return}if(i&&(i.last=Date.now()),t.type==="join"){if(!i&&(this.playing||this.members.length===4))return this.post({type:"full"},t.from);if(!i){let s=t.member;if(!s||typeof s.name!="string"||!Number.isInteger(s.ruler)||s.ruler<0||s.ruler>10)return;this.members.push({id:t.from,name:s.name.slice(0,14),ruler:s.ruler,paired:Xi&&s.paired===!0,fame:Number.isSafeInteger(s.fame)?Math.max(0,Math.min(1e6,s.fame)):0,last:Date.now(),levels:Array(29).fill(1)})}this.post({type:"lobby",members:this.members},this.playing?t.from:void 0),this.receive(this.playing?"resync":"lobby");return}if(!i)return;t.type==="action"&&this.playing&&t.action&&typeof t.action=="object"&&this.receive("action",{id:e,action:t.action,round:t.round,phase:t.phase}),t.type==="leave"&&this.drop(e);return}if(!(this.owner&&t.from!==this.owner)){if(t.type==="full")return this.finish("full");if(t.type==="lobby"){let e=t.members;if(!Array.isArray(e)||e[0]?.id!==t.from||!e.some(i=>i?.id===this.id))return;this.owner=t.from,this.members=e,this.joined=!0,this.last=Date.now(),this.playing||this.receive("lobby");return}if(this.owner){if(this.last=Date.now(),t.type==="disconnected")return this.finish("lost");t.type==="state"&&(this.playing=!0,this.receive("state",t)),t.type==="notice"&&this.receive("notice",t.text),t.type==="leave"&&this.finish("leave")}}}}send(t,e,i=!1){if(!this.host||!this.active)return;this.playing=!0;let s=(t.fights||[]).map(({frames:r,...o})=>i?{...o,frames:r}:o);this.post({type:"state",state:{...t,fights:s},left:e,stamp:Date.now()})}finish(t){if(!this.active)return;let e=!t&&this.joined;e&&this.post({type:"leave"},this.owner),this.active=!1,clearInterval(this.tick),Xi&&e?this.queue.finally(()=>this.pipe.close()):this.pipe.close(),t&&this.receive(t)}close(){this.finish()}};var Oo="wardens.circle.access.v1",mh="";function gh(){try{return sessionStorage.getItem(Oo)||localStorage.getItem(Oo)||mh}catch{return mh}}function zd(n="",t=!1){mh=n;try{sessionStorage.removeItem(Oo),(t||!n)&&localStorage.removeItem(Oo),n&&(t?localStorage:sessionStorage).setItem(Oo,n),mh=""}catch{}}var y0=location.origin==="https://zverevyou47-star.github.io";function vh(n,t,e,i){let s=(y0?"https://wardens-circle.ilyachet57.chatgpt.site":"")+"/api/"+n,r=gh();return fetch(s,{method:"POST",headers:{"Content-Type":y0?"text/plain;charset=UTF-8":"application/json"},cache:"no-store",credentials:"omit",redirect:"error",body:JSON.stringify({...t,session:r||void 0}),signal:e,keepalive:i})}async function _0(n,t){let e=new TextEncoder,i=n.normalize("NFC").trim().replace(/ +/g," ").toLowerCase(),s=await crypto.subtle.importKey("raw",e.encode(t),"PBKDF2",!1,["deriveBits"]),r=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:e.encode("wardens:login:v1:"+i),iterations:6e5},s,256);return Array.from(new Uint8Array(r),o=>o.toString(16).padStart(2,"0")).join("")}async function Xs(n){let t=new AbortController,e=setTimeout(()=>t.abort(),12e3);try{let i=await vh("account",n,t.signal,!0);if(!i.ok)throw Error("offline");return await i.json()}finally{clearTimeout(e)}}var w0=["music","sound","flat","effects","hints","wasMusic","wasSound","quality","musicVolume","sfxVolume","selected"],b0=n=>Object.fromEntries(w0.map(t=>[t,n[t]])),M0=(n,t)=>{try{t?localStorage.setItem(n,JSON.stringify(t)):localStorage.removeItem(n)}catch{}},bM=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},xh=class{constructor(t,e,i){this.p=t,this.changed=e,this.notice=i,this.loading=PACK.online,this.id=null,this.pending=[]}adopt(t){if(t.error)throw Error(t.error);let e=this.id;this.active=t.active||null,this.id=t.id||null,this.login=t.login||"",this.signed=!!t.signed,this.id!==e&&(this.key="circle.unsent."+this.id,this.pending=this.id?bM(this.key)||[]:[],this.rev=0),!this.pending.length&&(!this.id&&e&&Object.assign(this.p,Bo()),this.id&&t.rev>=this.rev&&(Object.assign(this.p,t.profile),this.rev=t.rev,this.last=b0(this.p)))}async refresh(){if(!(!PACK.online||this.busy)){if(this.pending.length)return this.flush();this.busy=!0;try{let t=gh(),e=await Xs({op:"read"});!this.pending.length&&gh()===t&&(t&&!e.signed&&zd(),this.adopt(e)),this.offline=!1}catch{this.offline=!0}finally{this.busy=!1,this.loading=!1,this.changed()}this.pending.length&&this.flush()}}async authenticate(t,e,i,s,r){if(this.busy||this.pending.length)return"Идёт синхронизация. Попробуйте через мгновение.";this.busy=!0;try{if(t!=="logout"&&(!e||!i))return"Введите логин и пароль.";if(t==="register"&&(i.length<8||!i.trim()))return"Придумайте пароль от 8 символов.";let o=t==="logout"?void 0:await _0(e,i),a=await Xs({op:t,name:e,proof:o,guest:r});return a.error?a.error:t!=="logout"&&!(a.session&&a.id)?"Обновите страницу и повторите вход.":(zd(a.session,s),this.adopt(a),this.offline=!1,this.changed(),"")}catch{return"Не удалось связаться с сервером. Повторите попытку."}finally{this.busy=!1,this.pending.length&&this.flush()}}async user(t,e,i){if(this.busy||this.pending.length)return this.notice("Идёт синхронизация. Повторите через мгновение."),!1;this.busy=!0;try{let s=await Xs({op:t,name:e,id:this.id,guest:i});return s.error?(this.notice(s.error),!1):s.id?(this.adopt(s),this.offline=!1,this.changed(),!0):(this.notice("Войдите снова."),!1)}catch{return this.notice("Нет связи с сервером. Повторите попытку."),!1}finally{this.busy=!1}}save(){let t=b0(this.p),e={};for(let i of w0)t[i]!==this.last?.[i]&&(e[i]=t[i]);this.last=t,Object.keys(e).length&&this.queue({op:"patch",values:e})}queue(t){this.pending.push({...t,id:this.id}),M0(this.key,this.pending),this.flush()}async flush(){if(!(this.busy||!this.id||!this.pending.length)){this.busy=!0;try{for(;this.pending.length;){let t=await Xs(this.pending[0]);if(t.error&&(this.notice(t.error,4e3),t.error.includes("Войдите")||t.error.includes("Аккаунт"))){this.adopt(await Xs({op:"read"}));break}this.pending.shift(),M0(this.key,this.pending.length?this.pending:null),this.pending.length||this.adopt(t.error?await Xs({op:"read"}):t)}this.offline=!1}catch{this.offline||this.notice("Нет связи. Сохранение повторится автоматически.",3200),this.offline=!0}finally{this.busy=!1,this.changed(),this.pending.length&&setTimeout(()=>this.flush(),4500)}}}};function S0(n,t,e){let i=n.players[t],s=typeof structuredClone=="function"?structuredClone(i):JSON.parse(JSON.stringify(i)),r={...n,players:n.players.slice(),uid:n.uid??-1e5,pool:Array(29).fill(0)};r.players[t]=s;for(let o of e){if(s.blind)return{error:"Дождитесь открытия тайного обоза."};if(o.type==="ready"&&!s.ready&&s.choices)return{error:"Сначала выберите дар."};if(o.type==="buy"){if(s.shopPending)return{error:"Лавка обновляется…"};if(Pi(n,o.slot)){let l=Ws(n,s,o.slot);if(s.gold<l)return{error:"Не хватает янтаря."};if(s.ready)return{error:"Сначала отмените готовность."};s.blind=s.shopPending=!0;continue}}let a=Lr(r,t,o,!0);if(a)return{error:a};o.type==="buy"&&(s.shopPending=!0)}return delete r.pool,{state:r}}var Gd="wardens.queue.2",MM=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),n=>n.toString(16).padStart(2,"0")).join(""),yh=()=>{try{let n=sessionStorage.getItem(Gd);return/^[a-f0-9]{48}$/.test(n)?n:null}catch{return null}};function Vd(n){try{n?sessionStorage.setItem(Gd,n):sessionStorage.removeItem(Gd)}catch{}}var Hd=(n,t,e=!1)=>vh("circle",n,t,e),_h=class{constructor(t){this.host=!1,this.online=!0,this.active=!0,this.emit=t,this.seq=0,this.buffer=[],this.revision=0,this.failures=0,this.game=null,this.waiting=!0,this.networkSlow=!1,this.members=[],this.elapsed=0,this.count=0,this.started=Date.now(),this.pending=null,this.timer=0,this.flight=0,this.aborter=null,this.cancelled=!1,this.focus=()=>{!document.hidden&&!this.aborter&&this.active&&this.send()},document.addEventListener("visibilitychange",this.focus),window.addEventListener("online",this.focus)}start(t,e,i){this.token=t==="resume"?yh():MM(),this.first={cmd:t==="resume"?"sync":t,ruler:e.selected,name:e.name,code:i},this.resuming=t==="resume"||t==="transfer",this.private=["create","join"].includes(t),Vd(this.token),this.send()}pack(t,e,i){let[s,...r]=i;return{cmd:"order",action:s,after:r,round:t.round,phase:t.phase,bought:t.players[e].bought,seq:++this.seq}}order(t,e,i){if(!this.active||!this.playing||this.buffer.length>=8)return{error:"Ожидаем ответ сервера…"};let s=S0(t,e,[i]);return s.error||(this.pending?this.buffer.push(i):(this.pending=this.pack(t,e,[i]),this.emit("orders",!0),this.send())),s}launch(){!this.active||this.pending||(this.pending={cmd:"launch"},this.send())}cancel(){if(!(!this.active||this.cancelled)){if(this.resuming){this.close(!1),this.emit("closed");return}if(this.cancelled=!0,this.first&&this.aborter){this.withdraw=this.aborter,this.aborter=null,this.close(!1),this.emit("closed");return}this.first=null,this.pending={cmd:"cancel"},this.send()}}request(t){return{v:2,token:this.token,game:this.game,revision:this.revision,...t}}async send(){if(!this.active)return;clearTimeout(this.timer);let t=++this.flight;this.aborter?.abort();let e=this.aborter=new AbortController,i=setTimeout(()=>e.abort(),7800),s=performance.now(),r;try{let c=await Hd(this.request(this.pending||this.first||{cmd:"sync"}),e.signal);if(!c.ok)throw Error("offline");if(r=await c.json(),r.kind==="retry")throw Error("busy")}catch{if(!this.active||this.flight!==t)return;if(++this.failures===1&&this.emit("slow",!0),this.cancelled){this.close(),this.emit("closed");return}if(this.failures>=6&&!this.playing){this.close(),this.emit("error","Сервер недоступен. Проверьте соединение и повторите поиск.");return}this.timer=setTimeout(()=>this.send(),Math.min(4e3,400*2**this.failures));return}finally{clearTimeout(i),this.aborter===e&&(this.aborter=null),this.withdraw===e&&Hd(this.request({cmd:"leave"}),void 0,!0).catch(()=>{})}if(!this.active||this.flight!==t)return;this.failures&&this.emit("slow",!1);let o=this.pending;if(this.failures=0,this.pending=null,this.first=null,r.kind==="left"||r.kind==="error"||r.kind==="lost"){this.close(!1),r.kind==="left"?this.emit("closed"):this.emit("error",r.message||"Не удалось найти участников");return}if(this.resuming=!1,r.kind==="wait"){this.code=r.code||"",this.private=!!r.code,this.count=r.count,this.members=r.members,this.id=r.id,this.owner=r.id===0,this.wait=r.wait,this.startAt=Date.now()+(r.wait||0),this.elapsed=r.elapsed||0,Math.abs(Date.now()-this.started-this.elapsed*1e3)>1600&&(this.started=Date.now()-this.elapsed*1e3),this.emit("queue",this),this.timer=setTimeout(()=>this.send(),this.wait==null?1400:Math.min(1e3,this.wait+50));return}if(r.kind!=="match"){this.close(),this.emit("error","Проверьте соединение.");return}this.playing=!0,this.waiting=!1,this.private=!!r.private,this.id=r.id,this.game=r.game,this.revision=r.revision,this.seq=r.sequence;let a=r.state;if(a){this.phase=a.phase;let c=this.replayRound===a.round&&this.replays?.length;if(a.fights.length){if(!c){let h=a.players.map((u,d)=>({...u,...a.before?.[d]}));this.replays=a.fights.map((u,d)=>{let[f,x]=a.pairs[d];return rh(h[f],h[x],a.mod,a.round,u.seed).frames}),this.replayRound=a.round}a.fights.forEach((h,u)=>{h.frames=this.replays[u]})}else this.replays=null,this.replayRound=0}if(o?.cmd==="order"){let c=this.buffer.splice(0);if(c.length&&!r.error)if(!a||a.phase!==o.phase||a.round!==o.round||r.sequence!==o.seq||a.players[this.id].place)r.error="Расстановка завершена. Последние действия не приняты.";else{let h=S0(a,this.id,c);h.error?r.error=h.error:(this.pending=this.pack(a,this.id,c),r.state=h.state)}this.pending||this.emit("orders",!1)}if(r.left=Math.max(0,r.left-Math.min(.45,(performance.now()-s)/2e3)),this.emit("game",r),r.error&&this.emit("notice",r.error),this.phase==="end"){Vd(null),this.close(!1);return}if(!this.active)return;if(this.pending){this.send();return}let l=this.phase==="deploy"?890:2100;this.timer=setTimeout(()=>this.send(),Math.max(180,Math.min(l,r.left*1e3+60)))}close(t=!0){this.active&&(this.active=!1,this.aborter?.abort(),clearTimeout(this.timer),document.removeEventListener("visibilitychange",this.focus),window.removeEventListener("online",this.focus),yh()===this.token&&Vd(null),t&&Hd(this.request({cmd:this.playing?"leave":"cancel"}),void 0,!0).catch(()=>{}))}};var I0=Og(C0(),1);function $d(n){let t=new URL(PACK.online?location.pathname:PACK.url+"/",PACK.online?location.href:PACK.url);return n&&t.searchParams.set("room",n),t.href}var R0="",Wd="";function P0(n){let t=$d(n);if(R0===t)return Wd;let e=(0,I0.default)(0,"M");e.addData(t,"Byte"),e.make();let i=e.getModuleCount(),s=i+8,r="";for(let o=0;o<i;o++)for(let a=0;a<i;){if(!e.isDark(o,a)){a++;continue}let l=a;do a++;while(a<i&&e.isDark(o,a));r+="M"+(l+4)+" "+(o+4)+"h"+(a-l)+"v1H"+(l+4)+"z"}return R0=t,Wd='<svg class="scan" viewBox="0 0 '+s+" "+s+'" role="img" aria-label="QR-код для входа в комнату" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+r+'" fill="#07182b"/></svg>',Wd}var L0={gear:"M10 2H14L15 5 18 6 21 5 23 9 20 11V14L22 16 20 20 17 19 15 20 14 23H10L9 20 6 19 4 20 2 17 4 14V10L1 8 3 5 6 6 9 5ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12Z",copy:"M3 16V3H15V6 M8 8H21V22H8Z M11 12H18 M11 16H17",ping:"M12 22S4 14 4 10A8 8 0 1 1 20 10Q20 14 12 22ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10Z",crest:"M12 1 4 5V13Q4 18 12 23Q20 18 20 13V5Z M12 4V19M8 16 12 12 16 16M8 10 12 6 16 10M2 3 6 1M22 3 18 1",bow:"M3 4Q18 3 20 21L3 4M3 21 21 3M16 3H21V8M4 17 7 20",frost:"M12 2V22M3 7 21 17M3 17 21 7M9 4 12 7 15 4M9 20 12 17 15 20M4 11 8 10 7 6M20 13 16 14 17 18M4 13 8 14 7 18M20 11 16 10 17 6",sword:"M3 21 9 15M4 12 12 20M7 14 17 3 22 2 21 7 10 17M4 18 6 20",dark:"M12 2Q20 10 20 14A8 8 0 0 1 4 14Q4 10 8 7L9 12Q14 9 12 2ZM12 13 9 17 12 21 15 17Z",song:"M9 17V5L21 2V14M9 9 21 6M9 17A3.5 3 0 1 1 2 17A3.5 3 0 1 1 9 17M21 14A3.5 3 0 1 1 14 14A3.5 3 0 1 1 21 14",hammer:"M4 19 13 10 16 13 7 22ZM7 6 11 2 22 13 18 17ZM4 8 9 3M17 20 24 13",heart:"M12 21 3 12C-1 6 6 0 12 7C18 0 25 6 21 12Z",target:"M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12 M12 1V7M23 12H17M12 23V17M1 12H7 M14 12A2 2 0 1 1 10 12A2 2 0 1 1 14 12",shield:"M12 2 21 5V11Q21 17 12 22Q3 17 3 11V5Z M12 6V17M7 10H17",trap:"M3 7 7 13 10 6 13 13 17 6 21 12M3 17 6 20H18L21 17M2 3H7M22 3H17",arrow:"M2 12H21M15 5 22 12 15 19M2 8 6 12 2 16M7 8 11 12 7 16",star:"M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9Z M4 4 6 6M20 4 18 6M4 20 6 18M20 20 18 18",bolt:"M13 1 4 14H11L10 23 21 9H14Z",tower:"M4 22H20M6 22 8 10 5 8V3H8V6H11V3H13V6H16V3H19V8L16 10 18 22M8 11H16M11 21V17Q12 15 13 17V21",coins:"M19 11A8 8 0 1 1 3 11A8 8 0 1 1 19 11M11 6 8 11 11 16 14 11ZM22 9Q24 21 11 22",crown:"M3 6 8 11 12 3 16 11 21 6 18 18H6ZM6 21H18",map:"M2 5 9 2 15 5 22 2V19L15 22 9 19 2 22ZM9 2V19M15 5V22",sound:"M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19",mute:"M3 9H7L12 4V20L7 15H3ZM16 10 22 16M22 10 16 16",expand:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",help:"M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12 M9 9A3 3 0 1 1 13 12Q12 12 12 14 M12 17V17.5",close:"M5 5 19 19M19 5 5 19",check:"M3 12 9 18 21 5",flask:"M8 3H16M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M7 15H17",bomb:"M15 9 17 6 14 4 11 7A7.5 7.5 0 1 0 15 9M16 5Q16 1 20 3M21 6 22 8M7 11 6 13",team:"M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8 M5 21V19Q5 14 12 14Q19 14 19 19V21M3 6Q7 7 4 12M1 19Q1 15 4 15M21 6Q17 7 20 12M23 19Q23 15 20 15",gate:"M3 20V4H14V7M14 17V20H3M10 12H22M18 8 22 12 18 16",tree:"M12 1 5 10 9 10 3 18H21L15 10H19ZM12 18V23",wave:"M1 9Q4 13 8 9T16 9T24 9M1 15Q4 19 8 15T16 15T24 15",eye:"M2 12Q12 -2 22 12Q12 26 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12"},de=(n,t=22)=>'<svg width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(L0[n]||L0.star)+'"/></svg>';var Di="#ffd77d",bh="#de933a",zo="#8ab1cf",qs="#fff2ca",cn="#192439",te=(n,t,e="",i=1.5)=>'<path d="'+n+'" fill="'+t+'"'+(e?' stroke="'+e+'" stroke-width="'+i+'"':"")+"/>",Li=(n,t,e=2)=>te(n,"none",t,e),Ur=(n,t,e,i)=>'<circle cx="'+n+'" cy="'+t+'" r="'+e+'" fill="'+i+'"/>',Ui=(n,t,e,i)=>'<g transform="translate('+n+" "+t+") scale("+e/6+')">'+te("M0-8 6 0 0 8 -6 0Z",i,cn)+te("M0-6 4 0 0-1 -4 0Z","#ffffff92")+te("M0 0 4 1 0 6Z","#00000060")+"</g>",ti=[],Xd=Li("M9 55 38 26","#612e28",8)+Li("M9 54 38 25","#b96935",4)+Li("M14 46 19 51M19 41 24 46M24 36 29 41",Di,2);ti[0]=Xd+te("M28 34 31 16 58 5 48 32 30 37 40 24Z",zo,cn,3)+te("M30 33 32 17 58 5Z",qs)+te("M35 32 57 7 47 28Z","#5ce8ee")+Li("M22 30 36 43",Di,5)+Ui(30,34,6,"#43c9ea");ti[1]=te("M32 4 39 15 54 10 49 25 61 32 49 39 54 54 39 49 32 61 25 49 10 54 15 39 3 32 15 25 10 10 25 15Z",Di,cn,3)+Ur(32,32,19,zo)+Ur(32,32,15,"#174474")+te("M32 14 35 28 49 32 35 36 32 50 29 36 15 32 29 28Z","#a7fbff")+Ui(32,32,7,"#4de5fe");ti[2]=Xd+te("M7 39Q13 1 45 7L59 16 44 24Q35 53 7 47Q28 40 26 24Z",zo,cn,3)+te("M8 37Q15 4 45 8L57 16Q22 10 8 37Z",qs)+te("M8 47Q34 42 39 18L45 22Q36 49 8 47Z","#d4e4ee")+Ui(36,25,7,"#ff6921");ti[3]=[0,1,2,3].map(n=>'<g transform="translate('+(13+11*n)+" "+(51-11*n)+') rotate(42)"><rect x="-6" y="-10" width="12" height="20" rx="6" fill="none" stroke="'+(n%2?zo:Di)+'" stroke-width="5"/></g>').join("")+te("M42 13 54 5 61 12 57 31 49 19Z",qs,cn)+Ui(23,39,5,"#ff6361");ti[4]=te("M33 2Q59 21 54 39L60 30Q64 54 33 60Q2 54 8 29L15 34Q8 25 24 12L27 25Q38 16 33 2Z","#fa5a23",cn,3)+te("M35 15Q53 37 44 50L55 43Q47 59 30 56Q9 51 18 29L26 40Z","#ffb22e")+Ui(32,41,12,qs);ti[5]=te("M24 9H40V22L53 40Q56 55 40 58H24Q8 55 11 40L24 22Z","#4aaf90",cn,3)+te("M14 36Q31 27 50 36L52 46Q47 56 33 56Q13 56 13 44Z","#4ff58d")+Li("M26 26 18 39M28 52H38","#e3ffff",3)+te("M20 6H44V15H20Z",Di,cn)+Li("M31 33V49M23 41H39",qs,4);ti[6]=te("M17 7 49 15Q56 49 12 60Q34 38 12 25Z","#eadab2",cn,3)+te("M45 16Q52 42 18 57Q41 36 34 17Z",zo)+Li("M16 19 47 27",bh,9)+Li("M16 15 47 23",Di,3)+Ui(32,21,7,"#e93953");ti[7]=te("M28 5Q48 5 51 29L59 56 41 48 29 59 9 53 16 28Q14 9 28 5Z","#6e39ad",cn,3)+te("M28 8 17 48 28 53 39 42 55 50 49 32 41 16Z","#ad6cfa")+te("M19 23Q33 1 45 22L37 33 26 33Z",cn)+Li("M24 21 29 23M35 23 40 21","#80fdff",2.4)+Ui(32,35,6,"#ffd965");ti[20]=te("M32 4 57 15 53 42 32 61 11 42 7 15Z",bh,cn,3)+te("M32 9 52 18 48 39 32 54 16 39 12 18Z","#324970",Di,2)+te("M32 11V52L47 38 51 18Z","#5e91b3")+te("M13 21 32 31 51 21 48 31 32 40 16 31Z",Di)+Ui(32,30,7,"#ff584a");ti[21]=Xd+te("M23 38 30 20 59 5 46 34 27 42Z","#9a7aff",cn,3)+te("M26 36 31 21 59 5Z",qs)+te("M29 36 53 12 42 30Z","#e6b2ff")+Li("M14 28 37 51",bh,8)+Li("M15 26 39 50",Di,3)+Ui(26,39,6,"#ad49ff");ti[22]=Ur(32,32,26,"#155780")+te("M6 38Q2 13 32 6L23 14Q42 1 58 24Q44 13 35 22Q51 23 48 39Q45 50 30 45Q45 39 36 32Q28 24 19 35L23 29Q12 37 18 47Z","#6be8ff")+te("M59 27Q59 55 29 58L36 51Q15 60 7 38Q22 48 27 39Q14 30 33 25Q24 33 34 39Q49 50 59 27Z","#cbf8ff")+Ui(32,33,5,"#54baff");ti[23]=te("M7 37Q25 37 27 15L56 4Q36 22 51 30Q40 51 13 58Q31 47 32 34Z",Di,cn,3)+te("M8 29 12 10 20 21 38 9 22 29Z","#d5faff")+te("M11 53Q22 45 29 31L15 37Z",qs)+te("M37 33Q59 30 54 48L42 42Z",qs)+Ui(34,26,8,"#ff6c30");function D0(n,t,e,i){let s=ti[n];return!s&&e&&(s=te("M14 31 9 58 22 52 29 59 33 36 39 57 46 52 55 57 50 30Z",i,cn,3)+te("M32 3 51 12 56 32 44 46 22 46 8 32 13 12Z",bh,cn,3)+Ur(32,25,20,Di)+Ur(32,25,17,cn)+Ur(32,25,14.5,i)+Ur(32,25,13,"#152237")+'<g transform="translate(21 14)" style="color:'+i+'">'+e+"</g>"),'<svg class="relicIcon" aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 64 64" fill="none" stroke-linejoin="round" stroke-linecap="round">'+(s||"")+"</svg>"}var N0='<svg viewBox="0 0 40 40" width="32" height="32" fill="currentColor" aria-hidden="true"><g id="blade"><path d="M3 3l8 2 17 18-4 4L6 10Zm4.5 4 17.7 18 1.4-1.6Z" fill-rule="evenodd"/><path d="m22 30 9-9 3 2-4 4 7 6-4 4-6-7-3 3Z"/></g><use href="#blade" transform="translate(40 0) scale(-1 1)"/></svg>',wM={К:"M1 0H30L26 5L24 40L28 38L51 7L48 0H73L63 7L36 42L67 86L76 93H50L24 53L25 86L31 93H1L7 86L8 7Z",Р:"M2 0H41C79 0 84 54 40 57L24 58L25 86L32 93H1L7 86L8 7ZM25 8L24 50H34Q53 50 53 29Q53 8 34 8Z",У:"M0 0H31L27 6L46 49L63 6L58 0H81L74 7L42 77C35 95 26 98 11 92L8 71L15 79Q27 90 37 65L7 7Z",Г:"M1 0H67L65 23L55 9L25 8L26 86L33 93H1L7 86L8 6Z",З:"M5 6C25-6 63-4 63 21Q63 37 44 43C78 48 78 90 39 94Q20 97 3 88L1 64C13 94 48 94 48 68Q48 50 20 48L19 40Q44 39 44 22C44 2 18 1 5 26Z",Н:"M1 0H31L25 6L24 39H60L59 6L53 0H83L77 6L76 86L83 93H53L59 86L60 49H24L25 86L31 93H1L7 86L8 6Z",А:"M0 93L8 85L41-4L47 1L80 86L88 93H55L61 86L54 66H26L19 86L24 93ZM29 57H51L40 25Z",М:"M0 93L7 85L11 7L5 0H32L56 61L79 0H106L100 7L104 86L111 93H80L86 85L83 17L52 95L48 90L19 18L17 86L24 93Z",Ё:"M1 0H67L68 22L57 9L25 8L24 39H48L55 32V55L48 48H24L25 85L58 83L71 67L67 93H1L7 86L8 6ZM17-15L24-22L31-15L24-8ZM40-15L47-22L54-15L47-8Z"},U0={К:76,Р:72,У:81,Г:68,З:69,Н:84,А:88,М:111,Ё:72},Mh=(n,t,e)=>{let i=Array.from(n).reduce((r,o)=>r+U0[o]+3,-3),s=0;return`<g transform="translate(${(568-i*e)/2} ${t}) scale(${e})">${Array.from(n,r=>{let o=s;return s+=U0[r]+3,`<path transform="translate(${o})" d="${wM[r]}"/>`}).join("")}</g>`},F0=`<svg class="wordmark" viewBox="0 0 568 233" fill-rule="evenodd" aria-hidden="true">
 <defs>
 <linearGradient id="moonstone" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fffdea"/><stop offset=".46" stop-color="#fff2d6"/><stop offset=".52" stop-color="#f8dfa3"/><stop offset="1" stop-color="#ffefc7"/></linearGradient>
 <linearGradient id="goldleaf" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffecb3"/><stop offset=".33" stop-color="#ffda88"/><stop offset=".56" stop-color="#edb65f"/><stop offset=".85" stop-color="#ffda84"/><stop offset="1" stop-color="#e99636"/></linearGradient>
 <g id="letters">${Mh("КРУГ",9,1.03)}${Mh("ЗНАМЁН",133,1.02)}</g>
 <path id="wing" d="M4 62L84 59L91 53L99 61L91 69L83 63ZM49 71L78 70L92 78L108 62L92 46L80 52L50 51L89 47L92 43L113 62L92 81L77 73Z"/>
 </defs>
 <g fill="#e1ac59"><use href="#wing"/><use href="#wing" transform="translate(568 0) scale(-1 1)"/></g>
 <use href="#letters" transform="translate(0 5)" fill="#52301d" stroke="#351909" stroke-width="3"/>
 <use href="#letters" transform="translate(0 3)" fill="#ae6722" stroke="#93502a" stroke-width="2"/>
 <g stroke="#ffeda9" stroke-width=".92" fill="url(#moonstone)">${Mh("КРУГ",9,1.03)}</g>
 <g stroke="#ffebae" stroke-width="1" fill="url(#goldleaf)">${Mh("ЗНАМЁН",133,1.02)}</g>
 </svg>`,qd=`<svg class="sigil" viewBox="0 0 500 500" fill="none" stroke="currentColor" aria-hidden="true">
 <circle cx="250" cy="250" r="220" stroke-width=".65"/><circle cx="250" cy="250" r="214" stroke-dasharray="2 7"/>
 <circle cx="250" cy="250" r="200"/><circle cx="250" cy="250" r="196" opacity=".6" stroke-width=".6"/>
 ${Array.from({length:12},(n,t)=>`<g transform="rotate(${t*30} 250 250)"><path d="M250 6L260 40L250 55L240 40Z"/><path d="M250 22L254 39L250 45L246 39Z" fill="currentColor"/></g>`).join("")}</svg>`;var hn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Vn=(n,t="")=>`<i class="art p-${n} ${t}"></i>`,Yd=["hammer","crest","coins","dark","tree","bolt","sword","shield","bow","star","eye","bomb"],Sh=["#ff9b59","#7cdafa","#f8c253","#c49cf5","#aade82","#6fc6ff","#ff836f","#7cdacd","#e0e968","#cda7fd","#ec91be","#ffb984"],SM=n=>n>=8&&n<20?Yd[n-8]:["arrow","shield","hammer","trap","flask","heart","sword","dark"][n]||["crest","sword","wave","bow"][n-20]||"star",Ua=(n,t=26)=>D0(n,t,n>=8&&n<20?de(SM(n),22):null,Sh[n-8]),Ho=n=>"★".repeat(n),Vo='<svg viewBox="0 0 24 28" class="amber" aria-hidden="true"><path fill="#dc821a" stroke="#ffda77" stroke-width="1.5" d="M12 1L21 8 20 20 12 27 3 21 2 9Z"/><path fill="#fff3a8" d="M12 2L8 10 3 9Z"/><path fill="#ffb623" d="M12 2L17 10H8Z"/><path fill="#fff9b0" d="M8 10H17L12 21Z"/><path fill="#9d4713" d="M20 20L12 26 17 10Z"/></svg>',Nr=(n,t=!0)=>`<span class="trait" style="--d:${Sh[n]}">${de(Yd[n],15)}${t?tn[n].name:""}</span>`,yt=(n,t,e="",i=e,s="")=>`<button data-a="${n}" class="${s} ${e?"":"ico"}" title="${hn(i||e)}" aria-label="${hn(i||e)}">${t?de(t,19):""}${e?`<span>${e}</span>`:""}</button>`,Th='<svg viewBox="0 0 58 66" width="50" height="58" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 11 29 3 53 11V33Q53 49 29 63Q5 49 5 33ZM10 15 29 9 48 15V33Q48 45 29 57Q10 45 10 33Z"/><path fill="currentColor" stroke="none" d="M29 12 16 31 25 27 14 43 27 37 29 53 31 37 44 43 33 27 42 31Z"/></svg>';var TM=n=>yt("audio",n.sound||n.music?"sound":"mute","",n.sound||n.music?"Выключить звук":"Включить звук")+yt("settings","gear","","Настройки")+(document.fullscreenEnabled&&document.documentElement.requestFullscreen?yt("fullscreen","expand","","На весь экран"):""),Na=n=>`<b class="hp">${de("heart",15)} ${n}</b>`,qi=(n,t="")=>Vn(Ee[n].model,"portrait "+t),k0=n=>String(n).slice(0,14);function B0(n,t){let e=Da(n.fame),i=ko[e+1];return`<header class="mast">
 <button class="identity" data-a="profile" aria-label="Ваш профиль">${Th}
 <span><b>${PACK.online&&!t?.id?t?.signed?"Профиль":"Войти":hn(n.name)}</b><small>${t?.id?'<i class="connected"></i>':""}${fh[e]} &nbsp; ${de("star",13)} ${n.fame}</small></span></button>
 <div class="tools">${yt("guide","help","Как играть")}${TM(n)}</div></header>
 <section class="lure">
  <div class="overline"><i></i>Стражи рубежа<i></i></div>
  <h1 aria-label="Круг знамён">${F0}</h1>
  <div class="launch">
    <button data-a="${t?.active?"transfer":"find"}" class="find" aria-label="${t?.active?"Продолжить матч":"Найти игру"}">${N0}<span><b>${t?.active?"Продолжить":"Найти игру"}</b><small>${t?.active?"Матч на другом устройстве":"Онлайн · 4 игрока"}</small></span></button>
  </div>
  <div class="modes">${yt("room","team","С друзьями")}${yt("play","shield","С ботами","Турнир с тремя ботами")}</div>
  <button data-a="practice" class="practice">${de("target",18)} Тренировка</button>
 </section>
 <div class="showman">${qd}<canvas id="figure" tabindex="0" role="button" aria-label="Предводитель. Нажмите для показа действия или потяните для поворота"></canvas><div id="still"></div></div>
 <section id="chair"></section>
 <footer class="homeline">
  <div class="docket">${yt("ranking:0","crown","Рейтинг","Общий рейтинг игроков","ladderButton")}${yt("road","star","Путь славы","Награды и лиги")}${yt("book","map","Летопись","Бойцы, кланы и предметы")}</div>
  <div class="rail"></div>
  <button class="seals" data-a="rulers">${de("crown",19)}<span>Предводители</span> <b>${n.open.length} / ${Ee.length}</b><i></i>${de("star",16)} ${n.tokens}</button>
 </footer>`}var AM=["После поражения даёт 4–8 ед. янтаря.","Первые два слияния в раунде дают по 2 ед. янтаря.","Вольница +1. Шанс найма за добивание — 40%.","Со 2-го раунда даёт +1 место и по 1 ед. янтаря.","Строит и улучшает башни. В отряде до 5 бойцов.","Эхо изгоняет врага на 6-й секунде боя.","Дарит реликвию «Коготь сокола» в начале матча.","На 5-й и 15-й секундах даёт раненому бойцу щит.","Прах +1. Маяк душ призывает бойцов.","Бьёт по метке. В центре метки урон удвоен.","Кузня +1. Каждое поражение ускоряет отряд на 12%."];function O0(n){let t=n.selected,e=Ee[t],i=n.open[(n.open.indexOf(t)+1)%n.open.length];return`<div class="heroName"><div class="nameRule"><i></i>Предводитель<i></i></div>
 <button data-a="rulers" title="${hn(e.desc)}" class="change"><b>${e.name} ${Na(e.hp)}</b><span>${AM[t]}</span></button>
 </div><button class="switch" data-a="next" title="Сменить предводителя" aria-label="Сменить предводителя">${qi(i)}${de("team",16)}</button>`}var z0=(n,t)=>`<i class="meter"><u style="width:${Math.min(100,n/Math.max(1,t)*100)}%"></u></i>`;function Ie(n,t,e="close"){return`<header class="pophead"><h2>${n}</h2>${e?yt(e,"close","","Закрыть"):""}</header><div class="popbody">${t}</div>`}function V0(){return Ie("Первый поход",`<div class="tutorial"><div class="demomatch">${Vn(Ut[0].model)}<b>+</b>${Vn(Ut[0].model)}${de("arrow",25)}<div>${Vn(Ut[0].model)}<b>★★</b></div></div>
 <h3>Последнее знамя</h3><p>Для сетевой партии нажмите «Найти игру». В общем поиске нужны ровно четыре игрока. С друзьями можно играть вдвоём, втроём или вчетвером. В сетевом матче участвуют только люди. Все бойцы начинают с первого уровня. В каждой паре войска сражаются сами. За поражение предводитель теряет 1 здоровье и ещё по 1 за каждого уцелевшего бойца врага. При ничьей оба теряют 1 здоровье. При нуле вы выбываете. Когда остаётся трое, один играет с копией отряда соперника. Этот бой засчитывается только ему. В общем поиске за первые два места дают славу и очки рейтинга. В комнате друзей рейтинг не меняется.</p>
 <h3>1. Нанимайте за янтарь ${Vo}</h3><p>Нажмите карту или перетащите её на свою половину. Наведите курсор на бойца или нажмите значок «i» на телефоне. Вы увидите клан, класс и навык. После покупки вся тройка сменится. За раунд вы получаете 5 янтаря. Неизрасходованное остаётся. У всех общий запас копий. Лимит отряда растёт по раундам от 2 до 6. В резерве всегда 5 мест.</p>
 <h3>2. Соединяйте пары</h3><p>Два одинаковых бойца одного ранга автоматически дают следующую звезду и 1 янтарь. Всего четыре звезды. Разные бойцы с общим знаком включают бонусы за 2, 4 и 6. Резерв в расчёт не входит.</p>
 <h3>3. Защитите тыл</h3><p>Ставьте крепких бойцов ближе к середине, а стрелков позади. Переносите фигуры пальцем или выберите бойца и укажите клетку. Чтобы продать, выберите его и нажмите «Продать» либо перетащите в лавку.</p>
 <h3>4. Заберите награду</h3><p>Выполняйте задание предводителя. На каждом из трёх этапов выбирайте один из двух даров. Перетащите снаряжение на бойца. Поменять предмет можно во время расстановки.</p>
 <h3>5. Начните бой</h3><p>Нажмите «К бою» или дождитесь отсчёта. В сражении доступна торговля из резерва. Новые пары сольются перед следующей расстановкой. Переключайтесь между полями через портреты. В тренировке доступны все предводители и условия без ограничения времени на расстановку.</p>
 <p class="muted">1, 2, 3 — покупка · Пробел — готовность · P — пауза в одиночной игре · Esc — назад</p></div>${yt("close","check","Понятно","Понятно","gold wide")}`)}function H0(n){return Ie("Совет предводителей",`<div class="spread"><p>Все доступны в тренировке.</p><b class="token">${de("star",17)} ${n.tokens} / 200</b></div>
 <div class="roster">${Ee.map((t,e)=>`<button class="rpick ${n.selected===e?"current":""}" data-a="ruler:${e}">${qi(e)}<div><strong>${t.name}</strong> ${Na(t.hp)}<p>${t.desc}</p><small>${n.open.includes(e)?e===n.selected?"Выбран":"Выбрать":Dr(e)+" печатей"}</small></div></button>`).join("")}</div>`)}function G0(n,t){let e=Ee[t],i=n.open.includes(t);return Ie(e.name,`<div class="feature">${qi(t)}<div>${Na(e.hp)}<p>${e.desc}</p></div></div>${yt("study:"+(Ut.length+jn.length+t),"eye","Рассмотреть предводителя","","wide")}<h3>Задание</h3><p>${e.quest} · ${e.goals.join(" / ")}</p>
 ${i?yt("pick:"+t,"check","Выбрать предводителя","","gold wide"):yt("unlock:"+t,"star","Открыть за "+Dr(t)+" печатей","","gold wide")}
 ${i?"":yt("trainR:"+t,"target","Проверить в тренировке","","wide")}`,"rulers")}function Zd(n,t=n.selected){let e=(i,s,r,o)=>`<label class="form">${s}<select id="${i}">${r.map((a,l)=>`<option value="${l}" ${o===l?"selected":""}>${a.name}</option>`).join("")}</select></label>`;return Ie("Тренировка",`<p>Без рейтинга и таймера расстановки. Можно попробовать любого предводителя и любое условие.</p>${e("practiceR","Предводитель",Ee,t)}<p id="practiceRD">${Ee[t].desc}</p>${e("practiceM","Правило матча",ln,3)}<p id="practiceMD">${ln[3].desc}</p>${yt("train","sword","Начать тренировку","","gold wide")}`)}function Jd(n,t=!1){let e=n.fame||n.games||n.history.length||n.open.length>2||n.tokens;return Ie("Профиль игрока",`<div class="authTabs">${yt("login","","Вход","",t?"":"chosen")}${yt("signup","","Регистрация","",t?"chosen":"")}</div>
 <form id="credentials" data-mode="${t?"register":"login"}" method="post">
 <label class="form">Логин<input required name="username" id="loginName" maxlength="14" minlength="2" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${t?"Придумайте логин":"Ваш логин"}"></label>
 ${t?"<small>От 2 до 14 символов. Это имя увидят соперники.</small>":""}
 <label class="form">Пароль<span class="passLine"><input required type="password" name="password" id="loginPassword" maxlength="128" minlength="8" autocomplete="${t?"new-password":"current-password"}" placeholder="${t?"От 8 символов":"Ваш пароль"}"><button type="button" aria-label="Показать пароль" data-a="showPass">${de("eye",21)}</button></span></label>
 ${t&&e?`<label class="importGuest"><input id="importGuest" type="checkbox" checked><span>Перенести прогресс этого браузера<small>Слава ${n.fame} · Матчи ${n.games}</small></span></label>`:""}
 <label class="remember"><input id="rememberMe" type="checkbox">Запомнить на 30 дней</label>
 <div role="alert" id="authError"></div>
 <button class="gold wide" type="submit" id="authSubmit">${de("check",18)}<span>${t?"Создать аккаунт":"Войти"}</span></button>
 </form>
 <p class="authTip">${t?"Сохраните логин и пароль. Восстановление по почте пока недоступно.":"На телефоне и компьютере используйте один логин и пароль."}</p>
 ${yt("guestProfile","team","Профиль гостя","","wide guestLink")}`)}function W0(n,t){let e=`<div class="rankSummary">${de("crown",30)}<div><strong>${n.mine?"Ваше место · "+n.mine.pos:"Общий зачёт"}</strong><small>${n.mine?"Очки · "+n.mine.score+"   /   Игры · "+n.mine.games:"Игроков · "+n.total}</small></div>${yt("ranking:"+t,"wave","Обновить")}</div>`,i=s=>`<div class="rankRow ${s.mine?"mine":""} ${s.pos<4?"medal place"+s.pos:""}"><b>${s.pos}</b><span>${hn(s.name)}${s.mine?" · вы":""}</span><span>${s.games}</span><span>${s.wins}</span><b>${s.score}</b></div>`;return Ie("Рейтинг игроков",e+`<p>Старт — 1 000 очков. За места с первого по четвёртое начисляется +90, +45, −20 и −40. В зачёт идут только матчи из общего поиска.</p>
 ${n.total?`<div class="rankRow titles"><span>№</span><span>Игрок</span><span>Игр</span><span>Побед</span><span>Очки</span></div>${n.items.map(i).join("")}${n.mine&&!n.items.some(s=>s.mine)?i(n.mine):""}`:'<p class="noRanks">Пока нет зарегистрированных игроков. Создайте профиль, чтобы попасть в таблицу.</p>'}
 <div class="rankingPages">${t?yt("ranking:"+(t-1),"","Назад"):""}${(t+1)*25<n.total?yt("ranking:"+(t+1),"","Дальше"):""}</div>
 ${n.mine?"":yt("profile","team","Мой профиль","","wide gold")}`)}function Kd(n,t){let e=PACK.online?t?.id?`<div class="accountIntro">${Th}<div><strong>Логин · ${hn(t.login||n.name)}</strong><small>${t.pending.length?"Сохранение…":t.offline?"Нет связи":"Прогресс синхронизирован"}</small></div></div>${yt("ranking:0","crown","Место в рейтинге","","wide")}${yt("logout","","Выйти из аккаунта","","wide guestLink")}`:`${yt("login","team","Войти","","wide gold")}<h3>Гость на этом устройстве</h3>`:`<a class="accountLink gold" href="${PACK.url}/?account=login">Открыть сетевой профиль</a>`;return Ie("Путь стража",`${e}<label class="form">Имя в игре<input id="nickname" value="${hn(n.name)}" maxlength="14" autocomplete="off"></label>${yt("saveName","check","Сохранить имя","","wide")}
 <div class="numbers">${[["Матчей",n.games],["В двойке",n.podium],["Побед",n.wins],["Корон",n.crowns],["Рекорд",n.best],["Печатей",n.tokens]].map(([i,s])=>`<div><strong>${s}</strong>${i}</div>`).join("")}</div>
 <h3>Последние матчи</h3>${n.history.length?n.history.map(i=>`<div class="history">${qi(i.ruler)}<div><b>${Ee[i.ruler].name} · ${i.place}-е место</b><small>${ln[i.mod].name} · ${i.round} раунд.</small></div><b>${i.rated?(i.diff>0?"+":"")+i.diff+" ✦":"Без рейтинга"}</b></div>`).join(""):"<p>Здесь появятся итоги первых сражений.</p>"}`)}function $0(n){return Ie("Путь славы",`<div class="numbers">${[fh[Da(n.fame)],n.fame+" ✦",n.tokens+" / 200"].map((t,e)=>`<div><strong>${t}</strong>${["Лига","Слава","Печати"][e]}</div>`).join("")}</div>
 <p>Дружеские матчи и тренировка не меняют славу. За места в турнире на четверых начисляется +90 / +45 / −20 / −40 славы. Общий рейтинг учитывает только партии через «Найти игру». Печати за пройденные рубежи поступают автоматически. Потратьте их на предводителей, пока излишки не превратились в короны.</p>
 <p>Каждый месяц слава выше 1 300 снижается до этой отметки, награды верхней части пути обновляются. Прогресс хранится в браузере.</p>
 ${yt("rulers","crown","Совет предводителей","","wide")}<h3>Лиги и условия</h3>
 ${fh.map((t,e)=>`<div class="milestone ${n.fame>=ko[e]?"achieved":""}"><b>${ko[e]} ✦ &nbsp; ${t}</b><small>${ln[e*2].name} · ${ln[e*2+1].name}</small></div>`).join("")}
 <h3>Награды пути</h3><div class="milestones">${Bd.map(t=>`<div class="milestone ${n.earned.includes(t)?"achieved":""}"><b>${t} ✦</b><small>${n.earned.includes(t)?"Получено":"+"+Od(t)+" печ."}</small></div>`).join("")}</div>`)}function X0(n,t,e,i=!1,s=""){let r=(c,h)=>yt("toggle:"+c,n[c]?"check":"close",h+" · "+(n[c]?"Вкл":"Выкл"),"","wide "+(n[c]?"current":"")),o=(c,h,u)=>`<div class="level">${yt("toggle:"+c,n[c]&&n[u]?"sound":"mute","",h)}
 <label><span>${h}<output id="${u}">${n[c]?n[u]+"%":"Выкл"}</output></span>
 <input type="range" data-volume="${u}" data-sound="${c}" aria-label="${h}" value="${n[u]}" min="0" max="100" step="1"></label></div>`,a=`<label class="form">Графика<select id="quality">${[["auto","Авто · подстроить под устройство"],["high","Высокая · 3D"],["low","Экономная · 3D"],["flat","Двумерное поле · 2D"]].map(([c,h])=>`<option value="${c}" ${(n.flat?"flat":n.quality)===c?"selected":""}>${h}</option>`).join("")}</select></label>`,l='<div class="audition" role="group" aria-label="Послушать музыку">'+[["northern","Лагерь"],["skirmish","Бой"],["finale","Финал"]].map(([c,h])=>`<button data-a="audition:${c}" data-track="${c}" aria-pressed="${c===s}" aria-label="Послушать · ${h}" title="Послушать · ${h}" ${n.music&&n.musicVolume?"":"disabled"}><i aria-hidden="true"></i>${h}</button>`).join("")+"</div>";return Ie(t?e?"Настройки · игра продолжается":"Пауза":"Настройки",o("music","Музыка","musicVolume")+l+o("sound","Звуки игры","sfxVolume")+a+'<div class="twoPrefs">'+r("effects","Эффекты")+r("hints","Подсказки")+"</div>"+yt("guide","help","Как играть","","wide")+(document.fullscreenEnabled&&document.documentElement.requestFullscreen?yt("fullscreen","expand","На весь экран","","wide"):"")+(i?yt("log","wave","Разбор боёв","","wide"):"")+(t?yt("book","map","Летопись","","wide")+yt("quit","gate","Покинуть турнир","","wide danger"):"")+yt("close","check",t?"Продолжить":"Готово","","wide gold"))}var Ah=["Вызов","Сквозная стрела","Шаг во тьму","Ловкие руки","Холодный расчёт","Игольчатая броня","Удар обухом","Падение кометы","Ядовитая склянка","Пляска топора","Зов горна","Цепная молния","Ледяной прыжок","Огненный залп","Снежные перья","Мёртвая хватка","Каменный панцирь","Поднять знамя","Свет родника","Сотрясение","Зов теней","Грозовой прыжок","Двойной залп","Полярное сияние","Жалящий рой","Живые корни","Благовест","Закалка","Цветение"],wh=n=>String(n).replace(".",","),jd=n=>n<6?"Клан":"Класс",q0=(n,t=1,e=1)=>{let i=Ut[n],s=Lo(n,t,e);return`<strong>${i.name}</strong> <b class="token">${Ho(t)} · ${i.cost} ${Vo}</b><div class="tags">${i.traits.map(r=>'<span class="traitText">'+jd(r)+" "+Nr(r)+"</span>").join("")}</div>
 <div class="stats">${de("heart",14)} ${s.hp} ${de("sword",14)} ${s.atk} ${de("target",14)} ${s.range} ${de("bolt",14)} ${wh(s.period)} с</div><p><b class="skillName">${Ah[n]}</b> · ${i.desc}</p>`},EM=(n,t)=>{let e=Math.min(3,Math.floor(t/2)),i=Math.min(6,e*2+2);return`<div class="affinity" style="--d:${Sh[n]}"><small>${jd(n)} <b>${t}/${i}</b></small>${de(Yd[n],17)} ${tn[n].name}<div class="pips">${Array.from({length:6},(s,r)=>`<i class="${r<t?"lit":""}"></i>`).join("")}</div></div>`};function Qd(n,t,e){return Pi(n,e)?null:{card:t.shop[e],star:Fo(n,t,e),price:Ws(n,t,e)}}function Eh(n,t){if(!t)return'<div class="fog"><strong>Тайный обоз</strong><p>Имя и особенности бойца откроются после покупки.</p></div>';let e=t.card,i=Ut[e],s=i||jn[t.building],r=e===-3,o=r?t.model==="enemy10"?"Страж маяка":"Призванная тень":rf(t),a=t.star||1,l=n.levels?.[e]||1,c=Pn(n),h=Lo(s||e,a,l),u=Ah[e]||(r?"Призыв":s?"Орудие":"Стойкость"),d=s?.desc||(r?"Помогает призывателю до конца боя. Не занимает место в строю.":"Отвлекает врагов. Учитывается при подсчёте своих особенностей."),f=i?.traits||t.traits||[],x=[["heart","Здоровье",t.live?t.hp+" / "+t.max:h.hp],["sword","Урон",h.atk],["target","Дальность",h.range],["bolt","Интервал",wh(h.period)+" с"]];return`<div class="dossier">
   <div class="dossierHead">${Vn(t.model||Go(t))}<div><strong>${o}</strong><div><b>${Ho(a)}</b>${i?" Ур. "+l:""} ${t.price!=null?"<span>"+Vo+" "+t.price+"</span>":t.live?" · В бою":""}</div></div></div>
   ${f.length?'<div class="affinities">'+f.map(_=>EM(_,c[_])).join("")+"</div>":""}
   <div class="skill"><div>${de("star",17)} <b>${u}</b><small>${e===3?"Каждый 4-й удар":i?"Заряд · "+wh(i.cd)+" с":""}</small></div><p>${d}</p></div>
   ${s?'<div class="metrics">'+x.map(([_,m,p])=>`<div><b>${de(_,14)} ${p}</b><small>${m}</small></div>`).join("")+"</div>":""}
   ${t.gear!=null?`<div class="worn">${Ua(t.gear,23)} ${In[t.gear].name}<small>${In[t.gear].desc}</small></div>`:""}
 </div>`}function tf(n,t){return Ie("Сведения о бойце",Eh(n,t)+yt("close","check","В строй","","gold wide"))}var Y0=(n,t=0)=>`${Nr(n)}<p>${tn[n].desc}</p>${tn[n].levels.map((e,i)=>`<small class="${t>=i*2+2?"achieved":""}">${i*2+2} ◆ ${e}</small>`).join("")}`;function Z0(n,t=0){let e=$s(n);return Ie("Летопись",`<div class="tabs">${["Бойцы","Особенности","Снаряжение","Башни","Правила"].map((i,s)=>yt("book:"+s,"",i,i,s===t?"current":"")).join("")}</div>
 ${t===0?"<p>Здоровье, урон, дальность и время между ударами. В рейтинговой игре бойцы в строю на финише получают 1 очко опыта или 2 за место в двойке. Каждые 3 очка дают уровень, максимум 6. Каждый уровень добавляет 2% к базовому здоровью и урону. Редких наёмников открывают дары.</p>":""}
 <div class="catalog">${[Ut,tn,In,jn,ln][t].map((i,s)=>`<article>${i.model?`<button class="studyMini" data-a="study:${s+(t===3?Ut.length:0)}" aria-label="Рассмотреть · ${i.name}">${Vn(i.model)}<span>${de("eye",14)}</span></button>`:t===2?Ua(s,48):""}<div>${t?t===1?Y0(s):`<strong>${i.name}</strong><p>${i.desc}</p>`:q0(s,1,e[s])+`<small>Ур. ${e[s]} ${i.locked?" · Из даров":""}</small>`}</div></article>`).join("")}</div>`)}function ef(n,t){let e=n.private?"Комната друзей":n.resuming?"Возвращаемся в матч":"Поиск игры",i=n.private&&n.code,s=n.members.length?n.members:[{name:t.name,ruler:t.selected}],r=i?n.owner?"Позовите друзей":"Вы в комнате":n.resuming?"Синхронизация…":n.count?"В поиске · "+n.count+" / 4":"Подключаемся…",o=n.resuming?"Загружаем состояние игры…":n.private?n.owner?n.count>1?"Можно начинать или подождать остальных.":"Для старта нужен ещё один игрок.":"Ждём, пока создатель начнёт игру.":"Начнём, когда соберутся четыре игрока. Без ботов.";return Ie(e,`<div class="searchBody">
${i?`<div class="inviteRow">${P0(n.code)}<div><strong>${r}</strong>
 <div class="codeLine"><b class="invite">${n.code}</b>${yt("copy","copy","","Скопировать код")}</div>
 <small>Отсканируйте код камерой телефона или отправьте ссылку.</small></div></div>`:`<div class="signal" aria-hidden="true">${qd}${Th}</div><strong>${r}</strong><div class="timeLine" id="searchTime">0:00</div>`}
 <div class="waiting">${Array.from({length:4},(a,l)=>{let c=s[l];return`<div class="${c?"":"vacant"}">${c?qi(c.ruler):de("team",24)}<small>${c?(n.id??0)===l?"Вы":hn(c.name):"···"}</small></div>`}).join("")}</div>
 <p>${o}</p>
 ${n.owner&&n.private&&n.count>1?yt("roomGo","sword","Начать игру","","gold wide"):""}
 ${n.private&&!i?"":yt("share","copy",i?"Скопировать приглашение":"Скопировать ссылку на игру","","wide")}
 ${navigator.share&&(!n.private||i)?yt("sendLink","team","Поделиться","","wide"):""}
 ${yt("stopSearch","close",n.private?"Покинуть комнату":"Отменить поиск","","wide")}
 </div>`,"stopSearch")}function nf(n){return Ie("С друзьями",`<div class="feature">${qi(n.selected)}<div><b>${hn(n.name)}</b><p>${Ee[n.selected].name}</p></div>${yt("profile","gear","","Имя")}</div>
 <p>${PACK.online?"Создайте комнату и отправьте друзьям ссылку или введите их код. Подключиться можно с телефона и компьютера.":Xi?"Все игроки должны открыть игру по адресу одного сервера в общей сети.":"Откройте файл в соседней вкладке того же браузера. Для разных устройств запустите «Круг знамён — по сети.cmd» на компьютере и откройте указанный адрес на всех устройствах."}</p>
 ${PACK.online?"<p>От 2 до 4 человек. Закрытая игра без ботов и без изменения славы.</p>":"<p>От 2 до 4 участников. Остальные места займут боты. Все бойцы начинают с первого уровня. Обычная комната без рейтинга.</p>"}
 ${Xi?'<label class="duo"><input type="checkbox" id="paired">Разрешить игру на славу вдвоём</label><p>Если оба согласны, хозяин может выбрать рейтинговый матч с двумя ботами. Соперник скрыт до начала боя. Разница славы меняет награду до 15 очков.</p>':""}
 ${yt("host","team","Создать комнату","","gold wide")}<label class="form">Код приглашения<input maxlength="6" placeholder="6 символов" autocapitalize="characters" id="invite" autocomplete="off"></label>${yt("join","arrow","Присоединиться","","wide")}`)}function sf(n){return Ie("Сбор дружины",`<div class="spread"><h2 class="invite">${n.code}</h2>${yt("copy","copy","Код")}</div>
 <p>${n.joined?"Участники · "+n.members.length+" / 4":"Подключение…"}</p>
 ${n.members.map((t,e)=>`<div class="history">${qi(t.ruler)}<div><b>${hn(t.name)} ${t.id===n.id?"· Вы":""}</b><small>${Ee[t.ruler].name}</small></div>${e===0?"Хозяин":""}</div>`).join("")}
 ${n.host&&n.members.length===2&&n.members.every(t=>t.paired)?yt("duo","star","Играть на славу","","gold wide"):""}
 ${n.host?yt("begin","sword","Дружеская игра","","wide"):"<p>Ожидаем начала матча.</p>"}${yt("cancel","gate","Выйти","","wide")}`,"cancel")}var Go=n=>Ut[n.card]?.model||jn[n.building]?.model||"wardstone",rf=n=>Ut[n.card]?.name||jn[n.building]?.name||"Лесной идол";function J0(n,t,e,i,s){let r=yt("clear","close","","Скрыть");if(s>=0)return r+Y0(s,Pn(t)[s])+"<p>"+Ut.filter(a=>a.traits.includes(s)).map(a=>a.name).join(" · ")+"</p>";if(i>=0){let a=t.items[i];return a==null?"":r+`<b>${Ua(a,29)} ${In[a].name}</b><p>${In[a].desc}</p><small>Нажмите на бойца, чтобы передать предмет</small>`}let o=Me(t,e);return o?r+(o.card>=0?q0(o.card,o.star,t.levels[o.card]):`<b>${rf(o)} ${Ho(o.star)}</b><p>${jn[o.building]?.desc||o.traits.map(a=>Nr(a)).join(" ")}</p>`)+(o.gear!=null?`<p><b>${In[o.gear].name}</b> · ${In[o.gear].desc}</p>`:"")+`<div class="tags">${o.card!==-2?yt("sell","coins","Продать за "+(Ra(o)+(n.mod===2&&o.star===2&&t.soldPairs<3?2+t.soldPairs:0))+(n.mod===11?" (+1 позже)":""),"","danger"):o.fixed?"Башня закреплена":"Можно переставить"} ${o.gear!=null?yt("take","shield","Снять"):""}</div>`:""}function K0(n,t,e){let i=t.shop[e],s=Ut[i],r=Ws(n,t,e),o=Pi(n,e);return Ie("Лавка бойцов",Eh(t,Qd(n,t,e))+(o?"":`<div class="synergyHelp"><small>Бонусы за разных бойцов в строю</small>${s.traits.map(a=>`<details><summary>${Nr(a)} · ${Pn(t)[a]} в строю</summary><p>${tn[a].desc}</p>${tn[a].levels.map((l,c)=>`<small class="${Pn(t)[a]>=2*c+2?"achieved":""}">${2*c+2} ◆ ${l}</small>`).join("")}</details>`).join("")}</div>`+(n.pool?"<small>В общем запасе ещё "+n.pool[i]+" шт.</small>":""))+yt("hire:"+e,"coins","Нанять за "+r,"","gold wide")+(o?"":yt("shopStudy:"+e,"eye","Рассмотреть бойца","","wide")))}function j0(n){let t=n>=Ut.length,e=n>=Ut.length+jn.length,i=e?Ee:t?jn:Ut,s=e?Ut.length+jn.length:t?Ut.length:0,r=n-s,o=i[r];return o?{index:n,entity:o,group:e?"Предводители":t?"Башни":"Бойцы",i:r,offset:s,leader:e,tower:!e&&t,count:i.length,prev:s+(r+i.length-1)%i.length,next:s+(r+1)%i.length}:void 0}function af(n,t,e=1){let{entity:i,i:s,leader:r,tower:o}=t,a=$s(n)[s]||1,l=r||o?i:Lo(s,e,a);return(r?[["heart","Здоровье",i.hp]]:[["heart","Здоровье",l.hp],["sword","Урон",l.atk],["target","Дальность",l.range],["bolt","Интервал",wh(l.period)+" с"]]).map(([h,u,d])=>`<div><small>${u}</small><b>${de(h,17)} ${d}</b></div>`).join("")}function Q0(n,t){let{entity:e,group:i,i:s,leader:r,tower:o,count:a}=t,l=$s(n)[s]||1,c=r||o&&s>=4?"Действие":"Атака",h=(u,d,f)=>`<button data-a="${u}" aria-label="${d}" class="folioArrow ${f}">${de("arrow",21)}</button>`;return Ie(i,`<div class="folio">
   <div class="folioStage">
     <div id="folioMount">${Vn(e.model,"folioFallback")}</div>
     ${h("studyPrev","Назад","left")}${h("studyNext","Вперёд","right")}
     <div class="folioIndex">${String(s+1).padStart(2,"0")} <i></i> ${a}</div>
     <div class="folioHelp" hidden>Потяни, чтобы повернуть</div>
   </div>
   <section class="folioStory">
     <h3>${e.name}</h3>
     ${e.traits?`<div class="tags">${e.traits.map(u=>'<span class="traitText">'+jd(u)+" "+Nr(u)+"</span>").join("")}</div>`:""}
     <div class="folioControl" hidden>${yt("studyAction",o?"star":"sword",c,"","gold")}${!o&&e.model!=="wardstone"&&e.model!=="reikorn"?yt("studyRun","wave","В движении"):""}${yt("studyZoom","eye","","Приблизить")}</div>
     ${o||r?"":`<div class="folioGrade" role="group" aria-label="Звёзды после объединения"><small>Ур. ${l}</small>${[1,2,3,4].map(u=>`<button data-a="studyRank:${u}" aria-pressed="${u===1}" aria-label="Показать ранг ${u}">${u} <span>★</span></button>`).join("")}</div>`}
     <div class="folioStats" aria-live="polite">${af(n,t)}</div>
     <div class="folioPower"><b>${r?"Талант предводителя":o?"Свойство постройки":Ah[s]}</b><p>${e.desc}</p></div>
     ${r?"<small>"+e.quest+"</small>":""}
   </section>
 </div>`,"studyBack")}function of(n,t=!1){let e=Ee[n.ruler];return Ie(e.name,`<div class="feature">${qi(n.ruler)}<div>${Na(n.hp)}<p>${e.desc}</p></div></div><h3>${e.quest}</h3>
 ${e.goals.map((i,s)=>`<div class="milestone ${n.stage>s?"achieved":""}"><b>${n.rewardNames[s]||"Дар "+(s+1)}</b><small>${Math.min(i,n.quest)} / ${i}</small></div>`).join("")}
 ${n.choices&&t?"<p>Награду можно забрать во время расстановки.</p>":n.choices?"<h3>Выберите один дар</h3>"+n.choices.map((i,s)=>`<button class="reward" data-a="choice:${s}"><strong>${i.name}</strong><p>${i.desc}</p></button>`).join(""):yt("close","check","В строй","","gold wide")}`)}function tg(n,t){let i=t.reports.slice().reverse().map((s,r)=>{let{round:o,enemy:a,damage:l,win:c,duration:h,phantom:u,out:d,side:f}=s,x=n.players[a],_=c==null?"Ничья":c?"Победа":"Поражение",m=Math.max(1,...f.map(p=>p.amount));return`<details class="report" ${r?"":"open"}><summary>${o} · ${hn(x.name)} ${u?"(эхо)":""} <b class="${c?"achieved":""}">${_} ${l?"−"+l+" ♥":d?"−"+d+" ♥":""}</b></summary>
   <div class="spread"><small>Бой длился ${h.toFixed(1)} с</small><small>Нанесённый урон</small></div>
   ${f.map(p=>`<div class="history">${Vn(p.model)}<div><b>${hn(p.name)}</b> <span class="token">${Ho(p.star)}</span>${z0(p.amount,m)}</div><b>${p.amount}</b></div>`).join("")||"<p>Отряд не нанёс урона.</p>"}
   </details>`}).join("");return Ie("Разбор боёв",`<p>Урон вашего отряда по здоровью противника. Щиты поглощают часть удара до подсчёта урона.</p>${i}`,t.place?"scores":"close")}function eg(n,t,e,i){return Ie(t.place===1?"Знамя удержано!":t.place+"-е место",`<div class="spread"><b>${ln[n.mod].name}</b><span>Раунд ${n.round}</span></div>
 <div class="numbers">${[["Побед",t.wins],["Слияний",t.merges],["Побеждено",t.kills]].map(([s,r])=>`<div><strong>${r}</strong>${s}</div>`).join("")}</div>
 ${n.players.slice().sort((s,r)=>(s.place||0)-(r.place||0)||r.hp-s.hp).map(s=>`<div class="history ${s===t?"achieved":""}">${qi(s.ruler)}<div><b>${hn(s.name)}${s===t?" · Вы":""}</b><small>${Ee[s.ruler].name}</small></div>${s.place?s.place+"-е место":Na(s.hp)}</div>`).join("")}
 <p>${e?.rated?`Слава ${e.diff>0?"+":""}${e.diff} ✦ &nbsp; · &nbsp; Печати +${e.tokens} &nbsp; · &nbsp; Короны +${e.crowns}`:"Без изменения рейтинга"}</p>
 ${e?.ups.length?"<p>Новый уровень · "+e.ups.map(s=>Ut[s].name).join(", ")+"</p>":""}
 ${yt("log","wave","Разбор боёв","","wide")}
 ${n.phase!=="end"?yt("watch","eye","Продолжить наблюдение","","wide gold"):i?PACK.online?yt("newSearch","sword","Найти новую игру","","wide gold"):"":yt("replay","sword","Снова в бой","","wide gold")}
 ${yt("quit","gate",i&&n.phase!=="end"?"Покинуть турнир":"В главное меню","","wide")}`,n.phase==="end"?"":"watch")}function ng(n,t,e,i,s,r,o,a){let l=n.players[t],c=n.players[e],h=Ee[l.ruler],u=ln[n.mod],d=n.phase,f=d==="deploy",x=d==="fight",_=n.pairs.find(st=>st.includes(e))||n.pairs[0],m=_.find(st=>st!==e),p=[l,...n.players.filter(st=>st!==l)].map(st=>`<button data-a="view:${st.id}" class="person ${e===st.id?"seen":""} ${st.id===m&&!(n.paired&&f)?"opponent":""} ${st.hp?"":"out"}" title="${hn(st.name)} · ${Ee[st.ruler].name}">${qi(st.ruler)}<div><b>${st===l?"Вы":hn(st.name)}</b><small>${Ee[st.ruler].name}</small>${z0(st.hp,st.maxHp)}</div>${st.hp?Na(st.hp):"<b>#"+st.place+"</b>"}${st.ready&&f?de("check",12):""}</button>`).join(""),b=f?"Расстановка":x?"Сражение":"Итоги",M=`<div class="clock"><small>Раунд ${n.round}</small><strong>${b}</strong><b class="seconds"></b><i class="meter"><u class="tick"></u></i></div>`,T=yt("task","crown",l.choices?"Выбрать дар":h.name+" · "+(l.stage<3?Math.min(l.quest,h.goals[l.stage])+"/"+h.goals[l.stage]:"✓"),h.desc,"task "+(l.choices?"gold":""))+(l.ruler===9&&f?yt("mark","target",a?"Укажите клетку":"Метка","","task "+(a?"current":"")):""),P=Pn(c),S=tn.map((st,xt)=>xt).filter(st=>P[st]).sort((st,xt)=>P[xt]-P[st]).map(st=>`<button class="sign ${P[st]>=2?"active":""}" data-a="trait:${st}" title="${tn[st].name}">${Nr(st)}<b>${P[st]}<small>/${Math.min(6,Math.floor(P[st]/2)*2+2)}</small></b></button>`).join(""),E=l.items.map((st,xt)=>`<button class="item" data-item="${xt}" title="${In[st].name} · ${In[st].desc}">${Ua(st,30)}<span>${In[st].name}</span></button>`).join(""),A=`<b class="size">${de("team",16)} ${La(c)}/${Pr(n,c)}</b>`,y=`<div class="boardtitle">${Th} Круг знамён</div>
 <div class="people">${p}</div>
 <button class="condition" data-a="rule"><small>Правило матча</small><strong>${u.name}</strong><p>${u.desc}</p></button>
 <div class="tools">${yt("settings","gear","","Меню")+yt("guide","help","","Правила")+yt("book","map","","Летопись")+yt("audio",i.sound||i.music?"sound":"mute","","Звук")}</div>`,v=o?"":yt("speed","bolt","×"+s,"Скорость боя","turbo"),w=`${M}<div class="quest">${T}</div><div class="spread">${e===t?"Ваш отряд":hn(c.name)} ${A}</div><div class="signs">${S||"<small>Выставьте бойцов</small>"}</div>
 <div class="stash"><small>Снаряжение</small>${E||"<p>Пока нет предметов</p>"}</div>
 <div class="footnote">${r?"Тренировка":n.paired?"Дуэль за славу":o?PACK.online?"Онлайн":"С друзьями":"Турнир"} ${v}</div>`,C=`<div class="people ${PACK.online&&o?"livePeople":""}">${p}</div>${M}${yt("settings","gear","","Меню")}`,U=`${A}${yt("rule","map","",u.name)}${T}${v}<div class="miniitems">${E}</div><div class="signs">${S}</div>`,D=l.bench.map((st,xt)=>`<button class="slot" data-cell="${40+xt}" aria-label="${st?rf(st):"Пустая ячейка"}">${st?Vn(Go(st))+"<b>"+Ho(st.star)+(st.gear!=null?" ◆":"")+"</b>":"<i>◇</i>"}</button>`).join(""),k=l.shopPending?'<div class="reshuffle" role="status"><i></i><i></i><i></i><b>Обновляем лавку…</b></div>':l.shop.map((st,xt)=>{let Rt=Ut[st],it=Ws(n,l,xt),O=Pi(n,xt),q=Fo(n,l,xt),V=!O&&[...l.field,...l.bench].some(ot=>ot?.card===st&&ot.star===q),J=O?"Тайный обоз":Rt.name,Q=O?"":", клан "+tn[Rt.traits[0]].name+", класс "+tn[Rt.traits[1]].name+", "+Ah[st];return`<div class="lot"><button data-slot="${xt}" class="buy cost${it} ${it>l.gold?"expensive":""} ${V?"pair":""}" aria-label="Нанять · ${J}${Q} · ${it} янтаря">
   ${O?"<em>?</em>":Vn(Rt.model)}<div><b style="--chars:${J.length}">${O?"Обоз":J}</b><div class="tags">${O?"":Rt.traits.map(ot=>Nr(ot,!1)).join("")}${q===2?"★★":""}</div>${O?"":`<small style="color:${Sh[Rt.traits[0]]}">${tn[Rt.traits[0]].name}</small>`}</div>
   <span class="cost">${Vo}${it}</span>${V?'<span class="up">⬆</span>':""}</button><button class="info" data-a="info:${xt}" aria-label="Сведения · ${J}"><i>i</i></button></div>`}).join(""),B=l.place?yt("scores","crown","Итоги"):e!==t?yt("view:"+t,"eye","К себе"):f?yt("ready",l.ready?"close":"sword",l.ready?"Назад":"К бою",l.ready?"Отменить готовность · Пробел":"Готовность · Пробел",l.ready?"":"gold"):x?`<span class="wait">${de("sword",17)} Автобой</span>`:o?"Новый раунд":yt("go","arrow","Дальше"),K=`<div class="bench"><small>Резерв</small>${D}<small>${l.bench.filter(Boolean).length} / 5</small></div>
 <div class="market"><div class="cash">${Vo}<b>${l.gold}</b><small>Янтарь</small></div>
 <div class="cards">${k||"<span>Отряд выбыл из турнира</span>"}<div class="sellarea">${de("coins",22)} Продать</div></div><div class="go">${B}</div></div>`,W=c.last,ht=a?"Укажите клетку для удара":e!==t?"Вы смотрите поле · "+hn(c.name):f&&l.ready?"Ждём соперников…":n.paired&&f?"Соперник откроется в бою":i.hints&&f&&n.round===1&&l.bought===0?"Нажмите на карту в лавке или перетащите на поле":x&&i.hints&&n.round===1?"Покупки в бою попадают в резерв":"",dt=d==="result"&&W?`<div class="result ${W.win===!1?"defeat":""}"><strong>${W.win==null?"Ничья":W.win?"Победа":"Поражение"}</strong>${W.damage?"−"+W.damage+" здоровья":"Раунд "+n.round}${W.earned?" &nbsp; +"+W.earned+" янтаря":""}</div>`:ht?`<span class="hint">${ht}</span>`:"";return{left:y,right:w,top:C,pocket:U,banner:dt,dock:K}}var mt=n=>document.querySelector(n),hg=(n,t)=>{let e=mt("#"+n);e._value!==t&&(e.innerHTML=t,e._value=t)},pt=Bo(),xn=new ih,ig=new th(mt("#flat")),ug=!1,Oa=!1,Un,Qt,bs,Pt,at,$e=0,Je=0,kr=1,gi=0,Zs=0,pi="",Br,Jt="",cf=-1,Ph=null,Dn=-1,Ni=-1,Ba=-1,Yo=-1,Yi=!1,vn=null,Lh=[],Fa=-1,sg,$o,rg=performance.now(),Ch=0,re=()=>at?.players[$e],vi=n=>xn.play(n),ag=n=>vi({buy:"build",sell:"sell",move:"move",equip:"equip",unequip:"equip",ready:"ready",choice:"learn"}[n]||"click"),Nh=()=>{xn.apply(pt),document.body.classList.toggle("calm",!pt.effects),Un&&(Un.reduced=!pt.effects)},oe=(n,t=2400)=>{let e=mt("#toast");e.hidden=!1,e.textContent=n,clearTimeout(sg),sg=setTimeout(()=>e.hidden=!0,t)},Ce=new xh(pt,()=>{Nh(),Or(),at||Ms()},oe),ka=()=>{if(Ce.id)return Ce.save();kd(pt)||oe("Браузер заблокировал сохранение прогресса")},Ue=null,dg="",fg=0;function Ms(){mt("#match").hidden=!0,mt("#home").hidden=!1,document.body.classList.remove("inplay");let n=mt("#figure");mt("#home").innerHTML=B0(pt,Ce),n&&mt("#figure").replaceWith(n),Zo()}function Zo(){let n=Ee[pt.selected].model,t=!!Qt&&!pt.flat&&!Oa;if(document.body.classList.toggle("hasModels",t),mt("#chair").innerHTML=O0(pt),mt("#still").innerHTML=Vn(n),mt("#still").hidden=t,mt("#figure").hidden=!t,Jt==="study"&&Ue){let e=mt("#folioMount");e&&(e.classList.contains("live")!==t||t&&!e.contains(mt("#figure")))&&pg()}else Qt?.change(n)}function pg(){let n=mt("#folioMount");if(!n||!Ue)return;let t=!!Qt&&!pt.flat&&!Oa;n.classList.toggle("live",t),mt("#modal").classList.add("gallery");for(let e of document.querySelectorAll(".folioHelp,.folioControl"))e.hidden=!t;if(t){mt("#figure").hidden=!1,n.append(mt("#figure")),Qt.change(Ue.entity.model),Qt.studying=!0,Qt.level=Ue.rating||1;for(let i of document.querySelectorAll(".folioControl [aria-pressed]"))i.setAttribute("aria-pressed","false");let e=mt('.folioControl [data-a="studyZoom"]');e&&(e.setAttribute("aria-label","Приблизить"),e.title="Приблизить"),Qt.setZoom(!1),Qt.running=!1,Qt.travel=0,mt("#figure").setAttribute("aria-label",Ue.entity.name+". Повернуть стрелками, показать действие пробелом")}}function mg(){if(!Ue)return;let n=mt(".showman"),t=mt("#figure");n&&t&&(n.append(t),t.setAttribute("aria-label","Предводитель. Нажмите для показа действия или потяните для поворота"),t.hidden=pt.flat||Oa||!Qt),Qt&&(Qt.studying=Qt.running=!1,Qt.travel=0,Qt.attack=null,Qt.level=1,Qt.setZoom(!1),Qt.change(Ee[pt.selected].model)),Ue=null}function Rh(n,t){let e=j0(n);e&&(Jt!=="study"&&(fg=mt("#modal .popbody")?.scrollTop||0,dg=t||(e.leader?"ruler:"+e.i:"book:"+(e.tower?3:0))),fe("study",Q0(pt,e),!0),Ue=e,pg())}function fe(n,t,e=!1){n!=="settings"&&xn.preview&&xn.audition(""),Ue&&(n==="study"?mt(".showman").append(mt("#figure")):mg()),Jt!==n&&(mt("#toast").hidden=!0),ws(),mi=null,Jt=n;let i=mt("#modal");i.className=e?"big":"",i.innerHTML=t,mt("#veil").hidden=!1,i.querySelector(".popbody").scrollTop=0}function Ln(){xn.preview&&xn.audition(""),mg(),Jt="",mt("#veil").hidden=!0,mt("#modal").innerHTML=""}function df(){if(Ph===null)return;let{code:n,paired:t}=Ph;Ph=null,fe("room",nf(pt)),mt("#invite").value=n,mt("#paired")&&(mt("#paired").checked=t)}function hf(){if(!Jt)return;let n=mt("#modal .pophead button");n&&Hn(n.dataset.a)}function Ys(n,t=""){if(!PACK.online){let i=PACK.url+(n==="find"?"/?play=1":"/?friends=1");location.assign(i);return}if(Pt)return;let e=Pt=new _h((i,s)=>{if(Pt===e){if(i==="queue"){let r=Jt==="queue"&&mt("#modal .popbody"),o=ef(e,pt);(!r||mt("#modal")._queue!==o)&&(fe("queue",o),mt("#modal")._queue=o),gg()}if(i==="notice"&&oe(s),i==="orders"&&mt("#match").classList.toggle("submitting",s),i==="slow"&&(mt("#networkNote").hidden=!s,s&&oe("Восстанавливаем соединение…")),(i==="error"||i==="closed")&&(qo(),i==="error"&&oe(s,4200)),i==="game"){let r=at,o=!at;if(!s.state){Math.abs(gi-s.left)>.25&&(gi=s.left);return}at=s.state,o&&($e=s.id,ff("online"),vi("learn"));let a=re();r?.phase==="deploy"&&Je===$e&&at.round===r.round&&Un?.confirm(r.players[$e],a);let l=a.merges-(r?.players[$e]?.merges||0);!o&&l>0&&uf(l),o||r.phase!==at.phase||r.round!==at.round||a.place&&!Br?(kh(s.left,s.ttl),o&&!a.place&&oe(at.round>1?"Вы снова в матче":at.players.filter(h=>h.id!==$e).map(h=>k0(h.name)).join(" · ")+"  ·  "+ln[at.mod].name,2400)):(!at.players[Je]?.hp&&at.phase==="deploy"&&(Je=a.hp?$e:at.pairs[0][0]),Jt==="task"&&r.players[$e].stage!==a.stage&&Ln(),gi=s.left,Zs=s.ttl,De(),Fh())}}});e.start(n,pt,t),fe("queue",ef(e,pt))}function gg(){if(!Pt?.online||Jt!=="queue")return;let n=mt("#searchTime"),t=Math.max(0,Math.floor((Date.now()-Pt.started)/1e3));if(!n)return;let e=Pt.wait!=null?"Старт через "+Math.max(0,Math.ceil((Pt.startAt-Date.now())/1e3))+" с":String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");e!==n.textContent&&(n.textContent=e)}function uf(n){vi("pair"),oe(n===1?"Бойцы объединились!":"Объединений подряд · "+n,1e3)}async function og(n=!1){let t=$d(Pt?.code);if(n&&navigator.share)try{await navigator.share({url:t,title:"Круг знамён",text:Pt.code?"Вступайте в мою комнату по ссылке. Код "+Pt.code:"Жду соперников в «Круге знамён». Нажмите «Найти игру»."});return}catch(e){if(e.name==="AbortError")return}navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(()=>oe("Ссылка скопирована")).catch(()=>oe(t,8e3)):oe(t,8e3)}function lg(n=""){try{Pt=new ph(n,{name:pt.name,ruler:pt.selected,paired:Xi&&!!mt("#paired")?.checked,fame:pt.fame,levels:Array(29).fill(1)},RM),fe("lobby",sf(Pt))}catch{oe("Не удалось создать комнату в этом браузере")}}function Xo(n=!1){Pt?.host&&Pt.send(at,gi,n)}function RM(n,t){if(Pt){if(n==="lobby"&&!at&&fe("lobby",sf(Pt)),n==="lost"||n==="leave"||n==="full"){let e=n==="lost"?"Комната не найдена или потеряна связь":n==="full"?"Все места заняты или матч уже начался":"Хозяин закрыл комнату";if(at?.phase==="end"){Pt.close(),Pt=null,Dh();return}qo(),oe(e,3500);return}if(n==="notice"&&oe(t),n==="state"){let e=at;at=t.state,e||($e=Pt.members.findIndex(i=>i.id===Pt.id),ff("room")),e?.round===at.round&&at.fights.forEach((i,s)=>{i.frames??=e.fights[s]?.frames}),!e||e.round!==at.round||e.phase!==at.phase?kh(t.left):(gi=t.left,De(),Fh())}if(n==="resync"&&Xo(!0),n==="action"&&at&&t.round===at.round&&t.phase===at.phase&&!at.players[t.id].bot){let e=Lr(at,t.id,t.action);e?Pt.post({type:"notice",text:e},Pt.members[t.id].id):(De(),Xo())}if(n==="drop"&&at&&at.players[t]?.hp&&!at.players[t].bot){let e=at.players[t];e.bot=!0,at.phase==="deploy"&&!e.ready&&Nd(at,t),oe(e.name+" покидает игру. Управление у бота."),De(),Xo()}}}function ff(n){Ln(),pi=n,Je=$e,Br=null,kr=1,cf=-1,mt("#home").hidden=!0,mt("#match").hidden=!1,document.body.classList.add("inplay"),mt("#toast").hidden=!0}function Wo(n,t=pt.selected,e,i=!1){let s=crypto.getRandomValues(new Uint32Array(1))[0];n==="play"&&(e=s%(2*Da(pt.fame)+2));let r=n==="room"?Pt.members:[{name:pt.name,ruler:t,levels:$s(pt)}];i&&(e=s%(2*Da(Math.min(...r.map(o=>o.fame)))+2)),$e=0,at=u0({mod:e,seed:s,humans:r}),i&&(at.paired=r.map(o=>o.fame)),ff(n),kh()}function qo(){xn.phase("menu"),Ce.id&&(Ce.active=null,setTimeout(()=>Ce.refresh(),650)),Pt?.close(),Pt=null,mt("#match").classList.remove("submitting"),mt("#networkNote").hidden=!0,Ln(),sn(),at=null,Br=null,pi="",Ms()}function Dh(){fe("scores",eg(at,re(),Br,pi==="room"||pi==="online"))}function Fh(){let n=re();!n.place&&n.choices&&at.phase==="deploy"&&!n.ready&&n.stage!==cf&&!Jt&&(cf=n.stage,vi("learn"),fe("task",of(n)))}function kh(n,t){sn(),Fa=-1,$o=-1;let e=re(),i=at.phase,s=i==="deploy",r=!!e.place&&!Br;xn.phase(r?"end":i,at.players.filter(a=>a.hp>0).length<=2),(Jt==="task"||Jt==="offer"||Jt==="scout"||Jt==="study")&&Ln(),i==="fight"&&(vi("wave"),mt("#toast").hidden=!0),!r&&!e.place&&i==="result"&&vi(e.last?.win==null?"move":e.last.win?"clear":"leak"),(s||!at.pairs.some(a=>a.includes(Je)))&&(Je=e.hp?$e:at.pairs[0][0]);let o=Math.max(0,...at.fights.map(a=>a.duration));if(Zs=s?pi==="train"&&!e.place?1/0:Math.min(30,10+at.round*5)+(pi==="play"&&!pt.games?10:0):i==="fight"?Math.max(o+.65,1.3):i==="result"?3.6:0,t!=null&&(Zs=t),gi=n??Zs,s&&at.round===1&&pt.hints&&(!Pt?.online||gi>12)&&oe(ln[at.mod].name+" · "+ln[at.mod].desc,3e3),e.place&&!Br){let a=at.paired?Math.max(-15,Math.min(15,Math.round((at.paired[1-$e]-at.paired[$e])/100))):0,l=pi==="online",c=l?Pt.game:Ce.id?"local:"+crypto.randomUUID():null,h=c&&pt.history.find(u=>u.matchId===c);Br=h?{tokens:0,crowns:0,ups:[],...h}:g0(pt,e,at.mod,at.round,pi==="play"||!!at.paired||l&&!Pt.private,a,c,at.players.length,!Ce.id),Ce.id&&!l&&!h&&Ce.queue({op:"finish",result:{game:c,round:at.round,mod:at.mod,ruler:e.ruler,wins:e.wins,place:e.place,rated:pi==="play",cards:e.field.filter(u=>u?.card>=0).map(u=>u.card)}}),vi(e.place===1?"won":"lost"),Dh()}else i==="end"&&Dh();De(),Fh(),Xo(i==="fight")}function vg(){!at||Pt&&!Pt.host||at.phase==="end"||(at.phase==="deploy"?f0(at):at.phase==="fight"?p0(at):Ud(at),kh())}function ei(n){if(!at||re().place)return;let t=re(),e=t.merges;if(Pt?.online){let i=Pt.order(at,$e,n);if(i.error){oe(i.error),sn(),De();return}n.type==="choice"&&Ln(),at=i.state,re().merges>e?uf(re().merges-e):ag(n.type),sn(),De();return}if(Pt&&!Pt.host)Pt.post({type:"action",round:at.round,phase:at.phase,action:n});else{let i=Lr(at,$e,n);if(i){oe(i),De();return}Xo()}n.type==="choice"&&Ln(),t.merges>e?uf(t.merges-e):ag(n.type),sn(),De(),(!Pt||Pt.host)&&Fh()}function sn(){ws(),mi=null,Dn=Ni=Ba=Yo=-1,Yi=!1,vn=null,mt("#drag").hidden=!0,mt("#match").classList.remove("selling")}function pf(){let n=J0(at,Ba>=0?at.players[Je]:re(),Dn,Ni,Ba);hg("detail",n),mt("#detail").hidden=!n,document.querySelectorAll(".slot").forEach(t=>t.classList.toggle("selected",Dn===+t.dataset.cell)),document.querySelectorAll("[data-item]").forEach(t=>t.classList.toggle("selected",Ni===+t.dataset.item))}function De(){let n=ng(at,$e,Je,pt,kr,pi==="train",!!Pt,Yi);for(let[e,i]of Object.entries(n))hg(e,i);let t=at.pairs.find(e=>e.includes(Je))||at.pairs[0];Lh=[];for(let e of t){let i=+(e!==Je);i&&at.paired&&at.phase==="deploy"||at.players[e].field.forEach((s,r)=>{if(!s)return;let o=i?39-r:r;Lh.push({...s,side:i,model:Go(s),x:o%5,y:Math.floor(o/5),star:s.star,hp:100,max:100,shield:0,gear:s.gear,action:"idle"})})}$o=-1,xg(),pf()}function xg(){let n=Math.max(0,Math.ceil(gi));if(n!==$o){n>=1&&n<=3&&$o===n+1&&at.phase==="deploy"&&!re()?.ready&&!re()?.place&&!Jt&&vi("tick");for(let t of document.querySelectorAll(".seconds"))t.textContent=Number.isFinite(n)?n:"∞",t.classList.toggle("urgent",n<=5&&at.phase==="deploy");$o=n}for(let t of document.querySelectorAll(".tick"))t.style.transform="scaleX("+(Number.isFinite(Zs)&&Zs?Math.max(0,gi/Zs):1)+")"}function IM(n){let t=Math.max(0,n-rg)/1e3;if(rg=n,Jt==="queue"&&gg(),!at||at.phase==="end"||!Pt&&(Jt||document.hidden))return;let e=at.phase==="deploy";gi-=(Pt?t:Math.min(t,.22))*(e?1:kr),(gi<=0||e&&at.players.every(i=>!i.hp||i.ready))&&vg(),xg()}var Ih=-1,cg=null;function PM(){let n=Math.max(0,at.pairs.findIndex(_=>_.includes(Je))),t=at.pairs[n][1]===Je,e=at.fights[n]?.frames;if(!e?.length)return{units:Lh,fx:[]};let i=at.phase==="fight"?Math.max(0,Zs-gi):e.at(-1).t,s=Math.min(e.length-1,Math.floor(i*10)),r=e[s],o=e[s+1],a=Math.min(1,Math.max(0,(i-r.t)*10)),l=bs===Un&&at.phase==="fight",c=[];if(!l&&at.phase==="fight"&&s>Fa)for(let _=Math.max(Fa+1,s-3);_<=s;_++)c.push(...e[_].fx);let h=Fa<0||cg!==e||Ih>i,u=at.phase==="fight"&&xn.sfx>0&&!Ue,d=l||u?Km(e,i,h?Math.max(-1,i-.068):Ih,t):null;l&&(c=d.events),u&&d.events.length&&xn.perform(t?d.events.map(_=>({..._,x:4-_.x})):d.events);let f=h?0:i-Ih;cg=e,Ih=i,Fa=s;let x=r.units.map(_=>{let m=o?.units.find(M=>M.uid===_.uid),p=_.x,b=_.y;return m&&Math.abs(m.x-p)<=1&&Math.abs(m.y-b)<=1&&(p+=(m.x-p)*a,b+=(m.y-b)*a),{..._,x:t?4-p:p,y:t?7-b:b,side:t?1-_.side:_.side}});return t&&(c=c.map(_=>({..._,x:4-_.x,y:7-_.y,tx:_.tx==null?void 0:4-_.tx,ty:_.ty==null?void 0:7-_.ty}))),{units:x,fx:c,actions:d?.actions,playDelta:l?f:void 0}}function Or(){Un?.qualityMode(pt.quality||"auto"),bs=Un?.ready&&!ug&&!pt.flat?Un:ig,mt("#flat").hidden=bs!==ig,mt("#arena").hidden=bs!==Un}function yg(n){if(requestAnimationFrame(yg),document.hidden||!at&&n-Ch<31||Jt&&Jt!=="study"&&!Pt&&n-Ch<78)return;let t=Math.min(.13,(n-Ch)/1e3);if(Ch=n,(!at||Ue)&&(!pt.flat&&!Oa&&Qt?.draw(n/1e3,t,!pt.effects,pt.quality),!at||!Pt))return;let e=at.players[Je],i=at.phase==="deploy";!Jt&&bs===Un&&Un.tune(t*1e3,n);let s=i?{units:Lh,fx:[]}:PM();Mg=s.units,bs.render({...s,phase:i?"deploy":"fight",selected:Dn,hover:Yo,tile:e.tile,mark:e.mark,dragging:!!vn?.drag,time:n/1e3,dt:Jt&&!Pt?0:t*(i?1:kr)}),mi&&!Jt&&!vn&&at.phase==="fight"&&n-(mi.last||0)>110&&(mi.last=n,mf(mt("#field"),mi.x,mi.y))}var lf=0;async function _g(n){if(!PACK.online){location.assign(PACK.url+"/?ranking=1");return}let t=++lf;fe("ladder",Ie("Рейтинг игроков","<p>Загружаем таблицу…</p>"));try{let e=await Xs({op:"board",page:n});Jt==="ladder"&&t===lf&&fe("ladder",W0(e,n))}catch{Jt==="ladder"&&t===lf&&fe("ladder",Ie("Рейтинг игроков","<p>Не удалось загрузить таблицу.</p>"+yt("ranking:"+n,"wave","Повторить","","wide")))}}document.addEventListener("submit",async n=>{let t=n.target;if(t.id!=="credentials")return;n.preventDefault();let e=mt("#authSubmit"),i=mt("#authError");if(e.disabled)return;let s=t.dataset.mode;e.disabled=!0,i.textContent="";let r=e.querySelector("span"),o=r.textContent;r.textContent=s==="login"?"Входим…":"Создаём…";let a=await Ce.authenticate(s,mt("#loginName").value.trim(),mt("#loginPassword").value,mt("#rememberMe").checked,mt("#importGuest")?.checked?Bo():void 0);if(e.disabled=!1,r.textContent=o,a){i.textContent=a,t.isConnected||oe(a);return}t.reset(),t.isConnected&&(Ln(),Ms(),df()),oe(s==="login"?"С возвращением, "+pt.name+"!":"Профиль создан. Прогресс сохранён.")});async function LM(){let n=await Ce.authenticate("logout");if(n){oe(n);return}Ln(),Ms(),oe("Вы вышли из аккаунта")}async function DM(){let n=mt("#nickname")?.value.trim().slice(0,14)||"";if(Ce.id){if(!await Ce.user("rename",n)||!["profile","signup"].includes(Jt))return}else pt.name=n||"Страж",ka();Ln(),Ms(),df()}function Hn(n){let[t,e]=n.split(":"),i=+(e||0);if(Ce.loading&&["play","train","find","room","profile","next","rulers"].includes(t)){oe("Открываем профиль…");return}["audio","toggle","audition","ready","sell","take","studyAction"].includes(t)||vi("click");let s=()=>fe("settings",X0(pt,!!at,!!Pt,!!re()?.reports?.length,xn.preview));switch(t){case"audition":Jt==="settings"&&(xn.audition(xn.preview===e?"":e),bg());break;case"close":{let r=["profile","login","signup"].includes(Jt);Ln(),r&&df();break}case"guide":fe("guide",V0());break;case"profile":Ph=Jt==="room"?{code:mt("#invite").value,paired:!!mt("#paired")?.checked}:null,PACK.online&&!Ce.id?fe("login",Jd(pt)):fe("profile",Kd(pt,Ce));break;case"guestProfile":fe("profile",Kd(pt,Ce));break;case"ranking":_g(i);break;case"login":case"signup":fe(t,Jd(pt,t==="signup"));break;case"showPass":{let r=mt("#loginPassword");r.type=r.type==="password"?"text":"password",mt('[data-a="showPass"]').setAttribute("aria-label",r.type==="text"?"Скрыть пароль":"Показать пароль");break}case"logout":LM();break;case"saveName":DM();break;case"book":fe("book",Z0(pt,i),!0);break;case"study":Rh(i);break;case"shopStudy":at&&!Pi(at,i)&&re()?.shop[i]!=null&&Rh(re().shop[i],"info:"+i);break;case"studyPrev":Ue&&Rh(Ue.prev);break;case"studyNext":Ue&&Rh(Ue.next);break;case"studyBack":{if(!Ue)break;let r=dg;Ln(),Hn(r||"book"),mt("#modal .popbody")&&(mt("#modal .popbody").scrollTop=fg);break}case"studyAction":Qt?.perform();break;case"studyRank":{if(!Ue||Ue.tower||Ue.leader||!Number.isInteger(i)||i<1||i>4)break;Ue.rating=i;for(let r of document.querySelectorAll(".folioGrade button"))r.setAttribute("aria-pressed",String(r.dataset.a===n));mt(".folioStats").innerHTML=af(pt,Ue,i),Qt&&!pt.flat&&!Oa&&i!==Qt.level&&(Qt.level=i,pt.effects&&(Qt.arrival=.27));break}case"studyRun":Qt&&(Qt.running=!Qt.running,mt('#modal [data-a="studyRun"]').setAttribute("aria-pressed",String(Qt.running)));break;case"studyZoom":if(Qt){Qt.setZoom(!Qt.zoomed);let r=mt('#modal [data-a="studyZoom"]');r.setAttribute("aria-pressed",String(Qt.zoomed)),r.title=Qt.zoomed?"Отдалить":"Приблизить",r.setAttribute("aria-label",r.title)}break;case"road":fe("road",$0(pt));break;case"settings":s();break;case"fullscreen":(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>oe("Полный экран недоступен"));break;case"audio":case"toggle":t==="audio"?pt.sound||pt.music?(pt.wasSound=pt.sound,pt.wasMusic=pt.music,pt.sound=pt.music=!1):(pt.sound=pt.wasSound??!0,pt.music=pt.wasMusic??!0,!pt.musicVolume&&pt.music&&(pt.musicVolume=24),!pt.sfxVolume&&pt.sound&&(pt.sfxVolume=58)):(pt[e]=!pt[e],e==="music"&&pt.music&&!pt.musicVolume&&(pt.musicVolume=24),e==="sound"&&pt.sound&&!pt.sfxVolume&&(pt.sfxVolume=58)),ka(),Nh(),Or(),t==="toggle"&&e==="sound"&&pt.sound&&vi("move"),at?De():Ms(),t==="toggle"&&s();break;case"practice":fe("practice",Zd(pt));break;case"trainR":fe("practice",Zd(pt,i));break;case"train":Wo("train",+mt("#practiceR").value,+mt("#practiceM").value);break;case"play":Wo("play");break;case"transfer":fe("transfer",Ie("Продолжить матч?","<p>Управление перейдёт на это устройство. На предыдущем устройстве откроется главное меню.</p>"+yt("takeover","sword","Продолжить здесь","","gold wide")+yt("close","close","Отмена","","wide")));break;case"takeover":Ce.active&&Ys("transfer",Ce.active);break;case"find":Ys("find");break;case"newSearch":qo(),Ys("find");break;case"share":og();break;case"sendLink":og(!0);break;case"openRoom":Ys("create");break;case"roomGo":Pt?.launch();break;case"stopSearch":Pt?.online&&Pt.cancel();break;case"room":fe("room",nf(pt));break;case"host":PACK.online?Ys("create"):lg();break;case"join":{let r=mt("#invite").value.trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(r)){oe("Проверьте код приглашения");return}PACK.online?Ys("join",r):lg(r);break}case"cancel":Pt?.close(),Pt=null,Ln();break;case"duo":Xi&&Pt?.host&&Pt.members.length===2&&Pt.members.every(r=>r.paired)?Wo("room",pt.selected,void 0,!0):oe("Для рейтинговой игры нужны два согласия");break;case"begin":Pt?.host&&Pt.members.length>1?Wo("room"):oe("Пригласите ещё одного игрока");break;case"copy":navigator.clipboard?navigator.clipboard.writeText(Pt.code).then(()=>oe("Код скопирован")).catch(()=>oe("Код · "+Pt.code)):oe("Код · "+Pt.code);break;case"rulers":fe("rulers",H0(pt),!0);break;case"ruler":fe("ruler",G0(pt,i));break;case"unlock":if(pt.tokens<Dr(i)){oe("Нужно ещё "+(Dr(i)-pt.tokens)+" печатей");return}pt.open.includes(i)||(pt.tokens-=Dr(i),pt.open.push(i),vi("learn"));case"pick":pt.open.includes(i)&&(pt.selected=i,ka(),Ln(),Ms());break;case"prev":case"next":pt.selected=pt.open[(pt.open.indexOf(pt.selected)+pt.open.length+(t==="next"?1:-1))%pt.open.length],Zo(),ka();break;case"quit":if(at.phase==="end"||re().place&&!Pt?.host){qo();break}fe("quit",Ie("Покинуть турнир?","<p>"+(Pt?.host?"Вы хозяин комнаты. Матч завершится у всех игроков.":Pt?.online?"Вы сдадитесь. Остальные участники смогут продолжить матч.":Pt?"Вашим отрядом продолжит управлять бот.":"Эта партия завершится без наград.")+"</p>"+yt("close","arrow","Продолжить","","wide gold")+yt("exit","gate","Выйти","","wide danger")));break;case"exit":qo();break;case"replay":Wo(pi,re().ruler,pi==="train"?at.mod:void 0);break;case"task":fe("task",of(re(),at.phase==="fight"||re().ready));break;case"info":gf(i);break;case"hire":Ln(),ei({type:"buy",slot:i});break;case"choice":ei({type:"choice",slot:i});break;case"rule":fe("rule",Ie(ln[at.mod].name,"<p>"+ln[at.mod].desc+"</p>"+yt("close","check","В строй","","gold wide")));break;case"mark":{let r=!Yi;sn(),Je=$e,Yi=r,De();break}case"clear":sn(),De();break;case"scores":Dh();break;case"log":fe("log",tg(at,re()));break;case"watch":Ln(),Hn("view:"+at.players.find(r=>r.hp).id);break;case"view":if(!at.players[i].hp){oe("Этот отряд выбыл");return}sn(),Je=i,Fa=-1,De();break;case"speed":kr=kr===1?2:kr===2?3:1,De();break;case"go":at.phase==="result"&&!Pt&&vg();break;case"ready":if(at.phase!=="deploy")return;if(!re().ready&&re().choices){Hn("task");return}ei({type:"ready"});break;case"trait":{let r=Ba;sn(),i!==r&&(Ba=i),De();break}case"sell":ei({type:"sell",from:Dn});break;case"take":ei({type:"unequip",from:Dn});break}}document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");if(t)Hn(t.dataset.a);else if(n.detail===0&&!Jt&&at){let e=n.target.closest("[data-slot],[data-cell],[data-item]");if(e?.dataset.slot!=null)gf(+e.dataset.slot);else if(e?.dataset.cell!=null)vf(+e.dataset.cell);else if(e?.dataset.item!=null){let i=+e.dataset.item;sn(),Ni=i,De()}else n.target===mt("#veil")&&hf()}else n.target===mt("#veil")&&hf()});function bg(){for(let n of document.querySelectorAll("[data-track]"))n.disabled=!xn.volume,n.setAttribute("aria-pressed",String(xn.preview===n.dataset.track))}document.addEventListener("input",n=>{let t=n.target,e=t.dataset.volume,i=t.dataset.sound;if(!e||!i)return;pt[e]=Number(t.value),pt[i]=pt[e]>0;let s=t.closest(".level");s.querySelector("output").value=pt[e]+"%",s.querySelector("button").innerHTML=de(pt[i]?"sound":"mute",19),Nh(),bg(),ka()});document.addEventListener("change",n=>{if(n.target.id==="quality"){let t=n.target.value;pt.flat=t==="flat",pt.flat||(pt.quality=t),ka(),Or(),at?De():Zo(),!pt.flat&&!Un?.ready&&oe("Пока доступно только двумерное поле")}n.target.dataset.volume&&(n.target.dataset.sound==="sound"&&vi("move"),at?De():Ms()),n.target.id==="practiceR"&&(mt("#practiceRD").textContent=Ee[+n.target.value].desc),n.target.id==="practiceM"&&(mt("#practiceMD").textContent=ln[+n.target.value].desc)});document.addEventListener("keydown",n=>{if(n.target.id==="figure"&&Qt){if(n.key==="ArrowLeft"||n.key==="ArrowRight"){n.preventDefault(),Qt.spin+=n.key==="ArrowLeft"?-.21:.21;return}if(n.code==="Space"||n.key==="Enter"){n.preventDefault(),n.repeat||Qt.perform();return}}if(Ue&&["ArrowLeft","ArrowRight"].includes(n.key)&&!n.altKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),n.repeat||Hn(n.key==="ArrowLeft"?"studyPrev":"studyNext");return}if(n.key==="Escape"){Jt?hf():at&&Hn(Dn>=0||Ni>=0||Ba>=0||Yi?"clear":"settings");return}if(n.target.matches("input,select")){n.key==="Enter"&&n.target.id==="nickname"&&Hn("saveName"),n.key==="Enter"&&n.target.id==="invite"&&Hn("join");return}if(!(n.repeat||!at||n.altKey||n.ctrlKey||n.metaKey)){if(n.code==="KeyP"){(!Jt||Jt==="settings")&&Hn(Jt?"close":"settings");return}Jt||n.code==="Space"&&n.target.matches("button:focus-visible")||(n.code==="Space"?(n.preventDefault(),Hn(at.phase==="result"?"go":"ready")):["1","2","3"].includes(n.key)&&ei({type:"buy",slot:+n.key-1}))}});var Mg=[],Fr=null,wg=0,mi=null;function ws(){clearTimeout(wg),Fr?.el&&Fr.el.removeAttribute("aria-describedby"),Fr=null,mt("#inspect").hidden=!0}function Sg(n,t){if(!at||!bs)return;let e=bs.hitUnit(n,t),i=Mg.find(a=>a.uid===e&&a.action!=="dead");if(!i)return;let s=at.pairs.find(a=>a.includes(Je))||at.pairs[0];if(!s)return;let r=i.side?s.find(a=>a!==Je):Je,o=at.players[r];if(o)return{p:o,u:{...i,live:at.phase!=="deploy"},key:"u"+e}}function UM(n,t,e){if(!at||Jt||vn||Yi||document.hidden)return;let i=n.closest(".lot"),s=n.closest("[data-cell]"),r=re();if(i){let o=+i.querySelector("[data-slot]").dataset.slot;if(r.shop[o]!=null)return{key:"s"+o+"-"+r.bought,p:r,u:Qd(at,r,o),el:i}}if(s){let o=Me(r,+s.dataset.cell);if(o)return{key:"b"+o.uid,p:r,u:o,el:s}}if(n.closest("#field"))return Sg(t,e)}function mf(n,t,e,i=!1){let s=UM(n,t,e);if(!s){ws();return}if(Fr?.key===s.key&&Fr.el===s.el&&!i)return;ws();let r=Fr=s,o=()=>{if(r!==Fr||Jt||vn||!at||r.el&&!r.el.isConnected)return;let a=mt("#inspect");a.innerHTML=Eh(r.p,r.u),a.hidden=!1;let l=a.offsetWidth,c=a.offsetHeight,h=t+20,u=e-c*.56;if(r.el){r.el.setAttribute("aria-describedby","inspect");let d=r.el.getBoundingClientRect();h=d.left+(d.width-l)/2,u=d.top-c-10,u<7&&(d.right+l+15<innerWidth?h=d.right+9:d.left>l+15&&(h=d.left-l-9))}else h+l>innerWidth-8&&(h=t-20-l);a.style.left=Math.round(Math.max(7,Math.min(innerWidth-l-7,h)))+"px",a.style.top=Math.round(Math.max(7,Math.min(innerHeight-c-7,u)))+"px"};i?o():wg=setTimeout(o,105)}mt("#match").addEventListener("pointermove",n=>{n.pointerType==="touch"||vn||Jt||(mi=n.target.closest("#field")?{x:n.clientX,y:n.clientY}:null,mf(n.target,n.clientX,n.clientY))},{passive:!0});mt("#match").addEventListener("pointerleave",()=>{mi=null,ws()});mt("#match").addEventListener("focusin",n=>{n.target.matches("[data-cell]:focus-visible,.buy:focus-visible,.info:focus-visible")&&mf(n.target,0,0,!0)});mt("#match").addEventListener("focusout",ws);window.addEventListener("resize",()=>{mi=null,ws()});window.addEventListener("blur",()=>{mi=null,ws()});document.addEventListener("pointerdown",()=>{mi=null,ws()},{capture:!0,passive:!0});function gf(n){!at||re()?.place||re()?.shopPending||re()?.shop[n]==null||(sn(),pf(),fe("offer",K0(at,re(),n)))}var Uh=(n,t=!1)=>{let e=document.elementFromPoint(n.clientX,n.clientY),i=e?.closest("[data-cell]");return i?+i.dataset.cell:e?.closest("#field")?bs.pick(n.clientX,n.clientY,t)??-1:e?.closest(".cards")?-2:-1};function vf(n){if(Yi&&n>=0&&n<40){ei({type:"mark",to:n});return}if(n<20){sn(),De();return}if(Ni>=0){ei({type:"equip",slot:Ni,to:n});return}if(Dn>=0&&Dn!==n&&at.phase==="deploy"){ei({type:"move",from:Dn,to:n});return}let t=Dn!==n&&Me(re(),n);sn(),t&&(Dn=n),De()}mt("#match").addEventListener("pointerdown",n=>{if(vn||Jt||n.button!==0||!at||n.target.closest("[data-a],#detail"))return;let t=n.target.closest("[data-slot],[data-cell],[data-item],#field");if(!t)return;if(t.id==="field"&&!Yi&&Dn<0&&Ni<0){let a=Sg(n.clientX,n.clientY);if(a&&($e!==Je||a.u.side||at.phase!=="deploy"||re().place)){n.preventDefault(),fe("scout",tf(a.p,a.u));return}}if(re().place)return;if($e!==Je){Hn("view:"+$e);return}let e=Uh(n),i=t.hasAttribute("data-slot")?+t.dataset.slot:null,s=t.hasAttribute("data-item")?+t.dataset.item:null,r=e>=20?Me(re(),e):null;if(at.phase==="fight"&&e>=0&&e<40)return;if(Yi&&t.id==="field"){vf(Uh(n,!0));return}n.preventDefault();let o=vn={x:n.clientX,y:n.clientY,from:e,slot:i,item:s,u:r,pid:n.pointerId};i!=null?setTimeout(()=>{vn!==o||vn.drag||Jt||re().place||!re().shop.length||gf(i)},430):r&&n.pointerType==="touch"&&!Yi&&Ni<0&&setTimeout(()=>{vn!==o||vn.drag||Jt||(sn(),pf(),fe("scout",tf(re(),r)))},445)});mt("#dock").addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointermove",n=>{let t=vn;if(!t||t.pid!==n.pointerId||!t.u&&t.slot==null&&t.item==null)return;let e=mt("#drag");!t.drag&&Math.hypot(n.clientX-t.x,n.clientY-t.y)>7&&(t.drag=!0,mt("#detail").hidden=!0,t.u&&t.u.card!==-2&&mt("#match").classList.add("selling"),e.innerHTML=t.item!=null?Ua(re().items[t.item],47):t.u?Vn(Go(t.u)):Pi(at,t.slot)?"?":Vn(Ut[re().shop[t.slot]].model),e.hidden=!1),t.drag&&(e.style.transform="translate("+n.clientX+"px,"+n.clientY+"px) translate(-50%,-75%)",Yo=Uh(n,!0),document.querySelectorAll(".slot").forEach(i=>i.classList.toggle("selected",+i.dataset.cell===Yo)))});document.addEventListener("pointercancel",()=>{vn&&(sn(),De())});document.addEventListener("pointerup",n=>{let t=vn;if(!t||t.pid!==n.pointerId)return;let e=Uh(n,!0);if(vn=null,Yo=-1,mt("#drag").hidden=!0,mt("#match").classList.remove("selling"),Jt){sn(),De();return}if(t.drag)sn(),e===-2&&t.u?ei({type:"sell",from:t.from}):e>=20?ei(t.slot!=null?{type:"buy",slot:t.slot,to:e}:t.item!=null?{type:"equip",slot:t.item,to:e}:{type:"move",from:t.from,to:e}):(De(),e>=0&&oe("Перетащите на свою половину поля"));else if(t.slot!=null)ei({type:"buy",slot:t.slot});else if(t.item!=null)if(Dn>=20)ei({type:"equip",slot:t.item,to:Dn});else{let i=Ni;sn(),i!==t.item&&(Ni=t.item),De()}else vf(t.from)});window.addEventListener("pagehide",()=>{Pt?.online||Pt?.close()});window.addEventListener("pageshow",n=>{n.persisted&&Pt?.online&&Pt.focus()});mt("#dust").innerHTML=Array.from({length:42},(n,t)=>`<i style="left:${Math.random()*100}%;top:${Math.random()*95}%;animation-delay:-${t*2.35}s;animation-duration:${6+Math.random()*9}s"></i>`).join("");Nh();Ms();Or();async function NM(){let n=new URLSearchParams(location.search);await Ce.refresh(),yh()?Ys("resume"):n.has("account")?Hn(!Ce.id&&n.get("account")==="signup"?"signup":"profile"):n.has("ranking")?_g(0):n.has("room")||n.has("friends")?(Hn("room"),n.has("room")&&(mt("#invite").value=(n.get("room")||"").slice(0,6).toUpperCase())):n.has("play")&&Ys("find"),(n.has("room")||n.has("play")||n.has("friends")||n.has("account")||n.has("ranking"))&&history.replaceState(null,"",location.pathname)}if(PACK.online){NM();let n=()=>{!document.hidden&&!at&&!Pt&&!Jt&&!Ce.loading&&Ce.refresh()};window.addEventListener("online",n),document.addEventListener("visibilitychange",n),setInterval(()=>{(Ce.id||Ce.offline)&&n()},2e4)}setInterval(()=>IM(performance.now()),33);requestAnimationFrame(yg);function Tg(n,t){n.addEventListener("webglcontextlost",e=>{e.preventDefault(),t(!0)}),n.addEventListener("webglcontextrestored",()=>t(!1))}Tg(mt("#arena"),n=>{ug=n,Or(),at&&!pt.flat&&n&&oe("Временно включено облегчённое поле")});Tg(mt("#figure"),n=>{Oa=n,Qt&&(Qt.w=0),Zo()});async function FM(){try{Un=new Zc(mt("#arena")),Un.reduced=!pt.effects,await Un.load(),Or(),Qt=new Qc(mt("#figure"),Un.models),Qt.onContact=()=>xn.pose(Ue,pt.selected),Zo()}catch(n){console.warn("Задействован запасной режим",n),Or()}}FM();})();
