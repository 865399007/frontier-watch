(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Di=(...i)=>[[-12,-1],[-9,-1],...i,[11,-3]],xu=[{id:"outpost",name:"林间哨站",brief:"沿森林弯道建立第一条防线，守住通往城门的最后一个转角。",seed:2318744269,grass:"#acbf7c",road:Di([-7,-4],[-3,-4],[-1,-2],[-1,2],[-3,4],[-1,5],[3,5],[5,3],[5,-1],[7,-3]),sites:[[-8,1.1],[-5,-1.65],[-3.6,-6.05],[1,-3.6],[-4.3,1.65],[1.9,2.6],[7.35,1.45],[7,-5.25]],assaults:[]},{id:"mill",name:"溪湾磨坊",brief:"狼骑沿溪湾急转南下。在磨坊旁的回头弯设置兵营，让快骑两次经过同一片火力区。",seed:8192,grass:"#b4bc7c",road:Di([-6,-1],[-5,2],[-6,4.7],[-3.6,5.5],[-1,4.4],[.2,.1],[1,-3.8],[3.5,-5.1],[6,-3],[7,.3],[9,.7],[10,-1]),sites:[[-7.2,1.5],[-3.2,2.8],[-3.1,-.8],[2.4,-1.1],[2.6,3.1],[4.6,-.6],[8.2,-2.4],[9.4,2.6]],assaults:[[["wolf",8,1.3,0],["goblin",8,.8,4]],[["goblin",15,.65,0],["wolf",9,.75,5]],[["wolf",15,.58,0],["orc",5,1.3,4]],[["bat",11,.8,0],["wolf",12,.75,3]],[["stone",3,4,0],["goblin",18,.5,2]],[["orc",10,1.15,0],["wolf",19,.52,4]],[["bat",17,.7,0],["wolf",18,.52,7]],[["stone",5,2.6,0],["orc",12,1,3],["wolf",15,.55,8]],[["wolf",28,.44,0],["bat",20,.58,3],["stone",4,2.7,6]],[["king",1,1,3],["wolf",26,.48,0],["orc",14,.88,5],["bat",17,.65,10]]]},{id:"stones",name:"古环遗迹",brief:"敌军绕石环行进。法师塔可从环内持续打击重甲，炮塔适合守住兽人聚集的入口。",seed:15177,grass:"#b6ada2",road:Di([-6,-.7],[-5,-3.6],[-2.8,-5.3],[2,-5.6],[5.1,-4],[6,-.4],[4.4,3.4],[1.2,4.9],[-2.5,3.8],[-3.8,1.5],[-2,.2],[1.5,-.2],[4.6,1.4],[7.4,2.4],[9,.5]),sites:[[-7.1,-3.3],[-3.1,-2.4],[1.8,-3.5],[3.6,-2.1],[-1.2,2.2],[2.1,2.25],[7.8,-1.2],[10,2.3]],assaults:[[["orc",5,1.7,0],["goblin",9,.93,2]],[["orc",8,1.35,0],["wolf",7,1,5]],[["stone",2,6,0],["goblin",15,.7,2]],[["orc",13,.9,0],["bat",8,1,3]],[["stone",4,3.2,0],["orc",8,1.1,4]],[["orc",16,.82,0],["wolf",13,.74,5]],[["bat",19,.62,0],["stone",5,2.6,3]],[["stone",7,2.2,0],["goblin",23,.45,1],["orc",12,.85,6]],[["orc",23,.68,0],["stone",7,2,2]],[["king",1,1,5],["stone",8,2.15,0],["orc",20,.75,3],["bat",15,.8,10]]]},{id:"beacon",name:"烽火山口",brief:"敌军穿过山脊的两段折返路，蝙蝠与地面队伍交错抵达。沿中段展开防空，留一座塔守住出口。",seed:32093,grass:"#c1ccd1",road:Di([-6.5,-3.7],[-3.7,-5],[.3,-4.6],[2,-2.8],[-.5,-1.3],[-4.8,.4],[-5.7,2.5],[-3.4,4.9],[.6,5.2],[3.4,3.1],[3.6,.4],[5.5,-1.1],[7.7,-.8]),sites:[[-6.4,-1],[-3.5,-2.9],[2,-.6],[-1.8,1.25],[-.6,3.2],[1.5,2.05],[5.6,1.4],[7.8,-3.15]],assaults:[[["goblin",12,.75,0],["bat",6,1.1,4]],[["bat",12,.79,0],["wolf",9,.83,4]],[["orc",9,1.2,0],["bat",11,.8,3]],[["wolf",19,.57,0],["goblin",14,.6,3]],[["stone",4,3.4,0],["bat",15,.66,3]],[["bat",20,.56,0],["orc",13,.9,4]],[["wolf",18,.6,0],["stone",6,2.4,2],["bat",12,.65,6]],[["bat",23,.52,0],["orc",15,.8,3],["wolf",14,.62,8]],[["stone",7,2.05,0],["bat",26,.52,2],["wolf",20,.55,5]],[["king",1,1,4],["orc",18,.77,0],["bat",28,.53,2],["stone",6,2.3,7]]]},{id:"amber",name:"琥珀矿谷",seed:17851,grass:"#c5ab7d",brief:"矿车轨道旁的发夹弯能让炮塔反复覆盖石巨人。留意从后方追上的狼骑。",road:Di([-7,-4],[-3,-4],[0,-2],[-3,1],[-6,3],[-4,5],[2,5],[5,3],[3,0],[6,-3]),sites:[[-8,1],[-5,-2],[-1,-4.8],[-1.6,1.8],[-4,3.1],[1.6,3],[5.4,.7],[8,-1]],assaults:[[["goblin",12,.8,0],["wolf",4,1,5]],[["orc",8,1.3,0],["goblin",12,.7,4]],[["stone",2,3,0],["wolf",10,.8,4]],[["wolf",18,.7,0],["bat",8,1,6]],[["stone",4,2.8,0],["orc",10,1,5]],[["goblin",24,.48,0],["wolf",12,.8,6]],[["stone",5,2.3,0],["bat",14,.8,4]],[["orc",17,.8,0],["wolf",16,.6,6]],[["stone",7,2,0],["orc",16,.85,4]],[["king",1,1,6],["stone",5,2,0],["wolf",20,.65,7]]]},{id:"marsh",name:"萤灯湿地",seed:27534,grass:"#86aa91",brief:"芦苇水塘之间有两段长直道。蝙蝠越过驻军，需在堤岸内侧布置防空火力。",road:Di([-7,2],[-6,4],[1,4],[3,2],[1,0],[-4,-1],[-5,-4],[-2,-5],[5,-5],[7,-2]),sites:[[-8.6,2.8],[-5,2],[-1,2],[4.5,2],[-2.6,-2.8],[0,-3.3],[4,-2.8],[8.4,-.7]],assaults:[[["wolf",9,.9,0],["bat",5,1,4]],[["goblin",14,.7,0],["bat",8,.9,4]],[["orc",8,1.2,0],["wolf",9,.8,3]],[["bat",16,.7,0],["orc",8,1,5]],[["stone",3,2.8,0],["bat",13,.85,4]],[["wolf",20,.55,0],["bat",12,.7,6]],[["orc",16,.9,0],["bat",18,.6,4]],[["stone",5,2.3,0],["wolf",14,.75,5]],[["bat",26,.56,0],["orc",18,.8,4]],[["king",1,1,5],["bat",23,.65,0],["orc",18,.8,6]]]},{id:"salt",name:"白盐风港",grass:"#d4caa5",seed:43100,brief:"南北两条盐道在码头前汇合，狼骑从两翼逼近。",road:[[-2,0],[2,3],[6,3],[8,-2],[11,-3]],approaches:[[[-12,-3],[-8,-5],[-5,-4]],[[-10,5],[-7,4],[-5,2]]],sites:[[-9,-2],[-8,2],[-2,-3],[-2,3],[2,0],[5,1],[6,-2],[9,1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,4]],[["goblin",11,.75,0],["bat",9,.9,4]],[["wolf",10,.85,0],["bat",10,.9,4]],[["goblin",13,.75,0],["wolf",11,.85,4],["bat",11,.9,8]],[["wolf",12,.85,0],["goblin",14,.75,4]],[["goblin",15,.75,0],["bat",13,.9,4]],[["wolf",14,.85,0],["bat",14,.9,4]],[["goblin",17,.75,0],["wolf",15,.85,4],["bat",15,.9,8]],[["wolf",16,.85,0],["goblin",18,.75,4]],[["goblin",19,.75,0],["bat",17,.9,4],["king",1,1,7]]]},{id:"kiln",name:"赤陶窑场",grass:"#c39775",seed:43951,brief:"三条运陶道汇入窑场，留住重甲队伍再用炮塔集中打击。",road:[[0,1],[3,4],[6,2],[5,-2],[11,-3]],approaches:[[[-10,-5],[-6,-4],[-3,-1]],[[-12,0],[-7,0],[-4,1]],[[-9,6],[-5,5],[-2,3]]],sites:[[-9,-2],[-7,3],[-2,-3],[-2,5],[2,0],[6,4],[7,-4],[8,1]],assaults:[[["orc",5,1.2,0],["stone",2,2.7,4]],[["stone",2,2.7,0],["goblin",11,.75,4]],[["orc",7,1.2,0],["goblin",12,.75,4]],[["stone",3,2.7,0],["orc",8,1.2,4],["goblin",13,.75,8]],[["orc",9,1.2,0],["stone",4,2.7,4]],[["stone",4,2.7,0],["goblin",15,.75,4]],[["orc",11,1.2,0],["goblin",16,.75,4]],[["stone",5,2.7,0],["orc",12,1.2,4],["goblin",17,.75,8]],[["orc",13,1.2,0],["stone",6,2.7,4]],[["stone",6,2.7,0],["goblin",19,.75,4],["king",1,1,7]]]},{id:"orchid",name:"紫藤庭院",grass:"#afb58c",seed:44802,brief:"两条花径从庭院两端绕入中央，蝙蝠与步兵在花架前交汇。",road:[[1,0],[4,-3],[7,-4],[9,-2],[11,-3]],approaches:[[[-11,-4],[-7,-5],[-4,-3],[-5,-1]],[[-10,5],[-5,3],[-2,5],[1,3]]],sites:[[-9,-2],[-7,2],[-2,-3],[-2,3],[3,1],[3,4],[7,-1],[10,0]],assaults:[[["bat",8,.9,0],["wolf",8,.85,4]],[["wolf",9,.85,0],["orc",6,1.2,4]],[["bat",10,.9,0],["orc",7,1.2,4]],[["wolf",11,.85,0],["bat",11,.9,4],["orc",8,1.2,8]],[["bat",12,.9,0],["wolf",12,.85,4]],[["wolf",13,.85,0],["orc",10,1.2,4]],[["bat",14,.9,0],["orc",11,1.2,4]],[["wolf",15,.85,0],["bat",15,.9,4],["orc",12,1.2,8]],[["bat",16,.9,0],["wolf",16,.85,4]],[["wolf",17,.85,0],["orc",14,1.2,4],["king",1,1,7]]]},{id:"tide",name:"潮汐灯塔",grass:"#90aaa1",seed:45653,brief:"三条堤道在灯塔下合流，守住回折的海堤就能覆盖两段主路。",road:[[-1,0],[2,-3],[5,-1],[4,3],[7,4],[9,1],[11,-3]],approaches:[[[-10,-5],[-7,-4],[-4,-2]],[[-13,0],[-8,1],[-5,0]],[[-9,6],[-6,4],[-3,3]]],sites:[[-9,-2],[-8,3],[-2,-3],[-1,3],[2,0],[7,1],[7,-2],[10,3]],assaults:[[["goblin",10,.75,0],["bat",8,.9,4]],[["bat",9,.9,0],["stone",2,2.7,4]],[["goblin",12,.75,0],["stone",3,2.7,4]],[["bat",11,.9,0],["goblin",13,.75,4],["stone",3,2.7,8]],[["goblin",14,.75,0],["bat",12,.9,4]],[["bat",13,.9,0],["stone",4,2.7,4]],[["goblin",16,.75,0],["stone",5,2.7,4]],[["bat",15,.9,0],["goblin",17,.75,4],["stone",5,2.7,8]],[["goblin",18,.75,0],["bat",16,.9,4]],[["bat",17,.9,0],["stone",6,2.7,4],["king",1,1,7]]]},{id:"crown",name:"王冠隘门",grass:"#a5a694",seed:46504,brief:"南北山道合流后绕过城墙，树王由一翼进场，另一翼仍会增援。",road:[[-3,0],[0,3],[3,3],[4,-1],[6,-4],[9,-4],[11,-3]],approaches:[[[-10,-5],[-6,-5],[-4,-3]],[[-11,4],[-7,5],[-5,2]]],sites:[[-9,-3],[-8,3],[-2,-3],[-3,3],[2,0],[5,2],[7,-2],[10,-1]],assaults:[[["stone",2,2.7,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["wolf",9,.85,4]],[["stone",3,2.7,0],["wolf",10,.85,4]],[["orc",8,1.2,0],["stone",3,2.7,4],["wolf",11,.85,8]],[["stone",4,2.7,0],["orc",9,1.2,4]],[["orc",10,1.2,0],["wolf",13,.85,4]],[["stone",5,2.7,0],["wolf",14,.85,4]],[["orc",12,1.2,0],["stone",5,2.7,4],["wolf",15,.85,8]],[["stone",6,2.7,0],["orc",13,1.2,4]],[["orc",14,1.2,0],["wolf",17,.85,4],["king",1,1,7]]]},{id:"harvest",name:"金穗风原",grass:"#c1bc88",seed:58321,brief:"两条田埂在风车前相接，狼骑快袭与密集步兵交替进场。",road:[[-2,1],[1,4],[6,4],[7,1],[4,-2],[7,-4],[12,-2]],approaches:[[[-12,-3],[-8,-4],[-6,-1]],[[-10,5],[-6,4],[-4,2]]],sites:[[-9,-2],[-7,2],[-3,-2],[-2,4],[2,-1],[4,2],[7,-2],[9,1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,3]],[["goblin",11,.75,0],["orc",6,1.2,4]],[["wolf",10,.85,0],["orc",7,1.2,5]],[["goblin",13,.75,0],["wolf",11,.85,3],["orc",8,1.2,6]],[["wolf",12,.85,0],["goblin",14,.75,4]],[["goblin",15,.75,0],["orc",10,1.2,5]],[["wolf",15,.85,0],["orc",12,1.2,3]],[["goblin",18,.75,0],["wolf",16,.85,4],["orc",13,1.2,7]],[["wolf",17,.85,0],["goblin",19,.75,5]],[["goblin",20,.75,0],["orc",15,1.2,3],["king",1,1,7]]]},{id:"observatory",name:"铜环星台",grass:"#9a9cad",seed:59294,brief:"三条石径汇向星台，空袭与重甲交替抵达，在环形主路内侧兼顾两段射界。",road:[[0,-1],[4,-4],[7,-2],[7,2],[4,4],[2,2],[0,4],[1,7]],approaches:[[[-11,-4],[-7,-5],[-3,-3]],[[-13,0],[-8,0],[-4,-1]],[[-10,5],[-6,4],[-3,1]]],sites:[[-9,-2],[-7,2],[-1,-4],[-2,3],[2,0],[5,1],[7,-4],[9,1]],assaults:[[["bat",8,.9,0],["stone",2,2.7,4]],[["stone",2,2.7,0],["wolf",9,.85,5]],[["bat",10,.9,0],["wolf",10,.85,6]],[["stone",3,2.7,0],["bat",11,.9,4],["wolf",11,.85,8]],[["bat",12,.9,0],["stone",4,2.7,5]],[["stone",4,2.7,0],["wolf",13,.85,6]],[["bat",15,.9,0],["wolf",15,.85,4]],[["stone",5,2.7,0],["bat",16,.9,5],["wolf",16,.85,9]],[["bat",17,.9,0],["stone",6,2.7,6]],[["stone",6,2.7,0],["wolf",18,.85,4],["king",1,1,7]]]},{id:"spore",name:"绯伞菌林",grass:"#9bb093",seed:60267,brief:"菌盖下的南北小径合流后绕过林中空地，在折返处拦截成群兽人。",road:[[-1,1],[2,-2],[5,-2],[6,1],[3,4],[5,6],[10,4]],approaches:[[[-12,-2],[-9,-4],[-5,-4],[-6,-1]],[[-11,4],[-8,3],[-5,5],[-3,3]]],sites:[[-9,-2],[-6,2],[-3,-2],[-1,4],[2,1],[7,3],[7,-2],[10,2]],assaults:[[["orc",5,1.2,0],["goblin",10,.75,5]],[["goblin",11,.75,0],["bat",9,.9,6]],[["orc",7,1.2,0],["bat",10,.9,7]],[["goblin",13,.75,0],["orc",8,1.2,5],["bat",11,.9,10]],[["orc",9,1.2,0],["goblin",14,.75,6]],[["goblin",15,.75,0],["bat",13,.9,7]],[["orc",12,1.2,0],["bat",15,.9,5]],[["goblin",18,.75,0],["orc",13,1.2,6],["bat",16,.9,11]],[["orc",14,1.2,0],["goblin",19,.75,7]],[["goblin",20,.75,0],["bat",18,.9,5],["king",1,1,7]]]},{id:"bell",name:"霜钟修院",grass:"#c3cecd",seed:61240,brief:"三条雪径汇到钟楼前，石巨人掩护后续狼骑。守住钟楼东侧的回头弯。",road:[[-2,-1],[0,-3],[4,-3],[3,0],[1,2],[4,4],[8,2],[12,1]],approaches:[[[-10,-5],[-7,-4],[-4,-3]],[[-13,1],[-9,0],[-5,0]],[[-9,6],[-6,4],[-4,2]]],sites:[[-9,-2],[-8,3],[-2,-4],[-2,3],[1,-1],[4,2],[6,-2],[9,0]],assaults:[[["stone",2,2.7,0],["wolf",8,.85,3]],[["wolf",9,.85,0],["orc",6,1.2,4]],[["stone",3,2.7,0],["orc",7,1.2,5]],[["wolf",11,.85,0],["stone",3,2.7,3],["orc",8,1.2,6]],[["stone",4,2.7,0],["wolf",12,.85,4]],[["wolf",13,.85,0],["orc",10,1.2,5]],[["stone",5,2.7,0],["orc",12,1.2,3]],[["wolf",16,.85,0],["stone",5,2.7,4],["orc",13,1.2,7]],[["stone",6,2.7,0],["wolf",17,.85,5]],[["wolf",18,.85,0],["orc",15,1.2,3],["king",1,1,7]]]},{id:"aerie",name:"云帆驿站",grass:"#a8b6a5",seed:62213,brief:"两路山道从西南和西北登上系留坪，地面重甲与蝙蝠混编，出口前的折弯是最后一道防线。",road:[[1,0],[4,3],[7,3],[8,0],[6,-3],[9,-4],[12,-3]],approaches:[[[-11,-4],[-7,-5],[-5,-2],[-2,-3]],[[-10,5],[-7,3],[-5,5],[-2,4],[0,2]]],sites:[[-9,-2],[-7,1],[-3,0],[0,5],[3,-1],[5,1],[9,-2],[10,1]],assaults:[[["bat",8,.9,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["stone",2,2.7,5]],[["bat",10,.9,0],["stone",3,2.7,6]],[["orc",8,1.2,0],["bat",11,.9,4],["stone",3,2.7,8]],[["bat",12,.9,0],["orc",9,1.2,5]],[["orc",10,1.2,0],["stone",4,2.7,6]],[["bat",15,.9,0],["stone",5,2.7,4]],[["orc",13,1.2,0],["bat",16,.9,5],["stone",5,2.7,9]],[["bat",17,.9,0],["orc",14,1.2,6]],[["orc",15,1.2,0],["stone",6,2.7,4],["king",1,1,7]]]},{id:"indigo",name:"靛溪染坊",grass:"#9fb6a1",seed:76101,brief:"两条布商小径汇入曲折的堤道，利用染坊前的弯道阻击狼骑。",road:[[-3,1],[0,4],[4,4],[5,1],[2,-1],[5,-4],[10,-4],[12,-2]],approaches:[[[-12,-2],[-9,-4],[-6,-4],[-5,-1]],[[-10,5],[-7,4],[-5,2]]],sites:[[-9,-2],[-8,2],[-3,-2],[-3,4],[2,1],[7,2],[7,-2],[10,-1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,3]],[["goblin",11,.75,0],["bat",9,.9,3]],[["wolf",10,.85,0],["bat",10,.9,3]],[["goblin",13,.75,0],["wolf",11,.85,3],["bat",11,.9,6]],[["wolf",12,.85,0],["goblin",14,.75,3]],[["goblin",15,.75,0],["bat",13,.9,3]],[["wolf",14,.85,0],["bat",14,.9,3]],[["goblin",17,.75,0],["wolf",15,.85,3],["bat",15,.9,6]],[["wolf",16,.85,0],["goblin",18,.75,3]],[["goblin",19,.75,0],["bat",17,.9,3],["king",1,1,7]]]},{id:"fossil",name:"巨骨旱谷",grass:"#c8af89",seed:76994,brief:"三路敌军沿化石谷聚集，石巨人与重甲步兵在狭长谷道中重叠。",road:[[0,-1],[3,1],[1,4],[4,5],[8,3],[7,0],[10,-3]],approaches:[[[-11,-4],[-7,-5],[-4,-3]],[[-13,0],[-8,1],[-5,-1]],[[-9,6],[-6,4],[-3,3]]],sites:[[-9,-2],[-8,3],[-2,-4],[-1,4],[3,-1],[5,2],[6,-2],[10,1]],assaults:[[["stone",2,2.7,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["wolf",9,.85,4]],[["stone",3,2.7,0],["wolf",10,.85,4]],[["orc",8,1.2,0],["stone",3,2.7,4],["wolf",11,.85,8]],[["stone",4,2.7,0],["orc",9,1.2,4]],[["orc",10,1.2,0],["wolf",13,.85,4]],[["stone",5,2.7,0],["wolf",14,.85,4]],[["orc",12,1.2,0],["stone",5,2.7,4],["wolf",15,.85,8]],[["stone",6,2.7,0],["orc",13,1.2,4]],[["orc",14,1.2,0],["wolf",17,.85,4],["king",1,1,7]]]},{id:"lotus",name:"青莲水榭",grass:"#9db6a3",seed:77887,brief:"两路敌人沿荷塘堤岸合流，蝙蝠混在地面队伍间，水榭东侧适合集中防空。",road:[[0,1],[2,-3],[6,-3],[7,0],[4,3],[7,5],[11,3]],approaches:[[[-11,-3],[-8,-4],[-6,-1],[-3,-2]],[[-10,5],[-7,3],[-4,4],[-2,2]]],sites:[[-9,-1],[-7,1],[-3,-4],[-1,4],[2,1],[7,3],[8,-3],[9,1]],assaults:[[["bat",8,.9,0],["wolf",8,.85,5]],[["wolf",9,.85,0],["goblin",11,.75,5]],[["bat",10,.9,0],["goblin",12,.75,5]],[["wolf",11,.85,0],["bat",11,.9,5],["goblin",13,.75,10]],[["bat",12,.9,0],["wolf",12,.85,5]],[["wolf",13,.85,0],["goblin",15,.75,5]],[["bat",14,.9,0],["goblin",16,.75,5]],[["wolf",15,.85,0],["bat",15,.9,5],["goblin",17,.75,10]],[["bat",16,.9,0],["wolf",16,.85,5]],[["wolf",17,.85,0],["goblin",19,.75,5],["king",1,1,7]]]},{id:"dragonforge",name:"赤龙熔炉",grass:"#a99583",seed:78780,brief:"三条矿道通向王国终炉，末波的树王、石巨人和蝙蝠同时威胁最后的城门。",road:[[-2,0],[1,-3],[5,-3],[4,0],[1,3],[4,5],[8,3],[9,0],[12,-2]],approaches:[[[-11,-4],[-8,-5],[-5,-3]],[[-13,0],[-9,1],[-6,0]],[[-9,6],[-6,4],[-4,2]]],sites:[[-9,-2],[-8,3],[-2,-3],[-2,3],[1,0],[5,2],[7,-2],[10,3]],assaults:[[["orc",5,1.2,0],["bat",8,.9,3]],[["bat",9,.9,0],["stone",2,2.7,3]],[["orc",7,1.2,0],["stone",3,2.7,3]],[["bat",11,.9,0],["orc",8,1.2,3],["stone",3,2.7,6]],[["orc",9,1.2,0],["bat",12,.9,3]],[["bat",13,.9,0],["stone",4,2.7,3]],[["orc",11,1.2,0],["stone",5,2.7,3]],[["bat",15,.9,0],["orc",12,1.2,3],["stone",5,2.7,6]],[["orc",13,1.2,0],["bat",16,.9,3]],[["bat",17,.9,0],["stone",6,2.7,3],["king",1,1,7],["stone",4,2.1,4]]]}],an=xu.map((i,t)=>({...i,name:String(t+1).padStart(2,"0")+" · "+i.name}));var ah;const Pc=new URLSearchParams((ah=globalThis.location)==null?void 0:ah.search),vu=Pc.get("level")??Pc.get("preview"),It=an.find(i=>i.id===vu)??an[0],Kt=(i,t)=>({x:i,z:t}),Nt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),ch=It.road.map(([i,t])=>Kt(i,t)),xi=(i,t,e)=>Kt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function lh(i){const t=[i[0]];for(let n=1;n<i.length-1;n++){const s=xi(i[n],i[n-1],.23),r=xi(i[n],i[n+1],.23);for(let o=0;o<=8;o++){const a=o/8;t.push(xi(xi(s,i[n],a),xi(i[n],r,a),a))}}t.push(i[i.length-1]);const e=t.map((n,s)=>s?Nt(n,t[s-1]):0);return{points:t,lengths:e,total:e.reduce((n,s)=>n+s,0)}}const Fs=lh(ch),Gn=(It.approaches??[]).map(i=>lh([...i.map(([t,e])=>Kt(t,e)),ch[0]])),zs=[Fs,...Gn],Qe=Fs.points,hh=Fs.total;function Ae(i,t=0){const e=i<0&&Gn[t]?Gn[t]:Fs;e!==Fs&&(i+=e.total);for(let n=1;n<e.points.length;n++){if(i<=e.lengths[n])return xi(e.points[n-1],e.points[n],Math.max(0,i)/e.lengths[n]);i-=e.lengths[n]}return e.points[e.points.length-1]}function Tn(i){let t={d:0,lane:0},e=1/0;for(const[n,s]of zs.entries()){let r=n?-s.total:0;for(let o=1;o<s.points.length;o++){const a=s.points[o-1],c=s.points[o],l=s.lengths[o],h=Math.max(0,Math.min(1,((i.x-a.x)*(c.x-a.x)+(i.z-a.z)*(c.z-a.z))/(l*l))),u=Nt(i,xi(a,c,h));u<e&&(e=u,t={d:r+h*l,lane:Math.max(0,n-1)}),r+=l}}return t}const Zo=i=>Tn(i).d,ue=It.sites.map(([i,t])=>Kt(i,t)),uh=.85,Ko=.28+(2.05-.28)*uh,fe={arrow:{name:"箭塔",en:"ARCHER",desc:"快速单攻 · 可对空",cost:100,damage:12,range:5.5,interval:.78,color:"#488356"},barracks:{name:"兵营",en:"BARRACKS",desc:"士兵拦截 · 仅地面",cost:120,damage:7,range:3.6,interval:1,color:"#40849a"},mage:{name:"法师塔",en:"ARCANE",desc:"魔法破甲 · 可对空",cost:150,damage:29,range:5.2,interval:1.3,color:"#9065aa"},cannon:{name:"炮塔",en:"CANNON",desc:"范围爆炸 · 仅地面",cost:160,damage:32,range:5.3,interval:1.75,color:"#ad7242"}},bi=240,As={arrow:[{name:"林卫双弓",desc:"两名游侠同时射击两个目标",icon:"army"},{name:"鹰眼弩台",desc:"射程增加，单发重弩伤害更高",icon:"target"}],barracks:[{name:"银槊营",desc:"五名长枪兵分头拦截，集结范围扩大",icon:"army"},{name:"铁锤堡",desc:"四名重锤卫士，击中敌人时造成眩晕",icon:"shield"}],mage:[{name:"霜晶塔",desc:"冰晶短暂冻结命中的敌人",icon:"shield"},{name:"双星塔",desc:"双星同时向两个目标发射魔弹",icon:"target"}],cannon:[{name:"地鸣炮",desc:"重弹威力更强，爆炸范围扩大",icon:"bomb"},{name:"双联炮",desc:"双炮交替开火，装填时间缩短",icon:"army"}]},ii={goblin:{name:"哥布林",hp:55,speed:1.35,armor:0,reward:8,leak:1},wolf:{name:"狼骑兵",hp:77,speed:2.15,armor:.06,reward:9,leak:1},orc:{name:"盾牌兽人",hp:155,speed:1.08,armor:.65,reward:14,leak:2},bat:{name:"飞行蝙蝠",hp:65,speed:1.9,armor:0,reward:9,leak:1},stone:{name:"石巨人",hp:430,speed:.84,armor:.36,reward:32,leak:3},king:{name:"腐化树王",hp:2300,speed:.73,armor:.38,reward:140,leak:5}},On=It.assaults.length?It.assaults:[[["goblin",8,.9,0],["goblin",6,1.1,8]],[["goblin",10,.7,0],["wolf",8,.95,4]],[["orc",8,1.4,0],["goblin",12,.66,2]],[["bat",14,.85,0],["goblin",12,.72,3]],[["stone",3,5,1],["goblin",18,.6,0]],[["orc",12,1,0],["wolf",18,.65,3]],[["stone",5,3,0],["bat",18,.7,2]],[["goblin",22,.45,0],["orc",16,.8,3],["wolf",12,.65,9]],[["stone",8,2,0],["bat",22,.6,3],["orc",14,.9,4]],[["orc",16,.85,0],["king",1,1,5],["stone",5,2,8],["bat",20,.65,7]]],ae={gold:500,hp:20,upgrades:[100,180],refund:.6,rest:12,waveReward:35,heroHP:160,revive:12,heal:48,shieldDamage:32,skillCD:[13,18,24,32],blast:110,blastRadius:3,reinforceTime:14,soldierHP:48,soldierRevive:7,step:1/30};function Mu(){if(ue.length!==8||On.length!==10||On.some(i=>i.some(([t,e,n,s])=>!ii[t]||e<1||n<=0||s<0))||Object.values(fe).some(i=>Math.min(i.cost,i.damage,i.interval,i.range)<=0))throw Error("关卡配置无效")}const Tr=5,Jo="frontier.tower-research",Lc={arrow:["精钢箭头","速射训练","射击间隔 −5%"],barracks:["武器训练","前线部署","集结半径 +0.3"],mage:["奥术增幅","远距施法","攻击半径 +0.3"],cannon:["重型炮弹","扩散装药","爆炸半径 +0.2"]};function Za(i){return 3+an.reduce((t,e)=>{var s;const n=((s=i.bestFor)==null?void 0:s.call(i,e.id))??(e.id===It.id?i.best:0);return t+(Number.isFinite(n)?Math.max(0,Math.min(3,Math.floor(n))):0)},0)}function Ic(i){return Object.values(i).reduce((t,e)=>t+e.power+e.specialty,0)}function Or(i){var e;const t={};try{const n=JSON.parse(localStorage.getItem(Jo)||"{}");for(const s of Object.keys(fe)){const r={power:0,specialty:0};for(const o of["power","specialty"]){const a=(e=n==null?void 0:n[s])==null?void 0:e[o];r[o]=Number.isInteger(a)?Math.max(0,Math.min(a,Tr,i)):0,i-=r[o]}t[s]=r}}catch{}return t}const Br=["hero","frost","forge"],fh={hero:{name:"圣骑士",role:"近战守卫",hp:160,reach:1.35,leash:2.8,damage:13,interval:.85,skills:["盾击","圣光治疗"],icons:["shield","heal"],tips:["震晕身边地面敌人","治疗自己与附近士兵"]},frost:{name:"霜羽先知",role:"远程控场 · 可对空",hp:110,reach:3.8,leash:4.8,damage:12,interval:1.25,skills:["冰封环","三棱冰矢"],icons:["target","army"],tips:["冻结周围敌人 2.5 秒","向最近的至多三个敌人各射出一枚强力冰矢"]},forge:{name:"熔炉铁卫",role:"近战重装 · 震地重锤",hp:220,reach:1.45,leash:2.8,damage:24,interval:1.45,skills:["熔岩震击","铸铁壁垒"],icons:["bomb","shield"],tips:["灼伤周围地面敌人并使其短暂眩晕","恢复 24 点生命，接下来 5 秒所受伤害降低 65%"]}},$o=i=>Br.some(t=>t===i);function Ka(){const i=new URLSearchParams(location.search).get("hero");if($o(i))return i;try{const t=localStorage.getItem("frontier.hero");if($o(t))return t}catch{}return"hero"}function yu(i,t){const e=document.querySelector("#mission-home"),n=e.querySelector("dialog"),s=m=>{var v;return((v=i.bestFor)==null?void 0:v.call(i,m))??(m===It.id?i.best:0)};e.querySelector("#home-name").textContent=It.name;const r=e.querySelector("#home-medals"),o=an.map(m=>m.name+"　"+s(m.id)+" / 3 星");function a(m,v){n.querySelector("h2").textContent=m,n.querySelector(".panel-content").replaceChildren(...v.map(x=>{const M=document.createElement("p");return M.textContent=x,M})),n.showModal()}for(let m=1;m<=3;m++){const v=document.createElement("button");v.className=m<=s(It.id)?"earned":"",v.innerHTML='<i class="chest" aria-hidden="true"></i><span>'+m+" 星</span>",v.setAttribute("aria-label",It.name+" "+m+" 星记录"),v.onclick=()=>a("战役记录",o),r.append(v)}const c=Object.keys(fe);function l(m,v,x){const M=document.createElement("article");if(x){const L=new Image;L.alt="",L.src=x,M.append(L)}const A=document.createElement("div"),w=document.createElement("h2");w.textContent=m;const E=document.createElement("p");return E.textContent=v,A.append(w,E),M.append(A),M}e.querySelector("#shop-page .page-content").append(...c.map(m=>l(fe[m].name,fe[m].desc+" · 建造 "+fe[m].cost+" 金币",t[m])));const h=e.querySelector("#tech-page .page-content"),u=Za(i);function f(){const m=Or(u),v=u-Ic(m),x=document.createElement("header");x.innerHTML='<strong aria-live="polite">可用科技点　'+v+"</strong><span>初始 3 点，每新增一颗关卡最佳星再得 1 点。每级消耗 1 点，可免费退点。</span>",h.replaceChildren(x);for(const M of c){const A=m[M]??{power:0,specialty:0},w=l(fe[M].name,As[M].map(L=>L.name).join(" / "),t[M]),E=w.lastElementChild;for(const L of["power","specialty"]){const H=A[L],y=document.createElement("div");y.className="research-line";const S=Lc[M][L==="power"?0:1],W=L==="power"?"伤害 +10%":Lc[M][2],V=document.createElement("div");V.innerHTML="<b>"+S+"</b><small>每级"+W+"</small>",y.append(V);for(const j of[-1,1]){const I=document.createElement("button");if(I.textContent=j<0?"−":"+",I.setAttribute("aria-label",fe[M].name+S+(j<0?"退点":"加点")),I.disabled=j<0?H===0:H===Tr||v===0,I.onclick=()=>{const R=Or(u),B=R[M]??{power:0,specialty:0},k=B[L]+j;if(k>=0&&k<=Tr&&(j<0||Ic(R)<u)){R[M]={...B,[L]:k};try{localStorage.setItem(Jo,JSON.stringify(R))}catch{x.textContent="未能保存，请检查浏览器存储后重试。";return}}f()},y.append(I),j<0){const R=document.createElement("span");R.textContent=H+"/"+Tr,y.append(R)}}E.append(y)}h.append(w)}}f(),window.addEventListener("storage",m=>{m.key===Jo&&f()});const d=e.querySelector("#hero-page .page-content");function g(){const m=Ka();d.replaceChildren(...Br.map(v=>{const x=fh[v],M=l(x.name,x.role+" · 生命 "+x.hp+`
`+x.skills.map((w,E)=>w+" · "+x.tips[E]).join(`
`),t[v]),A=document.createElement("button");return A.textContent=m===v?"已出战":"选择出战",A.disabled=m===v,A.setAttribute("aria-label",x.name+" · "+A.textContent),A.onclick=()=>{try{localStorage.setItem("frontier.hero",v)}catch{}const w=new URL(location.href);w.searchParams.set("hero",v),history.replaceState(null,"",w);for(const E of Array.from(e.querySelectorAll("a[href]"))){const L=new URL(E.href);L.searchParams.set("hero",v),E.href=L.href}g()},M.lastElementChild.append(A),M}))}g();const _=Array.from(e.querySelectorAll(".home-dock button"));function p(){var x,M;const m=location.hash.slice(1),v=((x=_.find(A=>A.dataset.section===m))==null?void 0:x.dataset.section)??"battle";e.querySelector("#battle-page").hidden=v!=="battle",v==="battle"&&(document.title="选择关卡 · 边境守望");for(const A of _){const w=A.dataset.section===v;e.querySelector("#"+A.dataset.section+"-page").hidden=!w,w?(A.setAttribute("aria-current","page"),document.title=((M=A.textContent)==null?void 0:M.trim())+" · 边境守望"):A.removeAttribute("aria-current")}e.parentElement.classList.toggle("town-open",v==="town"),e.parentElement.classList.toggle("lobby-subpage",v!=="battle")}for(const m of _)m.onclick=()=>{location.hash=m.dataset.section};window.addEventListener("hashchange",p),p(),e.querySelector("#home-close").onclick=()=>n.close()}class ro{constructor(t){this.limit=t,this.free=[]}acquire(t){const e=this.free.pop();return e?Object.assign(e,t):t}release(t){this.free.length<this.limit&&this.free.push(t)}}function Zn(i,t,e){const n=t.x-i.x,s=t.z-i.z;return n*n+s*s>1e-10?Math.atan2(n,s):e}const Ja=.65,dh=(i,t)=>i==="mage"||i==="barracks"?.3*((t==null?void 0:t.specialty)??0):0,ph=i=>1+.1*((i==null?void 0:i.power)??0),kr=i=>dh(i.type,i.training)+fe[i.type].range+(i.level-1)*.35+(i.type==="arrow"&&i.branch===1?1.75:i.type==="barracks"&&i.branch===0?1.2:0),Ar=i=>Math.round(ph(i.training)*fe[i.type].damage*(1+.78*(i.level-1))*(i.type==="arrow"&&i.branch===1?1.65:i.type==="cannon"&&i.branch===0?1.35:1));function bu(i,t,e=!1){return Math.max(1,i*(e?1:1-t))}class mh{constructor(t="hero",e={}){this.heroId=t,this.research=e,this.gold=ae.gold,this.hp=ae.hp,this.wave=0,this.phase="ready",this.paused=!1,this.speed=1,this.time=0,this.rest=0,this.kills=0,this.seq=0,this.hero={walkDistance:0,lastStep:-1/0,lastStrike:-1/0,facing:.3,p:Ae(Zo(ue[6]),Tn(ue[6]).lane),route:[],hp:ae.heroHP,dead:0,cd:0},this.guardPost=this.hero.p,this.heroOrdered=!1,this.heroThink=0,this.findHeroPath=()=>[],this.cd=[0,0,0,0],this.armies=[],this.enemies=[],this.shots=[],this.fx=[],this.slots=ue.map(()=>null),this.queue=[],this.elapsed=0,this.enemyPool=new ro(160),this.shotPool=new ro(200),this.effectPool=new ro(200),this.onChange=()=>{},this.onAttack=n=>{},this.onImpact=n=>{},this.onSound=n=>{},this.barrierUntil=0,this.hero.hp=this.profile.hp,Mu()}get profile(){return fh[this.heroId]}get ended(){return this.phase==="win"||this.phase==="lose"}get stars(){return this.phase==="win"?this.hp>=16?3:this.hp>=10?2:1:0}build(t,e){const n=fe[e];if(this.ended||!ue[t]||this.slots[t]||this.gold<n.cost)return!1;if(this.gold-=n.cost,this.slots[t]={type:e,training:this.research[e],level:1,spent:n.cost,cd:0,priority:0},e==="barracks")for(let s=0;s<2;s++)this.soldier(t,Ae(Zo(ue[t])+s*.7,Tn(ue[t]).lane),1,1/0,s===0?"soldier":"pike");return this.effect(ue[t],"build"),this.onChange(),!0}upgrade(t){const e=this.slots[t];if(!e||this.ended)return;const n=ae.upgrades[e.level-1];!n||this.gold<n||(this.gold-=n,e.spent+=n,e.level++,this.armies.filter(s=>s.home===t).forEach(s=>{s.level=e.level,s.hp>0&&(s.hp+=ae.soldierHP)}),e.type==="barracks"&&this.recruit(t,e.level,e.level===2?"soldier":"pike"),this.effect(ue[t],"build"),this.onChange())}specialize(t,e){const n=this.slots[t];if(!n||n.level!==3||n.branch!==void 0||this.ended||this.paused||this.gold<bi)return!1;if(this.gold-=bi,n.spent+=bi,n.branch=e,n.type==="barracks"){const s=this.armies.filter(r=>r.home===t);for(const r of s)r.role=e===0?"pike":"hammer";e===0&&this.recruit(t,n.level,"pike")}return this.effect(ue[t],"build"),this.onChange(),!0}sell(t){const e=this.slots[t];!e||this.ended||(this.gold+=Math.floor(e.spent*ae.refund),this.slots[t]=null,this.armies=this.armies.filter(n=>n.home!==t),this.onChange())}priority(t){const e=this.slots[t];e&&(e.priority=(e.priority+1)%4,this.onChange())}pause(){this.ended||(this.paused=!this.paused,this.onChange())}toggleSpeed(){this.speed=3-this.speed,this.onChange()}start(){this.paused||this.phase!=="rest"&&this.phase!=="ready"||(this.phase==="rest"&&(this.gold+=Math.ceil(this.rest/2)),this.phase="fight",this.elapsed=0,this.queue=On[this.wave++].flatMap(([t,e,n,s])=>Array.from({length:e},(r,o)=>({at:s+o*n,type:t}))).sort((t,e)=>t.at-e.at),this.onSound("wave"),this.onChange())}move(t){!t.length||this.paused||this.ended||this.hero.hp<=0||(this.guardPost=t[t.length-1],this.heroOrdered=!0,this.hero.route=t.slice(),this.effect(t[t.length-1],"move"))}planHeroMovement(t){const e=this.hero;if(this.heroOrdered||(this.heroThink-=t,this.heroThink>0))return;const n=this.enemies.filter(s=>s.hp>0&&(this.heroId==="frost"||s.type!=="bat")&&Nt(this.guardPost,s.p)<=this.profile.leash).sort((s,r)=>Nt(s.p,e.p)-Nt(r.p,e.p));this.heroThink=.32;for(const s of n){if(Nt(e.p,s.p)<this.profile.reach){e.route=[];return}const r=this.findHeroPath(e.p,s.p);if(r.length&&r.every(o=>Nt(o,this.guardPost)<=this.profile.leash)){e.route=r;return}}Nt(e.p,this.guardPost)>0?e.route=this.findHeroPath(e.p,this.guardPost):e.route.length=0}rally(t,e){const n=this.slots[t];if(this.paused||this.ended||(n==null?void 0:n.type)!=="barracks")return!1;const{d:s,lane:r}=Tn(e),o=Ae(s,r),a=kr(n);if(Nt(ue[t],e)>a||Nt(ue[t],o)>a)return!1;for(const c of this.armies)c.home===t&&(c.targetId=void 0,c.march={goal:s,goalLane:r});return this.effect(o,"move"),!0}recruit(t,e,n){const s=this.armies.filter(a=>a.home===t),r=s[0];this.soldier(t,Ae(r.post.d,r.post.lane),e,1/0,n);const o=this.armies[this.armies.length-1];o.stance.z+=s.length===3?-.44:.44,s.length===4&&(o.stance.x+=.42),r.march&&(o.march={...r.march})}soldier(t,e,n,s,r){const o=Tn(e);this.armies.push({walkDistance:0,lastStep:-1/0,lastStrike:-1/0,post:o,road:{...o},role:r,home:t,p:e,stance:{x:e.x+(this.armies.length%2?.27:-.25),z:e.z},facing:-.6,level:n,expires:s,hp:ae.soldierHP*n,timer:0,cd:0})}walkSoldier(t,e,n,s){const r=t.road.d<0&&e<0&&t.road.lane!==n,o=(r?0:e)-t.road.d;if(t.road.d>=0&&(t.road.lane=n),o!==0){t.road.d=Math.abs(o)<=s?r?0:e:t.road.d+Math.sign(o)*s;const a=Ae(t.road.d,t.road.lane);t.walkDistance+=Nt(t.p,a),t.lastStep=this.time,t.facing=Zn(t.p,a,t.facing),t.stance.x+=a.x-t.p.x,t.stance.z+=a.z-t.p.z,t.p=a}return!r&&t.road.d===e}effect(t,e){this.fx.push(this.effectPool.acquire({p:{...t},type:e,age:0})),["shield","blast","burst","kill"].includes(e)||this.onSound(e)}attack(t,e,n,s,r=1,o){this.onAttack({kind:t,source:e,target:n,height:s,level:r,branch:o}),this.onSound("attack-"+t)}enemySwing(t,e){this.time<(t.nextSwing??0)||(t.nextSwing=this.time+.92,this.attack("claw",t.p,e,.68))}hit(t,e,n=!1,s=n?"mage":"melee",r=t.p,o=1,a){if(t.hp<=0)return;const c=bu(e,ii[t.type].armor,n);t.hp-=c,this.onImpact({kind:s,level:o,branch:a,source:{...r},p:{...t.p},id:t.id,type:t.type,facing:t.facing,amount:c,lethal:t.hp<=0}),this.onSound("hurt-"+s),t.flash=.13,t.hp<=0&&(this.gold+=ii[t.type].reward,this.kills++,this.effect(t.p,"kill"),this.onChange())}iceBolt(t,e){const n={...this.hero.p};this.attack("mage",n,t.p,.95,1,0),this.shots.push(this.shotPool.acquire({a:n,b:{...t.p},target:t.id,type:"mage",level:1,branch:0,damage:e,launchHeight:.95,duration:.23,t:0}))}skill(t,e){if(this.paused||this.ended||this.cd[t]>0||!Number.isInteger(t)||t<0||t>3||t<2&&this.hero.hp<=0||t>=2&&!e)return!1;const n=this.hero.p,s=e||n;if(t<2&&this.heroId==="frost"){const r=this.enemies.filter(o=>o.hp>0&&Nt(n,o.p)<=(t===0?3.6:5));if(t===0){this.effect(n,"shield");for(const o of r)o.stun=Math.max(o.stun,2.5),this.hit(o,8,!0,"mage",n,1,0)}else{if(r.sort((o,a)=>Nt(n,o.p)-Nt(n,a.p)),!r.length)return!1;for(const o of r.slice(0,3))this.iceBolt(o,30)}this.hero.lastStrike=this.time}else if(t<2&&this.heroId==="forge")if(t===0){this.hero.lastStrike=this.time,this.effect(n,"blast");for(const r of this.enemies.filter(o=>o.hp>0&&o.type!=="bat"&&Nt(n,o.p)<=3.2))r.stun=Math.max(r.stun,.8),this.hit(r,36,!0,"blast",n)}else this.hero.hp=Math.min(this.profile.hp,this.hero.hp+24),this.barrierUntil=this.time+5,this.effect(n,"shield");else t===0?(this.attack("shield",n,n,.8),this.enemies.filter(r=>r.type!=="bat"&&Nt(n,r.p)<2.8).forEach(r=>{r.stun=1.8,this.hit(r,ae.shieldDamage,!1,"shield",n)}),this.effect(n,"shield")):t===1&&(this.hero.hp=Math.min(this.profile.hp,this.hero.hp+ae.heal),this.armies.filter(r=>r.hp>0&&Nt(r.p,n)<4).forEach(r=>r.hp=Math.min(ae.soldierHP*r.level,r.hp+ae.heal)),this.effect(n,"heal"));if(t===2){const{d:r,lane:o}=Tn(s);for(let a=0;a<3;a++)this.soldier(-1,Ae(r+a*.5,o),1,ae.reinforceTime,a===2?"hammer":"soldier");this.effect(Ae(r,o),"build")}return t===3&&(this.attack("blast",s,s,2.8),this.enemies.filter(r=>Nt(r.p,s)<=ae.blastRadius).forEach(r=>this.hit(r,ae.blast,!0,"blast",s)),this.effect(s,"blast")),this.cd[t]=ae.skillCD[t],this.onChange(),!0}targets(t,e){return this.enemies.filter(n=>n.hp>0&&(n.type!=="bat"||t.type==="arrow"||t.type==="mage")&&Nt(e,n.p)<=kr(t)).sort((n,s)=>[s.d-n.d,Nt(n.p,e)-Nt(s.p,e),s.hp-n.hp,n.hp-s.hp][t.priority])}step(t){var r,o,a,c;if(this.paused||this.ended)return;if(this.time+=t,this.cd=this.cd.map(l=>Math.max(0,l-t)),this.fx.forEach(l=>l.age+=t),this.fx=this.fx.filter(l=>l.age<Ja?!0:(this.effectPool.release(l),!1)),this.phase==="rest"&&(this.rest-=t)<=0&&this.start(),this.phase==="fight")for(this.elapsed+=t;this.queue.length&&this.queue[0].at<=this.elapsed;){const{type:l}=this.queue.shift(),h=ii[l].hp,u=this.seq%(Gn.length||1),f=-(((r=Gn[u])==null?void 0:r.total)??0);this.enemies.push(this.enemyPool.acquire({type:l,hp:h,max:h,id:++this.seq,d:f,lane:u,p:Ae(f,u),facing:Zn(Ae(f,u),Ae(f+.1,u),0),flash:0,nextSwing:0,stun:0}))}const e=new Set,n=this.hero;if(n.hp<=0)(n.dead-=t)<=0&&(n.hp=this.profile.hp,n.route=[],this.heroOrdered=!1);else{this.planHeroMovement(t);let l=t*4.4;for(;l>0&&n.route.length;){const f=n.route[0],d=Nt(n.p,f);n.walkDistance+=Math.min(l,d),d>0&&(n.lastStep=this.time),n.facing=Zn(n.p,f,n.facing),d<=l?(n.p=n.route.shift(),l-=d):(n.p={x:n.p.x+(f.x-n.p.x)*l/d,z:n.p.z+(f.z-n.p.z)*l/d},l=0)}this.heroOrdered&&!n.route.length&&(this.heroOrdered=!1,this.heroThink=.4);const h=n.p;n.cd-=t;const u=this.enemies.find(f=>f.hp>0&&(this.heroId==="frost"||f.type!=="bat")&&Nt(f.p,this.guardPost)<=this.profile.leash&&Nt(f.p,h)<this.profile.reach);if(u&&!this.heroOrdered){n.route=[],n.facing=Zn(h,u.p,n.facing);const f=u.type!=="bat"&&Nt(u.p,h)<1.45;f&&(u.facing=Zn(u.p,h,u.facing),e.add(u.id)),n.cd<=0&&(n.lastStrike=this.time,this.heroId==="frost"?this.iceBolt(u,this.profile.damage):(this.attack("melee",h,u.p,.83),this.hit(u,this.profile.damage,!1,"melee",h)),n.cd=this.profile.interval),f&&u.hp>0&&u.stun<=0&&(this.enemySwing(u,h),n.hp-=t*(u.type==="king"?18:5)*(this.time<this.barrierUntil?.35:1)),n.hp<=0&&(n.dead=ae.revive)}else n.hp=Math.min(this.profile.hp,n.hp+t*1.6)}const s=new Set;for(const l of this.armies){if(l.expires-=t,l.hp<=0){(l.timer-=t)<=0&&(l.hp=ae.soldierHP*l.level);continue}if(l.march){if(!this.walkSoldier(l,l.march.goal,l.march.goalLane,3.2*t))continue;l.post={...l.road},l.march=void 0}l.cd-=t;let h;if(l.home>=0){let f=1/0;const d=this.armies.filter(_=>_!==l&&_.home===l.home&&_.hp>0&&!_.march&&_.targetId!==void 0);for(const _ of this.enemies){if(_.hp<=0||_.type==="bat")continue;const m=_.d<0&&l.post.d<0&&(_.lane??0)!==l.post.lane?-_.d-l.post.d:Math.abs(_.d-l.post.d),v=d.some(A=>A.targetId===_.id&&Nt(A.stance,_.p)<=1.35);if(m>(v?3.8:2.8))continue;const x=e.has(_.id)||s.has(_.id),M=Nt(l.stance,_.p)+(x?10:0)-(_.id===l.targetId?.5:0);M<f&&(h=_,f=M)}if(l.targetId=h==null?void 0:h.id,!h){this.walkSoldier(l,l.post.d,l.post.lane,3.2*t);continue}s.add(h.id);const g=l.role==="pike"?1.05:.76;if(Nt(l.stance,h.p)>g&&(this.walkSoldier(l,h.d,h.lane??0,3.2*t),Nt(l.stance,h.p)>g))continue}else if(h=this.enemies.find(f=>f.hp>0&&f.type!=="bat"&&!e.has(f.id)&&Nt(f.p,l.p)<1.3),!h)continue;l.facing=Zn(l.stance,h.p,l.facing);const u=!e.has(h.id);u&&(h.facing=Zn(h.p,l.stance,h.facing)),e.add(h.id),l.cd<=0&&(l.lastStrike=this.time,this.attack("melee",l.stance,h.p,.56,l.level,(o=this.slots[l.home])==null?void 0:o.branch),this.hit(h,(l.role==="hammer"?12:7)*l.level*ph((a=this.slots[l.home])==null?void 0:a.training),!1,"melee",l.stance,l.level,(c=this.slots[l.home])==null?void 0:c.branch),l.role==="hammer"&&(h.stun=Math.max(h.stun,.45)),l.cd=l.role==="hammer"?1.6:1),u&&h.hp>0&&h.stun<=0&&(this.enemySwing(h,l.stance),l.hp-=t*(h.type==="king"?25:8)),l.hp<=0&&(l.timer=ae.soldierRevive)}this.armies=this.armies.filter(l=>l.expires>0),this.slots.forEach((l,h)=>{var d,g;if(!l||l.type==="barracks"||(l.cd-=t)>0)return;const u=this.targets(l,ue[h]);if(!u.length){l.cd=.15;return}const f=l.type==="arrow"&&l.branch===0||l.type==="mage"&&l.branch===1;for(const[_,p]of u.slice(0,f?2:1).entries()){const m={...ue[h]};f&&(m.x+=_===0?-.32:.32),l.type==="cannon"&&l.branch===1&&(m.x+=l.rightBarrel?.36:-.36,l.rightBarrel=!l.rightBarrel),this.attack(l.type,m,p.p,Ko,l.level,l.branch),this.shots.push(this.shotPool.acquire({blastBonus:.2*(((d=l.training)==null?void 0:d.specialty)??0),launchHeight:Ko,a:m,b:{...p.p},target:p.id,type:l.type,level:l.level,branch:l.branch,damage:Ar(l),t:0,duration:l.type==="cannon"?.43:.22}))}l.cd=fe[l.type].interval*(l.type==="arrow"?1-.05*(((g=l.training)==null?void 0:g.specialty)??0):1)*(l.type==="cannon"&&l.branch===1?.6:1)});for(const l of this.shots){const h=this.enemies.find(u=>u.id===l.target&&u.hp>0);h&&l.type!=="cannon"&&(l.b=h.p),l.t+=t,!(l.t<l.duration)&&(l.type==="cannon"?(this.enemies.filter(u=>u.type!=="bat"&&Nt(u.p,l.b)<(l.branch===0?2.4:1.65)+(l.blastBonus??0)).forEach(u=>this.hit(u,l.damage,!1,"cannon",Nt(u.p,l.b)>.12?l.b:l.a,l.level,l.branch)),this.effect(l.b,"burst")):h&&(l.type==="mage"&&l.branch===0&&(h.stun=Math.max(h.stun,.65)),this.hit(h,l.damage,l.type==="mage",l.type==="mage"?"mage":"arrow",l.a,l.level,l.branch)))}this.shots=this.shots.filter(l=>l.t<l.duration?!0:(this.shotPool.release(l),!1));for(const l of this.enemies){if(l.hp<=0)continue;l.flash=Math.max(0,l.flash-t),l.stun=Math.max(0,l.stun-t),!e.has(l.id)&&!l.stun&&(l.d+=ii[l.type].speed*t);const h=Ae(l.d,l.lane);l.facing=Zn(l.p,h,l.facing),l.p=h,l.d>=hh&&(this.hp=Math.max(0,this.hp-ii[l.type].leak),l.hp=0,this.effect(l.p,"leak"),this.onChange())}this.enemies=this.enemies.filter(l=>l.hp>0?!0:(this.enemyPool.release(l),!1)),this.hp?this.phase==="fight"&&!this.enemies.length&&!this.queue.length&&(this.gold+=ae.waveReward,this.phase=this.wave===On.length?"win":"rest",this.rest=ae.rest,this.onChange()):(this.phase="lose",this.onChange())}}const Su={upgrade:'<path d="m5 11 7-7 7 7h-4v9H9v-9z"/>',target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>',castle:'<path d="M3 20h18M4 19V8h3V5h3v4h4V5h3v3h3v11M9 19v-4a3 3 0 016 0v4M5 5V3m14 2V3"/>',book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',sound:'<path d="M3 10h4l5-5v14l-5-5H3zM16 8q4 4 0 8m2-11q7 7 0 14"/>',mute:'<path d="M3 10h4l5-5v14l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3.4"/>',play:'<path fill="currentColor" d="m7 4 13 8-13 8z"/>',heart:'<path fill="currentColor" d="M12 20 3.4 12A5.4 5.4 0 0112 5.5 5.4 5.4 0 0120.6 12z"/>',coin:'<circle cx="12" cy="12" r="9" fill="currentColor"/><circle cx="12" cy="12" r="6" stroke="#fff0ab"/><path d="m12 8 2.5 4-2.5 4-2.5-4z" fill="#fff0ab" stroke="none"/>',flag:'<path d="M5 21V3m1 1h13l-3 4 3 4H6"/>',tower:'<path d="M4 21h16M7 20l1-10h8l1 10M5 4v5l3 2h8l3-2V4h-3v3h-3V4h-3v3H8V4z"/>',shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5z"/><path d="m13 6-4 7h4l-2 5 6-9h-4z" fill="currentColor" stroke="none"/>',heal:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',army:'<path d="m4 20 13-15 3-1-1 4L6 22m-2-8 7 6M4 3l3 1 13 15-2 2L5 6zM14 20l6-6"/>',bomb:'<circle cx="10" cy="15" r="6"/><path d="m12 9 2-4 3 1 1-3m0 7 3 1m-1-4 2-1M5 17l3 2"/>',chevron:'<path d="m9 5 7 7-7 7"/>',close:'<path d="m6 6 12 12m0-12L6 18"/>'},es=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(Su[i]||"")+"</svg>",Eu=["nw","ne","sw","se"],Dc=["最前","最近","最高生命","最低生命"];class wu{constructor(t,e,n){this.wheel=t,this.catalog=e,this.icons=n,this.index=-1,this.pending=null,this.signature=""}select(t){this.index=this.index===t?-1:t,this.pending=null}close(){this.index=-1,this.pending=null}previewRange(t){return this.pending&&this.pending in fe?fe[this.pending].range+dh(this.pending,t.research[this.pending]):0}act(t,e){if(this.index<0||t.ended||t.paused)return;const n=t.slots[this.index];if(e==="priority"){n&&n.type!=="barracks"&&t.priority(this.index),this.pending=null;return}if(e in fe&&(n||t.gold<fe[e].cost)||e==="upgrade"&&(!n||!ae.upgrades[n.level-1]||ae.upgrades[n.level-1]>t.gold)||(e==="first"||e==="second")&&(!n||n.level!==3||n.branch!==void 0||t.gold<bi)||e==="sell"&&!n)return;if(this.pending!==e){this.pending=e;return}const s=this.index;this.close(),e==="upgrade"?t.upgrade(s):e==="first"||e==="second"?t.specialize(s,e==="first"?0:1):e==="sell"?t.sell(s):t.build(s,e)}render(t){if(this.wheel.hidden=this.index<0,this.index<0)return this.signature="","";const e=t.slots[this.index],n=e?ae.upgrades[e.level-1]:0,s=e?Math.floor(e.spent*ae.refund):0,r=(a,c,l,h,u,f,d)=>{const g=this.pending===a,_=g?"✓":a in fe?'<img alt="" src="'+this.icons[a]+'">':es(h);return'<button class="choice '+(g?"pending":"")+'" data-pos="'+c+'" data-act="'+a+'" aria-label="'+(g?"确认":"")+l+" "+u+'" title="'+d+'" '+(f?"disabled":"")+">"+_+"<span>"+(g?"确认":l)+"</span>"+(u?"<small>"+u+"</small>":"")+"</button>"},o=[this.index,this.pending,e==null?void 0:e.level,e==null?void 0:e.type,e==null?void 0:e.branch,e==null?void 0:e.priority,t.gold].join("/");if(o!==this.signature&&(this.signature=o,this.catalog.innerHTML=e?(e.level===3&&e.branch===void 0?As[e.type].map((a,c)=>r(c===0?"first":"second",c===0?"nw":"ne",a.name,a.icon,String(bi),t.gold<bi,a.desc)).join(""):r("upgrade","n",n?"升级":"满级","upgrade",n?String(n):"",!n||t.gold<n,n&&t.gold<n?"还差 "+(n-t.gold)+" 金币":"升级防御塔"))+r("sell",e.level===3&&e.branch===void 0&&e.type!=="barracks"?"sw":"s","出售","coin","+"+s,!1,"出售返还 "+s+" 金币")+(e.type!=="barracks"?r("priority",e.level===3&&e.branch===void 0?"se":"e","索敌","target","",!1,"切换索敌 · "+Dc[e.priority]):""):Object.keys(fe).map((a,c)=>{const l=fe[a];return r(a,Eu[c],l.name,"",String(l.cost),l.cost>t.gold,l.cost>t.gold?"还差 "+(l.cost-t.gold)+" 金币":l.desc)}).join("")),e&&(this.pending==="first"||this.pending==="second")){const a=As[e.type][this.pending==="first"?0:1];return a.name+" · "+a.desc+" · 再点确认"}if(this.pending==="sell")return"出售"+fe[e.type].name+" · 返还 "+s+" 金币 · 再点确认";if(this.pending==="upgrade"&&(e==null?void 0:e.type)==="barracks")return"升至 "+(e.level+1)+" 级 · 驻兵增至 "+(e.level+2)+" 名 · 再点确认";if(this.pending==="upgrade")return"升至 "+(e.level+1)+" 级 · 伤害 "+Ar(e)+" → "+Ar({...e,level:e.level+1})+" · 再点确认";if(this.pending&&this.pending in fe){const a=fe[this.pending];return a.name+" · "+a.desc+" · "+a.cost+" 金币 · 再点确认"}if((e==null?void 0:e.branch)!==void 0){const a=As[e.type][e.branch];return a.name+" · "+a.desc+(e.type==="barracks"?" · 点击圈内道路集结":"")}return(e==null?void 0:e.level)===3?fe[e.type].name+" 三级 · 选择进阶方向（各 "+bi+" 金币）"+(e.type==="barracks"?" · 点击圈内道路集结":""):(e==null?void 0:e.type)==="barracks"?"兵营 "+e.level+" 级 · 点击范围圈内的道路设置集结点":e?fe[e.type].name+" "+e.level+" 级 · 伤害 "+Ar(e)+" · 射程 "+kr(e).toFixed(1)+(" · 索敌 "+Dc[e.priority]):""}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $a="169",Tu=0,Uc=1,Au=2,gh=1,_h=2,Nn=3,ai=0,Ye=1,Ue=2,ri=0,$i=1,Nc=2,Fc=3,zc=4,Cu=5,vi=100,Ru=101,Pu=102,Lu=103,Iu=104,Du=200,Uu=201,Nu=202,Fu=203,Qo=204,ta=205,zu=206,Ou=207,Bu=208,ku=209,Hu=210,Vu=211,Gu=212,Wu=213,Xu=214,ea=0,na=1,ia=2,ns=3,sa=4,ra=5,oa=6,aa=7,Qa=0,qu=1,Yu=2,oi=0,ju=1,Zu=2,Ku=3,Ju=4,$u=5,Qu=6,tf=7,xh=300,is=301,ss=302,ca=303,la=304,Yr=306,ha=1e3,Si=1001,ua=1002,cn=1003,ef=1004,$s=1005,vn=1006,oo=1007,Ei=1008,Wn=1009,vh=1010,Mh=1011,Os=1012,tc=1013,Ti=1014,Bn=1015,qs=1016,ec=1017,nc=1018,rs=1020,yh=35902,bh=1021,Sh=1022,yn=1023,Eh=1024,wh=1025,Qi=1026,os=1027,Th=1028,ic=1029,Ah=1030,sc=1031,rc=1033,Cr=33776,Rr=33777,Pr=33778,Lr=33779,fa=35840,da=35841,pa=35842,ma=35843,ga=36196,_a=37492,xa=37496,va=37808,Ma=37809,ya=37810,ba=37811,Sa=37812,Ea=37813,wa=37814,Ta=37815,Aa=37816,Ca=37817,Ra=37818,Pa=37819,La=37820,Ia=37821,Ir=36492,Da=36494,Ua=36495,Ch=36283,Na=36284,Fa=36285,za=36286,nf=3200,sf=3201,oc=0,rf=1,si="",_n="srgb",li="srgb-linear",ac="display-p3",jr="display-p3-linear",Hr="linear",me="srgb",Vr="rec709",Gr="p3",Ui=7680,Oc=519,of=512,af=513,cf=514,Rh=515,lf=516,hf=517,uf=518,ff=519,Bc=35044,df=35048,kc="300 es",kn=2e3,Wr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hc=1234567;const Cs=Math.PI/180,Bs=180/Math.PI;function Pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function cc(i,t){return(i%t+t)%t}function pf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function mf(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function gf(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function _f(i,t=1){return t-Math.abs(cc(i,t*2)-t)}function xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yf(i,t){return i+Math.random()*(t-i)}function bf(i){return i*(.5-Math.random())}function Sf(i){i!==void 0&&(Hc=i);let t=Hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ef(i){return i*Cs}function wf(i){return i*Bs}function Tf(i){return(i&i-1)===0&&i!==0}function Af(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const rn={DEG2RAD:Cs,RAD2DEG:Bs,generateUUID:Pi,clamp:Ce,euclideanModulo:cc,mapLinear:pf,inverseLerp:mf,lerp:Rs,damp:gf,pingpong:_f,smoothstep:xf,smootherstep:vf,randInt:Mf,randFloat:yf,randFloatSpread:bf,seededRandom:Sf,degToRad:Ef,radToDeg:wf,isPowerOfTwo:Tf,ceilPowerOfTwo:Af,floorPowerOfTwo:Cf,setQuaternionFromProperEuler:Rf,normalize:He,denormalize:Zi};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,s,r,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],x=s[4],M=s[7],A=s[2],w=s[5],E=s[8];return r[0]=o*_+a*v+c*A,r[3]=o*p+a*x+c*w,r[6]=o*m+a*M+c*E,r[1]=l*_+h*v+u*A,r[4]=l*p+h*x+u*w,r[7]=l*m+h*M+u*E,r[2]=f*_+d*v+g*A,r[5]=f*p+d*x+g*w,r[8]=f*m+d*M+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ao.makeScale(t,e)),this}rotate(t){return this.premultiply(ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new $t;function Ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){const i=Xr("canvas");return i.style.display="block",i}const Vc={};function Dr(i){i in Vc||(Vc[i]=!0,console.warn(i))}function Lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function If(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Df(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Gc=new $t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wc=new $t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_s={[li]:{transfer:Hr,primaries:Vr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[_n]:{transfer:me,primaries:Vr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[jr]:{transfer:Hr,primaries:Gr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Wc),fromReference:i=>i.applyMatrix3(Gc)},[ac]:{transfer:me,primaries:Gr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Wc),fromReference:i=>i.applyMatrix3(Gc).convertLinearToSRGB()}},Uf=new Set([li,jr]),ce={enabled:!0,_workingColorSpace:li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Uf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=_s[t].toReference,s=_s[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return _s[i].primaries},getTransfer:function(i){return i===si?Hr:_s[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(_s[t].luminanceCoefficients)}};function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ni;class Nf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=Xr("canvas")),Ni.width=t.width,Ni.height=t.height;const n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ff=0;class Lh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lo(s[o].image)):r.push(lo(s[o]))}else r=lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zf=0;class Ge extends fs{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Si,s=Si,r=vn,o=Ei,a=yn,c=Wn,l=Ge.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Pi(),this.name="",this.source=new Lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=xh;Ge.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,M=(d+1)/2,A=(m+1)/2,w=(h+f)/4,E=(u+_)/4,L=(g+p)/4;return x>M&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=E/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=L/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Of extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Lh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Of{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ih extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bf extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ys{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let p=1-a;const m=c*f+l*d+h*g+u*_,v=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const A=Math.sqrt(x),w=Math.atan2(A,m*v);p=Math.sin(p*w)/A,a=Math.sin(a*w)/A}const M=a*v;if(c=c*p+f*M,l=l*p+d*M,h=h*p+g*M,u=u*p+_*M,p===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ho.copy(this).projectOnVector(t),this.sub(ho)}reflect(t){return this.sub(ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ho=new U,Xc=new Ys;class ds{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),tr.subVectors(this.max,xs),Fi.subVectors(t.a,xs),zi.subVectors(t.b,xs),Oi.subVectors(t.c,xs),Kn.subVectors(zi,Fi),Jn.subVectors(Oi,zi),ui.subVectors(Fi,Oi);let e=[0,-Kn.z,Kn.y,0,-Jn.z,Jn.y,0,-ui.z,ui.y,Kn.z,0,-Kn.x,Jn.z,0,-Jn.x,ui.z,0,-ui.x,-Kn.y,Kn.x,0,-Jn.y,Jn.x,0,-ui.y,ui.x,0];return!uo(e,Fi,zi,Oi,tr)||(e=[1,0,0,0,1,0,0,0,1],!uo(e,Fi,zi,Oi,tr))?!1:(er.crossVectors(Kn,Jn),e=[er.x,er.y,er.z],uo(e,Fi,zi,Oi,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Pn=[new U,new U,new U,new U,new U,new U,new U,new U],un=new U,Qs=new ds,Fi=new U,zi=new U,Oi=new U,Kn=new U,Jn=new U,ui=new U,xs=new U,tr=new U,er=new U,fi=new U;function uo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fi.fromArray(i,r);const a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),c=t.dot(fi),l=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const kf=new ds,vs=new U,fo=new U;class lc{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):kf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(fo)),this.expandByPoint(vs.copy(t.center).sub(fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new U,po=new U,nr=new U,$n=new U,mo=new U,ir=new U,go=new U;class Dh{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){po.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(po);const r=t.distanceTo(e)*.5,o=-this.direction.dot(nr),a=$n.dot(this.direction),c=-$n.dot(nr),l=$n.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(po).addScaledVector(nr,f),d}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);const n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){mo.subVectors(e,t),ir.subVectors(n,t),go.crossVectors(mo,ir);let o=this.direction.dot(go),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$n.subVectors(this.origin,t);const c=a*this.direction.dot(ir.crossVectors($n,ir));if(c<0)return null;const l=a*this.direction.dot(mo.cross($n));if(l<0||c+l>o)return null;const h=-a*$n.dot(go);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,p){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),o=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Vf)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Qn.crossVectors(n,Je),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Qn.crossVectors(n,Je)),Qn.normalize(),sr.crossVectors(Je,Qn),s[0]=Qn.x,s[4]=sr.x,s[8]=Je.x,s[1]=Qn.y,s[5]=sr.y,s[9]=Je.y,s[2]=Qn.z,s[6]=sr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],x=n[7],M=n[11],A=n[15],w=s[0],E=s[4],L=s[8],H=s[12],y=s[1],S=s[5],W=s[9],V=s[13],j=s[2],I=s[6],R=s[10],B=s[14],k=s[3],ht=s[7],q=s[11],J=s[15];return r[0]=o*w+a*y+c*j+l*k,r[4]=o*E+a*S+c*I+l*ht,r[8]=o*L+a*W+c*R+l*q,r[12]=o*H+a*V+c*B+l*J,r[1]=h*w+u*y+f*j+d*k,r[5]=h*E+u*S+f*I+d*ht,r[9]=h*L+u*W+f*R+d*q,r[13]=h*H+u*V+f*B+d*J,r[2]=g*w+_*y+p*j+m*k,r[6]=g*E+_*S+p*I+m*ht,r[10]=g*L+_*W+p*R+m*q,r[14]=g*H+_*V+p*B+m*J,r[3]=v*w+x*y+M*j+A*k,r[7]=v*E+x*S+M*I+A*ht,r[11]=v*L+x*W+M*R+A*q,r[15]=v*H+x*V+M*B+A*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=u*p*l-_*f*l+_*c*d-a*p*d-u*c*m+a*f*m,x=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,M=h*_*l-g*u*l+g*a*d-o*_*d-h*a*m+o*u*m,A=g*u*c-h*_*c-g*a*f+o*_*f+h*a*p-o*u*p,w=e*v+n*x+s*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=v*E,t[1]=(_*f*r-u*p*r-_*s*d+n*p*d+u*s*m-n*f*m)*E,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*E,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,t[4]=x*E,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*E,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*E,t[8]=M*E,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*m-e*u*m)*E,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*E,t[12]=A*E,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*p+e*u*p)*E,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*E,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,p=o*u,m=a*u,v=c*l,x=c*h,M=c*u,A=n.x,w=n.y,E=n.z;return s[0]=(1-(_+m))*A,s[1]=(d+M)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(g+x)*E,s[9]=(p-v)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Bi.set(s[0],s[1],s[2]).length();const o=Bi.set(s[4],s[5],s[6]).length(),a=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);const l=1/r,h=1/o,u=1/a;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=kn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===kn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h;let g,_;if(a===kn)g=(o+r)*u,_=-2*u;else if(a===Wr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bi=new U,fn=new _e,Hf=new U(0,0,0),Vf=new U(1,1,1),Qn=new U,sr=new U,Je=new U,qc=new _e,Yc=new Ys;class Sn{constructor(t=0,e=0,n=0,s=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gf=0;const jc=new U,ki=new Ys,In=new _e,rr=new U,Ms=new U,Wf=new U,Xf=new Ys,Zc=new U(1,0,0),Kc=new U(0,1,0),Jc=new U(0,0,1),$c={type:"added"},qf={type:"removed"},Hi={type:"childadded",child:null},_o={type:"childremoved",child:null};class Oe extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new U,e=new Sn,n=new Ys,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new $t}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Ms,rr,this.up):In.lookAt(rr,Ms,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(In),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qf),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Oe.DEFAULT_UP=new U(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new U,Dn=new U,xo=new U,Un=new U,Vi=new U,Gi=new U,Qc=new U,vo=new U,Mo=new U,yo=new U,bo=new Me,So=new Me,Eo=new Me;class on{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Dn.subVectors(n,e),xo.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(Dn),c=dn.dot(xo),l=Dn.dot(Dn),h=Dn.dot(xo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return bo.setScalar(0),So.setScalar(0),Eo.setScalar(0),bo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),Eo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bo,r.x),o.addScaledVector(So,r.y),o.addScaledVector(Eo,r.z),o}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Dn.subVectors(t,e),dn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),dn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return on.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Vi.subVectors(s,n),Gi.subVectors(r,n),vo.subVectors(t,n);const c=Vi.dot(vo),l=Gi.dot(vo);if(c<=0&&l<=0)return e.copy(n);Mo.subVectors(t,s);const h=Vi.dot(Mo),u=Gi.dot(Mo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Vi,o);yo.subVectors(t,r);const d=Vi.dot(yo),g=Gi.dot(yo);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Gi,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Qc.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Qc,a);const m=1/(p+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(Vi,o).addScaledVector(Gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},or={h:0,s:0,l:0};function wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=cc(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wo(o,r,t+1/3),this.g=wo(o,r,t),this.b=wo(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ce.fromWorkingColorSpace(ke.copy(this),t),Math.round(Ce(ke.r*255,0,255))*65536+Math.round(Ce(ke.g*255,0,255))*256+Math.round(Ce(ke.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,s=ke.g,r=ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=_n){ce.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,s=ke.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(or);const n=Rs(ti.h,or.h,e),s=Rs(ti.s,or.s,e),r=Rs(ti.l,or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Yt;Yt.NAMES=Uh;let Yf=0;class Li extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=$i,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=ta,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mn extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new U,ar=new ot;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}}class Nh extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fh extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jt extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let jf=0;const sn=new _e,To=new Oe,Wi=new U,$e=new ds,ys=new ds,Le=new U;class ge extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ph(t)?Fh:Nh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return To.lookAt(t),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors($e.min,ys.min),$e.expandByPoint(Le),Le.addVectors($e.max,ys.max),$e.expandByPoint(Le)):($e.expandByPoint(ys.min),$e.expandByPoint(ys.max))}$e.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(Wi.fromBufferAttribute(t,l),Le.add(Wi)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new U,c[L]=new U;const l=new U,h=new U,u=new U,f=new ot,d=new ot,g=new ot,_=new U,p=new U;function m(L,H,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,H),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,H),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),a[L].add(_),a[H].add(_),a[y].add(_),c[L].add(p),c[H].add(p),c[y].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,H=v.length;L<H;++L){const y=v[L],S=y.start,W=y.count;for(let V=S,j=S+W;V<j;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const x=new U,M=new U,A=new U,w=new U;function E(L){A.fromBufferAttribute(s,L),w.copy(A);const H=a[L];x.copy(H),x.sub(A.multiplyScalar(A.dot(H))).normalize(),M.crossVectors(w,H);const S=M.dot(c[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,S)}for(let L=0,H=v.length;L<H;++L){const y=v[L],S=y.start,W=y.count;for(let V=S,j=S+W;V<j;V+=3)E(t.getX(V+0)),E(t.getX(V+1)),E(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tl=new _e,di=new Dh,cr=new lc,el=new U,lr=new U,hr=new U,ur=new U,Ao=new U,fr=new U,nl=new U,dr=new U;class Qt extends Oe{constructor(t=new ge,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Ao.fromBufferAttribute(u,t),o?fr.addScaledVector(Ao,h):fr.addScaledVector(Ao.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(cr.containsPoint(di.origin)===!1&&(di.intersectSphere(cr,el)===null||di.origin.distanceToSquared(el)>(t.far-t.near)**2))&&(tl.copy(r).invert(),di.copy(t.ray).applyMatrix4(tl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,A=x;M<A;M+=3){const w=a.getX(M),E=a.getX(M+1),L=a.getX(M+2);s=pr(this,m,t,n,l,h,u,w,E,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const v=a.getX(p),x=a.getX(p+1),M=a.getX(p+2);s=pr(this,o,t,n,l,h,u,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,A=x;M<A;M+=3){const w=M,E=M+1,L=M+2;s=pr(this,m,t,n,l,h,u,w,E,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const v=p,x=p+1,M=p+2;s=pr(this,o,t,n,l,h,u,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Zf(i,t,e,n,s,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ai,a),c===null)return null;dr.copy(a),dr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(dr);return l<e.near||l>e.far?null:{distance:l,point:dr.clone(),object:i}}function pr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,lr),i.getVertexPosition(c,hr),i.getVertexPosition(l,ur);const h=Zf(i,t,e,n,lr,hr,ur,nl);if(h){const u=new U;on.getBarycoord(nl,lr,hr,ur,u),s&&(h.uv=on.getInterpolatedAttribute(s,a,c,l,u,new ot)),r&&(h.uv1=on.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=on.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};on.getNormal(lr,hr,ur,f.normal),h.face=f,h.barycoord=u}return h}class ps extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(_,p,m,v,x,M,A,w,E,L,H){const y=M/E,S=A/L,W=M/2,V=A/2,j=w/2,I=E+1,R=L+1;let B=0,k=0;const ht=new U;for(let q=0;q<R;q++){const J=q*S-V;for(let at=0;at<I;at++){const dt=at*y-W;ht[_]=dt*v,ht[p]=J*x,ht[m]=j,l.push(ht.x,ht.y,ht.z),ht[_]=0,ht[p]=0,ht[m]=w>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(at/E),u.push(1-q/L),B+=1}}for(let q=0;q<L;q++)for(let J=0;J<E;J++){const at=f+J+I*q,dt=f+J+I*(q+1),X=f+(J+1)+I*(q+1),Q=f+(J+1)+I*q;c.push(at,dt,Q),c.push(dt,X,Q),k+=6}a.addGroup(d,k,H),d+=k,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=as(i[e]);for(const s in n)t[s]=n[s]}return t}function Kf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Jf={clone:as,merge:Ve};var $f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Oh extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new U,il=new ot,sl=new ot;class xn extends Oh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,il,sl),e.subVectors(sl,il)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,qi=1;class td extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(Xi,qi,t,e);s.layers=this.layers,this.add(s);const r=new xn(Xi,qi,t,e);r.layers=this.layers,this.add(r);const o=new xn(Xi,qi,t,e);o.layers=this.layers,this.add(o);const a=new xn(Xi,qi,t,e);a.layers=this.layers,this.add(a);const c=new xn(Xi,qi,t,e);c.layers=this.layers,this.add(c);const l=new xn(Xi,qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bh extends Ge{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:is,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ed extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ri});r.uniforms.tEquirect.value=e;const o=new Qt(s,r),a=e.minFilter;return e.minFilter===Ei&&(e.minFilter=vn),new td(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Co=new U,nd=new U,id=new $t;class zn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Co.subVectors(n,e).cross(nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||id.getNormalMatrix(t),s=this.coplanarPoint(Co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new lc,mr=new U;class uc{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],p=s[11],m=s[12],v=s[13],x=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,p-d,M-m).normalize(),n[1].setComponents(c+r,f+l,p+d,M+m).normalize(),n[2].setComponents(c+o,f+h,p+g,M+v).normalize(),n[3].setComponents(c-o,f-h,p-g,M-v).normalize(),n[4].setComponents(c-a,f-u,p-_,M-x).normalize(),e===kn)n[5].setComponents(c+a,f+u,p+_,M+x).normalize();else if(e===Wr)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(mr.x=s.normal.x>0?t.max.x:t.min.x,mr.y=s.normal.y>0?t.max.y:t.min.y,mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function kh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Ci extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const v=m*f-o;for(let x=0;x<l;x++){const M=x*u-r;g.push(M,-v,0),_.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const x=v+l*m,M=v+l*(m+1),A=v+1+l*(m+1),w=v+1+l*m;d.push(x,M,w),d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.width,t.height,t.widthSegments,t.heightSegments)}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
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
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cd=`#define PI 3.141592653589793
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
} // validated`,Rd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,$d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`struct PhysicalMaterial {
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`uniform float scale;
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
}`,_p=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,yp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,Ep=`#define NORMAL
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
}`,wp=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Pp=`#define TOON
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
}`,Lp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:rd,alphahash_pars_fragment:od,alphamap_fragment:ad,alphamap_pars_fragment:cd,alphatest_fragment:ld,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:fd,batching_pars_vertex:dd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:_d,iridescence_fragment:xd,bumpmap_pars_fragment:vd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Sd,color_fragment:Ed,color_pars_fragment:wd,color_pars_vertex:Td,color_vertex:Ad,common:Cd,cube_uv_reflection_fragment:Rd,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Ld,displacementmap_vertex:Id,emissivemap_fragment:Dd,emissivemap_pars_fragment:Ud,colorspace_fragment:Nd,colorspace_pars_fragment:Fd,envmap_fragment:zd,envmap_common_pars_fragment:Od,envmap_pars_fragment:Bd,envmap_pars_vertex:kd,envmap_physical_pars_fragment:Jd,envmap_vertex:Hd,fog_vertex:Vd,fog_pars_vertex:Gd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Yd,lights_lambert_fragment:jd,lights_lambert_pars_fragment:Zd,lights_pars_begin:Kd,lights_toon_fragment:$d,lights_toon_pars_fragment:Qd,lights_phong_fragment:t0,lights_phong_pars_fragment:e0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:o0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:f0,map_particle_fragment:d0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:_0,morphcolor_vertex:x0,morphnormal_vertex:v0,morphtarget_pars_vertex:M0,morphtarget_vertex:y0,normal_fragment_begin:b0,normal_fragment_maps:S0,normal_pars_fragment:E0,normal_pars_vertex:w0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:L0,opaque_fragment:I0,packing:D0,premultiplied_alpha_fragment:U0,project_vertex:N0,dithering_fragment:F0,dithering_pars_fragment:z0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:H0,shadowmap_vertex:V0,shadowmask_pars_fragment:G0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:Y0,specularmap_fragment:j0,specularmap_pars_fragment:Z0,tonemapping_fragment:K0,tonemapping_pars_fragment:J0,transmission_fragment:$0,transmission_pars_fragment:Q0,uv_pars_fragment:tp,uv_pars_vertex:ep,uv_vertex:np,worldpos_vertex:ip,background_vert:sp,background_frag:rp,backgroundCube_vert:op,backgroundCube_frag:ap,cube_vert:cp,cube_frag:lp,depth_vert:hp,depth_frag:up,distanceRGBA_vert:fp,distanceRGBA_frag:dp,equirect_vert:pp,equirect_frag:mp,linedashed_vert:gp,linedashed_frag:_p,meshbasic_vert:xp,meshbasic_frag:vp,meshlambert_vert:Mp,meshlambert_frag:yp,meshmatcap_vert:bp,meshmatcap_frag:Sp,meshnormal_vert:Ep,meshnormal_frag:wp,meshphong_vert:Tp,meshphong_frag:Ap,meshphysical_vert:Cp,meshphysical_frag:Rp,meshtoon_vert:Pp,meshtoon_frag:Lp,points_vert:Ip,points_frag:Dp,shadow_vert:Up,shadow_frag:Np,sprite_vert:Fp,sprite_frag:zp},Mt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},wn={basic:{uniforms:Ve([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ve([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ve([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ve([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ve([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ve([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ve([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ve([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ve([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ve([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ve([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ve([Mt.common,Mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ve([Mt.lights,Mt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};wn.physical={uniforms:Ve([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const gr={r:0,b:0,g:0},mi=new Sn,Op=new _e;function Bp(i,t,e,n,s,r,o){const a=new Yt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const M=g(v);M===null?m(a,c):M&&M.isColor&&(m(M,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===Yr)?(h===void 0&&(h=new Qt(new ps(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:as(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(x.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(mi)),h.material.toneMapped=ce.getTransfer(M.colorSpace)!==me,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Qt(new Ci(2,2),new Xn({name:"BackgroundMaterial",uniforms:as(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ce.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(gr,zh(i)),n.buffers.color.setClear(gr.r,gr.g,gr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:p}}function kp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,S,W,V,j){let I=!1;const R=u(V,W,S);r!==R&&(r=R,l(r.object)),I=d(y,V,W,j),I&&g(y,V,W,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,M(y,S,W,V),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,S,W){const V=W.wireframe===!0;let j=n[y.id];j===void 0&&(j={},n[y.id]=j);let I=j[S.id];I===void 0&&(I={},j[S.id]=I);let R=I[V];return R===void 0&&(R=f(c()),I[V]=R),R}function f(y){const S=[],W=[],V=[];for(let j=0;j<e;j++)S[j]=0,W[j]=0,V[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:W,attributeDivisors:V,object:y,attributes:{},index:null}}function d(y,S,W,V){const j=r.attributes,I=S.attributes;let R=0;const B=W.getAttributes();for(const k in B)if(B[k].location>=0){const q=j[k];let J=I[k];if(J===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;R++}return r.attributesNum!==R||r.index!==V}function g(y,S,W,V){const j={},I=S.attributes;let R=0;const B=W.getAttributes();for(const k in B)if(B[k].location>=0){let q=I[k];q===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));const J={};J.attribute=q,q&&q.data&&(J.data=q.data),j[k]=J,R++}r.attributes=j,r.attributesNum=R,r.index=V}function _(){const y=r.newAttributes;for(let S=0,W=y.length;S<W;S++)y[S]=0}function p(y){m(y,0)}function m(y,S){const W=r.newAttributes,V=r.enabledAttributes,j=r.attributeDivisors;W[y]=1,V[y]===0&&(i.enableVertexAttribArray(y),V[y]=1),j[y]!==S&&(i.vertexAttribDivisor(y,S),j[y]=S)}function v(){const y=r.newAttributes,S=r.enabledAttributes;for(let W=0,V=S.length;W<V;W++)S[W]!==y[W]&&(i.disableVertexAttribArray(W),S[W]=0)}function x(y,S,W,V,j,I,R){R===!0?i.vertexAttribIPointer(y,S,W,j,I):i.vertexAttribPointer(y,S,W,V,j,I)}function M(y,S,W,V){_();const j=V.attributes,I=W.getAttributes(),R=S.defaultAttributeValues;for(const B in I){const k=I[B];if(k.location>=0){let ht=j[B];if(ht===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ht!==void 0){const q=ht.normalized,J=ht.itemSize,at=t.get(ht);if(at===void 0)continue;const dt=at.buffer,X=at.type,Q=at.bytesPerElement,ut=X===i.INT||X===i.UNSIGNED_INT||ht.gpuType===tc;if(ht.isInterleavedBufferAttribute){const ct=ht.data,yt=ct.stride,Rt=ht.offset;if(ct.isInstancedInterleavedBuffer){for(let xt=0;xt<k.locationSize;xt++)m(k.location+xt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let xt=0;xt<k.locationSize;xt++)p(k.location+xt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let xt=0;xt<k.locationSize;xt++)x(k.location+xt,J/k.locationSize,X,q,yt*Q,(Rt+J/k.locationSize*xt)*Q,ut)}else{if(ht.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)m(k.location+ct,ht.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ct=0;ct<k.locationSize;ct++)p(k.location+ct);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let ct=0;ct<k.locationSize;ct++)x(k.location+ct,J/k.locationSize,X,q,J*Q,J/k.locationSize*ct*Q,ut)}}else if(R!==void 0){const q=R[B];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(k.location,q);break;case 3:i.vertexAttrib3fv(k.location,q);break;case 4:i.vertexAttrib4fv(k.location,q);break;default:i.vertexAttrib1fv(k.location,q)}}}}v()}function A(){L();for(const y in n){const S=n[y];for(const W in S){const V=S[W];for(const j in V)h(V[j].object),delete V[j];delete S[W]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const S=n[y.id];for(const W in S){const V=S[W];for(const j in V)h(V[j].object),delete V[j];delete S[W]}delete n[y.id]}function E(y){for(const S in n){const W=n[S];if(W[y.id]===void 0)continue;const V=W[y.id];for(const j in V)h(V[j].object),delete V[j];delete W[y.id]}}function L(){H(),o=!0,r!==s&&(r=s,l(r.object))}function H(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:H,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Hp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<f.length;_++)e.update(g,n,f[_])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Vp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==yn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const L=E===qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Wn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Bn&&!L)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:A,maxSamples:w}}function Gp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new zn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const v=r?0:n,x=v*4;let M=m.clippingState||null;c.value=M,M=h(g,f,x,d);for(let A=0;A!==x;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=d;x!==_;++x,M+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Wp(i){let t=new WeakMap;function e(o,a){return a===ca?o.mapping=is:a===la&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ca||a===la)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ed(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ps extends Oh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ki=4,rl=[.125,.215,.35,.446,.526,.582],Mi=20,Ro=new Ps,ol=new Yt;let Po=null,Lo=0,Io=0,Do=!1;const _i=(1+Math.sqrt(5))/2,Yi=1/_i,al=[new U(-_i,Yi,0),new U(_i,Yi,0),new U(-Yi,0,_i),new U(Yi,0,_i),new U(0,_i,-Yi),new U(0,_i,Yi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class cl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Po,Lo,Io),this._renderer.xr.enabled=Do,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:qs,format:yn,colorSpace:li,depthBuffer:!1},s=ll(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ll(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(r)),this._blurMaterial=qp(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Ro)}_sceneToCubeUV(t,e,n,s){const a=new xn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ol),h.toneMapping=oi,h.autoClear=!1;const d=new Mn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new Qt(new ps,d);let _=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,_=!0):(d.color.copy(ol),_=!0);for(let m=0;m<6;m++){const v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const x=this._cubeSize;_r(s,v*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;_r(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ro)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=al[(s-r-1)%al.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Mi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Mi;p>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mi}`);const m=[];let v=0;for(let E=0;E<Mi;++E){const L=E/_,H=Math.exp(-L*L/2);m.push(H),E===0?v+=H:E<p&&(v+=2*H)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const M=this._sizeLods[s],A=3*M*(s>x-Ki?s-x+Ki:0),w=4*(this._cubeSize-M);_r(e,A,w,3*M,2*M),c.setRenderTarget(e),c.render(u,Ro)}}function Xp(i){const t=[],e=[],n=[];let s=i;const r=i-Ki+1+rl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ki?c=rl[o-i+Ki-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*d),x=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let w=0;w<d;w++){const E=w%3*2/3-1,L=w>2?0:-1,H=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];v.set(H,_*g*w),x.set(f,p*g*w);const y=[w,w,w,w,w,w];M.set(y,m*g*w)}const A=new ge;A.setAttribute("position",new tn(v,_)),A.setAttribute("uv",new tn(x,p)),A.setAttribute("faceIndex",new tn(M,m)),t.push(A),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ll(i,t,e){const n=new Ai(i,t,e);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function qp(i,t,e){const n=new Float32Array(Mi),s=new U(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function hl(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ul(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}function Yp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ca||c===la,h=c===is||c===ss;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new cl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new cl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zp(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const _=d[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const v=d.array;_=d.version;for(let x=0,M=v.length;x<M;x+=3){const A=v[x+0],w=v[x+1],E=v[x+2];f.push(A,w,w,E,E,A)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const A=x+0,w=x+1,E=x+2;f.push(A,w,w,E,E,A)}}else return;const p=new(Ph(f)?Fh:Nh)(f,1);p.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Kp(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v];for(let v=0;v<_.length;v++)e.update(m,n,_[v])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $p(i,t,e){const n=new WeakMap,s=new Me;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let A=a.attributes.position.count*M,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*w*4*u),L=new Ih(E,A,w,u);L.type=Bn,L.needsUpdate=!0;const H=M*4;for(let S=0;S<u;S++){const W=m[S],V=v[S],j=x[S],I=A*w*4*S;for(let R=0;R<W.count;R++){const B=R*H;g===!0&&(s.fromBufferAttribute(W,R),E[I+B+0]=s.x,E[I+B+1]=s.y,E[I+B+2]=s.z,E[I+B+3]=0),_===!0&&(s.fromBufferAttribute(V,R),E[I+B+4]=s.x,E[I+B+5]=s.y,E[I+B+6]=s.z,E[I+B+7]=0),p===!0&&(s.fromBufferAttribute(j,R),E[I+B+8]=s.x,E[I+B+9]=s.y,E[I+B+10]=s.z,E[I+B+11]=j.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new ot(A,w)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qp(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Hh extends Ge{constructor(t,e,n,s,r,o,a,c,l,h=Qi){if(h!==Qi&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qi&&(n=Ti),n===void 0&&h===os&&(n=rs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Vh=new Ge,fl=new Hh(1,1),Gh=new Ih,Wh=new Bf,Xh=new Bh,dl=[],pl=[],ml=new Float32Array(16),gl=new Float32Array(9),_l=new Float32Array(4);function ms(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dl[s];if(r===void 0&&(r=new Float32Array(s),dl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zr(i,t){let e=pl[t];e===void 0&&(e=new Int32Array(t),pl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function sm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;_l.set(n),i.uniformMatrix2fv(this.addr,!1,_l),Pe(e,n)}}function rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;gl.set(n),i.uniformMatrix3fv(this.addr,!1,gl),Pe(e,n)}}function om(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;ml.set(n),i.uniformMatrix4fv(this.addr,!1,ml),Pe(e,n)}}function am(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fl.compareFunction=Rh,r=fl):r=Vh,e.setTexture2D(t||r,s)}function gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wh,s)}function _m(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xh,s)}function xm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gh,s)}function vm(i){switch(i){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return om;case 5124:case 35670:return am;case 35667:case 35671:return cm;case 35668:case 35672:return lm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return fm;case 36295:return dm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return xm}}function Mm(i,t){i.uniform1fv(this.addr,t)}function ym(i,t){const e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function bm(i,t){const e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function Sm(i,t){const e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function Em(i,t){const e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wm(i,t){const e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tm(i,t){const e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Am(i,t){i.uniform1iv(this.addr,t)}function Cm(i,t){i.uniform2iv(this.addr,t)}function Rm(i,t){i.uniform3iv(this.addr,t)}function Pm(i,t){i.uniform4iv(this.addr,t)}function Lm(i,t){i.uniform1uiv(this.addr,t)}function Im(i,t){i.uniform2uiv(this.addr,t)}function Dm(i,t){i.uniform3uiv(this.addr,t)}function Um(i,t){i.uniform4uiv(this.addr,t)}function Nm(i,t,e){const n=this.cache,s=t.length,r=Zr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vh,r[o])}function Fm(i,t,e){const n=this.cache,s=t.length,r=Zr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wh,r[o])}function zm(i,t,e){const n=this.cache,s=t.length,r=Zr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xh,r[o])}function Om(i,t,e){const n=this.cache,s=t.length,r=Zr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gh,r[o])}function Bm(i){switch(i){case 5126:return Mm;case 35664:return ym;case 35665:return bm;case 35666:return Sm;case 35674:return Em;case 35675:return wm;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Cm;case 35668:case 35672:return Rm;case 35669:case 35673:return Pm;case 5125:return Lm;case 36294:return Im;case 36295:return Dm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Om}}class km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}}class Hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bm(e.type)}}class Vm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function xl(i,t){i.seq.push(t),i.map[t.id]=t}function Gm(i,t,e){const n=i.name,s=n.length;for(Uo.lastIndex=0;;){const r=Uo.exec(n),o=Uo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xl(e,l===void 0?new km(a,i,t):new Hm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Vm(a),xl(e,u)),e=u}}}class Ur{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Gm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function vl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Wm=37297;let Xm=0;function qm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Ym(i){const t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(i);let n;switch(t===e?n="":t===Gr&&e===Vr?n="LinearDisplayP3ToLinearSRGB":t===Vr&&e===Gr&&(n="LinearSRGBToLinearDisplayP3"),i){case li:case jr:return[n,"LinearTransferOETF"];case _n:case ac:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ml(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+qm(i.getShaderSource(t),o)}else return s}function jm(i,t){const e=Ym(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Zm(i,t){let e;switch(t){case ju:e="Linear";break;case Zu:e="Reinhard";break;case Ku:e="Cineon";break;case Ju:e="ACESFilmic";break;case Qu:e="AgX";break;case tf:e="Neutral";break;case $u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new U;function Km(){ce.getLuminanceCoefficients(xr);const i=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function $m(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Es(i){return i!==""}function yl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oa(i){return i.replace(t1,n1)}const e1=new Map;function n1(i,t){let e=Jt[t];if(e===void 0){const n=e1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oa(e)}const i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sl(i){return i.replace(i1,s1)}function s1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function El(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function r1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function o1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ss:t="ENVMAP_MODE_REFRACTION";break}return t}function c1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qa:t="ENVMAP_BLENDING_MULTIPLY";break;case qu:t="ENVMAP_BLENDING_MIX";break;case Yu:t="ENVMAP_BLENDING_ADD";break}return t}function l1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function h1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=r1(e),l=o1(e),h=a1(e),u=c1(e),f=l1(e),d=Jm(e),g=$m(r),_=s.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`)):(p=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),m=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==oi?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),Km(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=Oa(o),o=yl(o,e),o=bl(o,e),a=Oa(a),a=yl(a,e),a=bl(a,e),o=Sl(o),a=Sl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=v+p+o,M=v+m+a,A=vl(s,s.VERTEX_SHADER,x),w=vl(s,s.FRAGMENT_SHADER,M);s.attachShader(_,A),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(S){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(_).trim(),V=s.getShaderInfoLog(A).trim(),j=s.getShaderInfoLog(w).trim();let I=!0,R=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,w);else{const B=Ml(s,A,"vertex"),k=Ml(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+W+`
`+B+`
`+k)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||j==="")&&(R=!1);R&&(S.diagnostics={runnable:I,programLog:W,vertexShader:{log:V,prefix:p},fragmentShader:{log:j,prefix:m}})}s.deleteShader(A),s.deleteShader(w),L=new Ur(s,_),H=Qm(s,_)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let H;this.getAttributes=function(){return H===void 0&&E(this),H};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Wm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}let u1=0;class f1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new d1(t),e.set(t,n)),n}}class d1{constructor(t){this.id=u1++,this.code=t,this.usedTimes=0}}function p1(i,t,e,n,s,r,o){const a=new hc,c=new f1,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,W,V,j){const I=V.fog,R=j.geometry,B=y.isMeshStandardMaterial?V.environment:null,k=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),ht=k&&k.mapping===Yr?k.image.height:null,q=_[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,at=J!==void 0?J.length:0;let dt=0;R.morphAttributes.position!==void 0&&(dt=1),R.morphAttributes.normal!==void 0&&(dt=2),R.morphAttributes.color!==void 0&&(dt=3);let X,Q,ut,ct;if(q){const qe=wn[q];X=qe.vertexShader,Q=qe.fragmentShader}else X=y.vertexShader,Q=y.fragmentShader,c.update(y),ut=c.getVertexShaderID(y),ct=c.getFragmentShaderID(y);const yt=i.getRenderTarget(),Rt=j.isInstancedMesh===!0,xt=j.isBatchedMesh===!0,Vt=!!y.map,tt=!!y.matcap,P=!!k,gt=!!y.aoMap,mt=!!y.lightMap,lt=!!y.bumpMap,_t=!!y.normalMap,Bt=!!y.displacementMap,Et=!!y.emissiveMap,C=!!y.metalnessMap,b=!!y.roughnessMap,G=y.anisotropy>0,et=y.clearcoat>0,it=y.dispersion>0,nt=y.iridescence>0,Ft=y.sheen>0,vt=y.transmission>0,At=G&&!!y.anisotropyMap,ee=et&&!!y.clearcoatMap,ft=et&&!!y.clearcoatNormalMap,Ct=et&&!!y.clearcoatRoughnessMap,Xt=nt&&!!y.iridescenceMap,qt=nt&&!!y.iridescenceThicknessMap,Lt=Ft&&!!y.sheenColorMap,ne=Ft&&!!y.sheenRoughnessMap,Zt=!!y.specularMap,de=!!y.specularColorMap,N=!!y.specularIntensityMap,wt=vt&&!!y.transmissionMap,$=vt&&!!y.thicknessMap,st=!!y.gradientMap,bt=!!y.alphaMap,Tt=y.alphaTest>0,ie=!!y.alphaHash,Ee=!!y.extensions;let Xe=oi;y.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const se={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:Q,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:xt,batchingColor:xt&&j._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&j.instanceColor!==null,instancingMorph:Rt&&j.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:li,alphaToCoverage:!!y.alphaToCoverage,map:Vt,matcap:tt,envMap:P,envMapMode:P&&k.mapping,envMapCubeUVHeight:ht,aoMap:gt,lightMap:mt,bumpMap:lt,normalMap:_t,displacementMap:d&&Bt,emissiveMap:Et,normalMapObjectSpace:_t&&y.normalMapType===rf,normalMapTangentSpace:_t&&y.normalMapType===oc,metalnessMap:C,roughnessMap:b,anisotropy:G,anisotropyMap:At,clearcoat:et,clearcoatMap:ee,clearcoatNormalMap:ft,clearcoatRoughnessMap:Ct,dispersion:it,iridescence:nt,iridescenceMap:Xt,iridescenceThicknessMap:qt,sheen:Ft,sheenColorMap:Lt,sheenRoughnessMap:ne,specularMap:Zt,specularColorMap:de,specularIntensityMap:N,transmission:vt,transmissionMap:wt,thicknessMap:$,gradientMap:st,opaque:y.transparent===!1&&y.blending===$i&&y.alphaToCoverage===!1,alphaMap:bt,alphaTest:Tt,alphaHash:ie,combine:y.combine,mapUv:Vt&&p(y.map.channel),aoMapUv:gt&&p(y.aoMap.channel),lightMapUv:mt&&p(y.lightMap.channel),bumpMapUv:lt&&p(y.bumpMap.channel),normalMapUv:_t&&p(y.normalMap.channel),displacementMapUv:Bt&&p(y.displacementMap.channel),emissiveMapUv:Et&&p(y.emissiveMap.channel),metalnessMapUv:C&&p(y.metalnessMap.channel),roughnessMapUv:b&&p(y.roughnessMap.channel),anisotropyMapUv:At&&p(y.anisotropyMap.channel),clearcoatMapUv:ee&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:ft&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(y.sheenRoughnessMap.channel),specularMapUv:Zt&&p(y.specularMap.channel),specularColorMapUv:de&&p(y.specularColorMap.channel),specularIntensityMapUv:N&&p(y.specularIntensityMap.channel),transmissionMapUv:wt&&p(y.transmissionMap.channel),thicknessMapUv:$&&p(y.thicknessMap.channel),alphaMapUv:bt&&p(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(_t||G),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!R.attributes.uv&&(Vt||bt),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:j.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:dt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Vt&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ue,flipSided:y.side===Ye,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function v(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const W in y.defines)S.push(W),S.push(y.defines[W]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),y.push(a.mask)}function A(y){const S=_[y.type];let W;if(S){const V=wn[S];W=Jf.clone(V.uniforms)}else W=y.uniforms;return W}function w(y,S){let W;for(let V=0,j=h.length;V<j;V++){const I=h[V];if(I.cacheKey===S){W=I,++W.usedTimes;break}}return W===void 0&&(W=new h1(i,S,y,r),h.push(W)),W}function E(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function L(y){c.remove(y)}function H(){c.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:A,acquireProgram:w,releaseProgram:E,releaseShaderCache:L,programs:h,dispose:H}}function m1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,f,d,g,_,p){const m=o(u,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,g,_,p){const m=o(u,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||g1),n.length>1&&n.sort(f||wl),s.length>1&&s.sort(f||wl)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function _1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Tl,i.set(n,[o])):s>=r.length?(o=new Tl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function x1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function v1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let M1=0;function y1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b1(i){const t=new x1,e=v1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new _e,o=new _e;function a(l){let h=0,u=0,f=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,v=0,x=0,M=0,A=0,w=0,E=0;l.sort(y1);for(let H=0,y=l.length;H<y;H++){const S=l[H],W=S.color,V=S.intensity,j=S.distance,I=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=W.r*V,u+=W.g*V,f+=W.b*V;else if(S.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(S.sh.coefficients[R],V);E++}else if(S.isDirectionalLight){const R=t.get(S);if(R.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const B=S.shadow,k=e.get(S);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=S.shadow.matrix,v++}n.directional[d]=R,d++}else if(S.isSpotLight){const R=t.get(S);R.position.setFromMatrixPosition(S.matrixWorld),R.color.copy(W).multiplyScalar(V),R.distance=j,R.coneCos=Math.cos(S.angle),R.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),R.decay=S.decay,n.spot[_]=R;const B=S.shadow;if(S.map&&(n.spotLightMap[A]=S.map,A++,B.updateMatrices(S),S.castShadow&&w++),n.spotLightMatrix[_]=B.matrix,S.castShadow){const k=e.get(S);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=I,M++}_++}else if(S.isRectAreaLight){const R=t.get(S);R.color.copy(W).multiplyScalar(V),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=R,p++}else if(S.isPointLight){const R=t.get(S);if(R.color.copy(S.color).multiplyScalar(S.intensity),R.distance=S.distance,R.decay=S.decay,S.castShadow){const B=S.shadow,k=e.get(S);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=S.shadow.matrix,x++}n.point[g]=R,g++}else if(S.isHemisphereLight){const R=t.get(S);R.skyColor.copy(S.color).multiplyScalar(V),R.groundColor.copy(S.groundColor).multiplyScalar(V),n.hemi[m]=R,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==v||L.numPointShadows!==x||L.numSpotShadows!==M||L.numSpotMaps!==A||L.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=v,L.numPointShadows=x,L.numSpotShadows=M,L.numSpotMaps=A,L.numLightProbes=E,n.version=M1++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const x=l[m];if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(x.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function Al(i){const t=new b1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function S1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Al(i),t.set(s,[a])):r>=o.length?(a=new Al(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class E1 extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class w1 extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A1=`uniform sampler2D shadow_pass;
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
}`;function C1(i,t,e){let n=new uc;const s=new ot,r=new ot,o=new Me,a=new E1({depthPacking:sf}),c=new w1,l={},h=e.maxTextureSize,u={[ai]:Ye,[Ye]:ai,[Ue]:Ue},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:T1,fragmentShader:A1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Qt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let m=this.type;this.render=function(w,E,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const H=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ri),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const V=m!==Nn&&this.type===Nn,j=m===Nn&&this.type!==Nn;for(let I=0,R=w.length;I<R;I++){const B=w[I],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const ht=k.getFrameExtents();if(s.multiply(ht),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,k.mapSize.y=r.y)),k.map===null||V===!0||j===!0){const J=this.type!==Nn?{minFilter:cn,magFilter:cn}:{};k.map!==null&&k.map.dispose(),k.map=new Ai(s.x,s.y,J),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const q=k.getViewportCount();for(let J=0;J<q;J++){const at=k.getViewport(J);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),W.viewport(o),k.updateMatrices(B,J),n=k.getFrustum(),M(E,L,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===Nn&&v(k,L),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(H,y,S)};function v(w,E){const L=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ai(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,L,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,L,d,_,null)}function x(w,E,L,H){let y=null;const S=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)y=S;else if(y=L.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const W=y.uuid,V=E.uuid;let j=l[W];j===void 0&&(j={},l[W]=j);let I=j[V];I===void 0&&(I=y.clone(),j[V]=I,E.addEventListener("dispose",A)),y=I}if(y.visible=E.visible,y.wireframe=E.wireframe,H===Nn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const W=i.properties.get(y);W.light=L}return y}function M(w,E,L,H,y){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Nn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const V=t.update(w),j=w.material;if(Array.isArray(j)){const I=V.groups;for(let R=0,B=I.length;R<B;R++){const k=I[R],ht=j[k.materialIndex];if(ht&&ht.visible){const q=x(w,ht,H,y);w.onBeforeShadow(i,w,E,L,V,q,k),i.renderBufferDirect(L,null,V,q,w,k),w.onAfterShadow(i,w,E,L,V,q,k)}}}else if(j.visible){const I=x(w,j,H,y);w.onBeforeShadow(i,w,E,L,V,I,null),i.renderBufferDirect(L,null,V,I,w,null),w.onAfterShadow(i,w,E,L,V,I,null)}}const W=w.children;for(let V=0,j=W.length;V<j;V++)M(W[V],E,L,H,y)}function A(w){w.target.removeEventListener("dispose",A);for(const L in l){const H=l[L],y=w.target.uuid;y in H&&(H[y].dispose(),delete H[y])}}}const R1={[ea]:na,[ia]:oa,[sa]:aa,[ns]:ra,[na]:ea,[oa]:ia,[aa]:sa,[ra]:ns};function P1(i){function t(){let N=!1;const wt=new Me;let $=null;const st=new Me(0,0,0,0);return{setMask:function(bt){$!==bt&&!N&&(i.colorMask(bt,bt,bt,bt),$=bt)},setLocked:function(bt){N=bt},setClear:function(bt,Tt,ie,Ee,Xe){Xe===!0&&(bt*=Ee,Tt*=Ee,ie*=Ee),wt.set(bt,Tt,ie,Ee),st.equals(wt)===!1&&(i.clearColor(bt,Tt,ie,Ee),st.copy(wt))},reset:function(){N=!1,$=null,st.set(-1,0,0,0)}}}function e(){let N=!1,wt=!1,$=null,st=null,bt=null;return{setReversed:function(Tt){wt=Tt},setTest:function(Tt){Tt?ut(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Tt){$!==Tt&&!N&&(i.depthMask(Tt),$=Tt)},setFunc:function(Tt){if(wt&&(Tt=R1[Tt]),st!==Tt){switch(Tt){case ea:i.depthFunc(i.NEVER);break;case na:i.depthFunc(i.ALWAYS);break;case ia:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case sa:i.depthFunc(i.EQUAL);break;case ra:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){bt!==Tt&&(i.clearDepth(Tt),bt=Tt)},reset:function(){N=!1,$=null,st=null,bt=null}}}function n(){let N=!1,wt=null,$=null,st=null,bt=null,Tt=null,ie=null,Ee=null,Xe=null;return{setTest:function(se){N||(se?ut(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(se){wt!==se&&!N&&(i.stencilMask(se),wt=se)},setFunc:function(se,qe,Rn){($!==se||st!==qe||bt!==Rn)&&(i.stencilFunc(se,qe,Rn),$=se,st=qe,bt=Rn)},setOp:function(se,qe,Rn){(Tt!==se||ie!==qe||Ee!==Rn)&&(i.stencilOp(se,qe,Rn),Tt=se,ie=qe,Ee=Rn)},setLocked:function(se){N=se},setClear:function(se){Xe!==se&&(i.clearStencil(se),Xe=se)},reset:function(){N=!1,wt=null,$=null,st=null,bt=null,Tt=null,ie=null,Ee=null,Xe=null}}}const s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,p=null,m=null,v=null,x=null,M=null,A=null,w=new Yt(0,0,0),E=0,L=!1,H=null,y=null,S=null,W=null,V=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,R=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(B)[1]),I=R>=1):B.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),I=R>=2);let k=null,ht={};const q=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),at=new Me().fromArray(q),dt=new Me().fromArray(J);function X(N,wt,$,st){const bt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(N,Tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<$;ie++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(wt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Tt}const Q={};Q[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),r.setFunc(ns),mt(!1),lt(Uc),ut(i.CULL_FACE),P(ri);function ut(N){l[N]!==!0&&(i.enable(N),l[N]=!0)}function ct(N){l[N]!==!1&&(i.disable(N),l[N]=!1)}function yt(N,wt){return h[N]!==wt?(i.bindFramebuffer(N,wt),h[N]=wt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=wt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function Rt(N,wt){let $=f,st=!1;if(N){$=u.get(wt),$===void 0&&($=[],u.set(wt,$));const bt=N.textures;if($.length!==bt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,ie=bt.length;Tt<ie;Tt++)$[Tt]=i.COLOR_ATTACHMENT0+Tt;$.length=bt.length,st=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,st=!0);st&&i.drawBuffers($)}function xt(N){return d!==N?(i.useProgram(N),d=N,!0):!1}const Vt={[vi]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};Vt[Lu]=i.MIN,Vt[Iu]=i.MAX;const tt={[Du]:i.ZERO,[Uu]:i.ONE,[Nu]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[Hu]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[ta]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Gu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,wt,$,st,bt,Tt,ie,Ee,Xe,se){if(N===ri){g===!0&&(ct(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),N!==Cu){if(N!==_||se!==L){if((p!==vi||x!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,x=vi),se)switch(N){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}m=null,v=null,M=null,A=null,w.set(0,0,0),E=0,_=N,L=se}return}bt=bt||wt,Tt=Tt||$,ie=ie||st,(wt!==p||bt!==x)&&(i.blendEquationSeparate(Vt[wt],Vt[bt]),p=wt,x=bt),($!==m||st!==v||Tt!==M||ie!==A)&&(i.blendFuncSeparate(tt[$],tt[st],tt[Tt],tt[ie]),m=$,v=st,M=Tt,A=ie),(Ee.equals(w)===!1||Xe!==E)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Xe),w.copy(Ee),E=Xe),_=N,L=!1}function gt(N,wt){N.side===Ue?ct(i.CULL_FACE):ut(i.CULL_FACE);let $=N.side===Ye;wt&&($=!$),mt($),N.blending===$i&&N.transparent===!1?P(ri):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const st=N.stencilWrite;o.setTest(st),st&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Bt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(N){H!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),H=N)}function lt(N){N!==Tu?(ut(i.CULL_FACE),N!==y&&(N===Uc?i.cullFace(i.BACK):N===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),y=N}function _t(N){N!==S&&(I&&i.lineWidth(N),S=N)}function Bt(N,wt,$){N?(ut(i.POLYGON_OFFSET_FILL),(W!==wt||V!==$)&&(i.polygonOffset(wt,$),W=wt,V=$)):ct(i.POLYGON_OFFSET_FILL)}function Et(N){N?ut(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+j-1),k!==N&&(i.activeTexture(N),k=N)}function b(N,wt,$){$===void 0&&(k===null?$=i.TEXTURE0+j-1:$=k);let st=ht[$];st===void 0&&(st={type:void 0,texture:void 0},ht[$]=st),(st.type!==N||st.texture!==wt)&&(k!==$&&(i.activeTexture($),k=$),i.bindTexture(N,wt||Q[N]),st.type=N,st.texture=wt)}function G(){const N=ht[k];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(N){at.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),at.copy(N))}function Lt(N){dt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),dt.copy(N))}function ne(N,wt){let $=c.get(wt);$===void 0&&($=new WeakMap,c.set(wt,$));let st=$.get(N);st===void 0&&(st=i.getUniformBlockIndex(wt,N.name),$.set(N,st))}function Zt(N,wt){const st=c.get(wt).get(N);a.get(wt)!==st&&(i.uniformBlockBinding(wt,st,N.__bindingPointIndex),a.set(wt,st))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},k=null,ht={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,p=null,m=null,v=null,x=null,M=null,A=null,w=new Yt(0,0,0),E=0,L=!1,H=null,y=null,S=null,W=null,V=null,at.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ut,disable:ct,bindFramebuffer:yt,drawBuffers:Rt,useProgram:xt,setBlending:P,setMaterial:gt,setFlipSided:mt,setCullFace:lt,setLineWidth:_t,setPolygonOffset:Bt,setScissorTest:Et,activeTexture:C,bindTexture:b,unbindTexture:G,compressedTexImage2D:et,compressedTexImage3D:it,texImage2D:Ct,texImage3D:Xt,updateUBOMapping:ne,uniformBlockBinding:Zt,texStorage2D:ee,texStorage3D:ft,texSubImage2D:nt,texSubImage3D:Ft,compressedTexSubImage2D:vt,compressedTexSubImage3D:At,scissor:qt,viewport:Lt,reset:de}}function Cl(i,t,e,n){const s=L1(n);switch(e){case bh:return i*t;case Eh:return i*t;case wh:return i*t*2;case Th:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case Ah:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case Sh:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:case ma:return Math.max(i,16)*Math.max(t,8)/4;case fa:case pa:return Math.max(i,8)*Math.max(t,8)/2;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ir:case Da:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ch:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fa:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L1(i){switch(i){case Wn:case vh:return{byteLength:1,components:1};case Os:case Mh:case qs:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case Ti:case tc:case Bn:return{byteLength:4,components:1};case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function I1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return d?new OffscreenCanvas(C,b):Xr("canvas")}function _(C,b,G){let et=1;const it=Et(C);if((it.width>G||it.height>G)&&(et=G/Math.max(it.width,it.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const nt=Math.floor(et*it.width),Ft=Math.floor(et*it.height);u===void 0&&(u=g(nt,Ft));const vt=b?g(nt,Ft):u;return vt.width=nt,vt.height=Ft,vt.getContext("2d").drawImage(C,0,0,nt,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+nt+"x"+Ft+")."),vt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==cn&&C.minFilter!==vn}function m(C){i.generateMipmap(C)}function v(C,b,G,et,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let nt=b;if(b===i.RED&&(G===i.FLOAT&&(nt=i.R32F),G===i.HALF_FLOAT&&(nt=i.R16F),G===i.UNSIGNED_BYTE&&(nt=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.R8UI),G===i.UNSIGNED_SHORT&&(nt=i.R16UI),G===i.UNSIGNED_INT&&(nt=i.R32UI),G===i.BYTE&&(nt=i.R8I),G===i.SHORT&&(nt=i.R16I),G===i.INT&&(nt=i.R32I)),b===i.RG&&(G===i.FLOAT&&(nt=i.RG32F),G===i.HALF_FLOAT&&(nt=i.RG16F),G===i.UNSIGNED_BYTE&&(nt=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.RG8UI),G===i.UNSIGNED_SHORT&&(nt=i.RG16UI),G===i.UNSIGNED_INT&&(nt=i.RG32UI),G===i.BYTE&&(nt=i.RG8I),G===i.SHORT&&(nt=i.RG16I),G===i.INT&&(nt=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),G===i.UNSIGNED_INT&&(nt=i.RGB32UI),G===i.BYTE&&(nt=i.RGB8I),G===i.SHORT&&(nt=i.RGB16I),G===i.INT&&(nt=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),G===i.UNSIGNED_INT&&(nt=i.RGBA32UI),G===i.BYTE&&(nt=i.RGBA8I),G===i.SHORT&&(nt=i.RGBA16I),G===i.INT&&(nt=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),b===i.RGBA){const Ft=it?Hr:ce.getTransfer(et);G===i.FLOAT&&(nt=i.RGBA32F),G===i.HALF_FLOAT&&(nt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(nt=Ft===me?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(C,b){let G;return C?b===null||b===Ti||b===rs?G=i.DEPTH24_STENCIL8:b===Bn?G=i.DEPTH32F_STENCIL8:b===Os&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ti||b===rs?G=i.DEPTH_COMPONENT24:b===Bn?G=i.DEPTH_COMPONENT32F:b===Os&&(G=i.DEPTH_COMPONENT16),G}function M(C,b){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){const b=C.target;b.removeEventListener("dispose",A),E(b),b.isVideoTexture&&h.delete(b)}function w(C){const b=C.target;b.removeEventListener("dispose",w),H(b)}function E(C){const b=n.get(C);if(b.__webglInit===void 0)return;const G=C.source,et=f.get(G);if(et){const it=et[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&L(C),Object.keys(et).length===0&&f.delete(G)}n.remove(C)}function L(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const G=C.source,et=f.get(G);delete et[b.__cacheKey],o.memory.textures--}function H(C){const b=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let it=0;it<b.__webglFramebuffer[et].length;it++)i.deleteFramebuffer(b.__webglFramebuffer[et][it]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=C.textures;for(let et=0,it=G.length;et<it;et++){const nt=n.get(G[et]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(G[et])}n.remove(C)}let y=0;function S(){y=0}function W(){const C=y;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),y+=1,C}function V(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function j(C,b){const G=n.get(C);if(C.isVideoTexture&&_t(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{dt(G,C,b);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function I(C,b){const G=n.get(C);if(C.version>0&&G.__version!==C.version){dt(G,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function R(C,b){const G=n.get(C);if(C.version>0&&G.__version!==C.version){dt(G,C,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function B(C,b){const G=n.get(C);if(C.version>0&&G.__version!==C.version){X(G,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const k={[ha]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},ht={[cn]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},q={[of]:i.NEVER,[ff]:i.ALWAYS,[af]:i.LESS,[Rh]:i.LEQUAL,[cf]:i.EQUAL,[uf]:i.GEQUAL,[lf]:i.GREATER,[hf]:i.NOTEQUAL};function J(C,b){if(b.type===Bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===vn||b.magFilter===oo||b.magFilter===$s||b.magFilter===Ei||b.minFilter===vn||b.minFilter===oo||b.minFilter===$s||b.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,k[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,k[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,k[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==$s&&b.minFilter!==Ei||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function at(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));const et=b.source;let it=f.get(et);it===void 0&&(it={},f.set(et,it));const nt=V(b);if(nt!==C.__cacheKey){it[nt]===void 0&&(it[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[nt].usedTimes++;const Ft=it[C.__cacheKey];Ft!==void 0&&(it[C.__cacheKey].usedTimes--,Ft.usedTimes===0&&L(b)),C.__cacheKey=nt,C.__webglTexture=it[nt].texture}return G}function dt(C,b,G){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);const it=at(C,b),nt=b.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+G);const Ft=n.get(nt);if(nt.version!==Ft.__version||it===!0){e.activeTexture(i.TEXTURE0+G);const vt=ce.getPrimaries(ce.workingColorSpace),At=b.colorSpace===si?null:ce.getPrimaries(b.colorSpace),ee=b.colorSpace===si||vt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ft=_(b.image,!1,s.maxTextureSize);ft=Bt(b,ft);const Ct=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type);let qt=v(b.internalFormat,Ct,Xt,b.colorSpace,b.isVideoTexture);J(et,b);let Lt;const ne=b.mipmaps,Zt=b.isVideoTexture!==!0,de=Ft.__version===void 0||it===!0,N=nt.dataReady,wt=M(b,ft);if(b.isDepthTexture)qt=x(b.format===os,b.type),de&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,qt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,qt,ft.width,ft.height,0,Ct,Xt,null));else if(b.isDataTexture)if(ne.length>0){Zt&&de&&e.texStorage2D(i.TEXTURE_2D,wt,qt,ne[0].width,ne[0].height);for(let $=0,st=ne.length;$<st;$++)Lt=ne[$],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Lt.width,Lt.height,Ct,Xt,Lt.data):e.texImage2D(i.TEXTURE_2D,$,qt,Lt.width,Lt.height,0,Ct,Xt,Lt.data);b.generateMipmaps=!1}else Zt?(de&&e.texStorage2D(i.TEXTURE_2D,wt,qt,ft.width,ft.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Ct,Xt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,qt,ft.width,ft.height,0,Ct,Xt,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Zt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,qt,ne[0].width,ne[0].height,ft.depth);for(let $=0,st=ne.length;$<st;$++)if(Lt=ne[$],b.format!==yn)if(Ct!==null)if(Zt){if(N)if(b.layerUpdates.size>0){const bt=Cl(Lt.width,Lt.height,b.format,b.type);for(const Tt of b.layerUpdates){const ie=Lt.data.subarray(Tt*bt/Lt.data.BYTES_PER_ELEMENT,(Tt+1)*bt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Tt,Lt.width,Lt.height,1,Ct,ie,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Lt.width,Lt.height,ft.depth,Ct,Lt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,qt,Lt.width,Lt.height,ft.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Lt.width,Lt.height,ft.depth,Ct,Xt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,qt,Lt.width,Lt.height,ft.depth,0,Ct,Xt,Lt.data)}else{Zt&&de&&e.texStorage2D(i.TEXTURE_2D,wt,qt,ne[0].width,ne[0].height);for(let $=0,st=ne.length;$<st;$++)Lt=ne[$],b.format!==yn?Ct!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Lt.width,Lt.height,Ct,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,qt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Lt.width,Lt.height,Ct,Xt,Lt.data):e.texImage2D(i.TEXTURE_2D,$,qt,Lt.width,Lt.height,0,Ct,Xt,Lt.data)}else if(b.isDataArrayTexture)if(Zt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,qt,ft.width,ft.height,ft.depth),N)if(b.layerUpdates.size>0){const $=Cl(ft.width,ft.height,b.format,b.type);for(const st of b.layerUpdates){const bt=ft.data.subarray(st*$/ft.data.BYTES_PER_ELEMENT,(st+1)*$/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ft.width,ft.height,1,Ct,Xt,bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Ct,Xt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,ft.width,ft.height,ft.depth,0,Ct,Xt,ft.data);else if(b.isData3DTexture)Zt?(de&&e.texStorage3D(i.TEXTURE_3D,wt,qt,ft.width,ft.height,ft.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Ct,Xt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,qt,ft.width,ft.height,ft.depth,0,Ct,Xt,ft.data);else if(b.isFramebufferTexture){if(de)if(Zt)e.texStorage2D(i.TEXTURE_2D,wt,qt,ft.width,ft.height);else{let $=ft.width,st=ft.height;for(let bt=0;bt<wt;bt++)e.texImage2D(i.TEXTURE_2D,bt,qt,$,st,0,Ct,Xt,null),$>>=1,st>>=1}}else if(ne.length>0){if(Zt&&de){const $=Et(ne[0]);e.texStorage2D(i.TEXTURE_2D,wt,qt,$.width,$.height)}for(let $=0,st=ne.length;$<st;$++)Lt=ne[$],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ct,Xt,Lt):e.texImage2D(i.TEXTURE_2D,$,qt,Ct,Xt,Lt);b.generateMipmaps=!1}else if(Zt){if(de){const $=Et(ft);e.texStorage2D(i.TEXTURE_2D,wt,qt,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Xt,ft)}else e.texImage2D(i.TEXTURE_2D,0,qt,Ct,Xt,ft);p(b)&&m(et),Ft.__version=nt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function X(C,b,G){if(b.image.length!==6)return;const et=at(C,b),it=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const nt=n.get(it);if(it.version!==nt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);const Ft=ce.getPrimaries(ce.workingColorSpace),vt=b.colorSpace===si?null:ce.getPrimaries(b.colorSpace),At=b.colorSpace===si||Ft===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const ee=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let st=0;st<6;st++)!ee&&!ft?Ct[st]=_(b.image[st],!0,s.maxCubemapSize):Ct[st]=ft?b.image[st].image:b.image[st],Ct[st]=Bt(b,Ct[st]);const Xt=Ct[0],qt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),ne=v(b.internalFormat,qt,Lt,b.colorSpace),Zt=b.isVideoTexture!==!0,de=nt.__version===void 0||et===!0,N=it.dataReady;let wt=M(b,Xt);J(i.TEXTURE_CUBE_MAP,b);let $;if(ee){Zt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ne,Xt.width,Xt.height);for(let st=0;st<6;st++){$=Ct[st].mipmaps;for(let bt=0;bt<$.length;bt++){const Tt=$[bt];b.format!==yn?qt!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,Tt.width,Tt.height,qt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,ne,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,Tt.width,Tt.height,qt,Lt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,ne,Tt.width,Tt.height,0,qt,Lt,Tt.data)}}}else{if($=b.mipmaps,Zt&&de){$.length>0&&wt++;const st=Et(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ne,st.width,st.height)}for(let st=0;st<6;st++)if(ft){Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ct[st].width,Ct[st].height,qt,Lt,Ct[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ne,Ct[st].width,Ct[st].height,0,qt,Lt,Ct[st].data);for(let bt=0;bt<$.length;bt++){const ie=$[bt].image[st].image;Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,ie.width,ie.height,qt,Lt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,ne,ie.width,ie.height,0,qt,Lt,ie.data)}}else{Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,qt,Lt,Ct[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ne,qt,Lt,Ct[st]);for(let bt=0;bt<$.length;bt++){const Tt=$[bt];Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,qt,Lt,Tt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,ne,qt,Lt,Tt.image[st])}}}p(b)&&m(i.TEXTURE_CUBE_MAP),nt.__version=it.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Q(C,b,G,et,it,nt){const Ft=r.convert(G.format,G.colorSpace),vt=r.convert(G.type),At=v(G.internalFormat,Ft,vt,G.colorSpace);if(!n.get(b).__hasExternalTextures){const ft=Math.max(1,b.width>>nt),Ct=Math.max(1,b.height>>nt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,nt,At,ft,Ct,b.depth,0,Ft,vt,null):e.texImage2D(it,nt,At,ft,Ct,0,Ft,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),lt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,it,n.get(G).__webglTexture,0,mt(b)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,it,n.get(G).__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const et=b.depthTexture,it=et&&et.isDepthTexture?et.type:null,nt=x(b.stencilBuffer,it),Ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=mt(b);lt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,nt,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,nt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,C)}else{const et=b.textures;for(let it=0;it<et.length;it++){const nt=et[it],Ft=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),At=v(nt.internalFormat,Ft,vt,nt.colorSpace),ee=mt(b);G&&lt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,At,b.width,b.height):lt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const et=n.get(b.depthTexture).__webglTexture,it=mt(b);if(b.depthTexture.format===Qi)lt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(b.depthTexture.format===os)lt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function yt(C){const b=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const et=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",it)};et.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=et}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ct(b.__webglFramebuffer,C)}else if(G){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),ut(b.__webglDepthbuffer[et],C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ut(b.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(C,b,G){const et=n.get(C);b!==void 0&&Q(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&yt(C)}function xt(C){const b=C.texture,G=n.get(C),et=n.get(b);C.addEventListener("dispose",w);const it=C.textures,nt=C.isWebGLCubeRenderTarget===!0,Ft=it.length>1;if(Ft||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,o.memory.textures++),nt){G.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[vt]=[];for(let At=0;At<b.mipmaps.length;At++)G.__webglFramebuffer[vt][At]=i.createFramebuffer()}else G.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)G.__webglFramebuffer[vt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let vt=0,At=it.length;vt<At;vt++){const ee=n.get(it[vt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&lt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let vt=0;vt<it.length;vt++){const At=it[vt];G.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[vt]);const ee=r.convert(At.format,At.colorSpace),ft=r.convert(At.type),Ct=v(At.internalFormat,ee,ft,At.colorSpace,C.isXRRenderTarget===!0),Xt=mt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,G.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),J(i.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Q(G.__webglFramebuffer[vt][At],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,At);else Q(G.__webglFramebuffer[vt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let vt=0,At=it.length;vt<At;vt++){const ee=it[vt],ft=n.get(ee);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),J(i.TEXTURE_2D,ee),Q(G.__webglFramebuffer,C,ee,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),p(ee)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,et.__webglTexture),J(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Q(G.__webglFramebuffer[At],C,b,i.COLOR_ATTACHMENT0,vt,At);else Q(G.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,vt,0);p(b)&&m(vt),e.unbindTexture()}C.depthBuffer&&yt(C)}function Vt(C){const b=C.textures;for(let G=0,et=b.length;G<et;G++){const it=b[G];if(p(it)){const nt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ft=n.get(it).__webglTexture;e.bindTexture(nt,Ft),m(nt),e.unbindTexture()}}}const tt=[],P=[];function gt(C){if(C.samples>0){if(lt(C)===!1){const b=C.textures,G=C.width,et=C.height;let it=i.COLOR_BUFFER_BIT;const nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(C),vt=b.length>1;if(vt)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let At=0;At<b.length;At++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[At]);const ee=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,G,et,0,0,G,et,it,i.NEAREST),c===!0&&(tt.length=0,P.length=0,tt.push(i.COLOR_ATTACHMENT0+At),C.depthBuffer&&C.resolveDepthBuffer===!1&&(tt.push(nt),P.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[At]);const ee=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function mt(C){return Math.min(s.maxSamples,C.samples)}function lt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Bt(C,b){const G=C.colorSpace,et=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==li&&G!==si&&(ce.getTransfer(G)===me?(et!==yn||it!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=S,this.setTexture2D=j,this.setTexture2DArray=I,this.setTexture3D=R,this.setTextureCube=B,this.rebindTextures=Rt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=lt}function D1(i,t){function e(n,s=si){let r;const o=ce.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===qs)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===yn)return i.RGBA;if(n===Eh)return i.LUMINANCE;if(n===wh)return i.LUMINANCE_ALPHA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Th)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===Ah)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===Cr||n===Rr||n===Pr||n===Lr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===da||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===_a||n===xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ga||n===_a)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===va||n===Ma||n===ya||n===ba||n===Sa||n===Ea||n===wa||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===va)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ta)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ir||n===Da||n===Ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ir)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===Na||n===Fa||n===za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ir)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class U1 extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Dt extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const N1={type:"move"};class No{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`;class O1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xn({vertexShader:F1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B1 extends fs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=new O1,p=e.getContextAttributes();let m=null,v=null;const x=[],M=[],A=new ot;let w=null;const E=new xn;E.layers.enable(1),E.viewport=new Me;const L=new xn;L.layers.enable(2),L.viewport=new Me;const H=[E,L],y=new U1;y.layers.enable(1),y.layers.enable(2);let S=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=x[X];return Q===void 0&&(Q=new No,x[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=x[X];return Q===void 0&&(Q=new No,x[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=x[X];return Q===void 0&&(Q=new No,x[X]=Q),Q.getHandSpace()};function V(X){const Q=M.indexOf(X.inputSource);if(Q===-1)return;const ut=x[Q];ut!==void 0&&(ut.update(X.inputSource,X.frame,l||o),ut.dispatchEvent({type:X.type,data:X.inputSource}))}function j(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",I);for(let X=0;X<x.length;X++){const Q=M[X];Q!==null&&(M[X]=null,x[X].disconnect(Q))}S=null,W=null,_.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,v=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",j),s.addEventListener("inputsourceschange",I),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ai(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,ut=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=p.stencil?os:Qi,ut=p.stencil?rs:Ti);const yt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ai(f.textureWidth,f.textureHeight,{format:yn,type:Wn,depthTexture:new Hh(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function I(X){for(let Q=0;Q<X.removed.length;Q++){const ut=X.removed[Q],ct=M.indexOf(ut);ct>=0&&(M[ct]=null,x[ct].disconnect(ut))}for(let Q=0;Q<X.added.length;Q++){const ut=X.added[Q];let ct=M.indexOf(ut);if(ct===-1){for(let Rt=0;Rt<x.length;Rt++)if(Rt>=M.length){M.push(ut),ct=Rt;break}else if(M[Rt]===null){M[Rt]=ut,ct=Rt;break}if(ct===-1)break}const yt=x[ct];yt&&yt.connect(ut)}}const R=new U,B=new U;function k(X,Q,ut){R.setFromMatrixPosition(Q.matrixWorld),B.setFromMatrixPosition(ut.matrixWorld);const ct=R.distanceTo(B),yt=Q.projectionMatrix.elements,Rt=ut.projectionMatrix.elements,xt=yt[14]/(yt[10]-1),Vt=yt[14]/(yt[10]+1),tt=(yt[9]+1)/yt[5],P=(yt[9]-1)/yt[5],gt=(yt[8]-1)/yt[0],mt=(Rt[8]+1)/Rt[0],lt=xt*gt,_t=xt*mt,Bt=ct/(-gt+mt),Et=Bt*-gt;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Et),X.translateZ(Bt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),yt[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const C=xt+Bt,b=Vt+Bt,G=lt-Et,et=_t+(ct-Et),it=tt*Vt/b*C,nt=P*Vt/b*C;X.projectionMatrix.makePerspective(G,et,it,nt,C,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ht(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,ut=X.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),y.near=L.near=E.near=Q,y.far=L.far=E.far=ut,(S!==y.near||W!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,W=y.far);const ct=X.parent,yt=y.cameras;ht(y,ct);for(let Rt=0;Rt<yt.length;Rt++)ht(yt[Rt],ct);yt.length===2?k(y,E,L):y.projectionMatrix.copy(E.projectionMatrix),q(X,y,ct)};function q(X,Q,ut){ut===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ut.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Bs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let J=null;function at(X,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){const ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ct=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let Rt=0;Rt<ut.length;Rt++){const xt=ut[Rt];let Vt=null;if(d!==null)Vt=d.getViewport(xt);else{const P=u.getViewSubImage(f,xt);Vt=P.viewport,Rt===0&&(t.setRenderTargetTextures(v,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(v))}let tt=H[Rt];tt===void 0&&(tt=new xn,tt.layers.enable(Rt),tt.viewport=new Me,H[Rt]=tt),tt.matrix.fromArray(xt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(xt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Rt===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push(tt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const Rt=u.getDepthInformation(ut[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(t,Rt,s.renderState)}}for(let ut=0;ut<x.length;ut++){const ct=M[ut],yt=x[ut];ct!==null&&yt!==void 0&&yt.update(ct,Q,l||o)}J&&J(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const dt=new kh;dt.setAnimationLoop(at),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}}const gi=new Sn,k1=new _e;function H1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,zh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ye&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ye&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),x=v.envMap,M=v.envMapRotation;x&&(p.envMap.value=x,gi.copy(M),gi.x*=-1,gi.y*=-1,gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),p.envMapRotation.value.setFromMatrix4(k1.makeRotationFromEuler(gi)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const M=x.program;n.uniformBlockBinding(v,M)}function l(v,x){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",p));const A=x.program;n.updateUBOMapping(v,A);const w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){const x=u();v.__bindingPointIndex=x;const M=i.createBuffer(),A=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,E=M.length;w<E;w++){const L=Array.isArray(M[w])?M[w]:[M[w]];for(let H=0,y=L.length;H<y;H++){const S=L[H];if(d(S,w,H,A)===!0){const W=S.__offset,V=Array.isArray(S.value)?S.value:[S.value];let j=0;for(let I=0;I<V.length;I++){const R=V[I],B=_(R);typeof R=="number"||typeof R=="boolean"?(S.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,W+j,S.__data)):R.isMatrix3?(S.__data[0]=R.elements[0],S.__data[1]=R.elements[1],S.__data[2]=R.elements[2],S.__data[3]=0,S.__data[4]=R.elements[3],S.__data[5]=R.elements[4],S.__data[6]=R.elements[5],S.__data[7]=0,S.__data[8]=R.elements[6],S.__data[9]=R.elements[7],S.__data[10]=R.elements[8],S.__data[11]=0):(R.toArray(S.__data,j),j+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,M,A){const w=v.value,E=x+"_"+M;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{const L=A[E];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return A[E]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(v){const x=v.uniforms;let M=0;const A=16;for(let E=0,L=x.length;E<L;E++){const H=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,S=H.length;y<S;y++){const W=H[y],V=Array.isArray(W.value)?W.value:[W.value];for(let j=0,I=V.length;j<I;j++){const R=V[j],B=_(R),k=M%A,ht=k%B.boundary,q=k+ht;M+=ht,q!==0&&A-q<B.storage&&(M+=A-q),W.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=B.storage}}}const w=M%A;return w>0&&(M+=A-w),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){const x=v.target;x.removeEventListener("dispose",p);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class G1{constructor(t={}){const{canvas:e=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const d=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=oi,this.toneMappingExposure=1;const x=this;let M=!1,A=0,w=0,E=null,L=-1,H=null;const y=new Me,S=new Me;let W=null;const V=new Yt(0);let j=0,I=e.width,R=e.height,B=1,k=null,ht=null;const q=new Me(0,0,I,R),J=new Me(0,0,I,R);let at=!1;const dt=new uc;let X=!1,Q=!1;const ut=new _e,ct=new _e,yt=new U,Rt=new Me,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function tt(){return E===null?B:1}let P=n;function gt(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$a}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),P===null){const F="webgl2";if(P=gt(F,T),P===null)throw gt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let mt,lt,_t,Bt,Et,C,b,G,et,it,nt,Ft,vt,At,ee,ft,Ct,Xt,qt,Lt,ne,Zt,de,N;function wt(){mt=new jp(P),mt.init(),Zt=new D1(P,mt),lt=new Vp(P,mt,t,Zt),_t=new P1(P),lt.reverseDepthBuffer&&_t.buffers.depth.setReversed(!0),Bt=new Jp(P),Et=new m1,C=new I1(P,mt,_t,Et,lt,Zt,Bt),b=new Wp(x),G=new Yp(x),et=new sd(P),de=new kp(P,et),it=new Zp(P,et,Bt,de),nt=new Qp(P,it,et,Bt),qt=new $p(P,lt,C),ft=new Gp(Et),Ft=new p1(x,b,G,mt,lt,de,ft),vt=new H1(x,Et),At=new _1,ee=new S1(mt),Xt=new Bp(x,b,G,_t,nt,f,c),Ct=new C1(x,nt,lt),N=new V1(P,Bt,lt,_t),Lt=new Hp(P,mt,Bt),ne=new Kp(P,mt,Bt),Bt.programs=Ft.programs,x.capabilities=lt,x.extensions=mt,x.properties=Et,x.renderLists=At,x.shadowMap=Ct,x.state=_t,x.info=Bt}wt();const $=new B1(x,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(I,R,!1))},this.getSize=function(T){return T.set(I,R)},this.setSize=function(T,F,Y=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=T,R=F,e.width=Math.floor(T*B),e.height=Math.floor(F*B),Y===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(I*B,R*B).floor()},this.setDrawingBufferSize=function(T,F,Y){I=T,R=F,B=Y,e.width=Math.floor(T*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(y)},this.getViewport=function(T){return T.copy(q)},this.setViewport=function(T,F,Y,Z){T.isVector4?q.set(T.x,T.y,T.z,T.w):q.set(T,F,Y,Z),_t.viewport(y.copy(q).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(J)},this.setScissor=function(T,F,Y,Z){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,F,Y,Z),_t.scissor(S.copy(J).multiplyScalar(B).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){_t.setScissorTest(at=T)},this.setOpaqueSort=function(T){k=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(T=!0,F=!0,Y=!0){let Z=0;if(T){let O=!1;if(E!==null){const pt=E.texture.format;O=pt===rc||pt===sc||pt===ic}if(O){const pt=E.texture.type,St=pt===Wn||pt===Ti||pt===Os||pt===rs||pt===ec||pt===nc,Ut=Xt.getClearColor(),zt=Xt.getClearAlpha(),Gt=Ut.r,Wt=Ut.g,Ot=Ut.b;St?(d[0]=Gt,d[1]=Wt,d[2]=Ot,d[3]=zt,P.clearBufferuiv(P.COLOR,0,d)):(g[0]=Gt,g[1]=Wt,g[2]=Ot,g[3]=zt,P.clearBufferiv(P.COLOR,0,g))}else Z|=P.COLOR_BUFFER_BIT}F&&(Z|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Y&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),At.dispose(),ee.dispose(),Et.dispose(),b.dispose(),G.dispose(),nt.dispose(),de.dispose(),N.dispose(),Ft.dispose(),$.dispose(),$.removeEventListener("sessionstart",bc),$.removeEventListener("sessionend",Sc),hi.stop()};function st(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const T=Bt.autoReset,F=Ct.enabled,Y=Ct.autoUpdate,Z=Ct.needsUpdate,O=Ct.type;wt(),Bt.autoReset=T,Ct.enabled=F,Ct.autoUpdate=Y,Ct.needsUpdate=Z,Ct.type=O}function Tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ie(T){const F=T.target;F.removeEventListener("dispose",ie),Ee(F)}function Ee(T){Xe(T),Et.remove(T)}function Xe(T){const F=Et.get(T).programs;F!==void 0&&(F.forEach(function(Y){Ft.releaseProgram(Y)}),T.isShaderMaterial&&Ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Y,Z,O,pt){F===null&&(F=xt);const St=O.isMesh&&O.matrixWorld.determinant()<0,Ut=pu(T,F,Y,Z,O);_t.setMaterial(Z,St);let zt=Y.index,Gt=1;if(Z.wireframe===!0){if(zt=it.getWireframeAttribute(Y),zt===void 0)return;Gt=2}const Wt=Y.drawRange,Ot=Y.attributes.position;let le=Wt.start*Gt,pe=(Wt.start+Wt.count)*Gt;pt!==null&&(le=Math.max(le,pt.start*Gt),pe=Math.min(pe,(pt.start+pt.count)*Gt)),zt!==null?(le=Math.max(le,0),pe=Math.min(pe,zt.count)):Ot!=null&&(le=Math.max(le,0),pe=Math.min(pe,Ot.count));const ve=pe-le;if(ve<0||ve===1/0)return;de.setup(O,Z,Ut,Y,zt);let Ze,re=Lt;if(zt!==null&&(Ze=et.get(zt),re=ne,re.setIndex(Ze)),O.isMesh)Z.wireframe===!0?(_t.setLineWidth(Z.wireframeLinewidth*tt()),re.setMode(P.LINES)):re.setMode(P.TRIANGLES);else if(O.isLine){let kt=Z.linewidth;kt===void 0&&(kt=1),_t.setLineWidth(kt*tt()),O.isLineSegments?re.setMode(P.LINES):O.isLineLoop?re.setMode(P.LINE_LOOP):re.setMode(P.LINE_STRIP)}else O.isPoints?re.setMode(P.POINTS):O.isSprite&&re.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const kt=O._multiDrawStarts,Ne=O._multiDrawCounts,oe=O._multiDrawCount,hn=zt?et.get(zt).bytesPerElement:1,Ii=Et.get(Z).currentProgram.getUniforms();for(let Ke=0;Ke<oe;Ke++)Ii.setValue(P,"_gl_DrawID",Ke),re.render(kt[Ke]/hn,Ne[Ke])}else if(O.isInstancedMesh)re.renderInstances(le,ve,O.count);else if(Y.isInstancedBufferGeometry){const kt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ne=Math.min(Y.instanceCount,kt);re.renderInstances(le,ve,Ne)}else re.render(le,ve)};function se(T,F,Y){T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=Ye,T.needsUpdate=!0,Js(T,F,Y),T.side=ai,T.needsUpdate=!0,Js(T,F,Y),T.side=Ue):Js(T,F,Y)}this.compile=function(T,F,Y=null){Y===null&&(Y=T),p=ee.get(Y),p.init(F),v.push(p),Y.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==Y&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const Z=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const pt=O.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){const Ut=pt[St];se(Ut,Y,O),Z.add(Ut)}else se(pt,Y,O),Z.add(pt)}),v.pop(),p=null,Z},this.compileAsync=function(T,F,Y=null){const Z=this.compile(T,F,Y);return new Promise(O=>{function pt(){if(Z.forEach(function(St){Et.get(St).currentProgram.isReady()&&Z.delete(St)}),Z.size===0){O(T);return}setTimeout(pt,10)}mt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let qe=null;function Rn(T){qe&&qe(T)}function bc(){hi.stop()}function Sc(){hi.start()}const hi=new kh;hi.setAnimationLoop(Rn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(T){qe=T,$.setAnimationLoop(T),T===null?hi.stop():hi.start()},$.addEventListener("sessionstart",bc),$.addEventListener("sessionend",Sc),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,F,E),p=ee.get(T,v.length),p.init(F),v.push(p),ct.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),dt.setFromProjectionMatrix(ct),Q=this.localClippingEnabled,X=ft.init(this.clippingPlanes,Q),_=At.get(T,m.length),_.init(),m.push(_),$.enabled===!0&&$.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&eo(pt,F,-1/0,x.sortObjects)}eo(T,F,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(k,ht),Vt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Vt&&Xt.addToRenderList(_,T),this.info.render.frame++,X===!0&&ft.beginShadows();const Y=p.state.shadowsArray;Ct.render(Y,T,F),X===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=_.opaque,O=_.transmissive;if(p.setupLights(),F.isArrayCamera){const pt=F.cameras;if(O.length>0)for(let St=0,Ut=pt.length;St<Ut;St++){const zt=pt[St];wc(Z,O,T,zt)}Vt&&Xt.render(T);for(let St=0,Ut=pt.length;St<Ut;St++){const zt=pt[St];Ec(_,T,zt,zt.viewport)}}else O.length>0&&wc(Z,O,T,F),Vt&&Xt.render(T),Ec(_,T,F);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(x,T,F),de.resetDefaultState(),L=-1,H=null,v.pop(),v.length>0?(p=v[v.length-1],X===!0&&ft.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function eo(T,F,Y,Z){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||dt.intersectsSprite(T)){Z&&Rt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);const St=nt.update(T),Ut=T.material;Ut.visible&&_.push(T,St,Ut,Y,Rt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||dt.intersectsObject(T))){const St=nt.update(T),Ut=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Rt.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Rt.copy(St.boundingSphere.center)),Rt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(Ut)){const zt=St.groups;for(let Gt=0,Wt=zt.length;Gt<Wt;Gt++){const Ot=zt[Gt],le=Ut[Ot.materialIndex];le&&le.visible&&_.push(T,St,le,Y,Rt.z,Ot)}}else Ut.visible&&_.push(T,St,Ut,Y,Rt.z,null)}}const pt=T.children;for(let St=0,Ut=pt.length;St<Ut;St++)eo(pt[St],F,Y,Z)}function Ec(T,F,Y,Z){const O=T.opaque,pt=T.transmissive,St=T.transparent;p.setupLightsView(Y),X===!0&&ft.setGlobalState(x.clippingPlanes,Y),Z&&_t.viewport(y.copy(Z)),O.length>0&&Ks(O,F,Y),pt.length>0&&Ks(pt,F,Y),St.length>0&&Ks(St,F,Y),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function wc(T,F,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Ai(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?qs:Wn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const pt=p.state.transmissionRenderTarget[Z.id],St=Z.viewport||y;pt.setSize(St.z,St.w);const Ut=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(V),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),Vt&&Xt.render(Y);const zt=x.toneMapping;x.toneMapping=oi;const Gt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),X===!0&&ft.setGlobalState(x.clippingPlanes,Z),Ks(T,Y,Z),C.updateMultisampleRenderTarget(pt),C.updateRenderTargetMipmap(pt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ot=0,le=F.length;Ot<le;Ot++){const pe=F[Ot],ve=pe.object,Ze=pe.geometry,re=pe.material,kt=pe.group;if(re.side===Ue&&ve.layers.test(Z.layers)){const Ne=re.side;re.side=Ye,re.needsUpdate=!0,Tc(ve,Y,Z,Ze,re,kt),re.side=Ne,re.needsUpdate=!0,Wt=!0}}Wt===!0&&(C.updateMultisampleRenderTarget(pt),C.updateRenderTargetMipmap(pt))}x.setRenderTarget(Ut),x.setClearColor(V,j),Gt!==void 0&&(Z.viewport=Gt),x.toneMapping=zt}function Ks(T,F,Y){const Z=F.isScene===!0?F.overrideMaterial:null;for(let O=0,pt=T.length;O<pt;O++){const St=T[O],Ut=St.object,zt=St.geometry,Gt=Z===null?St.material:Z,Wt=St.group;Ut.layers.test(Y.layers)&&Tc(Ut,F,Y,zt,Gt,Wt)}}function Tc(T,F,Y,Z,O,pt){T.onBeforeRender(x,F,Y,Z,O,pt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(x,F,Y,Z,T,pt),O.transparent===!0&&O.side===Ue&&O.forceSinglePass===!1?(O.side=Ye,O.needsUpdate=!0,x.renderBufferDirect(Y,F,Z,O,T,pt),O.side=ai,O.needsUpdate=!0,x.renderBufferDirect(Y,F,Z,O,T,pt),O.side=Ue):x.renderBufferDirect(Y,F,Z,O,T,pt),T.onAfterRender(x,F,Y,Z,O,pt)}function Js(T,F,Y){F.isScene!==!0&&(F=xt);const Z=Et.get(T),O=p.state.lights,pt=p.state.shadowsArray,St=O.state.version,Ut=Ft.getParameters(T,O.state,pt,F,Y),zt=Ft.getProgramCacheKey(Ut);let Gt=Z.programs;Z.environment=T.isMeshStandardMaterial?F.environment:null,Z.fog=F.fog,Z.envMap=(T.isMeshStandardMaterial?G:b).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",ie),Gt=new Map,Z.programs=Gt);let Wt=Gt.get(zt);if(Wt!==void 0){if(Z.currentProgram===Wt&&Z.lightsStateVersion===St)return Cc(T,Ut),Wt}else Ut.uniforms=Ft.getUniforms(T),T.onBeforeCompile(Ut,x),Wt=Ft.acquireProgram(Ut,zt),Gt.set(zt,Wt),Z.uniforms=Ut.uniforms;const Ot=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=ft.uniform),Cc(T,Ut),Z.needsLights=gu(T),Z.lightsStateVersion=St,Z.needsLights&&(Ot.ambientLightColor.value=O.state.ambient,Ot.lightProbe.value=O.state.probe,Ot.directionalLights.value=O.state.directional,Ot.directionalLightShadows.value=O.state.directionalShadow,Ot.spotLights.value=O.state.spot,Ot.spotLightShadows.value=O.state.spotShadow,Ot.rectAreaLights.value=O.state.rectArea,Ot.ltc_1.value=O.state.rectAreaLTC1,Ot.ltc_2.value=O.state.rectAreaLTC2,Ot.pointLights.value=O.state.point,Ot.pointLightShadows.value=O.state.pointShadow,Ot.hemisphereLights.value=O.state.hemi,Ot.directionalShadowMap.value=O.state.directionalShadowMap,Ot.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ot.spotShadowMap.value=O.state.spotShadowMap,Ot.spotLightMatrix.value=O.state.spotLightMatrix,Ot.spotLightMap.value=O.state.spotLightMap,Ot.pointShadowMap.value=O.state.pointShadowMap,Ot.pointShadowMatrix.value=O.state.pointShadowMatrix),Z.currentProgram=Wt,Z.uniformsList=null,Wt}function Ac(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Ur.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Cc(T,F){const Y=Et.get(T);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function pu(T,F,Y,Z,O){F.isScene!==!0&&(F=xt),C.resetTextureUnits();const pt=F.fog,St=Z.isMeshStandardMaterial?F.environment:null,Ut=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:li,zt=(Z.isMeshStandardMaterial?G:b).get(Z.envMap||St),Gt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Wt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ot=!!Y.morphAttributes.position,le=!!Y.morphAttributes.normal,pe=!!Y.morphAttributes.color;let ve=oi;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ve=x.toneMapping);const Ze=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,re=Ze!==void 0?Ze.length:0,kt=Et.get(Z),Ne=p.state.lights;if(X===!0&&(Q===!0||T!==H)){const nn=T===H&&Z.id===L;ft.setState(Z,T,nn)}let oe=!1;Z.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ne.state.version||kt.outputColorSpace!==Ut||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==zt||Z.fog===!0&&kt.fog!==pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ft.numPlanes||kt.numIntersection!==ft.numIntersection)||kt.vertexAlphas!==Gt||kt.vertexTangents!==Wt||kt.morphTargets!==Ot||kt.morphNormals!==le||kt.morphColors!==pe||kt.toneMapping!==ve||kt.morphTargetsCount!==re)&&(oe=!0):(oe=!0,kt.__version=Z.version);let hn=kt.currentProgram;oe===!0&&(hn=Js(Z,F,O));let Ii=!1,Ke=!1,no=!1;const be=hn.getUniforms(),jn=kt.uniforms;if(_t.useProgram(hn.program)&&(Ii=!0,Ke=!0,no=!0),Z.id!==L&&(L=Z.id,Ke=!0),Ii||H!==T){lt.reverseDepthBuffer?(ut.copy(T.projectionMatrix),If(ut),Df(ut),be.setValue(P,"projectionMatrix",ut)):be.setValue(P,"projectionMatrix",T.projectionMatrix),be.setValue(P,"viewMatrix",T.matrixWorldInverse);const nn=be.map.cameraPosition;nn!==void 0&&nn.setValue(P,yt.setFromMatrixPosition(T.matrixWorld)),lt.logarithmicDepthBuffer&&be.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&be.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),H!==T&&(H=T,Ke=!0,no=!0)}if(O.isSkinnedMesh){be.setOptional(P,O,"bindMatrix"),be.setOptional(P,O,"bindMatrixInverse");const nn=O.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),be.setValue(P,"boneTexture",nn.boneTexture,C))}O.isBatchedMesh&&(be.setOptional(P,O,"batchingTexture"),be.setValue(P,"batchingTexture",O._matricesTexture,C),be.setOptional(P,O,"batchingIdTexture"),be.setValue(P,"batchingIdTexture",O._indirectTexture,C),be.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&be.setValue(P,"batchingColorTexture",O._colorsTexture,C));const io=Y.morphAttributes;if((io.position!==void 0||io.normal!==void 0||io.color!==void 0)&&qt.update(O,Y,hn),(Ke||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,be.setValue(P,"receiveShadow",O.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(jn.envMap.value=zt,jn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&F.environment!==null&&(jn.envMapIntensity.value=F.environmentIntensity),Ke&&(be.setValue(P,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&mu(jn,no),pt&&Z.fog===!0&&vt.refreshFogUniforms(jn,pt),vt.refreshMaterialUniforms(jn,Z,B,R,p.state.transmissionRenderTarget[T.id]),Ur.upload(P,Ac(kt),jn,C)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ur.upload(P,Ac(kt),jn,C),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&be.setValue(P,"center",O.center),be.setValue(P,"modelViewMatrix",O.modelViewMatrix),be.setValue(P,"normalMatrix",O.normalMatrix),be.setValue(P,"modelMatrix",O.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const nn=Z.uniformsGroups;for(let so=0,_u=nn.length;so<_u;so++){const Rc=nn[so];N.update(Rc,hn),N.bind(Rc,hn)}}return hn}function mu(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function gu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,F,Y){Et.get(T.texture).__webglTexture=F,Et.get(T.depthTexture).__webglTexture=Y;const Z=Et.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const Y=Et.get(T);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Y=0){E=T,A=F,w=Y;let Z=!0,O=null,pt=!1,St=!1;if(T){const zt=Et.get(T);if(zt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(zt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(zt.__hasExternalTextures)C.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ot=T.depthTexture;if(zt.__boundDepthTexture!==Ot){if(Ot!==null&&Et.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(St=!0);const Wt=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?O=Wt[F][Y]:O=Wt[F],pt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?O=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?O=Wt[Y]:O=Wt,y.copy(T.viewport),S.copy(T.scissor),W=T.scissorTest}else y.copy(q).multiplyScalar(B).floor(),S.copy(J).multiplyScalar(B).floor(),W=at;if(_t.bindFramebuffer(P.FRAMEBUFFER,O)&&Z&&_t.drawBuffers(T,O),_t.viewport(y),_t.scissor(S),_t.setScissorTest(W),pt){const zt=Et.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,zt.__webglTexture,Y)}else if(St){const zt=Et.get(T.texture),Gt=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,zt.__webglTexture,Y||0,Gt)}L=-1},this.readRenderTargetPixels=function(T,F,Y,Z,O,pt,St){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Ut=Ut[St]),Ut){_t.bindFramebuffer(P.FRAMEBUFFER,Ut);try{const zt=T.texture,Gt=zt.format,Wt=zt.type;if(!lt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Z&&Y>=0&&Y<=T.height-O&&P.readPixels(F,Y,Z,O,Zt.convert(Gt),Zt.convert(Wt),pt)}finally{const zt=E!==null?Et.get(E).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,F,Y,Z,O,pt,St){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Ut=Ut[St]),Ut){const zt=T.texture,Gt=zt.format,Wt=zt.type;if(!lt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-Z&&Y>=0&&Y<=T.height-O){_t.bindFramebuffer(P.FRAMEBUFFER,Ut);const Ot=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ot),P.bufferData(P.PIXEL_PACK_BUFFER,pt.byteLength,P.STREAM_READ),P.readPixels(F,Y,Z,O,Zt.convert(Gt),Zt.convert(Wt),0);const le=E!==null?Et.get(E).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,le);const pe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Lf(P,pe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ot),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pt),P.deleteBuffer(Ot),P.deleteSync(pe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,Y=0){T.isTexture!==!0&&(Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const Z=Math.pow(2,-Y),O=Math.floor(T.image.width*Z),pt=Math.floor(T.image.height*Z),St=F!==null?F.x:0,Ut=F!==null?F.y:0;C.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,St,Ut,O,pt),_t.unbindTexture()},this.copyTextureToTexture=function(T,F,Y=null,Z=null,O=0){T.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],F=arguments[2],O=arguments[3]||0,Y=null);let pt,St,Ut,zt,Gt,Wt;Y!==null?(pt=Y.max.x-Y.min.x,St=Y.max.y-Y.min.y,Ut=Y.min.x,zt=Y.min.y):(pt=T.image.width,St=T.image.height,Ut=0,zt=0),Z!==null?(Gt=Z.x,Wt=Z.y):(Gt=0,Wt=0);const Ot=Zt.convert(F.format),le=Zt.convert(F.type);C.setTexture2D(F,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const pe=P.getParameter(P.UNPACK_ROW_LENGTH),ve=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ze=P.getParameter(P.UNPACK_SKIP_PIXELS),re=P.getParameter(P.UNPACK_SKIP_ROWS),kt=P.getParameter(P.UNPACK_SKIP_IMAGES),Ne=T.isCompressedTexture?T.mipmaps[O]:T.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Ne.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ne.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,zt),T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,Gt,Wt,pt,St,Ot,le,Ne.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,Gt,Wt,Ne.width,Ne.height,Ot,Ne.data):P.texSubImage2D(P.TEXTURE_2D,O,Gt,Wt,pt,St,Ot,le,Ne),P.pixelStorei(P.UNPACK_ROW_LENGTH,pe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ve),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,re),P.pixelStorei(P.UNPACK_SKIP_IMAGES,kt),O===0&&F.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),_t.unbindTexture()},this.copyTextureToTexture3D=function(T,F,Y=null,Z=null,O=0){T.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],F=arguments[3],O=arguments[4]||0);let pt,St,Ut,zt,Gt,Wt,Ot,le,pe;const ve=T.isCompressedTexture?T.mipmaps[O]:T.image;Y!==null?(pt=Y.max.x-Y.min.x,St=Y.max.y-Y.min.y,Ut=Y.max.z-Y.min.z,zt=Y.min.x,Gt=Y.min.y,Wt=Y.min.z):(pt=ve.width,St=ve.height,Ut=ve.depth,zt=0,Gt=0,Wt=0),Z!==null?(Ot=Z.x,le=Z.y,pe=Z.z):(Ot=0,le=0,pe=0);const Ze=Zt.convert(F.format),re=Zt.convert(F.type);let kt;if(F.isData3DTexture)C.setTexture3D(F,0),kt=P.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)C.setTexture2DArray(F,0),kt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const Ne=P.getParameter(P.UNPACK_ROW_LENGTH),oe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),hn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ii=P.getParameter(P.UNPACK_SKIP_ROWS),Ke=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ve.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ve.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,zt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Wt),T.isDataTexture||T.isData3DTexture?P.texSubImage3D(kt,O,Ot,le,pe,pt,St,Ut,Ze,re,ve.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(kt,O,Ot,le,pe,pt,St,Ut,Ze,ve.data):P.texSubImage3D(kt,O,Ot,le,pe,pt,St,Ut,Ze,re,ve),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ne),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,oe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,hn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ii),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ke),O===0&&F.generateMipmaps&&P.generateMipmap(kt),_t.unbindTexture()},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){A=0,w=0,E=null,_t.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ac?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===jr?"display-p3":"srgb"}}class Ba extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class W1 extends Ge{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],r=[],o=[],a=new U,c=new _e;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class dc extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class X1 extends dc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function pc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const vr=new U,Fo=new pc,zo=new pc,Oo=new pc;class qh extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(vr.subVectors(s[0],s[1]).add(s[0]),l=vr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Fo.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,p),zo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,p),Oo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Fo.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),zo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Oo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Fo.calc(c),zo.calc(c),Oo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function q1(i,t){const e=1-i;return e*e*t}function Y1(i,t){return 2*(1-i)*i*t}function j1(i,t){return i*i*t}function Ls(i,t,e,n){return q1(i,t)+Y1(i,e)+j1(i,n)}function Z1(i,t){const e=1-i;return e*e*e*t}function K1(i,t){const e=1-i;return 3*e*e*i*t}function J1(i,t){return 3*(1-i)*i*i*t}function $1(i,t){return i*i*i*t}function Is(i,t,e,n,s){return Z1(i,t)+K1(i,e)+J1(i,n)+$1(i,s)}class Yh extends Cn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Is(t,s.x,r.x,o.x,a.x),Is(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Q1 extends Cn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Is(t,s.x,r.x,o.x,a.x),Is(t,s.y,r.y,o.y,a.y),Is(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jh extends Cn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tg extends Cn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zh extends Cn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,s.x,r.x,o.x),Ls(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eg extends Cn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,s.x,r.x,o.x),Ls(t,s.y,r.y,o.y),Ls(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Rl(a,c.x,l.x,h.x,u.x),Rl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var ka=Object.freeze({__proto__:null,ArcCurve:X1,CatmullRomCurve3:qh,CubicBezierCurve:Yh,CubicBezierCurve3:Q1,EllipseCurve:dc,LineCurve:jh,LineCurve3:tg,QuadraticBezierCurve:Zh,QuadraticBezierCurve3:eg,SplineCurve:Kh});class ng extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ka[s.type]().fromJSON(s))}return this}}class Pl extends ng{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new jh(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Zh(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Yh(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Kh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new dc(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Kr extends ge{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new U,f=new ot,d=new U,g=new U,_=new U;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=e;v++){const x=n+v*h*s,M=Math.sin(x),A=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*A,o.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),a.push(f.x,f.y);const E=c[3*w+0]*M,L=c[3*w+1],H=c[3*w+0]*A;l.push(E,L,H)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const M=x+v*t.length,A=M,w=M+t.length,E=M+t.length+1,L=M+1;r.push(A,w,L),r.push(E,L,w)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.points,t.segments,t.phiStart,t.phiLength)}}class mc extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Jr extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],p=n/2;let m=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function v(){const M=new U,A=new U;let w=0;const E=(e-t)/n;for(let L=0;L<=r;L++){const H=[],y=L/r,S=y*(e-t)+t;for(let W=0;W<=s;W++){const V=W/s,j=V*c+a,I=Math.sin(j),R=Math.cos(j);A.x=S*I,A.y=-y*n+p,A.z=S*R,u.push(A.x,A.y,A.z),M.set(I,E,R).normalize(),f.push(M.x,M.y,M.z),d.push(V,1-y),H.push(g++)}_.push(H)}for(let L=0;L<s;L++)for(let H=0;H<r;H++){const y=_[H][L],S=_[H+1][L],W=_[H+1][L+1],V=_[H][L+1];t>0&&(h.push(y,S,V),w+=3),e>0&&(h.push(S,W,V),w+=3)}l.addGroup(m,w,0),m+=w}function x(M){const A=g,w=new ot,E=new U;let L=0;const H=M===!0?t:e,y=M===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;const S=g;for(let W=0;W<=s;W++){const j=W/s*c+a,I=Math.cos(j),R=Math.sin(j);E.x=H*R,E.y=p*y,E.z=H*I,u.push(E.x,E.y,E.z),f.push(0,y,0),w.x=I*.5+.5,w.y=R*.5*y+.5,d.push(w.x,w.y),g++}for(let W=0;W<s;W++){const V=A+W,j=S+W;M===!0?h.push(j,j+1,V):h.push(j+1,j,V),L+=3}l.addGroup(m,L,M===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gc extends ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new U,M=new U,A=new U;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],M),d(e[w+2],A),c(x,M,A,v)}function c(v,x,M,A){const w=A+1,E=[];for(let L=0;L<=w;L++){E[L]=[];const H=v.clone().lerp(M,L/w),y=x.clone().lerp(M,L/w),S=w-L;for(let W=0;W<=S;W++)W===0&&L===w?E[L][W]=H:E[L][W]=H.clone().lerp(y,W/S)}for(let L=0;L<w;L++)for(let H=0;H<2*(w-L)-1;H++){const y=Math.floor(H/2);H%2===0?(f(E[L][y+1]),f(E[L+1][y]),f(E[L][y])):(f(E[L][y+1]),f(E[L+1][y+1]),f(E[L+1][y]))}}function l(v){const x=new U;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const v=new U;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const M=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(M,1-A)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const x=o[v+0],M=o[v+2],A=o[v+4],w=Math.max(x,M,A),E=Math.min(x,M,A);w>.9&&E<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){const M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const v=new U,x=new U,M=new U,A=new U,w=new ot,E=new ot,L=new ot;for(let H=0,y=0;H<r.length;H+=9,y+=6){v.set(r[H+0],r[H+1],r[H+2]),x.set(r[H+3],r[H+4],r[H+5]),M.set(r[H+6],r[H+7],r[H+8]),w.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),A.copy(v).add(x).add(M).divideScalar(3);const S=p(A);_(w,y+0,v,S),_(E,y+2,x,S),_(L,y+4,M,S)}}function _(v,x,M,A){A<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.vertices,t.indices,t.radius,t.details)}}class gs extends Pl{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Pl().fromJSON(s))}return this}}const ig={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Jh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=cg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return ks(r,o,e,a,c,d,0),o}};function Jh(i,t,e,n,s){let r,o;if(s===vg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ll(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ll(r,i[r],i[r+1],o);return o&&$r(o,o.next)&&(Vs(o),o=o.next),o}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($r(e,e.next)||xe(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(i,t,e,n,s,r,o){if(!i)return;!o&&r&&dg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?rg(i,n,s,r):sg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Vs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=og(Ri(i),t,e),ks(i,t,e,n,s,r,2)):o===2&&ag(i,t,e,n,s,r):ks(Ri(i),t,e,n,s,r,1);break}}}function sg(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ji(s,a,r,c,o,l,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rg(i,t,e,n){const s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,_=a>c?a>l?a:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,m=Ha(d,g,t,e,n),v=Ha(_,p,t,e,n);let x=i.prevZ,M=i.nextZ;for(;x&&x.z>=m&&M&&M.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Ji(a,h,c,u,l,f,x.x,x.y)&&xe(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ji(a,h,c,u,l,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Ji(a,h,c,u,l,f,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ji(a,h,c,u,l,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function og(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!$r(s,r)&&$h(s,n,n.next,r)&&Hs(s,r)&&Hs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vs(n),Vs(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function ag(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gg(o,a)){let c=Qh(o,a);o=Ri(o,o.next),c=Ri(c,c.next),ks(o,t,e,n,s,r,0),ks(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cg(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Jh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(mg(l));for(s.sort(lg),r=0;r<s.length;r++)e=hg(s[r],e);return e}function lg(i,t){return i.x-t.x}function hg(i,t){const e=ug(i,t);if(!e)return t;const n=Qh(e,i);return Ri(n,n.next),Ri(e,e.next)}function ug(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ji(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Hs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&fg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function fg(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function dg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ha(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pg(s)}function pg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Ha(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ji(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function gg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_g(i,t)&&(Hs(i,t)&&Hs(t,i)&&xg(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||$r(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $r(i,t){return i.x===t.x&&i.y===t.y}function $h(i,t,e,n){const s=yr(xe(i,t,e)),r=yr(xe(i,t,n)),o=yr(xe(e,n,i)),a=yr(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Mr(i,e,t)||r===0&&Mr(i,n,t)||o===0&&Mr(e,i,n)||a===0&&Mr(e,t,n))}function Mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function yr(i){return i>0?1:i<0?-1:0}function _g(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$h(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function xg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qh(i,t){const e=new Va(i.i,i.x,i.y),n=new Va(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ll(i,t,e,n){const s=new Va(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Va(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Vn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Vn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Il(t),Dl(n,t);let o=t.length;e.forEach(Il);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Dl(n,e[c]);const a=ig.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Il(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Dl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class js extends ge{constructor(t=new gs([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Mg;let x,M=!1,A,w,E,L;m&&(x=m.getSpacedPoints(h),M=!0,f=!1,A=m.computeFrenetFrames(h,!1),w=new U,E=new U,L=new U),f||(p=0,d=0,g=0,_=0);const H=a.extractPoints(l);let y=H.shape;const S=H.holes;if(!Vn.isClockWise(y)){y=y.reverse();for(let tt=0,P=S.length;tt<P;tt++){const gt=S[tt];Vn.isClockWise(gt)&&(S[tt]=gt.reverse())}}const V=Vn.triangulateShape(y,S),j=y;for(let tt=0,P=S.length;tt<P;tt++){const gt=S[tt];y=y.concat(gt)}function I(tt,P,gt){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(P,gt)}const R=y.length,B=V.length;function k(tt,P,gt){let mt,lt,_t;const Bt=tt.x-P.x,Et=tt.y-P.y,C=gt.x-tt.x,b=gt.y-tt.y,G=Bt*Bt+Et*Et,et=Bt*b-Et*C;if(Math.abs(et)>Number.EPSILON){const it=Math.sqrt(G),nt=Math.sqrt(C*C+b*b),Ft=P.x-Et/it,vt=P.y+Bt/it,At=gt.x-b/nt,ee=gt.y+C/nt,ft=((At-Ft)*b-(ee-vt)*C)/(Bt*b-Et*C);mt=Ft+Bt*ft-tt.x,lt=vt+Et*ft-tt.y;const Ct=mt*mt+lt*lt;if(Ct<=2)return new ot(mt,lt);_t=Math.sqrt(Ct/2)}else{let it=!1;Bt>Number.EPSILON?C>Number.EPSILON&&(it=!0):Bt<-Number.EPSILON?C<-Number.EPSILON&&(it=!0):Math.sign(Et)===Math.sign(b)&&(it=!0),it?(mt=-Et,lt=Bt,_t=Math.sqrt(G)):(mt=Bt,lt=Et,_t=Math.sqrt(G/2))}return new ot(mt/_t,lt/_t)}const ht=[];for(let tt=0,P=j.length,gt=P-1,mt=tt+1;tt<P;tt++,gt++,mt++)gt===P&&(gt=0),mt===P&&(mt=0),ht[tt]=k(j[tt],j[gt],j[mt]);const q=[];let J,at=ht.concat();for(let tt=0,P=S.length;tt<P;tt++){const gt=S[tt];J=[];for(let mt=0,lt=gt.length,_t=lt-1,Bt=mt+1;mt<lt;mt++,_t++,Bt++)_t===lt&&(_t=0),Bt===lt&&(Bt=0),J[mt]=k(gt[mt],gt[_t],gt[Bt]);q.push(J),at=at.concat(J)}for(let tt=0;tt<p;tt++){const P=tt/p,gt=d*Math.cos(P*Math.PI/2),mt=g*Math.sin(P*Math.PI/2)+_;for(let lt=0,_t=j.length;lt<_t;lt++){const Bt=I(j[lt],ht[lt],mt);ct(Bt.x,Bt.y,-gt)}for(let lt=0,_t=S.length;lt<_t;lt++){const Bt=S[lt];J=q[lt];for(let Et=0,C=Bt.length;Et<C;Et++){const b=I(Bt[Et],J[Et],mt);ct(b.x,b.y,-gt)}}}const dt=g+_;for(let tt=0;tt<R;tt++){const P=f?I(y[tt],at[tt],dt):y[tt];M?(E.copy(A.normals[0]).multiplyScalar(P.x),w.copy(A.binormals[0]).multiplyScalar(P.y),L.copy(x[0]).add(E).add(w),ct(L.x,L.y,L.z)):ct(P.x,P.y,0)}for(let tt=1;tt<=h;tt++)for(let P=0;P<R;P++){const gt=f?I(y[P],at[P],dt):y[P];M?(E.copy(A.normals[tt]).multiplyScalar(gt.x),w.copy(A.binormals[tt]).multiplyScalar(gt.y),L.copy(x[tt]).add(E).add(w),ct(L.x,L.y,L.z)):ct(gt.x,gt.y,u/h*tt)}for(let tt=p-1;tt>=0;tt--){const P=tt/p,gt=d*Math.cos(P*Math.PI/2),mt=g*Math.sin(P*Math.PI/2)+_;for(let lt=0,_t=j.length;lt<_t;lt++){const Bt=I(j[lt],ht[lt],mt);ct(Bt.x,Bt.y,u+gt)}for(let lt=0,_t=S.length;lt<_t;lt++){const Bt=S[lt];J=q[lt];for(let Et=0,C=Bt.length;Et<C;Et++){const b=I(Bt[Et],J[Et],mt);M?ct(b.x,b.y+x[h-1].y,x[h-1].x+gt):ct(b.x,b.y,u+gt)}}}X(),Q();function X(){const tt=s.length/3;if(f){let P=0,gt=R*P;for(let mt=0;mt<B;mt++){const lt=V[mt];yt(lt[2]+gt,lt[1]+gt,lt[0]+gt)}P=h+p*2,gt=R*P;for(let mt=0;mt<B;mt++){const lt=V[mt];yt(lt[0]+gt,lt[1]+gt,lt[2]+gt)}}else{for(let P=0;P<B;P++){const gt=V[P];yt(gt[2],gt[1],gt[0])}for(let P=0;P<B;P++){const gt=V[P];yt(gt[0]+R*h,gt[1]+R*h,gt[2]+R*h)}}n.addGroup(tt,s.length/3-tt,0)}function Q(){const tt=s.length/3;let P=0;ut(j,P),P+=j.length;for(let gt=0,mt=S.length;gt<mt;gt++){const lt=S[gt];ut(lt,P),P+=lt.length}n.addGroup(tt,s.length/3-tt,1)}function ut(tt,P){let gt=tt.length;for(;--gt>=0;){const mt=gt;let lt=gt-1;lt<0&&(lt=tt.length-1);for(let _t=0,Bt=h+p*2;_t<Bt;_t++){const Et=R*_t,C=R*(_t+1),b=P+mt+Et,G=P+lt+Et,et=P+lt+C,it=P+mt+C;Rt(b,G,et,it)}}}function ct(tt,P,gt){c.push(tt),c.push(P),c.push(gt)}function yt(tt,P,gt){xt(tt),xt(P),xt(gt);const mt=s.length/3,lt=v.generateTopUV(n,s,mt-3,mt-2,mt-1);Vt(lt[0]),Vt(lt[1]),Vt(lt[2])}function Rt(tt,P,gt,mt){xt(tt),xt(P),xt(mt),xt(P),xt(gt),xt(mt);const lt=s.length/3,_t=v.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);Vt(_t[0]),Vt(_t[1]),Vt(_t[3]),Vt(_t[1]),Vt(_t[2]),Vt(_t[3])}function xt(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function Vt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ka[s.type]().fromJSON(s)),new js(n,t.options)}}const Mg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(f,1-g),new ot(_,1-m)]:[new ot(a,1-c),new ot(h,1-u),new ot(d,1-g),new ot(p,1-m)]}};function yg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Qr extends gc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qr(t.radius,t.detail)}}class cs extends ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new U,g=new ot;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const v=m+p,x=v,M=v+n+1,A=v+n+2,w=v+1;a.push(x,M,w),a.push(M,A,w)}}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _c extends ge{constructor(t=new gs([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Vn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const v=g[p];Vn.isClockWise(v)===!0&&(g[p]=v.reverse())}const _=Vn.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const v=g[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){const v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){const v=_[p],x=v[0]+u,M=v[1]+u,A=v[2]+u;n.push(x,M,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return bg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new _c(n,t.curveSegments)}}function bg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Gs extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(_,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sg extends Li{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Yt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class We extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Eg extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tu extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wg extends tu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Bo=new _e,Ul=new U,Nl=new U;class Tg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ul),Nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nl),e.updateMatrixWorld(),Bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ag extends Tg{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cg extends tu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Ag}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Fl=new _e;class Rg{constructor(t,e,n=0,s=1/0){this.ray=new Dh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fl),this}intersectObject(t,e=!0,n=[]){return Ga(t,this,n,e),n.sort(zl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ga(t[s],this,n,e);return n.sort(zl),n}}function zl(i,t){return i.distance-t.distance}function Ga(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ga(r[o],t,e,!0)}}const Ol=new ot;class eu{constructor(t=new ot(1/0,1/0),e=new ot(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ol.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ol).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bl=new U,br=new U;class Pg{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Bl.subVectors(t,this.start),br.subVectors(this.end,this.start);const n=br.dot(br);let r=br.dot(Bl)/n;return e&&(r=Ce(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);const Nr=0,Lg=1,Ig=new U,kl=new Pg,ko=new zn,Hl=new U,Sr=new on;class Dg{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Vl,this.unassigned=new Vl,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new Ug(t[e]));this.compute()}return this}setFromObject(t){const e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){const s=n.geometry;if(s!==void 0){const r=s.attributes.position;if(r!==void 0)for(let o=0,a=r.count;o<a;o++){const c=new U;c.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(c)}}}),this.setFromPoints(e)}containsPoint(t){const e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){const n=this.faces;let s=-1/0,r=1/0;for(let o=0,a=n.length;o<a;o++){const c=n[o],l=c.distanceToPoint(t.origin),h=c.normal.dot(t.direction);if(l>0&&h>=0)return null;const u=h!==0?-l/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,Ig)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}removeAllVerticesFromFace(t){if(t.outside!==null){const e=t.outside;let n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}deleteFaceVertices(t,e){const n=this.removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{const r=s.next;e.distanceToPoint(s.point)>this.tolerance?this.addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{const n=e.next;let s=this.tolerance,r=null;for(let o=0;o<t.length;o++){const a=t[o];if(a.mark===Nr){const c=a.distanceToPoint(e.point);if(c>s&&(s=c,r=a),s>1e3*this.tolerance)break}}r!==null&&this.addVertexToFace(e,r),e=n}while(e!==null)}return this}computeExtremes(){const t=new U,e=new U,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){const a=this.vertices[r],c=a.point;for(let l=0;l<3;l++)c.getComponent(l)<t.getComponent(l)&&(t.setComponent(l,c.getComponent(l)),n[l]=a);for(let l=0;l<3;l++)c.getComponent(l)>e.getComponent(l)&&(e.setComponent(l,c.getComponent(l)),s[l]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}computeInitialHull(){const t=this.vertices,e=this.computeExtremes(),n=e.min,s=e.max;let r=0,o=0;for(let f=0;f<3;f++){const d=s[f].point.getComponent(f)-n[f].point.getComponent(f);d>r&&(r=d,o=f)}const a=n[o],c=s[o];let l,h;r=0,kl.set(a.point,c.point);for(let f=0,d=this.vertices.length;f<d;f++){const g=t[f];if(g!==a&&g!==c){kl.closestPointToPoint(g.point,!0,Hl);const _=Hl.distanceToSquared(g.point);_>r&&(r=_,l=g)}}r=-1,ko.setFromCoplanarPoints(a.point,c.point,l.point);for(let f=0,d=this.vertices.length;f<d;f++){const g=t[f];if(g!==a&&g!==c&&g!==l){const _=Math.abs(ko.distanceToPoint(g.point));_>r&&(r=_,h=g)}}const u=[];if(ko.distanceToPoint(h.point)<0){u.push(gn.create(a,c,l),gn.create(h,c,a),gn.create(h,l,c),gn.create(h,a,l));for(let f=0;f<3;f++){const d=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge(d)),u[f+1].getEdge(1).setTwin(u[d+1].getEdge(0))}}else{u.push(gn.create(a,l,c),gn.create(h,a,c),gn.create(h,c,l),gn.create(h,l,a));for(let f=0;f<3;f++){const d=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge((3-f)%3)),u[f+1].getEdge(0).setTwin(u[d+1].getEdge(1))}}for(let f=0;f<4;f++)this.faces.push(u[f]);for(let f=0,d=t.length;f<d;f++){const g=t[f];if(g!==a&&g!==c&&g!==l&&g!==h){r=this.tolerance;let _=null;for(let p=0;p<4;p++){const m=this.faces[p].distanceToPoint(g.point);m>r&&(r=m,_=this.faces[p])}_!==null&&this.addVertexToFace(g,_)}}return this}reindexFaces(){const t=[];for(let e=0;e<this.faces.length;e++){const n=this.faces[e];n.mark===Nr&&t.push(n)}return this.faces=t,this}nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0;const n=this.assigned.first().face;let s=n.outside;do{const r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}computeHorizon(t,e,n,s){this.deleteFaceVertices(n),n.mark=Lg;let r;e===null?r=e=n.getEdge(0):r=e.next;do{const o=r.twin,a=o.face;a.mark===Nr&&(a.distanceToPoint(t)>this.tolerance?this.computeHorizon(t,o,a,s):s.push(r)),r=r.next}while(r!==e);return this}addAdjoiningFace(t,e){const n=gn.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){const o=e[r],a=this.addAdjoiningFace(t,o);n===null?n=a:a.next.setTwin(s),this.newFaces.push(a.face),s=a}return n.next.setTwin(s),this}addVertexToHull(t){const e=[];return this.unassigned.clear(),this.removeVertexFromFace(t,t.face),this.computeHorizon(t.point,null,t.face,e),this.addNewFaces(t,e),this.resolveUnassignedPoints(this.newFaces),this}cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}compute(){let t;for(this.computeInitialHull();(t=this.nextVertexToAdd())!==void 0;)this.addVertexToHull(t);return this.reindexFaces(),this.cleanup(),this}}class gn{constructor(){this.normal=new U,this.midpoint=new U,this.area=0,this.constant=0,this.outside=null,this.mark=Nr,this.edge=null}static create(t,e,n){const s=new gn,r=new Ho(t,s),o=new Ho(e,s),a=new Ho(n,s);return r.next=a.prev=o,o.next=r.prev=a,a.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){const t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return Sr.set(t.point,e.point,n.point),Sr.getNormal(this.normal),Sr.getMidpoint(this.midpoint),this.area=Sr.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}}class Ho{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}}class Ug{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}}class Vl{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}}class Wa extends ge{constructor(t=[]){super();const e=[],n=[],r=new Dg().setFromPoints(t).faces;for(let o=0;o<r.length;o++){const a=r[o];let c=a.edge;do{const l=c.head().point;e.push(l.x,l.y,l.z),n.push(a.normal.x,a.normal.y,a.normal.z),c=c.next}while(c!==a.edge)}this.setAttribute("position",new jt(e,3)),this.setAttribute("normal",new jt(n,3))}}function Ng(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ge;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Gl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=Gl(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Gl(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new tn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Fg(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,x=a.length;v<x;v++){const M=a[v],A=i.attributes[M];c[M]=new A.constructor(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized);const w=i.morphAttributes[M];w&&(l[M]||(l[M]=[]),w.forEach((E,L)=>{const H=new E.array.constructor(E.count*E.itemSize);l[M][L]=new E.constructor(H,E.itemSize,E.normalized)}))}const d=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),p=d*_;for(let v=0;v<r;v++){const x=n?n.getX(v):v;let M="";for(let A=0,w=a.length;A<w;A++){const E=a[A],L=i.getAttribute(E),H=L.itemSize;for(let y=0;y<H;y++)M+=`${~~(L[u[y]](x)*_+p)},`}if(M in e)h.push(e[M]);else{for(let A=0,w=a.length;A<w;A++){const E=a[A],L=i.getAttribute(E),H=i.morphAttributes[E],y=L.itemSize,S=c[E],W=l[E];for(let V=0;V<y;V++){const j=u[V],I=f[V];if(S[I](o,L[j](x)),H)for(let R=0,B=H.length;R<B;R++)W[R][I](o,H[R][j](x))}}e[M]=o,h.push(o),o++}}const m=i.clone();for(const v in i.attributes){const x=c[v];if(m.setAttribute(v,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),v in l)for(let M=0;M<l[v].length;M++){const A=l[v][M];m.morphAttributes[v][M]=new A.constructor(A.array.slice(0,o*A.itemSize),A.itemSize,A.normalized)}}return m.setIndex(h),m}const Vo=new Map,Go=new Map;function zg(i){return Vo.has(i)||Vo.set(i,new We({color:i,flatShading:!1,roughness:.96})),Vo.get(i)}function An(i,t,e,n,s,r,o,a,c,l){Go.has(i)||Go.set(i,t());const h=new Qt(Go.get(i),zg(e));return h.position.set(n,s,r),h.scale.set(o,a,c),l.add(h),h}const D=(i,t,e,n,s,r,o,a)=>An("box",()=>new ps,t,e,n,s,r,o,a,i),K=(i,t,e,n,s,r,o,a)=>An("rock",()=>new Qr(1,2),t,e,n,s,r,o,a,i);function De(i,t,e,n,s,r,o,a){const c=An("fractured-stone",()=>{const l=[[-.85,-.68,-.52],[.45,-.82,-.76],[.9,-.51,.32],[.32,-.75,.9],[-.72,-.71,.7],[-1,.13,.35],[-.74,.72,-.6],[.46,.93,-.53],[.96,.18,-.39],[.76,.57,.61],[-.18,.65,.89]];return new Wa(l.map(([h,u,f])=>new U(h,u,f)))},t,e,n,s,r,o,a,i);return c.rotation.y=Math.sin(e*13+s*7)*Math.PI,c}const z=(i,t,e,n,s,r,o,a,c=8)=>An("c"+[r,o,a,c],()=>new Jr(r,o,a,c>=8?Math.max(c,24):c),t,e,n,s,1,1,1,i);function Pt(i,t,e,n,s){const r=new U(...n).sub(new U(...e)),o=D(i,t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,r.length(),s);return o.quaternion.setFromUnitVectors(new U(0,1,0),r.normalize()),o}function Og(i,t,e,n,s="#c3653a"){z(i,"#815737",t,e+.68,n,.045,.06,1.36),K(i,"#f5c970",t,e+1.39,n,.09,.12,.09);const r=D(i,s,t+.32,e+1.12,n,.62,.34,.046);r.rotation.z=-.12,D(i,"#ffe8a5",t+.16,e+1.13,n+.028,.07,.22,.015)}function wi(i,t,e,n,s){const r=new Dt;r.position.set(t,0,e),r.scale.setScalar(n),r.rotation.y=s*8,i.add(r),z(r,"#74533c",0,.4,0,.14,.19,.8,5);const o=s>.6?["#356a54","#50875e","#78a064"]:s>.27?["#245b4b","#39775a","#569065"]:["#225645","#346d51","#4a855e"];for(let a=0;a<3;a++){const c=1.03-a*.23,l=An("fir-branches",()=>{const h=[[.02,-.48],[.7,-.46],[.95,-.38],[1,-.29],[.86,-.14],[.62,.12],[.35,.4],[.16,.6],[.015,.74]],u=new Kr(h.map(([d,g])=>new ot(d,g)),32),f=u.attributes.position;for(let d=0;d<f.count;d++){const g=f.getX(d),_=f.getY(d),p=f.getZ(d),m=Math.atan2(p,g),v=Math.cos(7*m+_)*Math.hypot(g,p);f.setXYZ(d,g*(1+.08*v),_-.12*v,p*(1+.08*v))}return u.computeVertexNormals(),u},o[a],0,1.04+a*.53,0,c,1.15-a*.07,c,r);l.rotation.y=a*.42}}function Wl(i,t=1,e){const n=new Dt,s="#d6c5a1",r="#a38c69",o="#885c3d",a="#b27b48";if(z(n,r,0,.12,0,.95,1,.24,8),t>=2)for(let c=0;c<8;c++){const l=c*Math.PI/4;D(n,c%2?r:s,.8*Math.sin(l),.32,.8*Math.cos(l),.62,.32,.27).rotation.y=l}if(i==="arrow"){for(const c of[-.46,.46]){for(const l of[-.46,.46]){const h=z(n,o,c,.89,l,.115,.16,1.43,7);h.rotation.z=c*.15}Pt(n,a,[c,.47,-.48],[c,1.38,.48],.13)}Pt(n,a,[-.5,.49,.48],[.5,1.4,.48],.14);for(let c=-2;c<=2;c++)D(n,c%2?"#ba8853":a,c*.29,1.53,0,.28,.19,1.43);for(const c of[-.64,.64])D(n,o,c,1.8,0,.13,.32,1.44),D(n,"#53755a",c,2,0,.19,.1,1.48);for(const c of t>1?[-.31,.31]:[0]){z(n,"#476b49",c,1.94,0,.17,.26,.55,7),K(n,"#375941",c,2.31,-.02,.24,.28,.24),K(n,"#e2b484",c,2.28,.15,.16,.15,.13);const l=[[c+.25,1.85,.17],[c+.26,2.14,.38],[c+.25,2.47,.17]];Pt(n,"#d4a863",l[0],l[1],.075),Pt(n,"#d4a863",l[1],l[2],.075),Pt(n,"#f0dbab",l[0],l[2],.027)}if(t>=3){for(const c of[-.72,.72])z(n,o,c,2.15,-.55,.075,.1,1.38,7);if(e!==1){for(const c of[-1,1]){const l=D(n,e===0?"#386954":"#808454",0,2.86,-.32+c*.32,1.88,.15,.83);l.rotation.x=c*.46}if(e===0){for(const c of[-.82,.82])K(n,"#70945d",c,2.75,-.22,.5,.43,.6);K(n,"#89a569",0,3.13,-.53,.88,.34,.61)}}else{D(n,o,0,2.6,-.28,.44,.45,.68),D(n,"#94704e",0,2.92,.12,.25,.23,1.55);for(const c of[-1,1])Pt(n,"#cdac73",[0,2.96,.42],[c*.95,2.96,-.07],.15),Pt(n,"#554a3f",[c*.95,2.96,-.07],[0,2.96,-.52],.035)}}}if(i==="barracks"){const c="#495962",l=e===1?"#877968":"#ad9e82",h=e===1?"#ac9781":"#cbbda0",u=.99+t*.16;D(n,"#ac916a",0,.245,0,1.64,.12,1.59);for(let g=0;g<4;g++)D(n,g%2?a:o,0,.32,.37+g*.18,.72,.09,.165);for(const g of[-1,1]){const _=g*.77;if(t===1){for(let m=0;m<5;m++){const v=-.64+m*.27,x=1.03+m%2*.09;z(n,m%2?o:a,_,x/2+.12,v,.14,.155,x-.19,7),z(n,"#c09460",_,x+.1,v,0,.14,.18,7)}D(n,o,_-g*.11,.72,-.11,.12,.12,1.47)}else{D(n,l,_,.71,-.12,.29,.95,1.56),D(n,h,_,1.18,-.12,.36,.13,1.6);for(const m of[-.75,-.29,.16])D(n,h,_,1.35,m,.31,.29,.25)}const p=u+(t===3?.47:.1);if(D(n,t===1?o:l,g*.59,(p+.24)/2,.55,.41,p-.24,.56),D(n,t===1?a:h,g*.59,p,.55,.52,.17,.66),t>=2){D(n,c,g*.59,p-.3,.841,.065,.25,.028);for(const m of[-.19,.19])D(n,h,g*.59,p+.15,.55+m,.46,.22,.2)}}if(D(n,t===1?a:c,0,u,.55,1.26,.24,.36),t>=2)for(const g of[-.3,-.15,0,.15,.3])D(n,c,g,u-.17,.56,.042,.32,.05),z(n,c,g,u-.36,.56,.037,0,.09,4);const f=z(n,"#c6a265",0,u+.04,.77,.22,.22,.065,5);f.rotation.x=Math.PI/2;const d=z(n,e===1?"#7e493a":"#426a77",0,u+.04,.81,.166,.166,.04,5);if(d.rotation.x=Math.PI/2,D(n,l,0,.64,-.71,1.47,.79,.3),e===1){D(n,"#645c54",0,.96,-.43,.98,1.33,.69),D(n,"#413d38",0,.87,-.075,.58,.52,.05),D(n,"#e39449",0,.74,-.035,.4,.21,.04),z(n,"#795f51",.22,1.94,-.54,.21,.33,.9,6),z(n,c,.22,2.43,-.54,.29,.26,.15,6),z(n,"#383939",.22,2.51,-.54,.16,.16,.024,6);for(const g of[-.61,.61])Pt(n,o,[g*.69,1.39,.56],[g,2.14,.53],.1),D(n,c,g,2.19,.53,.41,.25,.26).rotation.z=-g*.31}else{const g=e===0?5:t===1?2:3;D(n,o,0,1.08,-.61,1.39,.15,.17);for(let _=0;_<g;_++){const p=_-(g-1)/2,m=p*.245,v=e===0?2.64-.13*Math.abs(p):1.59+.13*t,x=m+p*.085;Pt(n,a,[m,.36,-.52],[x,v,-.55],.071),z(n,e===0?"#c6d5cb":"#abb7b2",x,v+.12,-.55,0,.091,.29,4)}if(e===0)for(const _ of[-.37,.37]){const p=z(n,"#578b87",_,1.32,-.35,.25,.25,.11,5);p.rotation.x=Math.PI/2}}}if(i==="mage"){z(n,"#80768b",0,.9,0,.47,.82,1.34,7);for(let l=0;l<3;l++){const h=l*Math.PI*2/3,u=Math.cos(h),f=Math.sin(h);Pt(n,"#ada0ae",[u*.78,.31,f*.78],[u*.52,1.42,f*.52],.23)}z(n,"#51465f",0,1.58,0,.81,.55,.25,7),z(n,"#c2a261",0,1.73,0,.8,.79,.09,7);const c=An("astrolabe",()=>new Gs(.7,.068,8,32),"#d6b46d",0,2.28,0,1,1,1,n);if(c.rotation.set(.62,.48,-.34),z(n,"#a878be",0,2.14,0,.39,.035,.59,5),z(n,"#ddbbef",0,2.72,0,.015,.39,.57,5),K(n,"#efca84",0,1.09,.6,.11,.19,.085),t>=2)for(const l of[-.63,.63])z(n,"#686473",l,.83,.27,.21,.34,1.2,6),z(n,"#b99ccb",l,1.65,.27,0,.24,.54,5);if(t>=3){const l=c.clone();if(l.rotation.set(-.62,-.48,.42),n.add(l),e!==void 0){const h=e===0;for(const u of[-.75,.75])if(z(n,h?"#6facc2":"#8570a7",u,1.92,-.18,.29,.13,1.22,5),h)z(n,"#c2edf0",u,2.93,-.18,0,.29,.85,5);else{K(n,"#eec786",u,2.78,-.18,.38,.39,.38);const f=c.clone();f.position.set(u,2.78,-.18),f.scale.setScalar(.66),n.add(f)}}}}if(i==="cannon"){const c=e===0,l=e===1,h=[.31,.5,.69][t-1];z(n,"#82745e",0,h/2,0,1.02,1.12,h,8);for(let _=-2;_<=2;_++)D(n,_%2?o:a,_*.34,h,0,.33,.14,1.76-Math.abs(_)*.19);const u=new Dt;u.position.y=h+.07,u.rotation.y=-.72,n.add(u);const f=c?.53:.4,d=l||c?.68:.49;for(const _ of[-1,1]){const p=_*d;Pt(u,o,[p,f+.23,.18],[p*.53,.12,-.92],.25);const m=D(u,t===3?"#83513c":a,p,f+.11,0,.22,.48,.92);m.rotation.x=-.12;const v=new Dt;v.position.set(p+_*.13,f,.04),v.rotation.y=Math.PI/2,u.add(v),An("gun-wheel",()=>new Gs(1,.18,6,16),"#464945",0,0,0,f*.86,f*.86,f*.86,v);for(let x=0;x<3;x++)D(v,a,0,0,0,.09,f*1.6,.11).rotation.z=x*Math.PI/3;z(v,"#76614a",0,0,0,.13,.13,.28,8).rotation.x=Math.PI/2}const g=l?[-.33,.33]:[0];for(const _ of g){const p=new Dt;p.position.set(_,f+(c?.59:.42),-.06),p.rotation.x=c?.88:1.35;const m=c?.61:l?.29:.34+.035*(t-1);p.scale.set(m,c?.72:.83+t*.07,m),u.add(p),An("gun-casting",()=>new Kr([[0,-.82],[.54,-.79],[.91,-.67],[1,-.46],[.99,-.22],[.9,.1],[.77,.67],[.92,.71],[.95,.89],[.89,.94],[.65,.94],[.63,.5]].map(([v,x])=>new ot(v,x)),20),c?"#524b46":"#414d50",0,0,0,1,1,1,p),z(p,"#171d20",0,.5,0,.64,.64,.02,20),z(p,t===1?"#586265":"#ad804b",0,-.29,0,1.04,1.05,.1,20)}if(t>=2){D(n,o,.36,h+.15,-.66,.82,.15,.55);for(const[_,p,m]of[[.13,0,-.68],[.54,0,-.68],[.35,0,-.4],[.34,.29,-.58]])K(n,"#353d40",_,h+.35+p,m,.21,.21,.21)}if(t===3)for(const _ of[-1,1]){const p=_*.84;D(n,"#9e8970",p,h+.17,-.3,.29,.38,.98);for(const m of[-.67,.06])D(n,"#c9b795",p,h+.45,m,.35,.26,.28)}}return n}function Bg(i,t,e){const n="#859ba2",s="#bdc9c4",r="#31556b",o="#c99d5c";function a(f,d,g,_,p){return An("hero-"+d,()=>{const m=p.flatMap(([M,A,w,E=0])=>Array.from({length:12},(L,H)=>{const y=H*Math.PI/6;return new U(A*Math.sin(y),M,E+w*Math.cos(y))})),v=new Wa(m);v.deleteAttribute("normal");const x=Fg(v);return x.computeVertexNormals(),v.dispose(),x},g,_,0,0,1,1,1,f)}a(i,"mantle",r,0,[[.32,.32,.048,-.28],[.4,.38,.07,-.25],[.91,.26,.09,-.12],[.96,.16,.05,-.11]]),a(i,"skirt","#425a65",0,[[.36,.26,.17],[.4,.29,.19],[.64,.19,.14]]),a(i,"cuirass",n,0,[[.53,.19,.14],[.67,.23,.17],[.82,.3,.21,.015],[.9,.28,.17],[.97,.15,.13]]),a(i,"belt","#655042",0,[[.51,.22,.165],[.57,.22,.17]]),K(i,o,0,.55,.17,.064,.043,.017),a(i,"gorget",s,0,[[.89,.22,.17],[.97,.16,.13]]),a(i,"helm","#94a7aa",0,[[.98,.15,.14],[1.06,.215,.19],[1.23,.235,.205],[1.36,.17,.15],[1.42,.055,.065]]),a(i,"visor-shadow","#303e43",0,[[1.11,.205,.08,.12],[1.23,.22,.095,.13]]),a(i,"brow",s,0,[[1.205,.222,.078,.14],[1.235,.223,.085,.14],[1.27,.194,.065,.13]]),a(i,"bevor",n,0,[[.98,.075,.05,.13],[1.065,.177,.085,.14],[1.15,.214,.075,.14]]),Pt(i,s,[0,1.235,.224],[0,1.115,.236],.035),a(i,"plume-socket",o,0,[[1.37,.083,.08],[1.45,.064,.067]]),a(i,"plume","#a23e38",0,[[1.29,.022,.035,-.34],[1.42,.06,.13,-.24],[1.5,.09,.21,-.13],[1.565,.07,.14,-.1],[1.59,.026,.06,-.14]]);for(const[f,d]of[[e,-1],[t,1]]){const g=d*.3;K(f,"#455664",g,.76,.01,.12,.165,.12),a(f,"pauldron",n,g,[[.79,.147,.144],[.84,.153,.15],[.91,.12,.12],[.945,.05,.06]]),a(f,"bracer",s,d*.345,[[.585,.075,.072,.105],[.71,.098,.09,.055]]),K(f,"#635348",d*.36,.595,.157,.083,.089,.083)}const c=new Dt;c.position.set(-.38,.63,.23),c.rotation.y=-.22,e.add(c);const l=[[-.31,.013,.013],[-.22,.105,.035],[.02,.224,.06],[.205,.208,.039],[.25,.085,.033]];a(c,"shield-rim",o,0,l);const h=a(c,"shield-field",r,0,l);h.scale.set(.87,.88,.92),h.position.z=.017,a(c,"shield-star",s,0,[[-.115,.003,.006,.084],[.025,.045,.014,.086],[.135,.004,.006,.078]]);const u=new Dt;u.position.set(.37,.59,.17),u.rotation.z=-.24,t.add(u),z(u,"#71523f",0,.02,0,.033,.037,.19,8),K(u,o,0,-.095,0,.052,.053,.048),Pt(u,o,[-.13,.082,0],[0,.128,0],.047),Pt(u,o,[0,.128,0],[.13,.082,0],.047),An("hero-sword",()=>new Wa([[-.051,.12,0],[.051,.12,0],[-.052,.27,0],[.052,.27,0],[0,.15,.028],[0,.15,-.028],[0,.835,0]].map(([f,d,g])=>new U(f,d,g))),s,0,0,0,1,1,1,u)}function kg(i,t,e){z(i,"#42628a",0,.54,0,.205,.38,.6,12),z(i,"#93cbce",0,.3,0,.34,.38,.11,12),K(i,"#526fa0",0,.8,0,.27,.32,.22),K(i,"#d7beaa",0,1.15,.08,.2,.23,.17),K(i,"#52769c",0,1.22,-.045,.248,.3,.2);for(const n of[-1,1]){const s=n<0?e:t;K(s,"#d0ded9",n*.27,.84,-.015,.19,.13,.17),K(s,"#547b9c",n*.32,.7,.06,.12,.16,.12),K(s,"#ccae9c",n*.35,.61,.14,.08,.085,.085);const r=K(i,"#e1e8dc",n*.173,1.09,.12,.068,.22,.066);r.rotation.z=n*.17;const o=K(i,"#a4ddd9",n*.19,1.42,-.075,.057,.18,.075);o.rotation.z=-n*.55}Pt(t,"#61566a",[.37,.17,.16],[.42,1.52,.16],.065);for(const n of[-1,1])Pt(t,"#b6cbd0",[.42,1.28,.16],[.42+n*.14,1.53,.16],.052);z(t,"#65c8de",.42,1.51,.16,.125,0,.24,5),z(t,"#cbf6f2",.42,1.71,.16,0,.125,.16,5)}function Hg(i,t,e){K(i,"#554943",0,.71,0,.34,.33,.25),z(i,"#855a41",0,.47,0,.3,.32,.15,10),K(i,"#a86e4d",0,.73,.07,.3,.26,.2),K(i,"#d09c76",0,1.1,.06,.25,.23,.2),z(i,"#585b58",0,1.26,0,.18,.28,.21,10),z(i,"#ba925f",0,1.17,0,.28,.28,.07,10);for(const n of[-1,1]){const s=n<0?e:t;K(s,"#615954",n*.34,.75,0,.17,.19,.18),K(s,"#a37b57",n*.35,.87,0,.21,.13,.2),K(s,"#705341",n*.37,.6,.12,.13,.12,.11);const r=K(i,"#ad5c37",n*.094,.96,.195,.107,.19,.09);r.rotation.z=-n*.19,z(i,"#cf9963",n*.084,.84,.2,.068,.058,.045,8)}Pt(t,"#694a37",[.38,.45,.15],[.48,1.26,.2],.1),D(t,"#4b5254",.48,1.26,.2,.56,.3,.3);for(const n of[-1,1])D(t,"#a17552",.48+n*.24,1.26,.2,.1,.32,.32);D(t,"#f5a451",.48,1.26,.36,.095,.18,.025).rotation.z=.48}function Er(i=!0,t="soldier",e=1,n,s="hero"){const r=new Dt,o=new Dt,a=new Dt;if(i&&s==="frost")kg(r,o,a);else if(i&&s==="forge")Hg(r,o,a);else if(i)Bg(r,o,a);else{D(r,"#39706c",0,.63,0,.6,.55,.4),D(r,"#d5a850",0,.48,.02,.63,.12,.43),K(r,"#e8bb8b",0,1.06,.03,.36,.36,.3),z(r,"#aabec1",0,1.25,0,.24,.37,.29,8),D(r,"#485c64",0,1.12,.29,.44,.083,.03),D(r,"#d7d8c8",0,1.11,.31,.09,.18,.04),K(r,"#438183",0,1.49,-.04,.13,.3,.28);for(const f of[-.34,.34])K(f<0?a:o,"#c0c9bd",f,.82,0,.22,.18,.24);const u=z(a,"#dab46b",-.38,.64,.27,.3,.24,.17,5);if(u.rotation.x=Math.PI/2,D(a,"#416f8b",-.38,.66,.38,.29,.28,.04),D(a,"#eee3a8",-.38,.66,.41,.07,.22,.02),t==="pike"?(Pt(o,"#886338",[.38,.15,.17],[.55,1.97,.36],.085),z(o,"#c6d5c8",.55,2.14,.36,0,.13,.38,4)):t==="hammer"?(Pt(o,"#91623e",[.38,.45,.15],[.58,1.45,.2],.14),D(o,"#766d67",.58,1.48,.2,.64,.34,.36),D(o,"#bb945d",.58,1.48,.2,.16,.36,.38)):(Pt(o,"#dce0cc",[.43,.57,.18],[.58,1.35,.2],.1),D(o,"#d4a344",.45,.71,.18,.3,.09,.11)),e>=2){D(r,"#879a9c",0,.76,.18,.57,.42,.18);for(const f of[-.33,.33])K(f<0?a:o,"#a9b8ae",f,.9,0,.25,.18,.26);D(r,"#517586",0,.58,-.24,.59,.68,.09)}if(e>=3){const f=n===1?"#a78060":"#c4bc93";D(r,f,0,1.17,.28,.58,.18,.11),K(r,n===0?"#469394":n===1?"#a65643":"#b38c53",0,1.6,-.08,.16,.28,.36);for(const d of[-.26,.26])D(r,f,d,1.02,.09,.13,.35,.31);n===1&&D(r,"#71544c",0,.66,.25,.64,.52,.16)}}const c=new Dt;function l(u,f,d){const g=Te(u);return g.children[0].position.set(-f,-d,0),g.position.set(f,d,0),g}for(const u of[-.16,.16]){const f=new Dt;i?(K(f,"#45505a",u*.8,.36,0,.106,.18,.117),K(f,"#83999c",u*.8,.23,.024,.091,.16,.103),K(f,"#abb9b6",u*.8,.33,.077,.093,.08,.083),K(f,"#51473d",u*.8,.095,.058,.1,.085,.16)):(D(f,"#464d4d",u,.22,0,.22,.4,.24),D(f,"#474442",u,.1,.055,.24,.16,.32)),c.add(l(f,u,.43))}const h=l(r,0,.43);c.add(h);for(const[u,f]of[[a,-.34],[o,.34]]){i||K(u,"#a18d72",f,.62,.15,.12,.14,.13);const d=l(u,f,.82);d.position.y-=.43,h.add(d)}return c}function Xl(i,t,e,n){const[s,r,o]=i.children,[,a,c]=o.children,l=Math.max(0,1-(n-e.lastStep)/.12),h=Math.sin(e.walkDistance*5.4)*l,u=t==="hammer"?.6:.38,f=Math.min(1,(n-e.lastStrike)/u),d=f<1?Math.sin(Math.PI*Math.pow(f,.56)):0;s.rotation.x=.64*h+.15*d,r.rotation.x=-.64*h-.2*d,o.position.y=.43+.044*Math.abs(h),o.position.z=d*(t==="pike"?.22:.09),o.rotation.x=.07*l+.18*d,o.rotation.y=(t==="soldier"?.67:.2)*d,a.rotation.x=.38*h-.32*d,c.rotation.x=-.48*h+d*(t==="hammer"?1.98:t==="pike"?1.49:1.25),c.rotation.z=t==="soldier"?.76*d:0,c.position.z=t==="pike"?.37*d:0}function ql(i){const t=new Dt;if(i==="bat"){K(t,"#5e4a69",0,.46,0,.27,.32,.24);for(const s of[-1,1]){const r=K(t,"#96729c",s*.43,.57,0,.52,.14,.31);r.rotation.z=s*.32,z(t,"#6e517d",s*.13,.82,0,0,.13,.36,3)}return t}const e=i==="stone"||i==="king",n=i==="king"?"#78533c":e?"#92a297":i==="wolf"?"#9e8570":"#84a752";for(const s of[-1,1])K(t,"#555b46",s*.16,.17,0,.18,.26,.2),K(t,n,s*.35,.57,0,.18,.28,.18);K(t,e?n:"#866443",0,.5,0,.38,.45,.3),K(t,n,0,.99,0,.36,.36,.32);for(const s of[-1,1]){D(t,"#443b30",s*.13,1.02,.267,.083,.082,.042);const r=z(t,n,s*.35,1.05,0,0,.13,.32,3);r.rotation.z=-s*.9}if(i==="orc"&&(K(t,"#9aa49a",0,1.19,0,.39,.18,.35),D(t,"#899796",-.33,.55,.26,.43,.64,.13)),i==="wolf"&&(K(t,"#656a68",0,.25,.35,.38,.25,.47),K(t,"#757b78",0,.4,.65,.24,.22,.27)),i==="king"){for(const s of[-1,1])Pt(t,"#674531",[s*.22,1.2,0],[s*.49,1.73,0],.14),K(t,"#a9a45a",s*.47,1.66,0,.3,.24,.25);K(t,"#be76b3",0,.63,.25,.14,.24,.08)}return t.scale.setScalar(i==="king"?1.8:e?1.37:i==="orc"?1.12:.83),t}const Vg=new We({vertexColors:!0,flatShading:!1,roughness:.96,side:Ue});function Te(i){i.updateMatrixWorld(!0);const t=[];i.traverse(s=>{if(!(s instanceof Qt))return;const r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(s.matrixWorld),r.deleteAttribute("uv");const o=s.material,a=r.getAttribute("color");if(o.vertexColors&&a)for(let c=0;c<a.count;c++)a.setXYZ(c,a.getX(c)*o.color.r,a.getY(c)*o.color.g,a.getZ(c)*o.color.b);else{const c=new Float32Array(r.getAttribute("position").count*3);for(let l=0;l<c.length;l+=3)o.color.toArray(c,l);r.setAttribute("color",new tn(c,3))}t.push(r)});const e=new Dt,n=Ng(t);if(n){const s=new Qt(n,Vg);s.castShadow=!0,s.receiveShadow=!0,e.add(s)}return t.forEach(s=>s.dispose()),e}const xc={indigo:["#84968a","#b7ac93","#d7c7a3","#728f7e","#97a789"],fossil:["#ab9072","#c5a782","#e3ce9e","#95836d","#b19b7c"],lotus:["#859c83","#b4ad88","#e0cfaa","#779a81","#a1ad91"],dragonforge:["#937a69","#af947f","#ceae92","#766f66","#9e897a"],harvest:["#a59d70","#c6b07e","#e2ce9e","#95a26c","#b3ae80"],observatory:["#868395","#aaa0a6","#cfbec1","#747f83","#9c99a3"],spore:["#84956a","#b3a17a","#d5c39d","#788b68","#9ea881"],bell:["#919e9c","#b0b9ac","#d4d6c3","#849391","#abb9ae"],aerie:["#859689","#b5ac8d","#d9ccab","#7d9588","#9fa99a"],amber:["#99885c","#cba673","#e1c18c","#797651","#a59b70"],marsh:["#627e68","#a29775","#c4b48a","#547f73","#849e80"],salt:["#aba488","#ccc4a7","#ede3c7","#829998","#b3b498"],kiln:["#a17458","#c28c68","#e2b38a","#876f58","#bb8569"],orchid:["#869469","#bcb091","#e1cdb0","#71895d","#aca580"],tide:["#748d89","#a6b1a0","#d1cfb3","#678d86","#a0aaa0"],crown:["#818473","#a5a18e","#c9c3a6","#687758","#999a7f"]},Gg=i=>xc[i];function pn(i,t,e,n,s){D(i,n,t,.95,e,2.55,1.85,1.9);for(const r of[-1,1]){const o=D(i,s,t,2.22,e+r*.55,3.06,.21,1.43);o.rotation.x=r*.52;for(const a of[-1.22,0,1.22])D(i,"#79634a",t+a,.96,e+r*.96,.12,1.85,.1)}D(i,"#4b4a40",t-.55,.65,e+.97,.65,1.3,.08),D(i,"#e4bd76",t+.64,1.13,e+.98,.49,.51,.09),D(i,"#8a7765",t+.84,2.57,e-.44,.42,1.05,.4)}function ni(i,t,e,n){for(let s=0;s<n;s++)D(i,s%2?"#ae8a60":"#997959",t+s*.36,.29,e,.34,.19,1.18);for(const s of[0,(n-1)*.36])for(const r of[-.47,.47])z(i,"#715b48",t+s,.35,e+r,.08,.1,.92,7)}function ji(i,t,e,n,s){const r=new Dt;i.add(r),r.position.set(t,0,e),r.scale.setScalar(n),z(r,"#766348",0,1,0,.19,.34,2.1,7);for(let o=0;o<6;o++){const a=o*2.4,c=Math.cos(a),l=Math.sin(a);Pt(r,"#79664a",[0,1,0],[c,2.3,l],.17),K(r,s?"#8b809c":"#739569",c*.78,2.39,l*.78,.96,.55,.83);for(let h=0;h<3;h++)K(r,s?h%2?"#bba1bb":"#a58dad":h%2?"#93a778":"#809a70",c*(1+.18*h),1.94+h*.09,l+.22*h,.25,.54,.29)}}function Wg(i,t,e){const n=xc[t];if(!n)return;let s=e;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=Qe[Qe.length-1];for(let c=0;c<175;c++){const l=(r()-.5)*28,h=(r()-.5)*17,u=Kt(l,h);if((l/13.7)**2+(h/8.6)**2>.94||ue.some(_=>Nt(_,u)<1.35))continue;const f=Tn(u);if(Nt(u,Ae(f.d,f.lane))<1.24)continue;const d=.23+r()*.67,g=z(i,n[c%2+3],l,.014,h,d,d,.018,9);if(g.scale.z=.4+r()*.4,g.rotation.y=r()*6,c%4===0)De(i,n[4],l,.12,h,d*.42,d*.38,d*.43);else if(c%3===0)for(let _=0;_<3;_++)z(i,n[3],l+_*.09,.13,h+.06*_,0,.065,.24+r()*.23,4).rotation.z=(_-1)*.22}const a=Gn.length?Gn.map(c=>c.points):[Qe];for(const c of a){const l=c[0],h=c[1],u=Math.atan2(h.x-l.x,h.z-l.z),f=new Dt;f.position.set(l.x,0,l.z),f.rotation.y=u,i.add(f);for(const d of[-1,1]){const g=d*1.06;if(t==="amber"||t==="crown"||t==="kiln")for(let _=0;_<3;_++)De(f,n[_%2?0:4],g+d*.28*_,.37+_*.17,-.38*_,.69,.65+_*.26,.81);else z(f,"#856d51",g,.65,0,.1,.15,1.3,7),t==="salt"||t==="tide"?z(f,"#e8d6ad",g,.91,0,.14,.14,.16,8):K(f,t==="marsh"?"#e2be6f":"#b8a1be",g,1.36,0,.19,.25,.18)}}for(let c=0;c<23;c++){const l=c*2.4,h=12.3*Math.cos(l),u=7.7*Math.sin(l),f=Kt(h,u),d=Tn(f);if(!(Nt(f,o)<3.45||Nt(f,Ae(d.d,d.lane))<2.35||ue.some(g=>Nt(g,f)<2.3))&&!i.children.some(g=>Math.hypot(g.position.x-h,g.position.z-u)<1.35&&g.position.y>.45))for(let g=0;g<3;g++){const _=h+.55*Math.cos(g*2.1),p=u+.5*Math.sin(g*2.1),m=.58+r()*.75;t==="amber"||t==="kiln"||t==="tide"||t==="salt"?(De(i,t==="amber"?"#a68b68":t==="kiln"?"#a97155":t==="salt"?"#b5afa0":"#839993",_,m*.36,p,.78,m*.85,.68),t==="amber"&&g===0&&z(i,"#e7b958",_,m+.26,p,.045,.22,.72,5)):t==="crown"?wi(i,_,p,m*.88,g*.21):(z(i,"#817051",_,m*.5,p,.08,.12,m,7),K(i,t==="marsh"?"#779269":"#85966e",_,m+.32,p,.49,m*.72,.48))}}if(t==="indigo"){pn(i,-1.8,-6.7,"#d1bd98","#5a858a");for(const[c,l]of[[1,-6],[2.4,-6.2],[4,-6]])z(i,"#896e54",c,.44,l,.57,.43,.88,12),z(i,"#4f728a",c,.9,l,.47,.47,.04,16);for(const c of[-4,1.4])D(i,"#80694f",c,1.34,6.4,.16,2.68,.16);Pt(i,"#9f8561",[-4,2.57,6.4],[1.4,2.57,6.4],.1),ni(i,-3.8,5.9,13)}else if(t==="fossil"){for(let c=0;c<8;c++){const l=-4+c*.92,h=-6.45+.22*Math.sin(c);De(i,"#c3af8a",l,.42,h,.61,.43,.48);for(const u of[-1,1]){const f=1.26+.45*Math.sin(c*.48);Pt(i,"#cdb998",[l,.38,h],[l+.11,.9,h+u*.92],.2),Pt(i,"#e1cfa8",[l+.11,.9,h+u*.92],[l+.3,f,h+u*.64],.15)}}pn(i,-3,6.6,"#bfaa84","#978468"),ni(i,-5,6,6)}else if(t==="lotus"){for(const[c,l,h]of[[0,-6.35,2.3],[-3,6.5,1.9],[6.8,-5.9,1.35]]){z(i,"#688f8b",c,.035,l,h,h,.06,32).scale.z=.63;for(let u=0;u<8;u++){const f=u*2.4,d=c+Math.sin(f)*h*.73,g=l+Math.cos(f)*h*.42;if(z(i,"#91ac7e",d,.09,g,.3,.3,.035,10),u%3===0)for(let _=0;_<5;_++)K(i,"#d99f9c",d+.12*Math.sin(_*1.26),.19,g+.12*Math.cos(_*1.26),.12,.15,.1)}}ni(i,-2,-5.6,11);for(const c of[-1.1,1.1])for(const l of[-6.9,-5.5])z(i,"#946f54",c,1.05,l,.12,.14,2,8);z(i,"#547b72",0,2.29,-6.2,.55,2,.9,6),z(i,"#74978a",0,2.99,-6.2,.05,.99,.62,6),ji(i,-5.6,6.3,1.05,!1)}else if(t==="dragonforge"){z(i,"#685e59",0,1.06,-6.5,1.28,1.72,2.12,10),z(i,"#a37b58",0,2.2,-6.5,1.37,1.35,.25,10),z(i,"#db8549",0,2.35,-6.5,1.08,1.08,.08,16);for(const c of[-1,1])Pt(i,"#716559",[c*1.35,.2,-6.5],[c*1.7,2.65,-6.5],.44),Pt(i,"#a48a69",[c*1.7,2.65,-6.5],[c*.94,3.28,-6.5],.3);D(i,"#4b4541",0,.75,-5.14,1,.98,.15),D(i,"#df8b4e",0,.55,-5.02,.73,.46,.09);for(const c of[-4,-2,0])De(i,"#736b61",c,.47,6.6,.94,.74,.76);pn(i,5.8,-6.1,"#9f8d7a","#646965")}if(t==="harvest"){z(i,"#c8b698",-1,1.5,-6.4,.91,1.37,3,12),z(i,"#8b6651",-1,3.45,-6.4,0,1.47,1.04,8),D(i,"#695b47",-1,.66,-5.19,.63,1.28,.12),pn(i,4.6,-6.6,"#c6b991","#927657");for(const[c,l]of[[-3,6.4],[1,6.7],[6,-6.1]]){D(i,"#967f56",c,.09,l,2.75,.16,1.35);for(let h=0;h<18;h++){const u=c+(h%6-2.5)*.43,f=l+(Math.floor(h/6)-1)*.39;z(i,"#aa9656",u,.38,f,.035,.05,.58,5),K(i,"#d7b865",u,.68,f,.1,.23,.1)}}}else if(t==="observatory"){z(i,"#817c87",.2,.29,-6.25,1.92,2.24,.58,12),z(i,"#b4a6a0",.2,.81,-6.25,1.48,1.7,.49,12),z(i,"#7a747b",.2,1.24,-6.25,.51,.83,.8,8);for(const[c,l]of[[-4,6.3],[4,6.4],[6,-6.1]])z(i,"#888593",c,.24,l,.65,.89,.48,6),z(i,"#aba2ab",c,1.1,l,.18,.46,1.4,5),K(i,"#b8cdd4",c,1.92,l,.24,.35,.24);pn(i,-4.4,-6.8,"#b0a7a4","#66717e")}else if(t==="spore"){for(const[c,l,h]of[[0,-6.2,3.6],[1.7,-6,2.2],[-1.7,-6.7,1.3],[-4,6.8,2.7],[-2.4,7,1.6],[8,-4.9,2.1]]){const u=h*.49;z(i,"#d5c8a3",c,h*.42,l,.15*h,.12*h,h*.84,9),K(i,"#e2c99d",c,h*.83,l,u,.19*h,u),K(i,"#ac5c50",c,h*.94,l,u*1.04,.29*h,u*1.04);for(let f=0;f<5;f++){const d=f*1.256;K(i,"#e9cc92",c+u*.64*Math.cos(d),h*1.15,l+u*.64*Math.sin(d),u*.115,.055,u*.115)}}ni(i,-2.8,6.2,9),ji(i,6.1,-6.5,.83,!1)}else if(t==="bell"){pn(i,2.75,-6.6,"#b9bbb4","#718089");for(const c of[-1.05,1.05])for(const l of[-7.36,-5.68])D(i,"#9faaa7",c,1.74,l,.48,3.48,.48),D(i,"#d9dfd4",c,3.4,l,.64,.22,.64);D(i,"#806c57",0,3.54,-6.52,2.77,.32,2.24),z(i,"#677783",0,4.17,-6.52,0,2.18,1.36,4).rotation.y=Math.PI/4;for(let c=0;c<6;c++){const l=-4+c*1.43,h=6.75+.3*Math.sin(c);wi(i,l,h,.88+.31*(c%2),c*.22),De(i,"#d8dfd7",l+.48,.15,h,.56,.29,.48)}}else if(t==="aerie"){ni(i,-2.4,-6.2,12),ni(i,-2.4,-7.23,12),pn(i,3.9,-6.17,"#c5b394","#568183");for(const[c,l]of[[-5.5,6.4],[-3.7,6.7],[4,6.8]]){D(i,"#ac865a",c,.46,l,1.05,.91,.85);for(const h of[-.35,.35])D(i,"#71634e",c+h,.49,l,.09,.96,.9)}}if(t==="amber"){for(const c of[-4.8,-3.2])for(const l of[6.2,7.2])Pt(i,"#6e5342",[c,0,l],[c*.94,3.25,l],.22);for(const c of[6.2,7.2])Pt(i,"#ac855c",[-4.8,.45,c],[-3.15,2.9,c],.17),Pt(i,"#ac855c",[-3.2,.45,c],[-4.65,2.9,c],.17);D(i,"#675c4d",-3.8,3.15,6.7,2.5,.32,1.65),z(i,"#8d7354",-3.8,3.61,6.68,.57,.57,.42,16).rotation.x=Math.PI/2,Pt(i,"#514f45",[-3.5,3.9,6.7],[.8,1.05,6.7],.055),pn(i,2,-7,"#bba181","#897255");for(let c=0;c<8;c++)De(i,c%2?"#90755a":"#a78965",-6+c*.8,.38,-6.6,.82,.48+c%3*.2,.76)}else if(t==="marsh"){ni(i,-5.4,5.9,14),pn(i,-.4,6.5,"#b2a382","#687a66"),ji(i,-7.9,-4.9,1.27,!1),ji(i,5.5,-6.3,.88,!1);for(const[c,l]of[[-7.8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]])for(let h=0;h<4;h++)z(i,"#8ea777",c+Math.cos(h*2.1)*.8,.071,l+Math.sin(h*2.1)*.48,.23,.22,.03,9)}else if(t==="salt"||t==="tide"){const c=t==="salt"?-2.9:2.4,l=t==="salt"?-6.6:6.5,h=z(i,"#6e9e9a",c,.027,l,2.8,2.8,.045,32);h.scale.z=.59;for(let _=0;_<5;_++)D(i,"#a6c3b7",c-1.7+_*.8,.056,l+.7*Math.sin(_*2),.53,.012,.075);ni(i,c-2.4,l+1.13,12);const u=new Dt;u.position.set(c,0,l),i.add(u);const f=z(u,"#87694e",0,.29,0,.83,.55,.43,10);f.scale.x=2,f.scale.z=.63,z(u,"#72583f",0,1.63,0,.055,.085,2.8,7);const d=new gs;d.moveTo(.08,2.88),d.lineTo(1.37,.85),d.quadraticCurveTo(.69,.74,.08,.85);const g=new js(d,{depth:.05,bevelEnabled:!1});u.add(new Qt(g,new We({color:t==="salt"?"#e2c797":"#b77759"}))),pn(i,t==="salt"?2:-4,-6.3,"#d0c3a7",t==="salt"?"#70908b":"#827969")}else if(t==="kiln"){pn(i,-3,-6.3,"#bf9679","#925d48");for(let c=0;c<3;c++)for(let l=0;l<6-c;l++)D(i,l%2?"#c88661":"#af7053",-4+l*.54+c*.22,.15+.25*c,-4.9,.5,.23,.35);for(let c=0;c<7;c++){const l=2.2+c*.56,h=6.5;z(i,"#c89166",l,.4,h,.25,.32,.59,12),z(i,"#9b654d",l,.76,h,.2,.14,.16,12)}}else if(t==="orchid"){ji(i,-5.4,-6.3,1.24,!0),ji(i,4.4,6.4,1.08,!0);const c=1,l=-6.4;z(i,"#aaa594",c,.18,l,1.62,1.8,.36,8);for(const h of[-.9,.9])for(const u of[-.77,.77])z(i,"#926e59",c+h,1.18,l+u,.11,.14,2,8);z(i,"#637b75",c,2.44,l,.52,1.9,.85,6),z(i,"#89a09a",c,3.09,l,.05,.92,.58,6),K(i,"#cfb87e",c,3.47,l,.14,.22,.14)}else if(t==="crown")for(let c=0;c<7;c++)wi(i,-6+c*1.15,-6.8+.33*Math.cos(c),.79+.17*(c%3),c*.17)}function Xg(i){if(!xc[i]||i==="crown")return;const t=new Dt;if(i==="indigo"){t.position.set(-1.3,2.54,6.4);for(let n=0;n<5;n++){const s=D(t,n%2?"#739599":"#496e87",-2+n,0,0,.76,1.29,.07);s.geometry=s.geometry.clone().translate(0,-.5,0)}return{model:t,update(n){t.children.forEach((s,r)=>s.rotation.x=.16*Math.sin(n*1.6+r*.8))}}}if(i==="fossil"){for(let n=0;n<3;n++){const s=new Dt;t.add(s);for(const r of[-1,1])Pt(s,"#736354",[0,0,0],[r*.51,.14,-.13],.095)}return{model:t,update(n){t.children.forEach((s,r)=>{const o=n*.33+r*2.1;s.position.set(1+2.3*Math.cos(o),3.15+.26*Math.sin(2*o),-6+.92*Math.sin(o)),s.rotation.y=-o})}}}if(i==="lotus")return t.position.set(-2.7,.13,6.5),z(t,"#997653",0,.13,0,.67,.5,.3,10).scale.set(1.75,1,.52),Pt(t,"#866b4c",[-.5,.4,-.5],[.65,.48,.5],.08),{model:t,update(s){t.rotation.y=.3+.1*Math.sin(s*.4),t.rotation.z=.035*Math.sin(s)}};if(i==="dragonforge"){for(let n=0;n<15;n++)K(t,n%2?"#e3ab68":"#e08a51",0,0,0,.08,.1,.08);return{model:t,update(n){t.children.forEach((s,r)=>{const o=(n*.33+r/15)%1,a=r*2.4+o;s.position.set(Math.cos(a)*(.64+o*.45),2.38+o*2.4,-6.5+Math.sin(a)*.63),s.scale.setScalar(.1*Math.sin(o*Math.PI))})}}}if(i==="harvest"){t.position.set(-1,2.7,-5.36);for(let n=0;n<4;n++){const s=new Dt;t.add(s),s.rotation.z=n*Math.PI/2,D(s,"#795a40",0,.95,0,.1,1.98,.13),D(s,"#e3d6aa",.23,1.31,.015,.42,1.26,.07);for(let r=0;r<3;r++)D(s,"#af9168",.23,.86+r*.4,.07,.47,.045,.04)}return{model:t,update(n){t.rotation.z=n*.38}}}if(i==="observatory"){t.position.set(.2,2.67,-6.25);for(let n=0;n<3;n++){const s=new Qt(new Gs(1.18+n*.11,.065,6,40),new We({color:n===1?"#718d88":"#ba985e"}));s.rotation.set(n*.72,.35+n*.8,.4),t.add(s)}return K(t,"#95b9c7",0,0,0,.45,.45,.45),{model:t,update(n){t.rotation.y=n*.23}}}if(i==="bell")return t.position.set(0,3.35,-6.52),z(t,"#8d7955",0,-.61,0,.32,.57,.95,16),z(t,"#c2a36b",0,-1.11,0,.56,.76,.19,16),K(t,"#695d48",0,-1.31,0,.15,.19,.15),{model:t,update(n){t.rotation.z=.31*Math.sin(n*1.8)}};if(i==="aerie"){const n=K(t,"#c6875e",0,2.95,0,1.28,1.55,1.28);n.rotation.y=.4,z(t,"#e3c18b",0,2.8,0,1.27,1.23,.32,24),D(t,"#937654",0,.77,0,.91,.59,.76);for(const s of[-.4,.4])for(const r of[-.31,.31])Pt(t,"#816e52",[s,1,r],[2*s,2.12,2*r],.045);return{model:t,update(s){t.position.set(-.56,1+.19*Math.sin(s),-6.6),t.rotation.z=.045*Math.sin(.8*s)}}}if(i==="spore"){for(let n=0;n<12;n++)K(t,"#ead297",0,0,0,.06,.085,.06);return{model:t,update(n){t.children.forEach((s,r)=>{const o=(n*.17+r/12)%1;s.position.set(Math.sin(r*2.4+n*.5)*1.7,1+2.7*o,-6.1+Math.cos(r*2.4+n*.4)),s.scale.setScalar(.06*Math.sin(o*Math.PI))})}}}if(i==="amber")return z(t,"#846345",0,0,0,.32,.23,.43,9),z(t,"#5f6258",0,.13,0,.34,.34,.08,9),Pt(t,"#74634f",[-.23,.22,0],[0,.66,0],.045),Pt(t,"#74634f",[.23,.22,0],[0,.66,0],.045),{model:t,update(n){t.position.set(-3.77,1.12+.63*Math.sin(n*.6),6.72)}};const e=i==="salt"?3:10;for(let n=0;n<e;n++){const s=new Dt;if(t.add(s),i==="salt")for(const r of[-1,1])Pt(s,"#f2ead7",[0,0,0],[r*.36,.14,-.08],.085);else if(i==="tide")D(s,"#cfdfc5",0,0,0,.48,.014,.05);else{const r=i==="marsh"?"#f7d974":i==="kiln"?"#ad9986":"#dbc0d2",o=i==="kiln"?.21:i==="marsh"?.062:.09;K(s,r,0,0,0,o,o*(i==="orchid"?.35:1),o)}}return{model:t,update(n){t.children.forEach((s,r)=>{const o=n*.65+r*2.4,a=(n*.19+r*.113)%1;i==="salt"?(s.position.set(-2.7+2.5*Math.cos(o),3+.25*Math.sin(2*o),-6.4+1.1*Math.sin(o)),s.rotation.y=-o,s.rotation.z=.12*Math.sin(o*4)):i==="marsh"?(s.position.set(-6+.8*r+.38*Math.sin(o),.65+.29*Math.cos(o*1.3),6.2+.63*Math.cos(o)),s.scale.setScalar(.7+.3*Math.sin(o*1.7))):i==="kiln"?(s.position.set(1+a*.8,2.4+a*2.1,-6+.15*Math.sin(o)),s.scale.setScalar(Math.sin(a*Math.PI)*(1+a))):i==="orchid"?(s.position.set(-5.4+1.6*Math.sin(r*3)+a,2.8*(1-a),-6.3+.8*Math.cos(o)),s.rotation.z=o,s.scale.setScalar(Math.sin(a*Math.PI))):(s.position.set(2.4+1.9*Math.sin(r*2.8),.067,5.5+a*1.9),s.scale.x=Math.sin(a*Math.PI))})}}}const Se=It.id,yi=Gg(Se),wr=yi?yi.slice(0,3):Se==="mill"?["#a49c5c","#cda65f","#e4c383"]:Se==="stones"?["#8e8686","#c7b6a1","#d8cbbb"]:Se==="beacon"?["#8c9290","#b7aea2","#c9bfb2"]:["#9da06a","#d4b983","#e4c996"],qg=yi?[yi[0],yi[4],yi[0],yi[3]]:Se==="beacon"?["#626e7f","#788392","#556472","#89949d"]:Se==="stones"?["#948982","#a99b90","#998d88","#b9ab9d"]:["#a08b67","#877961","#b19b72","#998964"],Xa=Se==="beacon"?2.9:Se==="mill"?.96:1.48;function nu(i=Se==="outpost"?13.4:15,t=Se==="outpost"?0:It.seed%360*Math.PI/180){return Array.from({length:72},(e,n)=>{const s=n*Math.PI/36,r=Math.cos(s),o=Math.sin(s),a=i/(r**8+o**8)**(1/8),c=.32*Math.sin(9*s+.4+t)+.18*Math.cos(17*s-t);return Kt(r*(a+c),o*(a+c))})}function Yl(i,t,e,n,s=0){const r=new Dt;i.add(r),r.position.set(t,0,e),r.rotation.y=s,r.scale.setScalar(n);for(const o of[-1,1]){D(r,"#a89b94",o*1.04,.13,0,.76,.26,.91);for(let a=0;a<3;a++)D(r,a%2?"#d4cbb5":"#c4bead",o*1.04,.48+a*.5,0,.51,.49,.68);D(r,"#d8cdb2",o*1.04,1.7,0,.72,.18,.83)}for(let o=0;o<9;o++){const a=Math.PI*(o+.5)/9,c=D(r,o===4?"#dfcba1":"#cbc2b3",1.07*Math.cos(a),1.75+1.07*Math.sin(a),0,.48,.46,.71);c.rotation.z=a-Math.PI/2}}function Yg(i,t,e,n,s){const r=new Dt;i.add(r),r.position.set(t,0,e),r.rotation.y=t*.6;const o=7,a=[],c=[],l=(h,u)=>{const f=2*Math.PI*u/o,d=[1,.67,.39,0][h],g=n*d*(1+.14*Math.cos(3*f+t));return[Math.cos(f)*g+h*n*.065,h===0?-.08:h===1?s*.34:h===2?s*(.56+.12*Math.sin(3*f)):s,Math.sin(f)*g*.73]};for(let h=0;h<3;h++)for(let u=0;u<o;u++){const f=l(h,u),d=l(h,u+1),g=l(h+1,u+1),_=l(h+1,u),p=new Yt(h===2?["#edf2ea","#e1e9e8","#d6e2e1"][u%3]:["#76818a","#889198","#74828d","#99a4aa"][u%4]);for(const m of[f,_,g,f,g,d])a.push(...m),c.push(p.r,p.g,p.b)}for(let h=0;h<a.length;h+=18){const u=new ge;u.setAttribute("position",new jt(a.slice(h,h+18),3)),u.computeVertexNormals(),r.add(new Qt(u,new We({color:new Yt(c[h],c[h+1],c[h+2])})))}}function jg(i,t,e,n){z(i,"#866542",t,.48*n,e,.09*n,.16*n,1.04*n,6);for(const[s,r,o,a]of[[0,1.25,0,.85],[-.35,1.13,.13,.55],[.23,1.53,-.1,.6]])K(i,a>.7?"#9eb354":"#b4bd59",t+s*n,r*n,e+o*n,a*n,a*n*.83,a*n*.9);for(let s=0;s<4;s++){const r=s*1.58;K(i,"#c77443",t+Math.sin(r)*.56*n,1.12*n,e+Math.cos(r)*.55*n,.12*n,.13*n,.12*n)}}function Zg(i,t,e,n,s){D(i,"#92774a",t,.025,e,n,.05,s);const r=Math.max(2,Math.floor(n/.36));for(let o=0;o<r;o++){const a=t-n/2+(o+.5)*n/r;D(i,"#c39847",a,.096,e,.19,.14,s*.96);for(let c=0;c<Math.floor(s/.34);c++){const l=e-s*.46+c*.34,h=K(i,(o+c)%3?"#dfb757":"#edcc78",a,.24,l,.13,.24,.18);h.rotation.z=.17}}}function jl(i,t,e,n){const s=new Dt;s.position.set(t,0,e),s.scale.setScalar(n),i.add(s),D(s,"#e3c998",0,.76,0,1.9,1.52,1.48);for(const r of[-1,1]){const o=D(s,"#b16440",0,1.78,r*.45,2.36,.17,1.18);o.rotation.x=r*.55,D(s,"#89623f",r*.83,.74,.77,.15,1.5,.14)}D(s,"#755838",0,.52,.76,.64,1.05,.08),Pt(s,"#b79c69",[-.27,.12,.82],[.27,.92,.82],.09),D(s,"#887a68",.58,2.15,-.25,.25,.74,.29)}function Kg(i){if(Wg(i,Se,It.seed),Se==="salt"){for(const[t,e]of[[-5,6.4],[4,-5.6],[5,6.3]]){D(i,"#998a68",t,.12,e,2.8,.23,1.5);for(const n of[-.85,0,.82])z(i,"#eee6ce",t+n,.62,e,0,.65,.94,5)}for(let t=0;t<7;t++)D(i,"#957957",-3+t*.45,.2,-7,.41,.32,1.45)}else if(Se==="kiln")for(const[t,e]of[[-4,6.5],[1,-6],[6,-5.8]])z(i,"#9f674e",t,.75,e,.86,1.15,1.5,12),z(i,"#b37c57",t,1.72,e,.42,.86,.48,12),z(i,"#865843",t,2.15,e,.42,.44,.46,10),D(i,"#493f36",t,.45,e+.97,.68,.8,.1),D(i,"#e0954a",t,.29,e+1.04,.46,.34,.05);else if(Se==="orchid")for(const[t,e]of[[-7,6],[-2,-6.6],[7,3]]){for(const n of[-1,1])D(i,"#957956",t+n,1,e,.18,2,.22);D(i,"#ac916a",t,2,e,2.5,.18,.52);for(let n=0;n<7;n++)K(i,"#6e8d65",t-1+n*.34,2.12,e,.32,.19,.42),K(i,n%2?"#a58daa":"#b8a0c0",t-1+n*.34,1.86,e+.2,.18,.27+n%3*.12,.18)}else if(Se==="tide")for(const[t,e]of[[0,-6.1]])z(i,"#e1d2ad",t,1.4,e,.64,1.04,2.8,10),z(i,"#a55e4e",t,1.45,e,.84,.91,.45,10),z(i,"#575b53",t,2.84,e,.83,.82,.22,10),z(i,"#ebc474",t,3.25,e,.49,.49,.68,8),z(i,"#885e51",t,3.79,e,0,.76,.48,8);else if(Se==="crown")for(const[t,e]of[[-4,6.8],[1,-6.6],[5,6.2]]){D(i,"#a9a28a",t,1,e,3.2,2,.68);for(const n of[-1.65,1.65])z(i,"#969480",t+n,1.18,e,.58,.72,2.36,8),z(i,"#626f76",t+n,2.8,e,0,.83,1.03,8);for(let n=-1;n<=1;n++)D(i,"#bbb296",t+n,2.18,e,.46,.4,.7)}else if(Se==="amber"){for(const[t,e]of[[-8,-5.6],[-3,-7],[1,-6.5],[5,-5.6],[-8,5.6]])for(let n=0;n<4;n++){const s=.7+n%3*.47,r=z(i,n%2?"#d69745":"#f0b954",t+n*.38,s*.5,e+Math.sin(n),.14,.35,s,5);r.rotation.z=(n-1)*.13}for(const t of[6.45,7.05])D(i,"#675d50",0,.17,t,8,.12,.09);for(let t=-4;t<=4;t+=.6)D(i,"#947957",t,.08,6.75,.19,.12,1);D(i,"#77614b",1,.62,6.75,1.45,.7,.87);for(const t of[.5,1.5])for(const e of[6.39,7.11])z(i,"#463f39",t,.27,e,.21,.21,.14,8).rotation.x=Math.PI/2}else if(Se==="marsh")for(const[t,e]of[[-8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]]){const n=z(i,"#588f89",t,.025,e,1.5,1.55,.05,24);n.scale.z=.63;for(let s=0;s<8;s++){const r=s*2.4,o=t+1.35*Math.cos(r),a=e+.8*Math.sin(r);z(i,"#677f4b",o,.38,a,.035,.055,.76,5),K(i,"#92674c",o,.79,a,.075,.18,.075)}D(i,"#75654c",t+1.4,.76,e,.11,1.52,.11),D(i,"#e7c878",t+1.4,1.5,e,.28,.38,.28),z(i,"#455e56",t+1.4,1.77,e,0,.32,.21,4)}else if(Se==="mill"){for(const[t,e,n,s]of[[-4.5,-4.7,4.3,1.9],[-1,-5.7,2,1.5],[3.8,6.1,3.4,1.7],[.4,6.8,1.9,1.2],[5.3,2.5,1.55,2]])Zg(i,t,e,n,s);for(const[t,e,n]of[[-6,-5.8,.9],[-3,-6.7,.89],[-.4,-7,.86],[6.9,4.6,1],[8.6,4.5,.9],[-10.9,3.6,1],[-11.5,1.5,.86],[1.5,7.3,.85]])jg(i,t,e,n);jl(i,12.3,-6.4,1.18),jl(i,-2.8,-5.95,.88),z(i,"#c3ac75",13.2,1.05,-4.7,.66,.72,2.1,10),z(i,"#a16d49",13.2,2.38,-4.7,0,.85,.65,10);for(const t of[10.8,11.45,12.1])D(i,"#ad8858",t,.29,-6.1,.55,.58,.58)}else if(Se==="stones"){for(const t of[-5.7,-3.38,-1.06])Yl(i,t,-7.05,1.08);Yl(i,-11.9,-1,.94,-1.22);for(const[t,e,n]of[[-9,3.3,1.9],[-9,5.2,2.5],[-6.7,5.2,1.3],[-4.4,5.2,.75],[4.7,6.2,1.8],[6.5,6.2,1.2],[7.35,6.2,.54],[8.8,-5.7,2.3]]){D(i,"#a99c94",t,.16,e,.88,.32,.88),z(i,"#c4beb5",t,n/2+.27,e,.29,.4,n,8),D(i,"#ded1b5",t,n+.34,e,.83,.19,.83);const s=Math.ceil(n*6);for(let r=0;r<s;r++){const o=r/s,a=t+o*3,c=.39-o*.1,l=K(i,r%3?"#627849":"#87955b",t+Math.cos(a)*c,.32+o*n,e+Math.sin(a)*c,.2,.14,.16);l.rotation.z=Math.sin(r)*.6}K(i,"#87935f",t+.24,.08,e+.41,.52,.1,.27)}for(let t=0;t<3;t++)D(i,t%2?"#b6aba4":"#cac2b0",-6.4,.08+t*.13,5.95+t*.28,5.5-t*.38,.16,.71);for(const[t,e]of[[-9.8,-4.7],[8.4,4.2],[4,6.7],[-7.5,6.3]])z(i,"#747057",t,.38,e,.14,.18,.75,5),K(i,"#627963",t,1.3,e,.46,1.25,.47)}else if(Se==="beacon"){for(const[t,e,n,s]of[[-9.9,-4.2,2.25,3.8],[-8.1,-5.7,2.65,5],[-5.9,-6.9,2.15,3.7],[-2.9,-6.9,1.7,4.1],[.1,-7.1,1.6,2.9],[2.9,-6.9,1.8,3.1],[-10,3.1,2,2.8],[-8.4,4.9,1.6,2.1],[6,5.1,1.75,1.6],[8,4.5,1.45,1.35]])Yg(i,t,e,n,s);for(const[t,e]of[[-12,-2.2],[-12,.3],[10.2,-6.1],[13.3,-1.6]])z(i,"#626c76",t,.6,e,.6,.79,1.2,6),z(i,"#82858a",t,1.29,e,.8,.65,.26,6),K(i,"#e18a44",t,1.75,e,.35,.6,.35),K(i,"#ffca68",t+.07,1.66,e+.13,.2,.34,.18);for(const[t,e]of[[10,-4.8],[11,-4.8],[12,-4.8],[12.35,-3.7],[12.55,-2.6]])D(i,"#686d75",t,.56,e,1.05,1.12,.62),D(i,"#b9c6cb",t,1.18,e,1.13,.15,.7);for(const[t,e,n]of[[-8.1,2.8,.82],[-7.8,3.4,.62],[1.5,-6.5,.8],[2.3,-6.2,.6],[5.8,4,.95],[6.5,3.9,.7]])for(let s=0;s<4;s++){const r=s*2.4,o=t+Math.cos(r)*.27*n,a=e+Math.sin(r)*.27*n,c=(.24+.045*s)*n;K(i,s%2?"#566e65":"#647d73",o,c*.54,a,.37*n,c,.32*n),K(i,"#d8e3df",o-.04*n,c*1.21,a,.26*n,c*.4,.23*n)}}}function Jg(i){for(let t=.46;t<hh;t+=.88){const e=Ae(t),n=Ae(t+.15),s=Math.atan2(n.x-e.x,n.z-e.z);for(const r of[-1,1]){const o=D(i,Math.floor(t)%3?"#c7bcb1":"#d5cabb",e.x+r*.31*Math.cos(s),.069,e.z-r*.31*Math.sin(s),.58,.035,.76);o.rotation.y=s}}}const he="#846044",ze="#57473b",Ds="#ad9f80",ls=["#415b61","#536d72","#5c787b"],qn="#964c3b";function hs(i,t,e,n,s,r){const o=Math.max(.12,(t-e)*.45);function a(c,l,h){const u=t*.5*(1-h)+o*h,f=e*.5*(1-h)+.045*h,d=[-u,l*u,u,-l*u][c],g=[l*f,f,-l*f,-f][c],_=.21*Math.pow(Math.abs(l),4)*(1-h)**2;return[d,n+s*(.48*h+.52*h*h)+_,g]}for(let c=0;c<4;c++)for(let l=0;l<4;l++){const h=[];for(let f=0;f<8;f++){const d=f/4-1,g=d+.25,_=l/4,p=_+.25,m=a(c,d,_),v=a(c,g,_),x=a(c,g,p),M=a(c,d,p);h.push(...m,...v,...x,...m,...x,...M),l===0&&Pt(i,r[0],m,v,.105)}const u=new ge;u.setAttribute("position",new jt(h,3)),u.computeVertexNormals(),i.add(new Qt(u,new We({color:r[l%r.length],side:Ue}))),Pt(i,r[0],a(c,-1,l/4),a(c,-1,(l+1)/4),.085)}D(i,r[0],0,n+s+.04,0,o*2+.16,.13,.14);for(const c of[-1,1])Pt(i,r[0],[c*o,n+s,0],[c*(o+.13),n+s+.21,0],.11)}function iu(i,t,e,n){Pt(i,ze,[t,e+.44,n],[t,e+.18,n],.035),K(i,"#ba5040",t,e,n,.2,.24,.18);for(const s of[-1,1])z(i,"#c4a063",t,e+s*.19,n,.12,.12,.055);D(i,"#ce9550",t,e-.3,n,.045,.16,.045)}function mn(i,t,e,n,s=!1){const r=new Dt;r.position.set(i,0,t);const o=s?2.85:2.1;D(r,Ds,0,.2,0,e+.15,.4,o+.12),D(r,s?"#dbc8a5":"#d4bb96",0,n/2+.2,0,e,n,o);for(const a of[-1,1]){for(const l of[-1,1])D(r,qn,a*(e/2-.06),n/2+.2,l*o/2,.16,n,.15);const c=a*e*.31;D(r,ze,c,n*.56,o*.5+.03,.65,.65,.09);for(const l of[-.16,.16])D(r,"#d2a871",c+l,n*.56,o*.5+.09,.055,.58,.05);D(r,he,c,n*.55,o*.5+.1,.67,.07,.06)}if(D(r,ze,0,.72,o/2+.04,.77,1.28,.12),D(r,"#bc9a70",0,.19,o/2+.23,1.13,.18,.55),s){D(r,he,0,1.7,0,e+.15,.18,o+.15),D(r,he,0,1.8,o*.5+.3,e+.32,.16,.79);for(let a=0;a<=8;a++)D(r,he,(a/8-.5)*e,2.09,o/2+.62,.08,.55,.08);D(r,"#ad7851",0,2.35,o/2+.62,e+.18,.1,.12);for(const a of[-1.35,0,1.35])D(r,he,a,2.7,o/2,.14,1.7,.15);D(r,"#8f5c37",0,2.98,o/2+.12,1.55,.52,.16);for(const a of[-e*.43,e*.43])iu(r,a,2.77,o*.5+.49)}for(const a of[-e*.4,0,e*.4])D(r,qn,a,n+.04,o*.5,.28,.16,.3),D(r,"#9a7150",a,n+.16,o*.5,.49,.11,.46);return hs(r,e+.9,o+1.12,n+.26,s?1.18:.87,ls),r}function Zl(i){const t=document.createElement("canvas");t.width=320,t.height=104;const e=t.getContext("2d");e.fillStyle="#63442d",e.fillRect(0,0,320,104),e.strokeStyle="#cea966",e.lineWidth=5,e.strokeRect(7,7,306,90),e.fillStyle="#ffe6ac",e.textAlign="center",e.textBaseline="middle",e.font="bold 76px serif",e.fillText(i,160,55);const n=new W1(t);return n.colorSpace=_n,new Qt(new Ci(1.49,.49),new Mn({map:n}))}function $g(i){const t=new Dt,e="#4b6266",n="#bc965c";t.position.set(i*1.64,.13,1.48),t.rotation.y=-i*.16;for(const r of[-1,1])K(t,ze,r*.095,.19,.035,.094,.18,.12),K(t,e,r*.19,.79,0,.1,.14,.13);z(t,qn,0,.45,0,.18,.24,.3,10);for(let r=0;r<3;r++)z(t,r===0?ze:e,0,.57+r*.094,0,.21+r*.009,.23+r*.009,.12,10);D(t,n,0,.56,.21,.095,.07,.04),K(t,"#d3a17b",0,.99,.026,.16,.18,.15),z(t,e,0,1.12,0,.08,.195,.16,12),z(t,n,0,1.047,0,.193,.196,.035,12),K(t,"#a54336",0,1.26,-.045,.067,.13,.094);const s=i*.28;return Pt(t,he,[s,.16,.12],[s,1.66,.12],.05),z(t,qn,s,1.61,.12,.042,.078,.16,8),z(t,"#bdccca",s,1.79,.12,0,.073,.25,4),Pt(t,e,[i*.18,.78,0],[s,.67,.12],.105),K(t,"#d3a17b",s,.67,.12,.063,.063,.06),K(t,ze,-i*.2,.63,.03,.074,.12,.076),t}function su(i,t=!0){const e=new gs;e.moveTo(-2.85,0),e.lineTo(-1.17,0),e.lineTo(-1.17,1.08),e.absarc(0,1.08,1.17,Math.PI,0,!0),e.lineTo(1.17,0),e.lineTo(2.85,0),e.lineTo(2.66,2.85),e.lineTo(-2.66,2.85),e.closePath();const n=new Qt(new js(e,{depth:2.05,bevelEnabled:!1,curveSegments:16}),new We({color:"#968c79"}));n.position.z=-1.05,i.add(n);for(let s=0;s<11;s++){const r=(s+.5)*Math.PI/11,o=D(i,s%2?"#c2b49b":"#b7a88f",1.31*Math.cos(r),1.08+1.31*Math.sin(r),1.035,.3,.38,.14);o.rotation.z=r}for(const s of[-1,1]){t&&i.add($g(s));for(let o=0;o<3;o++)D(i,"#bcaf98",s*1.3,.19+o*.36,1.035,.28,.34,.14);const r=new Dt;r.position.set(s*1.16,.14,.26),r.rotation.y=-s*.8,i.add(r),D(r,"#823e31",-s*.54,.84,0,1.08,1.7,.16);for(const o of[.4,1.22]){D(r,ze,-s*.54,o,.09,1.06,.085,.05);for(const a of[.23,.55,.86])K(r,"#d1a35d",-s*a,o,.13,.044,.044,.025)}}D(i,"#c0b197",0,2.87,0,5.68,.22,2.37),D(i,"#a76a50",0,3.44,0,3.55,1.03,1.36);for(const s of[-.71,.71]){for(const r of[-1.65,-.57,.57,1.65])D(i,qn,r,3.46,s,.15,1.04,.16);for(const r of[-1.12,0,1.12]){D(i,ze,r,3.48,s,.61,.49,.12);for(const o of[-.17,0,.17])D(i,"#bc925f",r+o,3.48,s*1.12,.047,.45,.04)}}D(i,he,0,3.95,0,4.03,.18,1.65),hs(i,4.83,2.35,4.05,1.03,ls)}const Ws=1.5,ru=12.95*Ws,Hn=i=>6.65+.53*Math.sin(i*.28)-.23*Math.sin(i*.52),Fn=1.7,Us=2.8;function Fr(i){const t=(i-Hn(0))/Us;return Math.max(0,1-t*t)*1.63}function Qg(i){const t=[];for(let n=0;n<58*Ws;n++){const s=-14.5*Ws+n*.5,r=s+.5,o=Hn(s),a=Hn(r);for(const c of[-1,1])Pt(i,Ds,[s,.19,o+c*Fn],[r,.19,a+c*Fn],.15);t.push(s,.181,o-Fn,s,.181,o+Fn,r,.181,a+Fn,s,.181,o-Fn,r,.181,a+Fn,r,.181,a-Fn),n%2===0&&D(i,"#8eb9aa",s,.19,o+.91*Math.sin(n*5),.21+n%4*.09,.012,.032)}const e=new ge;e.setAttribute("position",new jt(t,3)),e.computeVertexNormals(),i.add(new Qt(e,new We({color:"#689f9a"})));for(let n=0;n<20;n++){const s=Hn(0)-Us+n*Us/10,r=s+Us/10,o=.16+Fr(s),a=.16+Fr(r),c=D(i,n%3===0?"#b68959":"#bf9567",0,(o+a)/2,(s+r)/2,2.05,.12,Math.hypot(r-s,a-o)+.018);c.rotation.x=-Math.atan2(a-o,r-s);for(const l of[-.99,.99])if(Pt(i,he,[l,o-.12,s],[l,a-.12,r],.2),Pt(i,"#925b40",[l,o+.51,s],[l,a+.51,r],.083),(n%2===0||n===19)&&D(i,he,l,o+.23,s,.1,.65,.1),n%4===0&&n<17){const h=s+4*(r-s);Pt(i,ze,[l,o-.32,s],[l,.16+Fr(h)-.12,h],.13)}}for(let n=0;n<13;n++)D(i,"#ac845d",4.1+n*.23,.3,9.04,.22,.15,.93);for(const n of[4.1,5.5,6.86])z(i,ze,n,.32,8.62,.075,.085,.61);for(const n of[4.4,4.85])D(i,"#ae895a",n,.61,9.18,.38,.43,.41)}function Kl(i){const t=new Dt,e=[[-1.4,.035,.29],[-1.12,.31,.15],[-.64,.43,.09],[.58,.43,.09],[1.07,.31,.16],[1.43,.026,.34]],n=[],s=[];for(let o=1;o<e.length;o++){const[a,c,l]=e[o-1],[h,u,f]=e[o];n.push(a,l,-c,a,l,c,h,f,u,a,l,-c,h,f,u,h,f,-u);for(const d of[-1,1]){const g=[a,l,d*c],_=[h,f,d*u],p=[h,f-.25,d*u*.59],m=[a,l-.25,d*c*.59];s.push(...g,..._,...p,...g,...p,...m),Pt(t,"#80583e",g,_,.075)}}for(const[o,a]of[[n,"#ba946a"],[s,"#704e39"]]){const c=new ge;c.setAttribute("position",new jt(o,3)),c.computeVertexNormals(),t.add(new Qt(c,new We({color:a,side:Ue})))}if(i){const o=new Qt(new Jr(.39,.39,1.15,14,1,!0,0,Math.PI),new We({color:"#c6a875",side:Ue}));o.position.y=.42,o.rotation.set(0,0,Math.PI/2),t.add(o);for(const a of[-.55,.55])for(const c of[-.35,.35])D(t,he,a,.28,c,.058,.42,.058)}else for(const o of[-.46,.04,.52])K(t,"#b99b6a",o,.24,.03,.28,.18,.25);const r=ou("#547978",!0,0);return r.scale.setScalar(.68),r.position.set(-.89,.16,0),r.rotation.y=Math.PI/2,t.add(r),Pt(t,he,[-.88,.53,.15],[-1.33,.08,.56],.043),Te(t)}function t_(i){const t=ru,e="#ac9676",n="#857e6e";function s(r,o,a){const c=a-o,l=(o+a)/2;D(r,"#928773",l,.28,0,c,.5,.86),D(r,e,l,.92,0,c,1.03,.72),D(r,n,l,1.48,0,c,.14,.82);const h=Math.ceil(c/.88);for(let u=0;u<h;u++)D(r,"#b5a384",o+(u+.5)*c/h,1.67,.23,.49,.32,.33)}for(let r=0;r<4;r++){const o=new Dt;o.rotation.y=r*Math.PI/2,o.position.set(t*Math.sin(o.rotation.y),0,t*Math.cos(o.rotation.y)),i.add(o);const a=r===1?-1.4:r===3?1.4:0,c=r===0?2.65:1.08;if(r===1||r===3){const h=(r===1?-1:1)*Hn(r===1?t:-t),u=[[a-c,a+c],[h-1.9,h+1.9]].sort((f,d)=>f[0]-d[0]);s(o,-t,u[0][0]),s(o,u[0][1],u[1][0]),s(o,u[1][1],t),D(o,e,h,1.55,0,3.84,.55,.75),D(o,n,h,1.88,0,4,.15,.86)}else s(o,-t,a-c),s(o,a+c,t);const l=new Dt;if(l.position.x=a,o.add(l),r===0){su(l);continue}for(const h of[-1,1])D(l,e,h*1.34,1.07,0,.6,2.1,1.44),iu(l,h*1.05,2.05,.82);D(l,qn,0,2.32,0,3.57,.47,1.52),hs(l,4.18,2.2,2.59,.77,ls)}for(const r of[-t,t])for(const o of[-t,t]){const a=new Dt;a.position.set(r,0,o),i.add(a),D(a,e,0,1.03,0,1.65,2,1.65),D(a,n,0,2.06,0,1.91,.2,1.91);for(const c of[-.6,.6])for(const l of[-.6,.6])z(a,qn,c,2.55,l,.09,.105,.9);hs(a,2.48,2.48,3,.83,ls)}}function ou(i,t,e){const n=new Dt;z(n,i,0,.48,0,.16,.225,.45,9),K(n,i,0,.67,0,.19,.16,.14),Pt(n,"#d7bc91",[-.1,.76,.11],[.11,.55,.14],.037),z(n,"#675242",0,.47,0,.193,.198,.062,9);const s=["#d5a37b","#bc8968","#dfb78c"][e%3];K(n,s,0,.9,.02,.155,.18,.15),K(n,"#58493e",0,1.01,-.018,.16,.115,.15),t?z(n,"#c3a06a",0,1.08,0,.045,.26,.14,12):K(n,"#534438",0,1.13,-.065,.084,.091,.085);for(const o of[-1,1])K(n,i,o*.18,.61,.02,.074,.125,.08),K(n,s,o*.19,.49,.045,.062,.068,.065);const r=new Dt;r.add(Te(n));for(const o of[-1,1]){const a=new Dt;K(a,"#544c40",0,-.115,.02,.077,.145,.09);const c=Te(a);c.position.set(o*.09,.27,0),r.add(c)}return r}function bs(i,t,e,n){const s=new Dt;s.position.set(i,0,t),D(s,he,0,.55,0,1.95,.74,.78),D(s,"#b48a59",0,.94,0,2.14,.12,.91);for(const r of[-1,1])D(s,ze,r*.95,.98,-.28,.09,1.95,.09);for(let r=0;r<5;r++){const o=r%2?"#e7d6a9":e,a=D(s,o,(r-2)*.46,1.89,.01,.46,.09,1.32);a.rotation.x=.14,D(s,o,(r-2)*.46,1.72,.65,.46,.16,.075)}for(let r=0;r<3;r++){const o=(r-1)*.62;if(n===3){D(s,he,o,1.04,0,.54,.1,.57);for(const a of[-.14,.12])K(s,"#a1bcb3",o,1.15,a,.17,.075,.083),z(s,"#78958f",o-.19,1.15,a,0,.079,.13,3).rotation.z=-Math.PI/2}else if(n===2)z(s,["#a36548","#997757","#668480"][r],o,1.15,0,.16,.21,.32),z(s,"#544c42",o,1.32,0,.105,.105,.03);else{D(s,"#92704c",o,1.04,0,.57,.11,.64);for(let a=0;a<5;a++){const c=K(s,(n?["#d8b271","#c69959","#e3bc78"]:["#ab5844","#9ba65b","#d09a44"])[r],o+(a%2-.5)*.17,1.15+(a===4?.1:0),(a%3-1)*.14,.125,.11,n?.195:.12);c.rotation.y=a*.5}}}return s}function e_(i){const t=new Ba,e=new Dt,n=i(t);n.castShadow=!0,Object.assign(n.shadow.camera,{left:-33,right:33,top:36,bottom:-36}),n.shadow.mapSize.set(1024,1024),n.shadow.normalBias=.035;const s=nu(15*Ws,.7),r=new gs(s.map(I=>new ot(I.x,-I.z)));for(const[I,R,B]of[["#8c7957",1.28,-1.41],["#afb277",.16,-.14]]){const k=new js(r,{depth:R,bevelEnabled:!0,bevelSize:.12,bevelThickness:.09,bevelSegments:1}),ht=new Qt(k,new We({color:I}));ht.rotation.x=-Math.PI/2,ht.position.y=B,e.add(ht)}for(let I=0;I<8;I++)for(let R=0;R<21;R++){const B=(R-10)*.92+I%2*.35,k=-.52+I*.48,ht=D(e,["#cdb791","#dac29a","#d3bc94","#d5bf9a"][(R*7+I*3)%4],B,.115,k,.9,.08,.46);ht.rotation.y=Math.sin(R*11+I)*.022}e.add(mn(-3.25,-2.88,4.3,3.15,!0),mn(1.38,-3.17,3.36,2.12),mn(5.25,-3.45,3.16,2.48));const o=Zl("酒 楼");o.position.set(-3.25,2.98,-2.88+1.425+.209),t.add(o);for(const[I,R,B,k]of[[1.38,-3.17,1.86,"茶 肆"],[5.25,-3.45,2.1,"绸 庄"]]){const ht=Zl(k);ht.position.set(I,B,R+1.12),t.add(ht)}e.add(bs(-7.32,-1.3,"#a45e4c",0),bs(1.5,-.89,"#698e7a",1),bs(6.12,-.89,"#b1874e",2));const a=bs(4.5,3.54,"#738992",0);a.rotation.y=Math.PI,e.add(a);for(const[I,R]of[[-5.5,.05],[-3.66,.1]]){z(e,he,I,.45,R,.075,.12,.68),z(e,"#b58b5d",I,.81,R,.42,.42,.1);for(const B of[-1,1])z(e,he,I+B*.59,.33,R,.18,.15,.4);z(e,"#a37a50",I,.95,R,.075,.09,.19)}for(const[I,R]of[[-6.2,-2.15],[-5.9,-2.66],[3.65,-2.36],[7.8,-1.7]]){z(e,"#997247",I,.51,R,.29,.32,.78);for(const B of[.3,.74])z(e,"#5d6154",I,B,R,.318,.318,.06)}for(const[I,R,B]of[[-8.7,-3.3,.78],[8.7,-3.6,.88],[-8.8,3.3,.6],[8.9,3,.55],[-.3,-4.6,.69]])wi(e,I,R,B,1);for(const[I,R]of[[-7,3.76],[-6.48,3.88],[-2.26,4.28],[-1.78,4.25],[7.32,3.94],[7.9,3.85],[8.43,-2.47]]){K(e,"#84955f",I,.22,R,.31,.2,.25),K(e,"#98a467",I+.14,.25,R-.06,.22,.18,.2);for(const B of[-.12,.09])K(e,"#d9b16f",I+B,.39,R+.09,.042,.048,.044)}const c=(I,R,B,k)=>D(e,"#cbb68d",I,.105,R,B,.065,k);for(const I of[-10.5,10.5])c(I,.5,1.65,22.8);for(const I of[-7,10.4])c(0,I,22.5,1.65);c(0,7.3,2,12),c(0,-5.4,1.3,3.2),c(-11.5,1.4,4,2.1),c(11.5,1.4,4,2.1),c(0,-16.2,1.65,6.9),c(0,16.4,2.05,6.7);for(const I of[-1,1])c(I*16,1.4,7.2,2.1),c(I*13.6,-6.2,1.4,16.5),c(I*13.6,13.5,1.4,7.3);c(0,-14.25,34.5,1.45),c(0,14.1,34.5,1.65),c(0,-7,32,1.35),c(0,10.4,32,1.35);for(const I of[-13,-7,6,12.4]){const R=mn(I,-17,4.1,2.05);e.add(R),D(R,he,0,.6,1.52,3.2,.16,.63);for(const B of[-1.38,1.38])D(R,ze,B,.34,1.52,.12,.5,.43);for(let B=0;B<5;B++)for(let k=0;k<2+B%3;k++)D(R,["#526e72","#bc9a68","#a66d56"][(B+k)%3],-1.22+B*.59,.71+k*.075,1.5,.4,.07,.35)}for(const I of[-14.8,-8.4,7.3,14.8]){const R=mn(I,17,4.45,1.93);R.rotation.y=Math.PI,e.add(R);for(const B of[-1,1]){D(R,he,B*1.25,.35,1.54,.79,.57,.68);for(const k of[-.24,.24])D(R,ze,B*1.25+k,.35,1.54,.055,.6,.7)}}for(const I of[-1,1]){const R=mn(I*16.45,-10.8,3.85,3.18,!0);R.rotation.y=-I*Math.PI/2,e.add(R);const B=mn(I*16.45,-3.05,3.65,2.18);B.rotation.y=R.rotation.y,e.add(B)}const l=new Dt;l.position.set(-15.8,0,11.97),e.add(l),D(l,Ds,0,.27,0,3.9,.44,2.15);for(const I of[-1.64,0,1.64])for(const R of[-.85,.85])z(l,qn,I,1.42,R,.11,.14,1.95),D(l,he,I,2.39,R,.48,.16,.41);hs(l,4.65,2.9,2.48,.88,ls);for(const I of[-1.15,1.15])D(l,he,I,.76,-.72,1.6,.16,.46);const h=15.8,u=Hn(h)-Fn+.12;e.add(mn(h,u-1.55,3.8,2.29));const f=new Dt;z(f,ze,0,0,0,.16,.16,1.25).rotation.x=Math.PI/2;for(let I=0;I<12;I++){const R=I*Math.PI/6,B=(I+1)*Math.PI/6,k=Math.cos(R),ht=Math.sin(R);for(const q of[-.31,.31])Pt(f,he,[k,ht,q],[Math.cos(B),Math.sin(B),q],.11),I%2===0&&Pt(f,ze,[0,0,q],[k,ht,q],.083);D(f,"#ad8157",k,ht,0,.24,.1,.81).rotation.z=R}const d=Te(f);d.position.set(h,1.19,u),t.add(d);const g=mn(-8.4,-10.6,3.25,1.95);g.position.y=.38,e.add(g);for(const I of[-9.7,-7.1])for(const R of[-11.5,-9.7])D(e,Ds,I,.32,R,.48,.6,.48);for(const I of[-5.6,-3.9])z(e,"#ba956a",I,1.13,-11.3,.63,.7,2),z(e,"#ac7950",I,2.41,-11.3,.05,.87,.72);for(let I=0;I<4;I++){D(e,"#98784f",-4.7,.16,-9.7+I*.35,3.35,.15,.26);for(let R=0;R<12;R++){const B=-6.2+R*.27,k=-9.7+I*.35;z(e,"#be9b51",B,.43,k,.025,.036,.48,5),K(e,"#dbb967",B,.69,k,.075,.16,.08)}}const _=new Dt;_.position.set(.25,0,-10.8),e.add(_),D(_,Ds,0,.36,0,3.28,.64,2.65);for(const I of[-1.16,1.16])for(const R of[-.92,.92])z(_,qn,I,1.85,R,.125,.15,2.42),D(_,he,I,2.97,R,.48,.22,.44);z(_,"#aa5b40",0,1.95,0,.67,.67,1.12).rotation.x=Math.PI/2,z(_,"#dec195",0,1.95,.58,.62,.62,.08).rotation.x=Math.PI/2,D(_,ze,0,1.15,0,1.52,.17,1),hs(_,3.88,3.23,3.09,1.06,ls),e.add(mn(4,-10.9,3.35,2.21),mn(8.5,-11.2,3.6,1.95)),K(e,"#b07657",7.4,.94,-8.7,.91,.95,.78),z(e,"#996c52",7.6,1.93,-8.85,.27,.39,1.02),K(e,"#654c40",7.38,.69,-8.03,.39,.45,.12);for(let I=0;I<5;I++)z(e,I%2?"#ac795c":"#688c8a",8.7+I*.25,.41,-8.52+I%2*.37,.12,.22,.49);for(const I of[3,5.5])D(e,he,I,1.08,-8.7,.09,1.96,.09);D(e,he,4.25,1.99,-8.7,2.7,.09,.09);for(let I=0;I<3;I++)D(e,["#ba7767","#668e91","#cba561"][I],3.42+I*.76,1.46,-8.7,.61,1.04,.07);for(const I of[-8.4,-5.7,-3])for(const R of[9,11.45]){z(e,he,I,.69,R,.13,.18,1.18),K(e,"#738d60",I,1.56,R,.77,.81,.72),K(e,"#93aa6b",I-.23,1.86,R+.07,.55,.51,.52);for(const B of[-1,1])K(e,"#bc6550",I+B*.44,1.63,R+.51,.105,.11,.1)}for(const I of[-8,-5.6,-3.2])D(e,he,I,.52,9.67,2.22,.11,.12);for(const I of[-9.1,-6.8,-4.4,-2.12])D(e,he,I,.49,9.67,.13,.74,.14);for(let I=0;I<19;I++)for(let R=0;R<3;R++)D(e,["#b5a995","#bfb39d","#c9bda6"][(I+R)%3],(R-1)*.69,.144,3.36+I*.61,.675,.035,.596);Qg(e);const p=Kl(!0);t.add(p);let m=-.83;const v=Kl(!1);v.position.set(5.7,.33,Hn(5.7)+1.14),v.rotation.y=.09,t.add(v),e.add(bs(6.95,9.64,"#60878d",3)),t_(e);const x=new Dt;x.position.set(0,.16,ru+1.92),x.rotation.x=-Math.PI/2,t.add(x);const M=new Mn({color:"#55ead7",transparent:!0,opacity:.56,depthWrite:!1});x.add(new Qt(new mc(.85,48),M));const A=new Mn({color:"#ffdd8a"}),w=new Mn({color:"#b7fff0"});x.add(new Qt(new cs(.89,.98,48),A));const E=new Dt;E.position.z=.012,x.add(E);for(let I=0;I<4;I++)E.add(new Qt(new cs(.65,.76,16,1,I*Math.PI/2,1.08),w));const L=new U,H=document.getElementById("town-portal");c(0,13.13,2.05,2.84),c(0,-12.95,1.5,1.75),c(-1.13,-12.22,3.55,.9),c(-2.52,-9.68,1.04,5.6);for(const[I,R]of[[-12,-10],[-11.88,-6],[-11.7,3.7],[-10,12.1],[-6.6,11.72],[3.2,11.66],[12,10.5],[12,-9.6],[4,-11.99],[-2,-11.94]])wi(e,I,R,.72,2),K(e,"#8e9772",I+.62,.31,R+.36,.4,.33,.39);for(const[I,R]of[[-12.1,.45],[12,-1.35]]){D(e,he,I,.6,R,1.06,.15,1.51);for(const B of[-1,1])z(e,ze,I+B*.6,.5,R,.4,.4,.11,12).rotation.z=Math.PI/2,z(e,"#bf9864",I+B*.67,.5,R,.12,.12,.12,8).rotation.z=Math.PI/2,D(e,"#ac835b",I+B*.49,.83,R,.09,.42,1.53),Pt(e,he,[I+B*.4,.59,R+.48],[I+B*.4,.31,R+1.63],.087);for(const B of[-.43,.05,.42])K(e,"#c2a77b",I,.83,R+B,.39,.21,.24)}for(const I of[-11.95,11.95])for(const R of[-7.6,-4.9,3.5,9.65]){for(const B of[-.97,.97])D(e,he,I,.55,R+B,.15,.96,.15);for(const B of[.4,.76])D(e,"#ac8960",I,B,R,.1,.1,2.08);K(e,"#88996a",I-.28,.32,R-.62,.41,.26,.35)}t.add(Te(e));const S=["#587f76","#a7614e","#6e7793","#ad894f","#7f9161","#a37484"].map((I,R)=>ou(I,R%2===0,R));for(const[I,R,B]of[[0,-7.4,-1.87],[1,1.46,-1.5],[2,6.16,-1.52],[3,4.4,4.15],[4,-4.9,.28],[5,-3.05,.13],[2,6.7,10.22],[3,5.73,9]]){const k=S[I].clone();k.position.set(R,.12,B),k.rotation.y=I===3?Math.PI:-.24,t.add(k)}const W=Array.from({length:36},(I,R)=>{const B=S[R%S.length].clone();t.add(B);const k=R%2?-1:1,ht=R%3===0?-7.3:R%3===1?1.55:6.12,q=.69+R%5*.43;let J=[[-8.8,q],[ht-.45,q],[ht,.17],[ht+.49,q],[8.65,q+.1],[8.85,2.91],[-8.75,2.95],[-8.8,q]];if(R>=17&&(J=R%2?[[-10.5,1.4],[-10.5,-7],[-8,-7],[2,-7],[10.5,-7],[10.5,1.4],[-10.5,1.4]]:[[0,2.45],[0,10.4],[4.6,10.4],[5.45,9.25],[4.4,10.17],[.32,10.4],[.32,2.45],[0,2.45]]),R>=27){const at=R%2?13.6:-13.6;J=R%3?[[at,1.4],[at,-14.25],[0,-14.25],[-at,-14.25],[-at,1.4],[at,1.4]]:[[0,10.4],[at,10.4],[at,14.1],[0,14.1],[0,10.4]]}return k<0&&J.reverse(),{model:B,route:J,index:R%(J.length-1),progress:R*.37%1,wait:0,speed:.77+R%4*.11,phase:R*1.7}}),V=Math.hypot(4,23.1),j=Math.atan2(4,23.1);return(I,R,B,{angle:k,zoomCenter:ht,camera:q})=>{E.rotation.z+=R*.85,M.opacity=.5+.16*Math.sin(E.rotation.z*3),d.rotation.z+=R*.42,m+=R*.071;const J=16.5*Math.sin(m),at=16.5*Math.cos(m),dt=Hn(J)-.32+.48*Math.cos(m);p.position.set(J,.33+.016*Math.sin(m*28),dt),p.rotation.y=-Math.atan2((.1484*Math.cos(J*.28)-.1196*Math.cos(J*.52))*at-.48*Math.sin(m),at);for(const xt of W){const Vt=xt.route[xt.index],tt=xt.route[xt.index+1];xt.wait<=0?(xt.progress+=R*xt.speed/Math.max(.01,Math.hypot(tt[0]-Vt[0],tt[1]-Vt[1])),xt.phase+=R*xt.speed*10):xt.wait-=R;const P=Math.min(1,xt.progress),gt=xt.wait>0?0:Math.sin(xt.phase),mt=Vt[0]+(tt[0]-Vt[0])*P,lt=Vt[1]+(tt[1]-Vt[1])*P,_t=Math.abs(mt)<.97?Fr(lt)+.055*(Math.abs(lt-Hn(0))<Us?1:0):0;xt.model.position.set(mt,.16+_t+.025*Math.abs(gt),lt),xt.model.rotation.y=xt.wait>0&&Vt[1]===.17?Math.PI:Math.atan2(tt[0]-Vt[0],tt[1]-Vt[1]),xt.model.children[1].rotation.x=gt*.46,xt.model.children[2].rotation.x=-gt*.46,xt.progress>=1&&(xt.progress=0,xt.index=(xt.index+1)%(xt.route.length-1),tt[1]===.17&&(xt.wait=1.7))}const{clientWidth:X,clientHeight:Q}=I.domElement,ut=Ws*Math.max(19.2,X/B*11.9),ct=ut*Q/X,yt=j+k;q.position.set(V*Math.sin(yt),15,-.1+V*Math.cos(yt)),q.lookAt(0,.68,-.1),q.left=(ht.x-1)*ut,q.right=(ht.x+1)*ut;const Rt=ht.y-(Q-B)/Q/q.zoom;q.top=(Rt+1)*ct,q.bottom=(Rt-1)*ct,q.updateProjectionMatrix(),I.render(t,q),L.copy(x.position).project(q),H.style.left=(1+L.x)*X/2+"px",H.style.top=(1-L.y)*Q/2+"px",H.style.setProperty("--portal-hit-size",Math.max(44,X*q.zoom/ut)+"px")}}const zr={arrow:{color:"#ffe8a1",force:.5},mage:{color:"#ddb0ff",force:.72},cannon:{color:"#ffbd69",force:1.18},melee:{color:"#fff0bb",force:.61},claw:{color:"#e8a787",force:.55},shield:{color:"#a4efff",force:.94},blast:{color:"#ffae69",force:1.35}},n_={arrow:["#d5ac65","#a8d98c","#ffdc72","#9ae7a0","#ffe5a0"],mage:["#bc89dc","#a9a4ff","#eca8fa","#9debff","#ffe5a1"],cannon:["#6e6356","#df9d58","#ff9952","#ffb14e","#f8d586"],melee:["#fff0bb","#c0dcde","#e9c881","#a4ebe5","#f3aa75"]};function qa(i,t,e){return i!=="arrow"&&i!=="mage"&&i!=="cannon"&&i!=="melee"?zr[i].color:n_[i][e===void 0?t-1:3+e]}const Jl=.19,Ss=.21,Fe=.85,i_=i=>i==="bat"?1.05+.6*Fe:i==="king"?2*Fe:i==="stone"?1.25*Fe:.75*Fe;class s_{constructor(t,e){this.canvas=document.createElement("canvas"),this.ctx=this.canvas.getContext("2d"),this.hits=[],this.swings=[],this.recent=new Map,this.clock=0,this.serial=0,this.stop=0,this.lastStop=-1,this.shake=0,this.shakeAge=1,this.width=1,this.screenHeight=1,this.ratio=1,this.labelScale=1,this.projected=new U,this.camera=e,this.canvas.className="combat-layer",this.canvas.setAttribute("aria-hidden","true"),t.append(this.canvas)}resize(t,e,n){this.width=t,this.screenHeight=e,this.ratio=n,this.labelScale=rn.clamp(Math.min(t,e)/480,.8,1.15),this.canvas.width=Math.round(t*n),this.canvas.height=Math.round(e*n)}reset(){this.hits.length=this.swings.length=0,this.recent.clear(),this.stop=this.shake=0,this.lastStop=-1,this.clock=0,this.shakeAge=1}attack(t){this.swings.length>=96&&this.swings.shift(),this.swings.push({...t,age:0})}impact(t){const e=zr[t.kind].force,n=t.p.x-t.source.x,s=t.p.z-t.source.z,r=Math.hypot(n,s),o=this.serial++,a={...t,force:e,age:0,dx:r>.01?n/r:-Math.sin(t.facing),dz:r>.01?s/r:-Math.cos(t.facing),lane:(o%5-2)*5,seed:o};this.hits.length>=160&&this.hits.shift(),this.hits.push(a),this.recent.set(t.id,a);const c=.015+e*.033;(this.clock-this.lastStop>.21||this.clock===this.lastStop)&&(this.stop=Math.max(this.stop,c),this.lastStop=this.clock);const l=e*e*1.5;(this.shakeAge>.12||l>=this.shake)&&(this.shake=l,this.shakeAge=0)}get holding(){return this.stop>0}advance(t){const e=Math.min(t,this.stop);this.stop-=e,this.clock+=t,this.shakeAge+=t;for(const n of this.hits)n.age+=t;for(const n of this.swings)n.age+=t;this.hits=this.hits.filter(n=>n.age<.91),this.swings=this.swings.filter(n=>n.age<Jl);for(const[n,s]of this.recent)s.age>.31&&this.recent.delete(n);return t-e}contact(t){return this.recent.get(t)}deathPoses(){return this.recent.values()}pose(t,e){if(t.scale.setScalar(Fe),t.rotation.z=0,!e)return;const n=e.age,s=e.force,r=e.type==="king"?.54:e.type==="stone"?.74:1,o=n<.068?.27+.73*Math.sin(n/.068*Math.PI/2):Math.cos((n-.068)*21)*Math.exp(-(n-.068)*17),a=o*.28*s*r;t.position.x+=e.dx*a,t.position.z+=e.dz*a;const c=n<.045?1:Math.cos((n-.045)*29)*Math.exp(-(n-.045)*17),l=1-.31*s*r*c,h=1/Math.sqrt(l);t.scale.set(h,l,h).multiplyScalar(Fe),t.rotation.z=-.14*s*o*(e.dx*Math.cos(e.facing)-e.dz*Math.sin(e.facing)),e.lethal&&t.scale.multiplyScalar(Math.max(.001,1-Math.max(0,n-.075)/.14))}shakeCamera(){var s;if(this.shakeAge>=.12){(s=this.camera.view)!=null&&s.enabled&&this.camera.clearViewOffset();return}const e=this.shake*(1-this.shakeAge/.12)**2,n=this.shakeAge;this.camera.setViewOffset(this.width,this.screenHeight,Math.cos(n*130)*e,Math.sin(n*154+.7)*e*.68,this.width,this.screenHeight)}pixel(t,e){const n=this.projected.set(t.x,e,t.z).project(this.camera);return{x:(n.x+1)*this.width*.5,y:(1-n.y)*this.screenHeight*.5}}draw(t){const e=this.ctx;e.setTransform(this.ratio,0,0,this.ratio,0,0),e.clearRect(0,0,this.width,this.screenHeight);for(const n of t){if(!["heal","shield","burst","blast"].includes(n.type))continue;const s=n.age/Ja,r=this.pixel(n.p,.18);e.save(),e.translate(r.x,r.y),e.scale(this.labelScale,this.labelScale),e.globalAlpha=Math.sin(Math.PI*Math.min(1,s))*.85;for(let o=0;o<6;o++){const a=o*Math.PI/3+n.p.x,c=5+14*s,l=Math.cos(a)*c,h=Math.sin(a)*c*.5;if(n.type==="heal"){e.fillStyle=o%2?"#a6ecab":"#e3ffd7";const u=h-(9+o%3*4)*s;e.fillRect(l-3,u-1,6,2),e.fillRect(l-1,u-3,2,6)}else n.type==="shield"?(e.strokeStyle="#c1f4ff",e.beginPath(),e.moveTo(l-3,h-6),e.lineTo(l-2,h-1),e.lineTo(l,h+1),e.lineTo(l+2,h-1),e.lineTo(l+3,h-6),e.closePath(),e.stroke()):(e.fillStyle="rgba(99,83,65,.45)",e.beginPath(),e.arc(l,h-9*s,2+4*s,0,Math.PI*2),e.fill(),e.fillStyle=o%2?"#ffbb60":"#fff0af",e.fillRect(1.4*l,h-14*Math.sin(Math.PI*s),2.5,2.5))}e.restore()}for(const n of this.swings){const s=n.age/Jl,r=n.kind==="melee"||n.kind==="claw"||n.kind==="shield",o=this.pixel(n.source,n.height*(r?Fe:1)),a=this.pixel(n.target,.7*Fe),c=Math.atan2(a.y-o.y,a.x-o.x);e.save(),e.translate(o.x,o.y),e.rotate(c),e.globalAlpha=1-s;const l=n.level??1,h=l>1?qa(n.kind,l,n.branch):zr[n.kind].color;if(e.strokeStyle=e.fillStyle=h,r)e.lineWidth=3*(1-s)+1,e.beginPath(),n.kind==="melee"&&n.branch===0?(e.moveTo(-3,0),e.lineTo(15+7*s,0)):(e.arc(0,0,6+s*11,-1.25+s,1+s),l>=2&&(e.moveTo(0,-5),e.arc(0,0,5+s*6,-Math.PI/2,.9+s))),e.stroke();else if(n.kind==="mage")e.lineWidth=2,e.beginPath(),e.arc(0,0,3+9*s,0,2*Math.PI),e.stroke();else{const u=(n.kind==="arrow"?9:18)*(1-s);e.beginPath(),e.moveTo(-2,-3),e.lineTo(u,0),e.lineTo(-2,3),e.fill()}e.restore()}for(const n of this.hits){const s=this.pixel(n.p,i_(n.type)),r=n.age,o=(n.level??1)>1?qa(n.kind,n.level??1,n.branch):zr[n.kind].color;if(r<Ss){e.save(),e.translate(s.x,s.y),e.globalAlpha=1-r/Ss,e.fillStyle=o;const u=n.level??1;if(u>=2){const d=(4+13*r/Ss)*this.labelScale;if(e.strokeStyle=o,e.lineWidth=u>=3?2:1,e.beginPath(),n.kind==="mage"){const g=n.branch===0?6:4;for(let _=0;_<=g;_++){const p=_*2*Math.PI/g+r*4;_===0?e.moveTo(d*Math.cos(p),d*Math.sin(p)):e.lineTo(d*Math.cos(p),d*Math.sin(p))}}else n.kind==="arrow"||n.kind==="melee"?(e.moveTo(-d,-d*.7),e.lineTo(d,d*.7),u>=3&&(e.moveTo(d,-d*.7),e.lineTo(-d,d*.7))):(e.ellipse(0,0,d*1.25,d*.55,0,0,Math.PI*2),u>=3&&(e.moveTo(d*.7,0),e.ellipse(0,0,d*.7,d*.3,0,0,Math.PI*2)));e.stroke()}const f=(n.force>=1?9:6)+u-1;for(let d=0;d<f;d++){const g=d*Math.PI*2/f+n.seed*.87,_=2+r/Ss*12*n.force,p=_+(1-r/Ss)*(6+d%3*3)*n.force;e.save(),e.rotate(g),e.beginPath(),e.moveTo(_,-1.8),e.lineTo(p,0),e.lineTo(_,1.8),e.fill(),e.restore()}e.restore()}const a=Math.max(0,(r-.1)/.81),c=1-(1-a)**3,l=r<.045?.75+.4*r/.045:r<.1?1.15-.15*(r-.045)/.055:1;e.save(),e.translate(s.x,s.y),e.scale(this.labelScale,this.labelScale),e.translate(n.lane*(.45+c),-4-18*c),e.scale(l,l),e.globalAlpha=Math.min(1,Math.max(0,(.91-r)/.24)),e.font="bold "+(n.force>=1?14:12)+"px Georgia,serif",e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=2,e.strokeStyle="#392c29",e.fillStyle=o;const h=String(Math.round(n.amount));e.strokeText(h,0,0),e.fillText(h,0,0),e.restore()}}}const r_={outpost:["#91a76b","#949e88","#d6bd78","fir","ridge","fir","orchard","fir","ridge"],mill:["#aaa56f","#9b9981","#dbbe70","crop","orchard","fir","crop","terrace","orchard"],stones:["#a6a395","#948d89","#bcba98","ruin","ridge","ruin","terrace","ruin","orchard"],beacon:["#999f97","#737f86","#ccd0c2","ridge","fir","ruin","ridge","terrace","fir"],amber:["#b79c70","#907957","#e9ad49","ridge","crystals","ridge","crystals","terrace","crystals"],marsh:["#769986","#738c79","#b9bb79","pool","orchard","pool","terrace","pool","orchard"],salt:["#c4bc9f","#a5aa9e","#eee5cb","crystals","pool","ridge","terrace","crystals","pool"],kiln:["#b78363","#9c6954","#dba579","kiln","ridge","kiln","terrace","kiln","ridge"],orchid:["#99a57b","#918e81","#bb96be","orchard","ruin","orchard","pool","orchard","terrace"],tide:["#819f97","#798e8e","#c5d8c4","ridge","pool","ruin","pool","terrace","ridge"],crown:["#929980","#848779","#b8aa87","ruin","fir","ruin","ridge","terrace","fir"],harvest:["#b5a674","#a19774","#e2be64","crop","orchard","crop","terrace","crop","orchard"],observatory:["#8b889b","#837f91","#adc9d4","ruin","crystals","ridge","crystals","terrace","ruin"],spore:["#8a9d7b","#7c8873","#b76b59","caps","ridge","caps","orchard","caps","terrace"],bell:["#b3c0bc","#8d989d","#e1e6df","fir","ruin","ridge","terrace","fir","ruin"],aerie:["#9ca88d","#90958a","#6b989b","ridge","cloth","fir","terrace","cloth","ridge"],indigo:["#90a490","#879587","#617f9c","cloth","pool","orchard","terrace","cloth","pool"],fossil:["#bda27e","#a08a73","#e5cda1","ridge","bones","ridge","bones","terrace","bones"],lotus:["#8da891","#829889","#dca7a0","orchard","pool","ruin","pool","terrace","pool"],dragonforge:["#998675","#746962","#dc8956","ridge","kiln","crystals","kiln","terrace","ridge"]};function $l(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){const r=t[n],o=t[s];r.z>i.z!=o.z>i.z&&i.x<r.x+(i.z-r.z)*(o.x-r.x)/(o.z-r.z)&&(e=!e)}return e}function Wo(i,t,e,n,s,r){const o=new gs;for(let l=0;l<32;l++){const h=l*Math.PI/16,u=1+.08*Math.sin(3*h+r)+.045*Math.cos(5*h-r),f=e*u*Math.cos(h),d=n*u*Math.sin(h);l?o.lineTo(f,-d):o.moveTo(f,-d)}o.closePath();const a=new _c(o);a.rotateX(-Math.PI/2);const c=new Qt(a,new We({color:t}));c.position.y=s,i.add(c)}function o_(i,t,[e,n,s],r){if(Wo(i,e,2.85,1.95,.025,r),t==="pool"){Wo(i,"#769994",2.43,1.57,.042,r),Wo(i,"#638985",1.78,1.09,.052,r+1);for(let o=0;o<7;o++){const a=o*.58+r,c=1.9*Math.cos(a),l=1.18*Math.sin(a);z(i,"#9bb689",c,.081,l,.25,.25,.03,12),o%3===0&&z(i,s,c,.17,l,.07,.13,.18,6);for(let h=0;h<3;h++)z(i,"#819465",c*1.23+h*.11,.32,l*1.23,0,.044,.64+h*.13,4).rotation.z=(h-1)*.2}}else if(t==="ridge"||t==="crystals"||t==="terrace")for(let o=0;o<7;o++){const a=(o-3)*.65,c=.55*Math.sin(o*.86+r),l=(t==="ridge"?1.85:t==="terrace"?.48:.8)*(1-.17*Math.abs(o-3));if(De(i,n,a,l*.45,c,.96,l,.84),t==="crystals"&&o%2===0){const h=z(i,s,a,l+.36,c,.18,.29,.98,5);h.rotation.z=.2*Math.sin(o+r),z(i,s,a-.1*Math.sin(o+r),l+.98,c,0,.18,.28,5)}else t==="terrace"&&De(i,e,a,l+.12,c-.1,.78,.17,.67)}else if(t==="fir"||t==="orchard"||t==="caps")for(const[o,a,c]of[[-1.35,-.28,.88],[.2,-.58,1.2],[1.38,.36,.7],[-.59,.89,.59]])if(t==="fir")wi(i,o,a,c,Math.abs(Math.sin(r+o)));else if(t==="caps"){z(i,"#c5bb96",o,.61*c,a,.2*c,.28*c,1.22*c,9),De(i,"#dfc7a0",o,1.18*c,a,.93*c,.18*c,.87*c);const l=z(i,s,o,1.44*c,a,.25*c,1.02*c,.53*c,16);l.rotation.z=.09*Math.sin(o);for(let h=0;h<3;h++)z(i,"#ead39e",o+.37*c*Math.cos(h*2),1.66*c,a+.37*c*Math.sin(h*2),.07,.12,.055,8)}else{z(i,"#826b50",o,.64*c,a,.14*c,.23*c,1.3*c,7);for(let l=0;l<3;l++){const h=l*2.1+r,u=.55*c*Math.cos(h),f=.55*c*Math.sin(h);Pt(i,"#826b50",[o,c,a],[o+u,1.65*c,a+f],.13*c);const d=It.id==="orchid"?["#a28aa6",s,"#92819c"]:["#839962","#98a873","#71885e"];K(i,d[l],o+u,1.75*c,a+f,.83*c,.64*c,.79*c)}}else if(t==="crop")for(let o=0;o<4;o++){const a=(o-1.5)*.67;D(i,"#958154",0,.08,a,4.1,.12,.42);for(let c=0;c<9;c++){const l=(c-4)*.44,h=.56+.12*Math.sin(c+o);z(i,"#b49a5e",l,h/2,a,.033,.05,h,5),De(i,s,l,h,a,.14,.24,.13)}}else if(t==="ruin"){for(let o=0;o<6;o++){const a=o*.49+.25,c=2*Math.cos(a),l=1.45*Math.sin(a)-.5;D(i,n,c,.16,l,.75,.32,.7).rotation.y=-a;for(let h=0;h<o%3+1;h++)z(i,n,c,.53+h*.43,l,.29,.33,.42,7);z(i,s,c,.57+(o%3+.5)*.43,l,.39,.39,.15,7)}for(let o=0;o<3;o++)D(i,n,-1+o*.82,.12,-.84,.72,.22,.44).rotation.y=.16*o}else if(t==="bones")for(let o=0;o<6;o++){const a=(o-2.5)*.69,c=.32*Math.sin(o*.72);De(i,s,a,.19,c,.43,.23,.31);for(const l of[-1,1]){const h=.72+.41*Math.sin(o*.63);Pt(i,s,[a,.13,c],[a+.12,h*.62,c+l*1.03],.17),Pt(i,s,[a+.12,h*.62,c+l*1.03],[a+.22,h,c+l*.74],.12)}}else if(t==="kiln")for(const[o,a,c]of[[-.98,-.24,1],[.91,.31,.72]])z(i,n,o,.57*c,a,.92*c,1.14*c,1.14*c,12),z(i,n,o,1.41*c,a,.39*c,.92*c,.55*c,12),z(i,s,o,1.75*c,a,.45*c,.45*c,.14*c,12),z(i,"#524b44",o,1.83*c,a,.32*c,.32*c,.03*c,12),D(i,"#524b44",o,.42*c,a+.98*c,.63*c,.65*c,.16*c),D(i,s,o,.28*c,a+1.07*c,.41*c,.24*c,.05*c);else if(t==="cloth"){for(const o of[-1.85,1.85])D(i,"#7b674e",o,1.13,0,.14,2.26,.14),Pt(i,"#978266",[o,1.08,0],[o,.08,.85],.11);D(i,"#907959",0,2.13,0,3.9,.12,.14);for(let o=0;o<4;o++){const a=(o-1.5)*.83,c=1.06+.3*Math.cos(o+r);D(i,s,a,2.06-c/2,0,.76,c,.06),D(i,"#d2c9ac",a,2.21-c,.037,.76,.07,.035)}}for(let o=0;o<5;o++){const a=r+o*2.4;De(i,n,2.43*Math.cos(a),.09,1.56*Math.sin(a),.32,.18,.25)}}function a_(i,t){const e=r_[It.id];if(!e)return;const n=Qe[Qe.length-1],r=It.id==="outpost"?13.4:15,o=It.seed%360*Math.PI/180,a=[[-.68,-.73,1.02],[-.08,-.78,1.12],[.59,-.74,1.08],[-.58,.72,.91],[.09,.79,.94],[.67,.71,.98],[-.8,-.47,.66],[.81,.43,.66],[-.8,.46,.66],[.8,-.47,.66]],c=[];for(const[h,[u,f,d]]of a.entries()){const g=f*r+.38*Math.cos(o+h),_=.38*Math.sin(h*2.4+o);for(const p of[0,.95,-.95,1.9,-1.9,2.85,-2.85]){const m=u*r+p,v=Kt(m,g);if(Nt(v,n)<2.15+3.23*d||c.some(A=>Nt(A.center,v)<A.radius+1.85*d))continue;const x=[v];for(let A=0;A<16;A++){const w=A*Math.PI/8,E=3.23*d*Math.cos(w),L=2.32*d*Math.sin(w);x.push(Kt(m+E*Math.cos(_)+L*Math.sin(_),g-E*Math.sin(_)+L*Math.cos(_)))}if(!t.some(A=>x.every(w=>$l(w,A)))||x.some(A=>{const w=Tn(A);return Nt(A,Ae(w.d,w.lane))<1.55||ue.some(E=>Nt(E,A)<1.75)}))continue;c.push({center:v,radius:2.35*d});const M=new Dt;M.position.set(m,0,g),M.rotation.y=_,M.scale.setScalar(d),i.add(M),o_(M,e[3+h%6],e,o+h*1.7);break}}const l=["amber","salt","kiln","fossil","dragonforge","stones","beacon"].includes(It.id);for(let h=0;h<92;h++){const u=h*2.39996+o,f=Math.cos(u),d=Math.sin(u),g=.71+.18*(.5+.5*Math.sin(h*1.97)),_=r*g/(f**8+d**8)**.125,p=Kt(f*_,d*_);if(Math.abs(p.z)<7.8&&Math.abs(p.x)<12||Nt(p,n)<3||c.some(v=>Nt(v.center,p)<v.radius+.45)||!t.some(v=>[p,Kt(p.x+.8,p.z),Kt(p.x-.8,p.z),Kt(p.x,p.z+.8),Kt(p.x,p.z-.8)].every(x=>$l(x,v))))continue;const m=Tn(p);if(!(Nt(p,Ae(m.d,m.lane))<2.3||ue.some(v=>Nt(v,p)<2.1)))for(let v=0;v<3;v++){const x=p.x+.48*v*Math.sin(u),M=p.z-.48*v*Math.cos(u),A=.19+.14*(1+Math.cos(h+v));if(l||(h+v)%4===0)De(i,v===1?e[1]:e[0],x,.16*A,M,A,.55*A,.67*A);else if(K(i,v===1?"#90a277":"#829570",x,.28*A,M,A,.72*A,.85*A),v===1)for(let w=0;w<3;w++)z(i,e[2],x+.12*Math.cos(w*2.1),.15+A*.5,M+.14*Math.sin(w*2.1),.055,.075,.09,6)}}}const au=It.id==="mill"?Kt(-11,-4.3):It.id==="stones"?Kt(-.1,-2.2):Kt(5.7,-4.6);function c_(){const i=new Dt,t=new Dt,e=au;if(It.id==="mill"){D(i,"#cbbb95",0,.55,0,1.65,1.1,1.32);for(const r of[-.7,.7])D(i,"#886241",r,.68,.68,.12,1.35,.12);for(const r of[-1,1]){const o=D(i,"#a26642",0,1.42,r*.39,1.98,.15,.99);o.rotation.x=r*.52}D(i,"#654c37",.24,.39,.681,.41,.76,.04);for(const r of[-.38,.49])D(i,"#617e79",r,.86,.69,.22,.27,.04);for(let r=0;r<10;r++){const o=r*Math.PI/5,a=o+Math.PI/5;for(const l of[-.15,.15])Pt(t,"#6e5139",[l,.72*Math.sin(o),.72*Math.cos(o)],[l,.72*Math.sin(a),.72*Math.cos(a)],.085),r%2===0&&Pt(t,"#98724b",[l,0,0],[l,.72*Math.sin(o),.72*Math.cos(o)],.07);const c=D(t,"#bd9059",0,.72*Math.sin(o),.72*Math.cos(o),.48,.11,.2);c.rotation.x=-o}}else if(It.id==="stones"){for(let r=0;r<6;r++){const o=r*Math.PI/3,a=Math.cos(o)*.79,c=Math.sin(o)*.79,l=r===2?.45:1.05+r%2*.16;D(i,"#a09d80",a,.11,c,.53,.22,.48);const h=D(i,"#c5c5a5",a,.2+l/2,c,.34,l,.33);h.rotation.y=o,r!==2&&z(i,"#8f9b78",a,l+.25,c,.27,.28,.13,5)}Pt(i,"#bac0a0",[.79,1.39,0],[.395,1.46,.685],.29),K(i,"#849b74",-.44,.14,-.58,.43,.23,.24)}else if(It.id==="beacon"){for(const r of[-.46,.46])for(const o of[-.46,.46])Pt(i,"#78573d",[r*1.35,0,o*1.35],[r,1.55,o],.17);for(const r of[-.5,.5])Pt(i,"#a17c52",[-.55,.32,r],[.48,1.29,r],.11),Pt(i,"#a17c52",[.55,.32,r],[-.48,1.29,r],.11);D(i,"#ac8254",0,1.47,0,1.48,.18,1.48),z(i,"#605c51",0,1.69,0,.67,.45,.35),K(t,"#de763d",0,.36,0,.43,.6,.4),K(t,"#ffd278",.12,.25,.15,.25,.46,.22);for(const r of[-.8,-.5,-.25])D(i,"#968b73",r,.12,1,.23,.24,.6)}const n=Te(i),s=t.children.length?Te(t):t;return n.add(s),n.position.set(e.x,0,e.z),It.id==="mill"&&s.position.set(1.04,.59,0),It.id==="beacon"&&(s.position.y=1.88),{model:n,update(r){It.id==="mill"?s.rotation.x=r*.48:It.id==="beacon"&&(s.scale.y=1+.14*Math.sin(r*6)+.07*Math.sin(r*9.2))}}}function l_(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){const r=t[n],o=t[s];r.z>i.z!=o.z>i.z&&i.x<r.x+(i.z-r.z)*(o.x-r.x)/(o.z-r.z)&&(e=!e)}return e}function h_(i,t,e){const r=new eu().setFromPoints(i.flat().map(d=>new ot(d.x,d.z))),o=Math.ceil(r.getSize(new ot).x/.25)+2,a=Math.ceil((r.max.y-r.min.y)/.25)+2,c=new Uint8Array(o*a),l=d=>Kt(r.min.x+d%o*.25,r.min.y+Math.floor(d/o)*.25),h=d=>{const g=Math.round((d.x-r.min.x)/.25),_=Math.round((d.z-r.min.y)/.25);return g>=0&&g<o&&_>=0&&_<a?_*o+g:-1};for(let d=0;d<c.length;d++){const g=l(d),_=i.some(m=>l_(g,m)),p=t&&t.containsPoint(new ot(g.x,g.z));(_||p)&&ue.every(m=>Nt(g,m)>1.25)&&(c[d]=1)}const u=c.slice();for(let d=0;d<c.length;d++)(!u[d-1]||!u[d+1]||!u[d-o]||!u[d+o])&&(c[d]=0);for(const d of e)d.updateMatrixWorld(!0),d.traverse(g=>{if(!(g instanceof Qt))return;g.geometry.boundingBox||g.geometry.computeBoundingBox();const _=g.geometry.boundingBox.clone().applyMatrix4(g.matrixWorld);if(_.max.y<.38||_.min.y>1.05)return;const p=Math.max(0,Math.ceil((_.min.x-.24-r.min.x)/.25)),m=Math.min(o-1,Math.floor((_.max.x+.24-r.min.x)/.25)),v=Math.max(0,Math.ceil((_.min.z-.24-r.min.y)/.25)),x=Math.min(a-1,Math.floor((_.max.z+.24-r.min.y)/.25));for(let M=v;M<=x;M++)c.fill(0,M*o+p,M*o+m+1)});function f(d,g){const _=Math.max(1,Math.ceil(Nt(d,g)/.1));let p=h(d);if(!c[p])return!1;for(let m=1;m<=_;m++){const v=h(Kt(d.x+(g.x-d.x)*m/_,d.z+(g.z-d.z)*m/_));if(!c[v]||!c[Math.floor(p/o)*o+v%o]||!c[Math.floor(v/o)*o+p%o])return!1;p=v}return!0}return(d,g)=>{const _=h(d),p=h(g);if(!c[_]||!c[p])return[];if(f(d,g))return[g];const m=new Int32Array(c.length).fill(-1),v=[_];m[_]=_;for(let w=0;w<v.length&&m[p]<0;w++){const E=v[w];for(const L of[-1,0,1])for(const H of[-1,0,1]){const y=E%o+H,S=E+L*o+H;y<0||y>=o||!c[S]||m[S]>=0||!c[E+H]||!c[E+L*o]||(m[S]=E,v.push(S))}}if(m[p]<0)return[];const x=[g];for(let w=p;w!==_;w=m[w])x.push(l(w));x.push(l(_)),x.reverse();const M=[];let A=d;for(let w=1;w<x.length;w++)f(A,x[w])||(A=x[w-1],M.push(A));return M.push(g),M}}const En=(i,t,e)=>Kt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function Ql(i,t,e){for(let n=0;n<e.length;n++){const s=e[n],r=e[(n+1)%e.length],o=r.x-s.x,a=r.z-s.z,c=t.x*a-t.z*o;if(Math.abs(c)<1e-7)continue;const l=((s.x-i.x)*a-(s.z-i.z)*o)/c,h=((s.x-i.x)*t.z-(s.z-i.z)*t.x)/c;if(l>=0&&h>=0&&h<=1)return{p:Kt(i.x+l*t.x,i.z+l*t.z),edge:n}}throw Error("溪岸未与地形边缘相交")}function u_(i,t,e=!1){const n=[[-9.95,-5.5],[-9.68,-4.2],[-8.83,-3.1],[-8.5,-1.2],[-9.5,.64],[-9.93,2.43],[-9.58,3.7],[-9,4.85],[-8.82,5.8]],s=new qh(n.map(([q,J])=>new U(q,0,J))),r=[];let o=0;for(let q=0;q<=28;q++){const J=q/28,at=s.getPointAt(J),dt=s.getTangentAt(J),X=(e?.76*(1-Math.exp(-((at.z+1.2)**2)/2.6)):0)+.68+.17*Math.sin(3*J*Math.PI+.8)+.07*Math.sin(8*J*Math.PI),Q=X*(1+.11*Math.sin(J*13)),ut=Kt(at.x-dt.z*X,at.z+dt.x*X),ct=Kt(at.x+dt.z*Q,at.z-dt.x*Q);r.push({left:ut,right:ct,d:0})}function a(q){const J=q?r[r.length-1]:r[0],at=s.getTangentAt(q?1:0),dt=Kt(at.x*(q?1:-1),at.z*(q?1:-1));return{left:Ql(J.left,dt,i),right:Ql(J.right,dt,i)}}const c=a(!1),l=a(!0);r.unshift({left:c.left.p,right:c.right.p,d:0}),r.push({left:l.left.p,right:l.right.p,d:0}),r.forEach((q,J)=>{J&&(o+=Nt(En(q.left,q.right,.5),En(r[J-1].left,r[J-1].right,.5))),q.d=o});function h(q,J){const at=[q.p];let dt=q.edge;for(;dt!==J.edge;)dt=(dt+1)%i.length,at.push(i[dt]);return at.push(J.p),at}const u=h(l.left,c.left),f=h(c.right,l.right),d=[u.concat(r.slice(1,-1).map(q=>q.left)),f.concat(r.slice(1,-1).reverse().map(q=>q.right))],g=[],_=[];function p(q,J,at,dt,X,Q,ut){const ct=new Yt(ut);for(const[yt,Rt]of[[q,X],[J,X],[at,Q],[q,X],[at,Q],[dt,Q]])g.push(yt.x,Rt,yt.z),_.push(ct.r,ct.g,ct.b)}for(let q=1;q<r.length;q++){const J=r[q-1],at=r[q];for(const dt of["left","right"]){const X=dt==="left"?"right":"left",Q=En(J[dt],J[X],.09),ut=En(at[dt],at[X],.09);p(J[dt],at[dt],ut,Q,0,-.09,"#9caa6c"),p(Q,ut,En(at[dt],at[X],.23),En(J[dt],J[X],.23),-.09,-.32,"#a29879")}}for(const q of[c,l]){const J=q.left.p,at=q.right.p,dt=X=>Kt(X.x*.96,X.z*.96);p(J,at,dt(at),dt(J),-.15,-1.48,"#92826b")}const m=new ge;m.setAttribute("position",new jt(g,3)),m.setAttribute("color",new jt(_,3)),m.computeVertexNormals();const v=new Dt,x=new Qt(m,new Eg({vertexColors:!0,side:Ue}));x.receiveShadow=!0,v.add(x);const M=[],A=[],w=[],E=[],L=[],H=[-.96,-.59,-.13,.34,.68,.96],y=new Yt("#91c6bb"),S=new Yt("#4c9fad"),W=new Yt("#76bbc0");function V(q,J,at=!1){const dt=E.length;H.forEach((X,Q)=>{const ut=En(q.left,q.right,(X+1)/2);M.push(ut.x,J,ut.z),E.push(X),L.push(q.d);const ct=rn.smoothstep(Math.abs(X+.09*Math.sin(q.d*.85)),.38,.97),yt=S.clone().lerp(y,ct*.88);if(at&&yt.lerp(W,.75),A.push(yt.r,yt.g,yt.b),dt&&Q){const Rt=dt+Q,xt=H.length;w.push(Rt-xt-1,Rt-1,Rt-xt,Rt-1,Rt,Rt-xt)}})}r.forEach(q=>V(q,-.111));const j=r[r.length-1],I=E.length;for(const[q,J]of[[.12,.05],[.24,.32],[.32,.83],[.34,1.36]]){const at=dt=>Kt(dt.x+q*dt.x/12,dt.z+q*dt.z/9);V({left:at(j.left),right:at(j.right),d:o+J},-.111-J,!0)}const R=new ge,B=new jt(M,3);B.setUsage(df),R.setAttribute("position",B),R.setAttribute("color",new jt(A,3)),R.setIndex(w),R.computeVertexNormals();const k=new Qt(R,new We({vertexColors:!0,flatShading:!0,roughness:.85,side:Ue}));k.receiveShadow=!0,v.add(k);for(const[q,J,at]of[[4,-.74,.31],[5,-.8,.16],[9,.85,.25],[17,.56,.29],[18,.72,.17],[23,-.86,.39],[24,-.65,.18],[28,.85,.25]]){const dt=r[q],X=En(dt.left,dt.right,(J+1)*.5);if(De(t,"#909987",X.x,-.07,X.z,at,.52*at,at*.76),q%2===0){const Q=J<0?dt.left:dt.right;for(let ut=0;ut<3;ut++){const ct=z(t,"#899958",Q.x+.06*ut,.13,Q.z+.04*ut,0,.045,.26+.08*ut,3);ct.rotation.z=.16*(ut-1)}}}const ht=[];if(e)for(const[q,J]of[[4,1],[20,0],[24,1],[26,0]]){const at=r[q],dt=J?at.right:at.left;for(let yt=0;yt<5;yt++){const Rt=yt*2.4,xt=dt.x+.23*Math.cos(Rt),Vt=dt.z+.24*Math.sin(Rt),tt=.5+.09*(yt%3);z(t,"#70814c",xt,tt/2-.07,Vt,.018,.025,tt,5),z(t,"#88673e",xt,tt-.07,Vt,.048,.048,.18,6);const P=z(t,"#899b58",xt+.06,.15,Vt,0,.044,.49,3);P.rotation.z=.26*Math.cos(Rt)}if(q!==20&&q!==24)continue;const X=new Dt;K(X,"#788749",0,.09,0,.13,.1,.19),K(X,"#92a55b",0,.14,.13,.15,.09,.12);for(const yt of[-1,1])K(X,"#536a42",yt*.13,.055,-.08,.095,.065,.14),K(X,"#40503b",yt*.082,.211,.16,.03,.029,.028);const Q=Te(X);v.add(Q);const ut=En(at.left,at.right,J?1.12:-.12),ct=r[q+1];ht.push({model:Q,start:ut,end:En(ct.left,ct.right,J?1.13:-.13)})}return{land:d,rimArcs:[u,f],model:v,update(q){ht.forEach(({model:J,start:at,end:dt},X)=>{const Q=(q+X*2.6)%12,ut=Q>=6,ct=Math.min(1,Q%6/.38),yt=ut?1-ct:ct;J.position.set(at.x+(dt.x-at.x)*yt,.012+.24*Math.sin(Math.PI*ct),at.z+(dt.z-at.z)*yt),J.rotation.y=Math.atan2(dt.x-at.x,dt.z-at.z)+(ut?Math.PI:0)});for(let J=0;J<E.length;J++){const at=E[J],dt=L[J],X=1-.64*at*at,Q=.026*Math.sin(dt*3.9-q*3.6+at*1.7)+.012*Math.sin(dt*6-q*4.5-at*2.1);J<I?B.setY(J,M[J*3+1]+Q*X):B.setZ(J,M[J*3+2]+Q*X*.8)}B.needsUpdate=!0}}}const ws=[Kt(-2.1,6.65),Kt(7.4,3.85)],f_=i=>ws.some(t=>Nt(i,t)<1.45);function th(i,t){const e=new Dt,n=K(e,t,.21*i,0,.11,.25,.045,.21);return n.rotation.y=-.34*i,K(e,t,.14*i,0,-.13,.17,.039,.14),K(e,"#efd186",.28*i,.028,.13,.09,.021,.069),Te(e)}function d_(i){const t=new Dt;K(t,"#605046",0,0,0,.048,.055,.2);const e=Te(t),n=th(-1,i),s=th(1,i);return e.add(n,s),e.scale.setScalar(.42),{model:e,flap(r){n.rotation.z=-r,s.rotation.z=r}}}function Xo(i){const t=i?"#bd693a":"#e9d7af",e=i?"#f0d2a3":"#fff0cf",n=new Dt,s=new Dt,r=new Dt;K(n,t,0,.3,0,i?.25:.3,.3,i?.55:.38);for(const l of[-1,1])if(K(n,t,l*.18,.2,-.17,.16,.22,.2),K(n,i?"#694538":e,l*.17,.087,.24,.098,.09,.16),K(s,"#403830",l*.137,.055,.147,.038,.046,.035),i)z(s,t,l*.13,.22,-.04,0,.113,.29,3);else{const h=K(s,t,l*.118,.32,-.03,.084,.28,.074);h.rotation.z=-l*.19;const u=K(s,"#d89f91",l*.135,.34,.025,.043,.186,.032);u.rotation.z=-l*.19}if(K(s,t,0,0,0,.23,.215,.22),K(s,e,0,-.07,.17,.15,.11,i?.22:.11),K(s,"#584236",0,-.045,i?.34:.26,.052,.04,.048),i){const l=K(r,t,0,.1,-.26,.19,.17,.43);l.rotation.x=.24,K(r,e,0,.185,-.58,.13,.12,.2)}else K(r,e,0,.055,-.05,.15,.15,.15);const o=Te(n),a=Te(s),c=Te(r);return a.position.set(0,i?.53:.57,i?.37:.24),c.position.set(0,.32,i?-.42:-.32),o.add(a,c),{model:o,head:a,tail:c}}function p_(i){const t=new Dt,e=[Xo(!1),Xo(!1)],n=Xo(!0);e[0].model.scale.setScalar(.6),e[1].model.scale.setScalar(.46),n.model.scale.setScalar(.6);const s=[];for(const a of i)if(a.z>-3&&s.every(c=>Nt(a,c)>3.6)&&s.push(a),s.length===4)break;const r=s.map((a,c)=>d_(["#c77b38","#b785c1","#e2b448","#79a9c0"][c]));for(const a of[...e,n,...r])t.add(a.model);function o(a){e.forEach((u,f)=>{const d=(a+f*2.4)%10,g=d<5?0:1,_=d-g*5,p=Math.min(1,_/1.5),m=Math.abs(Math.sin(p*2*Math.PI)),v=g?1-p:p;u.model.position.set(ws[0].x+(v-.5)*1.18+f*.46,.015+.18*m,ws[0].z+f*.51+v*.23),u.model.rotation.y=(g?-1.76:1.38)+.12*Math.sin(a+f),u.model.rotation.x=-.15*Math.sin(p*4*Math.PI),u.head.rotation.y=p===1?.47*Math.sin(2*a+f):0,u.head.rotation.x=.12*Math.sin(a*2.1+f)});const c=a%14,l=Math.min(1,c%7/2.8),h=c<7?l:1-l;n.model.position.set(ws[1].x+.55*h,.015+.042*Math.abs(Math.sin(l*4*Math.PI)),ws[1].z+.94*h),n.model.rotation.y=c<7?.53:.53+Math.PI,n.head.rotation.y=l===1?.55*Math.sin(a*1.5):0,n.tail.rotation.y=.35*Math.sin(a*2.6),r.forEach((u,f)=>{const d=a*1.8+f*1.67,g=s[f];u.model.position.set(g.x+.48*Math.sin(d),.79+.18*Math.sin(d*1.4),g.z+.32*Math.sin(2*d)),u.model.rotation.y=Math.atan2(.48*Math.cos(d),.64*Math.cos(2*d)),u.flap(.66+.62*Math.sin(a*15.3+f))})}return o(0),{model:t,update:o}}function m_(i){const t=Te(i),e=t.children[0],n=e.geometry,s=n.getAttribute("position");n.morphTargetsRelative=!0,n.morphAttributes.position=[Math.sin,Math.cos].map(o=>{const a=new Float32Array(s.count*3);for(let c=0;c<s.count;c++){const l=Math.max(0,s.getY(c)-.48),h=s.getX(c)*.42+s.getZ(c)*.31,u=.049*l*l*o(h);a[c*3]=u*.42,a[c*3+2]=u}return new tn(a,3)}),e.updateMorphTargets();const r=e.morphTargetInfluences;return{model:t,update(o){const a=o*1.85,c=.8+.2*Math.sin(o*.7);r[0]=Math.cos(a)*c,r[1]=Math.sin(a)*c}}}let Ns=17;function Ie(){return Ns=Ns*1664525+1013904223>>>0,Ns/4294967296}function qo(i,t,e,n,s){const r=[],o=t.map((c,l)=>{const h=t[Math.max(0,l-1)],u=t[Math.min(t.length-1,l+1)],f=Nt(h,u)||1;return[Kt(c.x-(u.z-h.z)*e/f,c.z+(u.x-h.x)*e/f),Kt(c.x+(u.z-h.z)*e/f,c.z-(u.x-h.x)*e/f)]});for(let c=1;c<o.length;c++)for(const l of[o[c-1][0],o[c][0],o[c][1],o[c-1][0],o[c][1],o[c-1][1]])r.push(l.x,s,l.z);const a=new ge;a.setAttribute("position",new jt(r,3)),a.computeVertexNormals(),i.add(new Qt(a,new We({color:n,side:Ue})))}function g_(i,t){const e=new Dt,n=Qe[Qe.length-1],s=Qe[Qe.length-2];e.position.set(n.x,0,n.z),e.rotation.y=Math.atan2(s.x-n.x,s.z-n.z),i.add(e),e.scale.setScalar(.72),su(e,t)}function __(i=!0){Ns=17;const t=new Dt,e=new Dt,n=nu(),s=n.flatMap((x,M)=>{const A=n[(M+n.length-1)%n.length],w=n[(M+1)%n.length];return[0,.25,.5,.75,1].map(E=>{const L=.18*(1-E)**2,H=.18*E**2;return Kt(x.x+L*(A.x-x.x)+H*(w.x-x.x),x.z+L*(A.z-x.z)+H*(w.z-x.z))})}),r=[],o=[];function a(x,M,A,w){r.push(...x,...M,...A);const E=new Yt(w);for(let L=0;L<3;L++)o.push(E.r,E.g,E.b)}const c=qg,l=["outpost","mill"].includes(It.id)?u_(s,t,It.id==="mill"):{land:[s],rimArcs:[[...s,s[0]]],model:new Dt,update:x=>{}};for(const x of l.land){const M=Vn.triangulateShape(x.map(A=>new ot(A.x,A.z)),[]);for(const[A,w,E]of M){const L=x[A],H=x[w],y=x[E];a([L.x,0,L.z],[y.x,0,y.z],[H.x,0,H.z],It.grass)}}for(const x of l.rimArcs)for(let M=0;M<x.length-1;M++){const A=x[M],w=x[M+1],E=[A.x,0,A.z],L=[w.x,0,w.z],H=[w.x*.995,-.38,w.z*.995],y=[A.x*.995,-.38,A.z*.995];a(E,L,H,It.id==="stones"?"#a29489":It.id==="beacon"?"#98a6b1":"#85965f"),a(E,H,y,It.id==="stones"?"#a29489":It.id==="beacon"?"#98a6b1":"#83945d");const S=[A.x*.96,-Xa,A.z*.96],W=[w.x*.96,-Xa,w.z*.96],V=c[Math.floor(M/18)%c.length];a(y,H,W,V),a(y,W,S,V)}const h=new ge;h.setAttribute("position",new jt(r,3)),h.setAttribute("color",new jt(o,3)),h.computeVertexNormals();const u=new Qt(h,new We({vertexColors:!0,flatShading:!0,side:Ue}));u.receiveShadow=!0,u.castShadow=!0,Ns=It.seed;for(const x of zs)qo(t,x.points,.87,wr[0],.04),qo(t,x.points,.77,wr[1],.052),qo(t,x.points,.6,wr[2],.058);if(zs.length>1&&z(t,wr[2],Qe[0].x,.054,Qe[0].z,.78,.78,.012,24),It.id==="stones")Jg(t);else for(let x=0;x<105;x++){const M=Qe[Math.floor(Ie()*Qe.length)];K(t,It.id==="beacon"?"#a5a9ac":x%2?"#c4a974":"#f0d8a8",M.x+(Ie()-.5)*1.1,.069,M.z+(Ie()-.5)*1.1,.08+Ie()*.09,.018,.07)}const f=["mill","outpost"].includes(It.id)?new eu(new ot(-9.65,-1.84),new ot(-7.35,-.56)):null;if(f){for(let x=0;x<11;x++)D(t,x%2?"#bc925c":"#cba16a",-9.55+x*.21,.14,-1.2,.19,.15,1.64);for(const x of[-2.01,-.39]){D(t,"#906f45",-8.5,.47,x,2.31,.11,.12);for(const M of[-9.32,-7.74])D(t,"#866240",M,.34,x,.16,.7,.16)}}const d=[];if(It.id==="outpost"){const x=M=>(It.id==="outpost"||Nt(M,au)>2)&&ue.every(A=>Nt(M,A)>1.42)&&Nt(Ae(Zo(M)),M)>1.65&&!(M.x<-6.4&&M.x>-11.1&&Math.abs(M.z+1.2)<1.5);for(let M=0;M<210;M++){const A=(Ie()-.5)*28,w=(Ie()-.5)*17;if((A/14.2)**2+(w/9)**2>.89||!x(Kt(A,w))||Math.hypot(A-10.8,w+3)<2.5||Math.hypot(A+11.9,w+1)<2)continue;const E=f_(Kt(A,w));if((w<-4||A<-10||A>9||w>5.7)&&Ie()>.28){const L=(.57+Ie()*.68)*(w>4?.78:1),H=Ie();!E&&(It.id==="outpost"||ue.every(y=>Nt(y,Kt(A,w))>2.35))&&wi(e,A,w,L,H)}else if(Ie()>.65){const L=t.children.length;for(let H=0;H<3;H++)De(t,H%2?"#9da697":"#aeb5a3",A+Ie()*.42,.15,w+Ie()*.4,.26+Ie()*.32,.24+Ie()*.36,.3);E&&t.remove(...t.children.slice(L))}else{const L=t.children.length;K(t,"#71975a",A,.22,w,.43,.31,.38);for(let H=0;H<3;H++)K(t,"#eed28a",A+Ie()*.42,.35,w+Ie()*.4,.074,.085,.07);E?t.remove(...t.children.slice(L)):d.push(Kt(A,w))}}for(let M=0;M<140;M++){const A=(Ie()-.5)*27,w=(Ie()-.5)*16;if(!((A/14)**2+(w/8.7)**2>.94||!x(Kt(A,w))))for(let E=0;E<3;E++){const L=z(t,M%4?"#8fa75f":"#d4bc6a",A+E*.065,.09,w,0,.045,.22+E*.042,3);L.rotation.z=(E-1)*.28}}for(let M=0;M<9;M++){const A=M*Math.PI/8;De(t,M%2?"#7a8873":"#909780",-12.1,.25+Math.sin(A)*1.56,-1+Math.cos(A)*1.17,.78,.62,.58)}De(t,"#344b42",-12.45,.68,-1,.48,1.06,1.18);for(const[M,A,w]of[[-5.8,-5.05,2.3],[.2,6.35,2.7],[5.7,-4.65,1.4]])if(!(It.id!=="outpost"&&![0,.5,1].every(E=>x(Kt(M+E*w,A))))){for(let E=0;E<=3;E++)D(t,"#9a7952",M+E*w/3,.37,A,.13,.72,.13);for(const E of[.26,.56])D(t,"#b99462",M+w/2,E,A,w,.096,.1)}}else Kg(t);a_(t,l.land),g_(t,i);const g=Te(t),_=Xg(It.id);_&&g.add(_.model);const p=["mill","stones","beacon"].includes(It.id)?c_():void 0;p&&g.add(p.model);const m=e.children.length?m_(e):void 0;m&&g.add(m.model);const v=It.id==="outpost"?p_(d):void 0;return v&&g.add(v.model),g.add(u,l.model),{findHeroPath:h_(l.land,f,p?[t,e,p.model]:[t,e]),rim:s,model:g,update(x){_==null||_.update(x),p==null||p.update(x),m==null||m.update(x),l.update(x),v==null||v.update(x)}}}const Yo=i=>{i.add(new wg(16774617,10332300,1.85));const t=new Cg(16769975,2.35);return t.position.set(-9,20,12),i.add(t),t},eh=Math.atan2(30,15),nh=.8;function ih(i,t,e){return new Qt(i,new Xn({uniforms:{tint:{value:new Yt(t)}},transparent:!0,depthTest:e,depthWrite:!1,vertexShader:`
      varying vec2 offset;
      varying vec2 halfSize;
      void main() {
        halfSize = 0.5 * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
        offset = (uv * 2.0 - 1.0) * halfSize;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 tint;
      varying vec2 offset;
      varying vec2 halfSize;
      void main() {
        float radius = min(halfSize.x, halfSize.y);
        vec2 corner = abs(offset) - halfSize + radius;
        float edge = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - radius;
        float alpha = 1.0 - smoothstep(-fwidth(edge), 0.0, edge);
        gl_FragColor = vec4(tint, alpha);
        #include <colorspace_fragment>
      }`}))}class x_{constructor(t,e){this.host=t,this.renderer=new G1({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.scene=new Ba,this.camera=new Ps,this.waveMarkers=[],this.entrances=(Gn.length?Gn:[zs[0]]).map(g=>g.points[0]),this.callWave=()=>{},this.markers=[],this.structures=ue.map(()=>null),this.keys=ue.map(()=>""),this.icons={},this.pools=new Map,this.counts=new Map,this.resources=new Map,this.lastEnvironmentTime=-1,this.ray=new Rg,this.plane=new zn(new U(0,1,0),0),this.pointer=new Map,this.moved=!1,this.previewRange=0,this.anchor=(g,_)=>{},this.dismiss=()=>{},this.selected=-1,this.ground=g=>{},this.heroSelected=!1,this.selectHero=()=>{},this.heroPosition=null,this.select=g=>{},this.hover=null,this.aim=!1,this.battleControls={angle:0,zoomCenter:new ot,camera:this.camera},this.introElapsed=null,this.townControls={angle:0,zoomCenter:new ot,camera:new Ps(-12,12,7,-7,.1,100)},this.environment=__(!e),this.feedback=new s_(t,this.camera);const n=this.renderer;n.setPixelRatio(Math.min(devicePixelRatio,1.65)),n.setClearColor(0,0),n.shadowMap.enabled=!0,n.shadowMap.type=_h;const s=n.domElement;s.id="battlefield",this.host.prepend(s);const r=new Ba;Yo(r);const o=new Ps(-1.7,1.7,1.7,-1.7,.1,40);n.setSize(156,156,!1);for(const g of[...Object.keys(fe),...Br,"goblin","wolf","orc","bat","stone","king"]){let _=$o(g)?Er(!0,"soldier",1,void 0,g):g in fe?Wl(g):ql(g);r.add(_);const p=new ds().setFromObject(_),m=p.getCenter(new U),v=p.getSize(new U).length()*.425;o.left=o.bottom=-v,o.top=o.right=v,o.position.copy(m).add(new U(3,2.3,5)),o.lookAt(m),o.updateProjectionMatrix(),n.render(r,o),this.icons[g]=s.toDataURL(),r.remove(_)}const a=Yo(this.scene);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-19,right:19,top:18,bottom:-18}),a.shadow.bias=-7e-4,a.shadow.normalBias=.035,this.scene.add(this.environment.model);const c=new Qt(new Ci(150,150),new Sg({opacity:.18}));c.rotation.x=-Math.PI/2,c.position.y=-Xa-.04,c.receiveShadow=!0,this.scene.add(c),ue.forEach((g,_)=>{const p=new Dt;z(p,"#8b876c",0,.092,0,.99,1.04,.18,8),z(p,"#ded0a6",0,.2,0,.9,.97,.14,8),z(p,"#afa784",0,.282,0,.72,.75,.04,8);const m=Te(p);m.position.set(g.x,0,g.z),this.scene.add(m);const v=document.createElement("button");v.className="marker",v.setAttribute("aria-label","建造点 "+(_+1)),v.textContent="+",t.append(v),v.onclick=x=>{const M=v.getBoundingClientRect(),A=Math.hypot(x.clientX-M.left-M.width/2,x.clientY-M.top-M.height/2);x.detail&&A>8&&this.hitsHero(x.clientX,x.clientY,8)?this.selectHero():this.select(_)},this.markers.push(v)});for(let g=0;g<this.entrances.length;g++){const _=document.createElement("button");_.type="button",_.className="wave-entry",_.hidden=!0,_.onclick=()=>this.callWave(),t.append(_),this.waveMarkers.push(_)}const l=new Mn({color:16374386,transparent:!0,opacity:.85,depthWrite:!1});this.ring=new Qt(new cs(.978,1,80),l),this.ring.rotation.x=-Math.PI/2,this.scene.add(this.ring);for(const g of Br)this.resources.set(g,Er(!0,"soldier",1,void 0,g));const h=new Dt;Og(h,0,0,0,"#49869a"),this.resources.set("rallyFlag",Te(h));for(const g of["soldier","pike","hammer"])this.resources.set(g,Er(!1,g));const u=new Dt,f=new Ci(1,1);for(const g of[3426361,9820787]){const _=ih(f,g,!1);_.renderOrder=10+u.children.length,u.add(_)}this.resources.set("allyBar",u);const d=new Mn({color:16776688});for(const g of Object.keys(ii)){const _=Te(ql(g)),p=_.clone();p.traverse(m=>{m instanceof Qt&&(m.material=d)}),this.resources.set(g,_),this.resources.set("white-"+g,p)}for(const[g,_]of Object.entries({arrow:12753478,mage:12814591,cannon:4279883}))this.resources.set(g,new Qt(new Qr(g==="arrow"?.082:.15),new Mn({color:_})));for(const[g,_]of Object.entries({blast:16747060,burst:16756038,heal:7332003,kill:16768113,build:16504193,shield:9165294,move:12971681,leak:16737619})){const p=new Qt(new cs(.8,1,28),new Mn({color:_,side:Ue,transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,this.resources.set("fx"+g,p)}for(const[g,_]of[["bar",4540736],["health",13588807]]){const p=ih(f,_,!0);p.renderOrder=g==="bar"?8:9,this.resources.set(g,p)}this.inputs(),this.camera.zoom=1.15,new ResizeObserver(()=>this.resize()).observe(t),this.resize()}selectAnchor(t){const e=this.markers[t];e&&this.anchor(parseFloat(e.style.left)||50,parseFloat(e.style.top)||50)}hitsHero(t,e,n){if(!this.heroPosition||this.aim||this.heroSelected||this.host.classList.contains("mission-home"))return!1;const s=this.heroPosition,r=this.host.getBoundingClientRect(),o=new U(s.x,.07,s.z).project(this.camera),a=new U(s.x,.07+1.8*Fe,s.z).project(this.camera),c=r.left+(1+o.x)*r.width/2,l=r.top+(1-a.y)*r.height/2,h=r.top+(1-o.y)*r.height/2,u=Math.max(n,(h-l)*.45+n*.35);return Math.hypot(t-c,e-rn.clamp(e,l,h))<=u}findHeroPath(t,e){return this.environment.findHeroPath(t,e)}drawTown(t,e){(this.town??(this.town=e_(Yo)))(this.renderer,t,e,this.townControls)}frameMissionPreview(){this.camera.zoom=.765,this.battleControls.zoomCenter.x=.36/this.camera.zoom,this.resize()}startBattleIntro(){this.introElapsed=matchMedia("(prefers-reduced-motion: reduce)").matches?nh:0}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.feedback.resize(t,e,this.renderer.getPixelRatio()),this.updateCamera(t/e))}updateCamera(t){const e=eh+this.battleControls.angle,n=Math.cos(e),s=Math.sin(e),r=Math.max(...this.environment.rim.map(c=>Math.abs(c.x*n-c.z*s))),o=Math.max(25.42,2*r/(.92*t));Object.assign(this.camera,{left:(this.battleControls.zoomCenter.x-1)*o*t/2,right:(this.battleControls.zoomCenter.x+1)*o*t/2,top:(this.battleControls.zoomCenter.y+1)*o/2,bottom:(this.battleControls.zoomCenter.y-1)*o/2,near:.1,far:100});const a=Math.hypot(30,15);this.camera.position.set(a*Math.sin(e),.11+a*Math.tan(rn.degToRad(34.5)),a*Math.cos(e)),this.camera.lookAt(0,.11,0),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}point(t,e){const n=this.host.getBoundingClientRect();this.ray.setFromCamera(new ot((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.camera);const s=new U;return this.ray.ray.intersectPlane(this.plane,s),Kt(s.x,s.z)}inputs(){const t=this.renderer.domElement,e=document.getElementById("town-portal");e.onclick=p=>{p.detail===0&&(location.hash="battle")};const n=()=>this.host.classList.contains("town-open"),s=()=>this.host.classList.contains("mission-home")&&!n(),r=()=>n()?this.townControls:this.battleControls,o=()=>{n()||this.updateCamera(this.host.clientWidth/this.host.clientHeight)};t.oncontextmenu=p=>p.preventDefault(),this.host.addEventListener("wheel",p=>{if(p.target!==t&&p.target!==e&&!(p.target instanceof Element&&p.target.closest(".marker"))||(p.preventDefault(),s()))return;this.introElapsed=null;const m=this.host.getBoundingClientRect(),v=p.deltaMode===WheelEvent.DOM_DELTA_LINE?16:p.deltaMode===WheelEvent.DOM_DELTA_PAGE?m.height:1,x=r(),M=x.camera.zoom,A=rn.clamp(M*Math.exp(-p.deltaY*v*.0018),.6,3);if(M===A)return;const w=1/M-1/A;x.zoomCenter.x+=((p.clientX-m.left)/m.width*2-1)*w;const E=n()?document.getElementById("town-page").clientHeight/2:m.height/2;x.zoomCenter.y+=2*(E-(p.clientY-m.top))/m.height*w,x.zoomCenter.clampScalar(-.9,.9),x.camera.zoom=A,o(),this.aim&&(this.hover=this.point(p.clientX,p.clientY))},{passive:!1});const a=p=>zs.some(({points:m})=>m.slice(1).some((v,x)=>{const M=m[x],A=v.x-M.x,w=v.z-M.z,E=Math.max(0,Math.min(1,((p.x-M.x)*A+(p.z-M.z)*w)/(A*A+w*w||1)));return Math.hypot(p.x-M.x-E*A,p.z-M.z-E*w)<.96}));let c=null,l=0,h=0;const u=new Map;let f=null;const d=()=>{if(f=null,u.size!==2)return;const[p,m]=[...u.values()],v=r();f={span:Math.max(1,Nt(p,m)),bearing:Math.atan2(m.z-p.z,m.x-p.x),zoom:v.camera.zoom,yaw:v.angle,center:v.zoomCenter.clone()}},g=p=>p.target===t||p.target===e||p.target===document.body;document.body.addEventListener("pointerdown",p=>{if(p.button!==0||((g(p)||p.target instanceof Element&&p.target.closest(".marker"))&&(this.introElapsed=null),!g(p)))return;p.target.setPointerCapture(p.pointerId),this.pointer.set(p.pointerId,Kt(p.clientX,p.clientY)),this.moved=this.pointer.size>1,p.pointerType==="touch"&&(u.set(p.pointerId,Kt(p.clientX,p.clientY)),d());const m=this.point(p.clientX,p.clientY),v=n()||p.target!==t||!a(m)&&ue.every(x=>Nt(x,m)>=1.15);c=null,v&&!this.moved&&!this.aim&&this.selected<0&&(s()?c=p.pointerType==="mouse"&&p.shiftKey?null:"rotate":p.pointerType==="mouse"?c=p.shiftKey?"pan":"rotate":c=p.shiftKey?"rotate":"pan",l=p.clientX,h=p.clientY)}),document.body.addEventListener("pointermove",p=>{p.target===t&&(this.hover=this.point(p.clientX,p.clientY));const m=r(),v=this.pointer.get(p.pointerId);if(v){if(u.has(p.pointerId)&&u.set(p.pointerId,Kt(p.clientX,p.clientY)),f){const[x,M]=[...u.values()];m.angle=f.yaw+Math.atan2(M.z-x.z,M.x-x.x)-f.bearing,s()||(m.camera.zoom=rn.clamp(f.zoom*Nt(x,M)/f.span,.6,3),m.zoomCenter.copy(f.center).multiplyScalar(f.zoom/m.camera.zoom)),o();return}if(Nt(v,Kt(p.clientX,p.clientY))>=6&&(this.moved=!0),this.moved&&c){const x=this.host.clientWidth,M=this.host.clientHeight,A=p.clientX-l,w=p.clientY-h;c==="rotate"?m.angle-=A*Math.PI/x:(m.zoomCenter.x-=2*A/(x*m.camera.zoom),m.zoomCenter.y+=2*w/(M*m.camera.zoom),m.zoomCenter.clampScalar(-.9,.9)),l=p.clientX,h=p.clientY,o()}}});const _=p=>{this.pointer.delete(p.pointerId)&&(u.delete(p.pointerId)&&d(),this.moved=!0,c=null)};document.body.addEventListener("pointercancel",_),document.body.addEventListener("lostpointercapture",_),document.body.addEventListener("pointerup",p=>{if(!this.pointer.delete(p.pointerId)||(u.delete(p.pointerId)&&d(),c=null,this.moved))return;if(n()){p.target===e&&(location.hash="battle");return}const m=this.point(p.clientX,p.clientY),v=p.target===t&&(m.x/15)**2+(m.z/9.5)**2<=1,x=v?ue.findIndex(M=>Nt(M,m)<1.15):-1;if(this.aim){v?this.ground(m):this.dismiss();return}if(p.target===t&&this.hitsHero(p.clientX,p.clientY,p.pointerType==="mouse"?20:26)){this.selectHero();return}if(x>=0){this.select(x);return}if(this.selected>=0){a(m)&&v?this.ground(m):this.dismiss();return}if(this.heroSelected&&p.target===t){this.ground(m);return}})}take(t){let e=this.pools.get(t);e||(e=[],this.pools.set(t,e));const n=this.counts.get(t)||0;if(this.counts.set(t,n+1),!e[n]){e[n]=this.resources.get(t).clone();const s=e[n];t.startsWith("fx")&&s instanceof Qt&&(s.material=s.material.clone()),this.scene.add(s)}return e[n].visible=!0,e[n]}drawAllyBar(t,e,n,s){if(this.host.classList.contains("mission-home"))return;const r=(this.camera.top-this.camera.bottom)/(this.camera.zoom*this.host.clientHeight),o=rn.clamp((s?1.4:1)/r,s?28:20,s?48:34),a=s?6:5,c=this.take("allyBar");c.quaternion.copy(this.camera.quaternion),c.position.set(t.x,.07,t.z),c.translateY(-(a/2+1)*r);const[l,h]=c.children,u=(o-2)*rn.clamp(e/n,0,1);l.scale.set(o*r,a*r,1),h.scale.set(u*r,(a-1.5)*r,1),h.position.x=(u-o+2)*r/2}updateWaveMarkers(t){const n=t.phase==="rest"||t.phase==="ready"?On[t.wave].reduce((o,a)=>o+a[1],0):0,s=this.entrances.length,r=t.phase==="rest"?String(Math.max(0,Math.ceil(t.rest))):"";this.waveMarkers.forEach((o,a)=>{const c=(a-t.seq%s+s)%s;if(o.hidden=c>=n,o.hidden)return;const l=this.entrances[a],h=new U(l.x,.5,l.z).project(this.camera);o.style.left=`clamp(24px, ${(h.x+1)*50}%, calc(100% - 24px))`,o.style.top=`clamp(46px, ${(1-h.y)*50}%, calc(100% - 7px))`,o.style.setProperty("--remaining",(t.phase==="rest"?t.rest/ae.rest:1)*100+"%"),o.disabled=t.paused,o.textContent!==r&&(o.textContent=r);const u="入口 "+(a+1)+"，"+(r?"剩余 "+r+" 秒，提前":"")+"开始第 "+(t.wave+1)+" 波";o.title!==u&&(o.title=u,o.setAttribute("aria-label",u))})}draw(t,e){if(this.introElapsed!==null){this.introElapsed+=e;const a=rn.smoothstep(this.introElapsed,0,nh);this.battleControls.angle=-eh*a,this.camera.zoom=rn.lerp(1.15,1.38,a),this.battleControls.zoomCenter.x=.05*a/this.camera.zoom,this.updateCamera(this.host.clientWidth/this.host.clientHeight),a===1&&(this.introElapsed=null)}this.feedback.shakeCamera(),this.host.classList.contains("mission-home")||this.updateWaveMarkers(t),t.time!==this.lastEnvironmentTime&&(this.environment.update(t.time),this.lastEnvironmentTime=t.time),this.counts.clear(),ue.forEach((a,c)=>{const l=t.slots[c],h=l?l.type+l.level+(l.branch??""):"";if(this.keys[c]!==h){const d=this.structures[c];if(d&&(this.scene.remove(d),d.traverse(g=>{g instanceof Qt&&g.geometry.dispose()})),this.structures[c]=null,l){const g=Te(Wl(l.type,l.level,l.branch));g.scale.setScalar(uh),g.position.set(a.x,.28,a.z),this.structures[c]=g,this.scene.add(g)}this.keys[c]=h}const u=new U(a.x,l?1.15:.39,a.z).project(this.camera),f=this.markers[c];c===this.selected&&this.anchor((u.x+1)*50,(1-u.y)*50),f.style.left=(u.x+1)*50+"%",f.style.top=(1-u.y)*50+"%",f.classList.toggle("built",!!l),f.classList.toggle("chosen",c===this.selected),f.classList.toggle("off",this.aim),f.title=(l?l.branch===void 0?fe[l.type].name:As[l.type][l.branch].name:"建造点")+" "+(c+1)});const n=this.selected>=0&&!this.aim,s=this.aim?this.hover:ue[this.selected];if(this.ring.visible=!!s&&(n||this.aim),this.ring.visible&&s){this.ring.position.set(s.x,.12,s.z);const a=t.slots[this.selected];this.ring.scale.setScalar(this.aim?3:a?kr(a):this.previewRange||1.2)}if(this.host.classList.contains("mission-home")){this.heroPosition=null,this.renderer.render(this.scene,this.camera);return}for(const a of t.enemies){const c=this.feedback.contact(a.id),l=this.take(c&&c.age<.075?"white-"+a.type:a.type);if(l.position.set(a.p.x,(a.type==="bat"?1.05:.07)+Math.abs(Math.sin(t.time*7+a.id))*.07,a.p.z),l.rotation.y=a.facing,this.feedback.pose(l,c),a.hp<a.max||a.type==="king"){const h=a.type==="king"?3.4:a.type==="stone"?2:1.6;for(const u of["bar","health"]){const f=this.take(u);f.position.copy(l.position),f.position.y+=h*Fe+(u==="health"?.009:0),f.quaternion.copy(this.camera.quaternion),f.scale.set((u==="bar"?1:rn.clamp(a.hp/a.max,0,1))*Fe,.092,1),u==="health"&&(f.translateX((f.scale.x-Fe)/2),f.translateZ(.015))}}}for(const a of this.feedback.deathPoses()){if(!a.lethal||a.age>=.215)continue;const c=this.take(a.age<.075?"white-"+a.type:a.type);c.position.set(a.p.x,a.type==="bat"?1.05:.07,a.p.z),c.rotation.y=a.facing,this.feedback.pose(c,a)}const r=t.hero;if(this.heroPosition=r.hp>0?r.p:null,r.hp>0){const a=r.p,c=this.take(t.heroId);if(c.position.set(a.x,.07,a.z),c.scale.setScalar(Fe),c.rotation.y=r.facing,Xl(c,t.heroId==="forge"?"hammer":t.heroId==="frost"?"pike":"soldier",r,t.time),this.drawAllyBar(a,r.hp,t.profile.hp,!0),this.heroSelected){const l=this.take("fxmove");l.material.opacity=1,l.position.set(a.x,.09,a.z),l.scale.setScalar(.88*Fe)}}const o=new Set;t.armies.forEach(a=>{var u;if(a.march&&!o.has(a.home)){o.add(a.home);const f=Ae(a.march.goal,a.march.goalLane),d=this.take("rallyFlag");d.position.set(f.x,.07,f.z),d.rotation.y=this.camera.rotation.y}if(a.hp<=0)return;const c=(u=t.slots[a.home])==null?void 0:u.branch,l=a.level===1?a.role:a.role+a.level+(c??"");this.resources.has(l)||this.resources.set(l,Er(!1,a.role,a.level,c));const h=this.take(l);h.position.set(a.stance.x,.06,a.stance.z),h.scale.setScalar(.65*Fe),h.rotation.y=a.facing,Xl(h,a.role,a,t.time),this.drawAllyBar(a.stance,a.hp,ae.soldierHP*a.level,!1)});for(const a of t.shots){if(a.type==="barracks")continue;const c=a.t/a.duration,l=a.type+a.level+(a.branch??"");if(!this.resources.has(l)){const u=this.resources.get(a.type);this.resources.set(l,new Qt(u.geometry,new Mn({color:qa(a.type,a.level,a.branch)})))}const h=(a.type==="mage"?3:0)+(a.level-1)*2;for(let u=0;u<=h;u++){const f=Math.max(0,c-u*.045),d=this.take(l);d.position.set(a.a.x+(a.b.x-a.a.x)*f,(a.launchHeight??Ko)*(1-f)+.68*Fe*f+(a.type==="cannon"?2.6:.36)*Math.sin(Math.PI*f),a.a.z+(a.b.z-a.a.z)*f);const g=(1-u/(h+1))*(1+.16*(a.level-1));a.type==="arrow"?(d.lookAt(a.b.x,.68*Fe,a.b.z),d.scale.set(.55*g,.55*g,(a.branch===1?5:3.6)*g)):(d.scale.setScalar(g),a.type==="mage"&&a.level>=3&&u>0&&(d.position.x+=.16*Math.cos(12*f+u),d.position.y+=.16*Math.sin(12*f+u)))}}for(const a of t.fx){const c=this.take("fx"+a.type),l=a.age/Ja;c.material.opacity=1-rn.smoothstep(l,.22,1),c.position.set(a.p.x,.12+a.age*.15,a.p.z),c.scale.setScalar(.22+(a.type==="blast"?4.5:a.type==="shield"?4:2.2)*.7*(1-(1-l)**3))}this.pools.forEach((a,c)=>{for(let l=this.counts.get(c)||0;l<a.length;l++)a[l].visible=!1}),this.renderer.render(this.scene,this.camera),this.feedback.draw(t.fx)}}const sh={market:{bpm:94,roots:[50,55,52,50,55,57,52,50],melody:[[74,0,76,78,81,0,78,76],[74,71,0,69,71,0,74,0],[76,0,78,81,83,81,0,78],[76,74,0,0,69,0,71,0],[78,81,0,83,86,0,83,81],[81,0,78,76,74,76,0,69],[71,74,76,0,78,76,74,71],[74,0,0,0,0,69,71,0]]},campaign:{bpm:72,roots:[48,53,45,55,48,53,50,55],melody:[[67,0,0,69,72,0,0,0],[69,0,67,0,65,0,0,0],[64,0,67,0,69,0,72,0],[71,0,0,0,67,0,0,0],[72,0,0,74,76,0,0,0],[77,0,76,0,72,0,69,0],[74,0,69,0,65,0,0,0],[67,0,0,0,62,0,0,0]]},garrison:{bpm:86,roots:[50,53,48,55,50,46,48,45],melody:[[69,0,0,65,67,69,0,0],[72,0,69,0,65,0,0,0],[67,0,64,67,72,0,0,0],[70,0,69,0,67,0,0,0],[74,0,72,0,69,0,65,0],[65,0,67,0,70,0,0,0],[72,0,67,0,64,67,0,0],[69,0,64,0,61,0,0,0]]},battle:{bpm:112,roots:[50,50,46,48,50,53,48,45],melody:[[62,0,65,0,69,67,65,0],[62,0,0,65,69,0,72,0],[70,0,65,0,62,0,65,0],[67,0,63,65,67,0,0,0],[69,0,72,0,74,72,69,0],[72,0,69,0,65,0,69,0],[67,0,70,0,72,0,67,0],[69,0,64,0,61,0,0,0]]}};class v_{constructor(){this.scene=null,this.step=0,this.next=0}set(t,e){if(e===this.scene)return;if(window.clearInterval(this.timer),this.bus){const r=this.bus,o=r.context.currentTime;r.gain.cancelScheduledValues(o),r.gain.setTargetAtTime(0,o,.034),window.setTimeout(()=>r.disconnect(),220),this.bus=void 0}if(this.scene=e,!t||!e)return;const n=t.createGain();this.bus=n,n.connect(t.destination),n.gain.setValueAtTime(0,t.currentTime),n.gain.linearRampToValueAtTime(.25,t.currentTime+.35),this.step=0,this.next=t.currentTime+.035;const s=()=>{if(t.state==="running")for(this.next=Math.max(this.next,t.currentTime+.005);this.next<t.currentTime+.2;)this.beat(t,n,e,this.next,this.step++),this.next+=30/sh[e].bpm};s(),this.timer=window.setInterval(s,60)}beat(t,e,n,s,r){const o=sh[n],a=Math.floor(r/8)%8,c=r%8,l=o.roots[a],h=o.melody[a][c],u=30/o.bpm;function f(d,g,_,p,m,v=0){const x=t.createOscillator(),M=t.createGain();x.type=p,x.frequency.setValueAtTime(440*2**((d-69)/12),s),v&&x.frequency.exponentialRampToValueAtTime(v,s+g),M.gain.setValueAtTime(1e-4,s),M.gain.exponentialRampToValueAtTime(_,s+m),M.gain.exponentialRampToValueAtTime(1e-4,s+g),x.connect(M).connect(e),x.onended=()=>{x.disconnect(),M.disconnect()},x.start(s),x.stop(s+g+.01)}n==="market"?(h&&(f(h,u*1.9,.32,"triangle",.013),f(h+12,u*.7,.065,"sine",.008)),c%2===0&&f(l+[0,7,12,7][c/2],u*2.2,.2,"sine",.014),(c===3||c===7)&&f(82,.055,.07,"triangle",.004,360)):n==="campaign"?(h&&f(h,u*3.2,.32,"sine",.09),(c===0||c===4)&&f(l-12,u*4.4,.2,"triangle",.11),c%2===0&&f(l+[12,19,24,19][c/2],u*2.3,.17,"triangle",.018)):n==="garrison"?(h&&f(h,u*1.9,.32,"triangle",.065),c%2===0&&f(l+[0,7,12,7][c/2],u*1.8,.21,"sine",.018),(c===0||c===6)&&f(44,.16,.2,"sine",.008,48)):(h&&f(h,u*1.7,.28,"triangle",.035),c%2===0&&f(l-(c===6?5:12),u*1.6,.3,"triangle",.015),[0,3,4,6].includes(c)&&f(41,.17,c===0?.43:.2,"sine",.005,43))}}const M_={arrow:["triangle",960,270,.075,3400,.028],mage:["sine",360,1080,.15,0,.036],cannon:["triangle",135,36,.2,950,.065],melee:["triangle",530,160,.08,2600,.03],claw:["sawtooth",260,90,.065,1850,.019],shield:["triangle",740,185,.15,2200,.04],blast:["sawtooth",310,54,.18,1150,.034]},y_={arrow:["triangle",310,78,.085,1700,.053],mage:["sine",790,212,.135,2700,.047],cannon:["triangle",104,34,.205,1250,.074],melee:["square",170,56,.075,2050,.031],claw:["triangle",210,65,.09,1700,.036],shield:["triangle",230,61,.14,1300,.061],blast:["triangle",95,29,.25,1050,.08]};class b_{play(t,e){const[n,s]=e.split("-"),r=(n==="hurt"?y_:M_)[s];if(!r)return;const[o,a,c,l,h,u]=r,f=t.currentTime,d=t.createGain(),g=t.createOscillator();if(d.gain.setValueAtTime(1e-4,f),d.gain.exponentialRampToValueAtTime(u,f+.003),d.gain.exponentialRampToValueAtTime(1e-4,f+l),g.type=o,g.frequency.setValueAtTime(a,f),g.frequency.exponentialRampToValueAtTime(c,f+l),g.connect(d).connect(t.destination),g.start(f),g.stop(f+l+.004),g.onended=()=>{g.disconnect(),d.disconnect()},!h)return;if(!this.noise){this.noise=t.createBuffer(1,Math.ceil(t.sampleRate*.3),t.sampleRate);const v=this.noise.getChannelData(0);for(let x=0;x<v.length;x++)v[x]=Math.random()*2-1}const _=t.createBufferSource(),p=t.createBiquadFilter(),m=t.createGain();_.buffer=this.noise,p.type=n==="hurt"?"lowpass":"bandpass",p.frequency.setValueAtTime(h,f),p.frequency.exponentialRampToValueAtTime(h*.28,f+l),m.gain.setValueAtTime(u*.9,f),m.gain.exponentialRampToValueAtTime(1e-4,f+l*.82),_.connect(p).connect(m).connect(t.destination),_.start(f),_.stop(f+l),_.onended=()=>{_.disconnect(),p.disconnect(),m.disconnect()}}}class cu{constructor(){this.best=0,this.sound=!0,this.last=new Map,this.score=new v_,this.combatAudio=new b_,this.records={};try{const t=JSON.parse(localStorage.getItem("frontier.watch")||"{}");this.records=t.schemaVersion===2&&t.records&&typeof t.records=="object"?t.records:{outpost:t.best||0},this.sound=t.sound!==!1,this.best=this.bestFor(It.id)}catch{}}bestFor(t){return Math.max(0,Math.min(3,Number(this.records[t])||0))}save(t){try{const e=JSON.parse(localStorage.getItem("frontier.watch")||"{}");e.schemaVersion===2&&Object.assign(this.records,e.records)}catch{}this.best=Math.max(this.best,this.bestFor(It.id),t),this.records[It.id]=this.best;try{localStorage.setItem("frontier.watch",JSON.stringify({schemaVersion:2,records:this.records,sound:this.sound}))}catch{}}toggle(){this.sound=!this.sound,this.save(this.best),this.play("build")}music(t){this.score.set(this.audio,this.sound&&this.audio?t:null)}unlockAudio(){if(this.sound)try{const t=this.audio??(this.audio=new AudioContext);t.state!=="running"&&t.resume().catch(()=>{})}catch{}}play(t){var e;if(!(!this.sound||!((e=navigator.userActivation)!=null&&e.hasBeenActive)))try{const n=this.audio??(this.audio=new AudioContext);n.state==="suspended"&&n.resume();const s=t.startsWith("attack-")?"attack":t.startsWith("hurt-")?"hurt":"event",r=s+(t.endsWith("-blast")||t.endsWith("-cannon")?"-heavy":"");if(n.currentTime-(this.last.get(r)??-1)<.055)return;if(this.last.set(r,n.currentTime),s!=="event"){this.combatAudio.play(n,t);return}const o=n.createOscillator(),a=n.createGain();o.type=t==="burst"||t==="blast"?"triangle":"sine",o.frequency.value={build:470,kill:620,wave:305,burst:95,blast:75,heal:740,leak:145}[t]||410,o.frequency.exponentialRampToValueAtTime(o.frequency.value*(t==="build"?1.6:.6),n.currentTime+.13),a.gain.setValueAtTime(.037,n.currentTime),a.gain.exponentialRampToValueAtTime(2e-4,n.currentTime+.19),o.connect(a).connect(n.destination),o.start(),o.stop(n.currentTime+.2)}catch{}}}const Ht=i=>document.getElementById(i);document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=es(i.dataset.icon));const ye=window.frontierPlatform??new cu;let rt=new mh(Ka(),Or(Za(ye))),ln=-1,us="",Ya=!1;const je=new URLSearchParams(location.search).get("level")!==It.id,te=new x_(Ht("map"),je),Xs=Ht("dialog"),bn=new wu(Ht("wheel"),Ht("catalog"),te.icons),vc=[...rt.profile.skills,"王国援军","皇家轰炸"],S_=[...rt.profile.icons,"army","bomb"],E_=[...rt.profile.tips,"点选道路，召唤三名临时士兵","点选区域，造成范围伤害"];Ht("map").setAttribute("aria-label",It.name+"战场");document.title=It.name+" · 微境王国";const jo=an[an.indexOf(It)+1];let lu="";function Mc(i){if(!an.some(e=>e.id===i))return;const t=new URL(location.href);t.searchParams.delete("preview"),t.hash="",t.searchParams.set("level",i),location.assign(t.href)}function hu(){rt.findHeroPath=(i,t)=>te.findHeroPath(i,t),te.feedback.reset(),rt.onAttack=i=>te.feedback.attack(i),rt.onImpact=i=>te.feedback.impact(i),rt.onChange=en,rt.onSound=i=>ye.play(i)}function ci(){te.heroSelected=!1,bn.close(),ln=-1}function w_(){return{ready:"战前布防",rest:"波间休整",fight:"交战中",win:"守望成功",lose:"防线失守"}[rt.phase]}function uu(){Ht("hp").innerHTML=rt.hp+"<em> / 20</em>",Ht("gold").textContent=String(rt.gold),Ht("hero-hp").textContent=rt.hero.hp>0?Math.ceil(rt.hero.hp)+" / "+rt.profile.hp:Math.ceil(rt.hero.dead)+" 秒后复活",Ht("hero-bar").style.width=Math.max(0,rt.hero.hp/rt.profile.hp*100)+"%",Ht("speed").textContent=rt.speed+"×",Ht("stage").textContent=rt.paused?"已暂停":w_();const i=Ht("start");i.disabled=rt.phase==="fight"||rt.ended||rt.paused,i.innerHTML=es(rt.phase==="fight"?"flag":"play")+(rt.phase==="ready"?"开始第一波":rt.phase==="rest"?"提前迎敌":rt.ended?"战斗结束":"第 "+rt.wave+" 波进行中"),document.querySelectorAll("[data-skill]").forEach(t=>{const e=Number(t.dataset.skill);t.disabled=rt.cd[e]>0||rt.paused||rt.ended||e<2&&rt.hero.hp<=0,t.classList.toggle("pick",ln===e),t.querySelector("span:last-of-type").textContent=rt.cd[e]>0?Math.ceil(rt.cd[e])+" 秒":vc[e]})}function en(){var s;Zs(),(rt.hero.hp<=0||rt.ended)&&(te.heroSelected=!1),Ht("hero-select").setAttribute("aria-pressed",String(te.heroSelected)),te.selected=bn.index,te.previewRange=bn.previewRange(rt),te.aim=ln>=2;for(const r of["sound","home-sound"]){const o=Ht(r);o.innerHTML=es(ye.sound?"sound":"mute"),o.setAttribute("aria-pressed",String(ye.sound)),o.title=ye.sound?"关闭音乐和音效":"开启音乐和音效"}Ht("pause").innerHTML=es(rt.paused?"play":"pause"),uu();const i=Math.min(9,Math.max(0,rt.phase==="fight"||rt.ended?rt.wave-1:rt.wave));Ht("wave-num").innerHTML=String(i+1).padStart(2,"0")+" <em>/ 10</em>",Ht("progress").innerHTML=On.map((r,o)=>'<i class="'+(o<i?"done":o===i?"active":"")+'"></i>').join("");const t=new Map;On[i].forEach(([r,o])=>t.set(r,(t.get(r)||0)+o));const e=((s=On[i].find(r=>r[0]==="king"))==null?void 0:s[0])||On[i][0][0];Ht("enemy-info").innerHTML='<img alt="" src="'+te.icons[e]+'"><span><small>'+(rt.phase==="fight"?"来袭敌军":"敌军预告")+"</small><br>"+Array.from(t,([r,o])=>ii[r].name+" ×"+o).join(" · ")+"</span>";const n=bn.render(rt);Ht("map-tip").textContent=n||(ln>=0?"选择"+vc[ln]+"的目标位置":te.heroSelected?"点击道路或空地移动"+rt.profile.name:""),Ht("map-tip").hidden=!Ht("map-tip").textContent,rt.ended&&!Ya&&(Ya=!0,ye.save(rt.stars),Yn("result"))}te.selectHero=()=>{rt.ended||rt.paused||rt.hero.hp<=0||je||(ci(),te.heroSelected=!0,en())};Ht("hero-select").onclick=te.selectHero;te.select=i=>{rt.ended||rt.paused||(ln=-1,te.heroSelected=!1,bn.select(i),te.selectAnchor(i),en())};te.anchor=(i,t)=>{const e=Ht("wheel").style;e.setProperty("--x",i+"%"),e.setProperty("--y",t+"%")};te.dismiss=()=>{ci(),en()};te.ground=i=>{var t;if(bn.index>=0){if(((t=rt.slots[bn.index])==null?void 0:t.type)==="barracks"&&!rt.rally(bn.index,i)){Ht("map-tip").textContent="超出集结范围，请点击圈内道路",Ht("map-tip").hidden=!1;return}ci()}else if(ln>=2)rt.skill(ln,i),ci();else if(te.heroSelected){const e=te.findHeroPath(rt.hero.p,i);if(!e.length){Ht("map-tip").hidden=!1,Ht("map-tip").textContent="此处无法到达，请选择道路或空地";return}rt.move(e),te.heroSelected=!1}en()};Ht("dismiss").onclick=()=>{ci(),en()};Ht("catalog").onclick=i=>{const t=i.target.closest("button");t&&!t.disabled&&(bn.act(rt,t.dataset.act),en())};Ht("intel").onclick=()=>{const i=Ht("enemy-info");i.hidden=!i.hidden,Ht("intel").setAttribute("aria-expanded",String(!i.hidden))};function fu(i){rt.paused||rt.ended||rt.cd[i]>0||(te.heroSelected=!1,bn.close(),i<2?(ln=-1,rt.skill(i)):ln=ln===i?-1:i,en())}vc.forEach((i,t)=>{const e=document.createElement("button");e.dataset.skill=String(t),e.className="skill",e.title=i+" · "+E_[t]+"（"+ae.skillCD[t]+" 秒冷却）",e.innerHTML='<span class="skill-icon">'+es(S_[t])+"</span><span>"+i+"</span><kbd>"+["Q","W","1","2"][t]+"</kbd>",e.onclick=()=>fu(t),Ht(t<2?"hero-skills":"tactics").append(e)});function Yn(i){i==="campaign"&&(lu=us),ci(),en(),us=i,!rt.ended&&!rt.paused&&rt.pause();const t=Ht("modal");let e="",n="";i==="campaign"?(e="选择地图",n=(rt.ended||rt.phase==="ready"&&rt.slots.every(s=>!s)?"":"<p>进入其他关卡将结束当前驻防。</p>")+an.map(s=>{var c;const o=[s.road,...(s.approaches??[]).map(l=>[...l,s.road[0]])].map(l=>'<polyline points="'+l.map(([u,f])=>u+15+","+(f+9)).join(" ")+'" />').join(""),a=((c=ye.bestFor)==null?void 0:c.call(ye,s.id))??(s.id===It.id?ye.best:0);return'<button class="mission-card" data-level="'+s.id+'" '+(!je&&s.id===It.id?"disabled":"")+'><svg aria-hidden="true" viewBox="0 0 30 18" fill="none" stroke="#ba9a59" stroke-width="1.5" stroke-linejoin="round">'+o+"</svg><span><strong>"+s.name+"</strong><small>"+s.brief+"</small></span><b>"+(a?"★".repeat(a):!je&&s.id===It.id?"当前":"进入")+"</b></button>"}).join("")):i==="guide"?(e="守望手册",n="<p>守住当前关卡的 10 波进攻。可从暂停菜单返回首页切换关卡。点击空塔位，在圆盘上选择塔型，再点同一按钮确认建造。点击已建塔，上方升级，三级可从两个方向中选择一个进阶，下方出售，均需再次点击确认。点空白处或按 Esc 收起圆盘。</p><p>箭塔与法师塔可对空。法师对付重甲，炮塔清理集群，兵营士兵拦截地面敌人。</p><p>鼠标在空白处按住左键左右拖动可旋转地图，按住 Shift 加左键拖动可平移。触屏上单指拖动战场空白处可平移，双指转动可旋转，张开或捏合可缩放。先点击英雄或其头像，再点击道路或空地移动。Q、W 释放英雄技能，按 1 或 2 再点击战场释放援军或轰炸。出兵口的圆环显示下一波倒计时，点击圆环或按空格可提前迎敌。Esc 暂停。</p>"):i==="result"?(e=rt.stars?It.name+"守住了":"防线失守",n='<div class="stars">'+"★".repeat(rt.stars)+"☆".repeat(3-rt.stars)+"</div><p>王国生命 "+rt.hp+" / 20　击败 "+rt.kills+" 名敌人<br>战斗波次 "+rt.wave+" / 10　历史最佳 "+ye.best+" 星</p>"):i==="restart"?(e="重新驻防？",n="<p>本局将结束，重新从 500 金币和第一波开始。</p>"):(e="战斗已暂停",n="<p>"+It.name+" · 第 "+rt.wave+" / 10 波<br>王国生命 "+rt.hp+"　王国金币 "+rt.gold+"</p>"),t.innerHTML="<h2>"+e+"</h2>"+n+(i==="campaign"?je?"":'<button class="secondary" data-action="back">返回</button>':i==="result"?(rt.stars&&jo?'<button class="primary" data-level="'+jo.id+'">下一关 · '+jo.name+"</button>":"")+'<button class="secondary" data-action="home">返回首页</button><button class="secondary" data-action="campaign">选择地图</button><button class="secondary" data-action="reset">再次驻防</button>':i==="restart"?'<button class="primary" data-action="reset">重新开始</button><button class="secondary" data-action="resume">返回战场</button>':'<button class="primary" data-action="resume">返回战场</button>'+(i==="pause"?'<button class="secondary" data-action="home">返回首页</button><button class="secondary" data-action="restart">重新驻防</button>':"")),Xs.open||Xs.showModal()}function du(){if(je){Mc(It.id);return}rt.ended?Yn("result"):lu==="pause"?Yn("pause"):yc()}function yc(){rt.ended||(us="",Xs.close(),rt.paused&&rt.pause())}function T_(){Xs.close(),us="",rt=new mh(Ka(),Or(Za(ye))),Ya=!1,ci(),hu(),en()}Ht("modal").onclick=i=>{const t=i.target.closest("button");if(!t||t.disabled)return;if(t.dataset.level){Mc(t.dataset.level);return}const e=t.dataset.action;e==="home"&&A_(),e==="campaign"&&Yn("campaign"),e==="back"&&du(),e==="reset"&&T_(),e==="resume"&&yc(),e==="restart"&&Yn("restart")};Xs.oncancel=i=>{i.preventDefault(),us==="campaign"?du():yc()};function A_(){if(!rt.ended&&(rt.phase!=="ready"||rt.slots.some(Boolean))&&!window.confirm("返回首页将结束本次驻防，确定离开吗？")){qr=performance.now();return}const t=new URL(location.href);t.searchParams.delete("level"),t.searchParams.set("preview",It.id),location.assign(t.href)}Ht("help").onclick=()=>Yn("guide");Ht("pause").onclick=()=>Yn("pause");Ht("speed").onclick=()=>rt.toggleSpeed();te.callWave=()=>rt.start();Ht("start").onclick=te.callWave;Ht("home-sound").onclick=Ht("sound").onclick=()=>{ye.toggle(),to(),en()};document.onkeydown=i=>{if(je||i.repeat||us)return;const t=i.key.toLowerCase();t==="escape"&&(te.heroSelected||ln>=0||bn.index>=0?(ci(),en()):Yn("pause")),t===" "&&(i.preventDefault(),rt.start());const e=["q","w","1","2"].indexOf(t);e>=0&&fu(e)};Ht("hero-img").setAttribute("src",te.icons[rt.heroId]);Ht("hero-img").setAttribute("alt",rt.profile.name);Ht("hero-label").textContent=rt.profile.name;Ht("hero-select").setAttribute("aria-label","选择"+rt.profile.name);hu();en();if(je){const i=an.indexOf(It);Ht("map").classList.add("mission-home"),document.title="选择关卡 · 边境守望",Ht("map").setAttribute("aria-label",It.name+"立体地图预览"),Ht("mission-home").hidden=!1,te.frameMissionPreview(),yu(ye,te.icons),Ht("deploy").setAttribute("aria-label","进入"+It.name+"驻防");for(const[t,e]of[["previous-map",-1],["next-map",1]]){const n=an[(i+e+an.length)%an.length],s=new URL(location.href);s.searchParams.delete("level"),s.searchParams.set("preview",n.id),s.hash="battle";const r=Ht(t);r.href=s.href,r.setAttribute("aria-label","预览"+n.name)}Ht("deploy").onclick=()=>Mc(It.id),te.ground=()=>{},te.select=()=>{}}else te.startBattleIntro();let qr=performance.now(),Ts=0,rh=0;document.addEventListener("visibilitychange",()=>{qr=performance.now(),Ts=0,document.hidden&&rt.phase==="fight"&&!rt.paused&&Yn("pause")});function Zs(){var t;const i=document.hidden||!je&&(rt.paused||rt.ended);(t=ye.music)==null||t.call(ye,i?null:je&&location.hash==="#town"?"market":je?"campaign":rt.phase==="fight"?"battle":"garrison")}function to(){ye instanceof cu&&ye.unlockAudio(),Zs()}window.addEventListener("pointerup",to);window.addEventListener("keydown",to);window.addEventListener("hashchange",Zs);document.addEventListener("visibilitychange",Zs);window.addEventListener("pagehide",()=>{var i;return(i=ye.music)==null?void 0:i.call(ye,null)});window.addEventListener("pageshow",je?Zs:to);const oh=matchMedia("(orientation: portrait)");function ja(i){const t=Math.min(.2,(i-qr)/1e3);if(qr=i,oh.matches||je&&Ht("battle-page").hidden){je&&!oh.matches&&!document.hidden&&!Ht("town-page").hidden&&te.drawTown(t,Ht("town-page").clientHeight),requestAnimationFrame(ja);return}const e=!document.hidden&&!rt.paused?te.feedback.advance(t):0;if(e>0&&!rt.ended){for(Ts+=e*rt.speed;Ts>=ae.step;)if(rt.step(ae.step),Ts-=ae.step,te.feedback.holding){Ts=0;break}}i-rh>150&&(uu(),rh=i),te.draw(rt,t),requestAnimationFrame(ja)}requestAnimationFrame(ja);
