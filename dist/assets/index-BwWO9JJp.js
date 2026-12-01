(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Wi=(...i)=>[[-12,-1],[-9,-1],...i,[11,-3]],Qu=[{id:"outpost",name:"林间哨站",brief:"沿森林弯道建立第一条防线，守住通往城门的最后一个转角。",seed:2318744269,grass:"#acbf7c",road:Wi([-7,-4],[-3,-4],[-1,-2],[-1,2],[-3,4],[-1,5],[3,5],[5,3],[5,-1],[7,-3]),sites:[[-8,1.1],[-5,-1.65],[-3.6,-6.05],[1,-3.6],[-4.3,1.65],[1.9,2.6],[7.35,1.45],[7,-5.25]],assaults:[]},{id:"mill",name:"溪湾磨坊",brief:"狼骑沿溪湾急转南下。在磨坊旁的回头弯设置兵营，让快骑两次经过同一片火力区。",seed:8192,grass:"#b4bc7c",road:Wi([-6,-1],[-5,2],[-6,4.7],[-3.6,5.5],[-1,4.4],[.2,.1],[1,-3.8],[3.5,-5.1],[6,-3],[7,.3],[9,.7],[10,-1]),sites:[[-7.2,1.5],[-3.2,2.8],[-3.1,-.8],[2.4,-1.1],[2.6,3.1],[4.6,-.6],[8.2,-2.4],[9.4,2.6]],assaults:[[["wolf",8,1.3,0],["goblin",8,.8,4]],[["goblin",15,.65,0],["wolf",9,.75,5]],[["wolf",15,.58,0],["orc",5,1.3,4]],[["bat",11,.8,0],["wolf",12,.75,3]],[["stone",3,4,0],["goblin",18,.5,2]],[["orc",10,1.15,0],["wolf",19,.52,4]],[["bat",17,.7,0],["wolf",18,.52,7]],[["stone",5,2.6,0],["orc",12,1,3],["wolf",15,.55,8]],[["wolf",28,.44,0],["bat",20,.58,3],["stone",4,2.7,6]],[["king",1,1,3],["wolf",26,.48,0],["orc",14,.88,5],["bat",17,.65,10]]]},{id:"stones",name:"古环遗迹",brief:"敌军绕石环行进。法师塔可从环内持续打击重甲，炮塔适合守住兽人聚集的入口。",seed:15177,grass:"#b6ada2",road:Wi([-6,-.7],[-5,-3.6],[-2.8,-5.3],[2,-5.6],[5.1,-4],[6,-.4],[4.4,3.4],[1.2,4.9],[-2.5,3.8],[-3.8,1.5],[-2,.2],[1.5,-.2],[4.6,1.4],[7.4,2.4],[9,.5]),sites:[[-7.1,-3.3],[-3.1,-2.4],[1.8,-3.5],[3.6,-2.1],[-1.2,2.2],[2.1,2.25],[7.8,-1.2],[10,2.3]],assaults:[[["orc",5,1.7,0],["goblin",9,.93,2]],[["orc",8,1.35,0],["wolf",7,1,5]],[["stone",2,6,0],["goblin",15,.7,2]],[["orc",13,.9,0],["bat",8,1,3]],[["stone",4,3.2,0],["orc",8,1.1,4]],[["orc",16,.82,0],["wolf",13,.74,5]],[["bat",19,.62,0],["stone",5,2.6,3]],[["stone",7,2.2,0],["goblin",23,.45,1],["orc",12,.85,6]],[["orc",23,.68,0],["stone",7,2,2]],[["king",1,1,5],["stone",8,2.15,0],["orc",20,.75,3],["bat",15,.8,10]]]},{id:"beacon",name:"烽火山口",brief:"敌军穿过山脊的两段折返路，蝙蝠与地面队伍交错抵达。沿中段展开防空，留一座塔守住出口。",seed:32093,grass:"#c1ccd1",road:Wi([-6.5,-3.7],[-3.7,-5],[.3,-4.6],[2,-2.8],[-.5,-1.3],[-4.8,.4],[-5.7,2.5],[-3.4,4.9],[.6,5.2],[3.4,3.1],[3.6,.4],[5.5,-1.1],[7.7,-.8]),sites:[[-6.4,-1],[-3.5,-2.9],[2,-.6],[-1.8,1.25],[-.6,3.2],[1.5,2.05],[5.6,1.4],[7.8,-3.15]],assaults:[[["goblin",12,.75,0],["bat",6,1.1,4]],[["bat",12,.79,0],["wolf",9,.83,4]],[["orc",9,1.2,0],["bat",11,.8,3]],[["wolf",19,.57,0],["goblin",14,.6,3]],[["stone",4,3.4,0],["bat",15,.66,3]],[["bat",20,.56,0],["orc",13,.9,4]],[["wolf",18,.6,0],["stone",6,2.4,2],["bat",12,.65,6]],[["bat",23,.52,0],["orc",15,.8,3],["wolf",14,.62,8]],[["stone",7,2.05,0],["bat",26,.52,2],["wolf",20,.55,5]],[["king",1,1,4],["orc",18,.77,0],["bat",28,.53,2],["stone",6,2.3,7]]]},{id:"amber",name:"琥珀矿谷",seed:17851,grass:"#c5ab7d",brief:"矿车轨道旁的发夹弯能让炮塔反复覆盖石巨人。留意从后方追上的狼骑。",road:Wi([-7,-4],[-3,-4],[0,-2],[-3,1],[-6,3],[-4,5],[2,5],[5,3],[3,0],[6,-3]),sites:[[-8,1],[-5,-2],[-1,-4.8],[-1.6,1.8],[-4,3.1],[1.6,3],[5.4,.7],[8,-1]],assaults:[[["goblin",12,.8,0],["wolf",4,1,5]],[["orc",8,1.3,0],["goblin",12,.7,4]],[["stone",2,3,0],["wolf",10,.8,4]],[["wolf",18,.7,0],["bat",8,1,6]],[["stone",4,2.8,0],["orc",10,1,5]],[["goblin",24,.48,0],["wolf",12,.8,6]],[["stone",5,2.3,0],["bat",14,.8,4]],[["orc",17,.8,0],["wolf",16,.6,6]],[["stone",7,2,0],["orc",16,.85,4]],[["king",1,1,6],["stone",5,2,0],["wolf",20,.65,7]]]},{id:"marsh",name:"萤灯湿地",seed:27534,grass:"#86aa91",brief:"芦苇水塘之间有两段长直道。蝙蝠越过驻军，需在堤岸内侧布置防空火力。",road:Wi([-7,2],[-6,4],[1,4],[3,2],[1,0],[-4,-1],[-5,-4],[-2,-5],[5,-5],[7,-2]),sites:[[-8.6,2.8],[-5,2],[-1,2],[4.5,2],[-2.6,-2.8],[0,-3.3],[4,-2.8],[8.4,-.7]],assaults:[[["wolf",9,.9,0],["bat",5,1,4]],[["goblin",14,.7,0],["bat",8,.9,4]],[["orc",8,1.2,0],["wolf",9,.8,3]],[["bat",16,.7,0],["orc",8,1,5]],[["stone",3,2.8,0],["bat",13,.85,4]],[["wolf",20,.55,0],["bat",12,.7,6]],[["orc",16,.9,0],["bat",18,.6,4]],[["stone",5,2.3,0],["wolf",14,.75,5]],[["bat",26,.56,0],["orc",18,.8,4]],[["king",1,1,5],["bat",23,.65,0],["orc",18,.8,6]]]},{id:"salt",name:"白盐风港",grass:"#d4caa5",seed:43100,brief:"南北两条盐道在码头前汇合，狼骑从两翼逼近。",road:[[-2,0],[2,3],[6,3],[8,-2],[11,-3]],approaches:[[[-12,-3],[-8,-5],[-5,-4]],[[-10,5],[-7,4],[-5,2]]],sites:[[-9,-2],[-8,2],[-2,-3],[-2,3],[2,0],[5,1],[6,-2],[9,1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,4]],[["goblin",11,.75,0],["bat",9,.9,4]],[["wolf",10,.85,0],["bat",10,.9,4]],[["goblin",13,.75,0],["wolf",11,.85,4],["bat",11,.9,8]],[["wolf",12,.85,0],["goblin",14,.75,4]],[["goblin",15,.75,0],["bat",13,.9,4]],[["wolf",14,.85,0],["bat",14,.9,4]],[["goblin",17,.75,0],["wolf",15,.85,4],["bat",15,.9,8]],[["wolf",16,.85,0],["goblin",18,.75,4]],[["goblin",19,.75,0],["bat",17,.9,4],["king",1,1,7]]]},{id:"kiln",name:"赤陶窑场",grass:"#c39775",seed:43951,brief:"三条运陶道汇入窑场，留住重甲队伍再用炮塔集中打击。",road:[[0,1],[3,4],[6,2],[5,-2],[11,-3]],approaches:[[[-10,-5],[-6,-4],[-3,-1]],[[-12,0],[-7,0],[-4,1]],[[-9,6],[-5,5],[-2,3]]],sites:[[-9,-2],[-7,3],[-2,-3],[-2,5],[2,0],[6,4],[7,-4],[8,1]],assaults:[[["orc",5,1.2,0],["stone",2,2.7,4]],[["stone",2,2.7,0],["goblin",11,.75,4]],[["orc",7,1.2,0],["goblin",12,.75,4]],[["stone",3,2.7,0],["orc",8,1.2,4],["goblin",13,.75,8]],[["orc",9,1.2,0],["stone",4,2.7,4]],[["stone",4,2.7,0],["goblin",15,.75,4]],[["orc",11,1.2,0],["goblin",16,.75,4]],[["stone",5,2.7,0],["orc",12,1.2,4],["goblin",17,.75,8]],[["orc",13,1.2,0],["stone",6,2.7,4]],[["stone",6,2.7,0],["goblin",19,.75,4],["king",1,1,7]]]},{id:"orchid",name:"紫藤庭院",grass:"#afb58c",seed:44802,brief:"两条花径从庭院两端绕入中央，蝙蝠与步兵在花架前交汇。",road:[[1,0],[4,-3],[7,-4],[9,-2],[11,-3]],approaches:[[[-11,-4],[-7,-5],[-4,-3],[-5,-1]],[[-10,5],[-5,3],[-2,5],[1,3]]],sites:[[-9,-2],[-7,2],[-2,-3],[-2,3],[3,1],[3,4],[7,-1],[10,0]],assaults:[[["bat",8,.9,0],["wolf",8,.85,4]],[["wolf",9,.85,0],["orc",6,1.2,4]],[["bat",10,.9,0],["orc",7,1.2,4]],[["wolf",11,.85,0],["bat",11,.9,4],["orc",8,1.2,8]],[["bat",12,.9,0],["wolf",12,.85,4]],[["wolf",13,.85,0],["orc",10,1.2,4]],[["bat",14,.9,0],["orc",11,1.2,4]],[["wolf",15,.85,0],["bat",15,.9,4],["orc",12,1.2,8]],[["bat",16,.9,0],["wolf",16,.85,4]],[["wolf",17,.85,0],["orc",14,1.2,4],["king",1,1,7]]]},{id:"tide",name:"潮汐灯塔",grass:"#90aaa1",seed:45653,brief:"三条堤道在灯塔下合流，守住回折的海堤就能覆盖两段主路。",road:[[-1,0],[2,-3],[5,-1],[4,3],[7,4],[9,1],[11,-3]],approaches:[[[-10,-5],[-7,-4],[-4,-2]],[[-13,0],[-8,1],[-5,0]],[[-9,6],[-6,4],[-3,3]]],sites:[[-9,-2],[-8,3],[-2,-3],[-1,3],[2,0],[7,1],[7,-2],[10,3]],assaults:[[["goblin",10,.75,0],["bat",8,.9,4]],[["bat",9,.9,0],["stone",2,2.7,4]],[["goblin",12,.75,0],["stone",3,2.7,4]],[["bat",11,.9,0],["goblin",13,.75,4],["stone",3,2.7,8]],[["goblin",14,.75,0],["bat",12,.9,4]],[["bat",13,.9,0],["stone",4,2.7,4]],[["goblin",16,.75,0],["stone",5,2.7,4]],[["bat",15,.9,0],["goblin",17,.75,4],["stone",5,2.7,8]],[["goblin",18,.75,0],["bat",16,.9,4]],[["bat",17,.9,0],["stone",6,2.7,4],["king",1,1,7]]]},{id:"crown",name:"王冠隘门",grass:"#a5a694",seed:46504,brief:"南北山道合流后绕过城墙，树王由一翼进场，另一翼仍会增援。",road:[[-3,0],[0,3],[3,3],[4,-1],[6,-4],[9,-4],[11,-3]],approaches:[[[-10,-5],[-6,-5],[-4,-3]],[[-11,4],[-7,5],[-5,2]]],sites:[[-9,-3],[-8,3],[-2,-3],[-3,3],[2,0],[5,2],[7,-2],[10,-1]],assaults:[[["stone",2,2.7,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["wolf",9,.85,4]],[["stone",3,2.7,0],["wolf",10,.85,4]],[["orc",8,1.2,0],["stone",3,2.7,4],["wolf",11,.85,8]],[["stone",4,2.7,0],["orc",9,1.2,4]],[["orc",10,1.2,0],["wolf",13,.85,4]],[["stone",5,2.7,0],["wolf",14,.85,4]],[["orc",12,1.2,0],["stone",5,2.7,4],["wolf",15,.85,8]],[["stone",6,2.7,0],["orc",13,1.2,4]],[["orc",14,1.2,0],["wolf",17,.85,4],["king",1,1,7]]]},{id:"harvest",name:"金穗风原",grass:"#c1bc88",seed:58321,brief:"两条田埂在风车前相接，狼骑快袭与密集步兵交替进场。",road:[[-2,1],[1,4],[6,4],[7,1],[4,-2],[7,-4],[12,-2]],approaches:[[[-12,-3],[-8,-4],[-6,-1]],[[-10,5],[-6,4],[-4,2]]],sites:[[-9,-2],[-7,2],[-3,-2],[-2,4],[2,-1],[4,2],[7,-2],[9,1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,3]],[["goblin",11,.75,0],["orc",6,1.2,4]],[["wolf",10,.85,0],["orc",7,1.2,5]],[["goblin",13,.75,0],["wolf",11,.85,3],["orc",8,1.2,6]],[["wolf",12,.85,0],["goblin",14,.75,4]],[["goblin",15,.75,0],["orc",10,1.2,5]],[["wolf",15,.85,0],["orc",12,1.2,3]],[["goblin",18,.75,0],["wolf",16,.85,4],["orc",13,1.2,7]],[["wolf",17,.85,0],["goblin",19,.75,5]],[["goblin",20,.75,0],["orc",15,1.2,3],["king",1,1,7]]]},{id:"observatory",name:"铜环星台",grass:"#9a9cad",seed:59294,brief:"三条石径汇向星台，空袭与重甲交替抵达，在环形主路内侧兼顾两段射界。",road:[[0,-1],[4,-4],[7,-2],[7,2],[4,4],[2,2],[0,4],[1,7]],approaches:[[[-11,-4],[-7,-5],[-3,-3]],[[-13,0],[-8,0],[-4,-1]],[[-10,5],[-6,4],[-3,1]]],sites:[[-9,-2],[-7,2],[-1,-4],[-2,3],[2,0],[5,1],[7,-4],[9,1]],assaults:[[["bat",8,.9,0],["stone",2,2.7,4]],[["stone",2,2.7,0],["wolf",9,.85,5]],[["bat",10,.9,0],["wolf",10,.85,6]],[["stone",3,2.7,0],["bat",11,.9,4],["wolf",11,.85,8]],[["bat",12,.9,0],["stone",4,2.7,5]],[["stone",4,2.7,0],["wolf",13,.85,6]],[["bat",15,.9,0],["wolf",15,.85,4]],[["stone",5,2.7,0],["bat",16,.9,5],["wolf",16,.85,9]],[["bat",17,.9,0],["stone",6,2.7,6]],[["stone",6,2.7,0],["wolf",18,.85,4],["king",1,1,7]]]},{id:"spore",name:"绯伞菌林",grass:"#9bb093",seed:60267,brief:"菌盖下的南北小径合流后绕过林中空地，在折返处拦截成群兽人。",road:[[-1,1],[2,-2],[5,-2],[6,1],[3,4],[5,6],[10,4]],approaches:[[[-12,-2],[-9,-4],[-5,-4],[-6,-1]],[[-11,4],[-8,3],[-5,5],[-3,3]]],sites:[[-9,-2],[-6,2],[-3,-2],[-1,4],[2,1],[7,3],[7,-2],[10,2]],assaults:[[["orc",5,1.2,0],["goblin",10,.75,5]],[["goblin",11,.75,0],["bat",9,.9,6]],[["orc",7,1.2,0],["bat",10,.9,7]],[["goblin",13,.75,0],["orc",8,1.2,5],["bat",11,.9,10]],[["orc",9,1.2,0],["goblin",14,.75,6]],[["goblin",15,.75,0],["bat",13,.9,7]],[["orc",12,1.2,0],["bat",15,.9,5]],[["goblin",18,.75,0],["orc",13,1.2,6],["bat",16,.9,11]],[["orc",14,1.2,0],["goblin",19,.75,7]],[["goblin",20,.75,0],["bat",18,.9,5],["king",1,1,7]]]},{id:"bell",name:"霜钟修院",grass:"#c3cecd",seed:61240,brief:"三条雪径汇到钟楼前，石巨人掩护后续狼骑。守住钟楼东侧的回头弯。",road:[[-2,-1],[0,-3],[4,-3],[3,0],[1,2],[4,4],[8,2],[12,1]],approaches:[[[-10,-5],[-7,-4],[-4,-3]],[[-13,1],[-9,0],[-5,0]],[[-9,6],[-6,4],[-4,2]]],sites:[[-9,-2],[-8,3],[-2,-4],[-2,3],[1,-1],[4,2],[6,-2],[9,0]],assaults:[[["stone",2,2.7,0],["wolf",8,.85,3]],[["wolf",9,.85,0],["orc",6,1.2,4]],[["stone",3,2.7,0],["orc",7,1.2,5]],[["wolf",11,.85,0],["stone",3,2.7,3],["orc",8,1.2,6]],[["stone",4,2.7,0],["wolf",12,.85,4]],[["wolf",13,.85,0],["orc",10,1.2,5]],[["stone",5,2.7,0],["orc",12,1.2,3]],[["wolf",16,.85,0],["stone",5,2.7,4],["orc",13,1.2,7]],[["stone",6,2.7,0],["wolf",17,.85,5]],[["wolf",18,.85,0],["orc",15,1.2,3],["king",1,1,7]]]},{id:"aerie",name:"云帆驿站",grass:"#a8b6a5",seed:62213,brief:"两路山道从西南和西北登上系留坪，地面重甲与蝙蝠混编，出口前的折弯是最后一道防线。",road:[[1,0],[4,3],[7,3],[8,0],[6,-3],[9,-4],[12,-3]],approaches:[[[-11,-4],[-7,-5],[-5,-2],[-2,-3]],[[-10,5],[-7,3],[-5,5],[-2,4],[0,2]]],sites:[[-9,-2],[-7,1],[-3,0],[0,5],[3,-1],[5,1],[9,-2],[10,1]],assaults:[[["bat",8,.9,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["stone",2,2.7,5]],[["bat",10,.9,0],["stone",3,2.7,6]],[["orc",8,1.2,0],["bat",11,.9,4],["stone",3,2.7,8]],[["bat",12,.9,0],["orc",9,1.2,5]],[["orc",10,1.2,0],["stone",4,2.7,6]],[["bat",15,.9,0],["stone",5,2.7,4]],[["orc",13,1.2,0],["bat",16,.9,5],["stone",5,2.7,9]],[["bat",17,.9,0],["orc",14,1.2,6]],[["orc",15,1.2,0],["stone",6,2.7,4],["king",1,1,7]]]},{id:"indigo",name:"靛溪染坊",grass:"#9fb6a1",seed:76101,brief:"两条布商小径汇入曲折的堤道，利用染坊前的弯道阻击狼骑。",road:[[-3,1],[0,4],[4,4],[5,1],[2,-1],[5,-4],[10,-4],[12,-2]],approaches:[[[-12,-2],[-9,-4],[-6,-4],[-5,-1]],[[-10,5],[-7,4],[-5,2]]],sites:[[-9,-2],[-8,2],[-3,-2],[-3,4],[2,1],[7,2],[7,-2],[10,-1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,3]],[["goblin",11,.75,0],["bat",9,.9,3]],[["wolf",10,.85,0],["bat",10,.9,3]],[["goblin",13,.75,0],["wolf",11,.85,3],["bat",11,.9,6]],[["wolf",12,.85,0],["goblin",14,.75,3]],[["goblin",15,.75,0],["bat",13,.9,3]],[["wolf",14,.85,0],["bat",14,.9,3]],[["goblin",17,.75,0],["wolf",15,.85,3],["bat",15,.9,6]],[["wolf",16,.85,0],["goblin",18,.75,3]],[["goblin",19,.75,0],["bat",17,.9,3],["king",1,1,7]]]},{id:"fossil",name:"巨骨旱谷",grass:"#c8af89",seed:76994,brief:"三路敌军沿化石谷聚集，石巨人与重甲步兵在狭长谷道中重叠。",road:[[0,-1],[3,1],[1,4],[4,5],[8,3],[7,0],[10,-3]],approaches:[[[-11,-4],[-7,-5],[-4,-3]],[[-13,0],[-8,1],[-5,-1]],[[-9,6],[-6,4],[-3,3]]],sites:[[-9,-2],[-8,3],[-2,-4],[-1,4],[3,-1],[5,2],[6,-2],[10,1]],assaults:[[["stone",2,2.7,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["wolf",9,.85,4]],[["stone",3,2.7,0],["wolf",10,.85,4]],[["orc",8,1.2,0],["stone",3,2.7,4],["wolf",11,.85,8]],[["stone",4,2.7,0],["orc",9,1.2,4]],[["orc",10,1.2,0],["wolf",13,.85,4]],[["stone",5,2.7,0],["wolf",14,.85,4]],[["orc",12,1.2,0],["stone",5,2.7,4],["wolf",15,.85,8]],[["stone",6,2.7,0],["orc",13,1.2,4]],[["orc",14,1.2,0],["wolf",17,.85,4],["king",1,1,7]]]},{id:"lotus",name:"青莲水榭",grass:"#9db6a3",seed:77887,brief:"两路敌人沿荷塘堤岸合流，蝙蝠混在地面队伍间，水榭东侧适合集中防空。",road:[[0,1],[2,-3],[6,-3],[7,0],[4,3],[7,5],[11,3]],approaches:[[[-11,-3],[-8,-4],[-6,-1],[-3,-2]],[[-10,5],[-7,3],[-4,4],[-2,2]]],sites:[[-9,-1],[-7,1],[-3,-4],[-1,4],[2,1],[7,3],[8,-3],[9,1]],assaults:[[["bat",8,.9,0],["wolf",8,.85,5]],[["wolf",9,.85,0],["goblin",11,.75,5]],[["bat",10,.9,0],["goblin",12,.75,5]],[["wolf",11,.85,0],["bat",11,.9,5],["goblin",13,.75,10]],[["bat",12,.9,0],["wolf",12,.85,5]],[["wolf",13,.85,0],["goblin",15,.75,5]],[["bat",14,.9,0],["goblin",16,.75,5]],[["wolf",15,.85,0],["bat",15,.9,5],["goblin",17,.75,10]],[["bat",16,.9,0],["wolf",16,.85,5]],[["wolf",17,.85,0],["goblin",19,.75,5],["king",1,1,7]]]},{id:"dragonforge",name:"赤龙熔炉",grass:"#a99583",seed:78780,brief:"三条矿道通向王国终炉，末波的树王、石巨人和蝙蝠同时威胁最后的城门。",road:[[-2,0],[1,-3],[5,-3],[4,0],[1,3],[4,5],[8,3],[9,0],[12,-2]],approaches:[[[-11,-4],[-8,-5],[-5,-3]],[[-13,0],[-9,1],[-6,0]],[[-9,6],[-6,4],[-4,2]]],sites:[[-9,-2],[-8,3],[-2,-3],[-2,3],[1,0],[5,2],[7,-2],[10,3]],assaults:[[["orc",5,1.2,0],["bat",8,.9,3]],[["bat",9,.9,0],["stone",2,2.7,3]],[["orc",7,1.2,0],["stone",3,2.7,3]],[["bat",11,.9,0],["orc",8,1.2,3],["stone",3,2.7,6]],[["orc",9,1.2,0],["bat",12,.9,3]],[["bat",13,.9,0],["stone",4,2.7,3]],[["orc",11,1.2,0],["stone",5,2.7,3]],[["bat",15,.9,0],["orc",12,1.2,3],["stone",5,2.7,6]],[["orc",13,1.2,0],["bat",16,.9,3]],[["bat",17,.9,0],["stone",6,2.7,3],["king",1,1,7],["stone",4,2.1,4]]]}],xn=Qu.map((i,t)=>({...i,name:String(t+1).padStart(2,"0")+" · "+i.name}));var Gh;const rl=new URLSearchParams((Gh=globalThis.location)==null?void 0:Gh.search),tf=rl.get("level")??rl.get("preview"),Ot=xn.find(i=>i.id===tf)??xn[0],Qt=(i,t)=>({x:i,z:t}),Ht=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Wh=Ot.road.map(([i,t])=>Qt(i,t)),Ii=(i,t,e)=>Qt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function Xh(i){const t=[i[0]];for(let n=1;n<i.length-1;n++){const s=Ii(i[n],i[n-1],.23),r=Ii(i[n],i[n+1],.23);for(let o=0;o<=8;o++){const a=o/8;t.push(Ii(Ii(s,i[n],a),Ii(i[n],r,a),a))}}t.push(i[i.length-1]);const e=t.map((n,s)=>s?Ht(n,t[s-1]):0);return{points:t,lengths:e,total:e.reduce((n,s)=>n+s,0)}}const ir=Xh(Wh),Qn=(Ot.approaches??[]).map(i=>Xh([...i.map(([t,e])=>Qt(t,e)),Wh[0]])),sr=[ir,...Qn],pn=ir.points,qh=ir.total;function Ue(i,t=0){const e=i<0&&Qn[t]?Qn[t]:ir;e!==ir&&(i+=e.total);for(let n=1;n<e.points.length;n++){if(i<=e.lengths[n])return Ii(e.points[n-1],e.points[n],Math.max(0,i)/e.lengths[n]);i-=e.lengths[n]}return e.points[e.points.length-1]}function Un(i){let t={d:0,lane:0},e=1/0;for(const[n,s]of sr.entries()){let r=n?-s.total:0;for(let o=1;o<s.points.length;o++){const a=s.points[o-1],c=s.points[o],l=s.lengths[o],h=Math.max(0,Math.min(1,((i.x-a.x)*(c.x-a.x)+(i.z-a.z)*(c.z-a.z))/(l*l))),u=Ht(i,Ii(a,c,h));u<e&&(e=u,t={d:r+h*l,lane:Math.max(0,n-1)}),r+=l}}return t}const Ea=i=>Un(i).d,xe=Ot.sites.map(([i,t])=>Qt(i,t)),Yh=.85,Ta=.28+(2.05-.28)*Yh,Me={arrow:{name:"箭塔",en:"ARCHER",desc:"快速单攻 · 可对空",cost:100,damage:12,range:5.5,interval:.78,color:"#488356"},barracks:{name:"兵营",en:"BARRACKS",desc:"士兵拦截 · 仅地面",cost:120,damage:7,range:3.6,interval:1,color:"#40849a"},mage:{name:"法师塔",en:"ARCANE",desc:"魔法破甲 · 可对空",cost:150,damage:29,range:5.2,interval:1.3,color:"#9065aa"},cannon:{name:"炮塔",en:"CANNON",desc:"范围爆炸 · 仅地面",cost:160,damage:32,range:5.3,interval:1.75,color:"#ad7242"}},Fi=240,Ks={arrow:[{name:"林卫双弓",desc:"两名游侠同时射击两个目标",icon:"army"},{name:"鹰眼弩台",desc:"射程增加，单发重弩伤害更高",icon:"target"}],barracks:[{name:"银槊营",desc:"五名长枪兵分头拦截，集结范围扩大",icon:"army"},{name:"铁锤堡",desc:"四名重锤卫士，击中敌人时造成眩晕",icon:"shield"}],mage:[{name:"霜晶塔",desc:"冰晶短暂冻结命中的敌人",icon:"shield"},{name:"双星塔",desc:"双星同时向两个目标发射魔弹",icon:"target"}],cannon:[{name:"地鸣炮",desc:"重弹威力更强，爆炸范围扩大",icon:"bomb"},{name:"双联炮",desc:"双炮交替开火，装填时间缩短",icon:"army"}]},di={goblin:{name:"哥布林",hp:55,speed:1.35,armor:0,reward:8,leak:1},wolf:{name:"狼骑兵",hp:77,speed:2.15,armor:.06,reward:9,leak:1},orc:{name:"盾牌兽人",hp:155,speed:1.08,armor:.65,reward:14,leak:2},bat:{name:"飞行蝙蝠",hp:65,speed:1.9,armor:0,reward:9,leak:1},stone:{name:"石巨人",hp:430,speed:.84,armor:.36,reward:32,leak:3},king:{name:"腐化树王",hp:2300,speed:.73,armor:.38,reward:140,leak:5}},Kn=Ot.assaults.length?Ot.assaults:[[["goblin",8,.9,0],["goblin",6,1.1,8]],[["goblin",10,.7,0],["wolf",8,.95,4]],[["orc",8,1.4,0],["goblin",12,.66,2]],[["bat",14,.85,0],["goblin",12,.72,3]],[["stone",3,5,1],["goblin",18,.6,0]],[["orc",12,1,0],["wolf",18,.65,3]],[["stone",5,3,0],["bat",18,.7,2]],[["goblin",22,.45,0],["orc",16,.8,3],["wolf",12,.65,9]],[["stone",8,2,0],["bat",22,.6,3],["orc",14,.9,4]],[["orc",16,.85,0],["king",1,1,5],["stone",5,2,8],["bat",20,.65,7]]],fe={gold:500,hp:20,upgrades:[100,180],refund:.6,rest:12,waveReward:35,heroHP:160,revive:12,heal:48,shieldDamage:32,skillCD:[13,18,24,32],blast:110,blastRadius:3,reinforceTime:14,soldierHP:48,soldierRevive:7,step:1/30};function ef(){if(xe.length!==8||Kn.length!==10||Kn.some(i=>i.some(([t,e,n,s])=>!di[t]||e<1||n<=0||s<0))||Object.values(Me).some(i=>Math.min(i.cost,i.damage,i.interval,i.range)<=0))throw Error("关卡配置无效")}const to=5,Aa="frontier.tower-research",ol={arrow:["精钢箭头","速射训练","射击间隔 −5%"],barracks:["武器训练","前线部署","集结半径 +0.3"],mage:["奥术增幅","远距施法","攻击半径 +0.3"],cannon:["重型炮弹","扩散装药","爆炸半径 +0.2"]};function Cc(i){return 3+xn.reduce((t,e)=>{var s;const n=((s=i.bestFor)==null?void 0:s.call(i,e.id))??(e.id===Ot.id?i.best:0);return t+(Number.isFinite(n)?Math.max(0,Math.min(3,Math.floor(n))):0)},0)}function al(i){return Object.values(i).reduce((t,e)=>t+e.power+e.specialty,0)}function uo(i){var e;const t={};try{const n=JSON.parse(localStorage.getItem(Aa)||"{}");for(const s of Object.keys(Me)){const r={power:0,specialty:0};for(const o of["power","specialty"]){const a=(e=n==null?void 0:n[s])==null?void 0:e[o];r[o]=Number.isInteger(a)?Math.max(0,Math.min(a,to,i)):0,i-=r[o]}t[s]=r}}catch{}return t}const fo=["hero","frost","forge"],jh={hero:{name:"圣骑士",role:"近战守卫",hp:160,reach:1.35,leash:2.8,damage:13,interval:.85,skills:["盾击","圣光治疗"],icons:["shield","heal"],tips:["震晕身边地面敌人","治疗自己与附近士兵"]},frost:{name:"霜羽先知",role:"远程控场 · 可对空",hp:110,reach:3.8,leash:4.8,damage:12,interval:1.25,skills:["冰封环","三棱冰矢"],icons:["target","army"],tips:["冻结周围敌人 2.5 秒","向最近的至多三个敌人各射出一枚强力冰矢"]},forge:{name:"熔炉铁卫",role:"近战重装 · 震地重锤",hp:220,reach:1.45,leash:2.8,damage:24,interval:1.45,skills:["熔岩震击","铸铁壁垒"],icons:["bomb","shield"],tips:["灼伤周围地面敌人并使其短暂眩晕","恢复 24 点生命，接下来 5 秒所受伤害降低 65%"]}},Ca=i=>fo.some(t=>t===i);function Rc(){const i=new URLSearchParams(location.search).get("hero");if(Ca(i))return i;try{const t=localStorage.getItem("frontier.hero");if(Ca(t))return t}catch{}return"hero"}function nf(i,t){const e=document.querySelector("#mission-home"),n=e.querySelector("dialog"),s=v=>{var x;return((x=i.bestFor)==null?void 0:x.call(i,v))??(v===Ot.id?i.best:0)};e.querySelector("#home-name").textContent=Ot.name;const r=e.querySelector("#home-medals"),o=xn.map(v=>v.name+"　"+s(v.id)+" / 3 星");function a(v,x){n.querySelector("h2").textContent=v,n.querySelector(".panel-content").replaceChildren(...x.map(M=>{const T=document.createElement("p");return T.textContent=M,T})),n.showModal()}for(let v=1;v<=3;v++){const x=document.createElement("button");x.className=v<=s(Ot.id)?"earned":"",x.innerHTML='<i class="chest" aria-hidden="true"></i><span>'+v+" 星</span>",x.setAttribute("aria-label",Ot.name+" "+v+" 星记录"),x.onclick=()=>a("战役记录",o),r.append(x)}const c=Object.keys(Me);function l(v,x,M){const T=document.createElement("article");if(M){const z=new Image;z.alt="",z.src=M,T.append(z)}const S=document.createElement("div"),E=document.createElement("h2");E.textContent=v;const P=document.createElement("p");return P.textContent=x,S.append(E,P),T.append(S),T}e.querySelector("#shop-page .page-content").append(...c.map(v=>l(Me[v].name,Me[v].desc+" · 建造 "+Me[v].cost+" 金币",t[v])));const h=e.querySelector("#tech-page .page-content"),u=Cc(i);function f(){const v=uo(u),x=u-al(v),M=document.createElement("header");M.innerHTML='<strong aria-live="polite">可用科技点　'+x+"</strong><span>初始 3 点，每新增一颗关卡最佳星再得 1 点。每级消耗 1 点，可免费退点。</span>",h.replaceChildren(M);for(const T of c){const S=v[T]??{power:0,specialty:0},E=l(Me[T].name,Ks[T].map(z=>z.name).join(" / "),t[T]),P=E.lastElementChild;for(const z of["power","specialty"]){const y=S[z],A=document.createElement("div");A.className="research-line";const k=ol[T][z==="power"?0:1],G=z==="power"?"伤害 +10%":ol[T][2],Y=document.createElement("div");Y.innerHTML="<b>"+k+"</b><small>每级"+G+"</small>",A.append(Y);for(const tt of[-1,1]){const V=document.createElement("button");if(V.textContent=tt<0?"−":"+",V.setAttribute("aria-label",Me[T].name+k+(tt<0?"退点":"加点")),V.disabled=tt<0?y===0:y===to||x===0,V.onclick=()=>{const nt=uo(u),Z=nt[T]??{power:0,specialty:0},_t=Z[z]+tt;if(_t>=0&&_t<=to&&(tt<0||al(nt)<u)){nt[T]={...Z,[z]:_t};try{localStorage.setItem(Aa,JSON.stringify(nt))}catch{M.textContent="未能保存，请检查浏览器存储后重试。";return}}f()},A.append(V),tt<0){const nt=document.createElement("span");nt.textContent=y+"/"+to,A.append(nt)}}P.append(A)}h.append(E)}}f(),window.addEventListener("storage",v=>{v.key===Aa&&f()});const d=e.querySelector("#hero-page .page-content");function g(){const v=Rc();d.replaceChildren(...fo.map(x=>{const M=jh[x],T=l(M.name,M.role+" · 生命 "+M.hp+`
`+M.skills.map((E,P)=>E+" · "+M.tips[P]).join(`
`),t[x]),S=document.createElement("button");return S.textContent=v===x?"已出战":"选择出战",S.disabled=v===x,S.setAttribute("aria-label",M.name+" · "+S.textContent),S.onclick=()=>{try{localStorage.setItem("frontier.hero",x)}catch{}const E=new URL(location.href);E.searchParams.set("hero",x),history.replaceState(null,"",E);for(const P of Array.from(e.querySelectorAll("a[href]"))){const z=new URL(P.href);z.searchParams.set("hero",x),P.href=z.href}g()},T.lastElementChild.append(S),T}))}g();const _=Array.from(e.querySelectorAll("#battle-page, .lobby-page")),m=e.querySelector("#return-town");m.onclick=()=>{location.hash="town"};function p(){var T;const v=location.hash.slice(1)||(new URLSearchParams(location.search).has("preview")?"battle":"town"),x=((T=_.find(S=>S.id===v+"-page"))==null?void 0:T.id)??"town-page";for(const S of _)S.hidden=S.id!==x;m.hidden=x==="town-page",e.parentElement.classList.toggle("town-open",x==="town-page"),e.parentElement.classList.toggle("lobby-subpage",x!=="battle-page");const M=x==="battle-page"?"选择关卡":e.querySelector("#"+x+" h1").textContent;document.title=M+" · 边境守望"}window.addEventListener("hashchange",p),p(),e.querySelector("#home-close").onclick=()=>n.close()}class Uo{constructor(t){this.limit=t,this.free=[]}acquire(t){const e=this.free.pop();return e?Object.assign(e,t):t}release(t){this.free.length<this.limit&&this.free.push(t)}}function ri(i,t,e){const n=t.x-i.x,s=t.z-i.z;return n*n+s*s>1e-10?Math.atan2(n,s):e}const Pc=.65,Zh=(i,t)=>i==="mage"||i==="barracks"?.3*((t==null?void 0:t.specialty)??0):0,Kh=i=>1+.1*((i==null?void 0:i.power)??0),po=i=>Zh(i.type,i.training)+Me[i.type].range+(i.level-1)*.35+(i.type==="arrow"&&i.branch===1?1.75:i.type==="barracks"&&i.branch===0?1.2:0),eo=i=>Math.round(Kh(i.training)*Me[i.type].damage*(1+.78*(i.level-1))*(i.type==="arrow"&&i.branch===1?1.65:i.type==="cannon"&&i.branch===0?1.35:1));function sf(i,t,e=!1){return Math.max(1,i*(e?1:1-t))}class Jh{constructor(t="hero",e={}){this.heroId=t,this.research=e,this.gold=fe.gold,this.hp=fe.hp,this.wave=0,this.phase="ready",this.paused=!1,this.speed=1,this.time=0,this.rest=0,this.kills=0,this.seq=0,this.hero={walkDistance:0,lastStep:-1/0,lastStrike:-1/0,facing:.3,p:Ue(Ea(xe[6]),Un(xe[6]).lane),route:[],hp:fe.heroHP,dead:0,cd:0},this.guardPost=this.hero.p,this.heroOrdered=!1,this.heroThink=0,this.findHeroPath=()=>[],this.cd=[0,0,0,0],this.armies=[],this.enemies=[],this.shots=[],this.fx=[],this.slots=xe.map(()=>null),this.queue=[],this.elapsed=0,this.enemyPool=new Uo(160),this.shotPool=new Uo(200),this.effectPool=new Uo(200),this.onChange=()=>{},this.onAttack=n=>{},this.onImpact=n=>{},this.onSound=n=>{},this.barrierUntil=0,this.hero.hp=this.profile.hp,ef()}get profile(){return jh[this.heroId]}get ended(){return this.phase==="win"||this.phase==="lose"}get stars(){return this.phase==="win"?this.hp>=16?3:this.hp>=10?2:1:0}build(t,e){const n=Me[e];if(this.ended||!xe[t]||this.slots[t]||this.gold<n.cost)return!1;if(this.gold-=n.cost,this.slots[t]={type:e,training:this.research[e],level:1,spent:n.cost,cd:0,priority:0},e==="barracks")for(let s=0;s<2;s++)this.soldier(t,Ue(Ea(xe[t])+s*.7,Un(xe[t]).lane),1,1/0,s===0?"soldier":"pike");return this.effect(xe[t],"build"),this.onChange(),!0}upgrade(t){const e=this.slots[t];if(!e||this.ended)return;const n=fe.upgrades[e.level-1];!n||this.gold<n||(this.gold-=n,e.spent+=n,e.level++,this.armies.filter(s=>s.home===t).forEach(s=>{s.level=e.level,s.hp>0&&(s.hp+=fe.soldierHP)}),e.type==="barracks"&&this.recruit(t,e.level,e.level===2?"soldier":"pike"),this.effect(xe[t],"build"),this.onChange())}specialize(t,e){const n=this.slots[t];if(!n||n.level!==3||n.branch!==void 0||this.ended||this.paused||this.gold<Fi)return!1;if(this.gold-=Fi,n.spent+=Fi,n.branch=e,n.type==="barracks"){const s=this.armies.filter(r=>r.home===t);for(const r of s)r.role=e===0?"pike":"hammer";e===0&&this.recruit(t,n.level,"pike")}return this.effect(xe[t],"build"),this.onChange(),!0}sell(t){const e=this.slots[t];!e||this.ended||(this.gold+=Math.floor(e.spent*fe.refund),this.slots[t]=null,this.armies=this.armies.filter(n=>n.home!==t),this.onChange())}priority(t){const e=this.slots[t];e&&(e.priority=(e.priority+1)%4,this.onChange())}pause(){this.ended||(this.paused=!this.paused,this.onChange())}toggleSpeed(){this.speed=3-this.speed,this.onChange()}start(){this.paused||this.phase!=="rest"&&this.phase!=="ready"||(this.phase==="rest"&&(this.gold+=Math.ceil(this.rest/2)),this.phase="fight",this.elapsed=0,this.queue=Kn[this.wave++].flatMap(([t,e,n,s])=>Array.from({length:e},(r,o)=>({at:s+o*n,type:t}))).sort((t,e)=>t.at-e.at),this.onSound("wave"),this.onChange())}move(t){!t.length||this.paused||this.ended||this.hero.hp<=0||(this.guardPost=t[t.length-1],this.heroOrdered=!0,this.hero.route=t.slice(),this.effect(t[t.length-1],"move"))}planHeroMovement(t){const e=this.hero;if(this.heroOrdered||(this.heroThink-=t,this.heroThink>0))return;const n=this.enemies.filter(s=>s.hp>0&&(this.heroId==="frost"||s.type!=="bat")&&Ht(this.guardPost,s.p)<=this.profile.leash).sort((s,r)=>Ht(s.p,e.p)-Ht(r.p,e.p));this.heroThink=.32;for(const s of n){if(Ht(e.p,s.p)<this.profile.reach){e.route=[];return}const r=this.findHeroPath(e.p,s.p);if(r.length&&r.every(o=>Ht(o,this.guardPost)<=this.profile.leash)){e.route=r;return}}Ht(e.p,this.guardPost)>0?e.route=this.findHeroPath(e.p,this.guardPost):e.route.length=0}rally(t,e){const n=this.slots[t];if(this.paused||this.ended||(n==null?void 0:n.type)!=="barracks")return!1;const{d:s,lane:r}=Un(e),o=Ue(s,r),a=po(n);if(Ht(xe[t],e)>a||Ht(xe[t],o)>a)return!1;for(const c of this.armies)c.home===t&&(c.targetId=void 0,c.march={goal:s,goalLane:r});return this.effect(o,"move"),!0}recruit(t,e,n){const s=this.armies.filter(a=>a.home===t),r=s[0];this.soldier(t,Ue(r.post.d,r.post.lane),e,1/0,n);const o=this.armies[this.armies.length-1];o.stance.z+=s.length===3?-.44:.44,s.length===4&&(o.stance.x+=.42),r.march&&(o.march={...r.march})}soldier(t,e,n,s,r){const o=Un(e);this.armies.push({walkDistance:0,lastStep:-1/0,lastStrike:-1/0,post:o,road:{...o},role:r,home:t,p:e,stance:{x:e.x+(this.armies.length%2?.27:-.25),z:e.z},facing:-.6,level:n,expires:s,hp:fe.soldierHP*n,timer:0,cd:0})}walkSoldier(t,e,n,s){const r=t.road.d<0&&e<0&&t.road.lane!==n,o=(r?0:e)-t.road.d;if(t.road.d>=0&&(t.road.lane=n),o!==0){t.road.d=Math.abs(o)<=s?r?0:e:t.road.d+Math.sign(o)*s;const a=Ue(t.road.d,t.road.lane);t.walkDistance+=Ht(t.p,a),t.lastStep=this.time,t.facing=ri(t.p,a,t.facing),t.stance.x+=a.x-t.p.x,t.stance.z+=a.z-t.p.z,t.p=a}return!r&&t.road.d===e}effect(t,e){this.fx.push(this.effectPool.acquire({p:{...t},type:e,age:0})),["shield","blast","burst","kill"].includes(e)||this.onSound(e)}attack(t,e,n,s,r=1,o){this.onAttack({kind:t,source:e,target:n,height:s,level:r,branch:o}),this.onSound("attack-"+t)}enemySwing(t,e){this.time<(t.nextSwing??0)||(t.nextSwing=this.time+.92,this.attack("claw",t.p,e,.68))}hit(t,e,n=!1,s=n?"mage":"melee",r=t.p,o=1,a){if(t.hp<=0)return;const c=sf(e,di[t.type].armor,n);t.hp-=c,this.onImpact({kind:s,level:o,branch:a,source:{...r},p:{...t.p},id:t.id,type:t.type,facing:t.facing,amount:c,lethal:t.hp<=0}),this.onSound("hurt-"+s),t.flash=.13,t.hp<=0&&(this.gold+=di[t.type].reward,this.kills++,this.effect(t.p,"kill"),this.onChange())}iceBolt(t,e){const n={...this.hero.p};this.attack("mage",n,t.p,.95,1,0),this.shots.push(this.shotPool.acquire({a:n,b:{...t.p},target:t.id,type:"mage",level:1,branch:0,damage:e,launchHeight:.95,duration:.23,t:0}))}skill(t,e){if(this.paused||this.ended||this.cd[t]>0||!Number.isInteger(t)||t<0||t>3||t<2&&this.hero.hp<=0||t>=2&&!e)return!1;const n=this.hero.p,s=e||n;if(t<2&&this.heroId==="frost"){const r=this.enemies.filter(o=>o.hp>0&&Ht(n,o.p)<=(t===0?3.6:5));if(t===0){this.effect(n,"shield");for(const o of r)o.stun=Math.max(o.stun,2.5),this.hit(o,8,!0,"mage",n,1,0)}else{if(r.sort((o,a)=>Ht(n,o.p)-Ht(n,a.p)),!r.length)return!1;for(const o of r.slice(0,3))this.iceBolt(o,30)}this.hero.lastStrike=this.time}else if(t<2&&this.heroId==="forge")if(t===0){this.hero.lastStrike=this.time,this.effect(n,"blast");for(const r of this.enemies.filter(o=>o.hp>0&&o.type!=="bat"&&Ht(n,o.p)<=3.2))r.stun=Math.max(r.stun,.8),this.hit(r,36,!0,"blast",n)}else this.hero.hp=Math.min(this.profile.hp,this.hero.hp+24),this.barrierUntil=this.time+5,this.effect(n,"shield");else t===0?(this.attack("shield",n,n,.8),this.enemies.filter(r=>r.type!=="bat"&&Ht(n,r.p)<2.8).forEach(r=>{r.stun=1.8,this.hit(r,fe.shieldDamage,!1,"shield",n)}),this.effect(n,"shield")):t===1&&(this.hero.hp=Math.min(this.profile.hp,this.hero.hp+fe.heal),this.armies.filter(r=>r.hp>0&&Ht(r.p,n)<4).forEach(r=>r.hp=Math.min(fe.soldierHP*r.level,r.hp+fe.heal)),this.effect(n,"heal"));if(t===2){const{d:r,lane:o}=Un(s);for(let a=0;a<3;a++)this.soldier(-1,Ue(r+a*.5,o),1,fe.reinforceTime,a===2?"hammer":"soldier");this.effect(Ue(r,o),"build")}return t===3&&(this.attack("blast",s,s,2.8),this.enemies.filter(r=>Ht(r.p,s)<=fe.blastRadius).forEach(r=>this.hit(r,fe.blast,!0,"blast",s)),this.effect(s,"blast")),this.cd[t]=fe.skillCD[t],this.onChange(),!0}targets(t,e){return this.enemies.filter(n=>n.hp>0&&(n.type!=="bat"||t.type==="arrow"||t.type==="mage")&&Ht(e,n.p)<=po(t)).sort((n,s)=>[s.d-n.d,Ht(n.p,e)-Ht(s.p,e),s.hp-n.hp,n.hp-s.hp][t.priority])}step(t){var r,o,a,c;if(this.paused||this.ended)return;if(this.time+=t,this.cd=this.cd.map(l=>Math.max(0,l-t)),this.fx.forEach(l=>l.age+=t),this.fx=this.fx.filter(l=>l.age<Pc?!0:(this.effectPool.release(l),!1)),this.phase==="rest"&&(this.rest-=t)<=0&&this.start(),this.phase==="fight")for(this.elapsed+=t;this.queue.length&&this.queue[0].at<=this.elapsed;){const{type:l}=this.queue.shift(),h=di[l].hp,u=this.seq%(Qn.length||1),f=-(((r=Qn[u])==null?void 0:r.total)??0);this.enemies.push(this.enemyPool.acquire({type:l,hp:h,max:h,id:++this.seq,d:f,lane:u,p:Ue(f,u),facing:ri(Ue(f,u),Ue(f+.1,u),0),flash:0,nextSwing:0,stun:0}))}const e=new Set,n=this.hero;if(n.hp<=0)(n.dead-=t)<=0&&(n.hp=this.profile.hp,n.route=[],this.heroOrdered=!1);else{this.planHeroMovement(t);let l=t*4.4;for(;l>0&&n.route.length;){const f=n.route[0],d=Ht(n.p,f);n.walkDistance+=Math.min(l,d),d>0&&(n.lastStep=this.time),n.facing=ri(n.p,f,n.facing),d<=l?(n.p=n.route.shift(),l-=d):(n.p={x:n.p.x+(f.x-n.p.x)*l/d,z:n.p.z+(f.z-n.p.z)*l/d},l=0)}this.heroOrdered&&!n.route.length&&(this.heroOrdered=!1,this.heroThink=.4);const h=n.p;n.cd-=t;const u=this.enemies.find(f=>f.hp>0&&(this.heroId==="frost"||f.type!=="bat")&&Ht(f.p,this.guardPost)<=this.profile.leash&&Ht(f.p,h)<this.profile.reach);if(u&&!this.heroOrdered){n.route=[],n.facing=ri(h,u.p,n.facing);const f=u.type!=="bat"&&Ht(u.p,h)<1.45;f&&(u.facing=ri(u.p,h,u.facing),e.add(u.id)),n.cd<=0&&(n.lastStrike=this.time,this.heroId==="frost"?this.iceBolt(u,this.profile.damage):(this.attack("melee",h,u.p,.83),this.hit(u,this.profile.damage,!1,"melee",h)),n.cd=this.profile.interval),f&&u.hp>0&&u.stun<=0&&(this.enemySwing(u,h),n.hp-=t*(u.type==="king"?18:5)*(this.time<this.barrierUntil?.35:1)),n.hp<=0&&(n.dead=fe.revive)}else n.hp=Math.min(this.profile.hp,n.hp+t*1.6)}const s=new Set;for(const l of this.armies){if(l.expires-=t,l.hp<=0){(l.timer-=t)<=0&&(l.hp=fe.soldierHP*l.level);continue}if(l.march){if(!this.walkSoldier(l,l.march.goal,l.march.goalLane,3.2*t))continue;l.post={...l.road},l.march=void 0}l.cd-=t;let h;if(l.home>=0){let f=1/0;const d=this.armies.filter(_=>_!==l&&_.home===l.home&&_.hp>0&&!_.march&&_.targetId!==void 0);for(const _ of this.enemies){if(_.hp<=0||_.type==="bat")continue;const p=_.d<0&&l.post.d<0&&(_.lane??0)!==l.post.lane?-_.d-l.post.d:Math.abs(_.d-l.post.d),v=d.some(T=>T.targetId===_.id&&Ht(T.stance,_.p)<=1.35);if(p>(v?3.8:2.8))continue;const x=e.has(_.id)||s.has(_.id),M=Ht(l.stance,_.p)+(x?10:0)-(_.id===l.targetId?.5:0);M<f&&(h=_,f=M)}if(l.targetId=h==null?void 0:h.id,!h){this.walkSoldier(l,l.post.d,l.post.lane,3.2*t);continue}s.add(h.id);const g=l.role==="pike"?1.05:.76;if(Ht(l.stance,h.p)>g&&(this.walkSoldier(l,h.d,h.lane??0,3.2*t),Ht(l.stance,h.p)>g))continue}else if(h=this.enemies.find(f=>f.hp>0&&f.type!=="bat"&&!e.has(f.id)&&Ht(f.p,l.p)<1.3),!h)continue;l.facing=ri(l.stance,h.p,l.facing);const u=!e.has(h.id);u&&(h.facing=ri(h.p,l.stance,h.facing)),e.add(h.id),l.cd<=0&&(l.lastStrike=this.time,this.attack("melee",l.stance,h.p,.56,l.level,(o=this.slots[l.home])==null?void 0:o.branch),this.hit(h,(l.role==="hammer"?12:7)*l.level*Kh((a=this.slots[l.home])==null?void 0:a.training),!1,"melee",l.stance,l.level,(c=this.slots[l.home])==null?void 0:c.branch),l.role==="hammer"&&(h.stun=Math.max(h.stun,.45)),l.cd=l.role==="hammer"?1.6:1),u&&h.hp>0&&h.stun<=0&&(this.enemySwing(h,l.stance),l.hp-=t*(h.type==="king"?25:8)),l.hp<=0&&(l.timer=fe.soldierRevive)}this.armies=this.armies.filter(l=>l.expires>0),this.slots.forEach((l,h)=>{var d,g;if(!l||l.type==="barracks"||(l.cd-=t)>0)return;const u=this.targets(l,xe[h]);if(!u.length){l.cd=.15;return}const f=l.type==="arrow"&&l.branch===0||l.type==="mage"&&l.branch===1;for(const[_,m]of u.slice(0,f?2:1).entries()){const p={...xe[h]};f&&(p.x+=_===0?-.32:.32),l.type==="cannon"&&l.branch===1&&(p.x+=l.rightBarrel?.36:-.36,l.rightBarrel=!l.rightBarrel),this.attack(l.type,p,m.p,Ta,l.level,l.branch),this.shots.push(this.shotPool.acquire({blastBonus:.2*(((d=l.training)==null?void 0:d.specialty)??0),launchHeight:Ta,a:p,b:{...m.p},target:m.id,type:l.type,level:l.level,branch:l.branch,damage:eo(l),t:0,duration:l.type==="cannon"?.43:.22}))}l.cd=Me[l.type].interval*(l.type==="arrow"?1-.05*(((g=l.training)==null?void 0:g.specialty)??0):1)*(l.type==="cannon"&&l.branch===1?.6:1)});for(const l of this.shots){const h=this.enemies.find(u=>u.id===l.target&&u.hp>0);h&&l.type!=="cannon"&&(l.b=h.p),l.t+=t,!(l.t<l.duration)&&(l.type==="cannon"?(this.enemies.filter(u=>u.type!=="bat"&&Ht(u.p,l.b)<(l.branch===0?2.4:1.65)+(l.blastBonus??0)).forEach(u=>this.hit(u,l.damage,!1,"cannon",Ht(u.p,l.b)>.12?l.b:l.a,l.level,l.branch)),this.effect(l.b,"burst")):h&&(l.type==="mage"&&l.branch===0&&(h.stun=Math.max(h.stun,.65)),this.hit(h,l.damage,l.type==="mage",l.type==="mage"?"mage":"arrow",l.a,l.level,l.branch)))}this.shots=this.shots.filter(l=>l.t<l.duration?!0:(this.shotPool.release(l),!1));for(const l of this.enemies){if(l.hp<=0)continue;l.flash=Math.max(0,l.flash-t),l.stun=Math.max(0,l.stun-t),!e.has(l.id)&&!l.stun&&(l.d+=di[l.type].speed*t);const h=Ue(l.d,l.lane);l.facing=ri(l.p,h,l.facing),l.p=h,l.d>=qh&&(this.hp=Math.max(0,this.hp-di[l.type].leak),l.hp=0,this.effect(l.p,"leak"),this.onChange())}this.enemies=this.enemies.filter(l=>l.hp>0?!0:(this.enemyPool.release(l),!1)),this.hp?this.phase==="fight"&&!this.enemies.length&&!this.queue.length&&(this.gold+=fe.waveReward,this.phase=this.wave===Kn.length?"win":"rest",this.rest=fe.rest,this.onChange()):(this.phase="lose",this.onChange())}}const rf={upgrade:'<path d="m5 11 7-7 7 7h-4v9H9v-9z"/>',target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>',castle:'<path d="M3 20h18M4 19V8h3V5h3v4h4V5h3v3h3v11M9 19v-4a3 3 0 016 0v4M5 5V3m14 2V3"/>',book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',sound:'<path d="M3 10h4l5-5v14l-5-5H3zM16 8q4 4 0 8m2-11q7 7 0 14"/>',mute:'<path d="M3 10h4l5-5v14l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3.4"/>',play:'<path fill="currentColor" d="m7 4 13 8-13 8z"/>',heart:'<path fill="currentColor" d="M12 20 3.4 12A5.4 5.4 0 0112 5.5 5.4 5.4 0 0120.6 12z"/>',coin:'<circle cx="12" cy="12" r="9" fill="currentColor"/><circle cx="12" cy="12" r="6" stroke="#fff0ab"/><path d="m12 8 2.5 4-2.5 4-2.5-4z" fill="#fff0ab" stroke="none"/>',flag:'<path d="M5 21V3m1 1h13l-3 4 3 4H6"/>',tower:'<path d="M4 21h16M7 20l1-10h8l1 10M5 4v5l3 2h8l3-2V4h-3v3h-3V4h-3v3H8V4z"/>',shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5z"/><path d="m13 6-4 7h4l-2 5 6-9h-4z" fill="currentColor" stroke="none"/>',heal:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',army:'<path d="m4 20 13-15 3-1-1 4L6 22m-2-8 7 6M4 3l3 1 13 15-2 2L5 6zM14 20l6-6"/>',bomb:'<circle cx="10" cy="15" r="6"/><path d="m12 9 2-4 3 1 1-3m0 7 3 1m-1-4 2-1M5 17l3 2"/>',chevron:'<path d="m9 5 7 7-7 7"/>',close:'<path d="m6 6 12 12m0-12L6 18"/>'},xs=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(rf[i]||"")+"</svg>",of=["nw","ne","sw","se"],cl=["最前","最近","最高生命","最低生命"];class af{constructor(t,e,n){this.wheel=t,this.catalog=e,this.icons=n,this.index=-1,this.pending=null,this.signature=""}select(t){this.index=this.index===t?-1:t,this.pending=null}close(){this.index=-1,this.pending=null}previewRange(t){return this.pending&&this.pending in Me?Me[this.pending].range+Zh(this.pending,t.research[this.pending]):0}act(t,e){if(this.index<0||t.ended||t.paused)return;const n=t.slots[this.index];if(e==="priority"){n&&n.type!=="barracks"&&t.priority(this.index),this.pending=null;return}if(e in Me&&(n||t.gold<Me[e].cost)||e==="upgrade"&&(!n||!fe.upgrades[n.level-1]||fe.upgrades[n.level-1]>t.gold)||(e==="first"||e==="second")&&(!n||n.level!==3||n.branch!==void 0||t.gold<Fi)||e==="sell"&&!n)return;if(this.pending!==e){this.pending=e;return}const s=this.index;this.close(),e==="upgrade"?t.upgrade(s):e==="first"||e==="second"?t.specialize(s,e==="first"?0:1):e==="sell"?t.sell(s):t.build(s,e)}render(t){if(this.wheel.hidden=this.index<0,this.index<0)return this.signature="","";const e=t.slots[this.index],n=e?fe.upgrades[e.level-1]:0,s=e?Math.floor(e.spent*fe.refund):0,r=(a,c,l,h,u,f,d)=>{const g=this.pending===a,_=g?"✓":a in Me?'<img alt="" src="'+this.icons[a]+'">':xs(h);return'<button class="choice '+(g?"pending":"")+'" data-pos="'+c+'" data-act="'+a+'" aria-label="'+(g?"确认":"")+l+" "+u+'" title="'+d+'" '+(f?"disabled":"")+">"+_+"<span>"+(g?"确认":l)+"</span>"+(u?"<small>"+u+"</small>":"")+"</button>"},o=[this.index,this.pending,e==null?void 0:e.level,e==null?void 0:e.type,e==null?void 0:e.branch,e==null?void 0:e.priority,t.gold].join("/");if(o!==this.signature&&(this.signature=o,this.catalog.innerHTML=e?(e.level===3&&e.branch===void 0?Ks[e.type].map((a,c)=>r(c===0?"first":"second",c===0?"nw":"ne",a.name,a.icon,String(Fi),t.gold<Fi,a.desc)).join(""):r("upgrade","n",n?"升级":"满级","upgrade",n?String(n):"",!n||t.gold<n,n&&t.gold<n?"还差 "+(n-t.gold)+" 金币":"升级防御塔"))+r("sell",e.level===3&&e.branch===void 0&&e.type!=="barracks"?"sw":"s","出售","coin","+"+s,!1,"出售返还 "+s+" 金币")+(e.type!=="barracks"?r("priority",e.level===3&&e.branch===void 0?"se":"e","索敌","target","",!1,"切换索敌 · "+cl[e.priority]):""):Object.keys(Me).map((a,c)=>{const l=Me[a];return r(a,of[c],l.name,"",String(l.cost),l.cost>t.gold,l.cost>t.gold?"还差 "+(l.cost-t.gold)+" 金币":l.desc)}).join("")),e&&(this.pending==="first"||this.pending==="second")){const a=Ks[e.type][this.pending==="first"?0:1];return a.name+" · "+a.desc+" · 再点确认"}if(this.pending==="sell")return"出售"+Me[e.type].name+" · 返还 "+s+" 金币 · 再点确认";if(this.pending==="upgrade"&&(e==null?void 0:e.type)==="barracks")return"升至 "+(e.level+1)+" 级 · 驻兵增至 "+(e.level+2)+" 名 · 再点确认";if(this.pending==="upgrade")return"升至 "+(e.level+1)+" 级 · 伤害 "+eo(e)+" → "+eo({...e,level:e.level+1})+" · 再点确认";if(this.pending&&this.pending in Me){const a=Me[this.pending];return a.name+" · "+a.desc+" · "+a.cost+" 金币 · 再点确认"}if((e==null?void 0:e.branch)!==void 0){const a=Ks[e.type][e.branch];return a.name+" · "+a.desc+(e.type==="barracks"?" · 点击圈内道路集结":"")}return(e==null?void 0:e.level)===3?Me[e.type].name+" 三级 · 选择进阶方向（各 "+Fi+" 金币）"+(e.type==="barracks"?" · 点击圈内道路集结":""):(e==null?void 0:e.type)==="barracks"?"兵营 "+e.level+" 级 · 点击范围圈内的道路设置集结点":e?Me[e.type].name+" "+e.level+" 级 · 伤害 "+eo(e)+" · 射程 "+po(e).toFixed(1)+(" · 索敌 "+cl[e.priority]):""}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lc="169",cf=0,ll=1,lf=2,$h=1,Qh=2,Yn=3,xi=0,an=1,Ae=2,gi=0,ds=1,Js=2,hl=3,ul=4,hf=5,Di=100,uf=101,ff=102,df=103,pf=104,mf=200,gf=201,_f=202,xf=203,Ra=204,Pa=205,vf=206,Mf=207,yf=208,bf=209,Sf=210,wf=211,Ef=212,Tf=213,Af=214,La=0,Ia=1,Da=2,vs=3,Ua=4,Na=5,za=6,Fa=7,Ic=0,Cf=1,Rf=2,_i=0,Pf=1,Lf=2,If=3,Df=4,Uf=5,Nf=6,zf=7,tu=300,Ms=301,ys=302,Oa=303,Ba=304,Eo=306,mo=1e3,Oi=1001,ka=1002,on=1003,Ff=1004,br=1005,Tn=1006,No=1007,Bi=1008,ti=1009,eu=1010,nu=1011,rr=1012,Dc=1013,ki=1014,Nn=1015,fr=1016,Uc=1017,Nc=1018,bs=1020,iu=35902,su=1021,ru=1022,Cn=1023,ou=1024,au=1025,ps=1026,Ss=1027,zc=1028,Fc=1029,cu=1030,Oc=1031,Bc=1033,no=33776,io=33777,so=33778,ro=33779,Ha=35840,Va=35841,Ga=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,ja=37808,Za=37809,Ka=37810,Ja=37811,$a=37812,Qa=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,oo=36492,cc=36494,lc=36495,lu=36283,hc=36284,uc=36285,fc=36286,Of=3200,Bf=3201,kc=0,kf=1,pi="",Qe="srgb",yi="srgb-linear",Hc="display-p3",To="display-p3-linear",go="linear",be="srgb",_o="rec709",xo="p3",Xi=7680,fl=519,Hf=512,Vf=513,Gf=514,hu=515,Wf=516,Xf=517,qf=518,Yf=519,dc=35044,jf=35048,dl="300 es",Jn=2e3,vo=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pl=1234567;const $s=Math.PI/180,or=180/Math.PI;function zn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function Vc(i,t){return(i%t+t)%t}function Zf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kf(i,t,e){return i!==t?(e-i)/(t-i):0}function Qs(i,t,e){return(1-e)*i+e*t}function Jf(i,t,e,n){return Qs(i,t,1-Math.exp(-e*n))}function $f(i,t=1){return t-Math.abs(Vc(i,t*2)-t)}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ed(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nd(i,t){return i+Math.random()*(t-i)}function id(i){return i*(.5-Math.random())}function sd(i){i!==void 0&&(pl=i);let t=pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rd(i){return i*$s}function od(i){return i*or}function ad(i){return(i&i-1)===0&&i!==0}function cd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ve={DEG2RAD:$s,RAD2DEG:or,generateUUID:zn,clamp:ze,euclideanModulo:Vc,mapLinear:Zf,inverseLerp:Kf,lerp:Qs,damp:Jf,pingpong:$f,smoothstep:Qf,smootherstep:td,randInt:ed,randFloat:nd,randFloatSpread:id,seededRandom:sd,degToRad:rd,radToDeg:od,isPowerOfTwo:ad,ceilPowerOfTwo:cd,floorPowerOfTwo:ld,setQuaternionFromProperEuler:hd,normalize:_e,denormalize:An};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,s,r,o,a,c,l){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],x=s[4],M=s[7],T=s[2],S=s[5],E=s[8];return r[0]=o*_+a*v+c*T,r[3]=o*m+a*x+c*S,r[6]=o*p+a*M+c*E,r[1]=l*_+h*v+u*T,r[4]=l*m+h*x+u*S,r[7]=l*p+h*M+u*E,r[2]=f*_+d*v+g*T,r[5]=f*m+d*x+g*S,r[8]=f*p+d*M+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zo.makeScale(t,e)),this}rotate(t){return this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zo=new se;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){const i=Mo("canvas");return i.style.display="block",i}const ml={};function ao(i){i in ml||(ml[i]=!0,console.warn(i))}function fd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function dd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const gl=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_l=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ns={[yi]:{transfer:go,primaries:_o,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Qe]:{transfer:be,primaries:_o,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[To]:{transfer:go,primaries:xo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(_l),fromReference:i=>i.applyMatrix3(gl)},[Hc]:{transfer:be,primaries:xo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(_l),fromReference:i=>i.applyMatrix3(gl).convertLinearToSRGB()}},md=new Set([yi,To]),de={enabled:!0,_workingColorSpace:yi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!md.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Ns[t].toReference,s=Ns[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ns[i].primaries},getTransfer:function(i){return i===pi?go:Ns[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Ns[t].luminanceCoefficients)}};function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let qi;class gd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=Mo("canvas")),qi.width=t.width,qi.height=t.height;const n=qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _d=0;class fu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oo(s[o].image)):r.push(Oo(s[o]))}else r=Oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xd=0;class Ke extends As{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=Oi,s=Oi,r=Tn,o=Bi,a=Cn,c=ti,l=Ke.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=zn(),this.name="",this.source=new fu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mo:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mo:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=tu;Ke.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,M=(d+1)/2,T=(p+1)/2,S=(h+f)/4,E=(u+_)/4,P=(g+m)/4;return x>M&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=E/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vd extends As{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends vd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class du extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Md extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),S=Math.atan2(T,p*v);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}const M=a*v;if(c=c*m+f*M,l=l*m+d*M,h=h*m+g*M,u=u*m+_*M,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bo=new U,xl=new dr;class bi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),wr.subVectors(this.max,zs),Yi.subVectors(t.a,zs),ji.subVectors(t.b,zs),Zi.subVectors(t.c,zs),oi.subVectors(ji,Yi),ai.subVectors(Zi,ji),Ei.subVectors(Yi,Zi);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ei.z,Ei.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ei.z,0,-Ei.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ei.y,Ei.x,0];return!ko(e,Yi,ji,Zi,wr)||(e=[1,0,0,0,1,0,0,0,1],!ko(e,Yi,ji,Zi,wr))?!1:(Er.crossVectors(oi,ai),e=[Er.x,Er.y,Er.z],ko(e,Yi,ji,Zi,wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Hn=[new U,new U,new U,new U,new U,new U,new U,new U],yn=new U,Sr=new bi,Yi=new U,ji=new U,Zi=new U,oi=new U,ai=new U,Ei=new U,zs=new U,wr=new U,Er=new U,Ti=new U;function ko(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const yd=new bi,Fs=new U,Ho=new U;class pr{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);const e=Fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Ho)),this.expandByPoint(Fs.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new U,Vo=new U,Tr=new U,ci=new U,Go=new U,Ar=new U,Wo=new U;class pu{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vo.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(Vo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Tr),a=ci.dot(this.direction),c=-ci.dot(Tr),l=ci.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vo).addScaledVector(Tr,f),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){Go.subVectors(e,t),Ar.subVectors(n,t),Wo.crossVectors(Go,Ar);let o=this.direction.dot(Wo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);const c=a*this.direction.dot(Ar.crossVectors(ci,Ar));if(c<0)return null;const l=a*this.direction.dot(Go.cross(ci));if(l<0||c+l>o)return null;const h=-a*ci.dot(Wo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),o=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bd,t,Sd)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),li.crossVectors(n,ln),li.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),li.crossVectors(n,ln)),li.normalize(),Cr.crossVectors(ln,li),s[0]=li.x,s[4]=Cr.x,s[8]=ln.x,s[1]=li.y,s[5]=Cr.y,s[9]=ln.y,s[2]=li.z,s[6]=Cr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],M=n[11],T=n[15],S=s[0],E=s[4],P=s[8],z=s[12],y=s[1],A=s[5],k=s[9],G=s[13],Y=s[2],tt=s[6],V=s[10],nt=s[14],Z=s[3],_t=s[7],$=s[11],Q=s[15];return r[0]=o*S+a*y+c*Y+l*Z,r[4]=o*E+a*A+c*tt+l*_t,r[8]=o*P+a*k+c*V+l*$,r[12]=o*z+a*G+c*nt+l*Q,r[1]=h*S+u*y+f*Y+d*Z,r[5]=h*E+u*A+f*tt+d*_t,r[9]=h*P+u*k+f*V+d*$,r[13]=h*z+u*G+f*nt+d*Q,r[2]=g*S+_*y+m*Y+p*Z,r[6]=g*E+_*A+m*tt+p*_t,r[10]=g*P+_*k+m*V+p*$,r[14]=g*z+_*G+m*nt+p*Q,r[3]=v*S+x*y+M*Y+T*Z,r[7]=v*E+x*A+M*tt+T*_t,r[11]=v*P+x*k+M*V+T*$,r[15]=v*z+x*G+M*nt+T*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,x=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,M=h*_*l-g*u*l+g*a*d-o*_*d-h*a*p+o*u*p,T=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,S=e*v+n*x+s*M+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=v*E,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*E,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,t[4]=x*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*E,t[8]=M*E,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*E,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*E,t[12]=T*E,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*E,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,v=c*l,x=c*h,M=c*u,T=n.x,S=n.y,E=n.z;return s[0]=(1-(_+p))*T,s[1]=(d+M)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(m-v)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ki.set(s[0],s[1],s[2]).length();const o=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);const l=1/r,h=1/o,u=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Jn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===Jn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Jn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h;let g,_;if(a===Jn)g=(o+r)*u,_=-2*u;else if(a===vo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ki=new U,bn=new pe,bd=new U(0,0,0),Sd=new U(1,1,1),li=new U,Cr=new U,ln=new U,vl=new pe,Ml=new dr;class Ln{constructor(t=0,e=0,n=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Gc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wd=0;const yl=new U,Ji=new dr,Gn=new pe,Rr=new U,Os=new U,Ed=new U,Td=new dr,bl=new U(1,0,0),Sl=new U(0,1,0),wl=new U(0,0,1),El={type:"added"},Ad={type:"removed"},$i={type:"childadded",child:null},Xo={type:"childremoved",child:null};class Fe extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new U,e=new Ln,n=new dr,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new se}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(bl,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bl,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Os,Rr,this.up):Gn.lookAt(Rr,Os,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Gn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(El),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(El),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new U(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new U,Wn=new U,qo=new U,Xn=new U,Qi=new U,ts=new U,Tl=new U,Yo=new U,jo=new U,Zo=new U,Ko=new ve,Jo=new ve,$o=new ve;class dn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Wn.subVectors(n,e),qo.subVectors(t,e);const o=Sn.dot(Sn),a=Sn.dot(Wn),c=Sn.dot(qo),l=Wn.dot(Wn),h=Wn.dot(qo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ko.setScalar(0),Jo.setScalar(0),$o.setScalar(0),Ko.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ko,r.x),o.addScaledVector(Jo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Wn.subVectors(t,e),Sn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Sn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Qi.subVectors(s,n),ts.subVectors(r,n),Yo.subVectors(t,n);const c=Qi.dot(Yo),l=ts.dot(Yo);if(c<=0&&l<=0)return e.copy(n);jo.subVectors(t,s);const h=Qi.dot(jo),u=ts.dot(jo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Qi,o);Zo.subVectors(t,r);const d=Qi.dot(Zo),g=ts.dot(Zo);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ts,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Tl.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Tl,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Qi,o).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Vc(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qo(o,r,t+1/3),this.g=Qo(o,r,t),this.b=Qo(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Fo(t.r),this.g=Fo(t.g),this.b=Fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return de.fromWorkingColorSpace(Ze.copy(this),t),Math.round(ze(Ze.r*255,0,255))*65536+Math.round(ze(Ze.g*255,0,255))*256+Math.round(ze(Ze.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Ze.copy(this),e);const n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Qe){de.fromWorkingColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,s=Ze.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Pr);const n=Qs(hi.h,Pr.h,e),s=Qs(hi.s,Pr.s,e),r=Qs(hi.l,Pr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Zt;Zt.NAMES=mu;let Cd=0;class Si extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=ds,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Pa,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class un extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new U,Lr=new ot;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dc&&(t.usage=this.usage),t}}class gu extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _u extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rd=0;const _n=new pe,ta=new Fe,es=new U,hn=new bi,Bs=new bi,ke=new U;class me extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?_u:gu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return ta.lookAt(t),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Yt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(hn.min,Bs.min),hn.expandByPoint(ke),ke.addVectors(hn.max,Bs.max),hn.expandByPoint(ke)):(hn.expandByPoint(Bs.min),hn.expandByPoint(Bs.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ke.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(t,l),ke.add(es)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new U,c[P]=new U;const l=new U,h=new U,u=new U,f=new ot,d=new ot,g=new ot,_=new U,m=new U;function p(P,z,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,z),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[P].add(_),a[z].add(_),a[y].add(_),c[P].add(m),c[z].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,z=v.length;P<z;++P){const y=v[P],A=y.start,k=y.count;for(let G=A,Y=A+k;G<Y;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const x=new U,M=new U,T=new U,S=new U;function E(P){T.fromBufferAttribute(s,P),S.copy(T);const z=a[P];x.copy(z),x.sub(T.multiplyScalar(T.dot(z))).normalize(),M.crossVectors(S,z);const A=M.dot(c[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,A)}for(let P=0,z=v.length;P<z;++P){const y=v[P],A=y.start,k=y.count;for(let G=A,Y=A+k;G<Y;G+=3)E(t.getX(G+0)),E(t.getX(G+1)),E(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new en(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Al=new pe,Ai=new pu,Ir=new pr,Cl=new U,Dr=new U,Ur=new U,Nr=new U,ea=new U,zr=new U,Rl=new U,Fr=new U;class qt extends Fe{constructor(t=new me,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ea.fromBufferAttribute(u,t),o?zr.addScaledVector(ea,h):zr.addScaledVector(ea.sub(e),h))}e.add(zr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Ir.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Ir,Cl)===null||Ai.origin.distanceToSquared(Cl)>(t.far-t.near)**2))&&(Al.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Al),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=x;M<T;M+=3){const S=a.getX(M),E=a.getX(M+1),P=a.getX(M+2);s=Or(this,p,t,n,l,h,u,S,E,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);s=Or(this,o,t,n,l,h,u,v,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=x;M<T;M+=3){const S=M,E=M+1,P=M+2;s=Or(this,p,t,n,l,h,u,S,E,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=m,x=m+1,M=m+2;s=Or(this,o,t,n,l,h,u,v,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Pd(i,t,e,n,s,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===xi,a),c===null)return null;Fr.copy(a),Fr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Fr);return l<e.near||l>e.far?null:{distance:l,point:Fr.clone(),object:i}}function Or(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Dr),i.getVertexPosition(c,Ur),i.getVertexPosition(l,Nr);const h=Pd(i,t,e,n,Dr,Ur,Nr,Rl);if(h){const u=new U;dn.getBarycoord(Rl,Dr,Ur,Nr,u),s&&(h.uv=dn.getInterpolatedAttribute(s,a,c,l,u,new ot)),r&&(h.uv1=dn.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=dn.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};dn.getNormal(Dr,Ur,Nr,f.normal),h.face=f,h.barycoord=u}return h}class Cs extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(_,m,p,v,x,M,T,S,E,P,z){const y=M/E,A=T/P,k=M/2,G=T/2,Y=S/2,tt=E+1,V=P+1;let nt=0,Z=0;const _t=new U;for(let $=0;$<V;$++){const Q=$*A-G;for(let pt=0;pt<tt;pt++){const xt=pt*y-k;_t[_]=xt*v,_t[m]=Q*x,_t[p]=Y,l.push(_t.x,_t.y,_t.z),_t[_]=0,_t[m]=0,_t[p]=S>0?1:-1,h.push(_t.x,_t.y,_t.z),u.push(pt/E),u.push(1-$/P),nt+=1}}for(let $=0;$<P;$++)for(let Q=0;Q<E;Q++){const pt=f+Q+tt*$,xt=f+Q+tt*($+1),W=f+(Q+1)+tt*($+1),et=f+(Q+1)+tt*$;c.push(pt,xt,et),c.push(xt,W,et),Z+=6}a.addGroup(d,Z,z),d+=Z,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ws(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=ws(i[e]);for(const s in n)t[s]=n[s]}return t}function Ld(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Id={clone:ws,merge:$e};var Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vu extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new U,Pl=new ot,Ll=new ot;class fn extends vu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,Ll),e.subVectors(Ll,Pl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class Nd extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(ns,is,t,e);s.layers=this.layers,this.add(s);const r=new fn(ns,is,t,e);r.layers=this.layers,this.add(r);const o=new fn(ns,is,t,e);o.layers=this.layers,this.add(o);const a=new fn(ns,is,t,e);a.layers=this.layers,this.add(a);const c=new fn(ns,is,t,e);c.layers=this.layers,this.add(c);const l=new fn(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Mu extends Ke{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zd extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:gi});r.uniforms.tEquirect.value=e;const o=new qt(s,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Tn),new Nd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const na=new U,Fd=new U,Od=new se;class jn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=na.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Od.getNormalMatrix(t),s=this.coplanarPoint(na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new pr,Br=new U;class Wc{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],x=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,m-d,M-p).normalize(),n[1].setComponents(c+r,f+l,m+d,M+p).normalize(),n[2].setComponents(c+o,f+h,m+g,M+v).normalize(),n[3].setComponents(c-o,f-h,m-g,M-v).normalize(),n[4].setComponents(c-a,f-u,m-_,M-x).normalize(),e===Jn)n[5].setComponents(c+a,f+u,m+_,M+x).normalize();else if(e===vo)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class ei extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*f-o;for(let x=0;x<l;x++){const M=x*u-r;g.push(M,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const x=v+l*p,M=v+l*(p+1),T=v+1+l*(p+1),S=v+1+l*p;d.push(x,M,S),d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.widthSegments,t.heightSegments)}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`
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
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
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
#endif`,O0=`struct PhysicalMaterial {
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
}`,B0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wp=`float getShadowMask() {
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,Yp=`#define DISTANCE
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
}`,jp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,om=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,fm=`#define TOON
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
}`,dm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:kd,alphahash_pars_fragment:Hd,alphamap_fragment:Vd,alphamap_pars_fragment:Gd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:jd,batching_vertex:Zd,begin_vertex:Kd,beginnormal_vertex:Jd,bsdfs:$d,iridescence_fragment:Qd,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:c0,common:l0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:f0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:_0,envmap_fragment:x0,envmap_common_pars_fragment:v0,envmap_pars_fragment:M0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:I0,envmap_vertex:b0,fog_vertex:S0,fog_pars_vertex:w0,fog_fragment:E0,fog_pars_fragment:T0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:C0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:D0,lights_toon_pars_fragment:U0,lights_phong_fragment:N0,lights_phong_pars_fragment:z0,lights_physical_fragment:F0,lights_physical_pars_fragment:O0,lights_fragment_begin:B0,lights_fragment_maps:k0,lights_fragment_end:H0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:j0,map_particle_pars_fragment:Z0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:J0,morphinstance_vertex:$0,morphcolor_vertex:Q0,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:op,normal_vertex:ap,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:up,iridescence_pars_fragment:fp,opaque_fragment:dp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:_p,dithering_pars_fragment:xp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:bp,shadowmap_vertex:Sp,shadowmask_pars_fragment:wp,skinbase_vertex:Ep,skinning_pars_vertex:Tp,skinning_vertex:Ap,skinnormal_vertex:Cp,specularmap_fragment:Rp,specularmap_pars_fragment:Pp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Ip,transmission_fragment:Dp,transmission_pars_fragment:Up,uv_pars_fragment:Np,uv_pars_vertex:zp,uv_vertex:Fp,worldpos_vertex:Op,background_vert:Bp,background_frag:kp,backgroundCube_vert:Hp,backgroundCube_frag:Vp,cube_vert:Gp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distanceRGBA_vert:Yp,distanceRGBA_frag:jp,equirect_vert:Zp,equirect_frag:Kp,linedashed_vert:Jp,linedashed_frag:$p,meshbasic_vert:Qp,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:om,meshphong_vert:am,meshphong_frag:cm,meshphysical_vert:lm,meshphysical_frag:hm,meshtoon_vert:um,meshtoon_frag:fm,points_vert:dm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:_m,sprite_frag:xm},Et={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Dn={basic:{uniforms:$e([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:$e([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:$e([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:$e([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:$e([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:$e([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:$e([Et.points,Et.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:$e([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:$e([Et.common,Et.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:$e([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:$e([Et.sprite,Et.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:$e([Et.common,Et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:$e([Et.lights,Et.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Dn.physical={uniforms:$e([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const kr={r:0,b:0,g:0},Ri=new Ln,vm=new pe;function Mm(i,t,e,n,s,r,o){const a=new Zt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===Eo)?(h===void 0&&(h=new qt(new Cs(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:ws(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(x.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(Ri)),h.material.toneMapped=de.getTransfer(M.colorSpace)!==be,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new qt(new ei(2,2),new On({name:"BackgroundMaterial",uniforms:ws(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=de.getTransfer(M.colorSpace)!==be,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(kr,xu(i)),n.buffers.color.setClear(kr.r,kr.g,kr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:_,addToRenderList:m}}function ym(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,A,k,G,Y){let tt=!1;const V=u(G,k,A);r!==V&&(r=V,l(r.object)),tt=d(y,G,k,Y),tt&&g(y,G,k,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,M(y,A,k,G),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,A,k){const G=k.wireframe===!0;let Y=n[y.id];Y===void 0&&(Y={},n[y.id]=Y);let tt=Y[A.id];tt===void 0&&(tt={},Y[A.id]=tt);let V=tt[G];return V===void 0&&(V=f(c()),tt[G]=V),V}function f(y){const A=[],k=[],G=[];for(let Y=0;Y<e;Y++)A[Y]=0,k[Y]=0,G[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:k,attributeDivisors:G,object:y,attributes:{},index:null}}function d(y,A,k,G){const Y=r.attributes,tt=A.attributes;let V=0;const nt=k.getAttributes();for(const Z in nt)if(nt[Z].location>=0){const $=Y[Z];let Q=tt[Z];if(Q===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function g(y,A,k,G){const Y={},tt=A.attributes;let V=0;const nt=k.getAttributes();for(const Z in nt)if(nt[Z].location>=0){let $=tt[Z];$===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&($=y.instanceColor));const Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),Y[Z]=Q,V++}r.attributes=Y,r.attributesNum=V,r.index=G}function _(){const y=r.newAttributes;for(let A=0,k=y.length;A<k;A++)y[A]=0}function m(y){p(y,0)}function p(y,A){const k=r.newAttributes,G=r.enabledAttributes,Y=r.attributeDivisors;k[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),Y[y]!==A&&(i.vertexAttribDivisor(y,A),Y[y]=A)}function v(){const y=r.newAttributes,A=r.enabledAttributes;for(let k=0,G=A.length;k<G;k++)A[k]!==y[k]&&(i.disableVertexAttribArray(k),A[k]=0)}function x(y,A,k,G,Y,tt,V){V===!0?i.vertexAttribIPointer(y,A,k,Y,tt):i.vertexAttribPointer(y,A,k,G,Y,tt)}function M(y,A,k,G){_();const Y=G.attributes,tt=k.getAttributes(),V=A.defaultAttributeValues;for(const nt in tt){const Z=tt[nt];if(Z.location>=0){let _t=Y[nt];if(_t===void 0&&(nt==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),nt==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor)),_t!==void 0){const $=_t.normalized,Q=_t.itemSize,pt=t.get(_t);if(pt===void 0)continue;const xt=pt.buffer,W=pt.type,et=pt.bytesPerElement,ut=W===i.INT||W===i.UNSIGNED_INT||_t.gpuType===Dc;if(_t.isInterleavedBufferAttribute){const dt=_t.data,At=dt.stride,Nt=_t.offset;if(dt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<Z.locationSize;Gt++)p(Z.location+Gt,dt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Gt=0;Gt<Z.locationSize;Gt++)m(Z.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Gt=0;Gt<Z.locationSize;Gt++)x(Z.location+Gt,Q/Z.locationSize,W,$,At*et,(Nt+Q/Z.locationSize*Gt)*et,ut)}else{if(_t.isInstancedBufferAttribute){for(let dt=0;dt<Z.locationSize;dt++)p(Z.location+dt,_t.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let dt=0;dt<Z.locationSize;dt++)m(Z.location+dt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let dt=0;dt<Z.locationSize;dt++)x(Z.location+dt,Q/Z.locationSize,W,$,Q*et,Q/Z.locationSize*dt*et,ut)}}else if(V!==void 0){const $=V[nt];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(Z.location,$);break;case 3:i.vertexAttrib3fv(Z.location,$);break;case 4:i.vertexAttrib4fv(Z.location,$);break;default:i.vertexAttrib1fv(Z.location,$)}}}}v()}function T(){P();for(const y in n){const A=n[y];for(const k in A){const G=A[k];for(const Y in G)h(G[Y].object),delete G[Y];delete A[k]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;const A=n[y.id];for(const k in A){const G=A[k];for(const Y in G)h(G[Y].object),delete G[Y];delete A[k]}delete n[y.id]}function E(y){for(const A in n){const k=n[A];if(k[y.id]===void 0)continue;const G=k[y.id];for(const Y in G)h(G[Y].object),delete G[Y];delete k[y.id]}}function P(){z(),o=!0,r!==s&&(r=s,l(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:z,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function bm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<f.length;_++)e.update(g,n,f[_])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Cn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const P=E===fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ti&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Nn&&!P)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:T,maxSamples:S}}function wm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new jn,a=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,x=v*4;let M=p.clippingState||null;c.value=M,M=h(g,f,x,d);for(let T=0;T!==x;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=d;x!==_;++x,M+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Em(i){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=Ms:a===Ba&&(o.mapping=ys),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oa||a===Ba)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new zd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class yo extends vu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const us=4,Il=[.125,.215,.35,.446,.526,.582],Ui=20,ia=new yo,Dl=new Zt;let sa=null,ra=0,oa=0,aa=!1;const Li=(1+Math.sqrt(5))/2,ss=1/Li,Ul=[new U(-Li,ss,0),new U(Li,ss,0),new U(-ss,0,Li),new U(ss,0,Li),new U(0,Li,-ss),new U(0,Li,ss),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Nl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:fr,format:Cn,colorSpace:yi,depthBuffer:!1},s=zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tm(r)),this._blurMaterial=Am(r,t,e)}return s}_compileMaterial(t){const e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,n,s){const a=new fn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Dl),h.toneMapping=_i,h.autoClear=!1;const d=new un({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new qt(new Cs,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(Dl),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;Hr(s,v*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ms||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Hr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ia)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ul[(s-r-1)%Ul.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new qt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const p=[];let v=0;for(let E=0;E<Ui;++E){const P=E/_,z=Math.exp(-P*P/2);p.push(z),E===0?v+=z:E<m&&(v+=2*z)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const M=this._sizeLods[s],T=3*M*(s>x-us?s-x+us:0),S=4*(this._cubeSize-M);Hr(e,T,S,3*M,2*M),c.setRenderTarget(e),c.render(u,ia)}}function Tm(i){const t=[],e=[],n=[];let s=i;const r=i-us+1+Il.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-us?c=Il[o-i+us-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*d),x=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,P=S>2?0:-1,z=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];v.set(z,_*g*S),x.set(f,m*g*S);const y=[S,S,S,S,S,S];M.set(y,p*g*S)}const T=new me;T.setAttribute("position",new en(v,_)),T.setAttribute("uv",new en(x,m)),T.setAttribute("faceIndex",new en(M,p)),t.push(T),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zl(i,t,e){const n=new Hi(i,t,e);return n.texture.mapping=Eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Am(i,t,e){const n=new Float32Array(Ui),s=new U(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Fl(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Ol(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function Cm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Oa||c===Ba,h=c===Ms||c===ys;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Nl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Nl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Rm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ao("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pm(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const v=d.array;_=d.version;for(let x=0,M=v.length;x<M;x+=3){const T=v[x+0],S=v[x+1],E=v[x+2];f.push(T,S,S,E,E,T)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const T=x+0,S=x+1,E=x+2;f.push(T,S,S,E,E,T)}}else return;const m=new(uu(f)?_u:gu)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Lm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v];for(let v=0;v<_.length;v++)e.update(p,n,_[v])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Im(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dm(i,t,e){const n=new WeakMap,s=new ve;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let T=a.attributes.position.count*M,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*S*4*u),P=new du(E,T,S,u);P.type=Nn,P.needsUpdate=!0;const z=M*4;for(let A=0;A<u;A++){const k=p[A],G=v[A],Y=x[A],tt=T*S*4*A;for(let V=0;V<k.count;V++){const nt=V*z;g===!0&&(s.fromBufferAttribute(k,V),E[tt+nt+0]=s.x,E[tt+nt+1]=s.y,E[tt+nt+2]=s.z,E[tt+nt+3]=0),_===!0&&(s.fromBufferAttribute(G,V),E[tt+nt+4]=s.x,E[tt+nt+5]=s.y,E[tt+nt+6]=s.z,E[tt+nt+7]=0),m===!0&&(s.fromBufferAttribute(Y,V),E[tt+nt+8]=s.x,E[tt+nt+9]=s.y,E[tt+nt+10]=s.z,E[tt+nt+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new ot(T,S)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Um(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class bu extends Ke{constructor(t,e,n,s,r,o,a,c,l,h=ps){if(h!==ps&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ps&&(n=ki),n===void 0&&h===Ss&&(n=bs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Su=new Ke,Bl=new bu(1,1),wu=new du,Eu=new Md,Tu=new Mu,kl=[],Hl=[],Vl=new Float32Array(16),Gl=new Float32Array(9),Wl=new Float32Array(4);function Rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=kl[s];if(r===void 0&&(r=new Float32Array(s),kl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ao(i,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Wl.set(n),i.uniformMatrix2fv(this.addr,!1,Wl),Be(e,n)}}function km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Gl.set(n),i.uniformMatrix3fv(this.addr,!1,Gl),Be(e,n)}}function Hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Vl.set(n),i.uniformMatrix4fv(this.addr,!1,Vl),Be(e,n)}}function Vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function qm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bl.compareFunction=hu,r=Bl):r=Su,e.setTexture2D(t||r,s)}function Jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eu,s)}function $m(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Tu,s)}function Qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wu,s)}function t1(i){switch(i){case 5126:return Nm;case 35664:return zm;case 35665:return Fm;case 35666:return Om;case 35674:return Bm;case 35675:return km;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return jm;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Qm}}function e1(i,t){i.uniform1fv(this.addr,t)}function n1(i,t){const e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function i1(i,t){const e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function s1(i,t){const e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function r1(i,t){const e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function o1(i,t){const e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a1(i,t){const e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function c1(i,t){i.uniform1iv(this.addr,t)}function l1(i,t){i.uniform2iv(this.addr,t)}function h1(i,t){i.uniform3iv(this.addr,t)}function u1(i,t){i.uniform4iv(this.addr,t)}function f1(i,t){i.uniform1uiv(this.addr,t)}function d1(i,t){i.uniform2uiv(this.addr,t)}function p1(i,t){i.uniform3uiv(this.addr,t)}function m1(i,t){i.uniform4uiv(this.addr,t)}function g1(i,t,e){const n=this.cache,s=t.length,r=Ao(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Su,r[o])}function _1(i,t,e){const n=this.cache,s=t.length,r=Ao(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eu,r[o])}function x1(i,t,e){const n=this.cache,s=t.length,r=Ao(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Tu,r[o])}function v1(i,t,e){const n=this.cache,s=t.length,r=Ao(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wu,r[o])}function M1(i){switch(i){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return c1;case 35667:case 35671:return l1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return v1}}class y1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t1(e.type)}}class b1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M1(e.type)}}class S1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ca=/(\w+)(\])?(\[|\.)?/g;function Xl(i,t){i.seq.push(t),i.map[t.id]=t}function w1(i,t,e){const n=i.name,s=n.length;for(ca.lastIndex=0;;){const r=ca.exec(n),o=ca.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xl(e,l===void 0?new y1(a,i,t):new b1(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new S1(a),Xl(e,u)),e=u}}}class co{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);w1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function ql(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const E1=37297;let T1=0;function A1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function C1(i){const t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(i);let n;switch(t===e?n="":t===xo&&e===_o?n="LinearDisplayP3ToLinearSRGB":t===_o&&e===xo&&(n="LinearSRGBToLinearDisplayP3"),i){case yi:case To:return[n,"LinearTransferOETF"];case Qe:case Hc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Yl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+A1(i.getShaderSource(t),o)}else return s}function R1(i,t){const e=C1(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function P1(i,t){let e;switch(t){case Pf:e="Linear";break;case Lf:e="Reinhard";break;case If:e="Cineon";break;case Df:e="ACESFilmic";break;case Nf:e="AgX";break;case zf:e="Neutral";break;case Uf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vr=new U;function L1(){de.getLuminanceCoefficients(Vr);const i=Vr.x.toFixed(4),t=Vr.y.toFixed(4),e=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function D1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ys(i){return i!==""}function jl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const N1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(N1,F1)}const z1=new Map;function F1(i,t){let e=ne[t];if(e===void 0){const n=z1.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pc(e)}const O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(i){return i.replace(O1,B1)}function B1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function k1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function H1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case ys:t="ENVMAP_TYPE_CUBE";break;case Eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ys:t="ENVMAP_MODE_REFRACTION";break}return t}function G1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ic:t="ENVMAP_BLENDING_MULTIPLY";break;case Cf:t="ENVMAP_BLENDING_MIX";break;case Rf:t="ENVMAP_BLENDING_ADD";break}return t}function W1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function X1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=k1(e),l=H1(e),h=V1(e),u=G1(e),f=W1(e),d=I1(e),g=D1(r),_=s.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),p.length>0&&(p+=`
`)):(m=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),p=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ne.tonemapping_pars_fragment:"",e.toneMapping!==_i?P1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,R1("linearToOutputTexel",e.outputColorSpace),L1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),o=pc(o),o=jl(o,e),o=Zl(o,e),a=pc(a),a=jl(a,e),a=Zl(a,e),o=Kl(o),a=Kl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=v+m+o,M=v+p+a,T=ql(s,s.VERTEX_SHADER,x),S=ql(s,s.FRAGMENT_SHADER,M);s.attachShader(_,T),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(A){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(T).trim(),Y=s.getShaderInfoLog(S).trim();let tt=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,S);else{const nt=Yl(s,T,"vertex"),Z=Yl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+nt+`
`+Z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||Y==="")&&(V=!1);V&&(A.diagnostics={runnable:tt,programLog:k,vertexShader:{log:G,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(T),s.deleteShader(S),P=new co(s,_),z=U1(s,_)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let z;this.getAttributes=function(){return z===void 0&&E(this),z};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,E1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=S,this}let q1=0;class Y1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new j1(t),e.set(t,n)),n}}class j1{constructor(t){this.id=q1++,this.code=t,this.usedTimes=0}}function Z1(i,t,e,n,s,r,o){const a=new Gc,c=new Y1,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,A,k,G,Y){const tt=G.fog,V=Y.geometry,nt=y.isMeshStandardMaterial?G.environment:null,Z=(y.isMeshStandardMaterial?e:t).get(y.envMap||nt),_t=Z&&Z.mapping===Eo?Z.image.height:null,$=_[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pt=Q!==void 0?Q.length:0;let xt=0;V.morphAttributes.position!==void 0&&(xt=1),V.morphAttributes.normal!==void 0&&(xt=2),V.morphAttributes.color!==void 0&&(xt=3);let W,et,ut,dt;if($){const Ge=Dn[$];W=Ge.vertexShader,et=Ge.fragmentShader}else W=y.vertexShader,et=y.fragmentShader,c.update(y),ut=c.getVertexShaderID(y),dt=c.getFragmentShaderID(y);const At=i.getRenderTarget(),Nt=Y.isInstancedMesh===!0,Gt=Y.isBatchedMesh===!0,Jt=!!y.map,rt=!!y.matcap,L=!!Z,yt=!!y.aoMap,vt=!!y.lightMap,ft=!!y.bumpMap,bt=!!y.normalMap,Vt=!!y.displacementMap,Ct=!!y.emissiveMap,R=!!y.metalnessMap,w=!!y.roughnessMap,H=y.anisotropy>0,it=y.clearcoat>0,ct=y.dispersion>0,st=y.iridescence>0,zt=y.sheen>0,Mt=y.transmission>0,It=H&&!!y.anisotropyMap,oe=it&&!!y.clearcoatMap,mt=it&&!!y.clearcoatNormalMap,Dt=it&&!!y.clearcoatRoughnessMap,Xt=st&&!!y.iridescenceMap,jt=st&&!!y.iridescenceThicknessMap,Ft=zt&&!!y.sheenColorMap,ae=zt&&!!y.sheenRoughnessMap,Kt=!!y.specularMap,ue=!!y.specularColorMap,F=!!y.specularIntensityMap,Ut=Mt&&!!y.transmissionMap,K=Mt&&!!y.thicknessMap,at=!!y.gradientMap,Rt=!!y.alphaMap,Pt=y.alphaTest>0,ce=!!y.alphaHash,Te=!!y.extensions;let qe=_i;y.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(qe=i.toneMapping);const he={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:W,fragmentShader:et,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:dt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Gt,batchingColor:Gt&&Y._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&Y.instanceColor!==null,instancingMorph:Nt&&Y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:yi,alphaToCoverage:!!y.alphaToCoverage,map:Jt,matcap:rt,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:_t,aoMap:yt,lightMap:vt,bumpMap:ft,normalMap:bt,displacementMap:d&&Vt,emissiveMap:Ct,normalMapObjectSpace:bt&&y.normalMapType===kf,normalMapTangentSpace:bt&&y.normalMapType===kc,metalnessMap:R,roughnessMap:w,anisotropy:H,anisotropyMap:It,clearcoat:it,clearcoatMap:oe,clearcoatNormalMap:mt,clearcoatRoughnessMap:Dt,dispersion:ct,iridescence:st,iridescenceMap:Xt,iridescenceThicknessMap:jt,sheen:zt,sheenColorMap:Ft,sheenRoughnessMap:ae,specularMap:Kt,specularColorMap:ue,specularIntensityMap:F,transmission:Mt,transmissionMap:Ut,thicknessMap:K,gradientMap:at,opaque:y.transparent===!1&&y.blending===ds&&y.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Pt,alphaHash:ce,combine:y.combine,mapUv:Jt&&m(y.map.channel),aoMapUv:yt&&m(y.aoMap.channel),lightMapUv:vt&&m(y.lightMap.channel),bumpMapUv:ft&&m(y.bumpMap.channel),normalMapUv:bt&&m(y.normalMap.channel),displacementMapUv:Vt&&m(y.displacementMap.channel),emissiveMapUv:Ct&&m(y.emissiveMap.channel),metalnessMapUv:R&&m(y.metalnessMap.channel),roughnessMapUv:w&&m(y.roughnessMap.channel),anisotropyMapUv:It&&m(y.anisotropyMap.channel),clearcoatMapUv:oe&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:mt&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:ae&&m(y.sheenRoughnessMap.channel),specularMapUv:Kt&&m(y.specularMap.channel),specularColorMapUv:ue&&m(y.specularColorMap.channel),specularIntensityMapUv:F&&m(y.specularIntensityMap.channel),transmissionMapUv:Ut&&m(y.transmissionMap.channel),thicknessMapUv:K&&m(y.thicknessMap.channel),alphaMapUv:Rt&&m(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||H),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!V.attributes.uv&&(Jt||Rt),fog:!!tt,useFog:y.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:Y.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:xt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:Jt&&y.map.isVideoTexture===!0&&de.getTransfer(y.map.colorSpace)===be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ae,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Te&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&y.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function v(y){const A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(const k in y.defines)A.push(k),A.push(y.defines[k]);return y.isRawShaderMaterial===!1&&(x(A,y),M(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function x(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function M(y,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),y.push(a.mask)}function T(y){const A=_[y.type];let k;if(A){const G=Dn[A];k=Id.clone(G.uniforms)}else k=y.uniforms;return k}function S(y,A){let k;for(let G=0,Y=h.length;G<Y;G++){const tt=h[G];if(tt.cacheKey===A){k=tt,++k.usedTimes;break}}return k===void 0&&(k=new X1(i,A,y,r),h.push(k)),k}function E(y){if(--y.usedTimes===0){const A=h.indexOf(y);h[A]=h[h.length-1],h.pop(),y.destroy()}}function P(y){c.remove(y)}function z(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:T,acquireProgram:S,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:z}}function K1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $l(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ql(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||J1),n.length>1&&n.sort(f||$l),s.length>1&&s.sort(f||$l)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function $1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ql,i.set(n,[o])):s>=r.length?(o=new Ql,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let eg=0;function ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ig(i){const t=new Q1,e=tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new pe,o=new pe;function a(l){let h=0,u=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,v=0,x=0,M=0,T=0,S=0,E=0;l.sort(ng);for(let z=0,y=l.length;z<y;z++){const A=l[z],k=A.color,G=A.intensity,Y=A.distance,tt=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=k.r*G,u+=k.g*G,f+=k.b*G;else if(A.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(A.sh.coefficients[V],G);E++}else if(A.isDirectionalLight){const V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const nt=A.shadow,Z=e.get(A);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=tt,n.directionalShadowMatrix[d]=A.shadow.matrix,v++}n.directional[d]=V,d++}else if(A.isSpotLight){const V=t.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(k).multiplyScalar(G),V.distance=Y,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[_]=V;const nt=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,nt.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[_]=nt.matrix,A.castShadow){const Z=e.get(A);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=tt,M++}_++}else if(A.isRectAreaLight){const V=t.get(A);V.color.copy(k).multiplyScalar(G),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=V,m++}else if(A.isPointLight){const V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){const nt=A.shadow,Z=e.get(A);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,Z.shadowCameraNear=nt.camera.near,Z.shadowCameraFar=nt.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=A.shadow.matrix,x++}n.point[g]=V,g++}else if(A.isHemisphereLight){const V=t.get(A);V.skyColor.copy(A.color).multiplyScalar(G),V.groundColor.copy(A.groundColor).multiplyScalar(G),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==x||P.numSpotShadows!==M||P.numSpotMaps!==T||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,P.directionalLength=d,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=x,P.numSpotShadows=M,P.numSpotMaps=T,P.numLightProbes=E,n.version=eg++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const x=l[p];if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(x.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function th(i){const t=new ig(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new th(i),t.set(s,[a])):r>=o.length?(a=new th(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class rg extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class og extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cg=`uniform sampler2D shadow_pass;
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
}`;function lg(i,t,e){let n=new Wc;const s=new ot,r=new ot,o=new ve,a=new rg({depthPacking:Bf}),c=new og,l={},h=e.maxTextureSize,u={[xi]:an,[an]:xi,[Ae]:Ae},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:ag,fragmentShader:cg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new me;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new qt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let p=this.type;this.render=function(S,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const z=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=p!==Yn&&this.type===Yn,Y=p===Yn&&this.type!==Yn;for(let tt=0,V=S.length;tt<V;tt++){const nt=S[tt],Z=nt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const _t=Z.getFrameExtents();if(s.multiply(_t),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_t.x),s.x=r.x*_t.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_t.y),s.y=r.y*_t.y,Z.mapSize.y=r.y)),Z.map===null||G===!0||Y===!0){const Q=this.type!==Yn?{minFilter:on,magFilter:on}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Hi(s.x,s.y,Q),Z.map.texture.name=nt.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();const $=Z.getViewportCount();for(let Q=0;Q<$;Q++){const pt=Z.getViewport(Q);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),k.viewport(o),Z.updateMatrices(nt,Q),n=Z.getFrustum(),M(E,P,Z.camera,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===Yn&&v(Z,P),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(z,y,A)};function v(S,E){const P=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Hi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,P,d,_,null)}function x(S,E,P,z){let y=null;const A=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)y=A;else if(y=P.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const k=y.uuid,G=E.uuid;let Y=l[k];Y===void 0&&(Y={},l[k]=Y);let tt=Y[G];tt===void 0&&(tt=y.clone(),Y[G]=tt,E.addEventListener("dispose",T)),y=tt}if(y.visible=E.visible,y.wireframe=E.wireframe,z===Yn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=i.properties.get(y);k.light=P}return y}function M(S,E,P,z,y){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Yn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const G=t.update(S),Y=S.material;if(Array.isArray(Y)){const tt=G.groups;for(let V=0,nt=tt.length;V<nt;V++){const Z=tt[V],_t=Y[Z.materialIndex];if(_t&&_t.visible){const $=x(S,_t,z,y);S.onBeforeShadow(i,S,E,P,G,$,Z),i.renderBufferDirect(P,null,G,$,S,Z),S.onAfterShadow(i,S,E,P,G,$,Z)}}}else if(Y.visible){const tt=x(S,Y,z,y);S.onBeforeShadow(i,S,E,P,G,tt,null),i.renderBufferDirect(P,null,G,tt,S,null),S.onAfterShadow(i,S,E,P,G,tt,null)}}const k=S.children;for(let G=0,Y=k.length;G<Y;G++)M(k[G],E,P,z,y)}function T(S){S.target.removeEventListener("dispose",T);for(const P in l){const z=l[P],y=S.target.uuid;y in z&&(z[y].dispose(),delete z[y])}}}const hg={[La]:Ia,[Da]:za,[Ua]:Fa,[vs]:Na,[Ia]:La,[za]:Da,[Fa]:Ua,[Na]:vs};function ug(i){function t(){let F=!1;const Ut=new ve;let K=null;const at=new ve(0,0,0,0);return{setMask:function(Rt){K!==Rt&&!F&&(i.colorMask(Rt,Rt,Rt,Rt),K=Rt)},setLocked:function(Rt){F=Rt},setClear:function(Rt,Pt,ce,Te,qe){qe===!0&&(Rt*=Te,Pt*=Te,ce*=Te),Ut.set(Rt,Pt,ce,Te),at.equals(Ut)===!1&&(i.clearColor(Rt,Pt,ce,Te),at.copy(Ut))},reset:function(){F=!1,K=null,at.set(-1,0,0,0)}}}function e(){let F=!1,Ut=!1,K=null,at=null,Rt=null;return{setReversed:function(Pt){Ut=Pt},setTest:function(Pt){Pt?ut(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Pt){K!==Pt&&!F&&(i.depthMask(Pt),K=Pt)},setFunc:function(Pt){if(Ut&&(Pt=hg[Pt]),at!==Pt){switch(Pt){case La:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=Pt}},setLocked:function(Pt){F=Pt},setClear:function(Pt){Rt!==Pt&&(i.clearDepth(Pt),Rt=Pt)},reset:function(){F=!1,K=null,at=null,Rt=null}}}function n(){let F=!1,Ut=null,K=null,at=null,Rt=null,Pt=null,ce=null,Te=null,qe=null;return{setTest:function(he){F||(he?ut(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(he){Ut!==he&&!F&&(i.stencilMask(he),Ut=he)},setFunc:function(he,Ge,Mn){(K!==he||at!==Ge||Rt!==Mn)&&(i.stencilFunc(he,Ge,Mn),K=he,at=Ge,Rt=Mn)},setOp:function(he,Ge,Mn){(Pt!==he||ce!==Ge||Te!==Mn)&&(i.stencilOp(he,Ge,Mn),Pt=he,ce=Ge,Te=Mn)},setLocked:function(he){F=he},setClear:function(he){qe!==he&&(i.clearStencil(he),qe=he)},reset:function(){F=!1,Ut=null,K=null,at=null,Rt=null,Pt=null,ce=null,Te=null,qe=null}}}const s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,m=null,p=null,v=null,x=null,M=null,T=null,S=new Zt(0,0,0),E=0,P=!1,z=null,y=null,A=null,k=null,G=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,V=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(nt)[1]),tt=V>=1):nt.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),tt=V>=2);let Z=null,_t={};const $=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),pt=new ve().fromArray($),xt=new ve().fromArray(Q);function W(F,Ut,K,at){const Rt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(F,Pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<K;ce++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(Ut+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Pt}const et={};et[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),r.setFunc(vs),vt(!1),ft(ll),ut(i.CULL_FACE),L(gi);function ut(F){l[F]!==!0&&(i.enable(F),l[F]=!0)}function dt(F){l[F]!==!1&&(i.disable(F),l[F]=!1)}function At(F,Ut){return h[F]!==Ut?(i.bindFramebuffer(F,Ut),h[F]=Ut,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ut),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Nt(F,Ut){let K=f,at=!1;if(F){K=u.get(Ut),K===void 0&&(K=[],u.set(Ut,K));const Rt=F.textures;if(K.length!==Rt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,ce=Rt.length;Pt<ce;Pt++)K[Pt]=i.COLOR_ATTACHMENT0+Pt;K.length=Rt.length,at=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,at=!0);at&&i.drawBuffers(K)}function Gt(F){return d!==F?(i.useProgram(F),d=F,!0):!1}const Jt={[Di]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};Jt[df]=i.MIN,Jt[pf]=i.MAX;const rt={[mf]:i.ZERO,[gf]:i.ONE,[_f]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[vf]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[Mf]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,Ut,K,at,Rt,Pt,ce,Te,qe,he){if(F===gi){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),F!==hf){if(F!==_||he!==P){if((m!==Di||x!==Di)&&(i.blendEquation(i.FUNC_ADD),m=Di,x=Di),he)switch(F){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}p=null,v=null,M=null,T=null,S.set(0,0,0),E=0,_=F,P=he}return}Rt=Rt||Ut,Pt=Pt||K,ce=ce||at,(Ut!==m||Rt!==x)&&(i.blendEquationSeparate(Jt[Ut],Jt[Rt]),m=Ut,x=Rt),(K!==p||at!==v||Pt!==M||ce!==T)&&(i.blendFuncSeparate(rt[K],rt[at],rt[Pt],rt[ce]),p=K,v=at,M=Pt,T=ce),(Te.equals(S)===!1||qe!==E)&&(i.blendColor(Te.r,Te.g,Te.b,qe),S.copy(Te),E=qe),_=F,P=!1}function yt(F,Ut){F.side===Ae?dt(i.CULL_FACE):ut(i.CULL_FACE);let K=F.side===an;Ut&&(K=!K),vt(K),F.blending===ds&&F.transparent===!1?L(gi):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const at=F.stencilWrite;o.setTest(at),at&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Vt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(F){z!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),z=F)}function ft(F){F!==cf?(ut(i.CULL_FACE),F!==y&&(F===ll?i.cullFace(i.BACK):F===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),y=F}function bt(F){F!==A&&(tt&&i.lineWidth(F),A=F)}function Vt(F,Ut,K){F?(ut(i.POLYGON_OFFSET_FILL),(k!==Ut||G!==K)&&(i.polygonOffset(Ut,K),k=Ut,G=K)):dt(i.POLYGON_OFFSET_FILL)}function Ct(F){F?ut(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+Y-1),Z!==F&&(i.activeTexture(F),Z=F)}function w(F,Ut,K){K===void 0&&(Z===null?K=i.TEXTURE0+Y-1:K=Z);let at=_t[K];at===void 0&&(at={type:void 0,texture:void 0},_t[K]=at),(at.type!==F||at.texture!==Ut)&&(Z!==K&&(i.activeTexture(K),Z=K),i.bindTexture(F,Ut||et[F]),at.type=F,at.texture=Ut)}function H(){const F=_t[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(F){pt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),pt.copy(F))}function Ft(F){xt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),xt.copy(F))}function ae(F,Ut){let K=c.get(Ut);K===void 0&&(K=new WeakMap,c.set(Ut,K));let at=K.get(F);at===void 0&&(at=i.getUniformBlockIndex(Ut,F.name),K.set(F,at))}function Kt(F,Ut){const at=c.get(Ut).get(F);a.get(Ut)!==at&&(i.uniformBlockBinding(Ut,at,F.__bindingPointIndex),a.set(Ut,at))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Z=null,_t={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,m=null,p=null,v=null,x=null,M=null,T=null,S=new Zt(0,0,0),E=0,P=!1,z=null,y=null,A=null,k=null,G=null,pt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ut,disable:dt,bindFramebuffer:At,drawBuffers:Nt,useProgram:Gt,setBlending:L,setMaterial:yt,setFlipSided:vt,setCullFace:ft,setLineWidth:bt,setPolygonOffset:Vt,setScissorTest:Ct,activeTexture:R,bindTexture:w,unbindTexture:H,compressedTexImage2D:it,compressedTexImage3D:ct,texImage2D:Dt,texImage3D:Xt,updateUBOMapping:ae,uniformBlockBinding:Kt,texStorage2D:oe,texStorage3D:mt,texSubImage2D:st,texSubImage3D:zt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:It,scissor:jt,viewport:Ft,reset:ue}}function eh(i,t,e,n){const s=fg(n);switch(e){case su:return i*t;case ou:return i*t;case au:return i*t*2;case zc:return i*t/s.components*s.byteLength;case Fc:return i*t/s.components*s.byteLength;case cu:return i*t*2/s.components*s.byteLength;case Oc:return i*t*2/s.components*s.byteLength;case ru:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Bc:return i*t*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:case Wa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Ga:return Math.max(i,8)*Math.max(t,8)/2;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oo:case cc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lu:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fg(i){switch(i){case ti:case eu:return{byteLength:1,components:1};case rr:case nu:case fr:return{byteLength:2,components:1};case Uc:case Nc:return{byteLength:2,components:4};case ki:case Dc:case Nn:return{byteLength:4,components:1};case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return d?new OffscreenCanvas(R,w):Mo("canvas")}function _(R,w,H){let it=1;const ct=Ct(R);if((ct.width>H||ct.height>H)&&(it=H/Math.max(ct.width,ct.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const st=Math.floor(it*ct.width),zt=Math.floor(it*ct.height);u===void 0&&(u=g(st,zt));const Mt=w?g(st,zt):u;return Mt.width=st,Mt.height=zt,Mt.getContext("2d").drawImage(R,0,0,st,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+st+"x"+zt+")."),Mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function m(R){return R.generateMipmaps&&R.minFilter!==on&&R.minFilter!==Tn}function p(R){i.generateMipmap(R)}function v(R,w,H,it,ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let st=w;if(w===i.RED&&(H===i.FLOAT&&(st=i.R32F),H===i.HALF_FLOAT&&(st=i.R16F),H===i.UNSIGNED_BYTE&&(st=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.R8UI),H===i.UNSIGNED_SHORT&&(st=i.R16UI),H===i.UNSIGNED_INT&&(st=i.R32UI),H===i.BYTE&&(st=i.R8I),H===i.SHORT&&(st=i.R16I),H===i.INT&&(st=i.R32I)),w===i.RG&&(H===i.FLOAT&&(st=i.RG32F),H===i.HALF_FLOAT&&(st=i.RG16F),H===i.UNSIGNED_BYTE&&(st=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.RG8UI),H===i.UNSIGNED_SHORT&&(st=i.RG16UI),H===i.UNSIGNED_INT&&(st=i.RG32UI),H===i.BYTE&&(st=i.RG8I),H===i.SHORT&&(st=i.RG16I),H===i.INT&&(st=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.RGB8UI),H===i.UNSIGNED_SHORT&&(st=i.RGB16UI),H===i.UNSIGNED_INT&&(st=i.RGB32UI),H===i.BYTE&&(st=i.RGB8I),H===i.SHORT&&(st=i.RGB16I),H===i.INT&&(st=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),H===i.UNSIGNED_INT&&(st=i.RGBA32UI),H===i.BYTE&&(st=i.RGBA8I),H===i.SHORT&&(st=i.RGBA16I),H===i.INT&&(st=i.RGBA32I)),w===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),w===i.RGBA){const zt=ct?go:de.getTransfer(it);H===i.FLOAT&&(st=i.RGBA32F),H===i.HALF_FLOAT&&(st=i.RGBA16F),H===i.UNSIGNED_BYTE&&(st=zt===be?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(R,w){let H;return R?w===null||w===ki||w===bs?H=i.DEPTH24_STENCIL8:w===Nn?H=i.DEPTH32F_STENCIL8:w===rr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===bs?H=i.DEPTH_COMPONENT24:w===Nn?H=i.DEPTH_COMPONENT32F:w===rr&&(H=i.DEPTH_COMPONENT16),H}function M(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==on&&R.minFilter!==Tn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function T(R){const w=R.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&h.delete(w)}function S(R){const w=R.target;w.removeEventListener("dispose",S),z(w)}function E(R){const w=n.get(R);if(w.__webglInit===void 0)return;const H=R.source,it=f.get(H);if(it){const ct=it[w.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&P(R),Object.keys(it).length===0&&f.delete(H)}n.remove(R)}function P(R){const w=n.get(R);i.deleteTexture(w.__webglTexture);const H=R.source,it=f.get(H);delete it[w.__cacheKey],o.memory.textures--}function z(R){const w=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let ct=0;ct<w.__webglFramebuffer[it].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[it][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=R.textures;for(let it=0,ct=H.length;it<ct;it++){const st=n.get(H[it]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(H[it])}n.remove(R)}let y=0;function A(){y=0}function k(){const R=y;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),y+=1,R}function G(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Y(R,w){const H=n.get(R);if(R.isVideoTexture&&bt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const it=R.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(H,R,w);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function tt(R,w){const H=n.get(R);if(R.version>0&&H.__version!==R.version){xt(H,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function V(R,w){const H=n.get(R);if(R.version>0&&H.__version!==R.version){xt(H,R,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function nt(R,w){const H=n.get(R);if(R.version>0&&H.__version!==R.version){W(H,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}const Z={[mo]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},_t={[on]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},$={[Hf]:i.NEVER,[Yf]:i.ALWAYS,[Vf]:i.LESS,[hu]:i.LEQUAL,[Gf]:i.EQUAL,[qf]:i.GEQUAL,[Wf]:i.GREATER,[Xf]:i.NOTEQUAL};function Q(R,w){if(w.type===Nn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Tn||w.magFilter===No||w.magFilter===br||w.magFilter===Bi||w.minFilter===Tn||w.minFilter===No||w.minFilter===br||w.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Z[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Z[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Z[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_t[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_t[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,$[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==br&&w.minFilter!==Bi||w.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function pt(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));const it=w.source;let ct=f.get(it);ct===void 0&&(ct={},f.set(it,ct));const st=G(w);if(st!==R.__cacheKey){ct[st]===void 0&&(ct[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ct[st].usedTimes++;const zt=ct[R.__cacheKey];zt!==void 0&&(ct[R.__cacheKey].usedTimes--,zt.usedTimes===0&&P(w)),R.__cacheKey=st,R.__webglTexture=ct[st].texture}return H}function xt(R,w,H){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);const ct=pt(R,w),st=w.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+H);const zt=n.get(st);if(st.version!==zt.__version||ct===!0){e.activeTexture(i.TEXTURE0+H);const Mt=de.getPrimaries(de.workingColorSpace),It=w.colorSpace===pi?null:de.getPrimaries(w.colorSpace),oe=w.colorSpace===pi||Mt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let mt=_(w.image,!1,s.maxTextureSize);mt=Vt(w,mt);const Dt=r.convert(w.format,w.colorSpace),Xt=r.convert(w.type);let jt=v(w.internalFormat,Dt,Xt,w.colorSpace,w.isVideoTexture);Q(it,w);let Ft;const ae=w.mipmaps,Kt=w.isVideoTexture!==!0,ue=zt.__version===void 0||ct===!0,F=st.dataReady,Ut=M(w,mt);if(w.isDepthTexture)jt=x(w.format===Ss,w.type),ue&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,jt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,jt,mt.width,mt.height,0,Dt,Xt,null));else if(w.isDataTexture)if(ae.length>0){Kt&&ue&&e.texStorage2D(i.TEXTURE_2D,Ut,jt,ae[0].width,ae[0].height);for(let K=0,at=ae.length;K<at;K++)Ft=ae[K],Kt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ft.width,Ft.height,Dt,Xt,Ft.data):e.texImage2D(i.TEXTURE_2D,K,jt,Ft.width,Ft.height,0,Dt,Xt,Ft.data);w.generateMipmaps=!1}else Kt?(ue&&e.texStorage2D(i.TEXTURE_2D,Ut,jt,mt.width,mt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt.width,mt.height,Dt,Xt,mt.data)):e.texImage2D(i.TEXTURE_2D,0,jt,mt.width,mt.height,0,Dt,Xt,mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Kt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,jt,ae[0].width,ae[0].height,mt.depth);for(let K=0,at=ae.length;K<at;K++)if(Ft=ae[K],w.format!==Cn)if(Dt!==null)if(Kt){if(F)if(w.layerUpdates.size>0){const Rt=eh(Ft.width,Ft.height,w.format,w.type);for(const Pt of w.layerUpdates){const ce=Ft.data.subarray(Pt*Rt/Ft.data.BYTES_PER_ELEMENT,(Pt+1)*Rt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Pt,Ft.width,Ft.height,1,Dt,ce,0,0)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ft.width,Ft.height,mt.depth,Dt,Ft.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,jt,Ft.width,Ft.height,mt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ft.width,Ft.height,mt.depth,Dt,Xt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,jt,Ft.width,Ft.height,mt.depth,0,Dt,Xt,Ft.data)}else{Kt&&ue&&e.texStorage2D(i.TEXTURE_2D,Ut,jt,ae[0].width,ae[0].height);for(let K=0,at=ae.length;K<at;K++)Ft=ae[K],w.format!==Cn?Dt!==null?Kt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ft.width,Ft.height,Dt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,K,jt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ft.width,Ft.height,Dt,Xt,Ft.data):e.texImage2D(i.TEXTURE_2D,K,jt,Ft.width,Ft.height,0,Dt,Xt,Ft.data)}else if(w.isDataArrayTexture)if(Kt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,jt,mt.width,mt.height,mt.depth),F)if(w.layerUpdates.size>0){const K=eh(mt.width,mt.height,w.format,w.type);for(const at of w.layerUpdates){const Rt=mt.data.subarray(at*K/mt.data.BYTES_PER_ELEMENT,(at+1)*K/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,mt.width,mt.height,1,Dt,Xt,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Dt,Xt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,jt,mt.width,mt.height,mt.depth,0,Dt,Xt,mt.data);else if(w.isData3DTexture)Kt?(ue&&e.texStorage3D(i.TEXTURE_3D,Ut,jt,mt.width,mt.height,mt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Dt,Xt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,jt,mt.width,mt.height,mt.depth,0,Dt,Xt,mt.data);else if(w.isFramebufferTexture){if(ue)if(Kt)e.texStorage2D(i.TEXTURE_2D,Ut,jt,mt.width,mt.height);else{let K=mt.width,at=mt.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,jt,K,at,0,Dt,Xt,null),K>>=1,at>>=1}}else if(ae.length>0){if(Kt&&ue){const K=Ct(ae[0]);e.texStorage2D(i.TEXTURE_2D,Ut,jt,K.width,K.height)}for(let K=0,at=ae.length;K<at;K++)Ft=ae[K],Kt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Dt,Xt,Ft):e.texImage2D(i.TEXTURE_2D,K,jt,Dt,Xt,Ft);w.generateMipmaps=!1}else if(Kt){if(ue){const K=Ct(mt);e.texStorage2D(i.TEXTURE_2D,Ut,jt,K.width,K.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Xt,mt)}else e.texImage2D(i.TEXTURE_2D,0,jt,Dt,Xt,mt);m(w)&&p(it),zt.__version=st.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function W(R,w,H){if(w.image.length!==6)return;const it=pt(R,w),ct=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const st=n.get(ct);if(ct.version!==st.__version||it===!0){e.activeTexture(i.TEXTURE0+H);const zt=de.getPrimaries(de.workingColorSpace),Mt=w.colorSpace===pi?null:de.getPrimaries(w.colorSpace),It=w.colorSpace===pi||zt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const oe=w.isCompressedTexture||w.image[0].isCompressedTexture,mt=w.image[0]&&w.image[0].isDataTexture,Dt=[];for(let at=0;at<6;at++)!oe&&!mt?Dt[at]=_(w.image[at],!0,s.maxCubemapSize):Dt[at]=mt?w.image[at].image:w.image[at],Dt[at]=Vt(w,Dt[at]);const Xt=Dt[0],jt=r.convert(w.format,w.colorSpace),Ft=r.convert(w.type),ae=v(w.internalFormat,jt,Ft,w.colorSpace),Kt=w.isVideoTexture!==!0,ue=st.__version===void 0||it===!0,F=ct.dataReady;let Ut=M(w,Xt);Q(i.TEXTURE_CUBE_MAP,w);let K;if(oe){Kt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ae,Xt.width,Xt.height);for(let at=0;at<6;at++){K=Dt[at].mipmaps;for(let Rt=0;Rt<K.length;Rt++){const Pt=K[Rt];w.format!==Cn?jt!==null?Kt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,0,0,Pt.width,Pt.height,jt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,ae,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,0,0,Pt.width,Pt.height,jt,Ft,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,ae,Pt.width,Pt.height,0,jt,Ft,Pt.data)}}}else{if(K=w.mipmaps,Kt&&ue){K.length>0&&Ut++;const at=Ct(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ae,at.width,at.height)}for(let at=0;at<6;at++)if(mt){Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Dt[at].width,Dt[at].height,jt,Ft,Dt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ae,Dt[at].width,Dt[at].height,0,jt,Ft,Dt[at].data);for(let Rt=0;Rt<K.length;Rt++){const ce=K[Rt].image[at].image;Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,0,0,ce.width,ce.height,jt,Ft,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,ae,ce.width,ce.height,0,jt,Ft,ce.data)}}else{Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,jt,Ft,Dt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ae,jt,Ft,Dt[at]);for(let Rt=0;Rt<K.length;Rt++){const Pt=K[Rt];Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,0,0,jt,Ft,Pt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,ae,jt,Ft,Pt.image[at])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),st.__version=ct.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function et(R,w,H,it,ct,st){const zt=r.convert(H.format,H.colorSpace),Mt=r.convert(H.type),It=v(H.internalFormat,zt,Mt,H.colorSpace);if(!n.get(w).__hasExternalTextures){const mt=Math.max(1,w.width>>st),Dt=Math.max(1,w.height>>st);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,st,It,mt,Dt,w.depth,0,zt,Mt,null):e.texImage2D(ct,st,It,mt,Dt,0,zt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ct,n.get(H).__webglTexture,0,vt(w)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ct,n.get(H).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(R,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){const it=w.depthTexture,ct=it&&it.isDepthTexture?it.type:null,st=x(w.stencilBuffer,ct),zt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=vt(w);ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,st,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,st,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,st,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,R)}else{const it=w.textures;for(let ct=0;ct<it.length;ct++){const st=it[ct],zt=r.convert(st.format,st.colorSpace),Mt=r.convert(st.type),It=v(st.internalFormat,zt,Mt,st.colorSpace),oe=vt(w);H&&ft(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,It,w.width,w.height):ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,It,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,It,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);const it=n.get(w.depthTexture).__webglTexture,ct=vt(w);if(w.depthTexture.format===ps)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(w.depthTexture.format===Ss)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function At(R){const w=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const it=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){const ct=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",ct)};it.addEventListener("dispose",ct),w.__depthDisposeCallback=ct}w.__boundDepthTexture=it}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");dt(w.__webglFramebuffer,R)}else if(H){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),ut(w.__webglDepthbuffer[it],R,!1);else{const ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ut(w.__webglDepthbuffer,R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(R,w,H){const it=n.get(R);w!==void 0&&et(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&At(R)}function Gt(R){const w=R.texture,H=n.get(R),it=n.get(w);R.addEventListener("dispose",S);const ct=R.textures,st=R.isWebGLCubeRenderTarget===!0,zt=ct.length>1;if(zt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,o.memory.textures++),st){H.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[Mt]=[];for(let It=0;It<w.mipmaps.length;It++)H.__webglFramebuffer[Mt][It]=i.createFramebuffer()}else H.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)H.__webglFramebuffer[Mt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(zt)for(let Mt=0,It=ct.length;Mt<It;Mt++){const oe=n.get(ct[Mt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ft(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ct.length;Mt++){const It=ct[Mt];H.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Mt]);const oe=r.convert(It.format,It.colorSpace),mt=r.convert(It.type),Dt=v(It.internalFormat,oe,mt,It.colorSpace,R.isXRRenderTarget===!0),Xt=vt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Dt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,H.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Q(i.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)et(H.__webglFramebuffer[Mt][It],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It);else et(H.__webglFramebuffer[Mt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Mt=0,It=ct.length;Mt<It;Mt++){const oe=ct[Mt],mt=n.get(oe);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture),Q(i.TEXTURE_2D,oe),et(H.__webglFramebuffer,R,oe,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),m(oe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,it.__webglTexture),Q(Mt,w),w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)et(H.__webglFramebuffer[It],R,w,i.COLOR_ATTACHMENT0,Mt,It);else et(H.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,Mt,0);m(w)&&p(Mt),e.unbindTexture()}R.depthBuffer&&At(R)}function Jt(R){const w=R.textures;for(let H=0,it=w.length;H<it;H++){const ct=w[H];if(m(ct)){const st=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,zt=n.get(ct).__webglTexture;e.bindTexture(st,zt),p(st),e.unbindTexture()}}}const rt=[],L=[];function yt(R){if(R.samples>0){if(ft(R)===!1){const w=R.textures,H=R.width,it=R.height;let ct=i.COLOR_BUFFER_BIT;const st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(R),Mt=w.length>1;if(Mt)for(let It=0;It<w.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let It=0;It<w.length;It++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);const oe=n.get(w[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,H,it,0,0,H,it,ct,i.NEAREST),c===!0&&(rt.length=0,L.length=0,rt.push(i.COLOR_ATTACHMENT0+It),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(st),L.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let It=0;It<w.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);const oe=n.get(w[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function vt(R){return Math.min(s.maxSamples,R.samples)}function ft(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function bt(R){const w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Vt(R,w){const H=R.colorSpace,it=R.format,ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==yi&&H!==pi&&(de.getTransfer(H)===be?(it!==Cn||ct!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=A,this.setTexture2D=Y,this.setTexture2DArray=tt,this.setTexture3D=V,this.setTextureCube=nt,this.rebindTextures=Nt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ft}function pg(i,t){function e(n,s=pi){let r;const o=de.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.BYTE;if(n===nu)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ru)return i.RGB;if(n===Cn)return i.RGBA;if(n===ou)return i.LUMINANCE;if(n===au)return i.LUMINANCE_ALPHA;if(n===ps)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===Fc)return i.RED_INTEGER;if(n===cu)return i.RG;if(n===Oc)return i.RG_INTEGER;if(n===Bc)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Va||n===Ga||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Za||n===Ka||n===Ja||n===$a||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===cc||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oo)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lu||n===hc||n===uc||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class mg extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Lt extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gg={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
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

}`;class vg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:_g,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mg extends As{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=new vg,m=e.getContextAttributes();let p=null,v=null;const x=[],M=[],T=new ot;let S=null;const E=new fn;E.layers.enable(1),E.viewport=new ve;const P=new fn;P.layers.enable(2),P.viewport=new ve;const z=[E,P],y=new mg;y.layers.enable(1),y.layers.enable(2);let A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=x[W];return et===void 0&&(et=new la,x[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=x[W];return et===void 0&&(et=new la,x[W]=et),et.getGripSpace()},this.getHand=function(W){let et=x[W];return et===void 0&&(et=new la,x[W]=et),et.getHandSpace()};function G(W){const et=M.indexOf(W.inputSource);if(et===-1)return;const ut=x[et];ut!==void 0&&(ut.update(W.inputSource,W.frame,l||o),ut.dispatchEvent({type:W.type,data:W.inputSource}))}function Y(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",tt);for(let W=0;W<x.length;W++){const et=M[W];et!==null&&(M[W]=null,x[W].disconnect(et))}A=null,k=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Hi(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,ut=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Ss:ps,ut=m.stencil?bs:ki);const At={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Hi(f.textureWidth,f.textureHeight,{format:Cn,type:ti,depthTexture:new bu(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function tt(W){for(let et=0;et<W.removed.length;et++){const ut=W.removed[et],dt=M.indexOf(ut);dt>=0&&(M[dt]=null,x[dt].disconnect(ut))}for(let et=0;et<W.added.length;et++){const ut=W.added[et];let dt=M.indexOf(ut);if(dt===-1){for(let Nt=0;Nt<x.length;Nt++)if(Nt>=M.length){M.push(ut),dt=Nt;break}else if(M[Nt]===null){M[Nt]=ut,dt=Nt;break}if(dt===-1)break}const At=x[dt];At&&At.connect(ut)}}const V=new U,nt=new U;function Z(W,et,ut){V.setFromMatrixPosition(et.matrixWorld),nt.setFromMatrixPosition(ut.matrixWorld);const dt=V.distanceTo(nt),At=et.projectionMatrix.elements,Nt=ut.projectionMatrix.elements,Gt=At[14]/(At[10]-1),Jt=At[14]/(At[10]+1),rt=(At[9]+1)/At[5],L=(At[9]-1)/At[5],yt=(At[8]-1)/At[0],vt=(Nt[8]+1)/Nt[0],ft=Gt*yt,bt=Gt*vt,Vt=dt/(-yt+vt),Ct=Vt*-yt;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ct),W.translateZ(Vt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),At[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const R=Gt+Vt,w=Jt+Vt,H=ft-Ct,it=bt+(dt-Ct),ct=rt*Jt/w*R,st=L*Jt/w*R;W.projectionMatrix.makePerspective(H,it,ct,st,R,w),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function _t(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let et=W.near,ut=W.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),y.near=P.near=E.near=et,y.far=P.far=E.far=ut,(A!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,k=y.far);const dt=W.parent,At=y.cameras;_t(y,dt);for(let Nt=0;Nt<At.length;Nt++)_t(At[Nt],dt);At.length===2?Z(y,E,P):y.projectionMatrix.copy(E.projectionMatrix),$(W,y,dt)};function $(W,et,ut){ut===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(ut.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=or*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Q=null;function pt(W,et){if(h=et.getViewerPose(l||o),g=et,h!==null){const ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let dt=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let Nt=0;Nt<ut.length;Nt++){const Gt=ut[Nt];let Jt=null;if(d!==null)Jt=d.getViewport(Gt);else{const L=u.getViewSubImage(f,Gt);Jt=L.viewport,Nt===0&&(t.setRenderTargetTextures(v,L.colorTexture,f.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(v))}let rt=z[Nt];rt===void 0&&(rt=new fn,rt.layers.enable(Nt),rt.viewport=new ve,z[Nt]=rt),rt.matrix.fromArray(Gt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Gt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Nt===0&&(y.matrix.copy(rt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(rt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const Nt=u.getDepthInformation(ut[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(t,Nt,s.renderState)}}for(let ut=0;ut<x.length;ut++){const dt=M[ut],At=x[ut];dt!==null&&At!==void 0&&At.update(dt,et,l||o)}Q&&Q(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const xt=new yu;xt.setAnimationLoop(pt),this.setAnimationLoop=function(W){Q=W},this.dispose=function(){}}}const Pi=new Ln,yg=new pe;function bg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),x=v.envMap,M=v.envMapRotation;x&&(m.envMap.value=x,Pi.copy(M),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Pi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const M=x.program;n.uniformBlockBinding(v,M)}function l(v,x){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",m));const T=x.program;n.updateUBOMapping(v,T);const S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){const x=u();v.__bindingPointIndex=x;const M=i.createBuffer(),T=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,E=M.length;S<E;S++){const P=Array.isArray(M[S])?M[S]:[M[S]];for(let z=0,y=P.length;z<y;z++){const A=P[z];if(d(A,S,z,T)===!0){const k=A.__offset,G=Array.isArray(A.value)?A.value:[A.value];let Y=0;for(let tt=0;tt<G.length;tt++){const V=G[tt],nt=_(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+Y,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,Y),Y+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,M,T){const S=v.value,E=x+"_"+M;if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:T[E]=S.clone(),!0;{const P=T[E];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return T[E]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function g(v){const x=v.uniforms;let M=0;const T=16;for(let E=0,P=x.length;E<P;E++){const z=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,A=z.length;y<A;y++){const k=z[y],G=Array.isArray(k.value)?k.value:[k.value];for(let Y=0,tt=G.length;Y<tt;Y++){const V=G[Y],nt=_(V),Z=M%T,_t=Z%nt.boundary,$=Z+_t;M+=_t,$!==0&&T-$<nt.storage&&(M+=T-$),k.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=nt.storage}}}const S=M%T;return S>0&&(M+=T-S),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class wg{constructor(t={}){const{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const d=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=_i,this.toneMappingExposure=1;const x=this;let M=!1,T=0,S=0,E=null,P=-1,z=null;const y=new ve,A=new ve;let k=null;const G=new Zt(0);let Y=0,tt=e.width,V=e.height,nt=1,Z=null,_t=null;const $=new ve(0,0,tt,V),Q=new ve(0,0,tt,V);let pt=!1;const xt=new Wc;let W=!1,et=!1;const ut=new pe,dt=new pe,At=new U,Nt=new ve,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function rt(){return E===null?nt:1}let L=n;function yt(C,B){return e.getContext(C,B)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),L===null){const B="webgl2";if(L=yt(B,C),L===null)throw yt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let vt,ft,bt,Vt,Ct,R,w,H,it,ct,st,zt,Mt,It,oe,mt,Dt,Xt,jt,Ft,ae,Kt,ue,F;function Ut(){vt=new Rm(L),vt.init(),Kt=new pg(L,vt),ft=new Sm(L,vt,t,Kt),bt=new ug(L),ft.reverseDepthBuffer&&bt.buffers.depth.setReversed(!0),Vt=new Im(L),Ct=new K1,R=new dg(L,vt,bt,Ct,ft,Kt,Vt),w=new Em(x),H=new Cm(x),it=new Bd(L),ue=new ym(L,it),ct=new Pm(L,it,Vt,ue),st=new Um(L,ct,it,Vt),jt=new Dm(L,ft,R),mt=new wm(Ct),zt=new Z1(x,w,H,vt,ft,ue,mt),Mt=new bg(x,Ct),It=new $1,oe=new sg(vt),Xt=new Mm(x,w,H,bt,st,f,c),Dt=new lg(x,st,ft),F=new Sg(L,Vt,ft,bt),Ft=new bm(L,vt,Vt),ae=new Lm(L,vt,Vt),Vt.programs=zt.programs,x.capabilities=ft,x.extensions=vt,x.properties=Ct,x.renderLists=It,x.shadowMap=Dt,x.state=bt,x.info=Vt}Ut();const K=new Mg(x,L);this.xr=K,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const C=vt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=vt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(C){C!==void 0&&(nt=C,this.setSize(tt,V,!1))},this.getSize=function(C){return C.set(tt,V)},this.setSize=function(C,B,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=C,V=B,e.width=Math.floor(C*nt),e.height=Math.floor(B*nt),X===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(tt*nt,V*nt).floor()},this.setDrawingBufferSize=function(C,B,X){tt=C,V=B,nt=X,e.width=Math.floor(C*X),e.height=Math.floor(B*X),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy($)},this.setViewport=function(C,B,X,q){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,B,X,q),bt.viewport(y.copy($).multiplyScalar(nt).round())},this.getScissor=function(C){return C.copy(Q)},this.setScissor=function(C,B,X,q){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,B,X,q),bt.scissor(A.copy(Q).multiplyScalar(nt).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(C){bt.setScissorTest(pt=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){_t=C},this.getClearColor=function(C){return C.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(C=!0,B=!0,X=!0){let q=0;if(C){let b=!1;if(E!==null){const I=E.texture.format;b=I===Bc||I===Oc||I===Fc}if(b){const I=E.texture.type,N=I===ti||I===ki||I===rr||I===bs||I===Uc||I===Nc,j=Xt.getClearColor(),lt=Xt.getClearAlpha(),gt=j.r,St=j.g,Tt=j.b;N?(d[0]=gt,d[1]=St,d[2]=Tt,d[3]=lt,L.clearBufferuiv(L.COLOR,0,d)):(g[0]=gt,g[1]=St,g[2]=Tt,g[3]=lt,L.clearBufferiv(L.COLOR,0,g))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),It.dispose(),oe.dispose(),Ct.dispose(),w.dispose(),H.dispose(),st.dispose(),ue.dispose(),F.dispose(),zt.dispose(),K.dispose(),K.removeEventListener("sessionstart",gr),K.removeEventListener("sessionend",_r),kn.stop()};function at(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const C=Vt.autoReset,B=Dt.enabled,X=Dt.autoUpdate,q=Dt.needsUpdate,b=Dt.type;Ut(),Vt.autoReset=C,Dt.enabled=B,Dt.autoUpdate=X,Dt.needsUpdate=q,Dt.type=b}function Pt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){const B=C.target;B.removeEventListener("dispose",ce),Te(B)}function Te(C){qe(C),Ct.remove(C)}function qe(C){const B=Ct.get(C).programs;B!==void 0&&(B.forEach(function(X){zt.releaseProgram(X)}),C.isShaderMaterial&&zt.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,X,q,b,I){B===null&&(B=Gt);const N=b.isMesh&&b.matrixWorld.determinant()<0,j=Mr(C,B,X,q,b);bt.setMaterial(q,N);let lt=X.index,gt=1;if(q.wireframe===!0){if(lt=ct.getWireframeAttribute(X),lt===void 0)return;gt=2}const St=X.drawRange,Tt=X.attributes.position;let $t=St.start*gt,ee=(St.start+St.count)*gt;I!==null&&($t=Math.max($t,I.start*gt),ee=Math.min(ee,(I.start+I.count)*gt)),lt!==null?($t=Math.max($t,0),ee=Math.min(ee,lt.count)):Tt!=null&&($t=Math.max($t,0),ee=Math.min(ee,Tt.count));const te=ee-$t;if(te<0||te===1/0)return;ue.setup(b,q,j,X,lt);let ge,le=Ft;if(lt!==null&&(ge=it.get(lt),le=ae,le.setIndex(ge)),b.isMesh)q.wireframe===!0?(bt.setLineWidth(q.wireframeLinewidth*rt()),le.setMode(L.LINES)):le.setMode(L.TRIANGLES);else if(b.isLine){let Bt=q.linewidth;Bt===void 0&&(Bt=1),bt.setLineWidth(Bt*rt()),b.isLineSegments?le.setMode(L.LINES):b.isLineLoop?le.setMode(L.LINE_LOOP):le.setMode(L.LINE_STRIP)}else b.isPoints?le.setMode(L.POINTS):b.isSprite&&le.setMode(L.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)le.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))le.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else{const Bt=b._multiDrawStarts,De=b._multiDrawCounts,kt=b._multiDrawCount,we=lt?it.get(lt).bytesPerElement:1,nn=Ct.get(q).currentProgram.getUniforms();for(let Ye=0;Ye<kt;Ye++)nn.setValue(L,"_gl_DrawID",Ye),le.render(Bt[Ye]/we,De[Ye])}else if(b.isInstancedMesh)le.renderInstances($t,te,b.count);else if(X.isInstancedBufferGeometry){const Bt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,De=Math.min(X.instanceCount,Bt);le.renderInstances($t,te,De)}else le.render($t,te)};function he(C,B,X){C.transparent===!0&&C.side===Ae&&C.forceSinglePass===!1?(C.side=an,C.needsUpdate=!0,si(C,B,X),C.side=xi,C.needsUpdate=!0,si(C,B,X),C.side=Ae):si(C,B,X)}this.compile=function(C,B,X=null){X===null&&(X=C),m=oe.get(X),m.init(B),v.push(m),X.traverseVisible(function(b){b.isLight&&b.layers.test(B.layers)&&(m.pushLight(b),b.castShadow&&m.pushShadow(b))}),C!==X&&C.traverseVisible(function(b){b.isLight&&b.layers.test(B.layers)&&(m.pushLight(b),b.castShadow&&m.pushShadow(b))}),m.setupLights();const q=new Set;return C.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;const I=b.material;if(I)if(Array.isArray(I))for(let N=0;N<I.length;N++){const j=I[N];he(j,X,b),q.add(j)}else he(I,X,b),q.add(I)}),v.pop(),m=null,q},this.compileAsync=function(C,B,X=null){const q=this.compile(C,B,X);return new Promise(b=>{function I(){if(q.forEach(function(N){Ct.get(N).currentProgram.isReady()&&q.delete(N)}),q.size===0){b(C);return}setTimeout(I,10)}vt.get("KHR_parallel_shader_compile")!==null?I():setTimeout(I,10)})};let Ge=null;function Mn(C){Ge&&Ge(C)}function gr(){kn.stop()}function _r(){kn.start()}const kn=new yu;kn.setAnimationLoop(Mn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(C){Ge=C,K.setAnimationLoop(C),C===null?kn.stop():kn.start()},K.addEventListener("sessionstart",gr),K.addEventListener("sessionend",_r),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,B,E),m=oe.get(C,v.length),m.init(B),v.push(m),dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),xt.setFromProjectionMatrix(dt),et=this.localClippingEnabled,W=mt.init(this.clippingPlanes,et),_=It.get(C,p.length),_.init(),p.push(_),K.enabled===!0&&K.isPresenting===!0){const I=x.xr.getDepthSensingMesh();I!==null&&Ps(I,B,-1/0,x.sortObjects)}Ps(C,B,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(Z,_t),Jt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Jt&&Xt.addToRenderList(_,C),this.info.render.frame++,W===!0&&mt.beginShadows();const X=m.state.shadowsArray;Dt.render(X,C,B),W===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=_.opaque,b=_.transmissive;if(m.setupLights(),B.isArrayCamera){const I=B.cameras;if(b.length>0)for(let N=0,j=I.length;N<j;N++){const lt=I[N];vr(q,b,C,lt)}Jt&&Xt.render(C);for(let N=0,j=I.length;N<j;N++){const lt=I[N];xr(_,C,lt,lt.viewport)}}else b.length>0&&vr(q,b,C,B),Jt&&Xt.render(C),xr(_,C,B);E!==null&&(R.updateMultisampleRenderTarget(E),R.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(x,C,B),ue.resetDefaultState(),P=-1,z=null,v.pop(),v.length>0?(m=v[v.length-1],W===!0&&mt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Ps(C,B,X,q){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||xt.intersectsSprite(C)){q&&Nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(dt);const N=st.update(C),j=C.material;j.visible&&_.push(C,N,j,X,Nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||xt.intersectsObject(C))){const N=st.update(C),j=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Nt.copy(C.boundingSphere.center)):(N.boundingSphere===null&&N.computeBoundingSphere(),Nt.copy(N.boundingSphere.center)),Nt.applyMatrix4(C.matrixWorld).applyMatrix4(dt)),Array.isArray(j)){const lt=N.groups;for(let gt=0,St=lt.length;gt<St;gt++){const Tt=lt[gt],$t=j[Tt.materialIndex];$t&&$t.visible&&_.push(C,N,$t,X,Nt.z,Tt)}}else j.visible&&_.push(C,N,j,X,Nt.z,null)}}const I=C.children;for(let N=0,j=I.length;N<j;N++)Ps(I[N],B,X,q)}function xr(C,B,X,q){const b=C.opaque,I=C.transmissive,N=C.transparent;m.setupLightsView(X),W===!0&&mt.setGlobalState(x.clippingPlanes,X),q&&bt.viewport(y.copy(q)),b.length>0&&We(b,B,X),I.length>0&&We(I,B,X),N.length>0&&We(N,B,X),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function vr(C,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Hi(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?fr:ti,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const I=m.state.transmissionRenderTarget[q.id],N=q.viewport||y;I.setSize(N.z,N.w);const j=x.getRenderTarget();x.setRenderTarget(I),x.getClearColor(G),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&Xt.render(X);const lt=x.toneMapping;x.toneMapping=_i;const gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),W===!0&&mt.setGlobalState(x.clippingPlanes,q),We(C,X,q),R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I),vt.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Tt=0,$t=B.length;Tt<$t;Tt++){const ee=B[Tt],te=ee.object,ge=ee.geometry,le=ee.material,Bt=ee.group;if(le.side===Ae&&te.layers.test(q.layers)){const De=le.side;le.side=an,le.needsUpdate=!0,ii(te,X,q,ge,le,Bt),le.side=De,le.needsUpdate=!0,St=!0}}St===!0&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I))}x.setRenderTarget(j),x.setClearColor(G,Y),gt!==void 0&&(q.viewport=gt),x.toneMapping=lt}function We(C,B,X){const q=B.isScene===!0?B.overrideMaterial:null;for(let b=0,I=C.length;b<I;b++){const N=C[b],j=N.object,lt=N.geometry,gt=q===null?N.material:q,St=N.group;j.layers.test(X.layers)&&ii(j,B,X,lt,gt,St)}}function ii(C,B,X,q,b,I){C.onBeforeRender(x,B,X,q,b,I),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),b.onBeforeRender(x,B,X,q,C,I),b.transparent===!0&&b.side===Ae&&b.forceSinglePass===!1?(b.side=an,b.needsUpdate=!0,x.renderBufferDirect(X,B,q,b,C,I),b.side=xi,b.needsUpdate=!0,x.renderBufferDirect(X,B,q,b,C,I),b.side=Ae):x.renderBufferDirect(X,B,q,b,C,I),C.onAfterRender(x,B,X,q,b,I)}function si(C,B,X){B.isScene!==!0&&(B=Gt);const q=Ct.get(C),b=m.state.lights,I=m.state.shadowsArray,N=b.state.version,j=zt.getParameters(C,b.state,I,B,X),lt=zt.getProgramCacheKey(j);let gt=q.programs;q.environment=C.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(C.isMeshStandardMaterial?H:w).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,gt===void 0&&(C.addEventListener("dispose",ce),gt=new Map,q.programs=gt);let St=gt.get(lt);if(St!==void 0){if(q.currentProgram===St&&q.lightsStateVersion===N)return Is(C,j),St}else j.uniforms=zt.getUniforms(C),C.onBeforeCompile(j,x),St=zt.acquireProgram(j,lt),gt.set(lt,St),q.uniforms=j.uniforms;const Tt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Tt.clippingPlanes=mt.uniform),Is(C,j),q.needsLights=Ds(C),q.lightsStateVersion=N,q.needsLights&&(Tt.ambientLightColor.value=b.state.ambient,Tt.lightProbe.value=b.state.probe,Tt.directionalLights.value=b.state.directional,Tt.directionalLightShadows.value=b.state.directionalShadow,Tt.spotLights.value=b.state.spot,Tt.spotLightShadows.value=b.state.spotShadow,Tt.rectAreaLights.value=b.state.rectArea,Tt.ltc_1.value=b.state.rectAreaLTC1,Tt.ltc_2.value=b.state.rectAreaLTC2,Tt.pointLights.value=b.state.point,Tt.pointLightShadows.value=b.state.pointShadow,Tt.hemisphereLights.value=b.state.hemi,Tt.directionalShadowMap.value=b.state.directionalShadowMap,Tt.directionalShadowMatrix.value=b.state.directionalShadowMatrix,Tt.spotShadowMap.value=b.state.spotShadowMap,Tt.spotLightMatrix.value=b.state.spotLightMatrix,Tt.spotLightMap.value=b.state.spotLightMap,Tt.pointShadowMap.value=b.state.pointShadowMap,Tt.pointShadowMatrix.value=b.state.pointShadowMatrix),q.currentProgram=St,q.uniformsList=null,St}function Ls(C){if(C.uniformsList===null){const B=C.currentProgram.getUniforms();C.uniformsList=co.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Is(C,B){const X=Ct.get(C);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Mr(C,B,X,q,b){B.isScene!==!0&&(B=Gt),R.resetTextureUnits();const I=B.fog,N=q.isMeshStandardMaterial?B.environment:null,j=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:yi,lt=(q.isMeshStandardMaterial?H:w).get(q.envMap||N),gt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,St=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Tt=!!X.morphAttributes.position,$t=!!X.morphAttributes.normal,ee=!!X.morphAttributes.color;let te=_i;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(te=x.toneMapping);const ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,le=ge!==void 0?ge.length:0,Bt=Ct.get(q),De=m.state.lights;if(W===!0&&(et===!0||C!==z)){const sn=C===z&&q.id===P;mt.setState(q,C,sn)}let kt=!1;q.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==De.state.version||Bt.outputColorSpace!==j||b.isBatchedMesh&&Bt.batching===!1||!b.isBatchedMesh&&Bt.batching===!0||b.isBatchedMesh&&Bt.batchingColor===!0&&b.colorTexture===null||b.isBatchedMesh&&Bt.batchingColor===!1&&b.colorTexture!==null||b.isInstancedMesh&&Bt.instancing===!1||!b.isInstancedMesh&&Bt.instancing===!0||b.isSkinnedMesh&&Bt.skinning===!1||!b.isSkinnedMesh&&Bt.skinning===!0||b.isInstancedMesh&&Bt.instancingColor===!0&&b.instanceColor===null||b.isInstancedMesh&&Bt.instancingColor===!1&&b.instanceColor!==null||b.isInstancedMesh&&Bt.instancingMorph===!0&&b.morphTexture===null||b.isInstancedMesh&&Bt.instancingMorph===!1&&b.morphTexture!==null||Bt.envMap!==lt||q.fog===!0&&Bt.fog!==I||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==mt.numPlanes||Bt.numIntersection!==mt.numIntersection)||Bt.vertexAlphas!==gt||Bt.vertexTangents!==St||Bt.morphTargets!==Tt||Bt.morphNormals!==$t||Bt.morphColors!==ee||Bt.toneMapping!==te||Bt.morphTargetsCount!==le)&&(kt=!0):(kt=!0,Bt.__version=q.version);let we=Bt.currentProgram;kt===!0&&(we=si(q,B,b));let nn=!1,Ye=!1,wi=!1;const Se=we.getUniforms(),gn=Bt.uniforms;if(bt.useProgram(we.program)&&(nn=!0,Ye=!0,wi=!0),q.id!==P&&(P=q.id,Ye=!0),nn||z!==C){ft.reverseDepthBuffer?(ut.copy(C.projectionMatrix),dd(ut),pd(ut),Se.setValue(L,"projectionMatrix",ut)):Se.setValue(L,"projectionMatrix",C.projectionMatrix),Se.setValue(L,"viewMatrix",C.matrixWorldInverse);const sn=Se.map.cameraPosition;sn!==void 0&&sn.setValue(L,At.setFromMatrixPosition(C.matrixWorld)),ft.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Se.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),z!==C&&(z=C,Ye=!0,wi=!0)}if(b.isSkinnedMesh){Se.setOptional(L,b,"bindMatrix"),Se.setOptional(L,b,"bindMatrixInverse");const sn=b.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Se.setValue(L,"boneTexture",sn.boneTexture,R))}b.isBatchedMesh&&(Se.setOptional(L,b,"batchingTexture"),Se.setValue(L,"batchingTexture",b._matricesTexture,R),Se.setOptional(L,b,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",b._indirectTexture,R),Se.setOptional(L,b,"batchingColorTexture"),b._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",b._colorsTexture,R));const Us=X.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0)&&jt.update(b,X,we),(Ye||Bt.receiveShadow!==b.receiveShadow)&&(Bt.receiveShadow=b.receiveShadow,Se.setValue(L,"receiveShadow",b.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(gn.envMap.value=lt,gn.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(gn.envMapIntensity.value=B.environmentIntensity),Ye&&(Se.setValue(L,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&yr(gn,wi),I&&q.fog===!0&&Mt.refreshFogUniforms(gn,I),Mt.refreshMaterialUniforms(gn,q,nt,V,m.state.transmissionRenderTarget[C.id]),co.upload(L,Ls(Bt),gn,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(co.upload(L,Ls(Bt),gn,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Se.setValue(L,"center",b.center),Se.setValue(L,"modelViewMatrix",b.modelViewMatrix),Se.setValue(L,"normalMatrix",b.normalMatrix),Se.setValue(L,"modelMatrix",b.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const sn=q.uniformsGroups;for(let Do=0,$u=sn.length;Do<$u;Do++){const sl=sn[Do];F.update(sl,we),F.bind(sl,we)}}return we}function yr(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Ds(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,B,X){Ct.get(C.texture).__webglTexture=B,Ct.get(C.depthTexture).__webglTexture=X;const q=Ct.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){const X=Ct.get(C);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,X=0){E=C,T=B,S=X;let q=!0,b=null,I=!1,N=!1;if(C){const lt=Ct.get(C);if(lt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(lt.__webglFramebuffer===void 0)R.setupRenderTarget(C);else if(lt.__hasExternalTextures)R.rebindTextures(C,Ct.get(C.texture).__webglTexture,Ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Tt=C.depthTexture;if(lt.__boundDepthTexture!==Tt){if(Tt!==null&&Ct.has(Tt)&&(C.width!==Tt.image.width||C.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(C)}}const gt=C.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(N=!0);const St=Ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(St[B])?b=St[B][X]:b=St[B],I=!0):C.samples>0&&R.useMultisampledRTT(C)===!1?b=Ct.get(C).__webglMultisampledFramebuffer:Array.isArray(St)?b=St[X]:b=St,y.copy(C.viewport),A.copy(C.scissor),k=C.scissorTest}else y.copy($).multiplyScalar(nt).floor(),A.copy(Q).multiplyScalar(nt).floor(),k=pt;if(bt.bindFramebuffer(L.FRAMEBUFFER,b)&&q&&bt.drawBuffers(C,b),bt.viewport(y),bt.scissor(A),bt.setScissorTest(k),I){const lt=Ct.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,lt.__webglTexture,X)}else if(N){const lt=Ct.get(C.texture),gt=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,lt.__webglTexture,X||0,gt)}P=-1},this.readRenderTargetPixels=function(C,B,X,q,b,I,N){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&N!==void 0&&(j=j[N]),j){bt.bindFramebuffer(L.FRAMEBUFFER,j);try{const lt=C.texture,gt=lt.format,St=lt.type;if(!ft.textureFormatReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-q&&X>=0&&X<=C.height-b&&L.readPixels(B,X,q,b,Kt.convert(gt),Kt.convert(St),I)}finally{const lt=E!==null?Ct.get(E).__webglFramebuffer:null;bt.bindFramebuffer(L.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(C,B,X,q,b,I,N){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&N!==void 0&&(j=j[N]),j){const lt=C.texture,gt=lt.format,St=lt.type;if(!ft.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-q&&X>=0&&X<=C.height-b){bt.bindFramebuffer(L.FRAMEBUFFER,j);const Tt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Tt),L.bufferData(L.PIXEL_PACK_BUFFER,I.byteLength,L.STREAM_READ),L.readPixels(B,X,q,b,Kt.convert(gt),Kt.convert(St),0);const $t=E!==null?Ct.get(E).__webglFramebuffer:null;bt.bindFramebuffer(L.FRAMEBUFFER,$t);const ee=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await fd(L,ee,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Tt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,I),L.deleteBuffer(Tt),L.deleteSync(ee),I}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,X=0){C.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);const q=Math.pow(2,-X),b=Math.floor(C.image.width*q),I=Math.floor(C.image.height*q),N=B!==null?B.x:0,j=B!==null?B.y:0;R.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,N,j,b,I),bt.unbindTexture()},this.copyTextureToTexture=function(C,B,X=null,q=null,b=0){C.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],B=arguments[2],b=arguments[3]||0,X=null);let I,N,j,lt,gt,St;X!==null?(I=X.max.x-X.min.x,N=X.max.y-X.min.y,j=X.min.x,lt=X.min.y):(I=C.image.width,N=C.image.height,j=0,lt=0),q!==null?(gt=q.x,St=q.y):(gt=0,St=0);const Tt=Kt.convert(B.format),$t=Kt.convert(B.type);R.setTexture2D(B,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const ee=L.getParameter(L.UNPACK_ROW_LENGTH),te=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ge=L.getParameter(L.UNPACK_SKIP_PIXELS),le=L.getParameter(L.UNPACK_SKIP_ROWS),Bt=L.getParameter(L.UNPACK_SKIP_IMAGES),De=C.isCompressedTexture?C.mipmaps[b]:C.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,De.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,De.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,j),L.pixelStorei(L.UNPACK_SKIP_ROWS,lt),C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,b,gt,St,I,N,Tt,$t,De.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,b,gt,St,De.width,De.height,Tt,De.data):L.texSubImage2D(L.TEXTURE_2D,b,gt,St,I,N,Tt,$t,De),L.pixelStorei(L.UNPACK_ROW_LENGTH,ee),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,te),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ge),L.pixelStorei(L.UNPACK_SKIP_ROWS,le),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Bt),b===0&&B.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),bt.unbindTexture()},this.copyTextureToTexture3D=function(C,B,X=null,q=null,b=0){C.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,C=arguments[2],B=arguments[3],b=arguments[4]||0);let I,N,j,lt,gt,St,Tt,$t,ee;const te=C.isCompressedTexture?C.mipmaps[b]:C.image;X!==null?(I=X.max.x-X.min.x,N=X.max.y-X.min.y,j=X.max.z-X.min.z,lt=X.min.x,gt=X.min.y,St=X.min.z):(I=te.width,N=te.height,j=te.depth,lt=0,gt=0,St=0),q!==null?(Tt=q.x,$t=q.y,ee=q.z):(Tt=0,$t=0,ee=0);const ge=Kt.convert(B.format),le=Kt.convert(B.type);let Bt;if(B.isData3DTexture)R.setTexture3D(B,0),Bt=L.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)R.setTexture2DArray(B,0),Bt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const De=L.getParameter(L.UNPACK_ROW_LENGTH),kt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),we=L.getParameter(L.UNPACK_SKIP_PIXELS),nn=L.getParameter(L.UNPACK_SKIP_ROWS),Ye=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,te.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,te.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,St),C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Bt,b,Tt,$t,ee,I,N,j,ge,le,te.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Bt,b,Tt,$t,ee,I,N,j,ge,te.data):L.texSubImage3D(Bt,b,Tt,$t,ee,I,N,j,ge,le,te),L.pixelStorei(L.UNPACK_ROW_LENGTH,De),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,kt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,we),L.pixelStorei(L.UNPACK_SKIP_ROWS,nn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ye),b===0&&B.generateMipmaps&&L.generateMipmap(Bt),bt.unbindTexture()},this.initRenderTarget=function(C){Ct.get(C).__webglFramebuffer===void 0&&R.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,bt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Hc?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===To?"display-p3":"srgb"}}class mc extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Eg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new U;class bo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new bo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Au extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rs;const ks=new U,os=new U,as=new U,cs=new ot,Hs=new ot,Cu=new pe,Gr=new U,Vs=new U,Wr=new U,nh=new ot,ha=new ot,ih=new ot;class sh extends Fe{constructor(t=new Au){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Eg(e,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new bo(n,3,0,!1)),rs.setAttribute("uv",new bo(n,2,3,!1))}this.geometry=rs,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Cu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-as.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Xr(Gr.set(-.5,-.5,0),as,o,os,s,r),Xr(Vs.set(.5,-.5,0),as,o,os,s,r),Xr(Wr.set(.5,.5,0),as,o,os,s,r),nh.set(0,0),ha.set(1,0),ih.set(1,1);let a=t.ray.intersectTriangle(Gr,Vs,Wr,!1,ks);if(a===null&&(Xr(Vs.set(-.5,.5,0),as,o,os,s,r),ha.set(0,1),a=t.ray.intersectTriangle(Gr,Wr,Vs,!1,ks),a===null))return;const c=t.ray.origin.distanceTo(ks);c<t.near||c>t.far||e.push({distance:c,point:ks.clone(),uv:dn.getInterpolation(ks,Gr,Vs,Wr,nh,ha,ih,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Xr(i,t,e,n,s,r){cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Hs.x=r*cs.x-s*cs.y,Hs.y=s*cs.x+r*cs.y):Hs.copy(cs),i.copy(t),i.x+=Hs.x,i.y+=Hs.y,i.applyMatrix4(Cu)}class Tg extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=on,h=on,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rh extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new pe,oh=new pe,qr=[],ah=new bi,Ag=new pe,Gs=new qt,Ws=new pr;class ch extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ag)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),ah.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Ws.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),oh.multiplyMatrices(n,ls),Gs.matrixWorld=oh,Gs.raycast(t,qr);for(let o=0,a=qr.length;o<a;o++){const c=qr[o];c.instanceId=r,c.object=this,e.push(c)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tg(new Float32Array(s*this.count),s,this.count,zc,Nn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class gs extends Ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],r=[],o=[],a=new U,c=new pe;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ze(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class qc extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cg extends qc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Yc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Yr=new U,ua=new Yc,fa=new Yc,da=new Yc;class Ru extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),l=Yr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ua.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),fa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),da.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ua.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),fa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),da.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ua.calc(c),fa.calc(c),da.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Rg(i,t){const e=1-i;return e*e*t}function Pg(i,t){return 2*(1-i)*i*t}function Lg(i,t){return i*i*t}function tr(i,t,e,n){return Rg(i,t)+Pg(i,e)+Lg(i,n)}function Ig(i,t){const e=1-i;return e*e*e*t}function Dg(i,t){const e=1-i;return 3*e*e*i*t}function Ug(i,t){return 3*(1-i)*i*i*t}function Ng(i,t){return i*i*i*t}function er(i,t,e,n,s){return Ig(i,t)+Dg(i,e)+Ug(i,n)+Ng(i,s)}class Pu extends Bn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zg extends Bn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y),er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lu extends Bn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fg extends Bn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Iu extends Bn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Og extends Bn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y),tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Du extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(lh(a,c.x,l.x,h.x,u.x),lh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var gc=Object.freeze({__proto__:null,ArcCurve:Cg,CatmullRomCurve3:Ru,CubicBezierCurve:Pu,CubicBezierCurve3:zg,EllipseCurve:qc,LineCurve:Lu,LineCurve3:Fg,QuadraticBezierCurve:Iu,QuadraticBezierCurve3:Og,SplineCurve:Du});class Bg extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new gc[s.type]().fromJSON(s))}return this}}class hh extends Bg{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Lu(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Iu(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Pu(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Du(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new qc(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Co extends me{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new U,f=new ot,d=new U,g=new U,_=new U;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=e;v++){const x=n+v*h*s,M=Math.sin(x),T=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);const E=c[3*S+0]*M,P=c[3*S+1],z=c[3*S+0]*T;l.push(E,P,z)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const M=x+v*t.length,T=M,S=M+t.length,E=M+t.length+1,P=M+1;r.push(T,S,P),r.push(E,P,S)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.points,t.segments,t.phiStart,t.phiLength)}}class jc extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ro extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function v(){const M=new U,T=new U;let S=0;const E=(e-t)/n;for(let P=0;P<=r;P++){const z=[],y=P/r,A=y*(e-t)+t;for(let k=0;k<=s;k++){const G=k/s,Y=G*c+a,tt=Math.sin(Y),V=Math.cos(Y);T.x=A*tt,T.y=-y*n+m,T.z=A*V,u.push(T.x,T.y,T.z),M.set(tt,E,V).normalize(),f.push(M.x,M.y,M.z),d.push(G,1-y),z.push(g++)}_.push(z)}for(let P=0;P<s;P++)for(let z=0;z<r;z++){const y=_[z][P],A=_[z+1][P],k=_[z+1][P+1],G=_[z][P+1];t>0&&(h.push(y,A,G),S+=3),e>0&&(h.push(A,k,G),S+=3)}l.addGroup(p,S,0),p+=S}function x(M){const T=g,S=new ot,E=new U;let P=0;const z=M===!0?t:e,y=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const A=g;for(let k=0;k<=s;k++){const Y=k/s*c+a,tt=Math.cos(Y),V=Math.sin(Y);E.x=z*V,E.y=m*y,E.z=z*tt,u.push(E.x,E.y,E.z),f.push(0,y,0),S.x=tt*.5+.5,S.y=V*.5*y+.5,d.push(S.x,S.y),g++}for(let k=0;k<s;k++){const G=T+k,Y=A+k;M===!0?h.push(Y,Y+1,G):h.push(Y+1,Y,G),P+=3}l.addGroup(p,P,M===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zc extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new U,M=new U,T=new U;for(let S=0;S<e.length;S+=3)d(e[S+0],x),d(e[S+1],M),d(e[S+2],T),c(x,M,T,v)}function c(v,x,M,T){const S=T+1,E=[];for(let P=0;P<=S;P++){E[P]=[];const z=v.clone().lerp(M,P/S),y=x.clone().lerp(M,P/S),A=S-P;for(let k=0;k<=A;k++)k===0&&P===S?E[P][k]=z:E[P][k]=z.clone().lerp(y,k/A)}for(let P=0;P<S;P++)for(let z=0;z<2*(S-P)-1;z++){const y=Math.floor(z/2);z%2===0?(f(E[P][y+1]),f(E[P+1][y]),f(E[P][y])):(f(E[P][y+1]),f(E[P+1][y+1]),f(E[P+1][y]))}}function l(v){const x=new U;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const v=new U;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const M=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(M,1-T)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const x=o[v+0],M=o[v+2],T=o[v+4],S=Math.max(x,M,T),E=Math.min(x,M,T);S>.9&&E<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){const M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const v=new U,x=new U,M=new U,T=new U,S=new ot,E=new ot,P=new ot;for(let z=0,y=0;z<r.length;z+=9,y+=6){v.set(r[z+0],r[z+1],r[z+2]),x.set(r[z+3],r[z+4],r[z+5]),M.set(r[z+6],r[z+7],r[z+8]),S.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),T.copy(v).add(x).add(M).divideScalar(3);const A=m(T);_(S,y+0,v,A),_(E,y+2,x,A),_(P,y+4,M,A)}}function _(v,x,M,T){T<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.vertices,t.indices,t.radius,t.details)}}class vi extends hh{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new hh().fromJSON(s))}return this}}const kg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Uu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=Xg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return ar(r,o,e,a,c,d,0),o}};function Uu(i,t,e,n,s){let r,o;if(s===n_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=uh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=uh(r,i[r],i[r+1],o);return o&&Po(o,o.next)&&(lr(o),o=o.next),o}function Vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Po(e,e.next)||Ee(e.prev,e,e.next)===0)){if(lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Kg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Vg(i,n,s,r):Hg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),lr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Gg(Vi(i),t,e),ar(i,t,e,n,s,r,2)):o===2&&Wg(i,t,e,n,s,r):ar(Vi(i),t,e,n,s,r,1);break}}}function Hg(i){const t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&fs(s,a,r,c,o,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vg(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=_c(d,g,t,e,n),v=_c(_,m,t,e,n);let x=i.prevZ,M=i.nextZ;for(;x&&x.z>=p&&M&&M.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&fs(a,h,c,u,l,f,x.x,x.y)&&Ee(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&fs(a,h,c,u,l,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&fs(a,h,c,u,l,f,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&fs(a,h,c,u,l,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Gg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Po(s,r)&&Nu(s,n,n.next,r)&&cr(s,r)&&cr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),lr(n),lr(n.next),n=i=r),n=n.next}while(n!==i);return Vi(n)}function Wg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qg(o,a)){let c=zu(o,a);o=Vi(o,o.next),c=Vi(c,c.next),ar(o,t,e,n,s,r,0),ar(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xg(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Uu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push($g(l));for(s.sort(qg),r=0;r<s.length;r++)e=Yg(s[r],e);return e}function qg(i,t){return i.x-t.x}function Yg(i,t){const e=jg(i,t);if(!e)return t;const n=zu(e,i);return Vi(n,n.next),Vi(e,e.next)}function jg(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&fs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),cr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Zg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Zg(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function Kg(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!t_(i,t)&&(cr(i,t)&&cr(t,i)&&e_(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Po(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Po(i,t){return i.x===t.x&&i.y===t.y}function Nu(i,t,e,n){const s=Zr(Ee(i,t,e)),r=Zr(Ee(i,t,n)),o=Zr(Ee(e,n,i)),a=Zr(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&jr(i,e,t)||r===0&&jr(i,n,t)||o===0&&jr(e,i,n)||a===0&&jr(e,t,n))}function jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zr(i){return i>0?1:i<0?-1:0}function t_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function e_(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zu(i,t){const e=new xc(i.i,i.x,i.y),n=new xc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uh(i,t,e,n){const s=new xc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function n_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class $n{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return $n.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];fh(t),dh(n,t);let o=t.length;e.forEach(fh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,dh(n,e[c]);const a=kg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function fh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Gi extends me{constructor(t=new vi([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:i_;let x,M=!1,T,S,E,P;p&&(x=p.getSpacedPoints(h),M=!0,f=!1,T=p.computeFrenetFrames(h,!1),S=new U,E=new U,P=new U),f||(m=0,d=0,g=0,_=0);const z=a.extractPoints(l);let y=z.shape;const A=z.holes;if(!$n.isClockWise(y)){y=y.reverse();for(let rt=0,L=A.length;rt<L;rt++){const yt=A[rt];$n.isClockWise(yt)&&(A[rt]=yt.reverse())}}const G=$n.triangulateShape(y,A),Y=y;for(let rt=0,L=A.length;rt<L;rt++){const yt=A[rt];y=y.concat(yt)}function tt(rt,L,yt){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(L,yt)}const V=y.length,nt=G.length;function Z(rt,L,yt){let vt,ft,bt;const Vt=rt.x-L.x,Ct=rt.y-L.y,R=yt.x-rt.x,w=yt.y-rt.y,H=Vt*Vt+Ct*Ct,it=Vt*w-Ct*R;if(Math.abs(it)>Number.EPSILON){const ct=Math.sqrt(H),st=Math.sqrt(R*R+w*w),zt=L.x-Ct/ct,Mt=L.y+Vt/ct,It=yt.x-w/st,oe=yt.y+R/st,mt=((It-zt)*w-(oe-Mt)*R)/(Vt*w-Ct*R);vt=zt+Vt*mt-rt.x,ft=Mt+Ct*mt-rt.y;const Dt=vt*vt+ft*ft;if(Dt<=2)return new ot(vt,ft);bt=Math.sqrt(Dt/2)}else{let ct=!1;Vt>Number.EPSILON?R>Number.EPSILON&&(ct=!0):Vt<-Number.EPSILON?R<-Number.EPSILON&&(ct=!0):Math.sign(Ct)===Math.sign(w)&&(ct=!0),ct?(vt=-Ct,ft=Vt,bt=Math.sqrt(H)):(vt=Vt,ft=Ct,bt=Math.sqrt(H/2))}return new ot(vt/bt,ft/bt)}const _t=[];for(let rt=0,L=Y.length,yt=L-1,vt=rt+1;rt<L;rt++,yt++,vt++)yt===L&&(yt=0),vt===L&&(vt=0),_t[rt]=Z(Y[rt],Y[yt],Y[vt]);const $=[];let Q,pt=_t.concat();for(let rt=0,L=A.length;rt<L;rt++){const yt=A[rt];Q=[];for(let vt=0,ft=yt.length,bt=ft-1,Vt=vt+1;vt<ft;vt++,bt++,Vt++)bt===ft&&(bt=0),Vt===ft&&(Vt=0),Q[vt]=Z(yt[vt],yt[bt],yt[Vt]);$.push(Q),pt=pt.concat(Q)}for(let rt=0;rt<m;rt++){const L=rt/m,yt=d*Math.cos(L*Math.PI/2),vt=g*Math.sin(L*Math.PI/2)+_;for(let ft=0,bt=Y.length;ft<bt;ft++){const Vt=tt(Y[ft],_t[ft],vt);dt(Vt.x,Vt.y,-yt)}for(let ft=0,bt=A.length;ft<bt;ft++){const Vt=A[ft];Q=$[ft];for(let Ct=0,R=Vt.length;Ct<R;Ct++){const w=tt(Vt[Ct],Q[Ct],vt);dt(w.x,w.y,-yt)}}}const xt=g+_;for(let rt=0;rt<V;rt++){const L=f?tt(y[rt],pt[rt],xt):y[rt];M?(E.copy(T.normals[0]).multiplyScalar(L.x),S.copy(T.binormals[0]).multiplyScalar(L.y),P.copy(x[0]).add(E).add(S),dt(P.x,P.y,P.z)):dt(L.x,L.y,0)}for(let rt=1;rt<=h;rt++)for(let L=0;L<V;L++){const yt=f?tt(y[L],pt[L],xt):y[L];M?(E.copy(T.normals[rt]).multiplyScalar(yt.x),S.copy(T.binormals[rt]).multiplyScalar(yt.y),P.copy(x[rt]).add(E).add(S),dt(P.x,P.y,P.z)):dt(yt.x,yt.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){const L=rt/m,yt=d*Math.cos(L*Math.PI/2),vt=g*Math.sin(L*Math.PI/2)+_;for(let ft=0,bt=Y.length;ft<bt;ft++){const Vt=tt(Y[ft],_t[ft],vt);dt(Vt.x,Vt.y,u+yt)}for(let ft=0,bt=A.length;ft<bt;ft++){const Vt=A[ft];Q=$[ft];for(let Ct=0,R=Vt.length;Ct<R;Ct++){const w=tt(Vt[Ct],Q[Ct],vt);M?dt(w.x,w.y+x[h-1].y,x[h-1].x+yt):dt(w.x,w.y,u+yt)}}}W(),et();function W(){const rt=s.length/3;if(f){let L=0,yt=V*L;for(let vt=0;vt<nt;vt++){const ft=G[vt];At(ft[2]+yt,ft[1]+yt,ft[0]+yt)}L=h+m*2,yt=V*L;for(let vt=0;vt<nt;vt++){const ft=G[vt];At(ft[0]+yt,ft[1]+yt,ft[2]+yt)}}else{for(let L=0;L<nt;L++){const yt=G[L];At(yt[2],yt[1],yt[0])}for(let L=0;L<nt;L++){const yt=G[L];At(yt[0]+V*h,yt[1]+V*h,yt[2]+V*h)}}n.addGroup(rt,s.length/3-rt,0)}function et(){const rt=s.length/3;let L=0;ut(Y,L),L+=Y.length;for(let yt=0,vt=A.length;yt<vt;yt++){const ft=A[yt];ut(ft,L),L+=ft.length}n.addGroup(rt,s.length/3-rt,1)}function ut(rt,L){let yt=rt.length;for(;--yt>=0;){const vt=yt;let ft=yt-1;ft<0&&(ft=rt.length-1);for(let bt=0,Vt=h+m*2;bt<Vt;bt++){const Ct=V*bt,R=V*(bt+1),w=L+vt+Ct,H=L+ft+Ct,it=L+ft+R,ct=L+vt+R;Nt(w,H,it,ct)}}}function dt(rt,L,yt){c.push(rt),c.push(L),c.push(yt)}function At(rt,L,yt){Gt(rt),Gt(L),Gt(yt);const vt=s.length/3,ft=v.generateTopUV(n,s,vt-3,vt-2,vt-1);Jt(ft[0]),Jt(ft[1]),Jt(ft[2])}function Nt(rt,L,yt,vt){Gt(rt),Gt(L),Gt(vt),Gt(L),Gt(yt),Gt(vt);const ft=s.length/3,bt=v.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Jt(bt[0]),Jt(bt[1]),Jt(bt[3]),Jt(bt[1]),Jt(bt[2]),Jt(bt[3])}function Gt(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function Jt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return s_(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gc[s.type]().fromJSON(s)),new Gi(n,t.options)}}const i_={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(f,1-g),new ot(_,1-p)]:[new ot(a,1-c),new ot(h,1-u),new ot(d,1-g),new ot(m,1-p)]}};function s_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Lo extends Zc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lo(t.radius,t.detail)}}class Es extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new U,g=new ot;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const v=p+m,x=v,M=v+n+1,T=v+n+2,S=v+1;a.push(x,M,S),a.push(M,T,S)}}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Kc extends me{constructor(t=new vi([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;$n.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];$n.isClockWise(v)===!0&&(g[m]=v.reverse())}const _=$n.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=_.length;m<p;m++){const v=_[m],x=v[0]+u,M=v[1]+u,T=v[2]+u;n.push(x,M,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return r_(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Kc(n,t.curveSegments)}}function r_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Jc extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new U,f=new U,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){const S=T/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(S+M,1-x),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const x=h[p][v+1],M=h[p][v],T=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&d.push(x,M,S),(p!==n-1||c<Math.PI)&&d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hr extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class o_ extends Si{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Re extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class a_ extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $c extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fu extends $c{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pa=new pe,ph=new U,mh=new U;class Ou{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(ph),mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mh),e.updateMatrixWorld(),pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const gh=new pe,Xs=new U,ma=new U;class c_ extends Ou{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),ma.copy(n.position),ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ma),n.updateMatrixWorld(),s.makeTranslation(-Xs.x,-Xs.y,-Xs.z),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh)}}class _h extends $c{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new c_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class l_ extends Ou{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bu extends $c{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new l_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const xh=new pe;class h_{constructor(t,e,n=0,s=1/0){this.ray=new pu(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(t,e=!0,n=[]){return vc(t,this,n,e),n.sort(vh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vc(t[s],this,n,e);return n.sort(vh),n}}function vh(i,t){return i.distance-t.distance}function vc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)vc(r[o],t,e,!0)}}const Mh=new ot;class ku{constructor(t=new ot(1/0,1/0),e=new ot(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yh=new U,Kr=new U;class u_{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){yh.subVectors(t,this.start),Kr.subVectors(this.end,this.start);const n=Kr.dot(Kr);let r=Kr.dot(yh)/n;return e&&(r=ze(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);const lo=0,f_=1,d_=new U,bh=new u_,ga=new jn,Sh=new U,Jr=new dn;class p_{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new wh,this.unassigned=new wh,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new m_(t[e]));this.compute()}return this}setFromObject(t){const e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){const s=n.geometry;if(s!==void 0){const r=s.attributes.position;if(r!==void 0)for(let o=0,a=r.count;o<a;o++){const c=new U;c.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(c)}}}),this.setFromPoints(e)}containsPoint(t){const e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){const n=this.faces;let s=-1/0,r=1/0;for(let o=0,a=n.length;o<a;o++){const c=n[o],l=c.distanceToPoint(t.origin),h=c.normal.dot(t.direction);if(l>0&&h>=0)return null;const u=h!==0?-l/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,d_)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}removeAllVerticesFromFace(t){if(t.outside!==null){const e=t.outside;let n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}deleteFaceVertices(t,e){const n=this.removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{const r=s.next;e.distanceToPoint(s.point)>this.tolerance?this.addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{const n=e.next;let s=this.tolerance,r=null;for(let o=0;o<t.length;o++){const a=t[o];if(a.mark===lo){const c=a.distanceToPoint(e.point);if(c>s&&(s=c,r=a),s>1e3*this.tolerance)break}}r!==null&&this.addVertexToFace(e,r),e=n}while(e!==null)}return this}computeExtremes(){const t=new U,e=new U,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){const a=this.vertices[r],c=a.point;for(let l=0;l<3;l++)c.getComponent(l)<t.getComponent(l)&&(t.setComponent(l,c.getComponent(l)),n[l]=a);for(let l=0;l<3;l++)c.getComponent(l)>e.getComponent(l)&&(e.setComponent(l,c.getComponent(l)),s[l]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}computeInitialHull(){const t=this.vertices,e=this.computeExtremes(),n=e.min,s=e.max;let r=0,o=0;for(let f=0;f<3;f++){const d=s[f].point.getComponent(f)-n[f].point.getComponent(f);d>r&&(r=d,o=f)}const a=n[o],c=s[o];let l,h;r=0,bh.set(a.point,c.point);for(let f=0,d=this.vertices.length;f<d;f++){const g=t[f];if(g!==a&&g!==c){bh.closestPointToPoint(g.point,!0,Sh);const _=Sh.distanceToSquared(g.point);_>r&&(r=_,l=g)}}r=-1,ga.setFromCoplanarPoints(a.point,c.point,l.point);for(let f=0,d=this.vertices.length;f<d;f++){const g=t[f];if(g!==a&&g!==c&&g!==l){const _=Math.abs(ga.distanceToPoint(g.point));_>r&&(r=_,h=g)}}const u=[];if(ga.distanceToPoint(h.point)<0){u.push(En.create(a,c,l),En.create(h,c,a),En.create(h,l,c),En.create(h,a,l));for(let f=0;f<3;f++){const d=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge(d)),u[f+1].getEdge(1).setTwin(u[d+1].getEdge(0))}}else{u.push(En.create(a,l,c),En.create(h,a,c),En.create(h,c,l),En.create(h,l,a));for(let f=0;f<3;f++){const d=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge((3-f)%3)),u[f+1].getEdge(0).setTwin(u[d+1].getEdge(1))}}for(let f=0;f<4;f++)this.faces.push(u[f]);for(let f=0,d=t.length;f<d;f++){const g=t[f];if(g!==a&&g!==c&&g!==l&&g!==h){r=this.tolerance;let _=null;for(let m=0;m<4;m++){const p=this.faces[m].distanceToPoint(g.point);p>r&&(r=p,_=this.faces[m])}_!==null&&this.addVertexToFace(g,_)}}return this}reindexFaces(){const t=[];for(let e=0;e<this.faces.length;e++){const n=this.faces[e];n.mark===lo&&t.push(n)}return this.faces=t,this}nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0;const n=this.assigned.first().face;let s=n.outside;do{const r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}computeHorizon(t,e,n,s){this.deleteFaceVertices(n),n.mark=f_;let r;e===null?r=e=n.getEdge(0):r=e.next;do{const o=r.twin,a=o.face;a.mark===lo&&(a.distanceToPoint(t)>this.tolerance?this.computeHorizon(t,o,a,s):s.push(r)),r=r.next}while(r!==e);return this}addAdjoiningFace(t,e){const n=En.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){const o=e[r],a=this.addAdjoiningFace(t,o);n===null?n=a:a.next.setTwin(s),this.newFaces.push(a.face),s=a}return n.next.setTwin(s),this}addVertexToHull(t){const e=[];return this.unassigned.clear(),this.removeVertexFromFace(t,t.face),this.computeHorizon(t.point,null,t.face,e),this.addNewFaces(t,e),this.resolveUnassignedPoints(this.newFaces),this}cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}compute(){let t;for(this.computeInitialHull();(t=this.nextVertexToAdd())!==void 0;)this.addVertexToHull(t);return this.reindexFaces(),this.cleanup(),this}}class En{constructor(){this.normal=new U,this.midpoint=new U,this.area=0,this.constant=0,this.outside=null,this.mark=lo,this.edge=null}static create(t,e,n){const s=new En,r=new _a(t,s),o=new _a(e,s),a=new _a(n,s);return r.next=a.prev=o,o.next=r.prev=a,a.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){const t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return Jr.set(t.point,e.point,n.point),Jr.getNormal(this.normal),Jr.getMidpoint(this.midpoint),this.area=Jr.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}}class _a{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}}class m_{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}}class wh{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}}class So extends me{constructor(t=[]){super();const e=[],n=[],r=new p_().setFromPoints(t).faces;for(let o=0;o<r.length;o++){const a=r[o];let c=a.edge;do{const l=c.head().point;e.push(l.x,l.y,l.z),n.push(a.normal.x,a.normal.y,a.normal.z),c=c.next}while(c!==a.edge)}this.setAttribute("position",new Yt(e,3)),this.setAttribute("normal",new Yt(n,3))}}function g_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new me;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Eh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=Eh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Eh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new en(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function __(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,x=a.length;v<x;v++){const M=a[v],T=i.attributes[M];c[M]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const S=i.morphAttributes[M];S&&(l[M]||(l[M]=[]),S.forEach((E,P)=>{const z=new E.array.constructor(E.count*E.itemSize);l[M][P]=new E.constructor(z,E.itemSize,E.normalized)}))}const d=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=d*_;for(let v=0;v<r;v++){const x=n?n.getX(v):v;let M="";for(let T=0,S=a.length;T<S;T++){const E=a[T],P=i.getAttribute(E),z=P.itemSize;for(let y=0;y<z;y++)M+=`${~~(P[u[y]](x)*_+m)},`}if(M in e)h.push(e[M]);else{for(let T=0,S=a.length;T<S;T++){const E=a[T],P=i.getAttribute(E),z=i.morphAttributes[E],y=P.itemSize,A=c[E],k=l[E];for(let G=0;G<y;G++){const Y=u[G],tt=f[G];if(A[tt](o,P[Y](x)),z)for(let V=0,nt=z.length;V<nt;V++)k[V][tt](o,z[V][Y](x))}}e[M]=o,h.push(o),o++}}const p=i.clone();for(const v in i.attributes){const x=c[v];if(p.setAttribute(v,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),v in l)for(let M=0;M<l[v].length;M++){const T=l[v][M];p.morphAttributes[v][M]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(h),p}const xa=new Map,va=new Map;function x_(i){return xa.has(i)||xa.set(i,new Re({color:i,flatShading:!1,roughness:.96})),xa.get(i)}function Fn(i,t,e,n,s,r,o,a,c,l){va.has(i)||va.set(i,t());const h=new qt(va.get(i),x_(e));return h.position.set(n,s,r),h.scale.set(o,a,c),l.add(h),h}const D=(i,t,e,n,s,r,o,a)=>Fn("box",()=>new Cs,t,e,n,s,r,o,a,i),J=(i,t,e,n,s,r,o,a)=>Fn("rock",()=>new Lo(1,2),t,e,n,s,r,o,a,i);function Ne(i,t,e,n,s,r,o,a,c=!1){const l=Fn(c?"soft-verge-block":"fractured-stone",()=>{const u=[[-.85,-.68,-.52],[.45,-.82,-.76],[.9,-.51,.32],[.32,-.75,.9],[-.72,-.71,.7],[-1,.13,.35],[-.74,.72,-.6],[.46,.93,-.53],[.96,.18,-.39],[.76,.57,.61],[-.18,.65,.89]].map(([v,x,M])=>new U(v,x,M));if(!c)return new So(u);const f=[];for(const v of[-1,0,1])for(const x of[-1,0,1])for(const M of[-1,0,1])(v||x||M)&&f.push(new U(v,x,M).normalize().multiplyScalar(.12));const d=new So(u.flatMap(v=>f.map(x=>v.clone().multiplyScalar(.88).add(x)))),g=d.getAttribute("normal"),_=d.getAttribute("position"),m=new U,p=new U;for(let v=0;v<g.count;v++)p.fromBufferAttribute(_,v).normalize(),m.fromBufferAttribute(g,v).lerp(p,.25).normalize(),g.setXYZ(v,m.x,m.y,m.z);return d},t,e,n,s,r,o,a,i);return l.rotation.y=Math.sin(e*13+s*7)*Math.PI,l}const O=(i,t,e,n,s,r,o,a,c=8)=>Fn("c"+[r,o,a,c],()=>new Ro(r,o,a,c>=8?Math.max(c,24):c),t,e,n,s,1,1,1,i);function wt(i,t,e,n,s){const r=new U(...n).sub(new U(...e)),o=D(i,t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,r.length(),s);return o.quaternion.setFromUnitVectors(new U(0,1,0),r.normalize()),o}function v_(i,t,e,n,s="#c3653a"){O(i,"#815737",t,e+.68,n,.045,.06,1.36),J(i,"#f5c970",t,e+1.39,n,.09,.12,.09);const r=D(i,s,t+.32,e+1.12,n,.62,.34,.046);r.rotation.z=-.12,D(i,"#ffe8a5",t+.16,e+1.13,n+.028,.07,.22,.015)}function _s(i,t,e,n,s){const r=new Lt;r.position.set(t,0,e),r.scale.setScalar(n),r.rotation.y=s*8,i.add(r),O(r,"#74533c",0,.4,0,.14,.19,.8,5);const o=s>.6?["#356a54","#50875e","#78a064"]:s>.27?["#245b4b","#39775a","#569065"]:["#225645","#346d51","#4a855e"];for(let a=0;a<3;a++){const c=1.03-a*.23,l=Fn("fir-branches",()=>{const h=[[.02,-.48],[.7,-.46],[.95,-.38],[1,-.29],[.86,-.14],[.62,.12],[.35,.4],[.16,.6],[.015,.74]],u=new Co(h.map(([d,g])=>new ot(d,g)),32),f=u.attributes.position;for(let d=0;d<f.count;d++){const g=f.getX(d),_=f.getY(d),m=f.getZ(d),p=Math.atan2(m,g),v=Math.cos(7*p+_)*Math.hypot(g,m);f.setXYZ(d,g*(1+.08*v),_-.12*v,m*(1+.08*v))}return u.computeVertexNormals(),u},o[a],0,1.04+a*.53,0,c,1.15-a*.07,c,r);l.rotation.y=a*.42}}function Th(i,t=1,e){const n=new Lt,s="#d6c5a1",r="#a38c69",o="#885c3d",a="#b27b48";if(O(n,r,0,.12,0,.95,1,.24,8),t>=2)for(let c=0;c<8;c++){const l=c*Math.PI/4;D(n,c%2?r:s,.8*Math.sin(l),.32,.8*Math.cos(l),.62,.32,.27).rotation.y=l}if(i==="arrow"){for(const c of[-.46,.46]){for(const l of[-.46,.46]){const h=O(n,o,c,.89,l,.115,.16,1.43,7);h.rotation.z=c*.15}wt(n,a,[c,.47,-.48],[c,1.38,.48],.13)}wt(n,a,[-.5,.49,.48],[.5,1.4,.48],.14);for(let c=-2;c<=2;c++)D(n,c%2?"#ba8853":a,c*.29,1.53,0,.28,.19,1.43);for(const c of[-.64,.64])D(n,o,c,1.8,0,.13,.32,1.44),D(n,"#53755a",c,2,0,.19,.1,1.48);for(const c of t>1?[-.31,.31]:[0]){O(n,"#476b49",c,1.94,0,.17,.26,.55,7),J(n,"#375941",c,2.31,-.02,.24,.28,.24),J(n,"#e2b484",c,2.28,.15,.16,.15,.13);const l=[[c+.25,1.85,.17],[c+.26,2.14,.38],[c+.25,2.47,.17]];wt(n,"#d4a863",l[0],l[1],.075),wt(n,"#d4a863",l[1],l[2],.075),wt(n,"#f0dbab",l[0],l[2],.027)}if(t>=3){for(const c of[-.72,.72])O(n,o,c,2.15,-.55,.075,.1,1.38,7);if(e!==1){for(const c of[-1,1]){const l=D(n,e===0?"#386954":"#808454",0,2.86,-.32+c*.32,1.88,.15,.83);l.rotation.x=c*.46}if(e===0){for(const c of[-.82,.82])J(n,"#70945d",c,2.75,-.22,.5,.43,.6);J(n,"#89a569",0,3.13,-.53,.88,.34,.61)}}else{D(n,o,0,2.6,-.28,.44,.45,.68),D(n,"#94704e",0,2.92,.12,.25,.23,1.55);for(const c of[-1,1])wt(n,"#cdac73",[0,2.96,.42],[c*.95,2.96,-.07],.15),wt(n,"#554a3f",[c*.95,2.96,-.07],[0,2.96,-.52],.035)}}}if(i==="barracks"){const c="#495962",l=e===1?"#877968":"#ad9e82",h=e===1?"#ac9781":"#cbbda0",u=.99+t*.16;D(n,"#ac916a",0,.245,0,1.64,.12,1.59);for(let g=0;g<4;g++)D(n,g%2?a:o,0,.32,.37+g*.18,.72,.09,.165);for(const g of[-1,1]){const _=g*.77;if(t===1){for(let p=0;p<5;p++){const v=-.64+p*.27,x=1.03+p%2*.09;O(n,p%2?o:a,_,x/2+.12,v,.14,.155,x-.19,7),O(n,"#c09460",_,x+.1,v,0,.14,.18,7)}D(n,o,_-g*.11,.72,-.11,.12,.12,1.47)}else{D(n,l,_,.71,-.12,.29,.95,1.56),D(n,h,_,1.18,-.12,.36,.13,1.6);for(const p of[-.75,-.29,.16])D(n,h,_,1.35,p,.31,.29,.25)}const m=u+(t===3?.47:.1);if(D(n,t===1?o:l,g*.59,(m+.24)/2,.55,.41,m-.24,.56),D(n,t===1?a:h,g*.59,m,.55,.52,.17,.66),t>=2){D(n,c,g*.59,m-.3,.841,.065,.25,.028);for(const p of[-.19,.19])D(n,h,g*.59,m+.15,.55+p,.46,.22,.2)}}if(D(n,t===1?a:c,0,u,.55,1.26,.24,.36),t>=2)for(const g of[-.3,-.15,0,.15,.3])D(n,c,g,u-.17,.56,.042,.32,.05),O(n,c,g,u-.36,.56,.037,0,.09,4);const f=O(n,"#c6a265",0,u+.04,.77,.22,.22,.065,5);f.rotation.x=Math.PI/2;const d=O(n,e===1?"#7e493a":"#426a77",0,u+.04,.81,.166,.166,.04,5);if(d.rotation.x=Math.PI/2,D(n,l,0,.64,-.71,1.47,.79,.3),e===1){D(n,"#645c54",0,.96,-.43,.98,1.33,.69),D(n,"#413d38",0,.87,-.075,.58,.52,.05),D(n,"#e39449",0,.74,-.035,.4,.21,.04),O(n,"#795f51",.22,1.94,-.54,.21,.33,.9,6),O(n,c,.22,2.43,-.54,.29,.26,.15,6),O(n,"#383939",.22,2.51,-.54,.16,.16,.024,6);for(const g of[-.61,.61])wt(n,o,[g*.69,1.39,.56],[g,2.14,.53],.1),D(n,c,g,2.19,.53,.41,.25,.26).rotation.z=-g*.31}else{const g=e===0?5:t===1?2:3;D(n,o,0,1.08,-.61,1.39,.15,.17);for(let _=0;_<g;_++){const m=_-(g-1)/2,p=m*.245,v=e===0?2.64-.13*Math.abs(m):1.59+.13*t,x=p+m*.085;wt(n,a,[p,.36,-.52],[x,v,-.55],.071),O(n,e===0?"#c6d5cb":"#abb7b2",x,v+.12,-.55,0,.091,.29,4)}if(e===0)for(const _ of[-.37,.37]){const m=O(n,"#578b87",_,1.32,-.35,.25,.25,.11,5);m.rotation.x=Math.PI/2}}}if(i==="mage"){O(n,"#80768b",0,.9,0,.47,.82,1.34,7);for(let l=0;l<3;l++){const h=l*Math.PI*2/3,u=Math.cos(h),f=Math.sin(h);wt(n,"#ada0ae",[u*.78,.31,f*.78],[u*.52,1.42,f*.52],.23)}O(n,"#51465f",0,1.58,0,.81,.55,.25,7),O(n,"#c2a261",0,1.73,0,.8,.79,.09,7);const c=Fn("astrolabe",()=>new hr(.7,.068,8,32),"#d6b46d",0,2.28,0,1,1,1,n);if(c.rotation.set(.62,.48,-.34),O(n,"#a878be",0,2.14,0,.39,.035,.59,5),O(n,"#ddbbef",0,2.72,0,.015,.39,.57,5),J(n,"#efca84",0,1.09,.6,.11,.19,.085),t>=2)for(const l of[-.63,.63])O(n,"#686473",l,.83,.27,.21,.34,1.2,6),O(n,"#b99ccb",l,1.65,.27,0,.24,.54,5);if(t>=3){const l=c.clone();if(l.rotation.set(-.62,-.48,.42),n.add(l),e!==void 0){const h=e===0;for(const u of[-.75,.75])if(O(n,h?"#6facc2":"#8570a7",u,1.92,-.18,.29,.13,1.22,5),h)O(n,"#c2edf0",u,2.93,-.18,0,.29,.85,5);else{J(n,"#eec786",u,2.78,-.18,.38,.39,.38);const f=c.clone();f.position.set(u,2.78,-.18),f.scale.setScalar(.66),n.add(f)}}}}if(i==="cannon"){const c=e===0,l=e===1,h=[.31,.5,.69][t-1];O(n,"#82745e",0,h/2,0,1.02,1.12,h,8);for(let _=-2;_<=2;_++)D(n,_%2?o:a,_*.34,h,0,.33,.14,1.76-Math.abs(_)*.19);const u=new Lt;u.position.y=h+.07,u.rotation.y=-.72,n.add(u);const f=c?.53:.4,d=l||c?.68:.49;for(const _ of[-1,1]){const m=_*d;wt(u,o,[m,f+.23,.18],[m*.53,.12,-.92],.25);const p=D(u,t===3?"#83513c":a,m,f+.11,0,.22,.48,.92);p.rotation.x=-.12;const v=new Lt;v.position.set(m+_*.13,f,.04),v.rotation.y=Math.PI/2,u.add(v),Fn("gun-wheel",()=>new hr(1,.18,6,16),"#464945",0,0,0,f*.86,f*.86,f*.86,v);for(let x=0;x<3;x++)D(v,a,0,0,0,.09,f*1.6,.11).rotation.z=x*Math.PI/3;O(v,"#76614a",0,0,0,.13,.13,.28,8).rotation.x=Math.PI/2}const g=l?[-.33,.33]:[0];for(const _ of g){const m=new Lt;m.position.set(_,f+(c?.59:.42),-.06),m.rotation.x=c?.88:1.35;const p=c?.61:l?.29:.34+.035*(t-1);m.scale.set(p,c?.72:.83+t*.07,p),u.add(m),Fn("gun-casting",()=>new Co([[0,-.82],[.54,-.79],[.91,-.67],[1,-.46],[.99,-.22],[.9,.1],[.77,.67],[.92,.71],[.95,.89],[.89,.94],[.65,.94],[.63,.5]].map(([v,x])=>new ot(v,x)),20),c?"#524b46":"#414d50",0,0,0,1,1,1,m),O(m,"#171d20",0,.5,0,.64,.64,.02,20),O(m,t===1?"#586265":"#ad804b",0,-.29,0,1.04,1.05,.1,20)}if(t>=2){D(n,o,.36,h+.15,-.66,.82,.15,.55);for(const[_,m,p]of[[.13,0,-.68],[.54,0,-.68],[.35,0,-.4],[.34,.29,-.58]])J(n,"#353d40",_,h+.35+m,p,.21,.21,.21)}if(t===3)for(const _ of[-1,1]){const m=_*.84;D(n,"#9e8970",m,h+.17,-.3,.29,.38,.98);for(const p of[-.67,.06])D(n,"#c9b795",m,h+.45,p,.35,.26,.28)}}return n}function M_(i,t,e){const n="#859ba2",s="#bdc9c4",r="#31556b",o="#c99d5c";function a(f,d,g,_,m){return Fn("hero-"+d,()=>{const p=m.flatMap(([M,T,S,E=0])=>Array.from({length:12},(P,z)=>{const y=z*Math.PI/6;return new U(T*Math.sin(y),M,E+S*Math.cos(y))})),v=new So(p);v.deleteAttribute("normal");const x=__(v);return x.computeVertexNormals(),v.dispose(),x},g,_,0,0,1,1,1,f)}a(i,"mantle",r,0,[[.32,.32,.048,-.28],[.4,.38,.07,-.25],[.91,.26,.09,-.12],[.96,.16,.05,-.11]]),a(i,"skirt","#425a65",0,[[.36,.26,.17],[.4,.29,.19],[.64,.19,.14]]),a(i,"cuirass",n,0,[[.53,.19,.14],[.67,.23,.17],[.82,.3,.21,.015],[.9,.28,.17],[.97,.15,.13]]),a(i,"belt","#655042",0,[[.51,.22,.165],[.57,.22,.17]]),J(i,o,0,.55,.17,.064,.043,.017),a(i,"gorget",s,0,[[.89,.22,.17],[.97,.16,.13]]),a(i,"helm","#94a7aa",0,[[.98,.15,.14],[1.06,.215,.19],[1.23,.235,.205],[1.36,.17,.15],[1.42,.055,.065]]),a(i,"visor-shadow","#303e43",0,[[1.11,.205,.08,.12],[1.23,.22,.095,.13]]),a(i,"brow",s,0,[[1.205,.222,.078,.14],[1.235,.223,.085,.14],[1.27,.194,.065,.13]]),a(i,"bevor",n,0,[[.98,.075,.05,.13],[1.065,.177,.085,.14],[1.15,.214,.075,.14]]),wt(i,s,[0,1.235,.224],[0,1.115,.236],.035),a(i,"plume-socket",o,0,[[1.37,.083,.08],[1.45,.064,.067]]),a(i,"plume","#a23e38",0,[[1.29,.022,.035,-.34],[1.42,.06,.13,-.24],[1.5,.09,.21,-.13],[1.565,.07,.14,-.1],[1.59,.026,.06,-.14]]);for(const[f,d]of[[e,-1],[t,1]]){const g=d*.3;J(f,"#455664",g,.76,.01,.12,.165,.12),a(f,"pauldron",n,g,[[.79,.147,.144],[.84,.153,.15],[.91,.12,.12],[.945,.05,.06]]),a(f,"bracer",s,d*.345,[[.585,.075,.072,.105],[.71,.098,.09,.055]]),J(f,"#635348",d*.36,.595,.157,.083,.089,.083)}const c=new Lt;c.position.set(-.38,.63,.23),c.rotation.y=-.22,e.add(c);const l=[[-.31,.013,.013],[-.22,.105,.035],[.02,.224,.06],[.205,.208,.039],[.25,.085,.033]];a(c,"shield-rim",o,0,l);const h=a(c,"shield-field",r,0,l);h.scale.set(.87,.88,.92),h.position.z=.017,a(c,"shield-star",s,0,[[-.115,.003,.006,.084],[.025,.045,.014,.086],[.135,.004,.006,.078]]);const u=new Lt;u.position.set(.37,.59,.17),u.rotation.z=-.24,t.add(u),O(u,"#71523f",0,.02,0,.033,.037,.19,8),J(u,o,0,-.095,0,.052,.053,.048),wt(u,o,[-.13,.082,0],[0,.128,0],.047),wt(u,o,[0,.128,0],[.13,.082,0],.047),Fn("hero-sword",()=>new So([[-.051,.12,0],[.051,.12,0],[-.052,.27,0],[.052,.27,0],[0,.15,.028],[0,.15,-.028],[0,.835,0]].map(([f,d,g])=>new U(f,d,g))),s,0,0,0,1,1,1,u)}function y_(i,t,e){O(i,"#42628a",0,.54,0,.205,.38,.6,12),O(i,"#93cbce",0,.3,0,.34,.38,.11,12),J(i,"#526fa0",0,.8,0,.27,.32,.22),J(i,"#d7beaa",0,1.15,.08,.2,.23,.17),J(i,"#52769c",0,1.22,-.045,.248,.3,.2);for(const n of[-1,1]){const s=n<0?e:t;J(s,"#d0ded9",n*.27,.84,-.015,.19,.13,.17),J(s,"#547b9c",n*.32,.7,.06,.12,.16,.12),J(s,"#ccae9c",n*.35,.61,.14,.08,.085,.085);const r=J(i,"#e1e8dc",n*.173,1.09,.12,.068,.22,.066);r.rotation.z=n*.17;const o=J(i,"#a4ddd9",n*.19,1.42,-.075,.057,.18,.075);o.rotation.z=-n*.55}wt(t,"#61566a",[.37,.17,.16],[.42,1.52,.16],.065);for(const n of[-1,1])wt(t,"#b6cbd0",[.42,1.28,.16],[.42+n*.14,1.53,.16],.052);O(t,"#65c8de",.42,1.51,.16,.125,0,.24,5),O(t,"#cbf6f2",.42,1.71,.16,0,.125,.16,5)}function b_(i,t,e){J(i,"#554943",0,.71,0,.34,.33,.25),O(i,"#855a41",0,.47,0,.3,.32,.15,10),J(i,"#a86e4d",0,.73,.07,.3,.26,.2),J(i,"#d09c76",0,1.1,.06,.25,.23,.2),O(i,"#585b58",0,1.26,0,.18,.28,.21,10),O(i,"#ba925f",0,1.17,0,.28,.28,.07,10);for(const n of[-1,1]){const s=n<0?e:t;J(s,"#615954",n*.34,.75,0,.17,.19,.18),J(s,"#a37b57",n*.35,.87,0,.21,.13,.2),J(s,"#705341",n*.37,.6,.12,.13,.12,.11);const r=J(i,"#ad5c37",n*.094,.96,.195,.107,.19,.09);r.rotation.z=-n*.19,O(i,"#cf9963",n*.084,.84,.2,.068,.058,.045,8)}wt(t,"#694a37",[.38,.45,.15],[.48,1.26,.2],.1),D(t,"#4b5254",.48,1.26,.2,.56,.3,.3);for(const n of[-1,1])D(t,"#a17552",.48+n*.24,1.26,.2,.1,.32,.32);D(t,"#f5a451",.48,1.26,.36,.095,.18,.025).rotation.z=.48}function $r(i=!0,t="soldier",e=1,n,s="hero"){const r=new Lt,o=new Lt,a=new Lt;if(i&&s==="frost")y_(r,o,a);else if(i&&s==="forge")b_(r,o,a);else if(i)M_(r,o,a);else{D(r,"#39706c",0,.63,0,.6,.55,.4),D(r,"#d5a850",0,.48,.02,.63,.12,.43),J(r,"#e8bb8b",0,1.06,.03,.36,.36,.3),O(r,"#aabec1",0,1.25,0,.24,.37,.29,8),D(r,"#485c64",0,1.12,.29,.44,.083,.03),D(r,"#d7d8c8",0,1.11,.31,.09,.18,.04),J(r,"#438183",0,1.49,-.04,.13,.3,.28);for(const f of[-.34,.34])J(f<0?a:o,"#c0c9bd",f,.82,0,.22,.18,.24);const u=O(a,"#dab46b",-.38,.64,.27,.3,.24,.17,5);if(u.rotation.x=Math.PI/2,D(a,"#416f8b",-.38,.66,.38,.29,.28,.04),D(a,"#eee3a8",-.38,.66,.41,.07,.22,.02),t==="pike"?(wt(o,"#886338",[.38,.15,.17],[.55,1.97,.36],.085),O(o,"#c6d5c8",.55,2.14,.36,0,.13,.38,4)):t==="hammer"?(wt(o,"#91623e",[.38,.45,.15],[.58,1.45,.2],.14),D(o,"#766d67",.58,1.48,.2,.64,.34,.36),D(o,"#bb945d",.58,1.48,.2,.16,.36,.38)):(wt(o,"#dce0cc",[.43,.57,.18],[.58,1.35,.2],.1),D(o,"#d4a344",.45,.71,.18,.3,.09,.11)),e>=2){D(r,"#879a9c",0,.76,.18,.57,.42,.18);for(const f of[-.33,.33])J(f<0?a:o,"#a9b8ae",f,.9,0,.25,.18,.26);D(r,"#517586",0,.58,-.24,.59,.68,.09)}if(e>=3){const f=n===1?"#a78060":"#c4bc93";D(r,f,0,1.17,.28,.58,.18,.11),J(r,n===0?"#469394":n===1?"#a65643":"#b38c53",0,1.6,-.08,.16,.28,.36);for(const d of[-.26,.26])D(r,f,d,1.02,.09,.13,.35,.31);n===1&&D(r,"#71544c",0,.66,.25,.64,.52,.16)}}const c=new Lt;function l(u,f,d){const g=Pe(u);return g.children[0].position.set(-f,-d,0),g.position.set(f,d,0),g}for(const u of[-.16,.16]){const f=new Lt;i?(J(f,"#45505a",u*.8,.36,0,.106,.18,.117),J(f,"#83999c",u*.8,.23,.024,.091,.16,.103),J(f,"#abb9b6",u*.8,.33,.077,.093,.08,.083),J(f,"#51473d",u*.8,.095,.058,.1,.085,.16)):(D(f,"#464d4d",u,.22,0,.22,.4,.24),D(f,"#474442",u,.1,.055,.24,.16,.32)),c.add(l(f,u,.43))}const h=l(r,0,.43);c.add(h);for(const[u,f]of[[a,-.34],[o,.34]]){i||J(u,"#a18d72",f,.62,.15,.12,.14,.13);const d=l(u,f,.82);d.position.y-=.43,h.add(d)}return c}function Ah(i,t,e,n){const[s,r,o]=i.children,[,a,c]=o.children,l=Math.max(0,1-(n-e.lastStep)/.12),h=Math.sin(e.walkDistance*5.4)*l,u=t==="hammer"?.6:.38,f=Math.min(1,(n-e.lastStrike)/u),d=f<1?Math.sin(Math.PI*Math.pow(f,.56)):0;s.rotation.x=.64*h+.15*d,r.rotation.x=-.64*h-.2*d,o.position.y=.43+.044*Math.abs(h),o.position.z=d*(t==="pike"?.22:.09),o.rotation.x=.07*l+.18*d,o.rotation.y=(t==="soldier"?.67:.2)*d,a.rotation.x=.38*h-.32*d,c.rotation.x=-.48*h+d*(t==="hammer"?1.98:t==="pike"?1.49:1.25),c.rotation.z=t==="soldier"?.76*d:0,c.position.z=t==="pike"?.37*d:0}function Ch(i){const t=new Lt;if(i==="bat"){J(t,"#5e4a69",0,.46,0,.27,.32,.24);for(const s of[-1,1]){const r=J(t,"#96729c",s*.43,.57,0,.52,.14,.31);r.rotation.z=s*.32,O(t,"#6e517d",s*.13,.82,0,0,.13,.36,3)}return t}const e=i==="stone"||i==="king",n=i==="king"?"#78533c":e?"#92a297":i==="wolf"?"#9e8570":"#84a752";for(const s of[-1,1])J(t,"#555b46",s*.16,.17,0,.18,.26,.2),J(t,n,s*.35,.57,0,.18,.28,.18);J(t,e?n:"#866443",0,.5,0,.38,.45,.3),J(t,n,0,.99,0,.36,.36,.32);for(const s of[-1,1]){D(t,"#443b30",s*.13,1.02,.267,.083,.082,.042);const r=O(t,n,s*.35,1.05,0,0,.13,.32,3);r.rotation.z=-s*.9}if(i==="orc"&&(J(t,"#9aa49a",0,1.19,0,.39,.18,.35),D(t,"#899796",-.33,.55,.26,.43,.64,.13)),i==="wolf"&&(J(t,"#656a68",0,.25,.35,.38,.25,.47),J(t,"#757b78",0,.4,.65,.24,.22,.27)),i==="king"){for(const s of[-1,1])wt(t,"#674531",[s*.22,1.2,0],[s*.49,1.73,0],.14),J(t,"#a9a45a",s*.47,1.66,0,.3,.24,.25);J(t,"#be76b3",0,.63,.25,.14,.24,.08)}return t.scale.setScalar(i==="king"?1.8:e?1.37:i==="orc"?1.12:.83),t}const S_=new Re({vertexColors:!0,flatShading:!1,roughness:.96,side:Ae});function Pe(i){i.updateMatrixWorld(!0);const t=[];i.traverse(s=>{if(!(s instanceof qt))return;const r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(s.matrixWorld),r.deleteAttribute("uv");const o=s.material,a=r.getAttribute("color");if(o.vertexColors&&a)for(let c=0;c<a.count;c++)a.setXYZ(c,a.getX(c)*o.color.r,a.getY(c)*o.color.g,a.getZ(c)*o.color.b);else{const c=new Float32Array(r.getAttribute("position").count*3);for(let l=0;l<c.length;l+=3)o.color.toArray(c,l);r.setAttribute("color",new en(c,3))}t.push(r)});const e=new Lt,n=g_(t);if(n){const s=new qt(n,S_);s.castShadow=!0,s.receiveShadow=!0,e.add(s)}return t.forEach(s=>s.dispose()),e}function Hu(i){const t=Pe(i),e=t.children[0],n=e.geometry,s=n.getAttribute("position");n.morphTargetsRelative=!0,n.morphAttributes.position=[Math.sin,Math.cos].map(o=>{const a=new Float32Array(s.count*3);for(let c=0;c<s.count;c++){const l=Math.max(0,s.getY(c)-.48),h=s.getX(c)*.42+s.getZ(c)*.31,u=.049*l*l*o(h);a[c*3]=u*.42,a[c*3+2]=u}return new en(a,3)}),e.updateMorphTargets();const r=e.morphTargetInfluences;return{model:t,update(o){const a=o*1.85,c=.8+.2*Math.sin(o*.7);r[0]=Math.cos(a)*c,r[1]=Math.sin(a)*c}}}const Qc={indigo:["#84968a","#b7ac93","#d7c7a3","#728f7e","#97a789"],fossil:["#ab9072","#c5a782","#e3ce9e","#95836d","#b19b7c"],lotus:["#859c83","#b4ad88","#e0cfaa","#779a81","#a1ad91"],dragonforge:["#937a69","#af947f","#ceae92","#766f66","#9e897a"],harvest:["#a59d70","#c6b07e","#e2ce9e","#95a26c","#b3ae80"],observatory:["#868395","#aaa0a6","#cfbec1","#747f83","#9c99a3"],spore:["#84956a","#b3a17a","#d5c39d","#788b68","#9ea881"],bell:["#919e9c","#b0b9ac","#d4d6c3","#849391","#abb9ae"],aerie:["#859689","#b5ac8d","#d9ccab","#7d9588","#9fa99a"],amber:["#99885c","#cba673","#e1c18c","#797651","#a59b70"],marsh:["#627e68","#a29775","#c4b48a","#547f73","#849e80"],salt:["#aba488","#ccc4a7","#ede3c7","#829998","#b3b498"],kiln:["#a17458","#c28c68","#e2b38a","#876f58","#bb8569"],orchid:["#869469","#bcb091","#e1cdb0","#71895d","#aca580"],tide:["#748d89","#a6b1a0","#d1cfb3","#678d86","#a0aaa0"],crown:["#818473","#a5a18e","#c9c3a6","#687758","#999a7f"]},w_=i=>Qc[i];function wn(i,t,e,n,s){D(i,n,t,.95,e,2.55,1.85,1.9);for(const r of[-1,1]){const o=D(i,s,t,2.22,e+r*.55,3.06,.21,1.43);o.rotation.x=r*.52;for(const a of[-1.22,0,1.22])D(i,"#79634a",t+a,.96,e+r*.96,.12,1.85,.1)}D(i,"#4b4a40",t-.55,.65,e+.97,.65,1.3,.08),D(i,"#e4bd76",t+.64,1.13,e+.98,.49,.51,.09),D(i,"#8a7765",t+.84,2.57,e-.44,.42,1.05,.4)}function fi(i,t,e,n){for(let s=0;s<n;s++)D(i,s%2?"#ae8a60":"#997959",t+s*.36,.29,e,.34,.19,1.18);for(const s of[0,(n-1)*.36])for(const r of[-.47,.47])O(i,"#715b48",t+s,.35,e+r,.08,.1,.92,7)}function hs(i,t,e,n,s){const r=new Lt;i.add(r),r.position.set(t,0,e),r.scale.setScalar(n),O(r,"#766348",0,1,0,.19,.34,2.1,7);for(let o=0;o<6;o++){const a=o*2.4,c=Math.cos(a),l=Math.sin(a);wt(r,"#79664a",[0,1,0],[c,2.3,l],.17),J(r,s?"#8b809c":"#739569",c*.78,2.39,l*.78,.96,.55,.83);for(let h=0;h<3;h++)J(r,s?h%2?"#bba1bb":"#a58dad":h%2?"#93a778":"#809a70",c*(1+.18*h),1.94+h*.09,l+.22*h,.25,.54,.29)}}function E_(i,t,e){const n=Qc[t];if(!n)return;let s=e;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=pn[pn.length-1];for(let c=0;c<175;c++){const l=(r()-.5)*28,h=(r()-.5)*17,u=Qt(l,h);if((l/13.7)**2+(h/8.6)**2>.94||xe.some(_=>Ht(_,u)<1.35))continue;const f=Un(u);if(Ht(u,Ue(f.d,f.lane))<1.24)continue;const d=.23+r()*.67,g=O(i,n[c%2+3],l,.014,h,d,d,.018,9);if(g.scale.z=.4+r()*.4,g.rotation.y=r()*6,c%4===0)Ne(i,n[4],l,.12,h,d*.42,d*.38,d*.43);else if(c%3===0)for(let _=0;_<3;_++)O(i,n[3],l+_*.09,.13,h+.06*_,0,.065,.24+r()*.23,4).rotation.z=(_-1)*.22}const a=Qn.length?Qn.map(c=>c.points):[pn];for(const c of a){const l=c[0],h=c[1],u=Math.atan2(h.x-l.x,h.z-l.z),f=new Lt;f.position.set(l.x,0,l.z),f.rotation.y=u,i.add(f);for(const d of[-1,1]){const g=d*1.06;if(t==="amber"||t==="crown"||t==="kiln")for(let _=0;_<3;_++)Ne(f,n[_%2?0:4],g+d*.28*_,.37+_*.17,-.38*_,.69,.65+_*.26,.81);else O(f,"#856d51",g,.65,0,.1,.15,1.3,7),t==="salt"||t==="tide"?O(f,"#e8d6ad",g,.91,0,.14,.14,.16,8):J(f,t==="marsh"?"#e2be6f":"#b8a1be",g,1.36,0,.19,.25,.18)}}for(let c=0;c<23;c++){const l=c*2.4,h=12.3*Math.cos(l),u=7.7*Math.sin(l),f=Qt(h,u),d=Un(f);if(!(Ht(f,o)<3.45||Ht(f,Ue(d.d,d.lane))<2.35||xe.some(g=>Ht(g,f)<2.3))&&!i.children.some(g=>Math.hypot(g.position.x-h,g.position.z-u)<1.35&&g.position.y>.45))for(let g=0;g<3;g++){const _=h+.55*Math.cos(g*2.1),m=u+.5*Math.sin(g*2.1),p=.58+r()*.75;t==="amber"||t==="kiln"||t==="tide"||t==="salt"?(Ne(i,t==="amber"?"#a68b68":t==="kiln"?"#a97155":t==="salt"?"#b5afa0":"#839993",_,p*.36,m,.78,p*.85,.68),t==="amber"&&g===0&&O(i,"#e7b958",_,p+.26,m,.045,.22,.72,5)):t==="crown"?_s(i,_,m,p*.88,g*.21):(O(i,"#817051",_,p*.5,m,.08,.12,p,7),J(i,t==="marsh"?"#779269":"#85966e",_,p+.32,m,.49,p*.72,.48))}}if(t==="indigo"){wn(i,-1.8,-6.7,"#d1bd98","#5a858a");for(const[c,l]of[[1,-6],[2.4,-6.2],[4,-6]])O(i,"#896e54",c,.44,l,.57,.43,.88,12),O(i,"#4f728a",c,.9,l,.47,.47,.04,16);for(const c of[-4,1.4])D(i,"#80694f",c,1.34,6.4,.16,2.68,.16);wt(i,"#9f8561",[-4,2.57,6.4],[1.4,2.57,6.4],.1),fi(i,-3.8,5.9,13)}else if(t==="fossil"){for(let c=0;c<8;c++){const l=-4+c*.92,h=-6.45+.22*Math.sin(c);Ne(i,"#c3af8a",l,.42,h,.61,.43,.48);for(const u of[-1,1]){const f=1.26+.45*Math.sin(c*.48);wt(i,"#cdb998",[l,.38,h],[l+.11,.9,h+u*.92],.2),wt(i,"#e1cfa8",[l+.11,.9,h+u*.92],[l+.3,f,h+u*.64],.15)}}wn(i,-3,6.6,"#bfaa84","#978468"),fi(i,-5,6,6)}else if(t==="lotus"){for(const[c,l,h]of[[0,-6.35,2.3],[-3,6.5,1.9],[6.8,-5.9,1.35]]){O(i,"#688f8b",c,.035,l,h,h,.06,32).scale.z=.63;for(let u=0;u<8;u++){const f=u*2.4,d=c+Math.sin(f)*h*.73,g=l+Math.cos(f)*h*.42;if(O(i,"#91ac7e",d,.09,g,.3,.3,.035,10),u%3===0)for(let _=0;_<5;_++)J(i,"#d99f9c",d+.12*Math.sin(_*1.26),.19,g+.12*Math.cos(_*1.26),.12,.15,.1)}}fi(i,-2,-5.6,11);for(const c of[-1.1,1.1])for(const l of[-6.9,-5.5])O(i,"#946f54",c,1.05,l,.12,.14,2,8);O(i,"#547b72",0,2.29,-6.2,.55,2,.9,6),O(i,"#74978a",0,2.99,-6.2,.05,.99,.62,6),hs(i,-5.6,6.3,1.05,!1)}else if(t==="dragonforge"){O(i,"#685e59",0,1.06,-6.5,1.28,1.72,2.12,10),O(i,"#a37b58",0,2.2,-6.5,1.37,1.35,.25,10),O(i,"#db8549",0,2.35,-6.5,1.08,1.08,.08,16);for(const c of[-1,1])wt(i,"#716559",[c*1.35,.2,-6.5],[c*1.7,2.65,-6.5],.44),wt(i,"#a48a69",[c*1.7,2.65,-6.5],[c*.94,3.28,-6.5],.3);D(i,"#4b4541",0,.75,-5.14,1,.98,.15),D(i,"#df8b4e",0,.55,-5.02,.73,.46,.09);for(const c of[-4,-2,0])Ne(i,"#736b61",c,.47,6.6,.94,.74,.76);wn(i,5.8,-6.1,"#9f8d7a","#646965")}if(t==="harvest"){O(i,"#c8b698",-1,1.5,-6.4,.91,1.37,3,12),O(i,"#8b6651",-1,3.45,-6.4,0,1.47,1.04,8),D(i,"#695b47",-1,.66,-5.19,.63,1.28,.12),wn(i,4.6,-6.6,"#c6b991","#927657");for(const[c,l]of[[-3,6.4],[1,6.7],[6,-6.1]]){D(i,"#967f56",c,.09,l,2.75,.16,1.35);for(let h=0;h<18;h++){const u=c+(h%6-2.5)*.43,f=l+(Math.floor(h/6)-1)*.39;O(i,"#aa9656",u,.38,f,.035,.05,.58,5),J(i,"#d7b865",u,.68,f,.1,.23,.1)}}}else if(t==="observatory"){O(i,"#817c87",.2,.29,-6.25,1.92,2.24,.58,12),O(i,"#b4a6a0",.2,.81,-6.25,1.48,1.7,.49,12),O(i,"#7a747b",.2,1.24,-6.25,.51,.83,.8,8);for(const[c,l]of[[-4,6.3],[4,6.4],[6,-6.1]])O(i,"#888593",c,.24,l,.65,.89,.48,6),O(i,"#aba2ab",c,1.1,l,.18,.46,1.4,5),J(i,"#b8cdd4",c,1.92,l,.24,.35,.24);wn(i,-4.4,-6.8,"#b0a7a4","#66717e")}else if(t==="spore"){for(const[c,l,h]of[[0,-6.2,3.6],[1.7,-6,2.2],[-1.7,-6.7,1.3],[-4,6.8,2.7],[-2.4,7,1.6],[8,-4.9,2.1]]){const u=h*.49;O(i,"#d5c8a3",c,h*.42,l,.15*h,.12*h,h*.84,9),J(i,"#e2c99d",c,h*.83,l,u,.19*h,u),J(i,"#ac5c50",c,h*.94,l,u*1.04,.29*h,u*1.04);for(let f=0;f<5;f++){const d=f*1.256;J(i,"#e9cc92",c+u*.64*Math.cos(d),h*1.15,l+u*.64*Math.sin(d),u*.115,.055,u*.115)}}fi(i,-2.8,6.2,9),hs(i,6.1,-6.5,.83,!1)}else if(t==="bell"){wn(i,2.75,-6.6,"#b9bbb4","#718089");for(const c of[-1.05,1.05])for(const l of[-7.36,-5.68])D(i,"#9faaa7",c,1.74,l,.48,3.48,.48),D(i,"#d9dfd4",c,3.4,l,.64,.22,.64);D(i,"#806c57",0,3.54,-6.52,2.77,.32,2.24),O(i,"#677783",0,4.17,-6.52,0,2.18,1.36,4).rotation.y=Math.PI/4;for(let c=0;c<6;c++){const l=-4+c*1.43,h=6.75+.3*Math.sin(c);_s(i,l,h,.88+.31*(c%2),c*.22),Ne(i,"#d8dfd7",l+.48,.15,h,.56,.29,.48)}}else if(t==="aerie"){fi(i,-2.4,-6.2,12),fi(i,-2.4,-7.23,12),wn(i,3.9,-6.17,"#c5b394","#568183");for(const[c,l]of[[-5.5,6.4],[-3.7,6.7],[4,6.8]]){D(i,"#ac865a",c,.46,l,1.05,.91,.85);for(const h of[-.35,.35])D(i,"#71634e",c+h,.49,l,.09,.96,.9)}}if(t==="amber"){for(const c of[-4.8,-3.2])for(const l of[6.2,7.2])wt(i,"#6e5342",[c,0,l],[c*.94,3.25,l],.22);for(const c of[6.2,7.2])wt(i,"#ac855c",[-4.8,.45,c],[-3.15,2.9,c],.17),wt(i,"#ac855c",[-3.2,.45,c],[-4.65,2.9,c],.17);D(i,"#675c4d",-3.8,3.15,6.7,2.5,.32,1.65),O(i,"#8d7354",-3.8,3.61,6.68,.57,.57,.42,16).rotation.x=Math.PI/2,wt(i,"#514f45",[-3.5,3.9,6.7],[.8,1.05,6.7],.055),wn(i,2,-7,"#bba181","#897255");for(let c=0;c<8;c++)Ne(i,c%2?"#90755a":"#a78965",-6+c*.8,.38,-6.6,.82,.48+c%3*.2,.76)}else if(t==="marsh"){fi(i,-5.4,5.9,14),wn(i,-.4,6.5,"#b2a382","#687a66"),hs(i,-7.9,-4.9,1.27,!1),hs(i,5.5,-6.3,.88,!1);for(const[c,l]of[[-7.8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]])for(let h=0;h<4;h++)O(i,"#8ea777",c+Math.cos(h*2.1)*.8,.071,l+Math.sin(h*2.1)*.48,.23,.22,.03,9)}else if(t==="salt"||t==="tide"){const c=t==="salt"?-2.9:2.4,l=t==="salt"?-6.6:6.5,h=O(i,"#6e9e9a",c,.027,l,2.8,2.8,.045,32);h.scale.z=.59;for(let _=0;_<5;_++)D(i,"#a6c3b7",c-1.7+_*.8,.056,l+.7*Math.sin(_*2),.53,.012,.075);fi(i,c-2.4,l+1.13,12);const u=new Lt;u.position.set(c,0,l),i.add(u);const f=O(u,"#87694e",0,.29,0,.83,.55,.43,10);f.scale.x=2,f.scale.z=.63,O(u,"#72583f",0,1.63,0,.055,.085,2.8,7);const d=new vi;d.moveTo(.08,2.88),d.lineTo(1.37,.85),d.quadraticCurveTo(.69,.74,.08,.85);const g=new Gi(d,{depth:.05,bevelEnabled:!1});u.add(new qt(g,new Re({color:t==="salt"?"#e2c797":"#b77759"}))),wn(i,t==="salt"?2:-4,-6.3,"#d0c3a7",t==="salt"?"#70908b":"#827969")}else if(t==="kiln"){wn(i,-3,-6.3,"#bf9679","#925d48");for(let c=0;c<3;c++)for(let l=0;l<6-c;l++)D(i,l%2?"#c88661":"#af7053",-4+l*.54+c*.22,.15+.25*c,-4.9,.5,.23,.35);for(let c=0;c<7;c++){const l=2.2+c*.56,h=6.5;O(i,"#c89166",l,.4,h,.25,.32,.59,12),O(i,"#9b654d",l,.76,h,.2,.14,.16,12)}}else if(t==="orchid"){hs(i,-5.4,-6.3,1.24,!0),hs(i,4.4,6.4,1.08,!0);const c=1,l=-6.4;O(i,"#aaa594",c,.18,l,1.62,1.8,.36,8);for(const h of[-.9,.9])for(const u of[-.77,.77])O(i,"#926e59",c+h,1.18,l+u,.11,.14,2,8);O(i,"#637b75",c,2.44,l,.52,1.9,.85,6),O(i,"#89a09a",c,3.09,l,.05,.92,.58,6),J(i,"#cfb87e",c,3.47,l,.14,.22,.14)}else if(t==="crown")for(let c=0;c<7;c++)_s(i,-6+c*1.15,-6.8+.33*Math.cos(c),.79+.17*(c%3),c*.17)}function T_(i){if(!Qc[i]||i==="crown")return;const t=new Lt;if(i==="indigo"){t.position.set(-1.3,2.54,6.4);for(let n=0;n<5;n++){const s=D(t,n%2?"#739599":"#496e87",-2+n,0,0,.76,1.29,.07);s.geometry=s.geometry.clone().translate(0,-.5,0)}return{model:t,update(n){t.children.forEach((s,r)=>s.rotation.x=.16*Math.sin(n*1.6+r*.8))}}}if(i==="fossil"){for(let n=0;n<3;n++){const s=new Lt;t.add(s);for(const r of[-1,1])wt(s,"#736354",[0,0,0],[r*.51,.14,-.13],.095)}return{model:t,update(n){t.children.forEach((s,r)=>{const o=n*.33+r*2.1;s.position.set(1+2.3*Math.cos(o),3.15+.26*Math.sin(2*o),-6+.92*Math.sin(o)),s.rotation.y=-o})}}}if(i==="lotus")return t.position.set(-2.7,.13,6.5),O(t,"#997653",0,.13,0,.67,.5,.3,10).scale.set(1.75,1,.52),wt(t,"#866b4c",[-.5,.4,-.5],[.65,.48,.5],.08),{model:t,update(s){t.rotation.y=.3+.1*Math.sin(s*.4),t.rotation.z=.035*Math.sin(s)}};if(i==="dragonforge"){for(let n=0;n<15;n++)J(t,n%2?"#e3ab68":"#e08a51",0,0,0,.08,.1,.08);return{model:t,update(n){t.children.forEach((s,r)=>{const o=(n*.33+r/15)%1,a=r*2.4+o;s.position.set(Math.cos(a)*(.64+o*.45),2.38+o*2.4,-6.5+Math.sin(a)*.63),s.scale.setScalar(.1*Math.sin(o*Math.PI))})}}}if(i==="harvest"){t.position.set(-1,2.7,-5.36);for(let n=0;n<4;n++){const s=new Lt;t.add(s),s.rotation.z=n*Math.PI/2,D(s,"#795a40",0,.95,0,.1,1.98,.13),D(s,"#e3d6aa",.23,1.31,.015,.42,1.26,.07);for(let r=0;r<3;r++)D(s,"#af9168",.23,.86+r*.4,.07,.47,.045,.04)}return{model:t,update(n){t.rotation.z=n*.38}}}if(i==="observatory"){t.position.set(.2,2.67,-6.25);for(let n=0;n<3;n++){const s=new qt(new hr(1.18+n*.11,.065,6,40),new Re({color:n===1?"#718d88":"#ba985e"}));s.rotation.set(n*.72,.35+n*.8,.4),t.add(s)}return J(t,"#95b9c7",0,0,0,.45,.45,.45),{model:t,update(n){t.rotation.y=n*.23}}}if(i==="bell")return t.position.set(0,3.35,-6.52),O(t,"#8d7955",0,-.61,0,.32,.57,.95,16),O(t,"#c2a36b",0,-1.11,0,.56,.76,.19,16),J(t,"#695d48",0,-1.31,0,.15,.19,.15),{model:t,update(n){t.rotation.z=.31*Math.sin(n*1.8)}};if(i==="aerie"){const n=J(t,"#c6875e",0,2.95,0,1.28,1.55,1.28);n.rotation.y=.4,O(t,"#e3c18b",0,2.8,0,1.27,1.23,.32,24),D(t,"#937654",0,.77,0,.91,.59,.76);for(const s of[-.4,.4])for(const r of[-.31,.31])wt(t,"#816e52",[s,1,r],[2*s,2.12,2*r],.045);return{model:t,update(s){t.position.set(-.56,1+.19*Math.sin(s),-6.6),t.rotation.z=.045*Math.sin(.8*s)}}}if(i==="spore"){for(let n=0;n<12;n++)J(t,"#ead297",0,0,0,.06,.085,.06);return{model:t,update(n){t.children.forEach((s,r)=>{const o=(n*.17+r/12)%1;s.position.set(Math.sin(r*2.4+n*.5)*1.7,1+2.7*o,-6.1+Math.cos(r*2.4+n*.4)),s.scale.setScalar(.06*Math.sin(o*Math.PI))})}}}if(i==="amber")return O(t,"#846345",0,0,0,.32,.23,.43,9),O(t,"#5f6258",0,.13,0,.34,.34,.08,9),wt(t,"#74634f",[-.23,.22,0],[0,.66,0],.045),wt(t,"#74634f",[.23,.22,0],[0,.66,0],.045),{model:t,update(n){t.position.set(-3.77,1.12+.63*Math.sin(n*.6),6.72)}};const e=i==="salt"?3:10;for(let n=0;n<e;n++){const s=new Lt;if(t.add(s),i==="salt")for(const r of[-1,1])wt(s,"#f2ead7",[0,0,0],[r*.36,.14,-.08],.085);else if(i==="tide")D(s,"#cfdfc5",0,0,0,.48,.014,.05);else{const r=i==="marsh"?"#f7d974":i==="kiln"?"#ad9986":"#dbc0d2",o=i==="kiln"?.21:i==="marsh"?.062:.09;J(s,r,0,0,0,o,o*(i==="orchid"?.35:1),o)}}return{model:t,update(n){t.children.forEach((s,r)=>{const o=n*.65+r*2.4,a=(n*.19+r*.113)%1;i==="salt"?(s.position.set(-2.7+2.5*Math.cos(o),3+.25*Math.sin(2*o),-6.4+1.1*Math.sin(o)),s.rotation.y=-o,s.rotation.z=.12*Math.sin(o*4)):i==="marsh"?(s.position.set(-6+.8*r+.38*Math.sin(o),.65+.29*Math.cos(o*1.3),6.2+.63*Math.cos(o)),s.scale.setScalar(.7+.3*Math.sin(o*1.7))):i==="kiln"?(s.position.set(1+a*.8,2.4+a*2.1,-6+.15*Math.sin(o)),s.scale.setScalar(Math.sin(a*Math.PI)*(1+a))):i==="orchid"?(s.position.set(-5.4+1.6*Math.sin(r*3)+a,2.8*(1-a),-6.3+.8*Math.cos(o)),s.rotation.z=o,s.scale.setScalar(Math.sin(a*Math.PI))):(s.position.set(2.4+1.9*Math.sin(r*2.8),.067,5.5+a*1.9),s.scale.x=Math.sin(a*Math.PI))})}}}const Le=Ot.id,Ni=w_(Le),Qr=Ni?Ni.slice(0,3):Le==="mill"?["#a49c5c","#cda65f","#e4c383"]:Le==="stones"?["#8e8686","#c7b6a1","#d8cbbb"]:Le==="beacon"?["#8c9290","#b7aea2","#c9bfb2"]:["#9da06a","#d4b983","#e4c996"],A_=Ni?[Ni[0],Ni[4],Ni[0],Ni[3]]:Le==="beacon"?["#626e7f","#788392","#556472","#89949d"]:Le==="stones"?["#948982","#a99b90","#998d88","#b9ab9d"]:["#a08b67","#877961","#b19b72","#998964"],Mc=Le==="beacon"?2.9:Le==="mill"?.96:1.48;function Vu(i=Le==="outpost"?13.4:15,t=Le==="outpost"?0:Ot.seed%360*Math.PI/180){return Array.from({length:72},(e,n)=>{const s=n*Math.PI/36,r=Math.cos(s),o=Math.sin(s),a=i/(r**8+o**8)**(1/8),c=.32*Math.sin(9*s+.4+t)+.18*Math.cos(17*s-t);return Qt(r*(a+c),o*(a+c))})}function Rh(i,t,e,n,s=0){const r=new Lt;i.add(r),r.position.set(t,0,e),r.rotation.y=s,r.scale.setScalar(n);for(const o of[-1,1]){D(r,"#a89b94",o*1.04,.13,0,.76,.26,.91);for(let a=0;a<3;a++)D(r,a%2?"#d4cbb5":"#c4bead",o*1.04,.48+a*.5,0,.51,.49,.68);D(r,"#d8cdb2",o*1.04,1.7,0,.72,.18,.83)}for(let o=0;o<9;o++){const a=Math.PI*(o+.5)/9,c=D(r,o===4?"#dfcba1":"#cbc2b3",1.07*Math.cos(a),1.75+1.07*Math.sin(a),0,.48,.46,.71);c.rotation.z=a-Math.PI/2}}function C_(i,t,e,n,s){const r=new Lt;i.add(r),r.position.set(t,0,e),r.rotation.y=t*.6;const o=7,a=[],c=[],l=(h,u)=>{const f=2*Math.PI*u/o,d=[1,.67,.39,0][h],g=n*d*(1+.14*Math.cos(3*f+t));return[Math.cos(f)*g+h*n*.065,h===0?-.08:h===1?s*.34:h===2?s*(.56+.12*Math.sin(3*f)):s,Math.sin(f)*g*.73]};for(let h=0;h<3;h++)for(let u=0;u<o;u++){const f=l(h,u),d=l(h,u+1),g=l(h+1,u+1),_=l(h+1,u),m=new Zt(h===2?["#edf2ea","#e1e9e8","#d6e2e1"][u%3]:["#76818a","#889198","#74828d","#99a4aa"][u%4]);for(const p of[f,_,g,f,g,d])a.push(...p),c.push(m.r,m.g,m.b)}for(let h=0;h<a.length;h+=18){const u=new me;u.setAttribute("position",new Yt(a.slice(h,h+18),3)),u.computeVertexNormals(),r.add(new qt(u,new Re({color:new Zt(c[h],c[h+1],c[h+2])})))}}function R_(i,t,e,n){O(i,"#866542",t,.48*n,e,.09*n,.16*n,1.04*n,6);for(const[s,r,o,a]of[[0,1.25,0,.85],[-.35,1.13,.13,.55],[.23,1.53,-.1,.6]])J(i,a>.7?"#9eb354":"#b4bd59",t+s*n,r*n,e+o*n,a*n,a*n*.83,a*n*.9);for(let s=0;s<4;s++){const r=s*1.58;J(i,"#c77443",t+Math.sin(r)*.56*n,1.12*n,e+Math.cos(r)*.55*n,.12*n,.13*n,.12*n)}}function P_(i,t,e,n,s){D(i,"#92774a",t,.025,e,n,.05,s);const r=Math.max(2,Math.floor(n/.36));for(let o=0;o<r;o++){const a=t-n/2+(o+.5)*n/r;D(i,"#c39847",a,.096,e,.19,.14,s*.96);for(let c=0;c<Math.floor(s/.34);c++){const l=e-s*.46+c*.34,h=J(i,(o+c)%3?"#dfb757":"#edcc78",a,.24,l,.13,.24,.18);h.rotation.z=.17}}}function Ph(i,t,e,n){const s=new Lt;s.position.set(t,0,e),s.scale.setScalar(n),i.add(s),D(s,"#e3c998",0,.76,0,1.9,1.52,1.48);for(const r of[-1,1]){const o=D(s,"#b16440",0,1.78,r*.45,2.36,.17,1.18);o.rotation.x=r*.55,D(s,"#89623f",r*.83,.74,.77,.15,1.5,.14)}D(s,"#755838",0,.52,.76,.64,1.05,.08),wt(s,"#b79c69",[-.27,.12,.82],[.27,.92,.82],.09),D(s,"#887a68",.58,2.15,-.25,.25,.74,.29)}function L_(i){if(E_(i,Le,Ot.seed),Le==="salt"){for(const[t,e]of[[-5,6.4],[4,-5.6],[5,6.3]]){D(i,"#998a68",t,.12,e,2.8,.23,1.5);for(const n of[-.85,0,.82])O(i,"#eee6ce",t+n,.62,e,0,.65,.94,5)}for(let t=0;t<7;t++)D(i,"#957957",-3+t*.45,.2,-7,.41,.32,1.45)}else if(Le==="kiln")for(const[t,e]of[[-4,6.5],[1,-6],[6,-5.8]])O(i,"#9f674e",t,.75,e,.86,1.15,1.5,12),O(i,"#b37c57",t,1.72,e,.42,.86,.48,12),O(i,"#865843",t,2.15,e,.42,.44,.46,10),D(i,"#493f36",t,.45,e+.97,.68,.8,.1),D(i,"#e0954a",t,.29,e+1.04,.46,.34,.05);else if(Le==="orchid")for(const[t,e]of[[-7,6],[-2,-6.6],[7,3]]){for(const n of[-1,1])D(i,"#957956",t+n,1,e,.18,2,.22);D(i,"#ac916a",t,2,e,2.5,.18,.52);for(let n=0;n<7;n++)J(i,"#6e8d65",t-1+n*.34,2.12,e,.32,.19,.42),J(i,n%2?"#a58daa":"#b8a0c0",t-1+n*.34,1.86,e+.2,.18,.27+n%3*.12,.18)}else if(Le==="tide")for(const[t,e]of[[0,-6.1]])O(i,"#e1d2ad",t,1.4,e,.64,1.04,2.8,10),O(i,"#a55e4e",t,1.45,e,.84,.91,.45,10),O(i,"#575b53",t,2.84,e,.83,.82,.22,10),O(i,"#ebc474",t,3.25,e,.49,.49,.68,8),O(i,"#885e51",t,3.79,e,0,.76,.48,8);else if(Le==="crown")for(const[t,e]of[[-4,6.8],[1,-6.6],[5,6.2]]){D(i,"#a9a28a",t,1,e,3.2,2,.68);for(const n of[-1.65,1.65])O(i,"#969480",t+n,1.18,e,.58,.72,2.36,8),O(i,"#626f76",t+n,2.8,e,0,.83,1.03,8);for(let n=-1;n<=1;n++)D(i,"#bbb296",t+n,2.18,e,.46,.4,.7)}else if(Le==="amber"){for(const[t,e]of[[-8,-5.6],[-3,-7],[1,-6.5],[5,-5.6],[-8,5.6]])for(let n=0;n<4;n++){const s=.7+n%3*.47,r=O(i,n%2?"#d69745":"#f0b954",t+n*.38,s*.5,e+Math.sin(n),.14,.35,s,5);r.rotation.z=(n-1)*.13}for(const t of[6.45,7.05])D(i,"#675d50",0,.17,t,8,.12,.09);for(let t=-4;t<=4;t+=.6)D(i,"#947957",t,.08,6.75,.19,.12,1);D(i,"#77614b",1,.62,6.75,1.45,.7,.87);for(const t of[.5,1.5])for(const e of[6.39,7.11])O(i,"#463f39",t,.27,e,.21,.21,.14,8).rotation.x=Math.PI/2}else if(Le==="marsh")for(const[t,e]of[[-8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]]){const n=O(i,"#588f89",t,.025,e,1.5,1.55,.05,24);n.scale.z=.63;for(let s=0;s<8;s++){const r=s*2.4,o=t+1.35*Math.cos(r),a=e+.8*Math.sin(r);O(i,"#677f4b",o,.38,a,.035,.055,.76,5),J(i,"#92674c",o,.79,a,.075,.18,.075)}D(i,"#75654c",t+1.4,.76,e,.11,1.52,.11),D(i,"#e7c878",t+1.4,1.5,e,.28,.38,.28),O(i,"#455e56",t+1.4,1.77,e,0,.32,.21,4)}else if(Le==="mill"){for(const[t,e,n,s]of[[-4.5,-4.7,4.3,1.9],[-1,-5.7,2,1.5],[3.8,6.1,3.4,1.7],[.4,6.8,1.9,1.2],[5.3,2.5,1.55,2]])P_(i,t,e,n,s);for(const[t,e,n]of[[-6,-5.8,.9],[-3,-6.7,.89],[-.4,-7,.86],[6.9,4.6,1],[8.6,4.5,.9],[-10.9,3.6,1],[-11.5,1.5,.86],[1.5,7.3,.85]])R_(i,t,e,n);Ph(i,12.3,-6.4,1.18),Ph(i,-2.8,-5.95,.88),O(i,"#c3ac75",13.2,1.05,-4.7,.66,.72,2.1,10),O(i,"#a16d49",13.2,2.38,-4.7,0,.85,.65,10);for(const t of[10.8,11.45,12.1])D(i,"#ad8858",t,.29,-6.1,.55,.58,.58)}else if(Le==="stones"){for(const t of[-5.7,-3.38,-1.06])Rh(i,t,-7.05,1.08);Rh(i,-11.9,-1,.94,-1.22);for(const[t,e,n]of[[-9,3.3,1.9],[-9,5.2,2.5],[-6.7,5.2,1.3],[-4.4,5.2,.75],[4.7,6.2,1.8],[6.5,6.2,1.2],[7.35,6.2,.54],[8.8,-5.7,2.3]]){D(i,"#a99c94",t,.16,e,.88,.32,.88),O(i,"#c4beb5",t,n/2+.27,e,.29,.4,n,8),D(i,"#ded1b5",t,n+.34,e,.83,.19,.83);const s=Math.ceil(n*6);for(let r=0;r<s;r++){const o=r/s,a=t+o*3,c=.39-o*.1,l=J(i,r%3?"#627849":"#87955b",t+Math.cos(a)*c,.32+o*n,e+Math.sin(a)*c,.2,.14,.16);l.rotation.z=Math.sin(r)*.6}J(i,"#87935f",t+.24,.08,e+.41,.52,.1,.27)}for(let t=0;t<3;t++)D(i,t%2?"#b6aba4":"#cac2b0",-6.4,.08+t*.13,5.95+t*.28,5.5-t*.38,.16,.71);for(const[t,e]of[[-9.8,-4.7],[8.4,4.2],[4,6.7],[-7.5,6.3]])O(i,"#747057",t,.38,e,.14,.18,.75,5),J(i,"#627963",t,1.3,e,.46,1.25,.47)}else if(Le==="beacon"){for(const[t,e,n,s]of[[-9.9,-4.2,2.25,3.8],[-8.1,-5.7,2.65,5],[-5.9,-6.9,2.15,3.7],[-2.9,-6.9,1.7,4.1],[.1,-7.1,1.6,2.9],[2.9,-6.9,1.8,3.1],[-10,3.1,2,2.8],[-8.4,4.9,1.6,2.1],[6,5.1,1.75,1.6],[8,4.5,1.45,1.35]])C_(i,t,e,n,s);for(const[t,e]of[[-12,-2.2],[-12,.3],[10.2,-6.1],[13.3,-1.6]])O(i,"#626c76",t,.6,e,.6,.79,1.2,6),O(i,"#82858a",t,1.29,e,.8,.65,.26,6),J(i,"#e18a44",t,1.75,e,.35,.6,.35),J(i,"#ffca68",t+.07,1.66,e+.13,.2,.34,.18);for(const[t,e]of[[10,-4.8],[11,-4.8],[12,-4.8],[12.35,-3.7],[12.55,-2.6]])D(i,"#686d75",t,.56,e,1.05,1.12,.62),D(i,"#b9c6cb",t,1.18,e,1.13,.15,.7);for(const[t,e,n]of[[-8.1,2.8,.82],[-7.8,3.4,.62],[1.5,-6.5,.8],[2.3,-6.2,.6],[5.8,4,.95],[6.5,3.9,.7]])for(let s=0;s<4;s++){const r=s*2.4,o=t+Math.cos(r)*.27*n,a=e+Math.sin(r)*.27*n,c=(.24+.045*s)*n;J(i,s%2?"#566e65":"#647d73",o,c*.54,a,.37*n,c,.32*n),J(i,"#d8e3df",o-.04*n,c*1.21,a,.26*n,c*.4,.23*n)}}}function I_(i){for(let t=.46;t<qh;t+=.88){const e=Ue(t),n=Ue(t+.15),s=Math.atan2(n.x-e.x,n.z-e.z);for(const r of[-1,1]){const o=D(i,Math.floor(t)%3?"#c7bcb1":"#d5cabb",e.x+r*.31*Math.cos(s),.069,e.z-r*.31*Math.sin(s),.58,.035,.76);o.rotation.y=s}}}const ie="#846044",ye="#57473b",zi="#ad9f80",mi=["#415b61","#536d72","#5c787b"],Rn="#964c3b";function Zn(i,t,e,n,s,r){const o=Math.max(.12,(t-e)*.45);function a(c,l,h){const u=t*.5*(1-h)+o*h,f=e*.5*(1-h)+.045*h,d=[-u,l*u,u,-l*u][c],g=[l*f,f,-l*f,-f][c],_=.21*Math.pow(Math.abs(l),4)*(1-h)**2;return[d,n+s*(.48*h+.52*h*h)+_,g]}for(let c=0;c<4;c++){const l=[],h=Math.max(4,Math.round((c%2?t:e)/.29));for(let f=1;f<h;f++){const d=2*f/h-1;for(let g=0;g<4;g++){const _=S=>{const E=a(c,d-.016,S),P=a(c,d,S),z=a(c,d+.016,S);return P[1]+=.045,[E,P,z]},[m,p,v]=_(g/4),[x,M,T]=_((g+1)/4);l.push(...m,...p,...M,...m,...M,...x,...p,...v,...T,...p,...T,...M)}}const u=new me;u.setAttribute("position",new Yt(l,3)),u.computeVertexNormals(),i.add(new qt(u,new Re({color:"#607a7e",side:Ae})));for(let f=0;f<4;f++){const d=[];for(let _=0;_<8;_++){const m=_/4-1,p=m+.25,v=f/4,x=v+.25,M=a(c,m,v),T=a(c,p,v),S=a(c,p,x),E=a(c,m,x);d.push(...M,...T,...S,...M,...S,...E),f===0&&wt(i,r[0],M,T,.105)}const g=new me;g.setAttribute("position",new Yt(d,3)),g.computeVertexNormals(),i.add(new qt(g,new Re({color:r[f%r.length],side:Ae}))),wt(i,r[0],a(c,-1,f/4),a(c,-1,(f+1)/4),.085)}}D(i,r[0],0,n+s+.04,0,o*2+.16,.13,.14);for(const c of[-1,1])wt(i,r[0],[c*o,n+s,0],[c*(o+.13),n+s+.21,0],.11)}function Gu(i,t,e,n){const s=new Lt;wt(s,ye,[0,0,0],[0,-.26,0],.035);for(const o of[-1,1])O(s,"#c4a063",0,-.44+o*.19,0,.12,.12,.055);D(s,"#ce9550",0,-.74,0,.045,.16,.045);const r=Pe(s);r.name="hanging-lantern",J(r,"#ba5040",0,-.44,0,.2,.24,.18).name="silk-shade",r.position.set(t,e+.44,n),i.add(r)}function yc(i,t,e=!1,n=!1){const s=new ei(i,t,12,8),r=new Re({color:e?"#b95843":"#a64f3d",side:Ae});if(n){const l=document.createElement("canvas");l.width=64,l.height=128;const h=l.getContext("2d");h.fillStyle="#a64f3d",h.fillRect(0,0,64,128),h.fillStyle="#d2a05f";for(const u of[6,116])h.fillRect(4,u,56,5);h.beginPath();for(let u=0;u<6;u++)h.lineTo(32+16*Math.cos(u*Math.PI/3),64+16*Math.sin(u*Math.PI/3));h.fill(),r.color.set(16777215),r.map=new gs(l),r.map.colorSpace=Qe}s.translate(e?i/2:0,-t/2,0);const o=s.attributes.position,a=s.attributes.uv;if(e)for(let l=0;l<o.count;l++){const h=a.getX(l),u=1-.93*Math.max(0,(h-.5)*2);o.setY(l,-t*(1-a.getY(l))*u-.08*Math.sin(Math.PI*h))}const c=new qt(s,r);return c.name=e?"corner-pennant":"hanging-banner",c.castShadow=!0,c.receiveShadow=!0,c}function qn(i,t,e,n,s=!1){const r=new Lt;r.position.set(i,0,t);const o=s?2.85:2.1;D(r,zi,0,.2,0,e+.15,.4,o+.12),D(r,s?"#e0ccb0":"#dac3a6",0,n/2+.2,0,e,n,o);for(const a of[-1,1]){for(const l of[-1,1])D(r,Rn,a*(e/2-.06),n/2+.2,l*o/2,.16,n,.15);const c=a*e*.31;D(r,ye,c,n*.56,o*.5+.03,.65,.65,.09).name="paper-window";for(const l of[-.16,.16])D(r,"#d2a871",c+l,n*.56,o*.5+.09,.055,.58,.05);D(r,ie,c,n*.55,o*.5+.1,.67,.07,.06)}if(D(r,ye,0,.72,o/2+.04,.77,1.28,.12),D(r,"#bc9a70",0,.19,o/2+.23,1.13,.18,.55),s){D(r,ie,0,1.7,0,e+.15,.18,o+.15),D(r,ie,0,1.8,o*.5+.3,e+.32,.16,.79);for(let a=0;a<=8;a++)D(r,ie,(a/8-.5)*e,2.09,o/2+.62,.08,.55,.08);D(r,"#ad7851",0,2.35,o/2+.62,e+.18,.1,.12);for(const a of[-1.35,0,1.35])D(r,ie,a,2.7,o/2,.14,1.7,.15);D(r,"#8f5c37",0,2.98,o/2+.12,1.55,.52,.16);for(const a of[-e*.43,e*.43])Gu(r,a,2.77,o*.5+.49)}for(const a of[-e*.4,0,e*.4])D(r,Rn,a,n+.04,o*.5,.28,.16,.3),D(r,"#9a7150",a,n+.16,o*.5,.49,.11,.46);Zn(r,e+.9,o+1.12,n+.26,s?1.18:.87,mi),D(r,"#a06c48",0,n+.21,o*.5+.29,e+.5,.14,.18);for(const a of[-1,1]){const c=a*(e/2+.025);D(r,ie,c,n*.56,0,.08,.8,.92),D(r,"#b59873",c+a*.045,n*.56,0,.04,.62,.73);for(const l of[-.25,0,.25])D(r,ye,c+a*.08,n*.56,l,.045,.64,.045);D(r,ye,c+a*.08,n*.56,0,.05,.06,.75),D(r,"#aa7954",a*e*.32,n+.1,o*.5+.2,.52,.13,.44)}return r}function Ma(i,t,e,n=!1){for(let o=0;o<7;o++){const a=((o+.5)/7-.5)*t,c=o%2?"#ead7a8":e,l=D(i,c,a,1.62,1.68+.47,t/7,.07,1.12);l.rotation.x=.24,D(i,c,a,1.4,1.68+1,t/7,.2,.065)}for(const o of[-1,1])if(O(i,ie,o*(t/2-.08),.86,1.68+.94,.06,.078,1.51,8),wt(i,ie,[o*(t/2-.08),1.15,1.68+.94],[o*(t/2-.08),1.56,1.68+.57],.066),n){const a=o*(t/2-.08),c=o*(t/2+.44),l=1.68+.94;wt(i,ie,[a,1.55,l],[c+o*.04,1.55,l],.07),wt(i,ie,[a,1.28,l],[a+o*.26,1.55,l],.052),Gu(i,c,1.075,l)}}function D_(i){const t=new Lt,e="#4b6266",n="#bc965c";t.position.set(i*1.64,.13,1.48),t.rotation.y=-i*.16;for(const r of[-1,1])J(t,ye,r*.095,.19,.035,.094,.18,.12),J(t,e,r*.19,.79,0,.1,.14,.13);O(t,Rn,0,.45,0,.18,.24,.3,10);for(let r=0;r<3;r++)O(t,r===0?ye:e,0,.57+r*.094,0,.21+r*.009,.23+r*.009,.12,10);D(t,n,0,.56,.21,.095,.07,.04),J(t,"#d3a17b",0,.99,.026,.16,.18,.15),O(t,e,0,1.12,0,.08,.195,.16,12),O(t,n,0,1.047,0,.193,.196,.035,12),J(t,"#a54336",0,1.26,-.045,.067,.13,.094);const s=i*.28;return wt(t,ie,[s,.16,.12],[s,1.66,.12],.05),O(t,Rn,s,1.61,.12,.042,.078,.16,8),O(t,"#bdccca",s,1.79,.12,0,.073,.25,4),wt(t,e,[i*.18,.78,0],[s,.67,.12],.105),J(t,"#d3a17b",s,.67,.12,.063,.063,.06),J(t,ye,-i*.2,.63,.03,.074,.12,.076),t}function tl(i,t=!0){const e=new vi;e.moveTo(-2.85,0),e.lineTo(-1.17,0),e.lineTo(-1.17,1.08),e.absarc(0,1.08,1.17,Math.PI,0,!0),e.lineTo(1.17,0),e.lineTo(2.85,0),e.lineTo(2.66,2.85),e.lineTo(-2.66,2.85),e.closePath();const n=new qt(new Gi(e,{depth:2.05,bevelEnabled:!1,curveSegments:16}),new Re({color:"#968c79"}));n.position.z=-1.05,i.add(n);for(let s=0;s<11;s++){const r=(s+.5)*Math.PI/11,o=D(i,s%2?"#c2b49b":"#b7a88f",1.31*Math.cos(r),1.08+1.31*Math.sin(r),1.035,.3,.38,.14);o.rotation.z=r}for(const s of[-1,1]){t&&i.add(D_(s));for(let o=0;o<3;o++)D(i,"#bcaf98",s*1.3,.19+o*.36,1.035,.28,.34,.14);const r=new Lt;r.position.set(s*1.16,.14,.26),r.rotation.y=-s*.8,i.add(r),D(r,"#823e31",-s*.54,.84,0,1.08,1.7,.16);for(const o of[.4,1.22]){D(r,ye,-s*.54,o,.09,1.06,.085,.05);for(const a of[.23,.55,.86])J(r,"#d1a35d",-s*a,o,.13,.044,.044,.025)}}D(i,"#c0b197",0,2.87,0,5.68,.22,2.37),D(i,"#a76a50",0,3.44,0,3.55,1.03,1.36);for(const s of[-.71,.71]){for(const r of[-1.65,-.57,.57,1.65])D(i,Rn,r,3.46,s,.15,1.04,.16);for(const r of[-1.12,0,1.12]){D(i,ye,r,3.48,s,.61,.49,.12);for(const o of[-.17,0,.17])D(i,"#bc925f",r+o,3.48,s*1.12,.047,.45,.04)}}D(i,ie,0,3.95,0,4.03,.18,1.65),Zn(i,5.48,2.8,3.77,.57,mi),D(i,"#a86246",0,4.38,0,3.65,.78,1.24);for(const s of[-1,1]){D(i,ie,0,4.41,s*.65,3.28,.46,.09);for(const r of[-1.48,-.98,-.49,0,.49,.98,1.48])D(i,Rn,r,4.4,s*.72,.095,.64,.12);D(i,"#c39961",0,4.12,s*.72,3.54,.08,.14)}Zn(i,4.83,2.35,4.77,1.03,mi)}const bc=23,tn=i=>-12.7+1.65*Math.sin((i-2)*.115),rn=i=>2+1.34*Math.exp(-((i+15)**2)/18),Sc=[-4.7,15.1];function wc(i,t){const e=(i-tn(t))/(rn(t)+.68);return Math.max(0,1-e*e)*1.46}function U_(i,t,e){const n=[];for(let a=-20;a<21;a+=.5){const c=a+.5,l=tn(a)-rn(a),h=tn(a)+rn(a),u=tn(c)-rn(c),f=tn(c)+rn(c);n.push(l,.18,a,u,.18,c,h,.18,a,h,.18,a,u,.18,c,f,.18,c),wt(i,"#c5b89c",[l,.31,a],[u,.31,c],.38),wt(i,"#c5b89c",[h,.31,a],[f,.31,c],.38)}const s=new me;s.setAttribute("position",new Yt(n,3)),s.computeVertexNormals();const r={value:0},o=new On({uniforms:{clock:r,night:e},vertexShader:`varying vec2 river; void main(){river=position.xz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 river; uniform float clock; uniform float night;
      void main(){
        float bank=-12.7+1.65*sin((river.y-2.0)*.115);
        float width=2.0+1.34*exp(-pow(abs(river.y+15.0),2.0)/18.0);
        float margin=smoothstep(.48,1.0,abs(river.x-bank)/width);
        float wave=sin(river.y*9.0+sin(river.x*3.1+clock*.28)*1.7-clock*.82);
        float flicker=smoothstep(.84,.98,wave)*smoothstep(.3,.85,sin(river.x*7.0+river.y*2.1));
        vec3 col=mix(vec3(.17,.47,.53),vec3(.36,.63,.58),margin*.8);
        col=mix(col,vec3(.019,.061,.095)+margin*.018,night);
        gl_FragColor=vec4(col+flicker*mix(.11,.045,night),1.);
        #include <colorspace_fragment>
      }`});t.add(new qt(s,o));for(const a of Sc){const c=tn(a),l=rn(a)+.68,h=l/8;for(let u=0;u<16;u++){const f=c-l+u*h,d=f+h,g=.19+wc(f,a),_=.19+wc(d,a),m=D(i,u%3?"#cfbda0":"#bdac91",(f+d)/2,(g+_)/2,a,Math.hypot(h,_-g)+.014,.22,1.95);m.rotation.z=Math.atan2(_-g,h);for(const p of[-.89,.89])wt(i,"#b9aa8c",[f,g+.52,a+p],[d,_+.52,a+p],.115),(u%2===0||u===15)&&D(i,zi,f,g+.26,a+p,.12,.57,.13),wt(i,"#a49880",[f,g-.16,a+p],[d,_-.16,a+p],.25)}}for(const a of[-10,6.5,11.4]){const c=tn(a)+rn(a)-.27;for(let l=0;l<9;l++)D(i,"#aa8057",c,.35,a+l*.23,.97,.14,.22);for(const l of[0,1.84])O(i,ye,c-.46,.4,a+l,.09,.09,.7)}return r}function Lh(i){const t=new Lt,e=[[-1.4,.035,.29],[-1.12,.31,.15],[-.64,.43,.09],[.58,.43,.09],[1.07,.31,.16],[1.43,.026,.34]],n=[],s=[];for(let o=1;o<e.length;o++){const[a,c,l]=e[o-1],[h,u,f]=e[o];n.push(a,l,-c,a,l,c,h,f,u,a,l,-c,h,f,u,h,f,-u);for(const d of[-1,1]){const g=[a,l,d*c],_=[h,f,d*u],m=[h,f-.25,d*u*.59],p=[a,l-.25,d*c*.59];s.push(...g,..._,...m,...g,...m,...p),wt(t,"#80583e",g,_,.075)}}for(const[o,a]of[[n,"#ba946a"],[s,"#704e39"]]){const c=new me;c.setAttribute("position",new Yt(o,3)),c.computeVertexNormals(),t.add(new qt(c,new Re({color:a,side:Ae})))}if(i){const o=new qt(new Ro(.39,.39,1.15,14,1,!0,0,Math.PI),new Re({color:"#c6a875",side:Ae}));o.position.y=.42,o.rotation.set(0,0,Math.PI/2),t.add(o);for(const a of[-.55,.55])for(const c of[-.35,.35])D(t,ie,a,.28,c,.058,.42,.058)}else for(const o of[-.46,.04,.52])J(t,"#b99b6a",o,.24,.03,.28,.18,.25);const r=Wu("#547978",!0,0);return r.scale.setScalar(.68),r.position.set(-.89,.16,0),r.rotation.y=Math.PI/2,t.add(r),wt(t,ie,[-.88,.53,.15],[-1.33,.08,.56],.043),Pe(t)}function N_(i){const t=bc,e="#bbab99",n="#9a9286";function s(o,a,c){const l=c-a,h=(a+c)/2,u=2.77,f=7,d=p=>1.15-.25*p/u;D(o,"#948978",h,u/2,0,l,u,1.74);const g=["#afa28e","#b4a894","#aa9e8b","#b9ac99","#b0a490"];for(let p=0;p<f;p++){const v=p*u/f,x=(p+1)*u/f,M=new vi;M.moveTo(-d(v),v),M.lineTo(d(v),v),M.lineTo(d(x),x-.014),M.lineTo(-d(x),x-.014),M.closePath();const T=new qt(new Gi(M,{depth:l,bevelEnabled:!1}),new Re({color:g[p%g.length]}));T.rotation.y=Math.PI/2,T.position.x=a,o.add(T);const S=1.45;for(let E=a+S*(p%2?.45:.92);E<c-.05;E+=S)for(const P of[-1,1]){const z=D(o,"#9b907e",E,(v+x)/2,P*d((v+x)/2),.025,x-v-.045,.018);z.rotation.x=-P*Math.atan(.25/u)}}D(o,n,h,u,0,l,.12,1.88);const _=Math.ceil(l/1.12),m=l/_;D(o,"#b1a48e",h,u+.27,.79,l,.52,.3),D(o,"#b6aa96",h,u+.16,-.82,l,.3,.22);for(let p=0;p<_;p++){const v=a+(p+.5)*m;D(o,p%3?"#c3b7a1":"#b9ad99",v,u+.074,-.05,m-.028,.055,1.34),D(o,e,v,u+.73,.79,m*.59,.45,.32),D(o,"#c8bba5",v,u+.98,.79,m*.64,.085,.37)}}const r=1.34;for(let o=0;o<4;o++){const a=new Lt;if(a.rotation.y=o*Math.PI/2,a.position.set(t*Math.sin(a.rotation.y),0,t*Math.cos(a.rotation.y)),i.add(a),o===2){s(a,-t+r,t-r);continue}const c=o===0?3.13:r;if(s(a,-t+r,-c),s(a,c,t-r),o!==0)continue;const l=0,h=new Lt;h.position.x=l,a.add(h),tl(h),h.scale.set(1.19,1.1,1.08)}for(const o of[-t,t])for(const a of[-t,0,t]){const c=new Lt;c.position.set(o,0,a),i.add(c);const l=O(c,e,0,1.16,0,1.76,2.04,2.32,4);l.rotation.y=Math.PI/4,c.scale.set(1.14,1.24,1.14),D(c,n,0,2.28,0,2.53,.15,2.53);for(const h of[-1,1])D(c,ye,h*.8,2.55,0,.05,.68,.49),D(c,ie,h*.84,2.87,0,.1,.085,.64);for(const h of[-.6,.6])for(const u of[-.6,.6])O(c,Rn,h,2.55,u,.09,.105,.9);D(c,"#93543d",0,2.38,0,1.58,.63,1.58);for(const h of[-1,1]){D(c,ye,0,2.47,h*.804,1.31,.28,.05);for(const u of[-.59,.59])D(c,Rn,u,2.47,h*.85,.09,.43,.1);D(c,ye,0,2.6,h*.87,.48,.56,.05),D(c,ie,0,2.9,h*.88,.65,.085,.1)}if(Zn(c,2.48,2.48,3,.83,mi),Math.abs(a)===t){O(c,ie,0,4.35,0,.034,.047,1.03,7);const h=yc(.86,.35,!0);h.position.y=4.79,c.add(h)}}}function Wu(i,t,e){const n=new Lt;O(n,i,0,.48,0,.16,.225,.45,9),J(n,i,0,.67,0,.19,.16,.14),wt(n,"#d7bc91",[-.1,.76,.11],[.11,.55,.14],.037),O(n,"#675242",0,.47,0,.193,.198,.062,9);const s=["#d5a37b","#bc8968","#dfb78c"][e%3];J(n,s,0,.9,.02,.155,.18,.15),J(n,"#58493e",0,1.01,-.018,.16,.115,.15),t?O(n,"#c3a06a",0,1.08,0,.045,.26,.14,12):J(n,"#534438",0,1.13,-.065,.084,.091,.085);for(const o of[-1,1])J(n,i,o*.18,.61,.02,.074,.125,.08),J(n,s,o*.19,.49,.045,.062,.068,.065);const r=new Lt;r.add(Pe(n));for(const o of[-1,1]){const a=new Lt;J(a,"#544c40",0,-.115,.02,.077,.145,.09);const c=Pe(a);c.position.set(o*.09,.27,0),r.add(c)}return r}function z_(i,t,e,n){const s=new Lt;s.position.set(i,0,t),D(s,ie,0,.55,0,1.95,.74,.78),D(s,"#b48a59",0,.94,0,2.14,.12,.91);for(const o of[-1,1])D(s,ye,o*.95,.98,-.28,.09,1.95,.09);const r=[[-1.14,-.72],[1.14,-.72],[1.14,.72],[-1.14,.72]];for(let o=0;o<4;o++){const[a,c]=r[o],[l,h]=r[(o+1)%4],u=[];for(let d=0;d<6;d++){const g=p=>[a+(l-a)*p,1.98-.16*Math.sin(Math.PI*p),c+(h-c)*p],_=g(d/6),m=g((d+1)/6);u.push(0,2.36,-.08,..._,...m,..._,_[0],_[1]-.16,_[2],...m,m[0],m[1]-.16,m[2],...m,_[0],_[1]-.16,_[2])}const f=new me;f.setAttribute("position",new Yt(u,3)),f.computeVertexNormals(),s.add(new qt(f,new Re({color:e,side:Ae}))),O(s,ie,a,1.05,c,.043,.056,2.05,7),O(s,"#cfab69",a,2.1,c,.052,.073,.16,7)}for(let o=0;o<3;o++){const a=(o-1)*.62;if(n===3){D(s,ie,a,1.04,0,.54,.1,.57);for(const c of[-.14,.12])J(s,"#a1bcb3",a,1.15,c,.17,.075,.083),O(s,"#78958f",a-.19,1.15,c,0,.079,.13,3).rotation.z=-Math.PI/2}else if(n===2)O(s,["#a36548","#997757","#668480"][o],a,1.15,0,.16,.21,.32),O(s,"#544c42",a,1.32,0,.105,.105,.03);else{D(s,"#92704c",a,1.04,0,.57,.11,.64);for(let c=0;c<5;c++){const l=J(s,(n?["#d8b271","#c69959","#e3bc78"]:["#ab5844","#9ba65b","#d09a44"])[o],a+(c%2-.5)*.17,1.15+(c===4?.1:0),(c%3-1)*.14,.125,.11,n?.195:.12);l.rotation.y=c*.5}}}return s}function F_(){const e=document.createElement("canvas");e.width=e.height=512;const n=e.getContext("2d");let s=73;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),o=[[156,174,111],[163,181,116],[174,186,119],[183,190,125],[188,186,127],[188,177,126]],a=[12,36,95].map(g=>{const _=Float32Array.from({length:(g+1)**2},r);return(m,p)=>{const v=m*g,x=p*g,M=Math.floor(v),T=Math.floor(x),S=T*(g+1)+M,E=v-M,P=x-T,z=E*E*(3-2*E),y=P*P*(3-2*P),A=_[S]+z*(_[S+1]-_[S]),k=_[S+g+1]+z*(_[S+g+2]-_[S+g+1]);return A+y*(k-A)}}),c=n.createImageData(512,512);for(let g=0;g<512;g++){const _=g/512,m=(_-.5)*64,p=tn(m),v=rn(m);for(let x=0;x<512;x++){const M=x/512,T=Math.abs((M-.5)*64-p)-v,S=Math.max(0,1-Math.abs(T)/2.6),E=.54*a[0](M,_)+.32*a[1](M,_)+.14*a[2](M,_)-.1*S,P=Math.min(4.99,Math.max(0,(E-.18)*7.7)),z=Math.floor(P),y=P-z,A=(g*512+x)*4;for(let k=0;k<3;k++)c.data[A+k]=o[z][k]+y*(o[z+1][k]-o[z][k]);c.data[A+3]=255}}n.putImageData(c,0,0);const l=new gs(e);l.colorSpace=Qe,l.repeat.set(1/64,1/64),l.offset.set(.5,.5);const h=document.createElement("canvas");h.width=h.height=512;const u=h.getContext("2d");u.fillStyle="rgb(220,220,220)",u.fillRect(0,0,512,512);for(let g=0;g<6400;g++){const _=r()*512,m=r()*512,p=2+r()**2*12,v=.8+p*.14,x=p*(.55*Math.sin(_*Math.PI/128)+.6*(r()-.5)),M=Math.round(167+r()*86);u.fillStyle=`rgb(${M},${M},${M})`;for(const T of _<16?[0,512]:_>496?[0,-512]:[0])for(const S of m<16?[0,512]:[0]){const E=_+T,P=m+S;u.beginPath(),u.moveTo(E-v/2,P),u.quadraticCurveTo(E+x*.25,P-p*.66,E+x,P-p),u.quadraticCurveTo(E+v*.65,P-p*.35,E+v/2,P),u.fill()}}const f=new gs(h);f.wrapS=f.wrapT=mo,f.anisotropy=4;const d=new Re({map:l});return d.onBeforeCompile=g=>{g.uniforms.grassDetail={value:f},g.fragmentShader=`uniform sampler2D grassDetail;
`+g.fragmentShader,g.fragmentShader=g.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 lawnUv = vMapUv * 16.0;
      float blade = texture2D(grassDetail, lawnUv).r;
      diffuseColor.rgb *= 1.0 + (blade - 0.86) * 1.35;
    `)},d}function O_(){const i=new mc,t=new Lt,e=new Fu(14806262,14271653,1.58),n=new Bu(16771535,3.48);n.position.set(-20,32,11),n.castShadow=!0,i.add(e,n),Object.assign(n.shadow.camera,{left:-33,right:33,top:36,bottom:-36}),n.shadow.camera.updateProjectionMatrix(),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.035,n.shadow.bias=-25e-5;const s=Vu(25.8,.7),r=new vi(s.map(b=>new ot(b.x,-b.z)));for(const[b,I,N]of[["#8c7957",1.28,-1.41],["#c1c58f",.16,-.14]]){const j=new Gi(r,{depth:I,bevelEnabled:!0,bevelSize:.12,bevelThickness:.09,bevelSegments:1}),lt=N>-.2,gt=lt?F_():new Re({color:b}),St=new qt(j,gt);St.rotation.x=-Math.PI/2,St.position.y=N,St.receiveShadow=!0,lt?i.add(St):t.add(St)}const o=(b,I,N,j)=>D(t,"#d9c8a9",b,.105,I,N,.065,j);o(0,2.6,4.35,43.2);for(const b of[10.8,19.4])o(b,.3,2.35,39);for(const b of[-10.6,.2,10.6,19.5])o(15,b,12.9,2.38);for(const b of Sc)o(-11.6,b,18.6,1.9);for(let b=-10;b<=10;b++)for(let I=-7;I<=8;I++){if(Math.abs(b)*.69+Math.abs(I)>11.9)continue;const N=I*1.06+b%2*.23,j=2+b*.9;D(t,["#e2d2b9","#dac8ad","#e4d5be"][Math.abs(I*17+b*11)%3],N,.14,j,1.055,.065,.894)}for(let b=0;b<16;b++)D(t,"#cbbca4",0,.145,12+b*.81,2.85,.06,.79);const a=O(t,"#c9b89d",0,.19,2,1.65,1.71,.11,12);a.rotation.y=Math.PI/12;const c=new Lt;c.position.set(0,.245,2),t.add(c);const l=["#acaa98","#b9b6a2","#a5a594","#c2beaa"].map(b=>new Re({color:b}));for(let b=0;b<3;b++){const I=b===2,N=I?.98:.91,j=I?.64:.68;for(let lt=0;lt<12;lt++){const gt=(lt+b*.5)*Math.PI/6+.009,St=gt+Math.PI/6-.018,Tt=new vi;Tt.absarc(0,0,N,gt,St,!1),Tt.absarc(0,0,j,St,gt,!0),Tt.closePath();const $t=new qt(new Gi(Tt,{depth:I?.15:.21,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1,curveSegments:4}),l[(lt*7+b)%l.length]);$t.rotation.x=-Math.PI/2,$t.position.y=b*.23,c.add($t)}}O(c,"#365e5a",0,.045,0,.68,.68,.035,32);for(const b of[-1,1])D(c,ie,b*.9,.85,-.12,.15,1.7,.18),D(c,ye,b*.9,1.57,-.12,.21,.12,.22);wt(c,ye,[-1.06,1.58,-.12],[1.19,1.58,-.12],.09),O(c,"#916944",0,1.58,-.12,.15,.15,.88,12).rotation.z=Math.PI/2;for(let b=-2;b<=2;b++)O(c,"#c09d69",b*.055,1.58,-.12,.16,.16,.045,12).rotation.z=Math.PI/2;wt(c,ie,[1.19,1.58,-.12],[1.19,1.31,.02],.095),wt(c,ye,[1.19,1.31,.02],[1.41,1.31,.02],.085),wt(c,"#bc9a66",[0,1.55,.035],[0,.9,.035],.035);for(const b of[-1,1])wt(c,ye,[0,.9,.035],[b*.17,.76,.035],.025);O(c,"#956e49",0,.62,.035,.18,.14,.26,12),O(c,"#524735",0,.754,.035,.155,.155,.012,12),O(c,"#62635a",0,.57,.035,.16,.155,.045,12);const h=qn(7.1,6.2,4.45,3.15,!0);h.rotation.y=.4,Ma(h,3.65,"#b76546");for(const b of[-1.65,1.62])J(h,"#96634a",b,.62,1.7,.35,.48,.35),O(h,"#b95543",b,1.04,1.7,.21,.19,.12);D(h,ie,-2.12,2.52,1.9,.1,.12,1.32);const u=yc(.53,1.03);u.rotation.y=Math.PI/2,u.position.set(-2.12,2.47,2.34),h.add(u);const f=qn(-5.6,-7.8,3.95,2.85,!0);Ma(f,3.42,"#779589"),Zn(f,2.75,2.16,3.88,.76,mi);for(const b of[-1,1]){const I=b*1.22;D(f,"#834834",I,.54,1.62,1.05,.76,.62),D(f,"#d7b77a",I,.94,1.62,1.16,.1,.71);for(const N of[-.25,0,.25]){const j=O(f,N===0?"#62aa91":"#ba8056",I+N,1.15,1.62,.07,.17,.29,8);j.rotation.z=N*.46}}const d=qn(16,-4.8,5,2.86,!0);D(d,"#a05540",0,4.31,0,3.38,.96,1.78),Zn(d,4.65,2.82,4.72,1.02,mi);for(const b of[-1,1]){D(d,zi,b*3.85,.55,.72,.34,1.1,4.48),D(d,"#566866",b*3.85,1.14,.72,.48,.15,4.55),D(d,zi,b*2.66,.54,2.9,2.66,1.08,.34),D(d,"#566866",b*2.66,1.11,2.9,2.8,.14,.48),D(d,Rn,b*1.23,1.12,2.9,.24,2.24,.26);for(const I of[-.38,0,.38]){const N=b*2.45+I;O(d,ie,N,1.08,2.05,.046,.05,1.75,7),O(d,"#91a5a0",N,2.07,2.05,0,.11,.35,4)}D(d,ye,b*2.45,1.02,2.05,1.25,.14,.24)}Zn(d,3.05,1.4,2.22,.6,mi),d.rotation.y=.02;const g={value:0},_=new Lt;i.add(_);const m=[],p=[],v=document.createElement("canvas");v.width=128,v.height=64;const x=v.getContext("2d"),M=x.createLinearGradient(0,0,0,64);for(const[b,I]of[[0,"#a61b17"],[.24,"#ee3020"],[.56,"#ff5134"],[.8,"#f13424"],[1,"#b82018"]])M.addColorStop(b,I);x.fillStyle=M,x.fillRect(0,0,128,64),x.fillStyle="rgba(130,12,13,.18)";for(let b=0;b<128;b+=16)x.fillRect(b,0,1,64);const T=new gs(v);T.colorSpace=Qe;const S=new Re({color:"#761b14",emissive:16777215,emissiveMap:T,roughness:1}),E=[],P=document.createElement("canvas");P.width=P.height=64;const z=P.getContext("2d"),y=z.createRadialGradient(32,32,0,32,32,32);for(const[b,I]of[[0,"#fff1bd"],[.14,"rgba(255,192,88,.91)"],[.42,"rgba(255,132,38,.28)"],[1,"rgba(255,101,25,0)"]])y.addColorStop(b,I);z.fillStyle=y,z.fillRect(0,0,64,64);const A=new gs(P);A.colorSpace=Qe;const k=new Au({map:A,color:"#ff705a",opacity:.6,transparent:!0,depthWrite:!1,blending:Js}),G=new un({map:A,color:"#ffc380",transparent:!0,opacity:.27,depthWrite:!1,blending:Js}),Y=new ei(1,1);function tt(b,I,N){const j=new qt(Y,G);j.rotation.x=-Math.PI/2,j.scale.set(N,N*.82,1),j.position.set(b,.26,I),_.add(j)}const V=[];function nt(b){const I=[];b.updateMatrixWorld(!0),b.traverse(N=>{N.name==="paper-window"&&m.push(N.matrixWorld.clone()),["corner-pennant","hanging-banner","hanging-lantern"].includes(N.name)&&I.push(N)});for(const N of I){const j=new Lt;j.matrixAutoUpdate=!1,j.matrix.copy(N.matrixWorld),i.add(j);const lt=j.matrix.elements[12]*.42+j.matrix.elements[14]*.31;if(j.add(N),N.position.set(0,0,0),N.rotation.set(0,0,0),N.scale.setScalar(1),N.name==="hanging-lantern"){p.push(N.getObjectByName("silk-shade"));const te=new sh(k);te.position.set(0,-.44,.06),te.scale.setScalar(1.35),N.add(te),E.push(te),tt(j.matrix.elements[12],j.matrix.elements[14],3.2),V.push(ge=>{N.rotation.z=.072*Math.sin(ge*1.85+lt)+.017*Math.sin(ge*2.9+lt),N.rotation.x=.035*Math.sin(ge*1.62+lt)});continue}const gt=N.geometry,St=gt.attributes.position,Tt=gt.attributes.uv,$t=new Float32Array(St.array),ee=N.name==="corner-pennant";V.push(te=>{for(let ge=0;ge<St.count;ge++){const le=ee?Tt.getX(ge):1-Tt.getY(ge),Bt=te*3.4+lt-le*5+Tt.getX(ge)*.45;St.setZ(ge,le*(.19*Math.sin(Bt)+.05*Math.sin(2*Bt))),St.setY(ge,$t[3*ge+1]+le*.04*Math.cos(Bt))}St.needsUpdate=!0,gt.computeVertexNormals()})}}const Z=[{route:"hero",group:h,height:4.8},{route:"shop",group:f,height:5.1},{route:"tech",group:d,height:6.05}].map(({route:b,group:I,height:N})=>{nt(I);const j=Pe(I);return j.children[0].name=b,i.add(j),{model:j,anchor:new U(I.position.x,N,I.position.z),button:document.querySelector('[data-town-route="'+b+'"]')}});o(0,-16.9,13.4,10.8);for(let b=0;b<6;b++)for(let I=0;I<5;I++)D(t,(b+I)%3?"#d3c4a6":"#dccab0",(I-2)*1.15,.16,-16.45+b*.77,1.13,.055,.75);const _t=qn(0,-20,6.8,3.22,!0);_t.scale.set(1.1,1.08,1.08),_t.position.y=.65,t.add(_t),D(t,"#c0ad8e",0,.45,-20,8,.84,4);for(let b=0;b<4;b++)D(t,"#d2c2a3",0,.17+b*.11,-16.95-b*.32,3.8,.19+b*.22,.4);D(_t,"#a55940",0,4.36,0,4.29,1.12,1.88);for(const b of[-1,1]){for(const I of[-2.68,-1.63,1.63,2.68])O(_t,Rn,I,1.48,b*1.89,.105,.14,2.36,10),O(_t,"#b8aa91",I,.37,b*1.89,.21,.25,.22,8),D(_t,"#bd8657",I,2.76,b*1.89,.5,.18,.43);D(_t,"#ad754a",0,2.94,b*1.89,6.12,.16,.27),D(_t,ie,0,4.45,b*.96,3.9,.59,.085);for(const I of[-1.68,-1.12,-.56,0,.56,1.12,1.68])D(_t,Rn,I,4.45,b*1.02,.1,.75,.1)}Zn(_t,5.5,2.88,4.92,1.27,mi);const $=new Lt;$.position.set(0,0,-11.6),$.scale.setScalar(.76),tl($,!1),t.add($);for(const b of[-1,1]){D(t,zi,b*6.45,.91,-17,.48,1.8,10.9),D(t,zi,b*4.28,.91,-11.6,4.5,1.8,.56),D(t,"#7c8275",b*4.28,1.84,-11.6,4.56,.16,.67);const I=qn(b*5.2,-17.25,6.55,1.6);I.rotation.y=-b*Math.PI/2,t.add(I);for(const N of[-21.85,-12.55]){const j=qn(b*5.92,N,1.52,1.71);j.scale.setScalar(.85),t.add(j)}}for(const[b,I,N,j,lt]of[[-20,-16,3.2,1.85,1.15],[-20,-8.8,3.8,2.17,1.02],[-20,3.8,3.3,2.05,.39],[-20,13,2.67,1.8,1.36],[-16,13,2.4,1.5,.22],[-8,0,2.48,1.95,1.18],[-3.2,-.9,2.08,1.65,.18],[4.8,-8.1,3.13,2.1,-.08],[8.85,-4.4,2.15,2,-.28],[-4.1,8.1,2.5,1.82,.18],[4.5,14.4,2.92,1.8,0],[-5.3,19.5,2.85,1.76,.06],[6.15,19.7,2.38,1.64,-.06],[16.2,-15.8,4.1,2.1,0],[13.8,-14.5,1.88,1.49,0],[14.9,8.3,3.12,2.06,0],[20,4.6,2.22,1.56,.2],[20.2,15.3,2.3,1.61,-.09]]){const gt=qn(b,I,N,j);if(gt.rotation.y=lt,t.add(gt),N>=3&&b!==-20){if(I!==-8.1){const St=qn(N*.53,.28,1.46,j*.77);gt.add(St)}D(gt,"#bd9e74",-.24,.24,1.56,1.95,.22,.85)}if(I===-8.1||I===8.1||I===14.4){Ma(gt,N*.88,I===8.1?"#ac5a46":"#729889",!0),D(gt,ye,0,.84,1.08,N*.78,1.02,.08),D(gt,"#ab7952",0,.54,1.56,N*.89,.65,.7);for(let St=0;St<6;St++){const Tt=(St-2.5)*N*.13;O(gt,St%2?"#ba8753":"#7e9b8d",Tt,1,1.57,.08,.13,.25,7)}}}const Q=new Lt;Q.position.set(9.12,0,-2.51),t.add(Q);for(const b of[-.5,.5])wt(Q,ie,[b-.19,.14,0],[b+.07,1.24,0],.12),wt(Q,ie,[b+.18,.14,.38],[b,1.21,.04],.11);O(Q,"#9b513b",0,1.2,.05,.54,.54,.63,18).rotation.x=Math.PI/2,O(Q,"#d9be8b",0,1.2,.39,.49,.49,.05,18).rotation.x=Math.PI/2;const pt=[[-2.5,-4.6,"#cf7350",0],[1.2,-4.5,"#cba34d",1],[4.3,-4.2,"#638f96",2],[-4.35,2.9,"#739472",1],[-4.3,5.4,"#c78a4e",0],[4.6,.6,"#aa6447",2],[3.9,3.15,"#678c95",3],[1.85,8.2,"#bf734c",1],[-8.2,-3,"#7c9d86",3]];for(const[b,I,N,j]of pt)t.add(z_(b,I,N,j));const xt=new Lt;function W(b,I,N){const j=.5+.5*Math.sin(b*14+I*9);_s(xt,b,I,N,j)}for(const b of[-14,-2.3,2.4,9.2,18.1])W(tn(b)-rn(b)-.84,b,.88+.16*Math.sin(b));for(const[b,I,N]of[[-21,-18,1.1],[-17,-18.8,.8],[-8.6,-17.5,.8],[-21.4,-6,.75],[-18.4,1.1,1],[-16.5,5.8,.77],[-7.7,9.6,.74],[8.8,-18,1],[13,-13,.85],[18.8,-11,.8],[20.7,-3,.85],[11.9,2.2,.77],[18.6,9.8,.76],[9.35,17.9,.8],[-13.9,19.8,.78]])W(b,I,N);for(const b of[-7.75,7.75])W(b,-15.7,1.22);for(const[b,I]of[[-21,-20],[-18.4,-12.1],[-19,-1],[-18.7,8.5],[-19.6,19.5],[-7,11.8],[8.7,11.6],[12,-18.8],[18.8,-13],[12.5,-9],[20.9,-8.4],[13.2,-.6],[20,1.7],[12.6,13],[10,20.3]])W(b,I,.8+.24*Math.abs(Math.sin(b*I)));for(const[b,I]of[[-20,-13.6],[-19,5.6],[-7.8,-9.8],[17.6,-12.9],[13.5,-7.8],[17.1,-1.1],[18,6.8],[12.8,10],[8,16.6],[-6.7,17.8],[-15.4,17.4]])for(let N=0;N<6;N++){const j=Math.cos(N*2.39)*(.44+N*.17),lt=Math.sin(N*2.39)*(.34+N*.12);Ne(t,N%2?"#a3ad71":"#8b9c63",b+j,.28,I+lt,.34,.33+N%3*.09,.38,!0),(N===2||N===4)&&J(t,"#deb375",b+j,.57,I+lt,.078,.062,.075)}for(let b=-19.5;b<20.5;b+=.75)for(const I of[-1,1]){const N=tn(b)+I*(rn(b)+.51),j=tn(b+.75)+I*(rn(b+.75)+.51),lt=D(t,"#c3b496",(N+j)/2,.15,b+.375,1,.09,Math.hypot(j-N,.75)+.02);lt.rotation.y=Math.atan2(j-N,.75)}for(const b of[-20,21])D(t,zi,tn(b),.32,b,2*rn(b)+.45,.46,.35);o(-17.5,3,1.18,31.7);for(const[b,I]of[[-16.7,10.9],[-17.4,11.6],[-18.2,11.6],[-9.4,-10.5],[18.8,8.1]]){D(t,"#ac855a",b,.5,I,.65,.65,.73);for(const N of[-.21,.21])D(t,"#795e43",b+N,.5,I,.055,.67,.75)}for(const[b,I]of[[-8.55,-6.25],[2.06,-8.65],[10.8,6.8],[-1.8,12.6]]){D(t,ie,b-.44,1.79,I,.105,3.4,.105),D(t,ie,b,3.42,I,1,.09,.1);const N=yc(.68,1.24,!1,!0);N.position.set(b,3.39,I+.08),t.add(N)}for(const[b,I]of[[6.2,8.7],[8.1,8.15],[-5.8,-5.8]]){O(t,ie,b,.44,I,.11,.17,.62),O(t,"#aa8052",b,.78,I,.47,.46,.1),O(t,"#a3805e",b,.9,I,.09,.12,.19);for(const N of[-1,1])D(t,ie,b+N*.62,.37,I,.28,.44,.55)}for(const[b,I]of[[-18,16.5],[15.7,-11.6],[14.8,3.55]]){for(const N of[-1.04,0,1.04])D(t,ie,b+N,.46,I,.14,.78,.14);for(const N of[.36,.66])D(t,"#ad895e",b,N,I,2.18,.1,.12)}for(const[b,I]of[[13.15,15.05],[16.9,15.05],[13.15,18.65],[16.9,18.65]]){D(t,"#c9ab68",b,.14,I,3.45,.1,3.26);for(let lt=0;lt<5;lt++)D(t,"#b39a5d",b-1.42+lt*.7,.2,I,.075,.015,3.1);const N=[];for(let lt=0;lt<15;lt++)for(let gt=0;gt<24;gt++){const St=gt*13.7+lt*23.1,Tt=b-1.57+gt*.136+.045*Math.sin(St),$t=I-1.48+lt*.206+.06*Math.cos(St),ee=.57+.13*Math.sin(St*3),te=Tt+.08*Math.cos(lt);N.push(Tt-.025,.2,$t,Tt+.025,.2,$t,te,ee,$t+.04,te-.042,ee-.09,$t+.04,te+.042,ee-.04,$t+.04,te+.055,ee+.13,$t+.07)}const j=new me;j.setAttribute("position",new Yt(N,3)),j.computeVertexNormals(),t.add(new qt(j,new Re({color:"#e0ba66",side:Ae})))}for(const b of[13.25,20.42]){D(t,ie,15,.6,b,7.8,.12,.11);for(let I=11.2;I<19.2;I+=1.5)D(t,ie,I,.42,b,.14,.84,.14)}const et=new Lt;et.position.set(18.6,0,10.9),et.rotation.y=1.24,t.add(et),D(et,ie,0,.58,0,1.09,.14,1.8);for(const b of[-1,1]){const I=O(et,ye,b*.59,.47,0,.44,.44,.11,12);I.rotation.z=Math.PI/2;const N=O(et,"#b28c58",b*.66,.47,0,.18,.18,.13,8);N.rotation.z=Math.PI/2,D(et,"#a68355",b*.5,.82,0,.09,.44,1.8),wt(et,ie,[b*.44,.6,.64],[b*.34,.33,2.03],.095)}for(const b of[-.52,.04,.57])J(et,"#b99a63",0,.86,b,.44,.26,.36);const ut=new Lt;ut.position.set(17.15,0,19.95),ut.rotation.y=1.16,t.add(ut),J(ut,"#996c4b",0,.85,0,.27,.33,.58);const dt=J(ut,"#8e6446",0,1.19,.43,.17,.37,.2);dt.rotation.x=.34,J(ut,"#926747",0,1.43,.64,.15,.17,.25);for(const b of[-1,1]){O(ut,ye,b*.09,1.65,.57,.018,.058,.19,6);for(const I of[-.36,.35])wt(ut,"#77563e",[b*.15,.73,I],[b*.18,.13,I+.055],.098)}J(ut,ye,0,.66,-.54,.09,.32,.11);const At=new Lt;At.position.set(15.7,0,20.6),t.add(At);for(const b of[-.83,.83])for(const I of[-.49,.49])D(At,ie,b,.72,I,.14,1.38,.14);Zn(At,2.46,1.77,1.48,.59,["#a6834c","#b79959","#c7aa66"]),D(At,"#a78350",0,.59,0,1.8,.56,1.05);const Nt=-14.1,Gt=tn(Nt)+rn(Nt)+1.35,Jt=qn(Gt,Nt,2.55,1.64);t.add(Jt);const rt=new Lt;O(rt,ye,0,0,0,.16,.16,1.25).rotation.x=Math.PI/2;for(let b=0;b<12;b++){const I=b*Math.PI/6,N=(b+1)*Math.PI/6,j=Math.cos(I),lt=Math.sin(I);for(const gt of[-.31,.31])wt(rt,ie,[j,lt,gt],[Math.cos(N),Math.sin(N),gt],.11),b%2===0&&wt(rt,ye,[0,0,gt],[j,lt,gt],.083);D(rt,"#ad8157",j,lt,0,.24,.1,.81).rotation.z=I}rt.scale.setScalar(1.24);const L=Pe(rt),yt=76*Math.PI/180,vt=Gt-2.55,ft=Nt+.69;L.position.set(vt,1.38,ft),L.rotation.y=yt,i.add(L);const bt=(Gt-1.26-vt)/Math.sin(yt);wt(t,ye,[vt,1.38,ft],[Gt-1.26,1.38,ft+bt*Math.cos(yt)],.18);const Vt=U_(t,i,g),Ct=Lh(!0);i.add(Ct);let R=-.83;for(const b of[7.6,12]){const I=Lh(!1);I.position.set(tn(b)+rn(b)-.72,.33,b),I.rotation.y=-1.32,i.add(I)}const w=bc+3;D(t,"#b6a78d",0,-.2,w,3.02,.68,3.18);for(let b=0;b<5;b++)for(let I=0;I<3;I++)D(t,(b+I)%3?"#d5c5aa":"#cabb9f",I-.99,.18,w+(b-2)*.62,.98,.12,.606);o(0,bc+.78,2.92,1.62),N_(t);const H=new Lt;H.position.set(0,.3,w),H.scale.setScalar(1.25),H.renderOrder=20,H.rotation.x=-Math.PI/2,i.add(H);const it=new un({color:"#55ead7",transparent:!0,opacity:.56,depthTest:!1,depthWrite:!1});H.add(new qt(new jc(.85,48),it));const ct=new un({color:"#ffdd8a",transparent:!0,depthTest:!1,depthWrite:!1}),st=new un({color:"#b7fff0",transparent:!0,depthTest:!1,depthWrite:!1});H.add(new qt(new Es(.89,.98,48),ct));const zt=new Lt;zt.renderOrder=21,zt.position.z=.012,H.add(zt);for(let b=0;b<4;b++){const I=new qt(new Es(.65,.76,16,1,b*Math.PI/2,1.08),st);I.renderOrder=22,zt.add(I)}const Mt=new U,It=document.getElementById("town-portal"),oe=Hu(xt);nt(t),i.add(Pe(t),oe.model);const mt=new ch(new ei(1,1),new un({color:"#e8bc81"}),m.length),Dt=new pe().makeTranslation(0,0,.53).scale(new U(.9,.9,1)),Xt=document.createElement("canvas");Xt.width=96,Xt.height=128;const jt=Xt.getContext("2d"),Ft=jt.createImageData(96,128);for(let b=0;b<128;b++)for(let I=0;I<96;I++){const N=b/127,j=Math.abs((I-47.5)/48),lt=Math.max(0,1-(j/(.31+.68*N))**2),gt=lt*lt*(1-N)**1.45*Math.min(1,N*22),St=(b*96+I)*4;Ft.data.set([255,199,134,Math.round(255*gt)],St)}jt.putImageData(Ft,0,0);const ae=new gs(Xt);ae.colorSpace=Qe;const Kt=new ch(Y,new un({map:ae,transparent:!0,depthWrite:!1,blending:Js}),m.length),ue=new Fe;m.forEach((b,I)=>{const N=new U(0,0,1).transformDirection(b),j=new U().setFromMatrixPosition(b),lt=2.2+.36*j.y;ue.position.copy(j).addScaledVector(N,lt*.5),ue.position.y=.235,ue.rotation.order="YXZ",ue.rotation.set(-Math.PI/2,Math.atan2(N.x,N.z),0),ue.scale.set(2.15,lt,1),ue.updateMatrix(),Kt.setMatrixAt(I,ue.matrix),mt.setMatrixAt(I,b.multiply(Dt))}),_.add(mt,Kt);const F=new Jc(1,10,8);for(const[b,I]of pt){const N=new qt(F,S);N.position.set(b-.79,1.57,I+.67),N.scale.set(.12,.17,.12),_.add(N),wt(_,ie,[b-.79,1.74,I+.67],[b-.79,1.99,I+.67],.025);const j=new sh(k);j.position.set(b-.79,1.57,I+.67),j.scale.setScalar(.94),_.add(j),tt(b,I+.96,4.7)}for(const[b,I,N]of[[-3,-3,26],[4,4,30],[-4,7,20],[0,-15.8,23],[0,22,28],[16,-2,32],[-18,-8,27],[-18,10,29],[17,-12.5,26],[17,10.6,31]]){const j=new _h(16759664,N,13,2);j.position.set(b,3.8,I),_.add(j)}const K=["#587f76","#a7614e","#6e7793","#ad894f","#7f9161","#a37484"].map((b,I)=>Wu(b,I%2===0,I));for(const[b,[I,N]]of pt.entries()){const j=K[b%K.length].clone();j.position.set(I,.16,N-.82),i.add(j)}const at=[[[-1.4,-10.6],[-1.4,-6.1],[2.85,-6.1],[2.85,-2.3],[1.35,-1.8],[1.35,4.9],[-1.36,5],[-1.36,-2.2],[-1.4,-10.6]],[[0,20.8],[0,11.6],[-1.55,9.9],[-1.55,5.9],[1.45,5.8],[1.45,10.4],[.46,12],[.46,20.8],[0,20.8]],[[-17.5,-4.7],[-7.2,-4.7],[-6.55,-4.7],[-6.55,6.6],[-8,9.4],[-8,15.1],[-19,15.1],[-17.5,15.1],[-17.5,8.1],[-17.5,-4.7]],[[10.8,-10.6],[19.4,-10.6],[19.4,.2],[10.8,.2],[10.8,10.6],[18.5,10.6],[10.8,10.6],[10.8,-10.6]],[[-1.2,-2.45],[6.5,-2.45],[6.5,-.65],[5.95,1.9],[5.95,4.1],[2.2,5.1],[-1.2,5.1],[-1.2,-2.45]]],Rt=Array.from({length:50},(b,I)=>{const N=K[I%K.length].clone();(I<40?i:_).add(N);const j=at[I%at.length].slice();return I%2&&j.reverse(),{model:N,route:j,index:I%(j.length-1),progress:I*.37%1,wait:0,speed:.77+I%4*.11,phase:I*1.7}}),Pt=document.querySelector("#town-night"),ce=document.getElementById("map"),Te=p[0].material,qe=S.color.clone();for(const b of p)b.material=S;const he=new Map,Ge=[];_.traverse(b=>{if(b instanceof _h&&Ge.push({light:b,power:b.intensity}),!(b instanceof qt)||b.material.transparent)return;const I=b.material;let N=he.get(I);N||(N=I.clone(),N.transparent=!0,he.set(I,N)),b.material=N});const Mn=e.color.clone(),gr=e.groundColor.clone(),_r=n.color.clone(),kn=new Zt(11257837),Ps=new Zt(5920357),xr=new Zt(11388650),vr=new Zt(16755570);let We=0;try{We=+(localStorage.getItem("frontier.town.night")==="1")}catch{}let ii=We,si=We,Ls=0;function Is(){ce.classList.toggle("town-night",!!We),Pt.setAttribute("aria-pressed",String(!!We)),Pt.title=We?"切换至白天":"切换至夜晚"}function Mr(b){const I=Ve.smoothstep(b,.2,.92);g.value=b,_.visible=I>0,e.color.lerpColors(Mn,kn,b),e.groundColor.lerpColors(gr,Ps,b),e.intensity=Ve.lerp(1.58,.78,b),n.color.lerpColors(_r,xr,b).lerp(vr,.55*Math.sin(Math.PI*b)),n.intensity=Ve.lerp(3.48,.74,b);for(const{light:N,power:j}of Ge)N.intensity=j*I;for(const N of he.values())N.opacity=I;S.color.lerpColors(Te.color,qe,I),S.emissiveIntensity=I;for(const N of E)N.visible=I>0;k.opacity=.6*I,G.opacity=.27*I,Kt.material.opacity=.23*I,ce.style.setProperty("--town-dusk",(b*100).toFixed(2)+"%")}function yr(b){if(ii===We)return;const I=2e3*Math.abs(We-si),N=Ve.smoothstep(b-Ls,0,I);ii=Ve.lerp(si,We,N),Mr(ii)}Is(),Mr(ii),Pt.onclick=()=>{const b=performance.now();yr(b),si=ii,Ls=b,We=1-We,Is();try{localStorage.setItem("frontier.town.night",String(We))}catch{}};const Ds=166,C=Math.PI*.192,B=Ds*Math.cos(C),X=(b,I,N,{angle:j,zoomCenter:lt,camera:gt})=>{yr(performance.now()),zt.rotation.z+=I*.85,it.opacity=.5+.16*Math.sin(zt.rotation.z*3),L.rotation.z+=I*.42,Vt.value+=I,oe.update(Vt.value);for(const kt of V)kt(Vt.value);R+=I*.071;const St=15.9*Math.sin(R),Tt=15.9*Math.cos(R),$t=tn(St)-.2+.42*Math.cos(R);Ct.position.set($t,.33+.016*Math.sin(R*28),St),Ct.rotation.y=-Math.atan2(Tt,.18975*Math.cos((St-2)*.115)*Tt-.42*Math.sin(R));for(const kt of Rt){if(!g.value&&kt.model.parent===_)continue;const we=kt.route[kt.index],nn=kt.route[kt.index+1];kt.wait<=0?(kt.progress+=I*kt.speed/Math.max(.01,Math.hypot(nn[0]-we[0],nn[1]-we[1])),kt.phase+=I*kt.speed*10):kt.wait-=I;const Ye=Math.min(1,kt.progress),wi=kt.wait>0?0:Math.sin(kt.phase),Se=we[0]+(nn[0]-we[0])*Ye,gn=we[1]+(nn[1]-we[1])*Ye,Us=Sc.some(sn=>Math.abs(sn-gn)<.96)?wc(Se,gn):0;kt.model.position.set(Se,.16+Us+.025*Math.abs(wi),gn),kt.model.rotation.y=kt.wait>0&&we[1]===.17?Math.PI:Math.atan2(nn[0]-we[0],nn[1]-we[1]),kt.model.children[1].rotation.x=wi*.46,kt.model.children[2].rotation.x=-wi*.46,kt.progress>=1&&(kt.progress=0,kt.index=(kt.index+1)%(kt.route.length-1),nn[1]===.17&&(kt.wait=1.7))}const{clientWidth:ee,clientHeight:te}=b.domElement,ge=Math.max(28.6,ee/N*19.6),le=ge*te/ee;gt.position.set(B*Math.sin(j),2+Ds*Math.sin(C),1.6+B*Math.cos(j)),gt.lookAt(0,2,1.6),gt.fov=Ve.radToDeg(2*Math.atan(le/Ds));const Bt=lt.x*ee*gt.zoom/2,De=-lt.y*te*gt.zoom/2+(te-N)/2;gt.setViewOffset(ee,te,Bt,De,ee,te),gt.updateProjectionMatrix(),b.render(i,gt);for(const{button:kt,anchor:we}of Z)Mt.copy(we).project(gt),kt.style.left=(1+Mt.x)*ee/2+"px",kt.style.top=(1-Mt.y)*te/2+"px";Mt.copy(H.position).project(gt),It.style.left=(1+Mt.x)*ee/2+"px",It.style.top=(1-Mt.y)*te/2+"px",It.style.setProperty("--portal-hit-size",Math.max(44,H.scale.x*ee*gt.zoom/ge)+"px")},q=Z.map(b=>b.model.children[0]);return{render:X,pick:b=>{var I;return(I=b.intersectObjects(q,!1)[0])==null?void 0:I.object.name}}}const ho={arrow:{color:"#ffe8a1",force:.5},mage:{color:"#ddb0ff",force:.72},cannon:{color:"#ffbd69",force:1.18},melee:{color:"#fff0bb",force:.61},claw:{color:"#e8a787",force:.55},shield:{color:"#a4efff",force:.94},blast:{color:"#ffae69",force:1.35}},B_={arrow:["#d5ac65","#a8d98c","#ffdc72","#9ae7a0","#ffe5a0"],mage:["#bc89dc","#a9a4ff","#eca8fa","#9debff","#ffe5a1"],cannon:["#6e6356","#df9d58","#ff9952","#ffb14e","#f8d586"],melee:["#fff0bb","#c0dcde","#e9c881","#a4ebe5","#f3aa75"]};function Ec(i,t,e){return i!=="arrow"&&i!=="mage"&&i!=="cannon"&&i!=="melee"?ho[i].color:B_[i][e===void 0?t-1:3+e]}const Ih=.19,qs=.21,Xe=.85,k_=i=>i==="bat"?1.05+.6*Xe:i==="king"?2*Xe:i==="stone"?1.25*Xe:.75*Xe;class H_{constructor(t,e){this.canvas=document.createElement("canvas"),this.ctx=this.canvas.getContext("2d"),this.hits=[],this.swings=[],this.recent=new Map,this.clock=0,this.serial=0,this.stop=0,this.lastStop=-1,this.shake=0,this.shakeAge=1,this.width=1,this.screenHeight=1,this.ratio=1,this.labelScale=1,this.projected=new U,this.camera=e,this.canvas.className="combat-layer",this.canvas.setAttribute("aria-hidden","true"),t.append(this.canvas)}resize(t,e,n){this.width=t,this.screenHeight=e,this.ratio=n,this.labelScale=Ve.clamp(Math.min(t,e)/480,.8,1.15),this.canvas.width=Math.round(t*n),this.canvas.height=Math.round(e*n)}reset(){this.hits.length=this.swings.length=0,this.recent.clear(),this.stop=this.shake=0,this.lastStop=-1,this.clock=0,this.shakeAge=1}attack(t){this.swings.length>=96&&this.swings.shift(),this.swings.push({...t,age:0})}impact(t){const e=ho[t.kind].force,n=t.p.x-t.source.x,s=t.p.z-t.source.z,r=Math.hypot(n,s),o=this.serial++,a={...t,force:e,age:0,dx:r>.01?n/r:-Math.sin(t.facing),dz:r>.01?s/r:-Math.cos(t.facing),lane:(o%5-2)*5,seed:o};this.hits.length>=160&&this.hits.shift(),this.hits.push(a),this.recent.set(t.id,a);const c=.015+e*.033;(this.clock-this.lastStop>.21||this.clock===this.lastStop)&&(this.stop=Math.max(this.stop,c),this.lastStop=this.clock);const l=e*e*1.5;(this.shakeAge>.12||l>=this.shake)&&(this.shake=l,this.shakeAge=0)}get holding(){return this.stop>0}advance(t){const e=Math.min(t,this.stop);this.stop-=e,this.clock+=t,this.shakeAge+=t;for(const n of this.hits)n.age+=t;for(const n of this.swings)n.age+=t;this.hits=this.hits.filter(n=>n.age<.91),this.swings=this.swings.filter(n=>n.age<Ih);for(const[n,s]of this.recent)s.age>.31&&this.recent.delete(n);return t-e}contact(t){return this.recent.get(t)}deathPoses(){return this.recent.values()}pose(t,e){if(t.scale.setScalar(Xe),t.rotation.z=0,!e)return;const n=e.age,s=e.force,r=e.type==="king"?.54:e.type==="stone"?.74:1,o=n<.068?.27+.73*Math.sin(n/.068*Math.PI/2):Math.cos((n-.068)*21)*Math.exp(-(n-.068)*17),a=o*.28*s*r;t.position.x+=e.dx*a,t.position.z+=e.dz*a;const c=n<.045?1:Math.cos((n-.045)*29)*Math.exp(-(n-.045)*17),l=1-.31*s*r*c,h=1/Math.sqrt(l);t.scale.set(h,l,h).multiplyScalar(Xe),t.rotation.z=-.14*s*o*(e.dx*Math.cos(e.facing)-e.dz*Math.sin(e.facing)),e.lethal&&t.scale.multiplyScalar(Math.max(.001,1-Math.max(0,n-.075)/.14))}shakeCamera(){var s;if(this.shakeAge>=.12){(s=this.camera.view)!=null&&s.enabled&&this.camera.clearViewOffset();return}const e=this.shake*(1-this.shakeAge/.12)**2,n=this.shakeAge;this.camera.setViewOffset(this.width,this.screenHeight,Math.cos(n*130)*e,Math.sin(n*154+.7)*e*.68,this.width,this.screenHeight)}pixel(t,e){const n=this.projected.set(t.x,e,t.z).project(this.camera);return{x:(n.x+1)*this.width*.5,y:(1-n.y)*this.screenHeight*.5}}draw(t){const e=this.ctx;e.setTransform(this.ratio,0,0,this.ratio,0,0),e.clearRect(0,0,this.width,this.screenHeight);for(const n of t){if(!["heal","shield","burst","blast"].includes(n.type))continue;const s=n.age/Pc,r=this.pixel(n.p,.18);e.save(),e.translate(r.x,r.y),e.scale(this.labelScale,this.labelScale),e.globalAlpha=Math.sin(Math.PI*Math.min(1,s))*.85;for(let o=0;o<6;o++){const a=o*Math.PI/3+n.p.x,c=5+14*s,l=Math.cos(a)*c,h=Math.sin(a)*c*.5;if(n.type==="heal"){e.fillStyle=o%2?"#a6ecab":"#e3ffd7";const u=h-(9+o%3*4)*s;e.fillRect(l-3,u-1,6,2),e.fillRect(l-1,u-3,2,6)}else n.type==="shield"?(e.strokeStyle="#c1f4ff",e.beginPath(),e.moveTo(l-3,h-6),e.lineTo(l-2,h-1),e.lineTo(l,h+1),e.lineTo(l+2,h-1),e.lineTo(l+3,h-6),e.closePath(),e.stroke()):(e.fillStyle="rgba(99,83,65,.45)",e.beginPath(),e.arc(l,h-9*s,2+4*s,0,Math.PI*2),e.fill(),e.fillStyle=o%2?"#ffbb60":"#fff0af",e.fillRect(1.4*l,h-14*Math.sin(Math.PI*s),2.5,2.5))}e.restore()}for(const n of this.swings){const s=n.age/Ih,r=n.kind==="melee"||n.kind==="claw"||n.kind==="shield",o=this.pixel(n.source,n.height*(r?Xe:1)),a=this.pixel(n.target,.7*Xe),c=Math.atan2(a.y-o.y,a.x-o.x);e.save(),e.translate(o.x,o.y),e.rotate(c),e.globalAlpha=1-s;const l=n.level??1,h=l>1?Ec(n.kind,l,n.branch):ho[n.kind].color;if(e.strokeStyle=e.fillStyle=h,r)e.lineWidth=3*(1-s)+1,e.beginPath(),n.kind==="melee"&&n.branch===0?(e.moveTo(-3,0),e.lineTo(15+7*s,0)):(e.arc(0,0,6+s*11,-1.25+s,1+s),l>=2&&(e.moveTo(0,-5),e.arc(0,0,5+s*6,-Math.PI/2,.9+s))),e.stroke();else if(n.kind==="mage")e.lineWidth=2,e.beginPath(),e.arc(0,0,3+9*s,0,2*Math.PI),e.stroke();else{const u=(n.kind==="arrow"?9:18)*(1-s);e.beginPath(),e.moveTo(-2,-3),e.lineTo(u,0),e.lineTo(-2,3),e.fill()}e.restore()}for(const n of this.hits){const s=this.pixel(n.p,k_(n.type)),r=n.age,o=(n.level??1)>1?Ec(n.kind,n.level??1,n.branch):ho[n.kind].color;if(r<qs){e.save(),e.translate(s.x,s.y),e.globalAlpha=1-r/qs,e.fillStyle=o;const u=n.level??1;if(u>=2){const d=(4+13*r/qs)*this.labelScale;if(e.strokeStyle=o,e.lineWidth=u>=3?2:1,e.beginPath(),n.kind==="mage"){const g=n.branch===0?6:4;for(let _=0;_<=g;_++){const m=_*2*Math.PI/g+r*4;_===0?e.moveTo(d*Math.cos(m),d*Math.sin(m)):e.lineTo(d*Math.cos(m),d*Math.sin(m))}}else n.kind==="arrow"||n.kind==="melee"?(e.moveTo(-d,-d*.7),e.lineTo(d,d*.7),u>=3&&(e.moveTo(d,-d*.7),e.lineTo(-d,d*.7))):(e.ellipse(0,0,d*1.25,d*.55,0,0,Math.PI*2),u>=3&&(e.moveTo(d*.7,0),e.ellipse(0,0,d*.7,d*.3,0,0,Math.PI*2)));e.stroke()}const f=(n.force>=1?9:6)+u-1;for(let d=0;d<f;d++){const g=d*Math.PI*2/f+n.seed*.87,_=2+r/qs*12*n.force,m=_+(1-r/qs)*(6+d%3*3)*n.force;e.save(),e.rotate(g),e.beginPath(),e.moveTo(_,-1.8),e.lineTo(m,0),e.lineTo(_,1.8),e.fill(),e.restore()}e.restore()}const a=Math.max(0,(r-.1)/.81),c=1-(1-a)**3,l=r<.045?.75+.4*r/.045:r<.1?1.15-.15*(r-.045)/.055:1;e.save(),e.translate(s.x,s.y),e.scale(this.labelScale,this.labelScale),e.translate(n.lane*(.45+c),-4-18*c),e.scale(l,l),e.globalAlpha=Math.min(1,Math.max(0,(.91-r)/.24)),e.font="bold "+(n.force>=1?14:12)+"px Georgia,serif",e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=2,e.strokeStyle="#392c29",e.fillStyle=o;const h=String(Math.round(n.amount));e.strokeText(h,0,0),e.fillText(h,0,0),e.restore()}}}const V_={outpost:["#91a76b","#949e88","#d6bd78","fir","ridge","fir","orchard","fir","ridge"],mill:["#aaa56f","#9b9981","#dbbe70","crop","orchard","fir","crop","terrace","orchard"],stones:["#a6a395","#948d89","#bcba98","ruin","ridge","ruin","terrace","ruin","orchard"],beacon:["#999f97","#737f86","#ccd0c2","ridge","fir","ruin","ridge","terrace","fir"],amber:["#b79c70","#907957","#e9ad49","ridge","crystals","ridge","crystals","terrace","crystals"],marsh:["#769986","#738c79","#b9bb79","pool","orchard","pool","terrace","pool","orchard"],salt:["#c4bc9f","#a5aa9e","#eee5cb","crystals","pool","ridge","terrace","crystals","pool"],kiln:["#b78363","#9c6954","#dba579","kiln","ridge","kiln","terrace","kiln","ridge"],orchid:["#99a57b","#918e81","#bb96be","orchard","ruin","orchard","pool","orchard","terrace"],tide:["#819f97","#798e8e","#c5d8c4","ridge","pool","ruin","pool","terrace","ridge"],crown:["#929980","#848779","#b8aa87","ruin","fir","ruin","ridge","terrace","fir"],harvest:["#b5a674","#a19774","#e2be64","crop","orchard","crop","terrace","crop","orchard"],observatory:["#8b889b","#837f91","#adc9d4","ruin","crystals","ridge","crystals","terrace","ruin"],spore:["#8a9d7b","#7c8873","#b76b59","caps","ridge","caps","orchard","caps","terrace"],bell:["#b3c0bc","#8d989d","#e1e6df","fir","ruin","ridge","terrace","fir","ruin"],aerie:["#9ca88d","#90958a","#6b989b","ridge","cloth","fir","terrace","cloth","ridge"],indigo:["#90a490","#879587","#617f9c","cloth","pool","orchard","terrace","cloth","pool"],fossil:["#bda27e","#a08a73","#e5cda1","ridge","bones","ridge","bones","terrace","bones"],lotus:["#8da891","#829889","#dca7a0","orchard","pool","ruin","pool","terrace","pool"],dragonforge:["#998675","#746962","#dc8956","ridge","kiln","crystals","kiln","terrace","ridge"]};function Dh(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){const r=t[n],o=t[s];r.z>i.z!=o.z>i.z&&i.x<r.x+(i.z-r.z)*(o.x-r.x)/(o.z-r.z)&&(e=!e)}return e}function ya(i,t,e,n,s,r){const o=new vi;for(let l=0;l<32;l++){const h=l*Math.PI/16,u=1+.08*Math.sin(3*h+r)+.045*Math.cos(5*h-r),f=e*u*Math.cos(h),d=n*u*Math.sin(h);l?o.lineTo(f,-d):o.moveTo(f,-d)}o.closePath();const a=new Kc(o);a.rotateX(-Math.PI/2);const c=new qt(a,new Re({color:t}));c.position.y=s,i.add(c)}function G_(i,t,[e,n,s],r){if(ya(i,e,2.85,1.95,.025,r),t==="pool"){ya(i,"#769994",2.43,1.57,.042,r),ya(i,"#638985",1.78,1.09,.052,r+1);for(let o=0;o<7;o++){const a=o*.58+r,c=1.9*Math.cos(a),l=1.18*Math.sin(a);O(i,"#9bb689",c,.081,l,.25,.25,.03,12),o%3===0&&O(i,s,c,.17,l,.07,.13,.18,6);for(let h=0;h<3;h++)O(i,"#819465",c*1.23+h*.11,.32,l*1.23,0,.044,.64+h*.13,4).rotation.z=(h-1)*.2}}else if(t==="ridge"||t==="crystals"||t==="terrace")for(let o=0;o<7;o++){const a=(o-3)*.65,c=.55*Math.sin(o*.86+r),l=(t==="ridge"?1.85:t==="terrace"?.48:.8)*(1-.17*Math.abs(o-3));if(Ne(i,n,a,l*.45,c,.96,l,.84),t==="crystals"&&o%2===0){const h=O(i,s,a,l+.36,c,.18,.29,.98,5);h.rotation.z=.2*Math.sin(o+r),O(i,s,a-.1*Math.sin(o+r),l+.98,c,0,.18,.28,5)}else t==="terrace"&&Ne(i,e,a,l+.12,c-.1,.78,.17,.67)}else if(t==="fir"||t==="orchard"||t==="caps")for(const[o,a,c]of[[-1.35,-.28,.88],[.2,-.58,1.2],[1.38,.36,.7],[-.59,.89,.59]])if(t==="fir")_s(i,o,a,c,Math.abs(Math.sin(r+o)));else if(t==="caps"){O(i,"#c5bb96",o,.61*c,a,.2*c,.28*c,1.22*c,9),Ne(i,"#dfc7a0",o,1.18*c,a,.93*c,.18*c,.87*c);const l=O(i,s,o,1.44*c,a,.25*c,1.02*c,.53*c,16);l.rotation.z=.09*Math.sin(o);for(let h=0;h<3;h++)O(i,"#ead39e",o+.37*c*Math.cos(h*2),1.66*c,a+.37*c*Math.sin(h*2),.07,.12,.055,8)}else{O(i,"#826b50",o,.64*c,a,.14*c,.23*c,1.3*c,7);for(let l=0;l<3;l++){const h=l*2.1+r,u=.55*c*Math.cos(h),f=.55*c*Math.sin(h);wt(i,"#826b50",[o,c,a],[o+u,1.65*c,a+f],.13*c);const d=Ot.id==="orchid"?["#a28aa6",s,"#92819c"]:["#839962","#98a873","#71885e"];J(i,d[l],o+u,1.75*c,a+f,.83*c,.64*c,.79*c)}}else if(t==="crop")for(let o=0;o<4;o++){const a=(o-1.5)*.67;D(i,"#958154",0,.08,a,4.1,.12,.42);for(let c=0;c<9;c++){const l=(c-4)*.44,h=.56+.12*Math.sin(c+o);O(i,"#b49a5e",l,h/2,a,.033,.05,h,5),Ne(i,s,l,h,a,.14,.24,.13)}}else if(t==="ruin"){for(let o=0;o<6;o++){const a=o*.49+.25,c=2*Math.cos(a),l=1.45*Math.sin(a)-.5;D(i,n,c,.16,l,.75,.32,.7).rotation.y=-a;for(let h=0;h<o%3+1;h++)O(i,n,c,.53+h*.43,l,.29,.33,.42,7);O(i,s,c,.57+(o%3+.5)*.43,l,.39,.39,.15,7)}for(let o=0;o<3;o++)D(i,n,-1+o*.82,.12,-.84,.72,.22,.44).rotation.y=.16*o}else if(t==="bones")for(let o=0;o<6;o++){const a=(o-2.5)*.69,c=.32*Math.sin(o*.72);Ne(i,s,a,.19,c,.43,.23,.31);for(const l of[-1,1]){const h=.72+.41*Math.sin(o*.63);wt(i,s,[a,.13,c],[a+.12,h*.62,c+l*1.03],.17),wt(i,s,[a+.12,h*.62,c+l*1.03],[a+.22,h,c+l*.74],.12)}}else if(t==="kiln")for(const[o,a,c]of[[-.98,-.24,1],[.91,.31,.72]])O(i,n,o,.57*c,a,.92*c,1.14*c,1.14*c,12),O(i,n,o,1.41*c,a,.39*c,.92*c,.55*c,12),O(i,s,o,1.75*c,a,.45*c,.45*c,.14*c,12),O(i,"#524b44",o,1.83*c,a,.32*c,.32*c,.03*c,12),D(i,"#524b44",o,.42*c,a+.98*c,.63*c,.65*c,.16*c),D(i,s,o,.28*c,a+1.07*c,.41*c,.24*c,.05*c);else if(t==="cloth"){for(const o of[-1.85,1.85])D(i,"#7b674e",o,1.13,0,.14,2.26,.14),wt(i,"#978266",[o,1.08,0],[o,.08,.85],.11);D(i,"#907959",0,2.13,0,3.9,.12,.14);for(let o=0;o<4;o++){const a=(o-1.5)*.83,c=1.06+.3*Math.cos(o+r);D(i,s,a,2.06-c/2,0,.76,c,.06),D(i,"#d2c9ac",a,2.21-c,.037,.76,.07,.035)}}for(let o=0;o<5;o++){const a=r+o*2.4;Ne(i,n,2.43*Math.cos(a),.09,1.56*Math.sin(a),.32,.18,.25)}}function W_(i,t){const e=V_[Ot.id];if(!e)return;const n=pn[pn.length-1],r=Ot.id==="outpost"?13.4:15,o=Ot.seed%360*Math.PI/180,a=[[-.68,-.73,1.02],[-.08,-.78,1.12],[.59,-.74,1.08],[-.58,.72,.91],[.09,.79,.94],[.67,.71,.98],[-.8,-.47,.66],[.81,.43,.66],[-.8,.46,.66],[.8,-.47,.66]],c=[];for(const[h,[u,f,d]]of a.entries()){const g=f*r+.38*Math.cos(o+h),_=.38*Math.sin(h*2.4+o);for(const m of[0,.95,-.95,1.9,-1.9,2.85,-2.85]){const p=u*r+m,v=Qt(p,g);if(Ht(v,n)<2.15+3.23*d||c.some(T=>Ht(T.center,v)<T.radius+1.85*d))continue;const x=[v];for(let T=0;T<16;T++){const S=T*Math.PI/8,E=3.23*d*Math.cos(S),P=2.32*d*Math.sin(S);x.push(Qt(p+E*Math.cos(_)+P*Math.sin(_),g-E*Math.sin(_)+P*Math.cos(_)))}if(!t.some(T=>x.every(S=>Dh(S,T)))||x.some(T=>{const S=Un(T);return Ht(T,Ue(S.d,S.lane))<1.55||xe.some(E=>Ht(E,T)<1.75)}))continue;c.push({center:v,radius:2.35*d});const M=new Lt;M.position.set(p,0,g),M.rotation.y=_,M.scale.setScalar(d),i.add(M),G_(M,e[3+h%6],e,o+h*1.7);break}}const l=["amber","salt","kiln","fossil","dragonforge","stones","beacon"].includes(Ot.id);for(let h=0;h<92;h++){const u=h*2.39996+o,f=Math.cos(u),d=Math.sin(u),g=.71+.18*(.5+.5*Math.sin(h*1.97)),_=r*g/(f**8+d**8)**.125,m=Qt(f*_,d*_);if(Math.abs(m.z)<7.8&&Math.abs(m.x)<12||Ht(m,n)<3||c.some(v=>Ht(v.center,m)<v.radius+.45)||!t.some(v=>[m,Qt(m.x+.8,m.z),Qt(m.x-.8,m.z),Qt(m.x,m.z+.8),Qt(m.x,m.z-.8)].every(x=>Dh(x,v))))continue;const p=Un(m);if(!(Ht(m,Ue(p.d,p.lane))<2.3||xe.some(v=>Ht(v,m)<2.1)))for(let v=0;v<3;v++){const x=m.x+.48*v*Math.sin(u),M=m.z-.48*v*Math.cos(u),T=.19+.14*(1+Math.cos(h+v));if(l||(h+v)%4===0)Ne(i,v===1?e[1]:e[0],x,.16*T,M,T,.55*T,.67*T);else if(J(i,v===1?"#90a277":"#829570",x,.28*T,M,T,.72*T,.85*T),v===1)for(let S=0;S<3;S++)O(i,e[2],x+.12*Math.cos(S*2.1),.15+T*.5,M+.14*Math.sin(S*2.1),.055,.075,.09,6)}}}const Xu=Ot.id==="mill"?Qt(-11,-4.3):Ot.id==="stones"?Qt(-.1,-2.2):Qt(5.7,-4.6);function X_(){const i=new Lt,t=new Lt,e=Xu;if(Ot.id==="mill"){D(i,"#cbbb95",0,.55,0,1.65,1.1,1.32);for(const r of[-.7,.7])D(i,"#886241",r,.68,.68,.12,1.35,.12);for(const r of[-1,1]){const o=D(i,"#a26642",0,1.42,r*.39,1.98,.15,.99);o.rotation.x=r*.52}D(i,"#654c37",.24,.39,.681,.41,.76,.04);for(const r of[-.38,.49])D(i,"#617e79",r,.86,.69,.22,.27,.04);for(let r=0;r<10;r++){const o=r*Math.PI/5,a=o+Math.PI/5;for(const l of[-.15,.15])wt(t,"#6e5139",[l,.72*Math.sin(o),.72*Math.cos(o)],[l,.72*Math.sin(a),.72*Math.cos(a)],.085),r%2===0&&wt(t,"#98724b",[l,0,0],[l,.72*Math.sin(o),.72*Math.cos(o)],.07);const c=D(t,"#bd9059",0,.72*Math.sin(o),.72*Math.cos(o),.48,.11,.2);c.rotation.x=-o}}else if(Ot.id==="stones"){for(let r=0;r<6;r++){const o=r*Math.PI/3,a=Math.cos(o)*.79,c=Math.sin(o)*.79,l=r===2?.45:1.05+r%2*.16;D(i,"#a09d80",a,.11,c,.53,.22,.48);const h=D(i,"#c5c5a5",a,.2+l/2,c,.34,l,.33);h.rotation.y=o,r!==2&&O(i,"#8f9b78",a,l+.25,c,.27,.28,.13,5)}wt(i,"#bac0a0",[.79,1.39,0],[.395,1.46,.685],.29),J(i,"#849b74",-.44,.14,-.58,.43,.23,.24)}else if(Ot.id==="beacon"){for(const r of[-.46,.46])for(const o of[-.46,.46])wt(i,"#78573d",[r*1.35,0,o*1.35],[r,1.55,o],.17);for(const r of[-.5,.5])wt(i,"#a17c52",[-.55,.32,r],[.48,1.29,r],.11),wt(i,"#a17c52",[.55,.32,r],[-.48,1.29,r],.11);D(i,"#ac8254",0,1.47,0,1.48,.18,1.48),O(i,"#605c51",0,1.69,0,.67,.45,.35),J(t,"#de763d",0,.36,0,.43,.6,.4),J(t,"#ffd278",.12,.25,.15,.25,.46,.22);for(const r of[-.8,-.5,-.25])D(i,"#968b73",r,.12,1,.23,.24,.6)}const n=Pe(i),s=t.children.length?Pe(t):t;return n.add(s),n.position.set(e.x,0,e.z),Ot.id==="mill"&&s.position.set(1.04,.59,0),Ot.id==="beacon"&&(s.position.y=1.88),{model:n,update(r){Ot.id==="mill"?s.rotation.x=r*.48:Ot.id==="beacon"&&(s.scale.y=1+.14*Math.sin(r*6)+.07*Math.sin(r*9.2))}}}function q_(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){const r=t[n],o=t[s];r.z>i.z!=o.z>i.z&&i.x<r.x+(i.z-r.z)*(o.x-r.x)/(o.z-r.z)&&(e=!e)}return e}function Y_(i,t,e){const r=new ku().setFromPoints(i.flat().map(d=>new ot(d.x,d.z))),o=Math.ceil(r.getSize(new ot).x/.25)+2,a=Math.ceil((r.max.y-r.min.y)/.25)+2,c=new Uint8Array(o*a),l=d=>Qt(r.min.x+d%o*.25,r.min.y+Math.floor(d/o)*.25),h=d=>{const g=Math.round((d.x-r.min.x)/.25),_=Math.round((d.z-r.min.y)/.25);return g>=0&&g<o&&_>=0&&_<a?_*o+g:-1};for(let d=0;d<c.length;d++){const g=l(d),_=i.some(p=>q_(g,p)),m=t&&t.containsPoint(new ot(g.x,g.z));(_||m)&&xe.every(p=>Ht(g,p)>1.25)&&(c[d]=1)}const u=c.slice();for(let d=0;d<c.length;d++)(!u[d-1]||!u[d+1]||!u[d-o]||!u[d+o])&&(c[d]=0);for(const d of e)d.updateMatrixWorld(!0),d.traverse(g=>{if(!(g instanceof qt))return;g.geometry.boundingBox||g.geometry.computeBoundingBox();const _=g.geometry.boundingBox.clone().applyMatrix4(g.matrixWorld);if(_.max.y<.38||_.min.y>1.05)return;const m=Math.max(0,Math.ceil((_.min.x-.24-r.min.x)/.25)),p=Math.min(o-1,Math.floor((_.max.x+.24-r.min.x)/.25)),v=Math.max(0,Math.ceil((_.min.z-.24-r.min.y)/.25)),x=Math.min(a-1,Math.floor((_.max.z+.24-r.min.y)/.25));for(let M=v;M<=x;M++)c.fill(0,M*o+m,M*o+p+1)});function f(d,g){const _=Math.max(1,Math.ceil(Ht(d,g)/.1));let m=h(d);if(!c[m])return!1;for(let p=1;p<=_;p++){const v=h(Qt(d.x+(g.x-d.x)*p/_,d.z+(g.z-d.z)*p/_));if(!c[v]||!c[Math.floor(m/o)*o+v%o]||!c[Math.floor(v/o)*o+m%o])return!1;m=v}return!0}return(d,g)=>{const _=h(d),m=h(g);if(!c[_]||!c[m])return[];if(f(d,g))return[g];const p=new Int32Array(c.length).fill(-1),v=[_];p[_]=_;for(let S=0;S<v.length&&p[m]<0;S++){const E=v[S];for(const P of[-1,0,1])for(const z of[-1,0,1]){const y=E%o+z,A=E+P*o+z;y<0||y>=o||!c[A]||p[A]>=0||!c[E+z]||!c[E+P*o]||(p[A]=E,v.push(A))}}if(p[m]<0)return[];const x=[g];for(let S=m;S!==_;S=p[S])x.push(l(S));x.push(l(_)),x.reverse();const M=[];let T=d;for(let S=1;S<x.length;S++)f(T,x[S])||(T=x[S-1],M.push(T));return M.push(g),M}}const In=(i,t,e)=>Qt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function Uh(i,t,e){for(let n=0;n<e.length;n++){const s=e[n],r=e[(n+1)%e.length],o=r.x-s.x,a=r.z-s.z,c=t.x*a-t.z*o;if(Math.abs(c)<1e-7)continue;const l=((s.x-i.x)*a-(s.z-i.z)*o)/c,h=((s.x-i.x)*t.z-(s.z-i.z)*t.x)/c;if(l>=0&&h>=0&&h<=1)return{p:Qt(i.x+l*t.x,i.z+l*t.z),edge:n}}throw Error("溪岸未与地形边缘相交")}function j_(i,t,e=!1){const n=[[-9.95,-5.5],[-9.68,-4.2],[-8.83,-3.1],[-8.5,-1.2],[-9.5,.64],[-9.93,2.43],[-9.58,3.7],[-9,4.85],[-8.82,5.8]],s=new Ru(n.map(([$,Q])=>new U($,0,Q))),r=[];let o=0;for(let $=0;$<=28;$++){const Q=$/28,pt=s.getPointAt(Q),xt=s.getTangentAt(Q),W=(e?.76*(1-Math.exp(-((pt.z+1.2)**2)/2.6)):0)+.68+.17*Math.sin(3*Q*Math.PI+.8)+.07*Math.sin(8*Q*Math.PI),et=W*(1+.11*Math.sin(Q*13)),ut=Qt(pt.x-xt.z*W,pt.z+xt.x*W),dt=Qt(pt.x+xt.z*et,pt.z-xt.x*et);r.push({left:ut,right:dt,d:0})}function a($){const Q=$?r[r.length-1]:r[0],pt=s.getTangentAt($?1:0),xt=Qt(pt.x*($?1:-1),pt.z*($?1:-1));return{left:Uh(Q.left,xt,i),right:Uh(Q.right,xt,i)}}const c=a(!1),l=a(!0);r.unshift({left:c.left.p,right:c.right.p,d:0}),r.push({left:l.left.p,right:l.right.p,d:0}),r.forEach(($,Q)=>{Q&&(o+=Ht(In($.left,$.right,.5),In(r[Q-1].left,r[Q-1].right,.5))),$.d=o});function h($,Q){const pt=[$.p];let xt=$.edge;for(;xt!==Q.edge;)xt=(xt+1)%i.length,pt.push(i[xt]);return pt.push(Q.p),pt}const u=h(l.left,c.left),f=h(c.right,l.right),d=[u.concat(r.slice(1,-1).map($=>$.left)),f.concat(r.slice(1,-1).reverse().map($=>$.right))],g=[],_=[];function m($,Q,pt,xt,W,et,ut){const dt=new Zt(ut);for(const[At,Nt]of[[$,W],[Q,W],[pt,et],[$,W],[pt,et],[xt,et]])g.push(At.x,Nt,At.z),_.push(dt.r,dt.g,dt.b)}for(let $=1;$<r.length;$++){const Q=r[$-1],pt=r[$];for(const xt of["left","right"]){const W=xt==="left"?"right":"left",et=In(Q[xt],Q[W],.09),ut=In(pt[xt],pt[W],.09);m(Q[xt],pt[xt],ut,et,0,-.09,"#9caa6c"),m(et,ut,In(pt[xt],pt[W],.23),In(Q[xt],Q[W],.23),-.09,-.32,"#a29879")}}for(const $ of[c,l]){const Q=$.left.p,pt=$.right.p,xt=W=>Qt(W.x*.96,W.z*.96);m(Q,pt,xt(pt),xt(Q),-.15,-1.48,"#92826b")}const p=new me;p.setAttribute("position",new Yt(g,3)),p.setAttribute("color",new Yt(_,3)),p.computeVertexNormals();const v=new Lt,x=new qt(p,new a_({vertexColors:!0,side:Ae}));x.receiveShadow=!0,v.add(x);const M=[],T=[],S=[],E=[],P=[],z=[-.96,-.59,-.13,.34,.68,.96],y=new Zt("#91c6bb"),A=new Zt("#4c9fad"),k=new Zt("#76bbc0");function G($,Q,pt=!1){const xt=E.length;z.forEach((W,et)=>{const ut=In($.left,$.right,(W+1)/2);M.push(ut.x,Q,ut.z),E.push(W),P.push($.d);const dt=Ve.smoothstep(Math.abs(W+.09*Math.sin($.d*.85)),.38,.97),At=A.clone().lerp(y,dt*.88);if(pt&&At.lerp(k,.75),T.push(At.r,At.g,At.b),xt&&et){const Nt=xt+et,Gt=z.length;S.push(Nt-Gt-1,Nt-1,Nt-Gt,Nt-1,Nt,Nt-Gt)}})}r.forEach($=>G($,-.111));const Y=r[r.length-1],tt=E.length;for(const[$,Q]of[[.12,.05],[.24,.32],[.32,.83],[.34,1.36]]){const pt=xt=>Qt(xt.x+$*xt.x/12,xt.z+$*xt.z/9);G({left:pt(Y.left),right:pt(Y.right),d:o+Q},-.111-Q,!0)}const V=new me,nt=new Yt(M,3);nt.setUsage(jf),V.setAttribute("position",nt),V.setAttribute("color",new Yt(T,3)),V.setIndex(S),V.computeVertexNormals();const Z=new qt(V,new Re({vertexColors:!0,flatShading:!0,roughness:.85,side:Ae}));Z.receiveShadow=!0,v.add(Z);for(const[$,Q,pt]of[[4,-.74,.31],[5,-.8,.16],[9,.85,.25],[17,.56,.29],[18,.72,.17],[23,-.86,.39],[24,-.65,.18],[28,.85,.25]]){const xt=r[$],W=In(xt.left,xt.right,(Q+1)*.5);if(Ne(t,"#909987",W.x,-.07,W.z,pt,.52*pt,pt*.76),$%2===0){const et=Q<0?xt.left:xt.right;for(let ut=0;ut<3;ut++){const dt=O(t,"#899958",et.x+.06*ut,.13,et.z+.04*ut,0,.045,.26+.08*ut,3);dt.rotation.z=.16*(ut-1)}}}const _t=[];if(e)for(const[$,Q]of[[4,1],[20,0],[24,1],[26,0]]){const pt=r[$],xt=Q?pt.right:pt.left;for(let At=0;At<5;At++){const Nt=At*2.4,Gt=xt.x+.23*Math.cos(Nt),Jt=xt.z+.24*Math.sin(Nt),rt=.5+.09*(At%3);O(t,"#70814c",Gt,rt/2-.07,Jt,.018,.025,rt,5),O(t,"#88673e",Gt,rt-.07,Jt,.048,.048,.18,6);const L=O(t,"#899b58",Gt+.06,.15,Jt,0,.044,.49,3);L.rotation.z=.26*Math.cos(Nt)}if($!==20&&$!==24)continue;const W=new Lt;J(W,"#788749",0,.09,0,.13,.1,.19),J(W,"#92a55b",0,.14,.13,.15,.09,.12);for(const At of[-1,1])J(W,"#536a42",At*.13,.055,-.08,.095,.065,.14),J(W,"#40503b",At*.082,.211,.16,.03,.029,.028);const et=Pe(W);v.add(et);const ut=In(pt.left,pt.right,Q?1.12:-.12),dt=r[$+1];_t.push({model:et,start:ut,end:In(dt.left,dt.right,Q?1.13:-.13)})}return{land:d,rimArcs:[u,f],model:v,update($){_t.forEach(({model:Q,start:pt,end:xt},W)=>{const et=($+W*2.6)%12,ut=et>=6,dt=Math.min(1,et%6/.38),At=ut?1-dt:dt;Q.position.set(pt.x+(xt.x-pt.x)*At,.012+.24*Math.sin(Math.PI*dt),pt.z+(xt.z-pt.z)*At),Q.rotation.y=Math.atan2(xt.x-pt.x,xt.z-pt.z)+(ut?Math.PI:0)});for(let Q=0;Q<E.length;Q++){const pt=E[Q],xt=P[Q],W=1-.64*pt*pt,et=.026*Math.sin(xt*3.9-$*3.6+pt*1.7)+.012*Math.sin(xt*6-$*4.5-pt*2.1);Q<tt?nt.setY(Q,M[Q*3+1]+et*W):nt.setZ(Q,M[Q*3+2]+et*W*.8)}nt.needsUpdate=!0}}}const js=[Qt(-2.1,6.65),Qt(7.4,3.85)],Z_=i=>js.some(t=>Ht(i,t)<1.45);function Nh(i,t){const e=new Lt,n=J(e,t,.21*i,0,.11,.25,.045,.21);return n.rotation.y=-.34*i,J(e,t,.14*i,0,-.13,.17,.039,.14),J(e,"#efd186",.28*i,.028,.13,.09,.021,.069),Pe(e)}function K_(i){const t=new Lt;J(t,"#605046",0,0,0,.048,.055,.2);const e=Pe(t),n=Nh(-1,i),s=Nh(1,i);return e.add(n,s),e.scale.setScalar(.42),{model:e,flap(r){n.rotation.z=-r,s.rotation.z=r}}}function ba(i){const t=i?"#bd693a":"#e9d7af",e=i?"#f0d2a3":"#fff0cf",n=new Lt,s=new Lt,r=new Lt;J(n,t,0,.3,0,i?.25:.3,.3,i?.55:.38);for(const l of[-1,1])if(J(n,t,l*.18,.2,-.17,.16,.22,.2),J(n,i?"#694538":e,l*.17,.087,.24,.098,.09,.16),J(s,"#403830",l*.137,.055,.147,.038,.046,.035),i)O(s,t,l*.13,.22,-.04,0,.113,.29,3);else{const h=J(s,t,l*.118,.32,-.03,.084,.28,.074);h.rotation.z=-l*.19;const u=J(s,"#d89f91",l*.135,.34,.025,.043,.186,.032);u.rotation.z=-l*.19}if(J(s,t,0,0,0,.23,.215,.22),J(s,e,0,-.07,.17,.15,.11,i?.22:.11),J(s,"#584236",0,-.045,i?.34:.26,.052,.04,.048),i){const l=J(r,t,0,.1,-.26,.19,.17,.43);l.rotation.x=.24,J(r,e,0,.185,-.58,.13,.12,.2)}else J(r,e,0,.055,-.05,.15,.15,.15);const o=Pe(n),a=Pe(s),c=Pe(r);return a.position.set(0,i?.53:.57,i?.37:.24),c.position.set(0,.32,i?-.42:-.32),o.add(a,c),{model:o,head:a,tail:c}}function J_(i){const t=new Lt,e=[ba(!1),ba(!1)],n=ba(!0);e[0].model.scale.setScalar(.6),e[1].model.scale.setScalar(.46),n.model.scale.setScalar(.6);const s=[];for(const a of i)if(a.z>-3&&s.every(c=>Ht(a,c)>3.6)&&s.push(a),s.length===4)break;const r=s.map((a,c)=>K_(["#c77b38","#b785c1","#e2b448","#79a9c0"][c]));for(const a of[...e,n,...r])t.add(a.model);function o(a){e.forEach((u,f)=>{const d=(a+f*2.4)%10,g=d<5?0:1,_=d-g*5,m=Math.min(1,_/1.5),p=Math.abs(Math.sin(m*2*Math.PI)),v=g?1-m:m;u.model.position.set(js[0].x+(v-.5)*1.18+f*.46,.015+.18*p,js[0].z+f*.51+v*.23),u.model.rotation.y=(g?-1.76:1.38)+.12*Math.sin(a+f),u.model.rotation.x=-.15*Math.sin(m*4*Math.PI),u.head.rotation.y=m===1?.47*Math.sin(2*a+f):0,u.head.rotation.x=.12*Math.sin(a*2.1+f)});const c=a%14,l=Math.min(1,c%7/2.8),h=c<7?l:1-l;n.model.position.set(js[1].x+.55*h,.015+.042*Math.abs(Math.sin(l*4*Math.PI)),js[1].z+.94*h),n.model.rotation.y=c<7?.53:.53+Math.PI,n.head.rotation.y=l===1?.55*Math.sin(a*1.5):0,n.tail.rotation.y=.35*Math.sin(a*2.6),r.forEach((u,f)=>{const d=a*1.8+f*1.67,g=s[f];u.model.position.set(g.x+.48*Math.sin(d),.79+.18*Math.sin(d*1.4),g.z+.32*Math.sin(2*d)),u.model.rotation.y=Math.atan2(.48*Math.cos(d),.64*Math.cos(2*d)),u.flap(.66+.62*Math.sin(a*15.3+f))})}return o(0),{model:t,update:o}}let nr=17;function He(){return nr=nr*1664525+1013904223>>>0,nr/4294967296}function Sa(i,t,e,n,s){const r=[],o=t.map((c,l)=>{const h=t[Math.max(0,l-1)],u=t[Math.min(t.length-1,l+1)],f=Ht(h,u)||1;return[Qt(c.x-(u.z-h.z)*e/f,c.z+(u.x-h.x)*e/f),Qt(c.x+(u.z-h.z)*e/f,c.z-(u.x-h.x)*e/f)]});for(let c=1;c<o.length;c++)for(const l of[o[c-1][0],o[c][0],o[c][1],o[c-1][0],o[c][1],o[c-1][1]])r.push(l.x,s,l.z);const a=new me;a.setAttribute("position",new Yt(r,3)),a.computeVertexNormals(),i.add(new qt(a,new Re({color:n,side:Ae})))}function $_(i,t){const e=new Lt,n=pn[pn.length-1],s=pn[pn.length-2];e.position.set(n.x,0,n.z),e.rotation.y=Math.atan2(s.x-n.x,s.z-n.z),i.add(e),e.scale.setScalar(.72),tl(e,t)}function Q_(i=!0){nr=17;const t=new Lt,e=new Lt,n=Vu(),s=n.flatMap((x,M)=>{const T=n[(M+n.length-1)%n.length],S=n[(M+1)%n.length];return[0,.25,.5,.75,1].map(E=>{const P=.18*(1-E)**2,z=.18*E**2;return Qt(x.x+P*(T.x-x.x)+z*(S.x-x.x),x.z+P*(T.z-x.z)+z*(S.z-x.z))})}),r=[],o=[];function a(x,M,T,S){r.push(...x,...M,...T);const E=new Zt(S);for(let P=0;P<3;P++)o.push(E.r,E.g,E.b)}const c=A_,l=["outpost","mill"].includes(Ot.id)?j_(s,t,Ot.id==="mill"):{land:[s],rimArcs:[[...s,s[0]]],model:new Lt,update:x=>{}};for(const x of l.land){const M=$n.triangulateShape(x.map(T=>new ot(T.x,T.z)),[]);for(const[T,S,E]of M){const P=x[T],z=x[S],y=x[E];a([P.x,0,P.z],[y.x,0,y.z],[z.x,0,z.z],Ot.grass)}}for(const x of l.rimArcs)for(let M=0;M<x.length-1;M++){const T=x[M],S=x[M+1],E=[T.x,0,T.z],P=[S.x,0,S.z],z=[S.x*.995,-.38,S.z*.995],y=[T.x*.995,-.38,T.z*.995];a(E,P,z,Ot.id==="stones"?"#a29489":Ot.id==="beacon"?"#98a6b1":"#85965f"),a(E,z,y,Ot.id==="stones"?"#a29489":Ot.id==="beacon"?"#98a6b1":"#83945d");const A=[T.x*.96,-Mc,T.z*.96],k=[S.x*.96,-Mc,S.z*.96],G=c[Math.floor(M/18)%c.length];a(y,z,k,G),a(y,k,A,G)}const h=new me;h.setAttribute("position",new Yt(r,3)),h.setAttribute("color",new Yt(o,3)),h.computeVertexNormals();const u=new qt(h,new Re({vertexColors:!0,flatShading:!0,side:Ae}));u.receiveShadow=!0,u.castShadow=!0,nr=Ot.seed;for(const x of sr)Sa(t,x.points,.87,Qr[0],.04),Sa(t,x.points,.77,Qr[1],.052),Sa(t,x.points,.6,Qr[2],.058);if(sr.length>1&&O(t,Qr[2],pn[0].x,.054,pn[0].z,.78,.78,.012,24),Ot.id==="stones")I_(t);else for(let x=0;x<105;x++){const M=pn[Math.floor(He()*pn.length)];J(t,Ot.id==="beacon"?"#a5a9ac":x%2?"#c4a974":"#f0d8a8",M.x+(He()-.5)*1.1,.069,M.z+(He()-.5)*1.1,.08+He()*.09,.018,.07)}const f=["mill","outpost"].includes(Ot.id)?new ku(new ot(-9.65,-1.84),new ot(-7.35,-.56)):null;if(f){for(let x=0;x<11;x++)D(t,x%2?"#bc925c":"#cba16a",-9.55+x*.21,.14,-1.2,.19,.15,1.64);for(const x of[-2.01,-.39]){D(t,"#906f45",-8.5,.47,x,2.31,.11,.12);for(const M of[-9.32,-7.74])D(t,"#866240",M,.34,x,.16,.7,.16)}}const d=[];if(Ot.id==="outpost"){const x=M=>(Ot.id==="outpost"||Ht(M,Xu)>2)&&xe.every(T=>Ht(M,T)>1.42)&&Ht(Ue(Ea(M)),M)>1.65&&!(M.x<-6.4&&M.x>-11.1&&Math.abs(M.z+1.2)<1.5);for(let M=0;M<210;M++){const T=(He()-.5)*28,S=(He()-.5)*17;if((T/14.2)**2+(S/9)**2>.89||!x(Qt(T,S))||Math.hypot(T-10.8,S+3)<2.5||Math.hypot(T+11.9,S+1)<2)continue;const E=Z_(Qt(T,S));if((S<-4||T<-10||T>9||S>5.7)&&He()>.28){const P=(.57+He()*.68)*(S>4?.78:1),z=He();!E&&(Ot.id==="outpost"||xe.every(y=>Ht(y,Qt(T,S))>2.35))&&_s(e,T,S,P,z)}else if(He()>.65){const P=t.children.length;for(let z=0;z<3;z++)Ne(t,z%2?"#9da697":"#aeb5a3",T+He()*.42,.15,S+He()*.4,.26+He()*.32,.24+He()*.36,.3);E&&t.remove(...t.children.slice(P))}else{const P=t.children.length;J(t,"#71975a",T,.22,S,.43,.31,.38);for(let z=0;z<3;z++)J(t,"#eed28a",T+He()*.42,.35,S+He()*.4,.074,.085,.07);E?t.remove(...t.children.slice(P)):d.push(Qt(T,S))}}for(let M=0;M<140;M++){const T=(He()-.5)*27,S=(He()-.5)*16;if(!((T/14)**2+(S/8.7)**2>.94||!x(Qt(T,S))))for(let E=0;E<3;E++){const P=O(t,M%4?"#8fa75f":"#d4bc6a",T+E*.065,.09,S,0,.045,.22+E*.042,3);P.rotation.z=(E-1)*.28}}for(let M=0;M<9;M++){const T=M*Math.PI/8;Ne(t,M%2?"#7a8873":"#909780",-12.1,.25+Math.sin(T)*1.56,-1+Math.cos(T)*1.17,.78,.62,.58)}Ne(t,"#344b42",-12.45,.68,-1,.48,1.06,1.18);for(const[M,T,S]of[[-5.8,-5.05,2.3],[.2,6.35,2.7],[5.7,-4.65,1.4]])if(!(Ot.id!=="outpost"&&![0,.5,1].every(E=>x(Qt(M+E*S,T))))){for(let E=0;E<=3;E++)D(t,"#9a7952",M+E*S/3,.37,T,.13,.72,.13);for(const E of[.26,.56])D(t,"#b99462",M+S/2,E,T,S,.096,.1)}}else L_(t);W_(t,l.land),$_(t,i);const g=Pe(t),_=T_(Ot.id);_&&g.add(_.model);const m=["mill","stones","beacon"].includes(Ot.id)?X_():void 0;m&&g.add(m.model);const p=e.children.length?Hu(e):void 0;p&&g.add(p.model);const v=Ot.id==="outpost"?J_(d):void 0;return v&&g.add(v.model),g.add(u,l.model),{findHeroPath:Y_(l.land,f,m?[t,e,m.model]:[t,e]),rim:s,model:g,update(x){_==null||_.update(x),m==null||m.update(x),p==null||p.update(x),l.update(x),v==null||v.update(x)}}}const zh=i=>{i.add(new Fu(16774617,10332300,1.85));const t=new Bu(16769975,2.35);return t.position.set(-9,20,12),i.add(t),t},Fh=Math.atan2(30,15),Oh=.8;function Bh(i,t,e){return new qt(i,new On({uniforms:{tint:{value:new Zt(t)}},transparent:!0,depthTest:e,depthWrite:!1,vertexShader:`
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
      }`}))}class tx{constructor(t,e){this.host=t,this.renderer=new wg({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.scene=new mc,this.camera=new yo,this.waveMarkers=[],this.entrances=(Qn.length?Qn:[sr[0]]).map(g=>g.points[0]),this.callWave=()=>{},this.markers=[],this.structures=xe.map(()=>null),this.keys=xe.map(()=>""),this.icons={},this.pools=new Map,this.counts=new Map,this.resources=new Map,this.lastEnvironmentTime=-1,this.ray=new h_,this.plane=new jn(new U(0,1,0),0),this.pointer=new Map,this.moved=!1,this.previewRange=0,this.anchor=(g,_)=>{},this.dismiss=()=>{},this.selected=-1,this.ground=g=>{},this.heroSelected=!1,this.selectHero=()=>{},this.heroPosition=null,this.select=g=>{},this.hover=null,this.aim=!1,this.battleControls={angle:0,zoomCenter:new ot,camera:this.camera},this.introElapsed=null,this.townControls={angle:0,zoomCenter:new ot,camera:new fn(20,1,1,300)},this.environment=Q_(!e),this.feedback=new H_(t,this.camera);const n=this.renderer;n.setPixelRatio(Math.min(devicePixelRatio,1.65)),n.setClearColor(0,0),n.shadowMap.enabled=!0,n.shadowMap.type=Qh;const s=n.domElement;s.id="battlefield",this.host.prepend(s);const r=new mc;zh(r);const o=new yo(-1.7,1.7,1.7,-1.7,.1,40);n.setSize(156,156,!1);for(const g of[...Object.keys(Me),...fo,"goblin","wolf","orc","bat","stone","king"]){let _=Ca(g)?$r(!0,"soldier",1,void 0,g):g in Me?Th(g):Ch(g);r.add(_);const m=new bi().setFromObject(_),p=m.getCenter(new U),v=m.getSize(new U).length()*.425;o.left=o.bottom=-v,o.top=o.right=v,o.position.copy(p).add(new U(3,2.3,5)),o.lookAt(p),o.updateProjectionMatrix(),n.render(r,o),this.icons[g]=s.toDataURL(),r.remove(_)}const a=zh(this.scene);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-19,right:19,top:18,bottom:-18}),a.shadow.bias=-7e-4,a.shadow.normalBias=.035,this.scene.add(this.environment.model);const c=new qt(new ei(150,150),new o_({opacity:.18}));c.rotation.x=-Math.PI/2,c.position.y=-Mc-.04,c.receiveShadow=!0,this.scene.add(c),xe.forEach((g,_)=>{const m=new Lt;O(m,"#8b876c",0,.092,0,.99,1.04,.18,8),O(m,"#ded0a6",0,.2,0,.9,.97,.14,8),O(m,"#afa784",0,.282,0,.72,.75,.04,8);const p=Pe(m);p.position.set(g.x,0,g.z),this.scene.add(p);const v=document.createElement("button");v.className="marker",v.setAttribute("aria-label","建造点 "+(_+1)),v.textContent="+",t.append(v),v.onclick=x=>{const M=v.getBoundingClientRect(),T=Math.hypot(x.clientX-M.left-M.width/2,x.clientY-M.top-M.height/2);x.detail&&T>8&&this.hitsHero(x.clientX,x.clientY,8)?this.selectHero():this.select(_)},this.markers.push(v)});for(let g=0;g<this.entrances.length;g++){const _=document.createElement("button");_.type="button",_.className="wave-entry",_.hidden=!0,_.onclick=()=>this.callWave(),t.append(_),this.waveMarkers.push(_)}const l=new un({color:16374386,transparent:!0,opacity:.85,depthWrite:!1});this.ring=new qt(new Es(.978,1,80),l),this.ring.rotation.x=-Math.PI/2,this.scene.add(this.ring);for(const g of fo)this.resources.set(g,$r(!0,"soldier",1,void 0,g));const h=new Lt;v_(h,0,0,0,"#49869a"),this.resources.set("rallyFlag",Pe(h));for(const g of["soldier","pike","hammer"])this.resources.set(g,$r(!1,g));const u=new Lt,f=new ei(1,1);for(const g of[3426361,9820787]){const _=Bh(f,g,!1);_.renderOrder=10+u.children.length,u.add(_)}this.resources.set("allyBar",u);const d=new un({color:16776688});for(const g of Object.keys(di)){const _=Pe(Ch(g)),m=_.clone();m.traverse(p=>{p instanceof qt&&(p.material=d)}),this.resources.set(g,_),this.resources.set("white-"+g,m)}for(const[g,_]of Object.entries({arrow:12753478,mage:12814591,cannon:4279883}))this.resources.set(g,new qt(new Lo(g==="arrow"?.082:.15),new un({color:_})));for(const[g,_]of Object.entries({blast:16747060,burst:16756038,heal:7332003,kill:16768113,build:16504193,shield:9165294,move:12971681,leak:16737619})){const m=new qt(new Es(.8,1,28),new un({color:_,side:Ae,transparent:!0,depthWrite:!1}));m.rotation.x=-Math.PI/2,this.resources.set("fx"+g,m)}for(const[g,_]of[["bar",4540736],["health",13588807]]){const m=Bh(f,_,!0);m.renderOrder=g==="bar"?8:9,this.resources.set(g,m)}this.inputs(),this.camera.zoom=1.15,new ResizeObserver(()=>this.resize()).observe(t),this.resize()}selectAnchor(t){const e=this.markers[t];e&&this.anchor(parseFloat(e.style.left)||50,parseFloat(e.style.top)||50)}hitsHero(t,e,n){if(!this.heroPosition||this.aim||this.heroSelected||this.host.classList.contains("mission-home"))return!1;const s=this.heroPosition,r=this.host.getBoundingClientRect(),o=new U(s.x,.07,s.z).project(this.camera),a=new U(s.x,.07+1.8*Xe,s.z).project(this.camera),c=r.left+(1+o.x)*r.width/2,l=r.top+(1-a.y)*r.height/2,h=r.top+(1-o.y)*r.height/2,u=Math.max(n,(h-l)*.45+n*.35);return Math.hypot(t-c,e-Ve.clamp(e,l,h))<=u}findHeroPath(t,e){return this.environment.findHeroPath(t,e)}drawTown(t,e){(this.town??(this.town=O_())).render(this.renderer,t,e,this.townControls)}frameMissionPreview(){this.camera.zoom=.765,this.battleControls.zoomCenter.x=.36/this.camera.zoom,this.resize()}startBattleIntro(){this.introElapsed=matchMedia("(prefers-reduced-motion: reduce)").matches?Oh:0}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.feedback.resize(t,e,this.renderer.getPixelRatio()),this.updateCamera(t/e))}updateCamera(t){const e=Fh+this.battleControls.angle,n=Math.cos(e),s=Math.sin(e),r=Math.max(...this.environment.rim.map(c=>Math.abs(c.x*n-c.z*s))),o=Math.max(25.42,2*r/(.92*t));Object.assign(this.camera,{left:(this.battleControls.zoomCenter.x-1)*o*t/2,right:(this.battleControls.zoomCenter.x+1)*o*t/2,top:(this.battleControls.zoomCenter.y+1)*o/2,bottom:(this.battleControls.zoomCenter.y-1)*o/2,near:.1,far:100});const a=Math.hypot(30,15);this.camera.position.set(a*Math.sin(e),.11+a*Math.tan(Ve.degToRad(34.5)),a*Math.cos(e)),this.camera.lookAt(0,.11,0),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}point(t,e){const n=this.host.getBoundingClientRect();this.ray.setFromCamera(new ot((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.camera);const s=new U;return this.ray.ray.intersectPlane(this.plane,s),Qt(s.x,s.z)}inputs(){const t=this.renderer.domElement,e=p=>{var v;return p instanceof Element?(v=p.closest("[data-town-route]"))==null?void 0:v.dataset.townRoute:void 0};for(const p of Array.from(document.querySelectorAll("[data-town-route]")))p.onclick=v=>{v.detail===0&&(location.hash=p.dataset.townRoute)};const n=()=>this.host.classList.contains("town-open"),s=()=>this.host.classList.contains("mission-home")&&!n(),r=()=>n()?this.townControls:this.battleControls,o=()=>{n()||this.updateCamera(this.host.clientWidth/this.host.clientHeight)},a=p=>p===t||!!e(p)||p instanceof Element&&!!p.closest(".marker, .wave-entry");this.host.addEventListener("contextmenu",p=>{a(p.target)&&p.preventDefault()}),this.host.addEventListener("wheel",p=>{if(p.target!==t&&!e(p.target)&&!(p.target instanceof Element&&p.target.closest(".marker"))||(p.preventDefault(),s()))return;this.introElapsed=null;const v=this.host.getBoundingClientRect(),x=p.deltaMode===WheelEvent.DOM_DELTA_LINE?16:p.deltaMode===WheelEvent.DOM_DELTA_PAGE?v.height:1,M=r(),T=M.camera.zoom,S=Ve.clamp(T*Math.exp(-p.deltaY*x*.0018),.6,3);if(T===S)return;const E=1/T-1/S;M.zoomCenter.x+=((p.clientX-v.left)/v.width*2-1)*E;const P=n()?document.getElementById("town-page").clientHeight/2:v.height/2;M.zoomCenter.y+=2*(P-(p.clientY-v.top))/v.height*E,M.zoomCenter.clampScalar(-.9,.9),M.camera.zoom=S,o(),this.aim&&(this.hover=this.point(p.clientX,p.clientY))},{passive:!1});const c=p=>sr.some(({points:v})=>v.slice(1).some((x,M)=>{const T=v[M],S=x.x-T.x,E=x.z-T.z,P=Math.max(0,Math.min(1,((p.x-T.x)*S+(p.z-T.z)*E)/(S*S+E*E||1)));return Math.hypot(p.x-T.x-P*S,p.z-T.z-P*E)<.96}));let l=null,h=0,u=0;const f=new Map;let d=null;const g=()=>{if(d=null,f.size!==2)return;const[p,v]=[...f.values()],x=r();d={span:Math.max(1,Ht(p,v)),bearing:Math.atan2(v.z-p.z,v.x-p.x),zoom:x.camera.zoom,yaw:x.angle,center:x.zoomCenter.clone()}},_=p=>p.target===t||!!e(p.target)||p.target===document.body;document.body.addEventListener("pointerdown",p=>{if(p.pointerType==="mouse"&&p.button===2){if(s()||!a(p.target))return;p.preventDefault(),this.introElapsed=null,t.setPointerCapture(p.pointerId),this.pointer.set(p.pointerId,Qt(p.clientX,p.clientY)),this.moved=!0,l="pan",h=p.clientX,u=p.clientY;return}if(p.button!==0||((_(p)||p.target instanceof Element&&p.target.closest(".marker"))&&(this.introElapsed=null),!_(p)))return;p.target.setPointerCapture(p.pointerId),this.pointer.set(p.pointerId,Qt(p.clientX,p.clientY)),this.moved=this.pointer.size>1,p.pointerType==="touch"&&(f.set(p.pointerId,Qt(p.clientX,p.clientY)),g());const v=this.point(p.clientX,p.clientY),x=n()||p.target!==t||!c(v)&&xe.every(M=>Ht(M,v)>=1.15);l=null,x&&!this.moved&&!this.aim&&this.selected<0&&(s()?l=p.pointerType==="mouse"&&p.shiftKey?null:"rotate":p.pointerType==="mouse"?l=p.shiftKey?"pan":"rotate":l=p.shiftKey?"rotate":"pan",h=p.clientX,u=p.clientY)}),document.body.addEventListener("pointermove",p=>{p.target===t&&(this.hover=this.point(p.clientX,p.clientY));const v=r(),x=this.pointer.get(p.pointerId);if(x){if(f.has(p.pointerId)&&f.set(p.pointerId,Qt(p.clientX,p.clientY)),d){const[M,T]=[...f.values()];v.angle=d.yaw+Math.atan2(T.z-M.z,T.x-M.x)-d.bearing,s()||(v.camera.zoom=Ve.clamp(d.zoom*Ht(M,T)/d.span,.6,3),v.zoomCenter.copy(d.center).multiplyScalar(d.zoom/v.camera.zoom)),o();return}if(Ht(x,Qt(p.clientX,p.clientY))>=6&&(this.moved=!0),this.moved&&l){const M=this.host.clientWidth,T=this.host.clientHeight,S=p.clientX-h,E=p.clientY-u;l==="rotate"?v.angle-=S*Math.PI/M:(v.zoomCenter.x-=2*S/(M*v.camera.zoom),v.zoomCenter.y+=2*E/(T*v.camera.zoom),v.zoomCenter.clampScalar(-.9,.9)),h=p.clientX,u=p.clientY,o()}}});const m=p=>{this.pointer.delete(p.pointerId)&&(f.delete(p.pointerId)&&g(),this.moved=!0,l=null)};document.body.addEventListener("pointercancel",m),document.body.addEventListener("lostpointercapture",m),document.body.addEventListener("pointerup",p=>{if(!this.pointer.delete(p.pointerId)||(f.delete(p.pointerId)&&g(),l=null,this.moved))return;if(n()){let T=e(p.target);if(!T&&p.target===t&&this.town){const S=t.getBoundingClientRect();this.ray.setFromCamera(new ot(2*(p.clientX-S.left)/S.width-1,1-2*(p.clientY-S.top)/S.height),this.townControls.camera),T=this.town.pick(this.ray)}T&&(location.hash=T);return}const v=this.point(p.clientX,p.clientY),x=p.target===t&&(v.x/15)**2+(v.z/9.5)**2<=1,M=x?xe.findIndex(T=>Ht(T,v)<1.15):-1;if(this.aim){x?this.ground(v):this.dismiss();return}if(p.target===t&&this.hitsHero(p.clientX,p.clientY,p.pointerType==="mouse"?20:26)){this.selectHero();return}if(M>=0){this.select(M);return}if(this.selected>=0){c(v)&&x?this.ground(v):this.dismiss();return}if(this.heroSelected&&p.target===t){this.ground(v);return}})}take(t){let e=this.pools.get(t);e||(e=[],this.pools.set(t,e));const n=this.counts.get(t)||0;if(this.counts.set(t,n+1),!e[n]){e[n]=this.resources.get(t).clone();const s=e[n];t.startsWith("fx")&&s instanceof qt&&(s.material=s.material.clone()),this.scene.add(s)}return e[n].visible=!0,e[n]}drawAllyBar(t,e,n,s){if(this.host.classList.contains("mission-home"))return;const r=(this.camera.top-this.camera.bottom)/(this.camera.zoom*this.host.clientHeight),o=Ve.clamp((s?1.4:1)/r,s?28:20,s?48:34),a=s?6:5,c=this.take("allyBar");c.quaternion.copy(this.camera.quaternion),c.position.set(t.x,.07,t.z),c.translateY(-(a/2+1)*r);const[l,h]=c.children,u=(o-2)*Ve.clamp(e/n,0,1);l.scale.set(o*r,a*r,1),h.scale.set(u*r,(a-1.5)*r,1),h.position.x=(u-o+2)*r/2}updateWaveMarkers(t){const n=t.phase==="rest"||t.phase==="ready"?Kn[t.wave].reduce((o,a)=>o+a[1],0):0,s=this.entrances.length,r=t.phase==="rest"?String(Math.max(0,Math.ceil(t.rest))):"";this.waveMarkers.forEach((o,a)=>{const c=(a-t.seq%s+s)%s;if(o.hidden=c>=n,o.hidden)return;const l=this.entrances[a],h=new U(l.x,.5,l.z).project(this.camera);o.style.left=`clamp(24px, ${(h.x+1)*50}%, calc(100% - 24px))`,o.style.top=`clamp(46px, ${(1-h.y)*50}%, calc(100% - 7px))`,o.style.setProperty("--remaining",(t.phase==="rest"?t.rest/fe.rest:1)*100+"%"),o.disabled=t.paused,o.textContent!==r&&(o.textContent=r);const u="入口 "+(a+1)+"，"+(r?"剩余 "+r+" 秒，提前":"")+"开始第 "+(t.wave+1)+" 波";o.title!==u&&(o.title=u,o.setAttribute("aria-label",u))})}draw(t,e){if(this.introElapsed!==null){this.introElapsed+=e;const a=Ve.smoothstep(this.introElapsed,0,Oh);this.battleControls.angle=-Fh*a,this.camera.zoom=Ve.lerp(1.15,1.38,a),this.battleControls.zoomCenter.x=.05*a/this.camera.zoom,this.updateCamera(this.host.clientWidth/this.host.clientHeight),a===1&&(this.introElapsed=null)}this.feedback.shakeCamera(),this.host.classList.contains("mission-home")||this.updateWaveMarkers(t),t.time!==this.lastEnvironmentTime&&(this.environment.update(t.time),this.lastEnvironmentTime=t.time),this.counts.clear(),xe.forEach((a,c)=>{const l=t.slots[c],h=l?l.type+l.level+(l.branch??""):"";if(this.keys[c]!==h){const d=this.structures[c];if(d&&(this.scene.remove(d),d.traverse(g=>{g instanceof qt&&g.geometry.dispose()})),this.structures[c]=null,l){const g=Pe(Th(l.type,l.level,l.branch));g.scale.setScalar(Yh),g.position.set(a.x,.28,a.z),this.structures[c]=g,this.scene.add(g)}this.keys[c]=h}const u=new U(a.x,l?1.15:.39,a.z).project(this.camera),f=this.markers[c];c===this.selected&&this.anchor((u.x+1)*50,(1-u.y)*50),f.style.left=(u.x+1)*50+"%",f.style.top=(1-u.y)*50+"%",f.classList.toggle("built",!!l),f.classList.toggle("chosen",c===this.selected),f.classList.toggle("off",this.aim),f.title=(l?l.branch===void 0?Me[l.type].name:Ks[l.type][l.branch].name:"建造点")+" "+(c+1)});const n=this.selected>=0&&!this.aim,s=this.aim?this.hover:xe[this.selected];if(this.ring.visible=!!s&&(n||this.aim),this.ring.visible&&s){this.ring.position.set(s.x,.12,s.z);const a=t.slots[this.selected];this.ring.scale.setScalar(this.aim?3:a?po(a):this.previewRange||1.2)}if(this.host.classList.contains("mission-home")){this.heroPosition=null,this.renderer.render(this.scene,this.camera);return}for(const a of t.enemies){const c=this.feedback.contact(a.id),l=this.take(c&&c.age<.075?"white-"+a.type:a.type);if(l.position.set(a.p.x,(a.type==="bat"?1.05:.07)+Math.abs(Math.sin(t.time*7+a.id))*.07,a.p.z),l.rotation.y=a.facing,this.feedback.pose(l,c),a.hp<a.max||a.type==="king"){const h=a.type==="king"?3.4:a.type==="stone"?2:1.6;for(const u of["bar","health"]){const f=this.take(u);f.position.copy(l.position),f.position.y+=h*Xe+(u==="health"?.009:0),f.quaternion.copy(this.camera.quaternion),f.scale.set((u==="bar"?1:Ve.clamp(a.hp/a.max,0,1))*Xe,.092,1),u==="health"&&(f.translateX((f.scale.x-Xe)/2),f.translateZ(.015))}}}for(const a of this.feedback.deathPoses()){if(!a.lethal||a.age>=.215)continue;const c=this.take(a.age<.075?"white-"+a.type:a.type);c.position.set(a.p.x,a.type==="bat"?1.05:.07,a.p.z),c.rotation.y=a.facing,this.feedback.pose(c,a)}const r=t.hero;if(this.heroPosition=r.hp>0?r.p:null,r.hp>0){const a=r.p,c=this.take(t.heroId);if(c.position.set(a.x,.07,a.z),c.scale.setScalar(Xe),c.rotation.y=r.facing,Ah(c,t.heroId==="forge"?"hammer":t.heroId==="frost"?"pike":"soldier",r,t.time),this.drawAllyBar(a,r.hp,t.profile.hp,!0),this.heroSelected){const l=this.take("fxmove");l.material.opacity=1,l.position.set(a.x,.09,a.z),l.scale.setScalar(.88*Xe)}}const o=new Set;t.armies.forEach(a=>{var u;if(a.march&&!o.has(a.home)){o.add(a.home);const f=Ue(a.march.goal,a.march.goalLane),d=this.take("rallyFlag");d.position.set(f.x,.07,f.z),d.rotation.y=this.camera.rotation.y}if(a.hp<=0)return;const c=(u=t.slots[a.home])==null?void 0:u.branch,l=a.level===1?a.role:a.role+a.level+(c??"");this.resources.has(l)||this.resources.set(l,$r(!1,a.role,a.level,c));const h=this.take(l);h.position.set(a.stance.x,.06,a.stance.z),h.scale.setScalar(.65*Xe),h.rotation.y=a.facing,Ah(h,a.role,a,t.time),this.drawAllyBar(a.stance,a.hp,fe.soldierHP*a.level,!1)});for(const a of t.shots){if(a.type==="barracks")continue;const c=a.t/a.duration,l=a.type+a.level+(a.branch??"");if(!this.resources.has(l)){const u=this.resources.get(a.type);this.resources.set(l,new qt(u.geometry,new un({color:Ec(a.type,a.level,a.branch)})))}const h=(a.type==="mage"?3:0)+(a.level-1)*2;for(let u=0;u<=h;u++){const f=Math.max(0,c-u*.045),d=this.take(l);d.position.set(a.a.x+(a.b.x-a.a.x)*f,(a.launchHeight??Ta)*(1-f)+.68*Xe*f+(a.type==="cannon"?2.6:.36)*Math.sin(Math.PI*f),a.a.z+(a.b.z-a.a.z)*f);const g=(1-u/(h+1))*(1+.16*(a.level-1));a.type==="arrow"?(d.lookAt(a.b.x,.68*Xe,a.b.z),d.scale.set(.55*g,.55*g,(a.branch===1?5:3.6)*g)):(d.scale.setScalar(g),a.type==="mage"&&a.level>=3&&u>0&&(d.position.x+=.16*Math.cos(12*f+u),d.position.y+=.16*Math.sin(12*f+u)))}}for(const a of t.fx){const c=this.take("fx"+a.type),l=a.age/Pc;c.material.opacity=1-Ve.smoothstep(l,.22,1),c.position.set(a.p.x,.12+a.age*.15,a.p.z),c.scale.setScalar(.22+(a.type==="blast"?4.5:a.type==="shield"?4:2.2)*.7*(1-(1-l)**3))}this.pools.forEach((a,c)=>{for(let l=this.counts.get(c)||0;l<a.length;l++)a[l].visible=!1}),this.renderer.render(this.scene,this.camera),this.feedback.draw(t.fx)}}const kh={market:{bpm:94,roots:[50,55,52,50,55,57,52,50],melody:[[74,0,76,78,81,0,78,76],[74,71,0,69,71,0,74,0],[76,0,78,81,83,81,0,78],[76,74,0,0,69,0,71,0],[78,81,0,83,86,0,83,81],[81,0,78,76,74,76,0,69],[71,74,76,0,78,76,74,71],[74,0,0,0,0,69,71,0]]},campaign:{bpm:72,roots:[48,53,45,55,48,53,50,55],melody:[[67,0,0,69,72,0,0,0],[69,0,67,0,65,0,0,0],[64,0,67,0,69,0,72,0],[71,0,0,0,67,0,0,0],[72,0,0,74,76,0,0,0],[77,0,76,0,72,0,69,0],[74,0,69,0,65,0,0,0],[67,0,0,0,62,0,0,0]]},garrison:{bpm:86,roots:[50,53,48,55,50,46,48,45],melody:[[69,0,0,65,67,69,0,0],[72,0,69,0,65,0,0,0],[67,0,64,67,72,0,0,0],[70,0,69,0,67,0,0,0],[74,0,72,0,69,0,65,0],[65,0,67,0,70,0,0,0],[72,0,67,0,64,67,0,0],[69,0,64,0,61,0,0,0]]},battle:{bpm:112,roots:[50,50,46,48,50,53,48,45],melody:[[62,0,65,0,69,67,65,0],[62,0,0,65,69,0,72,0],[70,0,65,0,62,0,65,0],[67,0,63,65,67,0,0,0],[69,0,72,0,74,72,69,0],[72,0,69,0,65,0,69,0],[67,0,70,0,72,0,67,0],[69,0,64,0,61,0,0,0]]}};class ex{constructor(){this.scene=null,this.step=0,this.next=0}set(t,e){if(e===this.scene)return;if(window.clearInterval(this.timer),this.bus){const r=this.bus,o=r.context.currentTime;r.gain.cancelScheduledValues(o),r.gain.setTargetAtTime(0,o,.034),window.setTimeout(()=>r.disconnect(),220),this.bus=void 0}if(this.scene=e,!t||!e)return;const n=t.createGain();this.bus=n,n.connect(t.destination),n.gain.setValueAtTime(0,t.currentTime),n.gain.linearRampToValueAtTime(.25,t.currentTime+.35),this.step=0,this.next=t.currentTime+.035;const s=()=>{if(t.state==="running")for(this.next=Math.max(this.next,t.currentTime+.005);this.next<t.currentTime+.2;)this.beat(t,n,e,this.next,this.step++),this.next+=30/kh[e].bpm};s(),this.timer=window.setInterval(s,60)}beat(t,e,n,s,r){const o=kh[n],a=Math.floor(r/8)%8,c=r%8,l=o.roots[a],h=o.melody[a][c],u=30/o.bpm;function f(d,g,_,m,p,v=0){const x=t.createOscillator(),M=t.createGain();x.type=m,x.frequency.setValueAtTime(440*2**((d-69)/12),s),v&&x.frequency.exponentialRampToValueAtTime(v,s+g),M.gain.setValueAtTime(1e-4,s),M.gain.exponentialRampToValueAtTime(_,s+p),M.gain.exponentialRampToValueAtTime(1e-4,s+g),x.connect(M).connect(e),x.onended=()=>{x.disconnect(),M.disconnect()},x.start(s),x.stop(s+g+.01)}n==="market"?(h&&(f(h,u*1.9,.32,"triangle",.013),f(h+12,u*.7,.065,"sine",.008)),c%2===0&&f(l+[0,7,12,7][c/2],u*2.2,.2,"sine",.014),(c===3||c===7)&&f(82,.055,.07,"triangle",.004,360)):n==="campaign"?(h&&f(h,u*3.2,.32,"sine",.09),(c===0||c===4)&&f(l-12,u*4.4,.2,"triangle",.11),c%2===0&&f(l+[12,19,24,19][c/2],u*2.3,.17,"triangle",.018)):n==="garrison"?(h&&f(h,u*1.9,.32,"triangle",.065),c%2===0&&f(l+[0,7,12,7][c/2],u*1.8,.21,"sine",.018),(c===0||c===6)&&f(44,.16,.2,"sine",.008,48)):(h&&f(h,u*1.7,.28,"triangle",.035),c%2===0&&f(l-(c===6?5:12),u*1.6,.3,"triangle",.015),[0,3,4,6].includes(c)&&f(41,.17,c===0?.43:.2,"sine",.005,43))}}const nx={arrow:["triangle",960,270,.075,3400,.028],mage:["sine",360,1080,.15,0,.036],cannon:["triangle",135,36,.2,950,.065],melee:["triangle",530,160,.08,2600,.03],claw:["sawtooth",260,90,.065,1850,.019],shield:["triangle",740,185,.15,2200,.04],blast:["sawtooth",310,54,.18,1150,.034]},ix={arrow:["triangle",310,78,.085,1700,.053],mage:["sine",790,212,.135,2700,.047],cannon:["triangle",104,34,.205,1250,.074],melee:["square",170,56,.075,2050,.031],claw:["triangle",210,65,.09,1700,.036],shield:["triangle",230,61,.14,1300,.061],blast:["triangle",95,29,.25,1050,.08]};class sx{play(t,e){const[n,s]=e.split("-"),r=(n==="hurt"?ix:nx)[s];if(!r)return;const[o,a,c,l,h,u]=r,f=t.currentTime,d=t.createGain(),g=t.createOscillator();if(d.gain.setValueAtTime(1e-4,f),d.gain.exponentialRampToValueAtTime(u,f+.003),d.gain.exponentialRampToValueAtTime(1e-4,f+l),g.type=o,g.frequency.setValueAtTime(a,f),g.frequency.exponentialRampToValueAtTime(c,f+l),g.connect(d).connect(t.destination),g.start(f),g.stop(f+l+.004),g.onended=()=>{g.disconnect(),d.disconnect()},!h)return;if(!this.noise){this.noise=t.createBuffer(1,Math.ceil(t.sampleRate*.3),t.sampleRate);const v=this.noise.getChannelData(0);for(let x=0;x<v.length;x++)v[x]=Math.random()*2-1}const _=t.createBufferSource(),m=t.createBiquadFilter(),p=t.createGain();_.buffer=this.noise,m.type=n==="hurt"?"lowpass":"bandpass",m.frequency.setValueAtTime(h,f),m.frequency.exponentialRampToValueAtTime(h*.28,f+l),p.gain.setValueAtTime(u*.9,f),p.gain.exponentialRampToValueAtTime(1e-4,f+l*.82),_.connect(m).connect(p).connect(t.destination),_.start(f),_.stop(f+l),_.onended=()=>{_.disconnect(),m.disconnect(),p.disconnect()}}}class qu{constructor(){this.best=0,this.sound=!0,this.last=new Map,this.score=new ex,this.combatAudio=new sx,this.records={};try{const t=JSON.parse(localStorage.getItem("frontier.watch")||"{}");this.records=t.schemaVersion===2&&t.records&&typeof t.records=="object"?t.records:{outpost:t.best||0},this.sound=t.sound!==!1,this.best=this.bestFor(Ot.id)}catch{}}bestFor(t){return Math.max(0,Math.min(3,Number(this.records[t])||0))}save(t){try{const e=JSON.parse(localStorage.getItem("frontier.watch")||"{}");e.schemaVersion===2&&Object.assign(this.records,e.records)}catch{}this.best=Math.max(this.best,this.bestFor(Ot.id),t),this.records[Ot.id]=this.best;try{localStorage.setItem("frontier.watch",JSON.stringify({schemaVersion:2,records:this.records,sound:this.sound}))}catch{}}toggle(){this.sound=!this.sound,this.save(this.best),this.play("build")}music(t){this.score.set(this.audio,this.sound&&this.audio?t:null)}unlockAudio(){if(this.sound)try{const t=this.audio??(this.audio=new AudioContext);t.state!=="running"&&t.resume().catch(()=>{})}catch{}}play(t){var e;if(!(!this.sound||!((e=navigator.userActivation)!=null&&e.hasBeenActive)))try{const n=this.audio??(this.audio=new AudioContext);n.state==="suspended"&&n.resume();const s=t.startsWith("attack-")?"attack":t.startsWith("hurt-")?"hurt":"event",r=s+(t.endsWith("-blast")||t.endsWith("-cannon")?"-heavy":"");if(n.currentTime-(this.last.get(r)??-1)<.055)return;if(this.last.set(r,n.currentTime),s!=="event"){this.combatAudio.play(n,t);return}const o=n.createOscillator(),a=n.createGain();o.type=t==="burst"||t==="blast"?"triangle":"sine",o.frequency.value={build:470,kill:620,wave:305,burst:95,blast:75,heal:740,leak:145}[t]||410,o.frequency.exponentialRampToValueAtTime(o.frequency.value*(t==="build"?1.6:.6),n.currentTime+.13),a.gain.setValueAtTime(.037,n.currentTime),a.gain.exponentialRampToValueAtTime(2e-4,n.currentTime+.19),o.connect(a).connect(n.destination),o.start(),o.stop(n.currentTime+.2)}catch{}}}const Wt=i=>document.getElementById(i);document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=xs(i.dataset.icon));const Ce=window.frontierPlatform??new qu;let ht=new Jh(Rc(),uo(Cc(Ce))),vn=-1,Ts="",Tc=!1;const cn=new URLSearchParams(location.search).get("level")!==Ot.id,re=new tx(Wt("map"),cn),ur=Wt("dialog"),Pn=new af(Wt("wheel"),Wt("catalog"),re.icons),el=[...ht.profile.skills,"王国援军","皇家轰炸"],rx=[...ht.profile.icons,"army","bomb"],ox=[...ht.profile.tips,"点选道路，召唤三名临时士兵","点选区域，造成范围伤害"];Wt("map").setAttribute("aria-label",Ot.name+"战场");document.title=Ot.name+" · 微境王国";const wa=xn[xn.indexOf(Ot)+1];let Yu="";function nl(i){if(!xn.some(e=>e.id===i))return;const t=new URL(location.href);t.searchParams.delete("preview"),t.hash="",t.searchParams.set("level",i),location.assign(t.href)}function ju(){ht.findHeroPath=(i,t)=>re.findHeroPath(i,t),re.feedback.reset(),ht.onAttack=i=>re.feedback.attack(i),ht.onImpact=i=>re.feedback.impact(i),ht.onChange=mn,ht.onSound=i=>Ce.play(i)}function Mi(){re.heroSelected=!1,Pn.close(),vn=-1}function ax(){return{ready:"战前布防",rest:"波间休整",fight:"交战中",win:"守望成功",lose:"防线失守"}[ht.phase]}function Zu(){Wt("hp").innerHTML=ht.hp+"<em> / 20</em>",Wt("gold").textContent=String(ht.gold),Wt("hero-hp").textContent=ht.hero.hp>0?Math.ceil(ht.hero.hp)+" / "+ht.profile.hp:Math.ceil(ht.hero.dead)+" 秒后复活",Wt("hero-bar").style.width=Math.max(0,ht.hero.hp/ht.profile.hp*100)+"%",Wt("speed").textContent=ht.speed+"×",Wt("stage").textContent=ht.paused?"已暂停":ax();const i=Wt("start");i.disabled=ht.phase==="fight"||ht.ended||ht.paused,i.innerHTML=xs(ht.phase==="fight"?"flag":"play")+(ht.phase==="ready"?"开始第一波":ht.phase==="rest"?"提前迎敌":ht.ended?"战斗结束":"第 "+ht.wave+" 波进行中"),document.querySelectorAll("[data-skill]").forEach(t=>{const e=Number(t.dataset.skill);t.disabled=ht.cd[e]>0||ht.paused||ht.ended||e<2&&ht.hero.hp<=0,t.classList.toggle("pick",vn===e),t.querySelector("span:last-of-type").textContent=ht.cd[e]>0?Math.ceil(ht.cd[e])+" 秒":el[e]})}function mn(){var s;mr(),(ht.hero.hp<=0||ht.ended)&&(re.heroSelected=!1),Wt("hero-select").setAttribute("aria-pressed",String(re.heroSelected)),re.selected=Pn.index,re.previewRange=Pn.previewRange(ht),re.aim=vn>=2;for(const r of["sound","home-sound"]){const o=Wt(r);o.innerHTML=xs(Ce.sound?"sound":"mute"),o.setAttribute("aria-pressed",String(Ce.sound)),o.title=Ce.sound?"关闭音乐和音效":"开启音乐和音效"}Wt("pause").innerHTML=xs(ht.paused?"play":"pause"),Zu();const i=Math.min(9,Math.max(0,ht.phase==="fight"||ht.ended?ht.wave-1:ht.wave));Wt("wave-num").innerHTML=String(i+1).padStart(2,"0")+" <em>/ 10</em>",Wt("progress").innerHTML=Kn.map((r,o)=>'<i class="'+(o<i?"done":o===i?"active":"")+'"></i>').join("");const t=new Map;Kn[i].forEach(([r,o])=>t.set(r,(t.get(r)||0)+o));const e=((s=Kn[i].find(r=>r[0]==="king"))==null?void 0:s[0])||Kn[i][0][0];Wt("enemy-info").innerHTML='<img alt="" src="'+re.icons[e]+'"><span><small>'+(ht.phase==="fight"?"来袭敌军":"敌军预告")+"</small><br>"+Array.from(t,([r,o])=>di[r].name+" ×"+o).join(" · ")+"</span>";const n=Pn.render(ht);Wt("map-tip").textContent=n||(vn>=0?"选择"+el[vn]+"的目标位置":re.heroSelected?"点击道路或空地移动"+ht.profile.name:""),Wt("map-tip").hidden=!Wt("map-tip").textContent,ht.ended&&!Tc&&(Tc=!0,Ce.save(ht.stars),ni("result"))}re.selectHero=()=>{ht.ended||ht.paused||ht.hero.hp<=0||cn||(Mi(),re.heroSelected=!0,mn())};Wt("hero-select").onclick=re.selectHero;re.select=i=>{ht.ended||ht.paused||(vn=-1,re.heroSelected=!1,Pn.select(i),re.selectAnchor(i),mn())};re.anchor=(i,t)=>{const e=Wt("wheel").style;e.setProperty("--x",i+"%"),e.setProperty("--y",t+"%")};re.dismiss=()=>{Mi(),mn()};re.ground=i=>{var t;if(Pn.index>=0){if(((t=ht.slots[Pn.index])==null?void 0:t.type)==="barracks"&&!ht.rally(Pn.index,i)){Wt("map-tip").textContent="超出集结范围，请点击圈内道路",Wt("map-tip").hidden=!1;return}Mi()}else if(vn>=2)ht.skill(vn,i),Mi();else if(re.heroSelected){const e=re.findHeroPath(ht.hero.p,i);if(!e.length){Wt("map-tip").hidden=!1,Wt("map-tip").textContent="此处无法到达，请选择道路或空地";return}ht.move(e),re.heroSelected=!1}mn()};Wt("dismiss").onclick=()=>{Mi(),mn()};Wt("catalog").onclick=i=>{const t=i.target.closest("button");t&&!t.disabled&&(Pn.act(ht,t.dataset.act),mn())};Wt("intel").onclick=()=>{const i=Wt("enemy-info");i.hidden=!i.hidden,Wt("intel").setAttribute("aria-expanded",String(!i.hidden))};function Ku(i){ht.paused||ht.ended||ht.cd[i]>0||(re.heroSelected=!1,Pn.close(),i<2?(vn=-1,ht.skill(i)):vn=vn===i?-1:i,mn())}el.forEach((i,t)=>{const e=document.createElement("button");e.dataset.skill=String(t),e.className="skill",e.title=i+" · "+ox[t]+"（"+fe.skillCD[t]+" 秒冷却）",e.innerHTML='<span class="skill-icon">'+xs(rx[t])+"</span><span>"+i+"</span><kbd>"+["Q","W","1","2"][t]+"</kbd>",e.onclick=()=>Ku(t),Wt(t<2?"hero-skills":"tactics").append(e)});function ni(i){i==="campaign"&&(Yu=Ts),Mi(),mn(),Ts=i,!ht.ended&&!ht.paused&&ht.pause();const t=Wt("modal");let e="",n="";i==="campaign"?(e="选择地图",n=(ht.ended||ht.phase==="ready"&&ht.slots.every(s=>!s)?"":"<p>进入其他关卡将结束当前驻防。</p>")+xn.map(s=>{var c;const o=[s.road,...(s.approaches??[]).map(l=>[...l,s.road[0]])].map(l=>'<polyline points="'+l.map(([u,f])=>u+15+","+(f+9)).join(" ")+'" />').join(""),a=((c=Ce.bestFor)==null?void 0:c.call(Ce,s.id))??(s.id===Ot.id?Ce.best:0);return'<button class="mission-card" data-level="'+s.id+'" '+(!cn&&s.id===Ot.id?"disabled":"")+'><svg aria-hidden="true" viewBox="0 0 30 18" fill="none" stroke="#ba9a59" stroke-width="1.5" stroke-linejoin="round">'+o+"</svg><span><strong>"+s.name+"</strong><small>"+s.brief+"</small></span><b>"+(a?"★".repeat(a):!cn&&s.id===Ot.id?"当前":"进入")+"</b></button>"}).join("")):i==="guide"?(e="守望手册",n="<p>守住当前关卡的 10 波进攻。可从暂停菜单返回城镇切换关卡。点击空塔位，在圆盘上选择塔型，再点同一按钮确认建造。点击已建塔，上方升级，三级可从两个方向中选择一个进阶，下方出售，均需再次点击确认。点空白处或按 Esc 收起圆盘。</p><p>箭塔与法师塔可对空。法师对付重甲，炮塔清理集群，兵营士兵拦截地面敌人。</p><p>鼠标在空白处按住左键左右拖动可旋转地图，按住右键拖动可平移，也可以在空白处按住 Shift 加左键平移。触屏上单指拖动战场空白处可平移，双指转动可旋转，张开或捏合可缩放。先点击英雄或其头像，再点击道路或空地移动。Q、W 释放英雄技能，按 1 或 2 再点击战场释放援军或轰炸。出兵口的圆环显示下一波倒计时，点击圆环或按空格可提前迎敌。Esc 暂停。</p>"):i==="result"?(e=ht.stars?Ot.name+"守住了":"防线失守",n='<div class="stars">'+"★".repeat(ht.stars)+"☆".repeat(3-ht.stars)+"</div><p>城镇生命 "+ht.hp+" / 20　击败 "+ht.kills+" 名敌人<br>战斗波次 "+ht.wave+" / 10　历史最佳 "+Ce.best+" 星</p>"):i==="restart"?(e="重新驻防？",n="<p>本局将结束，重新从 500 金币和第一波开始。</p>"):(e="战斗已暂停",n="<p>"+Ot.name+" · 第 "+ht.wave+" / 10 波<br>城镇生命 "+ht.hp+"　城镇金币 "+ht.gold+"</p>"),t.innerHTML="<h2>"+e+"</h2>"+n+(i==="campaign"?cn?"":'<button class="secondary" data-action="back">返回</button>':i==="result"?(ht.stars&&wa?'<button class="primary" data-level="'+wa.id+'">下一关 · '+wa.name+"</button>":"")+'<button class="secondary" data-action="home">返回城镇</button><button class="secondary" data-action="campaign">选择地图</button><button class="secondary" data-action="reset">再次驻防</button>':i==="restart"?'<button class="primary" data-action="reset">重新开始</button><button class="secondary" data-action="resume">返回战场</button>':'<button class="primary" data-action="resume">返回战场</button>'+(i==="pause"?'<button class="secondary" data-action="home">返回城镇</button><button class="secondary" data-action="restart">重新驻防</button>':"")),ur.open||ur.showModal()}function Ju(){if(cn){nl(Ot.id);return}ht.ended?ni("result"):Yu==="pause"?ni("pause"):il()}function il(){ht.ended||(Ts="",ur.close(),ht.paused&&ht.pause())}function cx(){ur.close(),Ts="",ht=new Jh(Rc(),uo(Cc(Ce))),Tc=!1,Mi(),ju(),mn()}Wt("modal").onclick=i=>{const t=i.target.closest("button");if(!t||t.disabled)return;if(t.dataset.level){nl(t.dataset.level);return}const e=t.dataset.action;e==="home"&&lx(),e==="campaign"&&ni("campaign"),e==="back"&&Ju(),e==="reset"&&cx(),e==="resume"&&il(),e==="restart"&&ni("restart")};ur.oncancel=i=>{i.preventDefault(),Ts==="campaign"?Ju():il()};function lx(){if(!ht.ended&&(ht.phase!=="ready"||ht.slots.some(Boolean))&&!window.confirm("返回城镇将结束本次驻防，确定离开吗？")){wo=performance.now();return}const t=new URL(location.href);t.searchParams.delete("level"),t.searchParams.set("preview",Ot.id),t.hash="town",location.assign(t.href)}Wt("help").onclick=()=>ni("guide");Wt("pause").onclick=()=>ni("pause");Wt("speed").onclick=()=>ht.toggleSpeed();re.callWave=()=>ht.start();Wt("start").onclick=re.callWave;Wt("home-sound").onclick=Wt("sound").onclick=()=>{Ce.toggle(),Io(),mn()};document.onkeydown=i=>{if(cn||i.repeat||Ts)return;const t=i.key.toLowerCase();t==="escape"&&(re.heroSelected||vn>=0||Pn.index>=0?(Mi(),mn()):ni("pause")),t===" "&&(i.preventDefault(),ht.start());const e=["q","w","1","2"].indexOf(t);e>=0&&Ku(e)};Wt("hero-img").setAttribute("src",re.icons[ht.heroId]);Wt("hero-img").setAttribute("alt",ht.profile.name);Wt("hero-label").textContent=ht.profile.name;Wt("hero-select").setAttribute("aria-label","选择"+ht.profile.name);ju();mn();if(cn){const i=xn.indexOf(Ot);Wt("map").classList.add("mission-home"),document.title="选择关卡 · 边境守望",Wt("map").setAttribute("aria-label",Ot.name+"立体地图预览"),Wt("mission-home").hidden=!1,re.frameMissionPreview(),nf(Ce,re.icons),Wt("deploy").setAttribute("aria-label","进入"+Ot.name+"驻防");for(const[t,e]of[["previous-map",-1],["next-map",1]]){const n=xn[(i+e+xn.length)%xn.length],s=new URL(location.href);s.searchParams.delete("level"),s.searchParams.set("preview",n.id),s.hash="battle";const r=Wt(t);r.href=s.href,r.setAttribute("aria-label","预览"+n.name)}Wt("deploy").onclick=()=>nl(Ot.id),re.ground=()=>{},re.select=()=>{}}else re.startBattleIntro();let wo=performance.now(),Zs=0,Hh=0;document.addEventListener("visibilitychange",()=>{wo=performance.now(),Zs=0,document.hidden&&ht.phase==="fight"&&!ht.paused&&ni("pause")});function mr(){var t;const i=document.hidden||!cn&&(ht.paused||ht.ended);(t=Ce.music)==null||t.call(Ce,i?null:cn&&Wt("map").classList.contains("town-open")?"market":cn?"campaign":ht.phase==="fight"?"battle":"garrison")}function Io(){Ce instanceof qu&&Ce.unlockAudio(),mr()}window.addEventListener("pointerup",Io);window.addEventListener("keydown",Io);window.addEventListener("hashchange",mr);document.addEventListener("visibilitychange",mr);window.addEventListener("pagehide",()=>{var i;return(i=Ce.music)==null?void 0:i.call(Ce,null)});window.addEventListener("pageshow",cn?mr:Io);const Vh=matchMedia("(orientation: portrait)");function Ac(i){const t=Math.min(.2,(i-wo)/1e3);if(wo=i,Vh.matches||cn&&Wt("battle-page").hidden){cn&&!Vh.matches&&!document.hidden&&!Wt("town-page").hidden&&re.drawTown(t,Wt("town-page").clientHeight),requestAnimationFrame(Ac);return}const e=!document.hidden&&!ht.paused?re.feedback.advance(t):0;if(e>0&&!ht.ended){for(Zs+=e*ht.speed;Zs>=fe.step;)if(ht.step(fe.step),Zs-=fe.step,re.feedback.holding){Zs=0;break}}i-Hh>150&&(Zu(),Hh=i),re.draw(ht,t),requestAnimationFrame(Ac)}requestAnimationFrame(Ac);
