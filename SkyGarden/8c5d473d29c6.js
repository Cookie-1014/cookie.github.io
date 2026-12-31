'use strict';
const $=s=>document.querySelector(s),el=id=>document.getElementById(id),T=THREE,V=T.Vector3,C=T.Color,Q=T.Quaternion,PI=Math.PI,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(x,y,t)=>x+(y-x)*t,smooth=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t)},damp=(k,t)=>1-Math.exp(-k*t),radian=x=>x*PI/180,cv=el('view')
const icons={film:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM10 8l6 4-6 4Z',walk:'M15 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 13l2-4 5-2 3 5 4 1M12 8l-2 7 5 3 1 4M10 15l-2 4-4 3',eye:'M1 12Q12-3 23 12 12 27 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',full:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9c0-4 7-4 6 0 0 2-3 2-3 5m0 3v.1',chart:'M4 3v17h17M8 16v-4m5 4V6m5 10V9',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',dusk:'M2 16h20M6 16a6 6 0 1 1 12 0M12 2v4M3 6l3 3m15-3-3 3M5 20h14',moon:'M21 14a9 9 0 0 1-11-11A9.5 9.5 0 1 0 21 14Z',play:'M7 4l12 8-12 8Z',pause:'M8 5v14m8-14v14',swap:'M3 8h17l-4-4M21 16H4l4 4'}
function icon(k){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(o=>{o.innerHTML=icon(o.dataset.i)+o.innerHTML;if(o.title)o.setAttribute('aria-label',o.title)})
const scene=new T.Scene(),camera=new T.PerspectiveCamera(53,1,.035,165),render=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',alpha:false})
render.shadowMap.enabled=true;render.shadowMap.type=T.PCFShadowMap;render.shadowMap.autoUpdate=false
function screenRatio(){return Math.min(devicePixelRatio,1.25,1500/innerWidth,950/innerHeight)}
function resize(){camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<750?64:53;camera.updateProjectionMatrix();render.setSize(innerWidth,innerHeight);render.setPixelRatio(screenRatio())}
resize();addEventListener('resize',resize)
const data={"seats":[[180.9,-1644.8,220.6,-1605.2,51.54,4.14,0.0,1.0],[222.2,-1644.8,261.8,-1605.2,51.54,4.14,0.0,1.0],[263.4,-1644.8,303.1,-1605.2,51.54,4.14,0.0,1.0],[140.6,-1522.1,177.2,-1464.3,51.54,4.14,1.0,0.0],[140.6,-1581.5,177.2,-1523.7,51.54,4.14,1.0,0.0],[151.9,-1169.8,206.2,-1126.2,49.94,4.14,0.0,1.0],[207.8,-1169.8,262.2,-1126.2,49.94,4.14,0.0,1.0],[263.8,-1169.8,318.1,-1126.2,49.94,4.14,0.0,1.0],[310.745,-1037.925,341.345,-1009.525,49.24,4.14,-1.0,0.0],[310.545,-976.925,341.145,-948.525,49.24,4.14,-1.0,0.0],[309.345,-907.625,339.945,-879.225,49.24,4.14,-1.0,0.0],[125.6,-913.6,169.2,-871.3,233.94,187.9,1.0,0.0],[125.6,-957.6,169.2,-915.2,233.94,187.9,1.0,0.0],[125.6,-1001.5,169.2,-959.2,233.94,187.9,1.0,0.0],[125.6,-1045.5,169.2,-1003.1,233.94,187.9,1.0,0.0],[351.5,-128.2,381.9,-71.4,48.84,4.14,-1.0,0.0],[351.5,-186.5,381.9,-129.8,48.84,4.14,-1.0,0.0],[351.5,-244.8,381.9,-188.1,48.84,4.14,-1.0,0.0],[227.5,-128.2,257.9,-71.4,48.84,4.14,1.0,0.0],[227.5,-186.5,257.9,-129.8,48.84,4.14,1.0,0.0],[227.5,-244.8,257.9,-188.1,48.84,4.14,1.0,0.0],[270.9,-1477.7,311.1,-1439.1,47.3,6.1,-0.57,-0.82],[149.0,-598.1,173.0,-574.1,47.8,6.3,0.3312,0.9435],[139.6,-594.8,163.6,-570.8,47.8,6.3,0.437,0.8995],[131.3,-589.5,155.3,-565.5,47.8,6.3,0.6371,0.7707],[124.6,-582.4,148.6,-558.4,47.8,6.3,0.8043,0.5942],[119.7,-573.8,143.7,-549.8,47.8,6.3,0.9228,0.3853],[117.0,-564.2,141.0,-540.2,47.8,6.3,0.9895,0.1446],[116.5,-551.9,140.5,-527.9,47.8,6.3,0.9997,-0.0256],[117.6,-540.8,141.6,-516.8,47.8,6.3,0.9767,-0.2144],[121.0,-531.4,145.0,-507.4,47.8,6.3,0.8934,-0.4492],[126.45,-523.2,150.45,-499.2,47.8,6.3,0.7589,-0.6512],[133.7,-516.6,157.7,-492.6,47.8,6.3,0.6732,-0.7395]],"fixtures":{"stars":[[4.965296619770498,1.444694332354004,4.389382288775302,0.6499999999999999,0.129,-23,false],[5.033798708157988,3.621288430231516,4.376825274063435,0.055,0.133,-52,true],[4.680192510742529,5.405524255322291,4.441644293857927,0.49647359964293536,0.193,-23,false],[5.229041929596519,6.023611149407941,4.34103553302478,0.5662199788745583,0.129,-52,false],[4.936441401223547,7.841939854453528,4.394671695453809,0.2977872386450492,0.161,-23,false],[4.646405782777407,9.626858604197608,4.44783768810489,0.055,0.133,-52,true],[5.256662307029444,10.220952611599586,4.335972483212188,0.3928698259402274,0.129,-23,false],[5.088700665747936,11.652499005243925,4.366761278856934,0.42220356224372074,0.161,-52,false],[5.019395486214151,13.58533871775208,4.379465506998002,0.6195248352610804,0.193,-23,false],[5.03685247493749,15.82970814643275,4.376265492671667,0.055,0.133,-52,true],[6.685641808482558,1.36103004171828,4.074028401723766,0.5911130698973024,0.161,-23,false],[6.86456625296384,3.486224199734835,4.041230031125856,0.46523731589142936,0.193,-52,false],[6.424707083838641,5.329265303860836,4.12185995333509,0.3561007083387868,0.129,-23,false],[6.9533479834640985,6.0262319654667635,4.024955585743541,0.055,0.133,-52,true],[6.601851452288386,7.922218590545214,4.0893878857951265,0.3153833273576653,0.193,-23,false],[6.704018043397738,9.849704819303327,4.070659881761667,0.5269097153318163,0.129,-52,false],[7.1185077429231285,11.49347826142386,3.9946803988382342,0.5384186262205916,0.161,-23,false],[6.622870346552602,12.156261230999178,4.085534943925531,0.055,0.133,-52,true],[7.094795852794732,13.477068936693172,3.9990269897261506,0.6447420872943743,0.129,-23,false],[6.388042678779712,13.877088851039815,4.128580850238592,0.365867359383946,0.161,-52,false],[6.411318663744169,15.399625785907617,4.124314164470142,0.45298195222165394,0.193,-23,false],[7.011165355352105,16.23995493467612,4.014357170330392,0.055,0.133,-52,true],[8.79411346847101,1.2501077486611791,3.6875276354367585,0.2902520351102003,0.161,-23,false],[8.24149783237688,1.8177240366737237,3.788826775883223,0.612345502308999,0.193,-52,false],[8.537097753769757,3.6421125577645626,3.7346407992344552,0.43414498489917885,0.129,-23,false],[8.338438719556024,5.859834820196767,3.7710566877713987,0.055,0.133,-52,true],[8.514586519020597,7.476245911428265,3.738767299792052,0.6392011725012381,0.193,-23,false],[7.9669494797988705,8.163715852699625,3.8391538211396963,0.3017580626261622,0.129,-52,false],[8.65701024953097,9.402549330214157,3.7126598201306855,0.5556257273220766,0.161,-23,false],[8.194255930934276,10.042337234259435,3.797486617727394,0.055,0.133,-52,true],[8.446924575143044,11.899632497978587,3.7511703088784003,0.3259857299905374,0.129,-23,false],[8.425436439635135,14.03720057156606,3.755109266654067,0.6495812600338378,0.161,-52,false],[8.695161912819145,15.51844359754412,3.7056662961598263,0.3420123157101446,0.193,-23,false],[8.061148493923,16.23995493467612,3.821886341650476,0.055,0.133,-52,true],[10.204258591765466,1.5334620698483548,3.4290360554587878,0.5763665509748401,0.161,-23,false],[10.06133020896391,3.6469558583735875,3.4552360421720394,0.29461766317351945,0.193,-52,false],[10.010064796098433,5.682720387845478,3.4646334278388835,0.6292755230221639,0.129,-23,false],[10.35268369694019,7.321672493266718,3.4018284728410677,0.055,0.133,-52,true],[9.702419775319285,8.0374436792452,3.5210273735256763,0.41048452046302514,0.193,-23,false],[9.721963591812496,9.204601956221921,3.517444825941972,0.6260084790525209,0.129,-52,false],[10.372227513433415,10.080532338167075,3.3982459252573634,0.2932179327798452,0.161,-23,false],[10.04073616113972,11.990395013995652,3.4590111060801974,0.055,0.133,-52,true],[10.262087368086227,13.650393832791167,3.4184355495162393,0.47751483874101,0.129,-23,false],[9.777130430130626,14.28435734865144,3.5073322758478866,0.3468639926884733,0.161,-52,false],[10.10473491174372,15.884638340744232,3.447279591438928,0.6489925653558295,0.193,-23,false],[3.594,8.39,1.783,0.13,0.079,-90,false],[3.594,8.82,1.783,0.21,0.079,-90,false],[3.594,9.24,1.783,0.16,0.079,-90,false],[3.594,9.66,1.783,0.22,0.079,-90,false],[3.594,10.15,1.783,0.145,0.093,-90,false],[3.594,10.65,1.783,0.22,0.079,-90,false],[3.594,11.08,1.783,0.16,0.079,-90,false],[3.594,11.52,1.783,0.21,0.079,-90,false],[3.594,11.98,1.783,0.13,0.079,-90,false]],"strips":[[1.09,12.15,1.77,3.59,12.15,1.77],[3.59,12.15,1.77,3.59,8.24,1.77],[3.59,8.24,1.77,1.09,8.24,1.77],[1.09,8.24,1.77,1.09,12.15,1.77],[0.916,16.33,2.04,1.445,16.855,2.04],[1.445,16.855,2.04,3.335,16.855,2.04],[3.335,16.855,2.04,3.864,16.33,2.04],[3.864,16.33,2.04,3.864,14.316,2.04],[3.864,14.316,2.04,3.335,13.793,2.04],[3.335,13.793,2.04,1.445,13.793,2.04],[1.445,13.793,2.04,0.916,14.316,2.04],[0.916,14.316,2.04,0.916,16.33,2.04],[1.23,16.109,1.924,1.645,16.545,1.924],[1.645,16.545,1.924,3.135,16.545,1.924],[3.135,16.545,1.924,3.55,16.109,1.924],[3.55,16.109,1.924,3.55,14.539,1.924],[3.55,14.539,1.924,3.135,14.103,1.924],[3.135,14.103,1.924,1.645,14.103,1.924],[1.645,14.103,1.924,1.23,14.539,1.924],[1.23,14.539,1.924,1.23,16.109,1.924],[3.56,8.24,2.919,3.56,12.16,2.919],[3.594,8.22,1.783,3.594,12.18,1.783]]},"gh":{"source":"B07_Campus.gh","sha256":"afa662b5187837d1d2ea42f3a7f7f241d3d655d900f6ee00b36015306a8b7e3b","date":"2026-06-21","sky_pct":85.0,"efficiency_pct":18.0,"system":0.85,"capacity_Wh":450.0,"lamp_W":2.0,"lamps":[{"at":[4.965296619770498,1.444694332354004,4.389382288775302],"id":"P001"},{"at":[5.033798708157988,3.621288430231516,4.376825274063435],"id":"P002"},{"at":[4.680192510742529,5.405524255322291,4.441644293857927],"id":"P003"},{"at":[5.229041929596519,6.023611149407941,4.34103553302478],"id":"P004"},{"at":[4.936441401223547,7.841939854453528,4.394671695453809],"id":"P005"},{"at":[4.646405782777407,9.626858604197608,4.44783768810489],"id":"P006"},{"at":[5.256662307029444,10.220952611599586,4.335972483212188],"id":"P007"},{"at":[5.088700665747936,11.652499005243925,4.366761278856934],"id":"P008"},{"at":[5.019395486214151,13.58533871775208,4.379465506998002],"id":"P009"},{"at":[5.03685247493749,15.82970814643275,4.376265492671667],"id":"P010"},{"at":[6.685641808482558,1.36103004171828,4.074028401723766],"id":"P011"},{"at":[6.86456625296384,3.486224199734835,4.041230031125856],"id":"P012"},{"at":[6.424707083838641,5.329265303860836,4.12185995333509],"id":"P013"},{"at":[6.9533479834640985,6.0262319654667635,4.024955585743541],"id":"P014"},{"at":[6.601851452288386,7.922218590545214,4.0893878857951265],"id":"P015"},{"at":[6.704018043397738,9.849704819303327,4.070659881761667],"id":"P016"},{"at":[7.1185077429231285,11.49347826142386,3.9946803988382342],"id":"P017"},{"at":[6.622870346552602,12.156261230999178,4.085534943925531],"id":"P018"},{"at":[7.094795852794732,13.477068936693172,3.9990269897261506],"id":"P019"},{"at":[6.388042678779712,13.877088851039815,4.128580850238592],"id":"P020"},{"at":[6.411318663744169,15.399625785907617,4.124314164470142],"id":"P021"},{"at":[7.011165355352105,16.23995493467612,4.014357170330392],"id":"P022"},{"at":[8.79411346847101,1.2501077486611791,3.6875276354367585],"id":"P023"},{"at":[8.24149783237688,1.8177240366737237,3.788826775883223],"id":"P024"},{"at":[8.537097753769757,3.6421125577645626,3.7346407992344552],"id":"P025"},{"at":[8.338438719556024,5.859834820196767,3.7710566877713987],"id":"P026"},{"at":[8.514586519020597,7.476245911428265,3.738767299792052],"id":"P027"},{"at":[7.9669494797988705,8.163715852699625,3.8391538211396963],"id":"P028"},{"at":[8.65701024953097,9.402549330214157,3.7126598201306855],"id":"P029"},{"at":[8.194255930934276,10.042337234259435,3.797486617727394],"id":"P030"},{"at":[8.446924575143044,11.899632497978587,3.7511703088784003],"id":"P031"},{"at":[8.425436439635135,14.03720057156606,3.755109266654067],"id":"P032"},{"at":[8.695161912819145,15.51844359754412,3.7056662961598263],"id":"P033"},{"at":[8.061148493923,16.23995493467612,3.821886341650476],"id":"P034"},{"at":[10.204258591765466,1.5334620698483548,3.4290360554587878],"id":"P035"},{"at":[10.06133020896391,3.6469558583735875,3.4552360421720394],"id":"P036"},{"at":[10.010064796098433,5.682720387845478,3.4646334278388835],"id":"P037"},{"at":[10.35268369694019,7.321672493266718,3.4018284728410677],"id":"P038"},{"at":[9.702419775319285,8.0374436792452,3.5210273735256763],"id":"P039"},{"at":[9.721963591812496,9.204601956221921,3.517444825941972],"id":"P040"},{"at":[10.372227513433415,10.080532338167075,3.3982459252573634],"id":"P041"},{"at":[10.04073616113972,11.990395013995652,3.4590111060801974],"id":"P042"},{"at":[10.262087368086227,13.650393832791167,3.4184355495162393],"id":"P043"},{"at":[9.777130430130626,14.28435734865144,3.5073322758478866],"id":"P044"},{"at":[10.10473491174372,15.884638340744232,3.447279591438928],"id":"P045"}],"states":[{"minute":360,"clock":"06:00","h":12.85,"v":[0.91710001,0.33085929,0.22239538],"dni":108.8,"mean":2.8716953719542913,"power":36.79424228321877,"gen":4.5992802854023465,"stored":4.5992802854023465,"spill":0.0,"spent":0.0,"lit":0},{"minute":375,"clock":"06:15","h":15.87,"v":[0.9140106,0.29973638,0.27339116],"dni":127.43,"mean":4.778092674848303,"power":49.67271031226246,"gen":15.4076493598375,"stored":15.4076493598375,"spill":0.0,"spent":0.0,"lit":0},{"minute":390,"clock":"06:30","h":18.92,"v":[0.90700921,0.26878527,0.32417398],"dni":146.05,"mean":7.080253427493984,"power":64.66159542546264,"gen":29.699437577053136,"stored":29.699437577053136,"spill":0.0,"spent":0.0,"lit":0},{"minute":405,"clock":"06:45","h":21.99,"v":[0.89612541,0.2381383,0.37449887],"dni":164.68,"mean":9.906172846574329,"power":81.45050576633818,"gen":47.96345022602824,"stored":47.96345022602824,"spill":0.0,"spent":0.0,"lit":0},{"minute":420,"clock":"07:00","h":25.1,"v":[0.88140561,0.20792656,0.42413523],"dni":183.3,"mean":14.262646430612413,"power":99.51082749359385,"gen":70.58361688351974,"stored":70.58361688351974,"spill":0.0,"spent":0.0,"lit":0},{"minute":435,"clock":"07:15","h":28.22,"v":[0.86291274,0.17827937,0.47286158],"dni":201.73,"mean":18.73890755900582,"power":119.2175968616381,"gen":97.92466992792373,"stored":97.92466992792373,"spill":0.0,"spent":0.0,"lit":0},{"minute":450,"clock":"07:30","h":31.36,"v":[0.84072592,0.1493236,0.52046364],"dni":220.15,"mean":22.89257937991532,"power":140.2688001820482,"gen":130.36046955838452,"stored":130.36046955838452,"spill":0.0,"spent":0.0,"lit":0},{"minute":465,"clock":"07:45","h":34.52,"v":[0.81494009,0.1211832,0.56673388],"dni":238.58,"mean":27.601564796027382,"power":162.97679013072496,"gen":168.26616834748117,"stored":168.26616834748117,"spill":0.0,"spent":0.0,"lit":0},{"minute":480,"clock":"08:00","h":37.7,"v":[0.78566562,0.09397865,0.61147162],"dni":257.0,"mean":33.29724746178295,"power":186.71411672873148,"gen":211.97753170491322,"stored":211.97753170491322,"spill":0.0,"spent":0.0,"lit":0},{"minute":495,"clock":"08:15","h":40.88,"v":[0.75302783,0.06782638,0.65448351],"dni":267.55,"mean":39.504729919630876,"power":206.10982711355126,"gen":261.08052468519855,"stored":261.08052468519855,"spill":0.0,"spent":0.0,"lit":0},{"minute":510,"clock":"08:30","h":44.07,"v":[0.71716643,0.04283836,0.69558407],"dni":278.1,"mean":41.83516077450166,"power":225.32269133007313,"gen":315.0095894906516,"stored":315.0095894906516,"spill":0.0,"spent":0.0,"lit":0},{"minute":525,"clock":"08:45","h":47.27,"v":[0.67823492,0.01912155,0.73459632],"dni":288.65,"mean":45.62690922744762,"power":243.7126564054352,"gen":373.63900795759014,"stored":373.63900795759014,"spill":0.0,"spent":0.0,"lit":0},{"minute":540,"clock":"09:00","h":50.48,"v":[0.63640619,-0.00321923,0.77134739],"dni":299.2,"mean":53.89402055427036,"power":261.174021424124,"gen":436.74984268628504,"stored":436.74984268628504,"spill":0.0,"spent":0.0,"lit":0},{"minute":555,"clock":"09:15","h":53.68,"v":[0.59184728,-0.02409513,0.8056899],"dni":303.9,"mean":57.749085183468914,"power":273.09572062801345,"gen":503.53356044280224,"stored":450.0,"spill":53.53356044280224,"spent":0.0,"lit":0},{"minute":570,"clock":"09:30","h":56.87,"v":[0.54475474,-0.04341329,0.83747093],"dni":308.6,"mean":59.68524638181116,"power":284.3416183858082,"gen":573.21322781953,"stored":450.0,"spill":123.21322781952995,"spent":0.0,"lit":0},{"minute":585,"clock":"09:45","h":60.06,"v":[0.49533016,-0.061091,0.86655405],"dni":313.3,"mean":59.22467227923193,"power":294.34572011191773,"gen":645.5491451317457,"stored":450.0,"spill":195.54914513174572,"spent":0.0,"lit":0},{"minute":600,"clock":"10:00","h":63.23,"v":[0.44378514,-0.07705259,0.89281446],"dni":318.0,"mean":66.62731408092986,"power":303.35313455478916,"gen":720.2615019650841,"stored":450.0,"spill":270.2615019650841,"spent":0.0,"lit":0},{"minute":615,"clock":"10:15","h":66.37,"v":[0.39034031,-0.09122972,0.9161395],"dni":320.55,"mean":65.99988423721824,"power":309.15272101174475,"gen":796.8247339109008,"stored":450.0,"spill":346.8247339109008,"spent":0.0,"lit":0},{"minute":630,"clock":"10:30","h":69.46,"v":[0.33522449,-0.10356172,0.93642913],"dni":323.1,"mean":66.78220694251621,"power":314.1964147392686,"gen":874.7433758797774,"stored":450.0,"spill":424.74337587977755,"spent":0.0,"lit":0},{"minute":645,"clock":"10:45","h":72.48,"v":[0.2786736,-0.11399577,0.95359634],"dni":325.65,"mean":77.39396262953522,"power":317.8010092841567,"gen":953.7430538827056,"stored":450.0,"spill":503.7430538827057,"spent":0.0,"lit":0},{"minute":660,"clock":"11:00","h":75.37,"v":[0.22092975,-0.12248723,0.96756753],"dni":328.2,"mean":72.23254413437955,"power":320.4927241832208,"gen":1033.5297705661278,"stored":450.0,"spill":583.5297705661278,"spent":0.0,"lit":0},{"minute":675,"clock":"11:15","h":78.04,"v":[0.16224012,-0.12899973,0.97828279],"dni":330.1,"mean":71.08312609674029,"power":321.3883061370092,"gen":1113.7648993561565,"stored":450.0,"spill":663.7648993561565,"spent":0.0,"lit":0},{"minute":690,"clock":"11:30","h":80.3,"v":[0.10285596,-0.1335054,0.98569618],"dni":332.0,"mean":74.32001139954917,"power":321.39783706160915,"gen":1194.1131672559839,"stored":450.0,"spill":744.1131672559839,"spent":0.0,"lit":0},{"minute":705,"clock":"11:45","h":81.8,"v":[0.04303148,-0.13598495,0.98977593],"dni":333.9,"mean":73.88943438870938,"power":320.2818817704967,"gen":1274.323132109997,"stored":450.0,"spill":824.3231321099971,"spent":0.0,"lit":0},{"minute":720,"clock":"12:00","h":82.1,"v":[-0.01697721,-0.13642776,0.99050454],"dni":335.8,"mean":69.40478037521405,"power":318.659116400337,"gen":1354.1907568813513,"stored":450.0,"spill":904.1907568813514,"spent":0.0,"lit":0},{"minute":735,"clock":"12:15","h":81.07,"v":[-0.07691322,-0.13483194,0.98787889],"dni":337.58,"mean":67.14619329232679,"power":302.49172468802294,"gen":1431.8346120173962,"stored":450.0,"spill":981.8346120173964,"spent":0.0,"lit":0},{"minute":750,"clock":"12:30","h":79.09,"v":[-0.13651997,-0.13120432,0.98191024],"dni":339.35,"mean":64.7733168798217,"power":280.53237924833684,"gen":1504.7126250094411,"stored":450.0,"spill":1054.7126250094414,"spent":0.0,"lit":0},{"minute":765,"clock":"12:45","h":76.56,"v":[-0.19554229,-0.12556043,0.97262418],"dni":341.13,"mean":57.46993739570281,"power":257.2202214751535,"gen":1571.9317000998774,"stored":450.0,"spill":1121.9317000998776,"spent":0.0,"lit":0},{"minute":780,"clock":"13:00","h":73.75,"v":[-0.25372752,-0.11792443,0.9600605],"dni":342.9,"mean":49.86395186977145,"power":232.36954078911396,"gen":1633.1304203829109,"stored":450.0,"spill":1183.130420382911,"spent":0.0,"lit":0},{"minute":795,"clock":"13:15","h":70.78,"v":[-0.31082657,-0.10832901,0.94427309],"dni":339.63,"mean":48.568428836579386,"power":204.757861790985,"gen":1687.7713457054233,"stored":450.0,"spill":1237.7713457054235,"spent":0.0,"lit":0},{"minute":810,"clock":"13:30","h":67.72,"v":[-0.366595,-0.09681525,0.92532962],"dni":336.35,"mean":36.46536210498847,"power":180.23928461317306,"gen":1735.895989005943,"stored":450.0,"spill":1285.8959890059432,"spent":0.0,"lit":0},{"minute":825,"clock":"13:45","h":64.6,"v":[-0.42079408,-0.08343243,0.90331134],"dni":333.08,"mean":33.49084781920709,"power":158.83504605559594,"gen":1778.280280339539,"stored":450.0,"spill":1328.2802803395393,"spent":0.0,"lit":0},{"minute":840,"clock":"14:00","h":61.44,"v":[-0.47319179,-0.06823785,0.87831266],"dni":329.8,"mean":22.370318896188845,"power":135.40939298795095,"gen":1815.0608352199824,"stored":450.0,"spill":1365.0608352199827,"spent":0.0,"lit":0},{"minute":855,"clock":"14:15","h":58.26,"v":[-0.52356381,-0.05129655,0.85044083],"dni":322.43,"mean":12.891144209861165,"power":112.59224063885223,"gen":1846.0610394233329,"stored":450.0,"spill":1396.061039423333,"spent":0.0,"lit":0},{"minute":870,"clock":"14:30","h":55.07,"v":[-0.57169452,-0.03268105,0.81981542],"dni":315.05,"mean":7.46256739220778,"power":93.33090950582837,"gen":1871.801433191418,"stored":450.0,"spill":1421.8014331914183,"spent":0.0,"lit":0},{"minute":885,"clock":"14:45","h":51.87,"v":[-0.61737786,-0.01247106,0.78656789],"dni":307.68,"mean":0.0,"power":78.14902314922918,"gen":1893.2364247733003,"stored":450.0,"spill":1443.2364247733003,"spent":0.0,"lit":0},{"minute":900,"clock":"15:00","h":48.66,"v":[-0.66041828,0.00924693,0.75084099],"dni":300.3,"mean":0.0,"power":63.74512637261294,"gen":1910.9731934635306,"stored":450.0,"spill":1460.9731934635306,"spent":0.0,"lit":0},{"minute":915,"clock":"15:15","h":45.46,"v":[-0.70062596,0.03237635,0.71279382],"dni":289.4,"mean":0.0,"power":52.19718846476882,"gen":1925.4659828182034,"stored":450.0,"spill":1475.4659828182034,"spent":0.0,"lit":0},{"minute":930,"clock":"15:30","h":42.27,"v":[-0.73784034,0.05682514,0.67257902],"dni":278.5,"mean":4.979603459556379,"power":27.36192771094307,"gen":1935.4108723401673,"stored":450.0,"spill":1485.4108723401673,"spent":0.0,"lit":0},{"minute":945,"clock":"15:45","h":39.08,"v":[-0.77189612,0.08248527,0.63037493],"dni":267.6,"mean":4.366459274385678,"power":1.8764794087796886,"gen":1939.0656732301327,"stored":450.0,"spill":1489.0656732301327,"spent":0.0,"lit":0},{"minute":960,"clock":"16:00","h":35.9,"v":[-0.80264751,0.1092469,0.58636344],"dni":256.7,"mean":4.685925843778275,"power":0.0,"gen":1939.3002331562302,"stored":450.0,"spill":1489.3002331562302,"spent":0.0,"lit":0},{"minute":975,"clock":"16:15","h":32.73,"v":[-0.82996289,0.13699546,0.54073455],"dni":242.73,"mean":6.198034595737491,"power":0.0,"gen":1939.3002331562302,"stored":450.0,"spill":1489.3002331562302,"spent":0.0,"lit":0},{"minute":990,"clock":"16:30","h":29.58,"v":[-0.85372532,0.16561217,0.49368581],"dni":228.75,"mean":6.9642878248619695,"power":0.0,"gen":1939.3002331562302,"stored":450.0,"spill":1489.3002331562302,"spent":0.0,"lit":0},{"minute":1005,"clock":"16:45","h":26.45,"v":[-0.87383312,0.19497453,0.44542184],"dni":214.78,"mean":6.585717417111537,"power":0.0,"gen":1939.3002331562302,"stored":450.0,"spill":1489.3002331562302,"spent":0.0,"lit":0},{"minute":1020,"clock":"17:00","h":23.34,"v":[-0.89020023,0.22495687,0.39615396],"dni":200.8,"mean":5.1476865062419686,"power":0.0,"gen":1939.3002331562302,"stored":450.0,"spill":1489.3002331562302,"spent":0.0,"lit":0},{"minute":1035,"clock":"17:15","h":20.25,"v":[-0.90275666,0.25543086,0.3461004],"dni":150.6,"mean":3.766778148702217,"power":0.0,"gen":1939.3002331562302,"stored":450.0,"spill":1489.3002331562302,"spent":0.0,"lit":0},{"minute":1050,"clock":"17:30","h":17.19,"v":[-0.9114488,0.2862661,0.29548742],"dni":100.4,"mean":2.2082944686303803,"power":0.0,"gen":1939.3002331562302,"stored":450.0,"spill":1489.3002331562302,"spent":0.0,"lit":0},{"minute":1065,"clock":"17:45","h":14.16,"v":[-0.9162397,0.31733072,0.24455272],"dni":50.2,"mean":0.864865021756117,"power":1.7579360546134455,"gen":1939.5199751630569,"stored":450.0,"spill":1489.5199751630569,"spent":0.0,"lit":0},{"minute":1080,"clock":"18:00","h":11.16,"v":[-0.91710952,0.34849204,0.19355472],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":450.0,"spill":1489.7397171698835,"spent":0.0,"lit":0},{"minute":1095,"clock":"18:15","h":8.21,"v":[-0.91405644,0.37961762,0.14279805],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":450.0,"spill":1489.7397171698835,"spent":0.0,"lit":0},{"minute":1110,"clock":"18:30","h":5.32,"v":[-0.90710049,0.4105777,0.09270735],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":450.0,"spill":1489.7397171698835,"spent":0.0,"lit":0},{"minute":1125,"clock":"18:45","h":2.53,"v":[-0.8962943,0.44125225,0.04419256],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":450.0,"spill":1489.7397171698835,"spent":0.0,"lit":0},{"minute":1140,"clock":"19:00","h":-0.02,"v":[-0.88181962,0.47158673,-0.00034493],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":450.0,"spill":1489.7397171698835,"spent":0.0,"lit":45},{"minute":1155,"clock":"19:15","h":-3.29,"v":[-0.86338892,0.50127194,-0.05732386],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":427.5,"spill":1489.7397171698835,"spent":22.5,"lit":45},{"minute":1170,"clock":"19:30","h":-6.07,"v":[-0.84122134,0.53024467,-0.10576974],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":405.0,"spill":1489.7397171698835,"spent":45.0,"lit":45},{"minute":1185,"clock":"19:45","h":-8.77,"v":[-0.81545189,0.55840224,-0.15239801],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":382.5,"spill":1489.7397171698835,"spent":67.5,"lit":45},{"minute":1200,"clock":"20:00","h":-11.38,"v":[-0.78619142,0.58562442,-0.19735016],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":360.0,"spill":1489.7397171698835,"spent":90.0,"lit":45},{"minute":1215,"clock":"20:15","h":-13.92,"v":[-0.7535653,0.61179471,-0.24051316],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":337.5,"spill":1489.7397171698835,"spent":112.5,"lit":45},{"minute":1230,"clock":"20:30","h":-16.36,"v":[-0.7177132,0.63680109,-0.28173062],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":315.0,"spill":1489.7397171698835,"spent":135.0,"lit":45},{"minute":1245,"clock":"20:45","h":-18.71,"v":[-0.67878861,0.66053652,-0.3208388],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":292.5,"spill":1489.7397171698835,"spent":157.5,"lit":45},{"minute":1260,"clock":"21:00","h":-20.96,"v":[-0.63696455,0.68289597,-0.35767199],"dni":0.0,"mean":0.0,"power":0.0,"gen":1939.7397171698835,"stored":270.0,"spill":1489.7397171698835,"spent":180.0,"lit":45}]}},gh=data.gh
const hemi=new T.HemisphereLight(0xfff6dd,0xd3bb99,1.7),sun=new T.DirectionalLight(0xffebc4,2),focus=new V(5,1,-9)
scene.add(hemi,sun,sun.target);sun.target.position.copy(focus);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:60})
sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.setScalar(window.SkyBoot.lite?1024:2048);sun.shadow.normalBias=.015;sun.shadow.bias=-.00016
scene.fog=new T.FogExp2(0xd7e1de,.025)
const sky=new T.Mesh(new T.SphereGeometry(102,28,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{topC:{value:new C()},edge:{value:new C()},sunDir:{value:new V()}},vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 dir;uniform vec3 topC,edge,sunDir;void main(){vec3 d=normalize(dir);float k=pow(clamp(d.y*1.45,0.,1.),.58);vec3 c=mix(edge,topC,k);c+=vec3(1.,.76,.42)*pow(max(0.,dot(d,sunDir)),60.)*.8;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}))
sky.renderOrder=-2;scene.add(sky)
const garden=new T.Group(),campus=new T.Group(),mats={},textures={},wind={value:0},elements=[],walls=[],litWindows=[],lampLights=[]
scene.add(garden,campus)
const sg=window.SkyBoot
function unpackSky(b){
 const n=new DataView(b).getUint32(0,true),meta=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)))
 return meta.map(([k,p,l])=>[k,b.slice(4+n+p,4+n+p+l)])
}
async function inflate(b){return b}
function expandSky(o){
 const [name,N,lo,span,uv,count,type,raw]=o
 const a=new Uint8Array(raw)
 let at=0
 function delta(Ty,num,k){
  const arr=new Ty(num*k),size=Ty.BYTES_PER_ELEMENT
  for(let j=0;j<k;j++){
   let prev=0,off=at+j*num
   for(let i=0;i<num;i++,off++){
    let cur=a[off]|a[off+num*k]<<8
    if(size===4)cur|=a[off+num*k*2]<<16|a[off+num*k*3]<<24
    arr[j*num+i]=prev+=cur
   }
  }
  at+=size*num*k
  return arr
 }
 if(type===2){
  const loc=delta(Int16Array,N,3),scale=lo,colors=span.map(c=>c.map(x=>(x/255)**2.2))
  const p=new Float32Array(12*N),norm=new Float32Array(12*N),col=new Float32Array(12*N),ix=new (N*4>65535?Uint32Array:Uint16Array)(N*6)
  const tree=name.endsWith('Tree'),bloom=name.endsWith('Petal')
  const palette=colors.map(rgb=>rgb.map(x=>x*(tree?.9:1)))
  for(let i=0;i<N;i++){
    let x=loc[i]*.002,y=loc[i+N]*.002,z=loc[i+2*N]*.002
    const angle=(a[at+i]<<24>>24)*Math.PI/15
    let ny=(a[at+N+i]<<24>>24)/15
    const color=palette[a[at+N*2+i]]
    let rand=Math.imul(i+13,1664525)>>>0
    const rz=(rand%2039)/2039,rx=(rand%1129)/1129
    if(bloom)ny=.45+.52*ny
    const L=Math.sqrt(Math.max(0,1-ny*ny)),cs=Math.cos(angle),sn=Math.sin(angle)
    let nx=cs*L,nz=sn*L
    const W=scale*(bloom?.60:tree?.43:.39)*(.7+rx*.53)
    const H=scale*(bloom?.76:tree?.91:1.1)*(.78+rz*.46)
    const spin=(rx-.5)*(tree||bloom?5.9:2.15),s=Math.sin(spin),c=Math.cos(spin)
    const dx=(sn*c-cs*ny*s)*W,dy=L*s*W,dz=(-cs*c-sn*ny*s)*W
    const hx=(-sn*s-cs*ny*c)*H,hy=L*c*H,hz=(cs*s-sn*ny*c)*H
    for(let k=0;k<4;k++){
      let f=i*12+k*3,u=k===0?1:k===2?-1:0,v=k===1?1:k===3?-1:0
      p[f]=x+u*dx+v*hx;p[f+1]=y+u*dy+v*hy;p[f+2]=z+u*dz+v*hz
      norm[f]=nx;norm[f+1]=ny;norm[f+2]=nz
      for(let j=0;j<3;j++)col[f+j]=color[j]*(1+v*.16)
    }
    const j=i*6,k=i*4;ix[j]=k;ix[j+1]=k+1;ix[j+2]=k+2;ix[j+3]=k;ix[j+4]=k+2;ix[j+5]=k+3
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(norm,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(new T.BufferAttribute(ix,1));g.computeBoundingSphere()
  const mesh=new T.Mesh(g,mat(name.split('_').pop()))
  mesh.name=name;mesh.castShadow=tree;mesh.receiveShadow=true;garden.add(mesh)
  return
 }
 if(type===1){
  const pos=delta(Uint16Array,N,3),n=a.slice(at,at+N*6)
  at+=N*6
  const t=uv?delta(Int16Array,N,2):null
  const idx=delta(N<65536?Uint16Array:Uint32Array,count,1)
  const b=new ArrayBuffer(N*(uv?16:12)+4*count),out=new Uint8Array(b)
  new Uint16Array(b,0,3*N).set(pos);out.set(n,6*N)
  if(uv)new Int16Array(b,12*N,2*N).set(t)
  const h=N*(uv?16:12)
  for(let i=0,last=0;i<count;i++){let d=idx[i]-last;last=idx[i];out[h+i]=d;out[h+count+i]=d>>8;out[h+count*2+i]=d>>16;out[h+count*3+i]=d>>24}
  o[7]=b
 }
 return geometry([...o.slice(0,6),o[7]])
}
async function texture(s,flip=true){
 const im=new Image(),url=URL.createObjectURL(new Blob([s],{type:'image/webp'}))
 try{im.src=url;await im.decode()}finally{URL.revokeObjectURL(url)}
 let tex=new T.Texture(im);tex.flipY=flip;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=2;tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;return tex
}
function mat(type){
 if(mats[type])return mats[type]
 let glass=['Glass','PV','Panes'].includes(type),plant=['Tree','Leaf','Petal'].includes(type),kind=type==='L07'?'Oak':type
 const m=plant?new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}):new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.7,metalness:/Alloy|Bronze/.test(type)?.24:0})
 if(textures[kind]){m.map=textures[kind];m.color.setScalar(kind==='Oak'?1.68:1.35)}
 if(plant){
   m.color.setRGB(1.28,1.48,1.46)
   m.onBeforeCompile=s=>{s.uniforms.seconds=wind;s.vertexShader='uniform float seconds;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float h=smoothstep(.06,.55,position.y);float a=1.58*seconds-dot(position.xz,vec2(1.2,.7));float w=h*(sin(a)*.009+sin(a*1.63+position.y*3.)*.004);transformed.xz+=vec2(w,w*.48);`)}
 }
 if(glass){m.transparent=true;m.opacity=type==='PV'?.48:type==='Glass'?.185:.55;m.roughness=.18;m.depthWrite=false;m.color.setRGB(.64,.94,1);m.emissive.set(0x468e9b);m.emissiveIntensity=.16;if(type==='Panes')litWindows.push(m)}
 if(type==='LED'){m.emissive.set(0xffc068);m.emissiveIntensity=.2}
 mats[type]=m;return m
}
// Spatial foliage batches with shared position buffers and two reduced index sets.
const greenery=[]
function plantBatch(g,mesh){
 const p=g.attributes.position.array,idx=g.index?.array,parts=new Map()
 const count=p.length/3
 function cluster(size){
  const cells=new Map(),remap=new Uint32Array(count)
  for(let i=0,j=0;i<count;i++,j+=3){
   const key=Math.round(p[j]/size)+4096*(Math.round(p[j+1]/size)+4096*Math.round(p[j+2]/size))
   let k=cells.get(key)
   if(k===undefined){cells.set(key,i);k=i}
   remap[i]=k
  }
  return remap
 }
 const trunk=mesh.name.endsWith('Bark'),mid=cluster(trunk?.02:.012),low=cluster(trunk?.046:.031)
 for(let j=0;j<(idx?idx.length:count);j+=3){
  const a=idx?idx[j]:j,b=idx?idx[j+1]:j+1,c=idx?idx[j+2]:j+2
  const tile=Math.floor(p[3*a]/3.65)+64*Math.floor(-p[3*a+2]/3.7)
  let batch=parts.get(tile)
  if(!batch){batch=[[],[],[],new T.Box3()];parts.set(tile,batch)}
  batch[0].push(a,b,c)
  batch[3].expandByPoint(ta.fromArray(p,3*a)).expandByPoint(ta.fromArray(p,3*b)).expandByPoint(ta.fromArray(p,3*c))
  const d=mid[a],e=mid[b],f=mid[c],l=low[a],m=low[b],n=low[c]
  if(d!==e&&e!==f&&d!==f)batch[1].push(d,e,f)
  if(l!==m&&m!==n&&l!==n)batch[2].push(l,m,n)
 }
 for(let [key,part] of parts){
  const box=part[3].expandByScalar(.04),geo=new T.BufferGeometry()
  for(const k in g.attributes)geo.setAttribute(k,g.attributes[k])
  const sets=part.slice(0,3).map(indices=>new T.BufferAttribute(new (count>=65535?Uint32Array:Uint16Array)(indices),1))
  geo.setIndex(sets[0]);geo.boundingBox=box;geo.boundingSphere=box.getBoundingSphere(new T.Sphere())
  const patch=new T.Mesh(geo,mesh.material)
  patch.castShadow=mesh.castShadow;patch.receiveShadow=true;patch.name=mesh.name;garden.add(patch)
  greenery.push({geo,sets,box,lod:0})
 }
}
let quality=1,frameCost=20,samples=0,lastAdapt=0,lastPaint=0,lastMove=0,oldYaw=0,oldPitch=0
function detail(ms,elapsed){
 const active=keys.size||Math.abs(zoom-dist)>.002||pts.size||rightId!==null||speed>.005&&roam||Math.abs(yaw-oldYaw)+Math.abs(pitch-oldPitch)>.00005
 oldYaw=yaw;oldPitch=pitch
 if(active)lastMove=ms
 if(active&&elapsed>3&&elapsed<180&&document.visibilityState==='visible'){
  frameCost=mix(frameCost,elapsed,.09);samples++
  if(samples>=22&&ms-lastAdapt>950){
   const q=clamp(quality+(frameCost>31?-.14:frameCost>23?-.07:frameCost<16.95?.07:0),.62,1)
   if(Math.abs(q-quality)>.02){quality=q;lastAdapt=ms;frameCost=20}
   samples=0
  }
 }
 const ratio=screenRatio()*(ms-lastMove>880?1:Math.max(.72,quality))
 if(Math.abs(render.getPixelRatio()-ratio)>.03)render.setPixelRatio(ratio)
 for(const tile of greenery){
  const d=tile.box.distanceToPoint(camera.position)
  const bias=quality<.82?.77:1
  const near=(tile.lod===0?3.4:2.95)*bias,far=(tile.lod===2?6.6:7.3)*bias
  const k=d<near?0:d<far?1:2
  if(tile.lod!==k){tile.geo.setIndex(tile.sets[k]);tile.lod=k}
 }
}
async function geometry(o){
 if(o[0]==='L17_LED'){o[6]=null;return}
 let [name,N,lo,span,uv,count,buf]=o,b=await inflate(buf),g=new T.BufferGeometry()
 function layer(label,k,arr,fn){let out=new Float32Array(N*k);for(let j=0;j<k;j++)for(let i=0;i<N;i++)out[i*k+j]=fn(arr[j*N+i],j);g.setAttribute(label,new T.BufferAttribute(out,k))}
 layer('position',3,new Uint16Array(b,0,3*N),(x,j)=>lo[j]+x*span[j]/65535)
 layer('normal',3,new Int8Array(b,6*N,3*N),x=>x/127)
 layer('color',3,new Uint8Array(b,9*N,3*N),x=>(x/255)**2.2)
 if(uv)layer('uv',2,new Int16Array(b,12*N,2*N),x=>x/1024)
 if(count){
   let d=new Uint8Array(b,(uv?16:12)*N),ix=new Uint32Array(count),last=0
   for(let j=0;j<count;j++){last+=d[j]|d[j+count]<<8|d[j+2*count]<<16|d[j+3*count]<<24;ix[j]=last}
   g.setIndex(new T.BufferAttribute(ix,1))
 }
 const type=name.split('_').pop(),mesh=new T.Mesh(g,mat(type));mesh.name=name
 mesh.castShadow=!mesh.material.transparent&&!/Campus|L00|L07|L08|Petal|LED/.test(name);mesh.receiveShadow=true
 if(mesh.material.transparent)mesh.renderOrder=3
 if(/L09_|L10_|L11_|L12_|L32_|L15_Alloy|L13_|L23_|L31_|L33_|Final_Bark|Final_Glass|Campus_Panes|Campus_Red/.test(name)){g.computeBoundingBox();walls.push(mesh)}
 if(/^(?:Tree|Leaf|Petal|Bark)$/.test(type))plantBatch(g,mesh)
 else if(name.startsWith('Campus'))campus.add(mesh);else garden.add(mesh)
 o[6]=null
}
const starMat=new T.MeshStandardMaterial({color:0xffe3a0,roughness:.32,emissive:0xffbb52}),ribbonMat=new T.MeshStandardMaterial({color:0xffefcf,emissive:0xffab40}),brass=new T.MeshStandardMaterial({color:0xa36c35,roughness:.42,metalness:.48})
let lampPosition=0,lampTarget=0,lampFrame=null,lastLamps=-1
const brightness=new Float32Array(45),glows=new T.InstancedBufferAttribute(new Float32Array(54),1)
starMat.onBeforeCompile=shader=>{
 shader.vertexShader='attribute float lampPower; varying float vLampPower;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vLampPower=lampPower;')
 shader.fragmentShader='varying float vLampPower;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance *= (0.025+3.6*vLampPower);')
}
function lightFrame(dt){
 const step=dt*.87
 lampPosition+=clamp(lampTarget-lampPosition,-step,step)
 if(lastLamps===lampPosition)return
 lastLamps=lampPosition
 let count=0,energy=0
 for(let j=0;j<elements.length;j++){
  const rank=j<45?(j*17)%45:((j-45)*4+3)%9
  const width=j<45?45:9, sweep=lampPosition*(width+5)-rank
  const level=smooth(0,6,sweep)
  glows.setX(j,level)
  const glow=elements[j];glow.visible=level>.001;glow.material.opacity=level*(j<45?.79:.68)
  if(j<45){brightness[j]=level;energy+=level;if(level>=.5)count++}
 }
 glows.needsUpdate=true
 for(let p of lampLights){p.visible=energy>.001;p.intensity=(energy/45)*p.userData.w}
 ribbonMat.emissiveIntensity=.03+lampPosition*2.26
 el('lamp').innerHTML=count+'<em>/ 45</em>'
 if(lampFrame)drawAtlas(...lampFrame)
}
function lights(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=96
 let c=canvas.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48)
 g.addColorStop(0,'#ffe1a8c6');g.addColorStop(.16,'#ffbe6380');g.addColorStop(.44,'#ffac4b32');g.addColorStop(1,'#ffac4b00');c.fillStyle=g;c.fillRect(0,0,96,96)
 const halo=new T.SpriteMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const casing=[],wires=[],panels=[],strips=[],temp=new T.Object3D()
 function batch(geo,material,list,name){
  const m=new T.InstancedMesh(geo,material,list.length)
  list.forEach((item,i)=>m.setMatrixAt(i,item))
  m.name=name;m.computeBoundingSphere();garden.add(m)
 }
 function matrix(p,scale,q){
  temp.position.copy(p);temp.quaternion.copy(q);temp.scale.copy(scale);temp.updateMatrix();return temp.matrix.clone()
 }
 function rod(a,b,r,arr){
  const diff=b.clone().sub(a)
  arr.push(matrix(a.clone().lerp(b,.5),new V(r,diff.length(),r),new Q().setFromUnitVectors(new V(0,1,0),diff.normalize())))
 }
 const shape=new T.Shape()
 for(let j=0;j<10;j++){let r=j%2?.496:1,t=j*PI/5,x=Math.sin(t)*r,y=Math.cos(t)*r;j?shape.lineTo(x,y):shape.moveTo(x,y)}
 shape.closePath()
 const star=new T.ExtrudeGeometry(shape,{depth:.16,bevelEnabled:true,bevelThickness:.038,bevelSize:.026,bevelSegments:2}).translate(0,0,-.08)
 star.setAttribute('lampPower',glows)
 function pendant(x,y,z,drop,r,spin,flush=false){
  const center=new V(x,y-drop,z),q=new Q().setFromEuler(new T.Euler(flush?-1.483:-.10472,spin,0,'YXZ'))
  if(!flush)rod(new V(x,y+.014,z),new V(x,center.y+r*.78,z),.005,wires)
  rod(new V(x,y+.015,z),new V(x,y-.026,z),r*.18,wires)
  casing.push(matrix(center,new V(r*1.07,r*1.07,r),q))
  panels.push(matrix(center,new V(r*.93,r*.93,r*1.44),q))
  let glow=new T.Sprite(halo.clone());glow.position.copy(center);glow.scale.setScalar(r*6.1);glow.renderOrder=5;scene.add(glow);elements.push(glow)
 }
 for(const [x,y,z,drop,r,angle,flat] of data.fixtures.stars){
  pendant(x,z,-y,drop,r,-radian(angle),flat)
 }
 for(const [x,y,z,x1,y1,z1] of data.fixtures.strips){
  rod(new V(x,z,-y),new V(x1,z1,-y1),.011,strips)
  rod(new V(x,z+.013,-y),new V(x1,z1+.013,-y1),.012,wires)
 }
 batch(star,brass,casing,'星灯铜边');batch(star,starMat,panels,'星灯柔光罩')
 const pipe=new T.CylinderGeometry(1,1,1,10)
 batch(pipe,brass,wires,'灯槽与吊线');batch(pipe,ribbonMat,strips,'书吧与林隙小亭灯带')
 for(let [x,y,z,w] of [[5.21,3.2,-3,5],[5.32,3.32,-7.7,5.7],[5.45,3.35,-13.52,6],[8.7,2.99,-4,4],[8.9,2.97,-10,5],[9,2.9,-15,5],[2.69,1.382,-9.36,1.02],[2.55,1.39,-11.34,.76],[3.32,2.75,-10.57,2.4],[2.4,2.02,-15.34,3.32],[2.1,1.85,-5.25,1.35]]){
   let p=new T.PointLight(0xffc17b,0,6.5,1.68);p.visible=false;p.userData.w=w;p.position.set(x,y,z);scene.add(p);lampLights.push(p)
 }
}
const atlas={"ground":[[0.2,0.2],[0.2,0.6],[0.2,1.0],[0.2,1.4],[0.2,1.8],[0.2,2.2],[0.2,2.6],[0.2,3.0],[0.2,3.4],[0.2,3.8],[0.2,4.2],[0.2,4.6],[0.2,5.0],[0.2,5.4],[0.2,5.8],[0.2,6.2],[0.2,6.6],[0.2,7.0],[0.2,7.4],[0.2,7.8],[0.2,8.2],[0.2,8.6],[0.2,9.0],[0.2,9.4],[0.2,9.8],[0.2,10.2],[0.2,10.6],[0.2,11.0],[0.2,11.4],[0.2,11.8],[0.2,12.2],[0.2,12.6],[0.2,13.0],[0.2,13.4],[0.2,13.8],[0.2,14.2],[0.2,14.6],[0.2,15.0],[0.2,15.4],[0.2,15.8],[0.2,16.2],[0.2,16.6],[0.2,17.0],[0.2,17.4],[0.2,17.8],[0.6,0.2],[0.6,0.6],[0.6,1.0],[0.6,1.4],[0.6,1.8],[0.6,2.2],[0.6,2.6],[0.6,3.0],[0.6,3.4],[0.6,3.8],[0.6,4.2],[0.6,4.6],[0.6,5.0],[0.6,5.4],[0.6,5.8],[0.6,6.2],[0.6,6.6],[0.6,7.0],[0.6,7.4],[0.6,7.8],[0.6,8.2],[0.6,8.6],[0.6,9.0],[0.6,9.4],[0.6,9.8],[0.6,10.2],[0.6,10.6],[0.6,11.0],[0.6,11.4],[0.6,11.8],[0.6,12.2],[0.6,12.6],[0.6,13.0],[0.6,13.4],[0.6,13.8],[0.6,14.2],[0.6,14.6],[0.6,15.0],[0.6,15.4],[0.6,15.8],[0.6,16.2],[0.6,16.6],[0.6,17.0],[0.6,17.4],[0.6,17.8],[1.0,0.2],[1.0,0.6],[1.0,1.0],[1.0,1.4],[1.0,1.8],[1.0,2.2],[1.0,2.6],[1.0,3.0],[1.0,3.4],[1.0,3.8],[1.0,4.2],[1.0,4.6],[1.0,5.0],[1.0,5.4],[1.0,5.8],[1.0,6.2],[1.0,6.6],[1.0,7.0],[1.0,7.4],[1.0,7.8],[1.0,8.2],[1.0,8.6],[1.0,9.0],[1.0,9.4],[1.0,9.8],[1.0,10.2],[1.0,10.6],[1.0,11.0],[1.0,11.4],[1.0,11.8],[1.0,12.2],[1.0,12.6],[1.0,13.0],[1.0,13.4],[1.0,13.8],[1.0,14.2],[1.0,14.6],[1.0,15.0],[1.0,15.4],[1.0,15.8],[1.0,16.2],[1.0,16.6],[1.0,17.0],[1.0,17.4],[1.0,17.8],[1.4,0.2],[1.4,0.6],[1.4,1.0],[1.4,1.4],[1.4,1.8],[1.4,2.2],[1.4,2.6],[1.4,3.0],[1.4,3.4],[1.4,3.8],[1.4,4.2],[1.4,4.6],[1.4,5.0],[1.4,5.4],[1.4,5.8],[1.4,6.2],[1.4,6.6],[1.4,7.0],[1.4,7.4],[1.4,7.8],[1.4,8.2],[1.4,8.6],[1.4,9.0],[1.4,9.4],[1.4,9.8],[1.4,10.2],[1.4,10.6],[1.4,11.0],[1.4,11.4],[1.4,11.8],[1.4,12.2],[1.4,12.6],[1.4,13.0],[1.4,13.4],[1.4,13.8],[1.4,14.2],[1.4,14.6],[1.4,15.0],[1.4,15.4],[1.4,15.8],[1.4,16.2],[1.4,16.6],[1.4,17.0],[1.4,17.4],[1.4,17.8],[1.8,0.2],[1.8,0.6],[1.8,1.0],[1.8,1.4],[1.8,1.8],[1.8,2.2],[1.8,2.6],[1.8,3.0],[1.8,3.4],[1.8,3.8],[1.8,4.2],[1.8,4.6],[1.8,5.0],[1.8,5.4],[1.8,5.8],[1.8,6.2],[1.8,6.6],[1.8,7.0],[1.8,7.4],[1.8,7.8],[1.8,8.2],[1.8,8.6],[1.8,9.0],[1.8,9.4],[1.8,9.8],[1.8,10.2],[1.8,10.6],[1.8,11.0],[1.8,11.4],[1.8,11.8],[1.8,12.2],[1.8,12.6],[1.8,13.0],[1.8,13.4],[1.8,13.8],[1.8,14.2],[1.8,14.6],[1.8,15.0],[1.8,15.4],[1.8,15.8],[1.8,16.2],[1.8,16.6],[1.8,17.0],[1.8,17.4],[1.8,17.8],[2.2,0.2],[2.2,0.6],[2.2,1.0],[2.2,1.4],[2.2,1.8],[2.2,2.2],[2.2,2.6],[2.2,3.0],[2.2,3.4],[2.2,3.8],[2.2,4.2],[2.2,4.6],[2.2,5.0],[2.2,5.4],[2.2,5.8],[2.2,6.2],[2.2,6.6],[2.2,7.0],[2.2,7.4],[2.2,7.8],[2.2,8.2],[2.2,8.6],[2.2,9.0],[2.2,9.4],[2.2,9.8],[2.2,10.2],[2.2,10.6],[2.2,11.0],[2.2,11.4],[2.2,11.8],[2.2,12.2],[2.2,12.6],[2.2,13.0],[2.2,13.4],[2.2,13.8],[2.2,14.2],[2.2,14.6],[2.2,15.0],[2.2,15.4],[2.2,15.8],[2.2,16.2],[2.2,16.6],[2.2,17.0],[2.2,17.4],[2.2,17.8],[2.6,0.2],[2.6,0.6],[2.6,1.0],[2.6,1.4],[2.6,1.8],[2.6,2.2],[2.6,2.6],[2.6,3.0],[2.6,3.4],[2.6,3.8],[2.6,4.2],[2.6,4.6],[2.6,5.0],[2.6,5.4],[2.6,5.8],[2.6,6.2],[2.6,6.6],[2.6,7.0],[2.6,7.4],[2.6,7.8],[2.6,8.2],[2.6,8.6],[2.6,9.0],[2.6,9.4],[2.6,9.8],[2.6,10.2],[2.6,10.6],[2.6,11.0],[2.6,11.4],[2.6,11.8],[2.6,12.2],[2.6,12.6],[2.6,13.0],[2.6,13.4],[2.6,13.8],[2.6,14.2],[2.6,14.6],[2.6,15.0],[2.6,15.4],[2.6,15.8],[2.6,16.2],[2.6,16.6],[2.6,17.0],[2.6,17.4],[2.6,17.8],[3.0,0.2],[3.0,0.6],[3.0,1.0],[3.0,1.4],[3.0,1.8],[3.0,2.2],[3.0,2.6],[3.0,3.0],[3.0,3.4],[3.0,3.8],[3.0,4.2],[3.0,4.6],[3.0,5.0],[3.0,5.4],[3.0,5.8],[3.0,6.2],[3.0,6.6],[3.0,7.0],[3.0,7.4],[3.0,7.8],[3.0,8.2],[3.0,8.6],[3.0,9.0],[3.0,9.4],[3.0,9.8],[3.0,10.2],[3.0,10.6],[3.0,11.0],[3.0,11.4],[3.0,11.8],[3.0,12.2],[3.0,12.6],[3.0,13.0],[3.0,13.4],[3.0,13.8],[3.0,14.2],[3.0,14.6],[3.0,15.0],[3.0,15.4],[3.0,15.8],[3.0,16.2],[3.0,16.6],[3.0,17.0],[3.0,17.4],[3.0,17.8],[3.4,0.2],[3.4,0.6],[3.4,1.0],[3.4,1.4],[3.4,1.8],[3.4,2.2],[3.4,2.6],[3.4,3.0],[3.4,3.4],[3.4,3.8],[3.4,4.2],[3.4,4.6],[3.4,5.0],[3.4,5.4],[3.4,5.8],[3.4,6.2],[3.4,6.6],[3.4,7.0],[3.4,7.4],[3.4,7.8],[3.4,8.2],[3.4,8.6],[3.4,9.0],[3.4,9.4],[3.4,9.8],[3.4,10.2],[3.4,10.6],[3.4,11.0],[3.4,11.4],[3.4,11.8],[3.4,12.2],[3.4,12.6],[3.4,13.0],[3.4,13.4],[3.4,13.8],[3.4,14.2],[3.4,14.6],[3.4,15.0],[3.4,15.4],[3.4,15.8],[3.4,16.2],[3.4,16.6],[3.4,17.0],[3.4,17.4],[3.4,17.8],[3.8,0.2],[3.8,0.6],[3.8,1.0],[3.8,1.4],[3.8,1.8],[3.8,2.2],[3.8,2.6],[3.8,3.0],[3.8,3.4],[3.8,3.8],[3.8,4.2],[3.8,4.6],[3.8,5.0],[3.8,5.4],[3.8,5.8],[3.8,6.2],[3.8,6.6],[3.8,7.0],[3.8,7.4],[3.8,7.8],[3.8,8.2],[3.8,8.6],[3.8,9.0],[3.8,9.4],[3.8,9.8],[3.8,10.2],[3.8,10.6],[3.8,11.0],[3.8,11.4],[3.8,11.8],[3.8,12.2],[3.8,12.6],[3.8,13.0],[3.8,13.4],[3.8,13.8],[3.8,14.2],[3.8,14.6],[3.8,15.0],[3.8,15.4],[3.8,15.8],[3.8,16.2],[3.8,16.6],[3.8,17.0],[3.8,17.4],[3.8,17.8],[4.2,0.2],[4.2,0.6],[4.2,1.0],[4.2,1.4],[4.2,1.8],[4.2,2.2],[4.2,2.6],[4.2,3.0],[4.2,3.4],[4.2,3.8],[4.2,4.2],[4.2,4.6],[4.2,5.0],[4.2,5.4],[4.2,5.8],[4.2,6.2],[4.2,6.6],[4.2,7.0],[4.2,7.4],[4.2,7.8],[4.2,8.2],[4.2,8.6],[4.2,9.0],[4.2,9.4],[4.2,9.8],[4.2,10.2],[4.2,10.6],[4.2,11.0],[4.2,11.4],[4.2,11.8],[4.2,12.2],[4.2,12.6],[4.2,13.0],[4.2,13.4],[4.2,13.8],[4.2,14.2],[4.2,14.6],[4.2,15.0],[4.2,15.4],[4.2,15.8],[4.2,16.2],[4.2,16.6],[4.2,17.0],[4.2,17.4],[4.2,17.8],[4.6,0.2],[4.6,0.6],[4.6,1.0],[4.6,1.4],[4.6,1.8],[4.6,2.2],[4.6,2.6],[4.6,3.0],[4.6,3.4],[4.6,3.8],[4.6,4.2],[4.6,4.6],[4.6,5.0],[4.6,5.4],[4.6,5.8],[4.6,6.2],[4.6,6.6],[4.6,7.0],[4.6,7.4],[4.6,7.8],[4.6,8.2],[4.6,8.6],[4.6,9.0],[4.6,9.4],[4.6,9.8],[4.6,10.2],[4.6,10.6],[4.6,11.0],[4.6,11.4],[4.6,11.8],[4.6,12.2],[4.6,12.6],[4.6,13.0],[4.6,13.4],[4.6,13.8],[4.6,14.2],[4.6,14.6],[4.6,15.0],[4.6,15.4],[4.6,15.8],[4.6,16.2],[4.6,16.6],[4.6,17.0],[4.6,17.4],[4.6,17.8],[5.0,0.2],[5.0,0.6],[5.0,1.0],[5.0,1.4],[5.0,1.8],[5.0,2.2],[5.0,2.6],[5.0,3.0],[5.0,3.4],[5.0,3.8],[5.0,4.2],[5.0,4.6],[5.0,5.0],[5.0,5.4],[5.0,5.8],[5.0,6.2],[5.0,6.6],[5.0,7.0],[5.0,7.4],[5.0,7.8],[5.0,8.2],[5.0,8.6],[5.0,9.0],[5.0,9.4],[5.0,9.8],[5.0,10.2],[5.0,10.6],[5.0,11.0],[5.0,11.4],[5.0,11.8],[5.0,12.2],[5.0,12.6],[5.0,13.0],[5.0,13.4],[5.0,13.8],[5.0,14.2],[5.0,14.6],[5.0,15.0],[5.0,15.4],[5.0,15.8],[5.0,16.2],[5.0,16.6],[5.0,17.0],[5.0,17.4],[5.0,17.8],[5.4,0.2],[5.4,0.6],[5.4,1.0],[5.4,1.4],[5.4,1.8],[5.4,2.2],[5.4,2.6],[5.4,3.0],[5.4,3.4],[5.4,3.8],[5.4,4.2],[5.4,4.6],[5.4,5.0],[5.4,5.4],[5.4,5.8],[5.4,6.2],[5.4,6.6],[5.4,7.0],[5.4,7.4],[5.4,7.8],[5.4,8.2],[5.4,8.6],[5.4,9.0],[5.4,9.4],[5.4,9.8],[5.4,10.2],[5.4,10.6],[5.4,11.0],[5.4,11.4],[5.4,11.8],[5.4,12.2],[5.4,12.6],[5.4,13.0],[5.4,13.4],[5.4,13.8],[5.4,14.2],[5.4,14.6],[5.4,15.0],[5.4,15.4],[5.4,15.8],[5.4,16.2],[5.4,16.6],[5.4,17.0],[5.4,17.4],[5.4,17.8],[5.8,0.2],[5.8,0.6],[5.8,1.0],[5.8,1.4],[5.8,1.8],[5.8,2.2],[5.8,2.6],[5.8,3.0],[5.8,3.4],[5.8,3.8],[5.8,4.2],[5.8,4.6],[5.8,5.0],[5.8,5.4],[5.8,5.8],[5.8,6.2],[5.8,6.6],[5.8,7.0],[5.8,7.4],[5.8,7.8],[5.8,8.2],[5.8,8.6],[5.8,9.0],[5.8,9.4],[5.8,9.8],[5.8,10.2],[5.8,10.6],[5.8,11.0],[5.8,11.4],[5.8,11.8],[5.8,12.2],[5.8,12.6],[5.8,13.0],[5.8,13.4],[5.8,13.8],[5.8,14.2],[5.8,14.6],[5.8,15.0],[5.8,15.4],[5.8,15.8],[5.8,16.2],[5.8,16.6],[5.8,17.0],[5.8,17.4],[5.8,17.8],[6.2,0.2],[6.2,0.6],[6.2,1.0],[6.2,1.4],[6.2,1.8],[6.2,2.2],[6.2,2.6],[6.2,3.0],[6.2,3.4],[6.2,3.8],[6.2,4.2],[6.2,4.6],[6.2,5.0],[6.2,5.4],[6.2,5.8],[6.2,6.2],[6.2,6.6],[6.2,7.0],[6.2,7.4],[6.2,7.8],[6.2,8.2],[6.2,8.6],[6.2,9.0],[6.2,9.4],[6.2,9.8],[6.2,10.2],[6.2,10.6],[6.2,11.0],[6.2,11.4],[6.2,11.8],[6.2,12.2],[6.2,12.6],[6.2,13.0],[6.2,13.4],[6.2,13.8],[6.2,14.2],[6.2,14.6],[6.2,15.0],[6.2,15.4],[6.2,15.8],[6.2,16.2],[6.2,16.6],[6.2,17.0],[6.2,17.4],[6.2,17.8],[6.6,0.2],[6.6,0.6],[6.6,1.0],[6.6,1.4],[6.6,1.8],[6.6,2.2],[6.6,2.6],[6.6,3.0],[6.6,3.4],[6.6,3.8],[6.6,4.2],[6.6,4.6],[6.6,5.0],[6.6,5.4],[6.6,5.8],[6.6,6.2],[6.6,6.6],[6.6,7.0],[6.6,7.4],[6.6,7.8],[6.6,8.2],[6.6,8.6],[6.6,9.0],[6.6,9.4],[6.6,9.8],[6.6,10.2],[6.6,10.6],[6.6,11.0],[6.6,11.4],[6.6,11.8],[6.6,12.2],[6.6,12.6],[6.6,13.0],[6.6,13.4],[6.6,13.8],[6.6,14.2],[6.6,14.6],[6.6,15.0],[6.6,15.4],[6.6,15.8],[6.6,16.2],[6.6,16.6],[6.6,17.0],[6.6,17.4],[6.6,17.8],[7.0,0.2],[7.0,0.6],[7.0,1.0],[7.0,1.4],[7.0,1.8],[7.0,2.2],[7.0,2.6],[7.0,3.0],[7.0,3.4],[7.0,3.8],[7.0,4.2],[7.0,4.6],[7.0,5.0],[7.0,5.4],[7.0,5.8],[7.0,6.2],[7.0,6.6],[7.0,7.0],[7.0,7.4],[7.0,7.8],[7.0,8.2],[7.0,8.6],[7.0,9.0],[7.0,9.4],[7.0,9.8],[7.0,10.2],[7.0,10.6],[7.0,11.0],[7.0,11.4],[7.0,11.8],[7.0,12.2],[7.0,12.6],[7.0,13.0],[7.0,13.4],[7.0,13.8],[7.0,14.2],[7.0,14.6],[7.0,15.0],[7.0,15.4],[7.0,15.8],[7.0,16.2],[7.0,16.6],[7.0,17.0],[7.0,17.4],[7.0,17.8],[7.4,0.2],[7.4,0.6],[7.4,1.0],[7.4,1.4],[7.4,1.8],[7.4,2.2],[7.4,2.6],[7.4,3.0],[7.4,3.4],[7.4,3.8],[7.4,4.2],[7.4,4.6],[7.4,5.0],[7.4,5.4],[7.4,5.8],[7.4,6.2],[7.4,6.6],[7.4,7.0],[7.4,7.4],[7.4,7.8],[7.4,8.2],[7.4,8.6],[7.4,9.0],[7.4,9.4],[7.4,9.8],[7.4,10.2],[7.4,10.6],[7.4,11.0],[7.4,11.4],[7.4,11.8],[7.4,12.2],[7.4,12.6],[7.4,13.0],[7.4,13.4],[7.4,13.8],[7.4,14.2],[7.4,14.6],[7.4,15.0],[7.4,15.4],[7.4,15.8],[7.4,16.2],[7.4,16.6],[7.4,17.0],[7.4,17.4],[7.4,17.8],[7.8,0.2],[7.8,0.6],[7.8,1.0],[7.8,1.4],[7.8,1.8],[7.8,2.2],[7.8,2.6],[7.8,3.0],[7.8,3.4],[7.8,3.8],[7.8,4.2],[7.8,4.6],[7.8,5.0],[7.8,5.4],[7.8,5.8],[7.8,6.2],[7.8,6.6],[7.8,7.0],[7.8,7.4],[7.8,7.8],[7.8,8.2],[7.8,8.6],[7.8,9.0],[7.8,9.4],[7.8,9.8],[7.8,10.2],[7.8,10.6],[7.8,11.0],[7.8,11.4],[7.8,11.8],[7.8,12.2],[7.8,12.6],[7.8,13.0],[7.8,13.4],[7.8,13.8],[7.8,14.2],[7.8,14.6],[7.8,15.0],[7.8,15.4],[7.8,15.8],[7.8,16.2],[7.8,16.6],[7.8,17.0],[7.8,17.4],[7.8,17.8],[8.2,0.2],[8.2,0.6],[8.2,1.0],[8.2,1.4],[8.2,1.8],[8.2,2.2],[8.2,2.6],[8.2,3.0],[8.2,3.4],[8.2,3.8],[8.2,4.2],[8.2,4.6],[8.2,5.0],[8.2,5.4],[8.2,5.8],[8.2,6.2],[8.2,6.6],[8.2,7.0],[8.2,7.4],[8.2,7.8],[8.2,8.2],[8.2,8.6],[8.2,9.0],[8.2,9.4],[8.2,9.8],[8.2,10.2],[8.2,10.6],[8.2,11.0],[8.2,11.4],[8.2,11.8],[8.2,12.2],[8.2,12.6],[8.2,13.0],[8.2,13.4],[8.2,13.8],[8.2,14.2],[8.2,14.6],[8.2,15.0],[8.2,15.4],[8.2,15.8],[8.2,16.2],[8.2,16.6],[8.2,17.0],[8.2,17.4],[8.2,17.8],[8.6,0.2],[8.6,0.6],[8.6,1.0],[8.6,1.4],[8.6,1.8],[8.6,2.2],[8.6,2.6],[8.6,3.0],[8.6,3.4],[8.6,3.8],[8.6,4.2],[8.6,4.6],[8.6,5.0],[8.6,5.4],[8.6,5.8],[8.6,6.2],[8.6,6.6],[8.6,7.0],[8.6,7.4],[8.6,7.8],[8.6,8.2],[8.6,8.6],[8.6,9.0],[8.6,9.4],[8.6,9.8],[8.6,10.2],[8.6,10.6],[8.6,11.0],[8.6,11.4],[8.6,11.8],[8.6,12.2],[8.6,12.6],[8.6,13.0],[8.6,13.4],[8.6,13.8],[8.6,14.2],[8.6,14.6],[8.6,15.0],[8.6,15.4],[8.6,15.8],[8.6,16.2],[8.6,16.6],[8.6,17.0],[8.6,17.4],[8.6,17.8],[9.0,0.2],[9.0,0.6],[9.0,1.0],[9.0,1.4],[9.0,1.8],[9.0,2.2],[9.0,2.6],[9.0,3.0],[9.0,3.4],[9.0,3.8],[9.0,4.2],[9.0,4.6],[9.0,5.0],[9.0,5.4],[9.0,5.8],[9.0,6.2],[9.0,6.6],[9.0,7.0],[9.0,7.4],[9.0,7.8],[9.0,8.2],[9.0,8.6],[9.0,9.0],[9.0,9.4],[9.0,9.8],[9.0,10.2],[9.0,10.6],[9.0,11.0],[9.0,11.4],[9.0,11.8],[9.0,12.2],[9.0,12.6],[9.0,13.0],[9.0,13.4],[9.0,13.8],[9.0,14.2],[9.0,14.6],[9.0,15.0],[9.0,15.4],[9.0,15.8],[9.0,16.2],[9.0,16.6],[9.0,17.0],[9.0,17.4],[9.0,17.8],[9.4,0.2],[9.4,0.6],[9.4,1.0],[9.4,1.4],[9.4,1.8],[9.4,2.2],[9.4,2.6],[9.4,3.0],[9.4,3.4],[9.4,3.8],[9.4,4.2],[9.4,4.6],[9.4,5.0],[9.4,5.4],[9.4,5.8],[9.4,6.2],[9.4,6.6],[9.4,7.0],[9.4,7.4],[9.4,7.8],[9.4,8.2],[9.4,8.6],[9.4,9.0],[9.4,9.4],[9.4,9.8],[9.4,10.2],[9.4,10.6],[9.4,11.0],[9.4,11.4],[9.4,11.8],[9.4,12.2],[9.4,12.6],[9.4,13.0],[9.4,13.4],[9.4,13.8],[9.4,14.2],[9.4,14.6],[9.4,15.0],[9.4,15.4],[9.4,15.8],[9.4,16.2],[9.4,16.6],[9.4,17.0],[9.4,17.4],[9.4,17.8],[9.8,0.2],[9.8,0.6],[9.8,1.0],[9.8,1.4],[9.8,1.8],[9.8,2.2],[9.8,2.6],[9.8,3.0],[9.8,3.4],[9.8,3.8],[9.8,4.2],[9.8,4.6],[9.8,5.0],[9.8,5.4],[9.8,5.8],[9.8,6.2],[9.8,6.6],[9.8,7.0],[9.8,7.4],[9.8,7.8],[9.8,8.2],[9.8,8.6],[9.8,9.0],[9.8,9.4],[9.8,9.8],[9.8,10.2],[9.8,10.6],[9.8,11.0],[9.8,11.4],[9.8,11.8],[9.8,12.2],[9.8,12.6],[9.8,13.0],[9.8,13.4],[9.8,13.8],[9.8,14.2],[9.8,14.6],[9.8,15.0],[9.8,15.4],[9.8,15.8],[9.8,16.2],[9.8,16.6],[9.8,17.0],[9.8,17.4],[9.8,17.8],[10.2,0.2],[10.2,0.6],[10.2,1.0],[10.2,1.4],[10.2,1.8],[10.2,2.2],[10.2,2.6],[10.2,3.0],[10.2,3.4],[10.2,3.8],[10.2,4.2],[10.2,4.6],[10.2,5.0],[10.2,5.4],[10.2,5.8],[10.2,6.2],[10.2,6.6],[10.2,7.0],[10.2,7.4],[10.2,7.8],[10.2,8.2],[10.2,8.6],[10.2,9.0],[10.2,9.4],[10.2,9.8],[10.2,10.2],[10.2,10.6],[10.2,11.0],[10.2,11.4],[10.2,11.8],[10.2,12.2],[10.2,12.6],[10.2,13.0],[10.2,13.4],[10.2,13.8],[10.2,14.2],[10.2,14.6],[10.2,15.0],[10.2,15.4],[10.2,15.8],[10.2,16.2],[10.2,16.6],[10.2,17.0],[10.2,17.4],[10.2,17.8],[10.6,0.2],[10.6,0.6],[10.6,1.0],[10.6,1.4],[10.6,1.8],[10.6,2.2],[10.6,2.6],[10.6,3.0],[10.6,3.4],[10.6,3.8],[10.6,4.2],[10.6,4.6],[10.6,5.0],[10.6,5.4],[10.6,5.8],[10.6,6.2],[10.6,6.6],[10.6,7.0],[10.6,7.4],[10.6,7.8],[10.6,8.2],[10.6,8.6],[10.6,9.0],[10.6,9.4],[10.6,9.8],[10.6,10.2],[10.6,10.6],[10.6,11.0],[10.6,11.4],[10.6,11.8],[10.6,12.2],[10.6,12.6],[10.6,13.0],[10.6,13.4],[10.6,13.8],[10.6,14.2],[10.6,14.6],[10.6,15.0],[10.6,15.4],[10.6,15.8],[10.6,16.2],[10.6,16.6],[10.6,17.0],[10.6,17.4],[10.6,17.8]],"outline":[[[10.719999999999999,0.0],[10.719999999999999,17.843999999999994],[7.540000000000006,17.843999999999994],[7.540000000000006,0.0]],[[6.96599999999998,1.7705999999999875],[7.539999999999992,1.7705999999999875],[7.539999999999992,1.773399999999981],[6.898999999999987,1.773399999999981],[6.898999999999987,1.9175999999999789],[7.539999999999992,1.9175999999999789],[7.539999999999992,1.9203999999999866],[7.057999999999993,1.9203999999999866],[7.057999999999993,2.0645999999999844],[7.539999999999992,2.0645999999999844],[7.539999999999992,2.067399999999992],[6.98899999999999,2.067399999999992],[6.98899999999999,2.21159999999999],[7.539999999999992,2.21159999999999],[7.539999999999992,2.2143999999999835],[7.1629999999999825,2.2143999999999835],[7.1629999999999825,2.3585999999999814],[7.539999999999992,2.3585999999999814],[7.539999999999992,2.361399999999989],[7.049999999999983,2.361399999999989],[7.049999999999983,2.505599999999987],[7.539999999999992,2.505599999999987],[7.539999999999992,2.5083999999999804],[7.124999999999986,2.5083999999999804],[7.124999999999986,2.6525999999999925],[7.539999999999992,2.6525999999999925],[7.539999999999992,2.655399999999986],[6.96599999999998,2.655399999999986],[6.96599999999998,2.799599999999984],[7.539999999999992,2.799599999999984],[7.539999999999992,2.8023999999999916],[6.898999999999987,2.8023999999999916],[6.898999999999987,2.9465999999999894],[7.539999999999992,2.9465999999999894],[7.539999999999992,2.949399999999983],[7.057999999999993,2.949399999999983],[7.057999999999993,3.093599999999981],[7.539999999999992,3.093599999999981],[7.539999999999992,3.0963999999999885],[6.98899999999999,3.0963999999999885],[6.98899999999999,3.2405999999999864],[7.539999999999992,3.2405999999999864],[7.539999999999992,3.24339999999998],[7.1629999999999825,3.24339999999998],[7.1629999999999825,3.387599999999992],[7.539999999999992,3.387599999999992],[7.539999999999992,3.3903999999999854],[7.049999999999983,3.3903999999999854],[7.049999999999983,3.5345999999999833],[7.539999999999992,3.5345999999999833],[7.539999999999992,3.537399999999991],[7.124999999999986,3.537399999999991],[7.124999999999986,3.655614999999983],[6.669342999999984,3.613049999999987],[6.66485999999999,3.613111999999987],[6.660491999999991,3.6141239999999897],[6.656438999999992,3.6160409999999814],[6.6528849999999835,3.6187739999999877],[6.651342999999983,3.620412999999985],[6.160104999999987,4.202349999999981],[6.159102999999988,4.203382999999988],[5.3218519999999785,4.9577939999999785],[5.318859999999987,4.961133999999987],[5.3166459999999915,4.9650319999999795],[5.315218999999985,4.970596999999984],[5.314998999999986,4.971456999999987],[5.314968999999991,4.971777999999986],[5.099267999999981,5.989833999999988],[5.098811999999981,5.99429499999998],[5.098945999999984,5.99655199999998],[5.328003999999993,8.017548999999988],[5.328072999999989,8.01873999999998],[5.3308609999999845,10.058804999999978],[5.3306659999999795,10.060828999999984],[5.006163999999984,11.71988499999999],[5.005777999999992,11.724351999999982],[5.006340999999992,11.728765999999979],[5.4420029999999855,13.563986999999983],[5.443167999999986,13.567491999999987],[5.761392999999984,14.301352999999992],[5.763605999999982,14.305251999999982],[5.766595999999993,14.308592999999988],[5.770226999999991,14.311222999999984],[5.774333999999982,14.313022999999987],[5.77957099999999,14.313969999999983],[6.258709999999979,14.338838999999979],[6.26165899999998,14.33878399999999],[6.898999999999987,14.282105999999985],[6.898999999999987,14.412599999999983],[7.539999999999992,14.412599999999983],[7.539999999999992,14.415399999999991],[7.057999999999993,14.415399999999991],[7.057999999999993,14.559599999999989],[7.539999999999992,14.559599999999989],[7.539999999999992,14.562399999999982],[6.98899999999999,14.562399999999982],[6.98899999999999,14.70659999999998],[7.539999999999992,14.70659999999998],[7.539999999999992,14.709399999999988],[7.1629999999999825,14.709399999999988],[7.1629999999999825,14.853599999999986],[7.539999999999992,14.853599999999986],[7.539999999999992,14.85639999999998],[7.049999999999983,14.85639999999998],[7.049999999999983,15.000599999999991],[7.539999999999992,15.000599999999991],[7.539999999999992,15.003399999999985],[7.124999999999986,15.003399999999985],[7.124999999999986,15.147599999999983],[7.539999999999992,15.147599999999983],[7.539999999999992,15.15039999999999],[6.96599999999998,15.15039999999999],[6.96599999999998,15.294599999999988],[7.539999999999992,15.294599999999988],[7.539999999999992,15.297399999999982],[6.898999999999987,15.297399999999982],[6.898999999999987,15.44159999999998],[7.539999999999992,15.44159999999998],[7.539999999999992,15.444399999999987],[7.057999999999993,15.444399999999987],[7.057999999999993,15.588599999999985],[7.539999999999992,15.588599999999985],[7.539999999999992,15.591399999999993],[6.98899999999999,15.591399999999993],[6.98899999999999,15.735599999999991],[7.539999999999992,15.735599999999991],[7.539999999999992,15.738399999999984],[7.1629999999999825,15.738399999999984],[7.1629999999999825,15.882599999999996],[7.539999999999992,15.882599999999996],[7.539999999999992,15.885399999999976],[7.049999999999983,15.885399999999976],[7.049999999999983,16.029599999999988],[7.539999999999992,16.029599999999988],[7.539999999999992,16.032399999999996],[7.124999999999986,16.032399999999996],[7.124999999999986,16.16580399999998],[6.12841899999998,16.08551799999998],[6.127353999999983,16.08537799999999],[4.522593999999984,15.791296999999986],[4.521634999999989,15.791012999999992],[4.521122999999989,15.789832999999987],[3.9857859999999903,13.959119999999984],[3.9855329999999896,13.958054999999987],[3.5830569999999824,11.76159899999999],[3.5829589999999882,11.758476999999985],[3.796974999999989,9.96646299999999],[3.7970809999999915,9.96265099999998],[3.6799999999999926,8.106375999999983],[3.6799879999999803,8.106138999999985],[3.589538999999988,5.932116999999991],[3.5896159999999924,5.930339999999987],[3.8126989999999807,4.194917999999987],[3.8129519999999815,4.193858999999989],[3.814056999999991,4.1924439999999805],[3.8146309999999914,4.191851999999983],[3.816997999999984,4.188043999999991],[3.8185029999999927,4.1838209999999805],[3.8187699999999865,4.182151999999988],[3.8189219999999864,4.18165599999999],[3.819082999999992,4.1813689999999895],[3.8193439999999867,4.181053999999989],[4.838594999999984,3.1189389999999833],[4.841633999999985,3.114890999999986],[5.641016999999991,1.7289449999999817],[5.641653999999988,1.7280719999999832],[5.64192899999999,1.727987999999982],[5.642365999999981,1.7279359999999855],[6.96599999999998,1.670517999999987]]],"dial":[6.219999999999999,11.584000000000003],"glass":[[[4.171274152676787,0.4343457206529422],[5.439831362852956,0.4343457206529422],[6.078806810875477,2.4667592252487793],[4.171274152676787,2.443326662861381]],[[4.1722331819142084,2.4737989802316775],[6.079765840112913,2.497231542619062],[5.710962628690623,4.737765183154309],[4.1722331819142084,4.776358014920973]],[[4.167282695150391,4.801337316472242],[5.70601214192682,4.762744484705578],[4.167282695150391,6.652490964789052]],[[5.713696033790768,4.7713977012227815],[5.798463167984451,6.638291565694772],[4.174966587014353,6.661144181306241]],[[4.1708701796171255,6.686600783176885],[5.7943667605872236,6.663748167565416],[5.609658485072686,9.058115879675341],[4.1708701796171255,8.959294587396457]],[[4.1668096809588775,8.984283449892871],[5.605597986414438,9.083104742171756],[4.1668096809588775,10.813187620528197]],[[5.614141577753969,9.091422058275384],[5.980492071035968,10.749930839891576],[4.175353272298409,10.821504936631825]],[[4.173001809320468,10.84154658614284],[5.978140608058027,10.769972489402605],[6.030658436292754,12.421470732734477],[4.173001809320468,12.57700621269575]],[[4.172031536806998,12.604065968670852],[6.029688163779284,12.448530488709594],[5.703830707463297,14.466501119991264],[4.172031536806998,14.822257293636568]],[[4.172275934649122,14.853678465638097],[5.704075105305421,14.497922291992793],[6.098782925146281,16.983615914050034],[4.172275934649122,16.983615914050034]],[[5.463916195494917,0.433174420584038],[7.296630739133008,0.433174420584038],[7.879128655784825,2.1121834005251543],[6.102891643517452,2.4655879251798893]],[[6.105396585740195,2.4953406433921117],[7.881633598007568,2.1419361187373767],[7.734641453789678,4.571745752882535],[5.736593374317906,4.735874283927359]],[[5.730435345950156,4.761676859385119],[7.728483425421928,4.597548328340309],[5.815202480143839,6.628570723857109]],[[7.73588439801668,4.607305861602782],[7.301556099636997,6.833061777677898],[5.822603452738605,6.638328257119596]],[[5.81768250130213,6.664872069870697],[7.2966351482005365,6.859605590428998],[7.660113933863286,9.105156919900509],[5.632974225787592,9.059239781980622]],[[5.634404558063125,9.086224589183232],[7.661544266138819,9.132141727103118],[7.5193682980438865,10.435719590127476],[6.0007550513451235,10.744733370799437]],[[6.006557907138472,10.767746198989116],[7.525171153837235,10.458732418317169],[7.823794167793665,13.253956166965281]],[[5.999618983589286,10.77702516056317],[7.816855244244479,13.263235128539321],[6.0521368118240275,12.428523403895056]],[[6.0587437689114125,12.44701471177477],[7.823462201331864,13.28172643641905],[7.402181588140934,14.70246566188571]],[[6.048849224475205,12.452614990575626],[7.392287043704727,14.708065940686566],[5.722991768159218,14.470585621857296]],[[5.723317631948717,14.491901138945437],[7.392612907494225,14.729381457774707],[6.118025451789578,16.977594761002706]],[[7.401010761176735,14.741146065857464],[7.506061999407464,16.989359369085463],[6.126423305472088,16.989359369085463]],[[7.326149342372844,0.4316215084812427],[9.543284310591105,0.4316215084812427],[9.512906752449098,2.8870802290210946]],[[7.318412723467517,0.4395681365134152],[9.505170133543785,2.895026857053267],[7.900910640119349,2.1185771164545315]],[[7.905049039018849,2.144118555749799],[9.509308532443285,2.9205682963485344],[8.975976548815922,4.929835189064988],[7.7580568948009585,4.573928189894957]],[[7.755275668321971,4.60497630156901],[8.973195322336935,4.960883300739042],[9.304336517622886,7.042747460834931],[7.320947369942289,6.830732217644112]],[[7.323413439134782,6.853361972921348],[9.306802586815394,7.065377216112168],[8.913543531111628,8.509998545251278]],[[7.315746520585677,6.862986552099159],[8.905876612562523,8.519623124429089],[7.679225306248426,9.108537881570669]],[[7.688886157024683,9.125881550255869],[8.915537463338765,8.536966793114289],[9.366607128229475,10.5447996472723]],[[7.6824075965643175,9.1348385809125],[9.360128567769124,10.55375667792893],[7.5402316284693995,10.438416443936859]],[[7.5437689894883135,10.46441857762892],[9.363665928788038,10.579758811621005],[9.037871378851051,13.294710276387363],[7.842392003444743,13.259642326277046]],[[7.842091169547629,13.289568279307261],[9.037570544953937,13.324636229417578],[9.401273487682246,14.824290272765467],[7.420810556356699,14.710307504773937]],[[7.424586712981281,14.73104490713763],[9.405049644306814,14.84502767512916],[9.255849381169355,16.9792582103656]],[[7.415710525116737,14.741146065857464],[9.246973193304797,16.989359369085463],[7.5207617633474655,16.989359369085463]],[[9.563026342317215,0.43558846897786907],[10.860679620284714,0.43558846897786907],[10.860679620284714,2.371624151920031],[9.532648784175223,2.891047189517707]],[[9.530647786816004,2.9206361025570686],[10.858678622925495,2.4012130649593786],[10.858678622925495,4.336071270704423],[8.997315803188641,4.9299029952735225]],[[8.996598087408529,4.958403698686126],[10.857960907145383,4.364571974117041],[10.857960907145383,6.3676380197967575],[9.32773928269448,7.040267858782002]],[[9.332535947306269,7.063213188257905],[10.862757571757157,6.39058334927266],[10.862757571757157,8.511220942269588]],[[9.323432252403563,7.073233984861602],[10.853653876854466,8.521241738873286],[8.930173196699812,8.517855314000727]],[[8.930446810130718,8.534195529878389],[10.853927490285372,8.537581954750962],[9.381516475021414,10.5420283840364]],[[10.863031185188063,8.5498449800982],[10.863031185188063,11.1374606250194],[9.390620169924105,10.554291409383637]],[[9.385979290991997,10.581029486845239],[10.858390306255956,11.164198702480988],[10.858390306255956,12.920370915044828],[9.060184741054996,13.295980951611597]],[[9.063283657952255,13.319220935074739],[10.8614892231532,12.943610898507956],[10.8614892231532,14.68834966479082]],[[9.05649426082087,13.328096424296774],[10.854699826021829,14.69722515401287],[9.42019720354918,14.827750467644663]],[[9.42478366629176,14.850154401533956],[10.859286288764409,14.719629087902163],[10.859286288764409,16.984384936770397],[9.275583403154286,16.984384936770397]]],"series":[["000000000000000000000000000000000000000000000000040040404404000400000000000000000000000000000002444042004400040022200000000000000000000000004440444004000002220222000000000000000000002000400044020400044202022000000000000000000000000004444420420002022020200000000000000000000001110404440400000022022220000000000000000010000110004444444002220202220000000000000000004244111444440042200420402024000000000000000004242111400404044202222222222000000000000000001040211144444044424222222202000000000000000000444233104444444420402022202200000000000000000444231100040404444424222222200000000000000000002221314444404444444442220200000000000000000022221314444444444040442202220000000000000000020220110004440444444442222420000000000000000000222111044444444444442202040000000000000000002222111400000000000000000000000000000000000002022033000000000000000000000000000000000000000222033300000000000000000000000000000000000000222233300000000000000000000000000000000000000002003300000000000000000000000000000000000000022203300000000000000000000000000000000000000022223300000000000000000000000000000000000000000002300000000000000000000000000000000000000002222300000000000000000000000000000000000000002222000000000000000000000000000000000",[40.224,40.224,35.522,35.522,39.701,36.045,38.134,41.269,35.0,0.0,40.224,40.746,39.701,36.045,38.657,38.657,39.179,40.224,39.179,39.701,9.925,1.045,39.179,36.567,40.224,39.179,38.134,38.657,38.657,37.612,41.269,38.657,30.298,2.09,40.746,39.701,40.224,39.179,38.657,40.746,37.612,40.746,37.089,37.612,24.552],true],["000000000000000000000000000000000000000000000000000040040004000000000000000440000000000000000000000044024400040000000000040000000000000000002444424042400042200020000440000000000000002044444004220400004222002000440000000000000000202040004202440002020002000240000000000000000004444444442040002222002020000000000000000000000440440444040004222202220040000000000000002024404000440242200422222222440000000000000000040400022244444222222220202440000000000000000440411144024004020222222222440000000000000000404203100044404224422222222240000000000000000004223130444444424424424020200000000000000000022223110444444404044442222220000000000000000020220110004444444444422202244000000000000000000222111044440424444442202020000000000000000002222111044444440404422222244000000000000000002022011000444444444444222444400000000000000000022233342222422222222222202000000000000000000222233320000000000000000000000000000000000000000003300000000000000000000000000000000000000000223330000000000000000000000000000000000000022223330000000000000000000000000000000000000000220330000000000000000000000000000000000000000002330000000000000000000000000000000000000002222330000000000000000000000000000000000000002222030000000000000000000000000000000",[53.195,53.195,47.668,48.359,52.504,47.668,50.432,54.577,51.813,2.073,53.195,53.886,52.504,47.668,51.123,51.813,51.813,53.195,51.123,52.504,22.798,8.29,51.813,48.359,53.886,51.813,50.432,51.813,51.813,49.741,54.577,51.813,42.832,8.29,53.886,53.195,53.195,51.813,51.123,53.886,49.741,53.886,49.741,50.432,37.306],true],["000000000000000000000000000000000000000000000000000000000000400040000000000044000000000000000000004044040000040000000000444400000000000000002440044400000040222202000400400000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000004404000222440002222222220044440000000000000000440444440444002222222200040440000000000002422444404420422000204222222240240000000000002240444404020444222222222222204220000000000040000044444444044422222222220204020000000000040044222240444444422020202220244220000000000000044220000404040424024222222240240000000000000030200110004444424444442202244040000000000000002222111444444444444420202024040000000000000002222111044440020404442222244420000000000000002022011000244442444442222224420000000000000000022231124424444444444222404040000000000000000222233342222422220202222222220000000000000000222233302020222222222222222220000000000000000002023330000000000000000000000000000000000000000003332000000000000000000000000000000000000022203332000000000000000000000000000000000000000200330000000000000000000000000000000000000000202333000000000000000000000000000000000000002202333000000000000000000000000000000000000000202033000000000000000000000000000000",[67.812,67.812,60.767,62.528,66.051,60.767,65.17,68.693,66.051,11.449,67.812,68.693,67.812,60.767,66.051,66.932,66.051,68.693,65.17,69.574,37.869,15.852,66.932,61.648,68.693,66.051,64.29,66.932,66.051,64.29,69.574,66.051,62.528,19.375,68.693,67.812,67.812,66.051,65.17,68.693,63.409,68.693,63.409,65.17,54.602],true],["000000000000000000000000000000000000000000000000000000000000000044000000000004400000000000000000004040040000000000000000000000000000000000000040044404000000000022000000242000000000000000000400400040004022202000004002200000000004200440000240440004020002000000440200000000000004444040240440002220222000004442000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002240444240444042222022202020204224400000000044440244440404020402022222222244222200000000044440222440004444422222222222244222200000000004000222444044404424422424222040002200000000044002222240444444444404020222024042200000000040002222000440404040404422222224044200000000020002022011000440422444442222224444200000000010000022411144444442444442222204044200000000000000222431144424244240204222244422200000000000000222233342020402220222222222222200000000000000302003330022222222222222222222200000000000000002223332222222222222222020222200000000000000022223332000000000000000000000000000000000000000003330000000000000000000000000000000000000000002333000000000000000000000000000000000000002220333000000000000000000000000000000000000002222333000000000000000000000000000000000000000022033000000000000000000000000000000",[83.997,83.997,74.179,77.452,82.906,76.361,80.725,85.088,81.816,22.908,85.088,85.088,83.997,76.361,81.816,83.997,81.816,85.088,80.725,86.179,59.998,32.726,82.906,76.361,85.088,81.816,79.634,82.906,81.816,80.725,86.179,81.816,78.543,35.999,85.088,85.088,83.997,81.816,80.725,85.088,78.543,85.088,79.634,80.725,74.179],true],["000000000000000000000000000000000000000000000000000004044004400004002000000400404000000000000000000044040000040000000000040442000000000000002440044044400000000002200000442000000000000000000000440040000022000000000002200000000000000440040204440004002022200440000020000000000000000000000000002000000000000022020000000000000400444224442000202222200400442020000000000442404440024242200222222202204242220000000000240444220024002022220222202202224440000000000000000000000000000000000000000000000000000004444222244444444422202220202024022220000000044444222244444400420202222222244242220000000044422222240440404444444444222224442220000000044403020404444444442444442222204440200000000020400022444044440444442242220204444220000000040000222411144444444440402222244444220000000040000222231144020404442244222224422220000000000000302003310022422222222222222222220000000000000002223330222222222222222220202220000000000000022223332222222222020202222222220000000000000022223332202020222022222222222220000000000000020220330000000000000000000000000000000000000000022333000000000000000000000000000000000000002220333000000000000000000000000000000000000002222333000000000000000000000000000000000000000020033000000000000000000000000000000",[101.64,101.64,89.76,93.72,101.64,92.4,97.68,102.96,99.0,30.36,102.96,102.96,101.64,93.72,99.0,101.64,99.0,102.96,97.68,104.28,80.52,50.16,100.32,93.72,102.96,99.0,96.36,100.32,99.0,97.68,104.28,99.0,96.36,52.8,102.96,102.96,101.64,99.0,97.68,102.96,95.04,102.96,97.68,97.68,93.72],true],["000000000000000000000000000000000000000000000004044400004000400000000000000400040000000000000000004404020400000000000000000404000000000002444444440044000000000002200400000000000000000000400044044400042000002200004020000000000004400444000444400002022222200440042000000000040020400000044000000000202000040042020000000000000440440420404002200022220000000000000000002222440400424004200200222222444442222000000004040440220222042222022222220244224444000000004040424200404202220222222220220022224000000044444222224244440402222022220224422222000000000000000000000000000000000000000000000000000040402022244444440444444444222204022222200000044422222244444444444440402022204044222200000044422222244044440404040442222224444222200000040220222444204040444444442222224444222200000044400302000004024222442244222224442020200000042000002243310222422222222222020202222200000020000022223332222222222020202220222222200000000000022223332202220202022222222222222200000000000022220330002222222222222222222222200000000000030202333200000000000000000000000000000000000000002333000000000000000000000000000000000000002222333000000000000000000000000000000000000002222333000000000000000000000000000000000000000020033000000000000000000000000000000",[120.518,120.518,106.432,111.127,120.518,111.127,115.823,122.083,117.388,51.651,122.083,122.083,120.518,111.127,117.388,120.518,117.388,122.083,115.823,123.648,98.606,67.302,118.953,111.127,122.083,120.518,115.823,118.953,117.388,115.823,123.648,117.388,114.257,75.128,122.083,122.083,122.083,117.388,117.388,122.083,112.692,122.083,115.823,117.388,112.692],true],["000000000000000000000000000000000000000000000004240404402002200000000000000400400000000000000000000444000400000000000000044000000000000000402404000000000000000000200200400000000000000000044400420040000000002200040040200000000000000444040044400004020222200040042020000000004020444004440400002020202200440002002000000000000440400040440000202222220440402020000000000000440400004400200020222000000002222000000044200024000422044222220022222000000004400000000000000000004000000002200000040002224400000044404222222040444422022022222020202222200000044444222244044400440422222222224002222200000044422222244044444004244244222224402222200000000000000000000000000000000000000000000000000044422202240000040444442442222224444222200000040220202044244444444444442222220404022200000004020022244444424242442444222020422222200000042200022240002222422222020222222222222200000022000022223332202220202022222222222222200000000000022223330202022222222222222222222200000000000030200333202222222222222222222222000000000000000222333222222222222222222020222200000000000002222333000000000000000000000000000000000000002222333000000000000000000000000000000000000002222333000000000000000000000000000000000000000022033000000000000000000000000000000",[140.596,140.596,124.163,131.467,140.596,129.641,136.944,142.422,136.944,71.211,142.422,142.422,142.422,131.467,136.944,140.596,136.944,142.422,135.118,146.074,116.859,82.167,142.422,129.641,142.422,140.596,135.118,138.77,136.944,135.118,146.074,136.944,136.944,100.426,144.248,142.422,142.422,138.77,136.944,142.422,131.467,144.248,135.118,136.944,133.292],true],["000000000000000000000000000000000000000000000004040440044204200000000000000000400000000000000000004044020400000000000000004400000000000002204440040002440044444042200040000000000000000000444004400000002000002200040000000000000000000444000000400000000200000040440220000000004020444044424440000022202200404442022400000000040440444440040000202222220440442002400000000000444404440044000222222222400044220400000004000422404044040000220022222200404244000000040400400204000004202200000002240002220000000000000222222024000202222222222220422222200000044444222224244404402202222222224422222240000000000000000000000000044400000024002222220000044202222044040440000444442222224004222240000000000000000000000000000000000000000000000000040422222244440444444444040202220444222220000044422222244440424242402044222224422222240000042222022222240202020222022222222222222220000002200022220000002222222222222222222222220000002000030200333202222222222222222222222020000020000000222333222222222222222222020202220000000000002222333222222222222220202022222220000000000002222333000000000000000000000000000000000000002222333000000000000000000000000000000000000002222333000000000000000000000000000000000000000022033000000000000000000000000000000",[161.75,161.75,142.844,151.246,161.75,149.146,157.548,163.85,157.548,109.234,163.85,163.85,163.85,153.347,157.548,161.75,157.548,163.85,155.448,168.052,140.743,111.334,163.85,151.246,163.85,161.75,155.448,159.649,157.548,155.448,168.052,157.548,159.649,130.24,165.951,163.85,163.85,161.75,157.548,163.85,151.246,165.951,155.448,157.548,153.347],true],["000000000000000000000000000000000000000000000000002000444420200000000000000000400000000000000000004444000440000000000000040400000000000004404444444202420000000000000000440000000000020040444444022040042000004200040022200400000000000444440422000002022222200244402020400000002424444404002400002020000200044000000000000004000000444404444000002222220000040022400000040000244444404444400202222222044440202400000000200444404444040020222222222200440240240000044440424244042440002222222222240442224040000040400222024000440022202022200000022222200000000000022220244402442222022222220420022240000000002000004444400000000404222204000222220000000000000000000000400004440000004004222240000000000000000000000000042440000024400222220000000000000000000000000000000000000000000000000044422222244440404242442244222224422222240000042222200222040002422222222222222222222020000002222000202222222222222222222222022202020000002200000222333222222222222222222020222222000020000002222333222222222222220202022222222000000000002222333222222222202020222222222222000000000002222333022222220202222222222222222000000000000000333200000000000000000000000000000000000002222333000000000000000000000000000000000000000022033000000000000000000000000000000",[183.817,183.817,164.719,171.881,183.817,169.494,179.043,186.205,179.043,138.46,186.205,188.592,186.205,174.268,179.043,186.205,179.043,186.205,176.656,190.979,169.494,136.073,186.205,171.881,186.205,183.817,176.656,181.43,179.043,176.656,190.979,179.043,181.43,157.558,188.592,186.205,186.205,183.817,179.043,186.205,171.881,188.592,176.656,179.043,179.043],true],["000000000000000000000000000000000000000000000000000000400222040020000000000400000000000000000000004000000000040000000000000000000000000000000004404202420040000000000000440000000000000004444044222400000000004000000000000000000000000244442222440002000002200044440200400000000000444404022400000022222200244402002000000004200440400400000000202202220040040000000000000000200004404400400222222220000042222440000040400424444444404422002222222240440444240000040440444200000004000220022222244442224440000000440222240442404420222222222220442222240000044444222200004444000002202222000002222240000004442202244044404440444404222224400000220000044422222244444200440444042222224044222240000000000000000000000000004440000004400222220000040220222202424044400444420222224424222224000044422220244444422240442244222204420222242000000000000222242222422222222222222000000000000000202222222222222222222222222202022222222000000222002222222222222222202020202022222222000022200002222333222222222202022222222222222000020000002222333022222220202222222222222222000000000002222333020222020202222222222222222000000000002222333200000000000000000000000000000000000002222333000000000000000000000000000000000000000022033000000000000000000000000000000",[200.742,205.957,179.886,187.707,200.742,185.1,195.528,205.957,195.528,169.458,203.349,205.957,203.349,190.314,195.528,203.349,198.135,203.349,192.921,208.564,190.314,161.637,203.349,187.707,203.349,200.742,192.921,198.135,195.528,192.921,208.564,200.742,198.135,190.314,205.957,203.349,203.349,200.742,195.528,203.349,187.707,205.957,192.921,195.528,198.135],true],["000000000000000000000000000000000000000000000000000000444202240000000000000044400000000000004240444404000440040000000000040400000000000000000004000002440000000000000040400000000000000000000444222000000000000000000000000000000000000244042220440000000002000004442200400000020000444444202440000022222200044022022000000000000440444042200000002202220000400000000000000000244444442000000422202222024002000044000004040424000444400422202202200000044424204000000440444240000004000020022222244444224440000044044222244402400402020222222224402222244000004404222220044444442222022222224002022204000040440222200004444404404444222200002022220000044422000240044444444444400222220004000044000040422022244044440442444042222220444022224000040422222244424404442440420222224402022224000004422222444444444202404244222244420222222000000000000000000000000000000000000000000000000002222222222222222222222202022222222222222000002222202222222222222220202222222222222222000022220002222000222222020202222222222222222000022000002222333020202022202222222222222222000000000002222333020202022222222222222222222000000000002222333000000000000000000000000000000000000000222033000000000000000000000000000000000000000022033000000000000000000000000000000",[217.748,223.404,197.953,203.609,217.748,203.609,214.921,223.404,212.093,206.437,220.576,223.404,220.576,206.437,212.093,220.576,214.921,220.576,209.265,226.232,214.921,203.609,220.576,203.609,220.576,220.576,209.265,220.576,212.093,209.265,226.232,217.748,214.921,214.921,223.404,220.576,220.576,217.748,212.093,220.576,203.609,223.404,209.265,212.093,214.921],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000024240444404000440000000000000040000000000000000000004404222440040000000000040400000000000020440400444202440000000000000044040000000000020000000040222400000000000000000422200000000020000440040222400000202220200044422022400000022240440440442244000202202220000000000000000040000244444042240000402222222024442020240000000000444244004000000002222222200404004000000000040444200044004042202222200000004004440000044044222240044404042220222222240400220244000000440222224044444002222222222224002222044000000402222224044444040044444222220442222204000040220022220000444402400402222200004222220000044422000244044440442442240222224444000244000000000000000000000000000420000004400022224000004422022244444402242440444222240422222222100002222222222242222422202222222222220222222300000000000000000000000000000000000000000000000002222222222222020202222222222222222222222000022222202222222020202222222222222222222222000022200002222333020222222222222222222222222000020000002222333000222222222222222222222222000000000002222033000000000000000000000000000000000000000222033000000000000000000000000000000000000000022033300000000000000000000000000000",[234.72,240.816,213.382,222.527,234.72,219.478,231.671,240.816,228.623,234.72,237.768,240.816,237.768,228.623,228.623,237.768,231.671,237.768,228.623,243.865,237.768,231.671,237.768,219.478,237.768,237.768,225.575,237.768,228.623,225.575,243.865,234.72,231.671,234.72,240.816,237.768,237.768,234.72,228.623,237.768,219.478,240.816,225.575,228.623,231.671],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000020000004404220420000000000000044000000000000024240000000000000000000000000000000000000000020000444002222440000000000000044442000000000000000400444222440000002220000000000000000000024240440444222042002202202202000442022240000020000244440440220402422220220244242022244000044440444224002240402222220222024440220400000004440444240004000042222222222204400000440000000400222000044404442222222220004404422240000004440222224044444402200222222224404222244000040442222224444440042444044222224402222224000040422022224044440042044442222224042222224000044422222200000000400400440222000004222224000040420002244424440442444420222224422202224000004422222244424442242242444222244442222222000002222222240242222402222222222222220222222000002222022222222202220202222022220222222222000000000000000000000000000000000000000000000000022222220020202200222222222222222222222202000022222003020000000222222222222222222222202000022000003020033300222222222222222222222202000000000002020033300222222222222222222222202000000000000022033330000000000000000000000000000000000000022033330000000000000000000000000000",[251.537,254.804,228.67,238.47,251.537,235.203,248.27,258.07,245.003,251.537,254.804,258.07,254.804,245.003,248.27,254.804,248.27,254.804,245.003,261.337,254.804,248.27,254.804,235.203,254.804,254.804,245.003,254.804,245.003,241.737,261.337,251.537,248.27,251.537,258.07,254.804,254.804,251.537,245.003,254.804,235.203,258.07,241.737,245.003,248.27],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002244004044200420000000000000040040000000000020000040404202440000000000000000440000000000020000040444022420000000404202004442022200400024240000244222202002202202000000442022400400020000444444222024202422222202040242222240400024240444424440244442222222220222404224440400044440444224404204442222222222220440220440400000044222240044000002222220222224444000000000000404220000404440042222220222200040422244000044042222224404440402204240222224002222024400040402222224044444440444440222224042222204400040420222244044440442042400222224044222220400040422022204044004402044022220004000222224000000000002244424444042044444222244402222222400002222222242242222422022222222222222222222200002222222220222222222020222022222222222222200002222022222222202222002222222222222022222000000000000000000000000000000000000000000000000022222200022222022222222222222222202020222000022200000020233322222222222222222202220202000000000000020233322222222222222222222220202000000000000000033320000000000000000000000000000000000000020033330000000000000000000000000000",[263.019,266.435,239.108,252.771,263.019,249.355,259.603,269.85,256.187,263.019,266.435,269.85,266.435,256.187,259.603,266.435,263.019,266.435,256.187,273.266,266.435,259.603,266.435,245.94,266.435,266.435,259.603,266.435,256.187,252.771,273.266,263.019,259.603,263.019,269.85,266.435,266.435,263.019,256.187,266.435,245.94,269.85,252.771,256.187,259.603],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000244440004002420000000000000040040000000000000000244444020440000000000000040040000000000000000200000000000000000002000000000000000000004042440444000442000002002002040442002240000000000004444222202202422222020004242022240000000240042424442024422222222222222242224440200000000444222000240000002222222000400000000000004044222224000400042222222222204000220244000000444222240040044400222220222220444002000000000440000024400440402240244222224044220224400004422222224024444442444042222224402202224400000422022244044420442444442222224404202224400000422222244444444442004422222224442202224200004422202004044440042244200200244442002200000002222202222242222422222222222222022202222200000000000000000000000000222000000220022222200002222222222222222220220222222222222222222200002222022220222202222002222222222222222222000002020222022222222222222222222220202222222000002220000022200022222222222222222202022222000020000000022233322222222222222222202020222200000000000020233320000000000000000000000000000000000000020033330000000000000000000000000000",[273.85,277.406,245.398,263.18,273.85,259.624,270.293,280.963,266.737,277.406,273.85,280.963,277.406,266.737,270.293,277.406,273.85,280.963,266.737,284.519,277.406,270.293,270.293,256.067,277.406,277.406,270.293,277.406,266.737,263.18,284.519,273.85,270.293,273.85,280.963,277.406,277.406,273.85,266.737,277.406,256.067,280.963,263.18,266.737,273.85],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000444444222440000000000000040040000000000000000404444222440000000000000040440000000000000242440044202442002200202202040442022200000000000400040000000000000202200000000000000000000000042422022200000000222000002000000000000004440444224040040442220222220222042224440400004444022220040240442220222222024444222244000000444222244404444442220222222224044000240000000042222220040444002000000002220044402224400004022222224404444002444442222224444202224400000402022244044420440444442222224404202224400000420222244400000442424400222224442202240200004422022244000444240240444222224042222224000002222202022442222022222222022222202200022200002222222222222222222222222022222022222222200002222222222222220222222022222222222202222200002222222222222222222222222222222222002222000000000000000000000000000000000000000000000000002022200222222222222222220222020202222222000002000000022233322222222222222220202022222200000000000020233320000000000000000000000000000000000000020033320000000000000000000000000000",[269.208,287.647,254.457,272.896,283.959,265.52,280.272,291.335,276.584,287.647,261.833,291.335,287.647,280.272,280.272,287.647,283.959,291.335,276.584,295.023,287.647,283.959,261.833,269.208,287.647,287.647,280.272,287.647,276.584,272.896,295.023,283.959,280.272,283.959,291.335,287.647,287.647,283.959,276.584,287.647,265.52,291.335,272.896,280.272,283.959],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000204444222440000000000000040040000000400000000440404220440002200202404040442002200000000000444444202220202220202222024242022240000004240442200222220222220220222222200220000000004440444222004200422220222202220242224440400000444222224044044442220222022220444222240000004444222224000444442220222222224440402044000004442022224004400002440242222224044402240400004002222224004444442440042220004000220224400000422222244044420442444042222224004222024400000422222244444444442424442222224442222224200004422222244444444242044442222224442222222400002222202220242002402222020222200220222222200000000000222222222222222220222222222222222200002222222222022222202222202022222020222222200002222222222222222220222222222222222222222200002222222222222222222022222222222222202222000000000000000000000000000000000000000000000000002020000222233322222222220222020202222222200000000000022233320000000000000000000000000000000000000020033320000000000000000000000000000",[278.045,297.089,262.81,281.854,293.281,274.236,289.472,300.898,289.472,297.089,262.81,300.898,297.089,289.472,289.472,297.089,293.281,300.898,289.472,304.707,297.089,289.472,262.81,278.045,297.089,297.089,289.472,297.089,285.663,281.854,304.707,293.281,289.472,293.281,297.089,297.089,297.089,293.281,285.663,297.089,274.236,300.898,281.854,289.472,293.281],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000440004222442002202404404040440000000200000000444444220222202222202222044242002220000000042442222202222222220222222222222224400000000440044022222222422222222002222022244200000000000022224044240000000222220000200000000000000000022224444244000000222022200440000000000000042222224044444444244244222200444022244400000042022224004404000444442222224004400000400000020220000044440002440442222220004222224400000402022244444444242444442222224442222244200000420222244444444242244404222224442222222400000222002222442222022202222222222222222222000002222202202222220022222220200222202022220000002222222222222222202222222022222222222222200002222222222222222222222222222222222222222230002222222222222222222222222222222022022222030000000000000000000000000000000000000000000000002222200222200022222222220202222222222222200000000000022233320000000000000000000000000000000000000000033320000000000000000000000000000",[272.489,303.63,268.596,288.06,299.738,280.274,295.845,307.523,295.845,303.63,268.596,307.523,303.63,295.845,295.845,303.63,299.738,307.523,295.845,311.416,303.63,295.845,253.025,284.167,303.63,303.63,295.845,303.63,291.952,288.06,311.416,299.738,295.845,299.738,299.738,303.63,303.63,299.738,291.952,303.63,280.274,307.523,288.06,295.845,299.738],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000044444222402002000000000040040000000400000000444444222022202222202222040442022202000000242440000000000000000222200000000000000000000400244222202222220002022222222222204240400000444202222404224442222222222000242202240000000044222224444244002222222220220404202244000000442222220440440442244244022224040422204400000442222224040444404442442222220044422224400000442022224000420442004400002224004020224400000422022244000000440000000222224444222024200000422222444444444042244444222224442222202400000222222242242222042002222222222222222222200000222222222020222022220222222222002222222200000222222222222222022222222022222222220222200002222222222222222222222222222222220222222200000000000000000000000000022200000022002222000002222222222222222222022222202222022222222000000000000000000000000000000000000000000000000002000000022233322222222220222020202222222200000000000000233320000000000000000000000000000",[265.597,309.202,273.525,293.346,305.238,285.417,301.274,313.166,301.274,309.202,261.633,313.166,309.202,301.274,301.274,309.202,305.238,313.166,301.274,317.13,313.166,301.274,237.848,289.382,309.202,309.202,301.274,309.202,301.274,293.346,317.13,305.238,301.274,305.238,305.238,309.202,309.202,305.238,297.31,309.202,285.417,313.166,293.346,301.274,305.238],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000222004004222202202222202222044442022202200000242404222222222222222222222220222244220000000240204222222222222222022222220222244240000000440202220444200022222220222222220000044000000444222222044244402222222222220204202244000000442222224004444404244224222224404422244400000002222220044444442442442022204400422220400000042222224004440042444442222220444202224400000022022244004424442444442222004040222224200000402022444244444042440444222224442222222400000220222242242222042222202222222222222222200000222002222222222022202220022222222222222200000222202220222220202222202022022202022222200000222222222222222202222222222222220222222200000222222222022222222222222222222222222222200002222202222222220222222222222222022222222000000000000000000000000000000000000000000000000002220000222233322222222220202222222222222200000000000000233320000000000000000000000000000",[269.517,313.767,277.563,297.676,309.744,289.631,305.721,317.789,305.721,313.767,261.472,317.789,313.767,305.721,305.721,313.767,313.767,317.789,305.721,321.812,317.789,305.721,229.291,293.653,313.767,313.767,305.721,313.767,305.721,297.676,321.812,309.744,305.721,309.744,305.721,313.767,313.767,309.744,305.721,313.767,289.631,317.789,297.676,305.721,309.744],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000222000000020002000000402400000000000000000000242404222222222222222220222222222244220000000240204222222222222222202222220222244240000000044200000020000000000222200000000000000000000444002022444220442222222022220004202200000000022222224444404404244222222224044222244000000442222220444044444442442222024040422224400000442222224040440044444442022224044422024400000042222244004404440044422222224404202200000000422000044244444042444044222224402222022400000222222244242222042222222022222402222202200000222222222222222022022222022222202222222200000222222222200222222000222022222202222222200000222222022222222222202222022222222220022200000222222222222222222202222222222222222222200000222222222022222222222222222222222022222000002222222222222222222020222202222022222222200000000000000000000000000000000000000000000000000000000000233320000000000000000000000000000",[272.543,317.289,280.679,301.018,317.289,296.95,309.154,321.357,313.221,317.289,264.408,321.357,321.357,309.154,309.154,317.289,317.289,321.357,309.154,325.425,321.357,309.154,223.73,292.882,317.289,317.289,313.221,317.289,309.154,301.018,325.425,313.221,309.154,313.221,288.815,317.289,317.289,313.221,309.154,317.289,292.882,321.357,301.018,309.154,313.221],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000242004422202222222222222002222224244224200000240200000020000000000222200000000000000000000444202222220222222222222222222222222244400000404202222404224442002022222220222202244000000422202222444444444244222202220440222220400000402222224404400444442442222224044422224000000442222224040044444444242222224044442204000000442222244004444442444422022220040202224200000402222444440444042440004220024040222222400000222222244442222042222222022222402222222200000220222222200000022002200022222202222222200000222002222202222222222220022222202222222200000222202220222202222202202022202220222222200000000222222222222002202222222222220222222200000222222222222222222202202222222222222222000000222202222222220222202222202222222222222200000000000000000000000000000000000000000000000000000000022233320000000000000000000000000000",[270.018,319.113,286.383,302.748,319.113,298.657,310.93,323.204,315.021,319.113,261.836,323.204,323.204,310.93,310.93,319.113,319.113,323.204,310.93,327.295,323.204,310.93,225.015,294.565,319.113,319.113,315.021,319.113,310.93,302.748,327.295,315.021,310.93,315.021,282.292,319.113,319.113,310.93,310.93,319.113,294.565,323.204,302.748,310.93,315.021],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000040444222202222222222222202222222244440400000044202222222022222222222202222222222244400000044402222244222222222222222222222222244000000020202220004440042222220222220400222024400000042202224444440444442442222224444222220000000000022224044440000000242222000040000000000000042222244444444444444422222224044022224400000000022244404440002000442022224000220020000000022222000442222002222222022222002222222200000022222222222222020220222022222202222202200000022222222222222222022222022222202222220200000022222222202222222202222022222202222222200000022222222222222222202222002222222202002200000022222222222222222202222222222222222222200000022222222022222222202222222222222022222200000222202222222220222000222222222022222222200000000000000000000000000000000000000000000000",[270.637,319.844,287.039,303.441,319.844,299.341,311.643,323.944,315.743,319.844,262.436,323.944,323.944,311.643,311.643,319.844,319.844,323.944,311.643,328.045,323.944,311.643,225.531,295.24,319.844,319.844,315.743,319.844,311.643,303.441,328.045,315.743,311.643,315.743,266.536,319.844,319.844,315.743,311.643,319.844,295.24,323.944,303.441,315.743,315.743],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000040444222202220222222222202222222240440000000044222222202222222222222202222222222240000000044422222222222222222202202222222222244000000022202222444444442222422222220242222224400000000002024044440000000442200220000000000000000042202224044400440444242220220040422224000000002222244444044004444442222224440422224400000042222444044440042444442222224440222222400000022222244442222042202220002222044220222400000022222222222222022222222022222202222222200000022222222222222222222202022222202222222200000022002222202222222222222022222202222222200000022202222200200020000222022220200222222200000000000222222222002202222222222220222222220000022222222222222222202202222222222222222200000022202222022222222202222202222222222222200000000000000000000000000000000000000000000000",[270.32,319.469,286.703,303.086,319.469,298.99,311.277,323.565,315.373,319.469,258.033,323.565,323.565,311.277,311.277,319.469,319.469,323.565,311.277,327.66,323.565,311.277,221.171,294.894,319.469,319.469,315.373,319.469,311.277,303.086,327.66,315.373,311.277,315.373,253.937,319.469,319.469,315.373,311.277,319.469,294.894,323.565,303.086,315.373,315.373],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000044422222202222222222222002222222220244400000044422222200000222222222202222222222244000000042222222200444042222222202222222222244400000002202222400440440042402222220440202224000000042202224404404444444242222220040422224400000000022244004440000000442222000400000000000000002222444444444442444442222204044422224400000022222244442242042222222022222444220222400000020222222022222002222222022200200222222200000002222222222222020220222022222202222222200000022222222222222222022222022222202222220200000022222222202222222202222022222202222222200000022222200000000200000000002000020002200220000022222222222222222202222222222222222222220000022222222022222222202222222222222022222200000022202222222220000000000000000000000000000",[269.059,317.979,285.366,301.672,317.979,297.596,313.902,322.056,313.902,317.979,256.829,322.056,322.056,309.826,309.826,317.979,317.979,322.056,309.826,326.132,322.056,305.749,220.139,293.519,317.979,317.979,313.902,317.979,309.826,301.672,326.132,313.902,309.826,313.902,244.599,317.979,326.132,313.902,309.826,317.979,293.519,322.056,301.672,313.902,313.902],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000044422222202202222222222202222222222240000000042220000040400000000222200000000000000000000022202222400444442442042222224444222220000000042202200404440404444242222220400222204400000042202240444404404444442222224004422224400000042222444444044442444442222224044422224400000042222244040224444222222222224404222022400000000022222202020002000222022222442200220000000022002222222222022222022022222202222022200000022222222222222222222202022222202222222200000022202222202222222222222022222202222222200000022202222002022220202022022220000222222220000000000222222222022202222222222220222222220000022222222222222222202202222222222222222200000022202222022222222202222202222222222222200",[222.297,274.84,214.213,295.049,270.798,222.297,307.174,278.882,282.923,274.84,254.631,319.299,319.299,303.132,307.174,315.258,315.258,319.299,307.174,323.341,319.299,303.132,218.255,295.049,315.258,315.258,311.216,315.258,307.174,299.091,323.341,311.216,307.174,311.216,242.506,315.258,323.341,311.216,307.174,315.258,291.007,319.299,299.091,315.258,307.174],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000442202222204442222222240202222222222244400000422202222440000442442442202224442222224400000022200000000000000040042220000000000000000000442200244404440040444442200000004422224000000042222444004440044444444222224040022224000000042222244442224042222222222224444422202400000422222222242222022222222022220404202222200000022222222202222022220022022002220222222200000202222222222222020220222022222202222222200000220222222222222222022222022222202222222200000222222222202222222202220022222202222222000000222222202222222022202220000222222202220000000222222222222222222202220222222222222222200000222222222022222222202222222222222022222200",[187.646,235.555,151.714,263.503,203.616,139.736,287.457,227.57,231.563,227.57,255.518,315.405,315.405,299.435,299.435,311.412,311.412,315.405,303.427,315.405,315.405,299.435,219.585,287.457,311.412,311.412,307.42,311.412,303.427,295.442,315.405,307.42,303.427,307.42,243.54,311.412,319.397,307.42,303.427,311.412,287.457,315.405,295.442,311.412,303.427],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000422202224000000444444242222220440222220000000442202240040000000444402222220004000220400000042202244400404444444444222220444422220000000002222244444444442222222222222444422220400000422222222440224442222222022222004022222200000222222222202202220222222022222222200002200000222000022222222022222022222222202222222200000222222222222222022222222022222202222202200000222202222222222222222222022222202222222200000222222222002022220202022022222002222222000000200000222222222022202222222222222222222200000222222222222222222202202222222222222222200",[141.447,192.525,78.582,231.816,157.163,74.652,247.532,180.738,172.879,168.95,255.39,310.397,310.397,294.681,294.681,306.468,306.468,310.397,298.61,310.397,306.468,294.681,216.099,278.965,306.468,306.468,302.539,306.468,294.681,290.752,310.397,302.539,298.61,302.539,235.745,306.468,314.326,302.539,298.61,306.468,282.894,310.397,290.752,302.539,298.61],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000042200000000000000000042200000000000000000000002202204400400444444442022224400402204400000042222444044400002222222222222000422222400000442222222442024442222222222222404222222200000222222222222222222222222022222044222222200000202022222220222222202200200222022020222200000222022222222222022220222222222222222222200000220222222200000022002200222222222222222200000222002222222222222202220022222222222222000000222202202222220002202220020022222022222000000222222222222222202222220222222220222222200",[61.624,127.1,34.664,169.467,92.437,19.258,157.913,134.804,100.14,115.546,250.349,304.271,304.271,288.865,288.865,300.419,300.419,304.271,292.716,304.271,300.419,288.865,215.686,273.459,300.419,296.568,296.568,300.419,288.865,285.013,304.271,296.568,292.716,296.568,227.24,300.419,308.122,296.568,292.716,300.419,277.31,304.271,285.013,296.568,292.716],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002222244004440044400042222224404402224400000442200444444444042222222220000444402224000000442222224444444442222222222222444422222200000422222222442224442222222022222044222222200000222222222202220022222222222220222202222200000020022200022222202222222222200022222222200000202222222222222020222222222222222222222200000222222222222222022022222222222222222220000000222222222000222022020222222222202222222000000222220222222222022222222022222222222222200",[25.936,55.578,0.0,59.283,25.936,0.0,66.693,62.988,51.872,77.809,240.836,292.708,292.708,277.888,277.888,289.003,289.003,292.708,281.593,292.708,289.003,274.182,214.9,266.772,289.003,285.298,285.298,289.003,277.888,274.182,292.708,285.298,281.593,285.298,229.72,289.003,296.413,285.298,281.593,285.298,266.772,292.708,270.477,285.298,281.593],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000022224444404000000222200002000000000000000422222222402024442222222022222404202220200000222222222220222222222222022202442022022200000022022222022002020022222222222222202000000000222002222022222202220222222222222222022200000222222222222222222222222222222222222202000000222222222222222022202222222222222222222000000222202220222200002222202222002200222222200",[0.0,3.549,0.0,0.0,0.0,0.0,7.098,24.841,7.098,17.744,230.67,273.255,259.06,266.158,237.767,266.158,276.804,280.353,266.158,273.255,262.609,262.609,209.377,255.511,276.804,273.255,273.255,276.804,266.158,262.609,280.353,273.255,269.706,273.255,227.121,276.804,283.901,273.255,269.706,273.255,251.963,280.353,259.06,273.255,269.706],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000422222224402444442222222222222040422222000000422222222042222442222222022022444202202200000222022222022222222222222222222422220222200000202222222000222222200002200022020220222200000222022222022222222222022222222222222022000000220222222222222222202202222222222222222000000222002222222222222002220222222222222222000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,192.854,223.305,165.787,233.455,179.321,186.088,260.523,216.538,253.756,179.321,165.787,250.372,209.771,243.605,263.906,260.523,257.139,263.906,253.756,250.372,267.289,260.523,257.139,260.523,223.305,263.906,270.673,260.523,253.756,260.523,240.222,267.289,243.605,257.139,257.139],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002222022222020222222220222222022440222222200002222222222202220022220222222222222202222200002220222000000000200000000222200002200222000002202022222022222222222022222222222222222000002220222222222222222022202222222222222220000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,118.762,173.328,77.035,192.587,112.342,125.181,218.265,89.874,205.426,60.986,77.035,221.475,211.845,231.104,250.363,247.153,243.943,247.153,237.523,237.523,253.572,247.153,240.733,247.153,215.055,250.363,256.782,247.153,240.733,247.153,227.894,253.572,231.104,243.943,240.733],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000222222222222002200222222222220222200000000002020000222222222222222222222222022202222000002202022222022222220202222222222222202222000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,68.792,113.656,20.937,119.638,62.81,62.81,140.575,44.864,131.602,8.973,11.964,131.602,212.357,215.348,233.294,230.303,224.321,227.312,221.33,218.339,236.285,230.303,218.339,230.303,209.366,233.294,239.276,230.303,224.321,230.303,212.357,236.285,215.348,227.312,224.321],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000022222222020020220022200022220220002200000002022222222222222202222220222222022222222000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,13.848,44.315,2.77,13.848,5.539,8.309,49.854,11.079,22.157,0.0,0.0,5.539,202.187,199.417,216.035,213.266,207.726,204.957,204.957,196.648,218.805,213.266,202.187,213.266,202.187,216.035,221.575,210.496,207.726,213.266,196.648,218.805,196.648,204.957,207.726],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,180.868,124.825,178.321,135.014,157.941,96.803,188.511,129.919,160.489,163.036,165.584,114.635,183.416,198.7,203.795,193.605,191.058,196.153,180.868,198.7,180.868,188.511,191.058],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,130.217,46.506,97.662,58.132,97.662,13.952,113.939,32.554,81.385,95.337,111.614,32.554,167.421,181.373,186.024,176.722,174.397,179.048,165.096,181.373,165.096,172.072,174.397],true],["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,56.141,2.079,12.476,2.079,10.396,0.0,4.159,0.0,8.317,4.159,35.348,2.079,149.709,162.184,166.343,155.947,147.629,155.947,149.709,162.184,149.709,153.867,151.788],true],["033333333333333330033333333333333333333330000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,99.355,88.316,75.436,125.114,38.638,58.877,121.434,91.996,114.074,58.877,90.156],true],["033333333333333330033333333333333333333300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,12.868,6.434,12.868,11.26,0.0,0.0,16.085,11.26,16.085,6.434,6.434],true],["033333333333333330033333333333333333333300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111330100000000000000000000000000000000000001111303100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333333333300033333333333333333333300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111330100000000000000000000000000000000000001111333100000000000000000000000000000000000011111333100000000000000000000000000000013130111111333000000000000000000000000000000000000110013333000000000000000000000000000000000000110013333000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333333333300033333333333333333333000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111333100000000000000000000000000000000000011111033000000000000000000000000000000000000011011333000000000000000000000000000000013310111111333000000000000000000000000000000000000100013333000000000000000000000000000000011130101013333000000000000000000000000000000001313111013330000000000000000000000000000000001131000113330000000000000000000000000000000011333111133110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333333333300033333333333333333330000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111333000000000000000000000000000000000000011013033000000000000000000000000000000000000011011333000000000000000000000000000000000000011113333000000000000000000000000000000000000110013333000000000000000000000000000000000000110113330000000000000000000000000000000001113100333330000000000000000000000000000000011111010133330000000000000000000000000000000011301011133110000000000000000000000000000000011101111131300000000000000000000000000000000030131011331100000000000000000000000000000000011130111311300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333333333300033333333333333333300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011011033000000000000000000000000000000000000011011333000000000000000000000000000000000000110111333000000000000000000000000000000000000110113330000000000000000000000000000000000000110113330000000000000000000000000000000001113100133330000000000000000000000000000000011131010133330000000000000000000000000000000011101100033100000000000000000000000000000000011100111131300000000000000000000000000000000030331000311100000000000000000000000000000000011130000311100000000000000000000000000000000011011001111000000000000000000000000000000000001010113110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333333333300033333333333333333000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011011033000000000000000000000000000000000000110111330000000000000000000000000000000000000111113330000000000000000000000000000000000000111113330000000000000000000000000000000000003100333300000000000000000000000000000000011101111333300000000000000000000000000000000011301000333100000000000000000000000000000000011130001331100000000000000000000000000000000010310111311000000000000000000000000000000000011001111111000000000000000000000000000000000011010003310000000000000000000000000000000000001310003110000000000000000000000000000000000010310013110000000000000000000000000000000000000111133100000000000000000000000000000000000013011133300000000000000000000000000000000000031101033300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333333333300033333333333333333300300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110111330000000000000000000000000000000000000110113330000000000000000000000000000000000000100113300000000000000000000000000000000000001101333300000000000000000000000000000000000001103133300000000000000000000000000000000011301001333000000000000000000000000000000000011131103331000000000000000000000000000000000010010113311000000000000000000000000000000000011010113111000000000000000000000000000000000011110103110000000000000000000000000000000000010111013110000000000000000000000000000000000000101133110000000000000000000000000000000000001010033100000000000000000000000000000000000011010131100000000000000000000000000000000000001110331000000000000000000000000000000000000030011333000000000000000000000000000000000000010111331000000000000000000000000000000000000011001330000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333333333000033333333333333333300300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003000000000000000000000000000000000000000000003000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111113300000000000000000000000000000000000001101133300000000000000000000000000000000000001001333000000000000000000000000000000000000011013333000000000000000000000000000000000000031013331000000000000000000000000000000000010010133310000000000000000000000000000000000011101033110000000000000000000000000000000000011111133130000000000000000000000000000000000000100033100000000000000000000000000000000000011001133100000000000000000000000000000000000000111333100000000000000000000000000000000000100101331000000000000000000000000000000000000001011331000000000000000000000000000000000000010103331000000000000000000000000000000000000000013330000000000000000000000000000000000000010013330000000000000000000000000000000000000",[0.851,1.607,0.473,1.844,1.182,0.236,1.749,0.993,0.0,0.0,3.357,3.12,2.931,2.364,2.978,3.026,1.56,0.236,0.0,0.0,0.0,0.0,2.506,1.702,2.742,3.026,2.269,2.411,2.411,2.411,0.662,0.0,0.0,0.0,2.978,3.073,3.215,2.837,2.411,3.026,1.702,0.0,0.0,0.0,0.0],true],["033333333333333000033333333333333333000000000000000000000000000000000000000000000000000003000000000000000000000000000000000000000000003000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001113133000000000000000000000000000000000000011011333000000000000000000000000000000000000030033330000000000000000000000000000000000000030333310000000000000000000000000000000000000110333100000000000000000000000000000000000000110333100000000000000000000000000000000000011110333100000000000000000000000000000000000001001333000000000000000000000000000000000000101003331000000000000000000000000000000000000011103331000000000000000000000000000000000000001013330000000000000000000000000000000000000010013310000000000000000000000000000000000000010133300000000000000000000000000000000000000010133300000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333333330000033333333333333333000000003000000000000000000000000000000000000000000003000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110313100000000000000000000000000000000000001101333000000000000000000000000000000000000001011333000000000000000000000000000000000000001003331000000000000000000000000000000000000000133330000000000000000000000000000000000000011333330000000000000000000000000000000000000010133300000000000000000000000000000000000000010333300000000000000000000000000000000000000000333100000000000000000000000000000000000000001333000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333300000000000000000000030000000000003000000000000000000000000000000000000000000003000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000013333000000000000000000000000000000000000000013330000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["033333333300000000000000000000000000000000003000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],true],["333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],false],["333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],false],["333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],false],["333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],false],["333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],false],["333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],false],["333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],false],["333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],false],["333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333",[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],false]]},ctx=el('maps').getContext('2d'),levels=['#223b5d','#3a719a','#56a699','#faca69','#f29048']
const heat=w=>levels[Number(w>=5)+Number(w>=55)+Number(w>=125)+Number(w>=205)]
function drawAtlas(i,a,b,k){
 const m=atlas.series[i],n=atlas.series[i+1],f=[0,.35,.7,1,.245],u=a.dni*Math.max(0,a.v[2])*.85,v=b.dni*Math.max(0,b.v[2])*.85
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,840,652)
 const shape=(pts,fill,line,w)=>{ctx.beginPath();for(let p of pts)ctx.lineTo(p[0],p[1]);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.strokeStyle=line;ctx.lineWidth=w;ctx.stroke()}
 const dot=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fill()}
 for(let right of [0,1]){
  ctx.save();ctx.setTransform(35,0,0,-36,right?450:4,647)
  ctx.fillStyle='#1a363c';ctx.fillRect(0,0,10.72,17.844)
  ctx.beginPath();ctx.rect(0,0,right?10.94:10.72,17.844);ctx.clip()
  if(!right)atlas.ground.forEach(([x,y],j)=>{
    ctx.fillStyle=heat(mix(u*f[m[0][j]],v*f[n[0][j]],k));ctx.fillRect(x-.2,y-.2,.426,.426)
  })
  for(let line of atlas.outline)shape(line,null,'#fff4d2b9',.073)
  dot(...atlas.dial,.24,'#fff7df');dot(...atlas.dial,.126,'#163638')
  if(right){
   atlas.glass.forEach((p,j)=>shape(p,(k<1?m:n)[2]?heat(mix(m[1][j],n[1][j],k)*.85):'#42556b','#fff9deba',.062))
   gh.lamps.forEach(({at:[x,y]},j)=>{
    const l=brightness[j];if(l<=0)return
    ctx.globalAlpha=l;dot(x,y,.26,'#ffd65a65');dot(x,y,.18,'#ffe069');ctx.globalAlpha=1
   })
  }
  ctx.restore()
 }
 el('stamp').textContent='06.21 · '+el('time').textContent
 el('mean').innerHTML=mix(a.mean,b.mean,k).toFixed(1)+'<em>W/m²</em>'
 el('gen').innerHTML=Math.round(mix(a.gen,b.gen,k))+'<em>Wh</em>'
}
function expandMaps(){let big=el('data').classList.toggle('large');el('enlarge').title=big?'收起联图':'放大联图';el('enlarge').setAttribute('aria-label',el('enlarge').title)}
el('maps').onclick=el('enlarge').onclick=expandMaps
if(innerWidth<=760||innerHeight<500)el('data').hidden=true
let minutes=690,playing=false,lastTime=-1,lastShadow=-99
function daylight(v){
 minutes=clamp(v,360,1260);let m=Math.round(minutes);if(m===lastTime&&!cinema)return;lastTime=m
 const stamp=cinema?minutes:m,i=clamp(Math.floor((stamp-360)/15),0,59),a=gh.states[i],b=gh.states[i+1],k=(stamp-a.minute)/15,s=k>=1?b:a,day=smooth(1100,1164,m),even=smooth(959,1114,m)
 let vec=new V(...[0,2,1].map(j=>mix(a.v[j],b.v[j],k)));vec.z*=-1;sky.material.uniforms.sunDir.value.copy(vec.normalize())
 sun.position.copy(focus).addScaledVector(vec,28)
 sun.intensity=(1-smooth(1094,1140,m))*mix(2.42,3.04,even)
 sun.color.set(0xfff0d5).lerp(new C(0xff995c),even)
 hemi.color.set(0xfffbf4).lerp(new C(0xffdab7),even).lerp(new C(0x8aabed),day)
 hemi.groundColor.set(0xcfc7bb).lerp(new C(0x4c537c),day)
 hemi.intensity=1.82-.47*even-.66*day
 const top=sky.material.uniforms.topC.value,edge=sky.material.uniforms.edge.value
 top.set(0x6caad8).lerp(new C(0x766997),even).lerp(new C(0x0b1735),day);edge.set(0xfff5df).lerp(new C(0xffbc78),even).lerp(new C(0x273556),day)
 scene.fog.color.copy(edge);scene.fog.density=.018+day*.012
 lampTarget=clamp((minutes-1130)/20,0,1)
  for(let mat of litWindows){mat.emissive.set(0x5494b5).lerp(new C(0xffbf72),day);mat.emissiveIntensity=.15+.62*day}
 if(!playing||Math.abs(lastShadow-m)>=4||m===360||m===1260){render.shadowMap.needsUpdate=true;lastShadow=m}
 el('slider').value=m;el('time').textContent=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
 el('sun').innerHTML=icon(m>=1140?'moon':m>1050?'dusk':'sun')
 el('power').innerHTML=mix(a.power,b.power,k).toFixed(1)+'<em>W</em>';el('store').innerHTML=Math.round(mix(a.stored,b.stored,k))+'<em>Wh</em>'
 lampFrame=[i,a,b,k];drawAtlas(...lampFrame)
 ;['day','dusk','night'].forEach((n,j)=>el(n).classList.toggle('active',j===(m<1050?0:m<1140?1:2)))
}

const player=new V(),avatars=[],keys=new Set(),joystick=new T.Vector2(),look=new V(),shadow=new T.Mesh(new T.PlaneGeometry(.81,.67),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 tex; void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 tex;void main(){gl_FragColor=vec4(.04,.035,.02,.39*(1.-smoothstep(.0,.5,distance(tex,vec2(.5)))));}' }))
shadow.rotation.x=-PI/2;scene.add(shadow)
let role=1,roam=false,yaw=0,pitch=.23,dist=4,zoom=4,face=0,progress=0,seat=-1,down=false,swivel=0,phase=0,speed=0,hold=0,clock=0,ready=false,index=0
const pos=o=>o.getWorldPosition(new V()),rot=o=>o.getWorldQuaternion(new Q())
function pointAt(a,b,t){let p=pos(a),q=new Q().setFromUnitVectors(pos(b).sub(p).normalize(),t.clone().sub(p).normalize());a.quaternion.copy(rot(a.parent).invert().multiply(q).multiply(rot(a)))}
function restHands(b,i,s){
 const A=b[4+i*5],E=b[5+i*5],H=b[14+i],D=b[16+i],sign=i?1:-1,side=seat<18?-1:1,bar=seat<11
 const dest=new V((bar?3.0215:side<0?3.3474:2.7074)+side*(i?.052:.038),(bar?.789:.785)+.033,clamp(player.z+sign*side*.12,bar?-10.52:-2.30,bar?-8.545:-.86))
 const a=pos(A),e=pos(E),h=pos(H),goal=h.clone().lerp(dest,s);goal.y+=.06*Math.sin(PI*s)
 let u=a.distanceTo(e),v=e.distanceTo(h),r=goal.sub(a),d=clamp(r.length(),Math.abs(u-v)+.0001,u+v-.0001),along=(u*u+d*d-v*v)/(2*d)
 r.normalize();let pole=e.sub(a).normalize().lerp(new V(-.18*side,-1,sign*side*.58),s)
 pole.addScaledVector(r,-pole.dot(r)).normalize()
 let wrist=a.clone().addScaledVector(r,d),elbow=a.clone().addScaledVector(r,along).addScaledVector(pole,Math.sqrt(Math.max(0,u*u-along*along)))
 const before=rot(H),up=new V(0,1,0)
 pointAt(A,E,elbow);pointAt(E,H,wrist)
 function frame(x){x.normalize();let z=new V().crossVectors(x,up).normalize();return new Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,new V().crossVectors(z,x),z))}
 let flat=frame(new V(side,-.135,-side*sign*.23)).multiply(frame(D.position.clone()).invert())
 H.quaternion.copy(rot(E).invert().multiply(before.slerp(flat,s)));D.quaternion.slerp(new Q(),s)
}
function plantSteps(b,root,id){
 const angle=Math.atan2(player.z+8.044,player.x-2.305),r=Math.hypot(player.z+8.044,player.x-2.305)
 const u=Math.min(10.999,angle*11/PI),step=Math.floor(u),f=u-step
 const forward=new V(-Math.sin(face),0,-Math.cos(face)),across=new V(Math.cos(face),0,-Math.sin(face))
 function footprint(j,i){
  const a=(j+.5)*PI/11,h=clamp(.037+(j+1)*.16745455,.045,1.879)
  return new V(2.305+Math.cos(a)*r,h+(id?.110:.114),-8.044+r*Math.sin(a)).addScaledVector(across,(i?1:-1)*.071)
 }
 for(let pass=0;pass<2;pass++){
   const i=(step+pass)%2,L=b[6+5*i],K=b[7+5*i],A=b[8+5*i],goal=footprint(step,i)
   if(pass){
     const swing=footprint(step-1,i).lerp(footprint(step+1,i),smooth(.1,.91,f))
     swing.y+=.126*Math.sin(PI*f)**2
     goal.lerp(swing,speed)
   }
   const hip=pos(L),k=pos(K),a=pos(A),thigh=k.distanceTo(hip),shin=k.distanceTo(a)
   if(!pass){
     const reach=thigh+shin-.004
     const sag=clamp(hip.y-goal.y-Math.sqrt(Math.max(0,reach*reach-(goal.x-hip.x)**2-(goal.z-hip.z)**2)),0,.105)
     root.position.y-=sag;hip.y-=sag
   }
   const dir=goal.clone().sub(hip),d=clamp(dir.length(),.03,thigh+shin-.002);dir.normalize()
   const mid=(thigh*thigh-shin*shin+d*d)/(2*d)
   const pole=forward.clone().addScaledVector(across,i?.09:-.09)
   pole.addScaledVector(dir,-dir.dot(pole)).normalize()
   const knee=hip.clone().addScaledVector(dir,mid).addScaledVector(pole,Math.sqrt(Math.max(0,thigh*thigh-mid*mid)))
   pointAt(L,K,knee);pointAt(K,A,hip.addScaledVector(dir,d))
   A.quaternion.copy(rot(K).invert().multiply(rot(root)))
 }
}
async function person([packed,img],id){
 let b=await inflate(packed),l=new DataView(b).getUint32(12,true),g=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,l)))
 function acc(i){let a=g.accessors[i],p=g.bufferViews[a.bufferView],ty={5126:Float32Array,5123:Uint16Array,5125:Uint32Array,5121:Uint8Array}[a.componentType];return new ty(b,28+l+(p.byteOffset||0)+(a.byteOffset||0),a.count*{SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type])}
 const group=new T.Group(),nodes=g.nodes.slice(0,34),bones=nodes.map(n=>{let o=new T.Bone();o.name=n.name;o.position.fromArray(n.translation);return o})
 nodes.forEach((n,i)=>(n.children||[]).forEach(j=>bones[i].add(bones[j])))
 group.add(bones[0]);group.updateMatrixWorld(true)
 let sk=new T.Skeleton(bones),textureMap=await texture(img,false)
 const palms=[pos(bones[14]),pos(bones[15])],axes=[0,1].map(i=>pos(bones[16+i]).sub(palms[i]).normalize())
 const hinges=[-1,1].map(side=>bones[2].worldToLocal(new V(side*(id?.13:.08),id?1.03:.97,id?-.08:-.10)))
 const follow=[0,0],armPts=Array.from({length:6},()=>new V()),fabric={value:0}
 function bindFabric(geo,mat,mask){
  geo.setAttribute('coatMask',new T.BufferAttribute(mask,1))
  mat.customProgramCacheKey=()=>'garden-coat-2'
  mat.onBeforeCompile=shader=>{
   shader.uniforms.armPts={value:armPts}
   shader.uniforms.clothMotion=fabric
   shader.vertexShader='attribute float coatMask; uniform vec3 armPts[6]; uniform float clothMotion;\n'+shader.vertexShader.replace('#include <skinning_vertex>',`#include <skinning_vertex>
    if(coatMask>.001 && clothMotion>.001){
     int arm=position.x<0.?0:3;
     vec3 elbow=armPts[arm],wrist=armPts[arm+1],tip=armPts[arm+2];
     float ahead=sign(position.z);
     float push=0.;
     // Move lining and shell together, preserving the spacing of layers along Z.
     for(int sampleId=0;sampleId<=9;sampleId++){
       float u=float(sampleId)/6.;
       vec3 center=mix(elbow,wrist,min(1.,u))+max(0.,2.*(u-1.))*(tip-wrist);
       vec2 xy=(transformed.xy-center.xy)*vec2(.84,.81);
       float d2=dot(xy,xy);
       float depth=ahead*center.z+(ahead<0.?.012:.018);
       push=max(push,depth*(1.-smoothstep(.0008,.036,d2)));
     }
     transformed.z+=ahead*.204*(1.-exp(-push*7.5))*coatMask*clothMotion;
    }`)
  }
 }
 for(let p of g.meshes[0].primitives){
   let geo=new T.BufferGeometry()
   for(let [a,n,k] of [['POSITION','position',3],['NORMAL','normal',3],['TEXCOORD_0','uv',2],['JOINTS_0','skinIndex',4],['WEIGHTS_0','skinWeight',4]])geo.setAttribute(n,new T.BufferAttribute(acc(p.attributes[a]),k))
   geo.setIndex(new T.BufferAttribute(acc(p.indices),1))
   const joints=geo.attributes.skinIndex.array,weights=geo.attributes.skinWeight.array,pt=new V()
   const mask=id?new Float32Array(joints.length/4):null
   for(let j=0;j<joints.length;j+=4){
     for(let k=j;k<j+4;k++)if(joints[k]===18||joints[k]===26)joints[k]=2
     const bone=joints[j]
     pt.fromBufferAttribute(geo.attributes.position,j/4)
     if(id&&(bone===2||bone>=18&&bone<=29)){
       const outer=smooth(.075,.154,Math.abs(pt.x)),loose=1-smooth(1.115,1.275,pt.y)
       mask[j/4]=outer*loose*smooth(.015,.053,Math.abs(pt.z))
     }
     if(bone>=14&&bone<=17&&pt.z>-.056){
       let h=bone%2,r=pt.sub(palms[h]).dot(axes[h])
       if(r>.07){
         let w=smooth(.068,id?.171:.162,r)
         weights.set([1-w,w,0,0],j);joints.set([14+h,16+h,0,0],j)
       }
     }else if(bone===2&&pt.z<-.07&&pt.y>(id?.56:.8)){
       let height=id?1.04:.98,width=Math.abs(pt.x)
       let free=smooth(.07,id?.13:.16,-pt.z)*smooth(id?.04:.01,id?.1:.06,width)*(1-smooth(height-.12,height+.03,pt.y))*(id?1-.58*smooth(.15,.36,width):1)
       if(free>0)for(let k=j+1;k<j+4;k++)if(!weights[k]){
          joints[k]=pt.x<0?18:26;weights[k]=weights[j]*free;weights[j]-=weights[k];break
       }
     }
   }
   let mat=new T.MeshStandardMaterial({map:textureMap,emissiveMap:textureMap,emissive:p.material?0xffdfd5:0xffffff,emissiveIntensity:p.material?.27:.16,roughness:.8,side:T.DoubleSide,alphaTest:.2})
   if(id&&!p.material)bindFabric(geo,mat,mask)
   let mesh=new T.SkinnedMesh(geo,mat);mesh.frustumCulled=false;mesh.bind(sk,new T.Matrix4());group.add(mesh)
 }
 scene.add(group);group.scale.setScalar(.925);group.visible=false
 const anim=g.animations[0],tracks=anim.channels.map(c=>[bones[c.target.node],c.target.path,acc(anim.samplers[c.sampler].output)]),q=new Q(),v=new V()
 function pose(t,stair,dt){
  let sit=smooth(0,1,progress),idle=1-speed,sw=Math.sin(phase*2*PI),breath=Math.sin(t*1.63+.24*Math.sin(t*.79)),w=sit*.9
  group.position.copy(player);group.position.y+=(drop-(id?.012:.008))*(1-sit);group.rotation.y=face
  bones.forEach((o,i)=>{o.quaternion.identity();o.position.fromArray(nodes[i].translation)})
  for(let [o,k,src] of tracks){
   function sample(sec,blend){
    const f=clamp(sec*30,0,119.999),j=Math.floor(f),h=f-j
    if(k==='rotation'){let m=new Q().fromArray(src,j*4).slerp(q.fromArray(src,j*4+4),h);o.quaternion.slerp(m,blend)}
    else o.position.lerp(new V().fromArray(src,j*3).lerp(v.fromArray(src,j*3+3),h),blend)
   }
   sample(1.3,1);if(speed>.001)sample((stair?3:0)+phase,speed);if(progress)sample(1.5+1.1*progress,1)
  }
  let desk=(seat>=8&&seat<=10||seat>=15&&seat<=20)
  let goal=desk?smooth(.38,.96,progress)*smooth(.68,.97,Math.cos(swivel)):0
  hold=mix(hold,goal,damp(14,dt))
  bones[2].rotateX(-.019*breath-.082*hold);bones[2].position.y+=.005*breath
  bones[3].rotateY(.055*Math.sin(.68*t)*idle);bones[3].rotateX(.015*breath-.035*hold)
  const standing=idle*(1-sit),sway=Math.sin(t*.83),jog=stair?0:jogMix
  bones[1].position.x+=standing*(.019+.007*sway)
  bones[1].position.y+=-.009*standing+jog*(.006-.012*Math.cos(phase*PI*4))
  bones[2].rotateZ(.016*sway*idle+.012*turnLean);bones[2].rotateX(-.105*jog)
  bones[2].rotateY(standing*.04+.039*speed*Math.cos(2*PI*phase-.26)+.016*turnLean);bones[3].rotateX(.07*jog)
  for(let i=0;i<2;i++){
    let side=i?1:-1,drift=Math.sin(t*1.34+i*2.1),rest=idle*(1-sit)
    const arm=bones[4+i*5],fore=bones[5+i*5]
    const X=new V(1,0,0),Z=new V(0,0,1),leg=bones[6+i*5],knee=bones[7+i*5],ankle=bones[8+i*5],lift=Math.max(0,-side*sw)*jog
    leg.rotateX((i?.077:.236)*rest+lift*.27);leg.rotateZ(side*rest*(i?.006:.055))
    knee.rotateX(-(i?.21:.29)*rest-.51*lift)
    ankle.rotateX((i?.133:.054)*rest+.24*lift);ankle.rotateY(-side*.129*rest)
    arm.position.y-=.016*rest
    arm.rotateOnWorldAxis(X,rest*(-.071+.089*drift+.028*breath)+side*sw*speed*.049-.19*jog)
    arm.rotateOnWorldAxis(Z,side*(rest*(.112+.023*drift)+speed*(id?.183:.155)+.03*jog))
    fore.rotateOnWorldAxis(X,rest*((i?.375:.465)+.048*Math.sin(t*1.34+i*2.1-.53))+speed*(.085+.042*side*Math.cos(phase*2*PI-.33))+(id?.45:.56)*jog)
    fore.rotateOnWorldAxis(Z,-side*.062*rest)
    bones[14+i].rotateOnWorldAxis(X,(-.075+.076*Math.sin(t*1.34+i*2.1-.92))*idle)
    bones[14+i].rotateOnWorldAxis(new V(0,1,0),side*.46*rest)
    bones[16+i].rotateOnWorldAxis(Z,-side*(.44-.26*w+.04*drift))
    if(hold>.001&&desk)restHands(bones,i,hold)
  }
  if(stair)plantSteps(bones,group,id)
  else if(!progress&&speed>.001){
    // Use the lower boot as support. Leave the airborne leg and stride length intact.
    let low=Infinity
    for(const foot of [bones[8],bones[13]]){
      const pivot=pos(foot),q=rot(foot)
      for(const toe of [-.182,.047]){
        const sole=new V(0,id?-.117:-.119,toe).applyQuaternion(q).multiplyScalar(.925).add(pivot)
        low=Math.min(low,sole.y)
      }
    }
    group.position.y+=clamp(player.y+.002-low,0,.024)
  }
  // Track each forearm in character space, independent of camera heading and translation.
  fabric.value=id?speed*(1-sit):0
  if(id)for(let i=0;i<2;i++){
    const offset=i*3
    for(let k=0;k<3;k++){
     const j=k===0?5+i*5:k===1?14+i:16+i
     group.worldToLocal(armPts[offset+k].copy(pos(bones[j])))
    }
    const drive=clamp(-(.64*armPts[offset+1].z+.36*armPts[offset].z+.045)/.245,-1,1)
    follow[i]=mix(follow[i],drive,damp(15+5*jog,dt))
  }
  // Swing each back panel from the shoulders, carrying the lower hinges with it.
  for(let lane=0;lane<3;lane++){
    let prev=new V((lane-1)*.16,.18,.145),carry=prev.clone()
    for(let row=1;row<=3;row++){
      let j=18+lane*4+row,p=bones[j],raw=p.position.clone(),f=row/3
      let bend=-.044*w-f*(.026*Math.sin(t*2.08-f)+speed*(.096+.051*Math.cos(phase*4*PI-f))+.073*jog)
      let swing=f*(.024*Math.sin(t*1.72-j*.12)+.087*Math.sin(phase*2*PI-f)*speed+.019*turnLean)
      const trail=lane===1?0:Math.max(0,-follow[lane/2])*fabric.value
      bend-=trail*(.098+.058*f)
      swing+=(lane-1)*.044*trail
      p.quaternion.setFromEuler(new T.Euler(bend,-.016*f*turnLean,swing))
      p.position.sub(prev).applyQuaternion(p.quaternion).add(carry)
      prev=raw;carry=p.position
    }
  }
  for(let i=0;i<2;i++){
    const b=bones[18+i*8],o=hinges[i],side=i?1:-1
    const legVector=pos(bones[7+i*5]).sub(pos(bones[6+i*5])).applyQuaternion(rot(bones[2]).invert())
    const flex=Math.max(0,Math.atan2(-legVector.z,-legVector.y)-.075)
    const carry=Math.max(0,follow[i])*fabric.value
    const advance=Math.min(.88,flex*(id?.93:.81)+.048*speed)*(1-sit)+carry*.137
    b.quaternion.setFromEuler(new T.Euler((id?1.25:1.04)*sit+advance,side*.07*sit,side*(.04*sit+.067*speed+.035*carry)))
    b.position.sub(o).applyQuaternion(b.quaternion).add(o)
  }
  for(let j=30;j<34;j++)bones[j].rotateX(.019*Math.sin(t*2.4+j)+.064*speed*sw)
 }
 return {group,pose,bones}
}

const seats=data.seats.map(([l,b,r,t,h,base,dx,dz],i)=>({x:(l+r)/200,z:(b+t)/200,y:h/100,base:base/100,dx,dz,range:[[0,2],[3,4],[5,7],[11,14],[15,17],[18,20],[22,32]].find(([a,b])=>i>=a&&i<=b)||[i,i]}))
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
function nearest(){
 let score=Infinity,win=-1
 seats.forEach(({x,z,dx,dz,base},i)=>{
   const u=x-player.x,v=z-player.z,d=Math.hypot(u,v),dot=-(u*Math.sin(face)+v*Math.cos(face))/(d||1)
   if(Math.abs(player.y-base)>.33||d>(i>=22?1.32:.98)||(d>.60&&dot<-.12))return
   let k=d+.31*(1-dot)+(i>=22?1.5:.45)*Math.abs(dx*v-dz*u)
   if(k<score){score=k;win=i}
 });return win
}
const start=new V()
let from=0
function sit(){
 if(!roam||!ready)return
 if(seat>=0){down=!down;return}
 seat=nearest();if(seat<0)return
 from=face;start.copy(player);swivel=0;down=true
}
function landing(x,z,h){
 if(z>=-8.044)return false
 if(h>1.6)return (z>=-8.53&&x>=1.32&&x<=1.81)||(z>=-8.57&&z< -8.445&&x>=1.4&&x<=2.18)
 return z>=-8.208&&x>=2.89&&x<=3.77||z>=-8.6&&x>=3.195&&x<=3.32
}
function floor(x,z){
 let r=Math.hypot(x-2.305,z+8.044),angle=Math.atan2(z+8.044,x-2.305)
 if(z>=-8.044&&r<1.1){
  if(r<.55||r>.98)return NaN
  return .037+Math.min(11,1+Math.floor(angle/PI*11))*.16745455
 }
 if(player.y>1.45){
  if(x>=1.28&&x<=3.26&&z>=-11.95&&(z< -8.44||x<1.83&&z< -8.044))return 1.879
  return NaN
 }
 if(x<.24||x>10.6||z< -17.56||z>-.28||z< -8.044&&z> -8.51&&x>1.26&&x<2.72)return NaN
 if(z< -8.328&&z> -10.742&&x>2.24&&x<3.19||z<-.51&&z> -2.65&&x>2.53&&x<3.52)return NaN
 if(Math.hypot(x-2.41,z+15.304)<.59||Math.hypot(x-2.04,z+5.31)<.39||Math.hypot(x-6.22,z+11.58)<1.18)return NaN
 return .045
}
// Intersect the original upright meshes at shin and hip height once.
const blocked=[new Uint8Array(440*720),new Uint8Array(440*720)]
// Static, double-sided camera obstacles. Partition triangle IDs, keep original vertex buffers.
const cameraTrees=[],cameraRay=new T.Ray(),ta=new V(),tb=new V(),tc=new V(),touch=new V()
function indexWall(mesh){
 const g=mesh.geometry,ix=g.index?.array,p=g.attributes.position.array,n=(ix?ix.length:g.attributes.position.count)/3
 if(!n)return
 const ids=new Uint32Array(n),centers=new Float32Array(n*3)
 for(let i=0;i<n;i++){
  ids[i]=i
  const j=i*3,a=(ix?ix[j]:j)*3,b=(ix?ix[j+1]:j+1)*3,c=(ix?ix[j+2]:j+2)*3
  for(let k=0;k<3;k++)centers[j+k]=(p[a+k]+p[b+k]+p[c+k])/3
 }
 function build(start,end,depth){
  const box=new T.Box3(),node={box,start,end,left:null,right:null}
  if(end-start>64&&depth<22){
   for(let i=start;i<end;i++)box.expandByPoint(ta.fromArray(centers,3*ids[i]))
   const size=box.getSize(tb),k=size.x>=size.y&&size.x>=size.z?0:size.y>size.z?1:2
   const cut=box.getCenter(tc).getComponent(k)
   let mid=start
   for(let i=start;i<end;i++)if(centers[ids[i]*3+k]<cut){
    const tmp=ids[mid];ids[mid++]=ids[i];ids[i]=tmp
   }
   if(mid>start&&mid<end){
    node.left=build(start,mid,depth+1);node.right=build(mid,end,depth+1)
    box.copy(node.left.box).union(node.right.box);return node
   }
  }
  box.makeEmpty()
  for(let i=start;i<end;i++)for(let j=3*ids[i],s=j+3;j<s;j++)
   box.expandByPoint(ta.fromArray(p,(ix?ix[j]:j)*3))
  box.expandByScalar(1e-6)
  return node
 }
 cameraTrees.push({root:build(0,n,0),ix,p,ids})
}
function boomHit(origin,dir,range){
 cameraRay.set(origin,dir)
 let best=Infinity,limit=range*range
 function visit(node,tree){
  if(node.box.distanceToPoint(origin)**2>limit||!cameraRay.intersectsBox(node.box))return
  if(node.left){visit(node.left,tree);visit(node.right,tree);return}
  const {p,ix,ids}=tree
  for(let i=node.start;i<node.end;i++){
   const j=3*ids[i]
   ta.fromArray(p,(ix?ix[j]:j)*3);tb.fromArray(p,(ix?ix[j+1]:j+1)*3);tc.fromArray(p,(ix?ix[j+2]:j+2)*3)
   if(cameraRay.intersectTriangle(ta,tb,tc,false,touch)){
    let r=touch.distanceToSquared(origin)
    if(r>=.28*.28&&r<=limit)best=limit=r
   }
  }
 }
 for(const tree of cameraTrees)visit(tree.root,tree)
 return Math.sqrt(best)
}
function obstacles(){
 for(const mesh of walls)indexWall(mesh)
 for(let obj of walls){
   if(/L31/.test(obj.name))continue
   const g=obj.geometry,ix=g.index?.array,p=g.attributes.position.array
   for(let j=0;j<(ix?ix.length:p.length/3);j+=3){
     let a=(ix?ix[j]:j)*3,b=(ix?ix[j+1]:j+1)*3,c=(ix?ix[j+2]:j+2)*3
     let low=Math.min(p[a+1],p[b+1],p[c+1]),high=Math.max(p[a+1],p[b+1],p[c+1])
     for(let y of [.27,.52,.78,1.15,1.45,2.12,2.36,2.59,2.85]){
       if(low>=y||high<y)continue
       let x0,z0
       for(let [u,v] of [[a,b],[b,c],[c,a]]){
         if((p[u+1]<y)===(p[v+1]<y))continue
         let r=(y-p[u+1])/(p[v+1]-p[u+1]),x=mix(p[u],p[v],r)*40,z=-mix(p[u+2],p[v+2],r)*40
         if(x0!==undefined){
          let steps=1+Math.ceil(Math.hypot(x-x0,z-z0))
          for(let k=0;k<=steps;k++){
            let col=Math.floor(mix(x0,x,k/steps)),row=Math.floor(mix(z0,z,k/steps))
            if(col>=0&&col<440&&row>=0&&row<720)blocked[+(y>1.8)][row*440+col]=1
          }
         }
         x0=x;z0=z
       }
     }
   }
 }
}
function flight(x,z){return z>=-8.044&&Math.hypot(x-2.305,z+8.044)<1.1}
function clearanceAt(x,z,h){
 if(flight(x,z)||landing(x,z,h))return 100
 const mask=blocked[+(h>1.6)],j=Math.floor(x*40)-Math.ceil(z*40)*440
 let best=100
 for(let i=-8;i<=8;i++)for(let k=-8;k<=8;k++)if(mask[j+i+440*k])best=Math.min(best,i*i+k*k)
 return best
}
function hits(x,z,h){return clearanceAt(x,z,h)<53}
// Walk the 11 radial treads in arc length. Camera and heading follow curvature only.
function stairStep(dx,dz,step){
 const x=player.x-2.305,z=player.z+8.044,r=Math.hypot(x,z),a=Math.atan2(z,x)
 const forward=(-z*dx+x*dz)/r,side=(x*dx+z*dz)/r
 const lead=forward<0?a:PI-a
 const center=forward<0?.923:.76
 const steer=(1-smooth(.08,1.12,lead))*Math.abs(forward)
 const r1=clamp(mix(r+side*step*(1-.86*steer),center,1-Math.exp(-8*step*steer)),.555,.977)
 const theta=a+forward*step/r1
 const angle=clamp(theta,0,PI),turn=angle-a
 if(theta<0||theta>PI){
   const upper=theta>PI
   const exitX=upper?clamp(2.305-r1,1.34,1.777):clamp(2.305+r1,2.89,3.28)
   exitTurn={upper,remaining:PI/2}
   player.set(exitX,upper?1.879:.045,-8.044-Math.max(.0001,Math.abs(theta-angle)*r1))
 }else{
   const h=.037+Math.min(11,1+Math.floor(angle*11/PI))*.16745455
   player.set(2.305+r1*Math.cos(angle),h,-8.044+r1*Math.sin(angle))
 }
 face-=turn;yaw-=turn
}
let exitTurn=null
function travel(dx,dz,step){
 const n=Math.max(1,Math.ceil(step*Math.hypot(dx,dz)/.023))
 const startYaw=yaw
 for(let j=0;j<n;j++){
  const turn=yaw-startYaw,u=dx*Math.cos(turn)+dz*Math.sin(turn),v=dz*Math.cos(turn)-dx*Math.sin(turn)
  if(flight(player.x,player.z)){
   if(exitTurn?.inbound){
    const correction=exitTurn.remaining
    yaw+=correction;face+=correction;exitTurn=null
    stairStep(u*Math.cos(correction)+v*Math.sin(correction),v*Math.cos(correction)-u*Math.sin(correction),step/n)
   }else{exitTurn=null;stairStep(u,v,step/n)}
  }
  else{
   let a=u,b=v
   // Funnel an oblique approach around the outside of the rail, never through it.
   if(!exitTurn&&player.y<.15&&player.x>3.43&&player.x<=3.91&&player.z>=-8.29&&player.z< -7.71&&u<-.57&&Math.abs(v)<.84){
     const slope=clamp((-8.15-player.z)/Math.max(.05,player.x-3.43),-1.7,1.7)
     const length=Math.hypot(u,v)
     a=-length/Math.hypot(1,slope);b=-a*slope
   }else if(!exitTurn&&player.y<.15&&player.x<=3.43&&player.x>3.32&&player.z>=-8.1&&player.z< -7.71&&u<-.55&&Math.abs(v)<.84){
     a=player.x<3.42?.22:0;b=-Math.hypot(u,v)
   }else if(!exitTurn&&u<-.55&&Math.abs(v)<.84){
    const upper=player.y>1.6
    const cx=upper?1.89:3.43
    const gate=upper?player.z>=-8.55&&player.z<=-8.44:player.z>=-8.26&&player.z< -8.044
    if(gate&&player.x<=cx&&player.x>cx-.17)exitTurn={upper,inbound:true,remaining:Math.atan2(-u,v),radius:upper?.32:.18}
   }
   if(exitTurn?.inbound){
    const turn=Math.min(exitTurn.remaining,Math.hypot(u,v)*step/n/exitTurn.radius)
    if(u>.1||v<-.86)exitTurn=null
    else{
     a=u*Math.cos(turn)+v*Math.sin(turn);b=v*Math.cos(turn)-u*Math.sin(turn)
     if(!exitTurn.upper&&player.x>3.25){a=-Math.hypot(u,v);b=clamp((-8.15-player.z)*12,-.5,.5)}
     yaw+=turn;face+=turn
     if((exitTurn.remaining-=turn)<.001&& (exitTurn.upper||player.x<=3.25))exitTurn=null
    }
   }else if(exitTurn){
    const {upper,remaining}=exitTurn
    const radius=upper?.165:.134,begin=upper?-8.326:-8.049
    if(player.z>begin&&b>=0||a*Math.cos(remaining)-b*Math.sin(remaining)<.58)exitTurn=null
    else if(player.z<=begin){
     const turn=Math.min(remaining,Math.hypot(u,v)*step/n/radius)
     a=u*Math.cos(turn)-v*Math.sin(turn);b=v*Math.cos(turn)+u*Math.sin(turn)
     yaw-=turn;face-=turn
     if((exitTurn.remaining-=turn)<.001)exitTurn=null
    }
   }
   move(player.x+a*step/n,player.z);move(player.x,player.z+b*step/n)
  }
 }
}

function move(x,z){
 const h=floor(x,z)
 if(!isFinite(h)||Math.abs(h-player.y)>.33)return
 const gap=clearanceAt(x,z,h)
 if(gap<53&&gap<=clearanceAt(player.x,player.z,player.y))return
 if(flight(x,z)!==flight(player.x,player.z)){
  const px=flight(x,z)?player.x:x,pz=flight(x,z)?player.z:z
  if(pz> -8.044||!(px>2.78&&px<3.36||px>1.27&&px<1.83))return
 }
 if(h>1.68&&Math.hypot(x-2.29,z+10.704)<.43)return
 for(let [l,b,r,t,_,base] of data.seats){
  if(Math.abs(base/100-h)>.24)continue
  let d=Math.hypot(x-clamp(x,l/100,r/100),z-clamp(z,b/100,t/100))
  if(d<.182)return
 }
 player.set(x,h,z)
}
let pace=0,jogMix=0,turnLean=0,drop=0,boom=0
function tick(dt,final=true){
 if(!avatars[role])return
 const x=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))+joystick.x,z=Number(keys.has('KeyW'))-Number(keys.has('KeyS'))-joystick.y
 let stair=flight(player.x,player.z),rate=0,angleBefore=face
 if(seat>=0){
   stair=false;pace=0;progress=clamp(progress+dt*(down?1.1:-1.3),0,1)
   let [a,b]=seats[Math.round(seat)].range
   if(progress===1){
    if(a===b)swivel-=x*dt*1.62
    else seat=clamp(seat+x*dt*(a===15||a===22?-1:1)*(a===22?3.6:.92),a,b)
   }
   let v=seats[Math.floor(seat)],u=seats[Math.ceil(seat)],k=seat%1,s=smooth(0,.85,progress),dx=mix(v.dx,u.dx,k),dz=mix(v.dz,u.dz,k)
   let targetAngle=Math.atan2(-dx,-dz)+swivel
   if(down&&progress===1)from=targetAngle+wrap(from-targetAngle)
   face=from+wrap(targetAngle-from)*s
   player.set(mix(start.x,mix(v.x,u.x,k),s),mix(start.y,v.y-(role?.495:.46)*.925,s),mix(start.z,mix(v.z,u.z,k),s))
   if(!progress){seat=-1;hold=0}
 }else{
   let running=keys.has('ShiftLeft')||keys.has('ShiftRight'),stride=stair?.685:running?2.24:1.12
   let dx=x*Math.cos(yaw)-z*Math.sin(yaw),dz=-z*Math.cos(yaw)-x*Math.sin(yaw),l=Math.hypot(dx,dz)
   if(l>.08){
     let delta=wrap(Math.atan2(-dx,-dz)-face)
     face+=clamp(delta,-dt*10,dt*10)
     pace=mix(pace,stride,damp(10,dt))
     let step=pace*dt/Math.max(1,l)*mix(.27,1,smooth(-.95,.72,Math.cos(delta))),old=player.clone()
     travel(dx,dz,step)
     stair=flight(player.x,player.z)
     let d=Math.hypot(player.x-old.x,player.z-old.z);rate=clamp(d/(dt*(stair?.46:.92)),0,1)
     phase=stair?(Math.atan2(player.z+8.044,player.x-2.305)*11/(PI*2))%1:(phase+d/mix(.98,1.46,jogMix))%1
   }else pace=0
 }
 speed=mix(speed,rate,damp(15,dt))
 jogMix=mix(jogMix,stair?0:rate*smooth(1.12,2.21,pace),damp(11,dt))
 turnLean=mix(turnLean,clamp(wrap(face-angleBefore)/Math.max(dt,.002),-6,6)*speed,damp(9,dt))
 if(stair){
   let u=Math.atan2(player.z+8.044,player.x-2.305)*11/PI
   drop=clamp(.037+(u+.5)*.16745455,.045,1.879)-player.y
 }else drop*=Math.exp(-dt*21)
 if(final===false)return
 dt=typeof final==='number'?final:dt
 avatars[role].pose(clock,stair,dt)
 shadow.position.set(player.x,(seat>=0?seats[Math.round(seat)].base:player.y)+.007,player.z)
 el('hint').hidden=seat>=0&&capture;el('sit').hidden=seat<0&&nearest()<0;const label=down?'起立':'坐下';if($('#sit span').textContent!==label)$('#sit span').textContent=label
 let desired=player.clone();desired.y+=.93+drop-.18*smooth(0,1,progress)+.37*(1-smooth(.7,1.8,dist))*(1-progress)
 look.lerp(desired,damp(14,dt))
}
const places=[
 ['花园漫步',[4.66,1.58,-16.57],[4.51,1.22,-10.08],[4.68,.045,-14.16,3.14]],
 ['长庭书吧',[7.72,1.27,-10.61],[2.8,1.06,-10.61],[3.96,.045,-9.48,PI/2]],
 ['花下静坐',[3.33,1.54,-4.01],[1.71,.67,-5.42],[1.95,.06,-5.86,1.35]],
 ['日光钟',[7.65,2.64,-10.36],[6.22,.09,-11.58],[5.15,.045,-10.43,-.72]],
 ['林隙小亭',[4.34,1.66,-13.44],[2.35,.78,-15.35],[3.47,.05,-14,.77]],
 ['庭院长桌',[4.96,1.54,-3.66],[3,.8,-1.59],[4.35,.045,-1.59,1.57]],
 ['花园全景',[15.88,14.86,1.33],[5,1.55,-8.94],[2.35,1.879,-9.5,1.57]]
]
const list=el('places')
function go(i){
 index=i;[...list.children].forEach((o,j)=>o.classList.toggle('active',j===i))
 const [,p,c,r]=places[i]
 campus.visible=roam||i!==6
 if(roam){
  seat=-1;exitTurn=null;boom=drop=pace=jogMix=turnLean=swivel=progress=hold=speed=0;down=false;player.set(...r);orbitX=orbitY=0;yaw=face=r[3];pitch=.21;zoom=dist=i===6?1.52:2.83;look.copy(player);look.y+=1.03
 }else{
  look.set(...c);let vec=new V(...p).sub(look)
  if(i===1){
   const left=list.getBoundingClientRect().right,right=el('data').hidden?innerWidth:el('data').getBoundingClientRect().left
   const compact=innerWidth<=760||right-left<innerWidth*.42
   const ppm=innerHeight/(2*Math.tan(radian(camera.fov*.5)))
   const depth=Math.max(3.76,ppm*4.06/(compact?innerWidth:right-left))
   vec.x=depth+3.594-look.x
   look.z=-10.18-(compact?0:(innerWidth-left-right)*.5*depth/ppm)
  }
  yaw=Math.atan2(vec.x,vec.z);pitch=Math.asin(vec.y/vec.length());zoom=dist=vec.length()
 }
}
places.forEach((p,i)=>{let b=document.createElement('button');b.innerHTML='<span>'+p[0]+'</span>';b.onclick=()=>go(i);list.appendChild(b)})
function select(i){
 if(roam&&!avatars[i]){changePerson(i);if(!avatars[role]){role=i;skin();$("#who span").textContent=i?"米提亚":"阿罗夏"}return}
 if(roam){requested=i;el("download").hidden=true}
 role=i;skin();avatars.forEach((o,j)=>o.group.visible=roam&&j===i);$('#who span').textContent=i?'米提亚':'阿罗夏'
}
const movie=el('film'),scrub=el('filmSeek'),transport=el('filmPlay'),filmStatus=el('filmStatus')
const frameCount=1584,fps=24
let cinema=false,previousGarden=null,lastVideoFrame=-1,dragSeek=false,resumeSeek=false,waitFilm=0
let edition=0,seekTarget=null,loadId=0,sourceCache=[]
function videoClock(f){return 360+900*f/(frameCount-1)}
function filmFrame(minutes){return Math.round((minutes-360)*(frameCount-1)/900)}
function syncFilm(n){
 if(!cinema)return
 const f=clamp(Math.round(n),0,frameCount-1)
 if(lastVideoFrame===f)return
 lastVideoFrame=f
 const time=videoClock(f),m=Math.round(time)
 scrub.value=m
 const readout=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
 el('elapsed').textContent=readout
 scrub.setAttribute('aria-valuetext',readout)
 daylight(time)
 lampTarget=clamp((time-1130)/20,0,1)
 lightFrame(2)
}
function playerIcon(){
 const on=!movie.paused
 transport.innerHTML=icon(on?'pause':'play')
 transport.title=on?'暂停视频':'播放视频'
 transport.setAttribute('aria-label',transport.title)
}
function filmNotice(msg=''){
 clearTimeout(waitFilm)
 filmStatus.hidden=!msg
 filmStatus.textContent=msg
}
function waitForFilm(){
 clearTimeout(waitFilm)
 waitFilm=setTimeout(()=>{if(cinema&&!movie.paused&&movie.readyState<3)filmNotice('正在缓冲视频…')},650)
}
function playFilm(){
 if(!cinema)return
 if(movie.error)movie.load()
 filmNotice();waitForFilm()
 movie.play().catch(error=>{
  if(!cinema||error.name==='AbortError')return
  playerIcon()
  filmNotice(error.name==='NotAllowedError'?'请点击下方播放键':'视频加载失败，请点击播放重试')
 })
}
function switchPlayback(){if(movie.paused)playFilm();else movie.pause()}
function filmSource(id){
 if(sourceCache[id])return sourceCache[id]
 const local=el('offlineFilm'+id)
 if(!local)return id?movie.dataset.solar:movie.dataset.src
 const parts=[],source=local.textContent
 for(let i=0;i<source.length;i+=1048576){
  const chunk=source.slice(i,i+1048576)
  if(Uint8Array.fromBase64)parts.push(Uint8Array.fromBase64(chunk))
  else{
   const raw=atob(chunk),bytes=new Uint8Array(raw.length)
   for(let j=0;j<raw.length;j++)bytes[j]=raw.charCodeAt(j)
   parts.push(bytes)
  }
 }
 local.remove()
 return sourceCache[id]=URL.createObjectURL(new Blob(parts,{type:'video/mp4'}))
}
function showEdition(id,at,resume){
 edition=id;lastVideoFrame=-1;seekTarget=at
 const tag=id?'日照分析':'景观漫游'
 el('edition').querySelector('span').textContent=tag
 el('edition').setAttribute('aria-label',tag+'，点击切换同一时刻的影片')
 movie.setAttribute('aria-label','沐光花屿 · '+tag)
 movie.pause();filmNotice('正在载入'+tag+'…')
 try{movie.src=filmSource(id)}catch{filmNotice('视频读取失败，请刷新重试');return}
 const token=++loadId
 movie.onloadedmetadata=()=>{
   if(token!==loadId)return
   if(seekTarget!==null)movie.currentTime=(seekTarget+.04)/fps
   seekTarget=null
   if(!cinema)movie.pause()
 }
 syncFilm(at)
 movie.load()
 if(resume&&cinema)playFilm()
}
movie.onended=()=>{if(cinema&&!dragSeek)showEdition(1-edition,0,true)}
el('edition').onclick=()=>{if(cinema)showEdition(1-edition,Math.max(0,lastVideoFrame),!movie.paused)}
function openFilm(){
 if(!ready||cinema)return
 el('download').hidden=true
 previousGarden={minutes,playing,hide:el('data').hidden,large:el('data').classList.contains('large')}
 endOrbit();release();auto(false);held=false;cinema=true;el('film').hidden=false
 if(previousGarden.large)expandMaps()
 el('data').hidden=false;el('data').scrollTop=0
 document.body.classList.add('cinema')
 el('walk').classList.remove('active');el('free').classList.remove('active');el('cinema').classList.add('active')
 skin()
 if(!movie.getAttribute('src')||movie.ended){showEdition(movie.ended?1-edition:0,0,true);return}
 lastVideoFrame=-1
 syncFilm(seekTarget??Math.floor(movie.currentTime*fps))
 playFilm()
}
function closeFilm(){
 if(!cinema)return
 cinema=false;dragSeek=resumeSeek=false;movie.pause();filmNotice()
 document.body.classList.remove('cinema')
 el('cinema').classList.remove('active');el(roam?'walk':'free').classList.add('active')
 if(previousGarden.large!==el('data').classList.contains('large'))expandMaps()
 el('data').hidden=previousGarden.hide
 lastTime=-1;daylight(previousGarden.minutes);lightFrame(2);auto(previousGarden.playing)
 skin();hint()
}
el('cinema').onclick=openFilm
transport.onclick=switchPlayback
movie.onplay=playerIcon
movie.onpause=()=>{playerIcon();if(!movie.error)filmNotice()}
movie.onplaying=()=>filmNotice()
movie.onwaiting=waitForFilm
movie.onerror=()=>{if(cinema){playerIcon();filmNotice('视频加载失败，请点击播放重试')}}
movie.onseeked=()=>{if(cinema&&!dragSeek){syncFilm(Math.floor(movie.currentTime*fps+.0001));filmNotice()}}
scrub.onpointerdown=e=>{
 if(e.button!==0)return
 dragSeek=true;resumeSeek=!movie.paused
 movie.pause()
}
function finishSeek(){
 if(!dragSeek)return
 dragSeek=false
 if(resumeSeek&&cinema)playFilm()
 resumeSeek=false
}
addEventListener('pointerup',finishSeek,true)
addEventListener('pointercancel',finishSeek,true)
addEventListener('blur',finishSeek)
scrub.oninput=()=>{
 if(!cinema)return
 const f=filmFrame(Number(scrub.value))
 syncFilm(f)
 if(movie.readyState<1){seekTarget=f;return}
 movie.currentTime=(f+.05)/fps
}
if(movie.requestVideoFrameCallback){
 const videoStep=(_,meta)=>{
  if(cinema&&seekTarget===null&&!dragSeek&&!movie.seeking&&!movie.paused)syncFilm(meta.mediaTime*fps)
  movie.requestVideoFrameCallback(videoStep)
 }
 movie.requestVideoFrameCallback(videoStep)
}
function freeKeys(dt){
 const lateral=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))
 const forward=Number(keys.has('KeyW'))-Number(keys.has('KeyS'))
 if(lateral)look.addScaledVector(new V(Math.cos(yaw),0,-Math.sin(yaw)),lateral*dt*dist*.62)
 if(forward)scaleBy(Math.exp(-forward*dt*1.27))
}

let savedView=null
function mode(w){
 if(!w){requested=-1;el('download').hidden=true}
 if(!ready)return
 if(cinema)closeFilm()
 if(w)endOrbit()
 if(w===roam&&list.querySelector('.active')){if(w)take();return}
 if(roam)savedView={index,yaw,pitch,dist,zoom,at:look.clone()}
 roam=w;document.body.classList.toggle('roam',w);el('free').classList.toggle('active',!w);el('walk').classList.toggle('active',w)
 el('hint').hidden=false;el('who').hidden=!w;shadow.visible=w;el('sit').hidden=true;keys.clear()
 if(w&&!touchMode)take();else release()
 list.lastChild.querySelector('span').textContent=w?'长庭二层':'花园全景'
 select(role);if(roam&&savedView?.index===index){({yaw,pitch,dist,zoom}=savedView);look.copy(savedView.at);campus.visible=true}else go(index)
}
function auto(on){playing=on;el('play').innerHTML=icon(on?'pause':'play');el('play').title=on?'暂停时间轴':'播放时间轴';el('play').setAttribute('aria-label',el('play').title)}
el('play').onclick=()=>auto(!playing)
el('slider').oninput=e=>{auto(false);daylight(+e.target.value)}
for(let [id,m] of [['day',720],['dusk',1110],['night',1200]])el(id).onclick=()=>{auto(false);daylight(m)}
el('walk').onclick=()=>mode(true);el('free').onclick=()=>mode(false);el('who').onclick=()=>select(1-role);el('sit').onclick=sit
el('chart').onclick=()=>{if(el('data').classList.contains('large'))expandMaps();el('data').hidden=!el('data').hidden}
el('help').onclick=()=>{endOrbit();release();el('guide').showModal()};el('exitGuide').onclick=el('close').onclick=()=>el('guide').close()
el('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
const pointerEl=el('avatarCursor')
const skins=[],cursorSize=84
async function loadSkins(){
 await Promise.all(([]).map(async(src,id)=>{
  const img=new Image();img.src=src;await img.decode()
  const w=img.width,h=img.height,scale=cursorSize/Math.max(w,h),[u,v]=[[12,16],[21,5],[24,21]][id]
  // The original artwork stays embedded. Mask only the outer backdrop for the HUD.
  const paint=document.createElement('canvas');paint.width=w;paint.height=h
  const c=paint.getContext('2d');c.drawImage(img,0,0)
  const pixels=c.getImageData(0,0,w,h),d=pixels.data,queue=[]
  function visit(i){
   let k=4*i
   if(d[k+3]&&Math.min(d[k],d[k+1],d[k+2])>209&&Math.max(d[k],d[k+1],d[k+2])-Math.min(d[k],d[k+1],d[k+2])<30){
    d[k+3]=0;queue.push(i)
   }
  }
  for(let x=0;x<w;x++){visit(x);visit((h-1)*w+x)}
  for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1)}
  while(queue.length){
   const i=queue.pop()
   if(i%w)visit(i-1);if(i%w<w-1)visit(i+1);if(i>=w)visit(i-w);if(i<w*(h-1))visit(i+w)
  }
  c.putImageData(pixels,0,0)
  const out=document.createElement('canvas');out.height=out.width=cursorSize
  const g=out.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(paint,0,0,w*scale,h*scale)
  const url=out.toDataURL(),icon=new Image();icon.src=url;await icon.decode()
  skins[id]={url,x:Math.round(u*scale),y:Math.round(v*scale)}
 }))
}
function skin(){
 if(!skins[roam&&!cinema?role:2])return
 const i=roam&&!cinema?role:2
 if(pointerEl.dataset.skin===String(i))return
 const {url,x,y}=skins[i]
 pointerEl.dataset.skin=i;pointerEl.src=url;pointerEl.alt=['阿罗夏','米提亚','自由视角'][i]+'指针'
 pointerEl.style.left=-x+'px';pointerEl.style.top=-y+'px'
 document.body.style.setProperty('--skin','url("'+url+'") '+x+' '+y+',auto')
}
let capture=false,pending=false,virtual=false,altAt=0,held=false,touchMode=matchMedia("(pointer:coarse)").matches
let edgeX=0,edgeY=0,ptrX=0,ptrY=0,hot=null,pressed=null,suppress=false,orbitX=0,orbitY=0
const locked=()=>document.pointerLockElement===cv
function hint(){
 el('hint').textContent=roam?(touchMode?'拖动环顾　·　双指缩放':capture?'WASD 行走　·　Shift 小跑　·　移动鼠标环顾　·　滚轮缩放　·　Alt 显示鼠标':'按 Alt 或点击场景继续环顾'):clickOption.checked?(rightId!==null?'移动鼠标旋转　·　再按右键停止':'A/D 平移　·　W/S 缩放　·　左键平移　·　单击右键旋转　·　滚轮缩放'):'A/D 平移　·　W/S 缩放　·　左键平移　·　右键旋转　·　滚轮缩放'
 document.body.classList.toggle('locked',capture)
 document.body.classList.toggle('pointing',virtual)
 pointerEl.hidden=!virtual
}
let hoverRequest=0,sliderRect=null,sliderPending=false
let lastMotion=-100
function hover(){
 lastMotion=performance.now()
 if(!hoverRequest)hoverRequest=requestAnimationFrame(()=>{
  hoverRequest=0
  if(!virtual)return
  findHot()
  if(sliderPending){sliderPending=false;dragTime()}
 })
 pointerEl.style.transform='translate3d('+ptrX+'px,'+ptrY+'px,0)'
}
function findHot(){
 let hit=document.elementFromPoint(ptrX,ptrY)?.closest('button,input,#maps,#data,#dock,#places,nav')||cv
 if(hot!==hit){hot?.classList.remove('over');hot=hit;hot.classList.add('over')}
}
function resetPointer(){
 edgeX=edgeY=orbitX=orbitY=0;pressed=null;sliderRect=null;sliderPending=false
 hot?.classList.remove('over');hot=null
}
function release(){
 resetPointer();virtual=capture=false;keys.clear();joystick.set(0,0)
 if(locked())document.exitPointerLock()
 hint()
}
function cursorMenu(){
 resetPointer();capture=false;virtual=true;keys.clear();joystick.set(0,0)
 ptrX=innerWidth/2;ptrY=innerHeight/2;hint();hover();findHot()
}
function take(){
 if(cinema||!roam||touchMode||el('guide').open)return
 if(el('data').classList.contains('large'))expandMaps()
 resetPointer();virtual=false;cv.focus({preventScroll:true});capture=true;hint()
 if(locked()||pending||!cv.requestPointerLock)return
 pending=true
 try{const req=cv.requestPointerLock({unadjustedMovement:true})
  if(req)req.catch(err=>{
   pending=false
   if(err.name==='NotSupportedError'&&roam&&capture&&!locked()){
    try{cv.requestPointerLock()?.catch(()=>{pending=false})}catch{}
   }
  })}catch{pending=false}
}
document.addEventListener('pointerlockchange',()=>{
 pending=false
 if(locked()){edgeDrag=null;if(!roam?rightId===null:(!capture&&!virtual))document.exitPointerLock()}
 else if(capture||virtual)release()
 else if(!roam&&rightId!==null)endOrbit()
})
document.addEventListener('pointerlockerror',()=>{pending=false})
function turn(dx,dy){
 const f=roam?(touchMode?.004:.00205+.00035*smooth(.65,3.8,dist)):.0043
 yaw-=dx*f;pitch=clamp(pitch+dy*f*.83,roam?-.5:-1.47,roam?1.24:1.49)
}
function dragTime(){
 const r=sliderRect??=el('slider').getBoundingClientRect()
 if(playing)auto(false);daylight(Math.round(360+900*clamp((ptrX-r.left-7)/(r.width-14),0,1)))
}
function axisEdge(x,n){
 const border=Math.min(36,n*.035)
 return smooth(n-border,n-2,x)-smooth(border,2,x)
}
function edgePan(dt){
 if(locked()||!roam||touchMode||el('guide').open)return
 if(virtual&&(edgeX||edgeY)){
   ptrX=clamp(ptrX+edgeX*dt*610,1,innerWidth-1);ptrY=clamp(ptrY+edgeY*dt*510,1,innerHeight-1);hover()
   if(pressed===el('slider'))sliderPending=true
 }else if(capture&&(edgeX||edgeY))turn(edgeX*540*dt,edgeY*360*dt)
}
function cameraInput(dt){
 edgePan(dt)
 if(!capture)return
 const length=Math.hypot(orbitX,orbitY)
 if(length<.02){orbitX=orbitY=0;return}
 // Integrate relative deltas once per frame, bounding fast turns without clipping ordinary events.
 const portion=Math.min(damp(118-56*smooth(18,145,length),dt),Math.min(.041,dt)*6700/length)
 turn(orbitX*portion,orbitY*portion);orbitX*=1-portion;orbitY*=1-portion
}
addEventListener('resize',()=>{if(virtual){sliderRect=null;ptrX=innerWidth/2;ptrY=innerHeight/2;hover()}})
document.addEventListener('mousemove',e=>{
 if(!roam||touchMode||el('guide').open)return
 let dx=e.movementX,dy=e.movementY
 if(!locked()){edgeX=axisEdge(e.clientX,innerWidth);edgeY=axisEdge(e.clientY,innerHeight)}else edgeX=edgeY=0
 if(virtual){
  ptrX=clamp(ptrX+dx,1,innerWidth-1);ptrY=clamp(ptrY+dy,1,innerHeight-1);hover()
  if(pressed===el('slider'))sliderPending=true
 }else if(capture){
  if(!Number.isFinite(dx+dy))return
  if(dx*orbitX<0)orbitX*=.32
  if(dy*orbitY<0)orbitY*=.32
  orbitX+=dx;orbitY+=dy
  const maxQueue=520/Math.max(520,Math.hypot(orbitX,orbitY))
  orbitX*=maxQueue;orbitY*=maxQueue
 }
})
// Keep relative motion active while a virtual pointer navigates the HUD.
addEventListener('pointerdown',e=>{
 suppress=false
 if(e.pointerType==='touch'){if(!touchMode){touchMode=true;release()}return}
 touchMode=false
 if(!virtual||e.button!==0)return
 e.stopImmediatePropagation();suppress=true;findHot();pressed=hot;sliderRect=null
 if(pressed===el('slider'))dragTime()
},true)
addEventListener('mousedown',e=>{if(virtual&&e.button===0){e.preventDefault();e.stopImmediatePropagation()}},true)
addEventListener('pointerup',e=>{
 if(!virtual||!pressed||e.button!==0)return
 e.preventDefault();e.stopImmediatePropagation()
 findHot();let old=pressed;pressed=null;sliderPending=false
 if(old!==hot&&old!==el('slider'))return
 if(old===cv){take();return}
 if(old===el('slider'))dragTime()
 else if(old.matches('button,#maps'))old.click()
 if(virtual)hover()
},true)
addEventListener('click',e=>{if(suppress&&e.isTrusted&&e.detail){e.preventDefault();e.stopImmediatePropagation();suppress=false}},true)
addEventListener('wheel',e=>{
 if(!virtual)return
 findHot();e.stopImmediatePropagation();e.preventDefault()
 if(hot?.closest('#data'))el('data').scrollTop+=e.deltaY
 else if(hot===el('slider')){auto(false);daylight(minutes+Math.sign(e.deltaY)*15)}
 else scaleBy(Math.exp(e.deltaY*.0011))
}, {capture:true,passive:false})
addEventListener('keydown',e=>{
 if(!ready||!el('previewLayer').hidden||el('guide').open)return
 if(e.key==='Escape'){
   if(rightId!==null)endOrbit()
   if(el('data').classList.contains('large'))expandMaps()
   else if(roam)release()
   return
 }
 if(e.ctrlKey||e.metaKey)return
 if(cinema){
   if(e.code==='Space'&&!e.altKey){
    e.preventDefault();if(!e.repeat)switchPlayback()
   }
   return
 }
 if(!roam){
   if(!e.altKey&&['KeyA','KeyD','KeyW','KeyS'].includes(e.code)){
     keys.add(e.code);e.preventDefault()
   }
   return
 }
 if(e.key==='Alt'){
   e.preventDefault();if(e.repeat)return
   touchMode=false;altAt=performance.now();held=capture
   if(held)cursorMenu();else take()
   return
 }
 if(e.altKey||!capture&&!touchMode)return
 keys.add(e.code);if(e.code==='Tab')e.preventDefault();if(e.repeat)return
 if(e.code==='KeyF')sit()
 if(e.code==='Tab')select(1-role)
 if(e.code==='Digit1'||e.code==='Digit2')select(+e.code.slice(-1)-1)
})
addEventListener('keyup',e=>{
 keys.delete(e.code)
 if(!cinema&&roam&&e.key==='Alt'){
   e.preventDefault()
   if(held&&performance.now()-altAt>420&&!el('data').classList.contains('large'))take()
   held=false
 }
})
addEventListener('blur',()=>{held=false;keys.clear();joystick.set(0,0);if(roam)release()})
function scaleBy(k){zoom=clamp(zoom*k,roam?.63:.28,roam?5:32)}
cv.onwheel=e=>{e.preventDefault();scaleBy(Math.exp(e.deltaY*.0011))};cv.oncontextmenu=e=>e.preventDefault()
let edgeDrag=null
const pts=new Map()
const clickOption=el('clickOrbit')
try{clickOption.checked=localStorage.getItem('sky:clickOrbit')==='1'}catch{}
function orbitGuide(){
 el('orbitText').textContent=clickOption.checked?'单击右键开始旋转，再按一次结束':'右键拖动旋转'
 hint()
}
clickOption.onchange=()=>{
 endOrbit()
 try{localStorage.setItem('sky:clickOrbit',clickOption.checked?'1':'0')}catch{}
 orbitGuide()
}
const settingsNote=el('edgeSettings')
settingsNote.hidden=!/Edg\//.test(navigator.userAgent)
for(const btn of settingsNote.querySelectorAll('button')){
 const field=btn.previousElementSibling,caption=btn.textContent
 btn.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(field.textContent)
   btn.textContent='已复制'
  }catch{
   const sel=window.getSelection()
   sel.selectAllChildren(field);btn.textContent='按 Ctrl+C'
  }
  setTimeout(()=>btn.textContent=caption,1900)
 }
}
let rightId=null
orbitGuide()
function endOrbit(){
 if(rightId===null)return
 const id=rightId;rightId=null;edgeDrag=null;pts.delete(id)
 if(cv.hasPointerCapture(id))cv.releasePointerCapture(id)
 if(locked()&&!roam)document.exitPointerLock()
 hint()
}
function blockGesture(e){e.preventDefault();e.stopImmediatePropagation()}
for(const type of ['contextmenu','auxclick','dragstart','selectstart','mousedown']){
 addEventListener(type,e=>{
  if(!roam&&(rightId!==null||e.target===cv)&&(type!=='mousedown'||e.button===2))blockGesture(e)
 },true)
}
addEventListener('pointerdown',e=>{
 if(roam||e.pointerType!=='mouse')return
 if(rightId!==null&&clickOption.checked){
  endOrbit()
  if(e.button===2){blockGesture(e);return}
 }
 if(e.target!==cv||e.button!==2)return
 blockGesture(e)
 if(el('data').classList.contains('large'))expandMaps()
 cv.focus({preventScroll:true});rightId=e.pointerId;edgeDrag=null;hint()
 cv.setPointerCapture(e.pointerId)
 try{cv.requestPointerLock?.()?.catch(()=>{})}catch{}
},true)
for(const kind of ['pointermove','mousemove'])addEventListener(kind,e=>{
 if(locked()!==(kind==='mousemove'))return
 if(rightId===null||roam)return
 if(!clickOption.checked&&!(e.buttons&2)){endOrbit();return}
 blockGesture(e)
 turn(e.movementX,e.movementY)
 edgeDrag=locked()?null:[axisEdge(e.clientX,innerWidth),axisEdge(e.clientY,innerHeight)]
},true)
for(const type of ['pointerup','mouseup','pointercancel']){
 addEventListener(type,e=>{
  if(rightId===null)return
  if(type==='pointercancel'||(!clickOption.checked&&(e.button===2||!(e.buttons&2)))){endOrbit();blockGesture(e)}
  else if(e.button===2)blockGesture(e)
 },true)
}
addEventListener('blur',endOrbit)
document.addEventListener('visibilitychange',()=>{if(document.hidden)endOrbit()})
cv.onpointerdown=e=>{
 if(el('data').classList.contains('large')){expandMaps();return}
 if(roam&&e.pointerType==='mouse'){if(!locked()&&!virtual)take();return}
 cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);cv.focus()
}
cv.onlostpointercapture=e=>{pts.delete(e.pointerId);edgeDrag=null}
addEventListener('blur',()=>{edgeDrag=null;pts.clear()})
cv.onpointermove=e=>{
 if(!pts.has(e.pointerId))return
 let [x,y]=pts.get(e.pointerId),dx=e.clientX-x,dy=e.clientY-y
 pts.set(e.pointerId,[e.clientX,e.clientY])
 edgeDrag=!roam&&e.pointerType==='mouse'&&(e.buttons&2)?[axisEdge(e.clientX,innerWidth),axisEdge(e.clientY,innerHeight)]:null
 if(pts.size>1){
   let [u,v]=[...pts].find(([i])=>i!==e.pointerId)[1]
   scaleBy(Math.hypot(u-x,v-y)/Math.max(1,Math.hypot(u-e.clientX,v-e.clientY)))
   dx*=.5;dy*=.5
 }
 if(!roam&&(pts.size>1||e.pointerType!=='touch'&&(e.buttons&1))){
   let d=2*dist*Math.tan(radian(camera.fov/2))/innerHeight
   look.addScaledVector(new V(1,0,0).applyQuaternion(camera.quaternion),-dx*d).addScaledVector(new V(0,1,0).applyQuaternion(camera.quaternion),dy*d)
 }else if(pts.size===1&&(e.pointerType==='touch'||e.buttons&2))turn(dx,dy)
}
const pad=el('pad')
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId)){let r=pad.getBoundingClientRect();joystick.set((e.clientX-r.x-54)/37,(e.clientY-r.y-54)/37).clampLength(0,1);$('#pad i').style.transform='translate('+joystick.x*34+'px,'+joystick.y*34+'px)'}}
pad.onlostpointercapture=()=>{joystick.set(0,0);$('#pad i').style.transform=''}
let then=0
function frame(ms){
 if(!el('previewLayer').hidden){then=ms;requestAnimationFrame(frame);return}
 if(cinema){
  then=ms
  if(seekTarget===null&&!movie.requestVideoFrameCallback&&!movie.paused&&!movie.seeking&&!dragSeek)syncFilm(Math.floor(movie.currentTime*fps))
  requestAnimationFrame(frame);return
 }
 // Keep the composited cursor and HUD at display rate while the garden is idle.
 if(virtual&&!playing&&!keys.size&&!joystick.lengthSq()&&speed<.005&&(!progress||progress===1)&&Math.abs(dist-zoom)<.001&&lampTarget===lampPosition&&ms-then<(ms-lastMotion<90&&!pressed?155:72)){
  requestAnimationFrame(frame);return
 }
 const dt=Math.min(.1,(ms-then)/1000);then=ms;clock+=dt;wind.value=clock
 if(playing)daylight(minutes>=1260?360:minutes+dt*(minutes>=1128&&minutes<1152?4:23))
 lightFrame(dt)
 if(!roam&&keys.size)freeKeys(dt)
 if(roam){cameraInput(dt);const sub=Math.max(1,Math.ceil(dt/.03334));for(let i=0;i<sub;i++)tick(dt/sub,i===sub-1?dt:false)}else if(edgeDrag)turn(420*dt*edgeDrag[0],310*dt*edgeDrag[1])
 dist=mix(dist,zoom,damp(14,dt))
 const dir=new V(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch))
 let d=dist
 if(roam){
  const hit=boomHit(look,dir,d+.04)
  if(hit<Infinity)d=Math.max(.39,hit-.13)
  boom=(!boom||d<boom)?d:mix(boom,d,damp(8,dt));d=boom
 }
 let near=roam?clamp(d*.27,.04,.7):clamp(d*.065,.028,.42)
 if(Math.abs(camera.near-near)>.002){camera.near=near;camera.updateProjectionMatrix()}
 camera.position.copy(look).addScaledVector(dir,d);camera.position.y=Math.max(roam?.15:index===6?-6:.16,camera.position.y);camera.lookAt(look);sky.position.copy(camera.position)
 detail(ms,ms-lastPaint);lastPaint=ms;render.render(scene,camera);el('loading').hidden=true;requestAnimationFrame(frame)
}
const ongoing=new Map()
let requested=1,toastTimer=0
function showPerson(id){
 if(avatars[id])return Promise.resolve(avatars[id])
 if(ongoing.has(id))return ongoing.get(id)
 const job=(async()=>{
  const bin=await sg.unzip(await sg.asset(sg.res.people[id]))
  const a=await person(unpackSky(bin).map(o=>o[1]),id)
  avatars[id]=a
  return a
 })().finally(()=>ongoing.delete(id))
 ongoing.set(id,job);return job
}
function changePerson(id){
 requested=id
 const notice=el('download')
 clearTimeout(toastTimer)
 notice.hidden=false;notice.textContent='正在载入'+(id?'米提亚':'阿罗夏')+'…'
 showPerson(id).then(()=>{
   if(requested!==id)return
   notice.hidden=true
   if(roam)select(id)
 }).catch(e=>{
   console.error(e)
   if(requested!==id)return
   if(!avatars[role])mode(false)
   notice.textContent='角色未载入，请重新选择';notice.hidden=false
   toastTimer=setTimeout(()=>notice.hidden=true,4300)
 })
}
async function load(){
 if(!sg.phone)await loadSkins()
 const [imgs,...bins]=await sg.blocks
 await Promise.all(unpackSky(imgs).map(async ([k,v])=>textures[k]=await texture(v)))
 for(let i=0;i<bins.length;i++){
   const bin=await sg.unzip(bins[i]);bins[i]=null
   for(const [meta,bytes] of unpackSky(bin))await expandSky([...meta,bytes])
   sg.stage(85+10*(i+1)/bins.length,'正在铺展花园与校园')
   await new Promise(requestAnimationFrame)
 }
 const batch=await sg.blocks;batch.length=0
 obstacles();lights();sg.stage(97,'正在计算日照')
 daylight(690);ready=true;mode(false);requestAnimationFrame(frame)
}
load().catch(sg.fail)
