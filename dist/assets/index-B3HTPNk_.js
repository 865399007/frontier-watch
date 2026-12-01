(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const wi=(...i)=>[[-12,-1],[-9,-1],...i,[11,-3]],qh=[{id:"outpost",name:"林间哨站",brief:"沿森林弯道建立第一条防线，守住通往城门的最后一个转角。",seed:2318744269,grass:"#acbf7c",road:wi([-7,-4],[-3,-4],[-1,-2],[-1,2],[-3,4],[-1,5],[3,5],[5,3],[5,-1],[7,-3]),sites:[[-8,1.1],[-5,-1.65],[-3.6,-6.05],[1,-3.6],[-4.3,1.65],[1.9,2.6],[7.35,1.45],[7,-5.25]],assaults:[]},{id:"mill",name:"溪湾磨坊",brief:"狼骑沿溪湾急转南下。在磨坊旁的回头弯设置兵营，让快骑两次经过同一片火力区。",seed:8192,grass:"#b4bc7c",road:wi([-6,-1],[-5,2],[-6,4.7],[-3.6,5.5],[-1,4.4],[.2,.1],[1,-3.8],[3.5,-5.1],[6,-3],[7,.3],[9,.7],[10,-1]),sites:[[-7.2,1.5],[-3.2,2.8],[-3.1,-.8],[2.4,-1.1],[2.6,3.1],[4.6,-.6],[8.2,-2.4],[9.4,2.6]],assaults:[[["wolf",8,1.3,0],["goblin",8,.8,4]],[["goblin",15,.65,0],["wolf",9,.75,5]],[["wolf",15,.58,0],["orc",5,1.3,4]],[["bat",11,.8,0],["wolf",12,.75,3]],[["stone",3,4,0],["goblin",18,.5,2]],[["orc",10,1.15,0],["wolf",19,.52,4]],[["bat",17,.7,0],["wolf",18,.52,7]],[["stone",5,2.6,0],["orc",12,1,3],["wolf",15,.55,8]],[["wolf",28,.44,0],["bat",20,.58,3],["stone",4,2.7,6]],[["king",1,1,3],["wolf",26,.48,0],["orc",14,.88,5],["bat",17,.65,10]]]},{id:"stones",name:"古环遗迹",brief:"敌军绕石环行进。法师塔可从环内持续打击重甲，炮塔适合守住兽人聚集的入口。",seed:15177,grass:"#b6ada2",road:wi([-6,-.7],[-5,-3.6],[-2.8,-5.3],[2,-5.6],[5.1,-4],[6,-.4],[4.4,3.4],[1.2,4.9],[-2.5,3.8],[-3.8,1.5],[-2,.2],[1.5,-.2],[4.6,1.4],[7.4,2.4],[9,.5]),sites:[[-7.1,-3.3],[-3.1,-2.4],[1.8,-3.5],[3.6,-2.1],[-1.2,2.2],[2.1,2.25],[7.8,-1.2],[10,2.3]],assaults:[[["orc",5,1.7,0],["goblin",9,.93,2]],[["orc",8,1.35,0],["wolf",7,1,5]],[["stone",2,6,0],["goblin",15,.7,2]],[["orc",13,.9,0],["bat",8,1,3]],[["stone",4,3.2,0],["orc",8,1.1,4]],[["orc",16,.82,0],["wolf",13,.74,5]],[["bat",19,.62,0],["stone",5,2.6,3]],[["stone",7,2.2,0],["goblin",23,.45,1],["orc",12,.85,6]],[["orc",23,.68,0],["stone",7,2,2]],[["king",1,1,5],["stone",8,2.15,0],["orc",20,.75,3],["bat",15,.8,10]]]},{id:"beacon",name:"烽火山口",brief:"敌军穿过山脊的两段折返路，蝙蝠与地面队伍交错抵达。沿中段展开防空，留一座塔守住出口。",seed:32093,grass:"#c1ccd1",road:wi([-6.5,-3.7],[-3.7,-5],[.3,-4.6],[2,-2.8],[-.5,-1.3],[-4.8,.4],[-5.7,2.5],[-3.4,4.9],[.6,5.2],[3.4,3.1],[3.6,.4],[5.5,-1.1],[7.7,-.8]),sites:[[-6.4,-1],[-3.5,-2.9],[2,-.6],[-1.8,1.25],[-.6,3.2],[1.5,2.05],[5.6,1.4],[7.8,-3.15]],assaults:[[["goblin",12,.75,0],["bat",6,1.1,4]],[["bat",12,.79,0],["wolf",9,.83,4]],[["orc",9,1.2,0],["bat",11,.8,3]],[["wolf",19,.57,0],["goblin",14,.6,3]],[["stone",4,3.4,0],["bat",15,.66,3]],[["bat",20,.56,0],["orc",13,.9,4]],[["wolf",18,.6,0],["stone",6,2.4,2],["bat",12,.65,6]],[["bat",23,.52,0],["orc",15,.8,3],["wolf",14,.62,8]],[["stone",7,2.05,0],["bat",26,.52,2],["wolf",20,.55,5]],[["king",1,1,4],["orc",18,.77,0],["bat",28,.53,2],["stone",6,2.3,7]]]},{id:"amber",name:"琥珀矿谷",seed:17851,grass:"#c5ab7d",brief:"矿车轨道旁的发夹弯能让炮塔反复覆盖石巨人。留意从后方追上的狼骑。",road:wi([-7,-4],[-3,-4],[0,-2],[-3,1],[-6,3],[-4,5],[2,5],[5,3],[3,0],[6,-3]),sites:[[-8,1],[-5,-2],[-1,-4.8],[-1.6,1.8],[-4,3.1],[1.6,3],[5.4,.7],[8,-1]],assaults:[[["goblin",12,.8,0],["wolf",4,1,5]],[["orc",8,1.3,0],["goblin",12,.7,4]],[["stone",2,3,0],["wolf",10,.8,4]],[["wolf",18,.7,0],["bat",8,1,6]],[["stone",4,2.8,0],["orc",10,1,5]],[["goblin",24,.48,0],["wolf",12,.8,6]],[["stone",5,2.3,0],["bat",14,.8,4]],[["orc",17,.8,0],["wolf",16,.6,6]],[["stone",7,2,0],["orc",16,.85,4]],[["king",1,1,6],["stone",5,2,0],["wolf",20,.65,7]]]},{id:"marsh",name:"萤灯湿地",seed:27534,grass:"#86aa91",brief:"芦苇水塘之间有两段长直道。蝙蝠越过驻军，需在堤岸内侧布置防空火力。",road:wi([-7,2],[-6,4],[1,4],[3,2],[1,0],[-4,-1],[-5,-4],[-2,-5],[5,-5],[7,-2]),sites:[[-8.6,2.8],[-5,2],[-1,2],[4.5,2],[-2.6,-2.8],[0,-3.3],[4,-2.8],[8.4,-.7]],assaults:[[["wolf",9,.9,0],["bat",5,1,4]],[["goblin",14,.7,0],["bat",8,.9,4]],[["orc",8,1.2,0],["wolf",9,.8,3]],[["bat",16,.7,0],["orc",8,1,5]],[["stone",3,2.8,0],["bat",13,.85,4]],[["wolf",20,.55,0],["bat",12,.7,6]],[["orc",16,.9,0],["bat",18,.6,4]],[["stone",5,2.3,0],["wolf",14,.75,5]],[["bat",26,.56,0],["orc",18,.8,4]],[["king",1,1,5],["bat",23,.65,0],["orc",18,.8,6]]]},{id:"salt",name:"白盐风港",grass:"#d4caa5",seed:43100,brief:"南北两条盐道在码头前汇合，狼骑从两翼逼近。",road:[[-2,0],[2,3],[6,3],[8,-2],[11,-3]],approaches:[[[-12,-3],[-8,-5],[-5,-4]],[[-10,5],[-7,4],[-5,2]]],sites:[[-9,-2],[-8,2],[-2,-3],[-2,3],[2,0],[5,1],[6,-2],[9,1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,4]],[["goblin",11,.75,0],["bat",9,.9,4]],[["wolf",10,.85,0],["bat",10,.9,4]],[["goblin",13,.75,0],["wolf",11,.85,4],["bat",11,.9,8]],[["wolf",12,.85,0],["goblin",14,.75,4]],[["goblin",15,.75,0],["bat",13,.9,4]],[["wolf",14,.85,0],["bat",14,.9,4]],[["goblin",17,.75,0],["wolf",15,.85,4],["bat",15,.9,8]],[["wolf",16,.85,0],["goblin",18,.75,4]],[["goblin",19,.75,0],["bat",17,.9,4],["king",1,1,7]]]},{id:"kiln",name:"赤陶窑场",grass:"#c39775",seed:43951,brief:"三条运陶道汇入窑场，留住重甲队伍再用炮塔集中打击。",road:[[0,1],[3,4],[6,2],[5,-2],[11,-3]],approaches:[[[-10,-5],[-6,-4],[-3,-1]],[[-12,0],[-7,0],[-4,1]],[[-9,6],[-5,5],[-2,3]]],sites:[[-9,-2],[-7,3],[-2,-3],[-2,5],[2,0],[6,4],[7,-4],[8,1]],assaults:[[["orc",5,1.2,0],["stone",2,2.7,4]],[["stone",2,2.7,0],["goblin",11,.75,4]],[["orc",7,1.2,0],["goblin",12,.75,4]],[["stone",3,2.7,0],["orc",8,1.2,4],["goblin",13,.75,8]],[["orc",9,1.2,0],["stone",4,2.7,4]],[["stone",4,2.7,0],["goblin",15,.75,4]],[["orc",11,1.2,0],["goblin",16,.75,4]],[["stone",5,2.7,0],["orc",12,1.2,4],["goblin",17,.75,8]],[["orc",13,1.2,0],["stone",6,2.7,4]],[["stone",6,2.7,0],["goblin",19,.75,4],["king",1,1,7]]]},{id:"orchid",name:"紫藤庭院",grass:"#afb58c",seed:44802,brief:"两条花径从庭院两端绕入中央，蝙蝠与步兵在花架前交汇。",road:[[1,0],[4,-3],[7,-4],[9,-2],[11,-3]],approaches:[[[-11,-4],[-7,-5],[-4,-3],[-5,-1]],[[-10,5],[-5,3],[-2,5],[1,3]]],sites:[[-9,-2],[-7,2],[-2,-3],[-2,3],[3,1],[3,4],[7,-1],[10,0]],assaults:[[["bat",8,.9,0],["wolf",8,.85,4]],[["wolf",9,.85,0],["orc",6,1.2,4]],[["bat",10,.9,0],["orc",7,1.2,4]],[["wolf",11,.85,0],["bat",11,.9,4],["orc",8,1.2,8]],[["bat",12,.9,0],["wolf",12,.85,4]],[["wolf",13,.85,0],["orc",10,1.2,4]],[["bat",14,.9,0],["orc",11,1.2,4]],[["wolf",15,.85,0],["bat",15,.9,4],["orc",12,1.2,8]],[["bat",16,.9,0],["wolf",16,.85,4]],[["wolf",17,.85,0],["orc",14,1.2,4],["king",1,1,7]]]},{id:"tide",name:"潮汐灯塔",grass:"#90aaa1",seed:45653,brief:"三条堤道在灯塔下合流，守住回折的海堤就能覆盖两段主路。",road:[[-1,0],[2,-3],[5,-1],[4,3],[7,4],[9,1],[11,-3]],approaches:[[[-10,-5],[-7,-4],[-4,-2]],[[-13,0],[-8,1],[-5,0]],[[-9,6],[-6,4],[-3,3]]],sites:[[-9,-2],[-8,3],[-2,-3],[-1,3],[2,0],[7,1],[7,-2],[10,3]],assaults:[[["goblin",10,.75,0],["bat",8,.9,4]],[["bat",9,.9,0],["stone",2,2.7,4]],[["goblin",12,.75,0],["stone",3,2.7,4]],[["bat",11,.9,0],["goblin",13,.75,4],["stone",3,2.7,8]],[["goblin",14,.75,0],["bat",12,.9,4]],[["bat",13,.9,0],["stone",4,2.7,4]],[["goblin",16,.75,0],["stone",5,2.7,4]],[["bat",15,.9,0],["goblin",17,.75,4],["stone",5,2.7,8]],[["goblin",18,.75,0],["bat",16,.9,4]],[["bat",17,.9,0],["stone",6,2.7,4],["king",1,1,7]]]},{id:"crown",name:"王冠隘门",grass:"#a5a694",seed:46504,brief:"南北山道合流后绕过城墙，树王由一翼进场，另一翼仍会增援。",road:[[-3,0],[0,3],[3,3],[4,-1],[6,-4],[9,-4],[11,-3]],approaches:[[[-10,-5],[-6,-5],[-4,-3]],[[-11,4],[-7,5],[-5,2]]],sites:[[-9,-3],[-8,3],[-2,-3],[-3,3],[2,0],[5,2],[7,-2],[10,-1]],assaults:[[["stone",2,2.7,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["wolf",9,.85,4]],[["stone",3,2.7,0],["wolf",10,.85,4]],[["orc",8,1.2,0],["stone",3,2.7,4],["wolf",11,.85,8]],[["stone",4,2.7,0],["orc",9,1.2,4]],[["orc",10,1.2,0],["wolf",13,.85,4]],[["stone",5,2.7,0],["wolf",14,.85,4]],[["orc",12,1.2,0],["stone",5,2.7,4],["wolf",15,.85,8]],[["stone",6,2.7,0],["orc",13,1.2,4]],[["orc",14,1.2,0],["wolf",17,.85,4],["king",1,1,7]]]},{id:"harvest",name:"金穗风原",grass:"#c1bc88",seed:58321,brief:"两条田埂在风车前相接，狼骑快袭与密集步兵交替进场。",road:[[-2,1],[1,4],[6,4],[7,1],[4,-2],[7,-4],[12,-2]],approaches:[[[-12,-3],[-8,-4],[-6,-1]],[[-10,5],[-6,4],[-4,2]]],sites:[[-9,-2],[-7,2],[-3,-2],[-2,4],[2,-1],[4,2],[7,-2],[9,1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,3]],[["goblin",11,.75,0],["orc",6,1.2,4]],[["wolf",10,.85,0],["orc",7,1.2,5]],[["goblin",13,.75,0],["wolf",11,.85,3],["orc",8,1.2,6]],[["wolf",12,.85,0],["goblin",14,.75,4]],[["goblin",15,.75,0],["orc",10,1.2,5]],[["wolf",15,.85,0],["orc",12,1.2,3]],[["goblin",18,.75,0],["wolf",16,.85,4],["orc",13,1.2,7]],[["wolf",17,.85,0],["goblin",19,.75,5]],[["goblin",20,.75,0],["orc",15,1.2,3],["king",1,1,7]]]},{id:"observatory",name:"铜环星台",grass:"#9a9cad",seed:59294,brief:"三条石径汇向星台，空袭与重甲交替抵达，在环形主路内侧兼顾两段射界。",road:[[0,-1],[4,-4],[7,-2],[7,2],[4,4],[2,2],[0,4],[1,7]],approaches:[[[-11,-4],[-7,-5],[-3,-3]],[[-13,0],[-8,0],[-4,-1]],[[-10,5],[-6,4],[-3,1]]],sites:[[-9,-2],[-7,2],[-1,-4],[-2,3],[2,0],[5,1],[7,-4],[9,1]],assaults:[[["bat",8,.9,0],["stone",2,2.7,4]],[["stone",2,2.7,0],["wolf",9,.85,5]],[["bat",10,.9,0],["wolf",10,.85,6]],[["stone",3,2.7,0],["bat",11,.9,4],["wolf",11,.85,8]],[["bat",12,.9,0],["stone",4,2.7,5]],[["stone",4,2.7,0],["wolf",13,.85,6]],[["bat",15,.9,0],["wolf",15,.85,4]],[["stone",5,2.7,0],["bat",16,.9,5],["wolf",16,.85,9]],[["bat",17,.9,0],["stone",6,2.7,6]],[["stone",6,2.7,0],["wolf",18,.85,4],["king",1,1,7]]]},{id:"spore",name:"绯伞菌林",grass:"#9bb093",seed:60267,brief:"菌盖下的南北小径合流后绕过林中空地，在折返处拦截成群兽人。",road:[[-1,1],[2,-2],[5,-2],[6,1],[3,4],[5,6],[10,4]],approaches:[[[-12,-2],[-9,-4],[-5,-4],[-6,-1]],[[-11,4],[-8,3],[-5,5],[-3,3]]],sites:[[-9,-2],[-6,2],[-3,-2],[-1,4],[2,1],[7,3],[7,-2],[10,2]],assaults:[[["orc",5,1.2,0],["goblin",10,.75,5]],[["goblin",11,.75,0],["bat",9,.9,6]],[["orc",7,1.2,0],["bat",10,.9,7]],[["goblin",13,.75,0],["orc",8,1.2,5],["bat",11,.9,10]],[["orc",9,1.2,0],["goblin",14,.75,6]],[["goblin",15,.75,0],["bat",13,.9,7]],[["orc",12,1.2,0],["bat",15,.9,5]],[["goblin",18,.75,0],["orc",13,1.2,6],["bat",16,.9,11]],[["orc",14,1.2,0],["goblin",19,.75,7]],[["goblin",20,.75,0],["bat",18,.9,5],["king",1,1,7]]]},{id:"bell",name:"霜钟修院",grass:"#c3cecd",seed:61240,brief:"三条雪径汇到钟楼前，石巨人掩护后续狼骑。守住钟楼东侧的回头弯。",road:[[-2,-1],[0,-3],[4,-3],[3,0],[1,2],[4,4],[8,2],[12,1]],approaches:[[[-10,-5],[-7,-4],[-4,-3]],[[-13,1],[-9,0],[-5,0]],[[-9,6],[-6,4],[-4,2]]],sites:[[-9,-2],[-8,3],[-2,-4],[-2,3],[1,-1],[4,2],[6,-2],[9,0]],assaults:[[["stone",2,2.7,0],["wolf",8,.85,3]],[["wolf",9,.85,0],["orc",6,1.2,4]],[["stone",3,2.7,0],["orc",7,1.2,5]],[["wolf",11,.85,0],["stone",3,2.7,3],["orc",8,1.2,6]],[["stone",4,2.7,0],["wolf",12,.85,4]],[["wolf",13,.85,0],["orc",10,1.2,5]],[["stone",5,2.7,0],["orc",12,1.2,3]],[["wolf",16,.85,0],["stone",5,2.7,4],["orc",13,1.2,7]],[["stone",6,2.7,0],["wolf",17,.85,5]],[["wolf",18,.85,0],["orc",15,1.2,3],["king",1,1,7]]]},{id:"aerie",name:"云帆驿站",grass:"#a8b6a5",seed:62213,brief:"两路山道从西南和西北登上系留坪，地面重甲与蝙蝠混编，出口前的折弯是最后一道防线。",road:[[1,0],[4,3],[7,3],[8,0],[6,-3],[9,-4],[12,-3]],approaches:[[[-11,-4],[-7,-5],[-5,-2],[-2,-3]],[[-10,5],[-7,3],[-5,5],[-2,4],[0,2]]],sites:[[-9,-2],[-7,1],[-3,0],[0,5],[3,-1],[5,1],[9,-2],[10,1]],assaults:[[["bat",8,.9,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["stone",2,2.7,5]],[["bat",10,.9,0],["stone",3,2.7,6]],[["orc",8,1.2,0],["bat",11,.9,4],["stone",3,2.7,8]],[["bat",12,.9,0],["orc",9,1.2,5]],[["orc",10,1.2,0],["stone",4,2.7,6]],[["bat",15,.9,0],["stone",5,2.7,4]],[["orc",13,1.2,0],["bat",16,.9,5],["stone",5,2.7,9]],[["bat",17,.9,0],["orc",14,1.2,6]],[["orc",15,1.2,0],["stone",6,2.7,4],["king",1,1,7]]]},{id:"indigo",name:"靛溪染坊",grass:"#9fb6a1",seed:76101,brief:"两条布商小径汇入曲折的堤道，利用染坊前的弯道阻击狼骑。",road:[[-3,1],[0,4],[4,4],[5,1],[2,-1],[5,-4],[10,-4],[12,-2]],approaches:[[[-12,-2],[-9,-4],[-6,-4],[-5,-1]],[[-10,5],[-7,4],[-5,2]]],sites:[[-9,-2],[-8,2],[-3,-2],[-3,4],[2,1],[7,2],[7,-2],[10,-1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,3]],[["goblin",11,.75,0],["bat",9,.9,3]],[["wolf",10,.85,0],["bat",10,.9,3]],[["goblin",13,.75,0],["wolf",11,.85,3],["bat",11,.9,6]],[["wolf",12,.85,0],["goblin",14,.75,3]],[["goblin",15,.75,0],["bat",13,.9,3]],[["wolf",14,.85,0],["bat",14,.9,3]],[["goblin",17,.75,0],["wolf",15,.85,3],["bat",15,.9,6]],[["wolf",16,.85,0],["goblin",18,.75,3]],[["goblin",19,.75,0],["bat",17,.9,3],["king",1,1,7]]]},{id:"fossil",name:"巨骨旱谷",grass:"#c8af89",seed:76994,brief:"三路敌军沿化石谷聚集，石巨人与重甲步兵在狭长谷道中重叠。",road:[[0,-1],[3,1],[1,4],[4,5],[8,3],[7,0],[10,-3]],approaches:[[[-11,-4],[-7,-5],[-4,-3]],[[-13,0],[-8,1],[-5,-1]],[[-9,6],[-6,4],[-3,3]]],sites:[[-9,-2],[-8,3],[-2,-4],[-1,4],[3,-1],[5,2],[6,-2],[10,1]],assaults:[[["stone",2,2.7,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["wolf",9,.85,4]],[["stone",3,2.7,0],["wolf",10,.85,4]],[["orc",8,1.2,0],["stone",3,2.7,4],["wolf",11,.85,8]],[["stone",4,2.7,0],["orc",9,1.2,4]],[["orc",10,1.2,0],["wolf",13,.85,4]],[["stone",5,2.7,0],["wolf",14,.85,4]],[["orc",12,1.2,0],["stone",5,2.7,4],["wolf",15,.85,8]],[["stone",6,2.7,0],["orc",13,1.2,4]],[["orc",14,1.2,0],["wolf",17,.85,4],["king",1,1,7]]]},{id:"lotus",name:"青莲水榭",grass:"#9db6a3",seed:77887,brief:"两路敌人沿荷塘堤岸合流，蝙蝠混在地面队伍间，水榭东侧适合集中防空。",road:[[0,1],[2,-3],[6,-3],[7,0],[4,3],[7,5],[11,3]],approaches:[[[-11,-3],[-8,-4],[-6,-1],[-3,-2]],[[-10,5],[-7,3],[-4,4],[-2,2]]],sites:[[-9,-1],[-7,1],[-3,-4],[-1,4],[2,1],[7,3],[8,-3],[9,1]],assaults:[[["bat",8,.9,0],["wolf",8,.85,5]],[["wolf",9,.85,0],["goblin",11,.75,5]],[["bat",10,.9,0],["goblin",12,.75,5]],[["wolf",11,.85,0],["bat",11,.9,5],["goblin",13,.75,10]],[["bat",12,.9,0],["wolf",12,.85,5]],[["wolf",13,.85,0],["goblin",15,.75,5]],[["bat",14,.9,0],["goblin",16,.75,5]],[["wolf",15,.85,0],["bat",15,.9,5],["goblin",17,.75,10]],[["bat",16,.9,0],["wolf",16,.85,5]],[["wolf",17,.85,0],["goblin",19,.75,5],["king",1,1,7]]]},{id:"dragonforge",name:"赤龙熔炉",grass:"#a99583",seed:78780,brief:"三条矿道通向王国终炉，末波的树王、石巨人和蝙蝠同时威胁最后的城门。",road:[[-2,0],[1,-3],[5,-3],[4,0],[1,3],[4,5],[8,3],[9,0],[12,-2]],approaches:[[[-11,-4],[-8,-5],[-5,-3]],[[-13,0],[-9,1],[-6,0]],[[-9,6],[-6,4],[-4,2]]],sites:[[-9,-2],[-8,3],[-2,-3],[-2,3],[1,0],[5,2],[7,-2],[10,3]],assaults:[[["orc",5,1.2,0],["bat",8,.9,3]],[["bat",9,.9,0],["stone",2,2.7,3]],[["orc",7,1.2,0],["stone",3,2.7,3]],[["bat",11,.9,0],["orc",8,1.2,3],["stone",3,2.7,6]],[["orc",9,1.2,0],["bat",12,.9,3]],[["bat",13,.9,0],["stone",4,2.7,3]],[["orc",11,1.2,0],["stone",5,2.7,3]],[["bat",15,.9,0],["orc",12,1.2,3],["stone",5,2.7,6]],[["orc",13,1.2,0],["bat",16,.9,3]],[["bat",17,.9,0],["stone",6,2.7,3],["king",1,1,7],["stone",4,2.1,4]]]}],je=qh.map((i,t)=>({...i,name:String(t+1).padStart(2,"0")+" · "+i.name}));var Hl;const fc=new URLSearchParams((Hl=globalThis.location)==null?void 0:Hl.search),Yh=fc.get("level")??fc.get("preview"),Ct=je.find(i=>i.id===Yh)??je[0],Kt=(i,t)=>({x:i,z:t}),It=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Vl=Ct.road.map(([i,t])=>Kt(i,t)),ui=(i,t,e)=>Kt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function Gl(i){const t=[i[0]];for(let n=1;n<i.length-1;n++){const s=ui(i[n],i[n-1],.23),r=ui(i[n],i[n+1],.23);for(let o=0;o<=8;o++){const a=o/8;t.push(ui(ui(s,i[n],a),ui(i[n],r,a),a))}}t.push(i[i.length-1]);const e=t.map((n,s)=>s?It(n,t[s-1]):0);return{points:t,lengths:e,total:e.reduce((n,s)=>n+s,0)}}const Ss=Gl(Vl),Nn=(Ct.approaches??[]).map(i=>Gl([...i.map(([t,e])=>Kt(t,e)),Vl[0]])),bs=[Ss,...Nn],Ke=Ss.points,Wl=Ss.total;function Ee(i,t=0){const e=i<0&&Nn[t]?Nn[t]:Ss;e!==Ss&&(i+=e.total);for(let n=1;n<e.points.length;n++){if(i<=e.lengths[n])return ui(e.points[n-1],e.points[n],Math.max(0,i)/e.lengths[n]);i-=e.lengths[n]}return e.points[e.points.length-1]}function Mn(i){let t={d:0,lane:0},e=1/0;for(const[n,s]of bs.entries()){let r=n?-s.total:0;for(let o=1;o<s.points.length;o++){const a=s.points[o-1],c=s.points[o],l=s.lengths[o],h=Math.max(0,Math.min(1,((i.x-a.x)*(c.x-a.x)+(i.z-a.z)*(c.z-a.z))/(l*l))),f=It(i,ui(a,c,h));f<e&&(e=f,t={d:r+h*l,lane:Math.max(0,n-1)}),r+=l}}return t}const Lo=i=>Mn(i).d,he=Ct.sites.map(([i,t])=>Kt(i,t)),Xl=.85,Io=.28+(2.05-.28)*Xl,ue={arrow:{name:"箭塔",en:"ARCHER",desc:"快速单攻 · 可对空",cost:100,damage:12,range:5.5,interval:.78,color:"#488356"},barracks:{name:"兵营",en:"BARRACKS",desc:"士兵拦截 · 仅地面",cost:120,damage:7,range:3.6,interval:1,color:"#40849a"},mage:{name:"法师塔",en:"ARCANE",desc:"魔法破甲 · 可对空",cost:150,damage:29,range:5.2,interval:1.3,color:"#9065aa"},cannon:{name:"炮塔",en:"CANNON",desc:"范围爆炸 · 仅地面",cost:160,damage:32,range:5.3,interval:1.75,color:"#ad7242"}},gi=240,ms={arrow:[{name:"林卫双弓",desc:"两名游侠同时射击两个目标",icon:"army"},{name:"鹰眼弩台",desc:"射程增加，单发重弩伤害更高",icon:"target"}],barracks:[{name:"银槊营",desc:"五名长枪兵分头拦截，集结范围扩大",icon:"army"},{name:"铁锤堡",desc:"四名重锤卫士，击中敌人时造成眩晕",icon:"shield"}],mage:[{name:"霜晶塔",desc:"冰晶短暂冻结命中的敌人",icon:"shield"},{name:"双星塔",desc:"双星同时向两个目标发射魔弹",icon:"target"}],cannon:[{name:"地鸣炮",desc:"重弹威力更强，爆炸范围扩大",icon:"bomb"},{name:"双联炮",desc:"双炮交替开火，装填时间缩短",icon:"army"}]},Kn={goblin:{name:"哥布林",hp:55,speed:1.35,armor:0,reward:8,leak:1},wolf:{name:"狼骑兵",hp:77,speed:2.15,armor:.06,reward:9,leak:1},orc:{name:"盾牌兽人",hp:155,speed:1.08,armor:.65,reward:14,leak:2},bat:{name:"飞行蝙蝠",hp:65,speed:1.9,armor:0,reward:9,leak:1},stone:{name:"石巨人",hp:430,speed:.84,armor:.36,reward:32,leak:3},king:{name:"腐化树王",hp:2300,speed:.73,armor:.38,reward:140,leak:5}},Ln=Ct.assaults.length?Ct.assaults:[[["goblin",8,.9,0],["goblin",6,1.1,8]],[["goblin",10,.7,0],["wolf",8,.95,4]],[["orc",8,1.4,0],["goblin",12,.66,2]],[["bat",14,.85,0],["goblin",12,.72,3]],[["stone",3,5,1],["goblin",18,.6,0]],[["orc",12,1,0],["wolf",18,.65,3]],[["stone",5,3,0],["bat",18,.7,2]],[["goblin",22,.45,0],["orc",16,.8,3],["wolf",12,.65,9]],[["stone",8,2,0],["bat",22,.6,3],["orc",14,.9,4]],[["orc",16,.85,0],["king",1,1,5],["stone",5,2,8],["bat",20,.65,7]]],oe={gold:500,hp:20,upgrades:[100,180],refund:.6,rest:12,waveReward:35,heroHP:160,revive:12,heal:48,shieldDamage:32,skillCD:[13,18,24,32],blast:110,blastRadius:3,reinforceTime:14,soldierHP:48,soldierRevive:7,step:1/30};function jh(){if(he.length!==8||Ln.length!==10||Ln.some(i=>i.some(([t,e,n,s])=>!Kn[t]||e<1||n<=0||s<0))||Object.values(ue).some(i=>Math.min(i.cost,i.damage,i.interval,i.range)<=0))throw Error("关卡配置无效")}const lr=5,Do="frontier.tower-research",dc={arrow:["精钢箭头","速射训练","射击间隔 −5%"],barracks:["武器训练","前线部署","集结半径 +0.3"],mage:["奥术增幅","远距施法","攻击半径 +0.3"],cannon:["重型炮弹","扩散装药","爆炸半径 +0.2"]};function Pa(i){return 3+je.reduce((t,e)=>{var s;const n=((s=i.bestFor)==null?void 0:s.call(i,e.id))??(e.id===Ct.id?i.best:0);return t+(Number.isFinite(n)?Math.max(0,Math.min(3,Math.floor(n))):0)},0)}function pc(i){return Object.values(i).reduce((t,e)=>t+e.power+e.specialty,0)}function Mr(i){var e;const t={};try{const n=JSON.parse(localStorage.getItem(Do)||"{}");for(const s of Object.keys(ue)){const r={power:0,specialty:0};for(const o of["power","specialty"]){const a=(e=n==null?void 0:n[s])==null?void 0:e[o];r[o]=Number.isInteger(a)?Math.max(0,Math.min(a,lr,i)):0,i-=r[o]}t[s]=r}}catch{}return t}const yr=["hero","frost","forge"],ql={hero:{name:"圣骑士",role:"近战守卫",hp:160,reach:1.35,leash:2.8,damage:13,interval:.85,skills:["盾击","圣光治疗"],icons:["shield","heal"],tips:["震晕身边地面敌人","治疗自己与附近士兵"]},frost:{name:"霜羽先知",role:"远程控场 · 可对空",hp:110,reach:3.8,leash:4.8,damage:12,interval:1.25,skills:["冰封环","三棱冰矢"],icons:["target","army"],tips:["冻结周围敌人 2.5 秒","向最近的至多三个敌人各射出一枚强力冰矢"]},forge:{name:"熔炉铁卫",role:"近战重装 · 震地重锤",hp:220,reach:1.45,leash:2.8,damage:24,interval:1.45,skills:["熔岩震击","铸铁壁垒"],icons:["bomb","shield"],tips:["灼伤周围地面敌人并使其短暂眩晕","恢复 24 点生命，接下来 5 秒所受伤害降低 65%"]}},Uo=i=>yr.some(t=>t===i);function La(){const i=new URLSearchParams(location.search).get("hero");if(Uo(i))return i;try{const t=localStorage.getItem("frontier.hero");if(Uo(t))return t}catch{}return"hero"}function Kh(i,t){const e=document.querySelector("#mission-home"),n=e.querySelector("dialog"),s=m=>{var v;return((v=i.bestFor)==null?void 0:v.call(i,m))??(m===Ct.id?i.best:0)};e.querySelector("#home-name").textContent=Ct.name;const r=e.querySelector("#home-medals"),o=je.map(m=>m.name+"　"+s(m.id)+" / 3 星");function a(m,v){n.querySelector("h2").textContent=m,n.querySelector(".panel-content").replaceChildren(...v.map(x=>{const M=document.createElement("p");return M.textContent=x,M})),n.showModal()}for(let m=1;m<=3;m++){const v=document.createElement("button");v.className=m<=s(Ct.id)?"earned":"",v.innerHTML='<i class="chest" aria-hidden="true"></i><span>'+m+" 星</span>",v.setAttribute("aria-label",Ct.name+" "+m+" 星记录"),v.onclick=()=>a("战役记录",o),r.append(v)}const c=Object.keys(ue);function l(m,v,x){const M=document.createElement("article");if(x){const P=new Image;P.alt="",P.src=x,M.append(P)}const A=document.createElement("div"),w=document.createElement("h2");w.textContent=m;const T=document.createElement("p");return T.textContent=v,A.append(w,T),M.append(A),M}e.querySelector("#shop-page .page-content").append(...c.map(m=>l(ue[m].name,ue[m].desc+" · 建造 "+ue[m].cost+" 金币",t[m])));const h=e.querySelector("#tech-page .page-content"),f=Pa(i);function u(){const m=Mr(f),v=f-pc(m),x=document.createElement("header");x.innerHTML='<strong aria-live="polite">可用科技点　'+v+"</strong><span>初始 3 点，每新增一颗关卡最佳星再得 1 点。每级消耗 1 点，可免费退点。</span>",h.replaceChildren(x);for(const M of c){const A=m[M]??{power:0,specialty:0},w=l(ue[M].name,ms[M].map(P=>P.name).join(" / "),t[M]),T=w.lastElementChild;for(const P of["power","specialty"]){const B=A[P],y=document.createElement("div");y.className="research-line";const b=dc[M][P==="power"?0:1],z=P==="power"?"伤害 +10%":dc[M][2],O=document.createElement("div");O.innerHTML="<b>"+b+"</b><small>每级"+z+"</small>",y.append(O);for(const X of[-1,1]){const Z=document.createElement("button");if(Z.textContent=X<0?"−":"+",Z.setAttribute("aria-label",ue[M].name+b+(X<0?"退点":"加点")),Z.disabled=X<0?B===0:B===lr||v===0,Z.onclick=()=>{const N=Mr(f),tt=N[M]??{power:0,specialty:0},q=tt[P]+X;if(q>=0&&q<=lr&&(X<0||pc(N)<f)){N[M]={...tt,[P]:q};try{localStorage.setItem(Do,JSON.stringify(N))}catch{x.textContent="未能保存，请检查浏览器存储后重试。";return}}u()},y.append(Z),X<0){const N=document.createElement("span");N.textContent=B+"/"+lr,y.append(N)}}T.append(y)}h.append(w)}}u(),window.addEventListener("storage",m=>{m.key===Do&&u()});const d=e.querySelector("#hero-page .page-content");function g(){const m=La();d.replaceChildren(...yr.map(v=>{const x=ql[v],M=l(x.name,x.role+" · 生命 "+x.hp+`
`+x.skills.map((w,T)=>w+" · "+x.tips[T]).join(`
`),t[v]),A=document.createElement("button");return A.textContent=m===v?"已出战":"选择出战",A.disabled=m===v,A.setAttribute("aria-label",x.name+" · "+A.textContent),A.onclick=()=>{try{localStorage.setItem("frontier.hero",v)}catch{}const w=new URL(location.href);w.searchParams.set("hero",v),history.replaceState(null,"",w);for(const T of Array.from(e.querySelectorAll("a[href]"))){const P=new URL(T.href);P.searchParams.set("hero",v),T.href=P.href}g()},M.lastElementChild.append(A),M}))}g(),e.querySelector("#town-page .page-content").append(...je.map(m=>l(m.name,"战役记录　"+s(m.id)+" / 3 星")));const _=Array.from(e.querySelectorAll(".home-dock button"));function p(){var x,M;const m=location.hash.slice(1),v=((x=_.find(A=>A.dataset.section===m))==null?void 0:x.dataset.section)??"battle";for(const A of _){const w=A.dataset.section===v;e.querySelector("#"+A.dataset.section+"-page").hidden=!w,w?(A.setAttribute("aria-current","page"),document.title=(v==="battle"?"选择关卡":(M=A.textContent)==null?void 0:M.trim())+" · 边境守望"):A.removeAttribute("aria-current")}e.parentElement.classList.toggle("lobby-subpage",v!=="battle")}for(const m of _)m.onclick=()=>{location.hash=m.dataset.section};window.addEventListener("hashchange",p),p(),e.querySelector("#home-close").onclick=()=>n.close()}class Vr{constructor(t){this.limit=t,this.free=[]}acquire(t){const e=this.free.pop();return e?Object.assign(e,t):t}release(t){this.free.length<this.limit&&this.free.push(t)}}function Hn(i,t,e){const n=t.x-i.x,s=t.z-i.z;return n*n+s*s>1e-10?Math.atan2(n,s):e}const Ia=.65,Yl=(i,t)=>i==="mage"||i==="barracks"?.3*((t==null?void 0:t.specialty)??0):0,jl=i=>1+.1*((i==null?void 0:i.power)??0),Sr=i=>Yl(i.type,i.training)+ue[i.type].range+(i.level-1)*.35+(i.type==="arrow"&&i.branch===1?1.75:i.type==="barracks"&&i.branch===0?1.2:0),hr=i=>Math.round(jl(i.training)*ue[i.type].damage*(1+.78*(i.level-1))*(i.type==="arrow"&&i.branch===1?1.65:i.type==="cannon"&&i.branch===0?1.35:1));function Zh(i,t,e=!1){return Math.max(1,i*(e?1:1-t))}class Kl{constructor(t="hero",e={}){this.heroId=t,this.research=e,this.gold=oe.gold,this.hp=oe.hp,this.wave=0,this.phase="ready",this.paused=!1,this.speed=1,this.time=0,this.rest=0,this.kills=0,this.seq=0,this.hero={walkDistance:0,lastStep:-1/0,lastStrike:-1/0,facing:.3,p:Ee(Lo(he[6]),Mn(he[6]).lane),route:[],hp:oe.heroHP,dead:0,cd:0},this.guardPost=this.hero.p,this.heroOrdered=!1,this.heroThink=0,this.findHeroPath=()=>[],this.cd=[0,0,0,0],this.armies=[],this.enemies=[],this.shots=[],this.fx=[],this.slots=he.map(()=>null),this.queue=[],this.elapsed=0,this.enemyPool=new Vr(160),this.shotPool=new Vr(200),this.effectPool=new Vr(200),this.onChange=()=>{},this.onAttack=n=>{},this.onImpact=n=>{},this.onSound=n=>{},this.barrierUntil=0,this.hero.hp=this.profile.hp,jh()}get profile(){return ql[this.heroId]}get ended(){return this.phase==="win"||this.phase==="lose"}get stars(){return this.phase==="win"?this.hp>=16?3:this.hp>=10?2:1:0}build(t,e){const n=ue[e];if(this.ended||!he[t]||this.slots[t]||this.gold<n.cost)return!1;if(this.gold-=n.cost,this.slots[t]={type:e,training:this.research[e],level:1,spent:n.cost,cd:0,priority:0},e==="barracks")for(let s=0;s<2;s++)this.soldier(t,Ee(Lo(he[t])+s*.7,Mn(he[t]).lane),1,1/0,s===0?"soldier":"pike");return this.effect(he[t],"build"),this.onChange(),!0}upgrade(t){const e=this.slots[t];if(!e||this.ended)return;const n=oe.upgrades[e.level-1];!n||this.gold<n||(this.gold-=n,e.spent+=n,e.level++,this.armies.filter(s=>s.home===t).forEach(s=>{s.level=e.level,s.hp>0&&(s.hp+=oe.soldierHP)}),e.type==="barracks"&&this.recruit(t,e.level,e.level===2?"soldier":"pike"),this.effect(he[t],"build"),this.onChange())}specialize(t,e){const n=this.slots[t];if(!n||n.level!==3||n.branch!==void 0||this.ended||this.paused||this.gold<gi)return!1;if(this.gold-=gi,n.spent+=gi,n.branch=e,n.type==="barracks"){const s=this.armies.filter(r=>r.home===t);for(const r of s)r.role=e===0?"pike":"hammer";e===0&&this.recruit(t,n.level,"pike")}return this.effect(he[t],"build"),this.onChange(),!0}sell(t){const e=this.slots[t];!e||this.ended||(this.gold+=Math.floor(e.spent*oe.refund),this.slots[t]=null,this.armies=this.armies.filter(n=>n.home!==t),this.onChange())}priority(t){const e=this.slots[t];e&&(e.priority=(e.priority+1)%4,this.onChange())}pause(){this.ended||(this.paused=!this.paused,this.onChange())}toggleSpeed(){this.speed=3-this.speed,this.onChange()}start(){this.paused||this.phase!=="rest"&&this.phase!=="ready"||(this.phase==="rest"&&(this.gold+=Math.ceil(this.rest/2)),this.phase="fight",this.elapsed=0,this.queue=Ln[this.wave++].flatMap(([t,e,n,s])=>Array.from({length:e},(r,o)=>({at:s+o*n,type:t}))).sort((t,e)=>t.at-e.at),this.onSound("wave"),this.onChange())}move(t){!t.length||this.paused||this.ended||this.hero.hp<=0||(this.guardPost=t[t.length-1],this.heroOrdered=!0,this.hero.route=t.slice(),this.effect(t[t.length-1],"move"))}planHeroMovement(t){const e=this.hero;if(this.heroOrdered||(this.heroThink-=t,this.heroThink>0))return;const n=this.enemies.filter(s=>s.hp>0&&(this.heroId==="frost"||s.type!=="bat")&&It(this.guardPost,s.p)<=this.profile.leash).sort((s,r)=>It(s.p,e.p)-It(r.p,e.p));this.heroThink=.32;for(const s of n){if(It(e.p,s.p)<this.profile.reach){e.route=[];return}const r=this.findHeroPath(e.p,s.p);if(r.length&&r.every(o=>It(o,this.guardPost)<=this.profile.leash)){e.route=r;return}}It(e.p,this.guardPost)>0?e.route=this.findHeroPath(e.p,this.guardPost):e.route.length=0}rally(t,e){const n=this.slots[t];if(this.paused||this.ended||(n==null?void 0:n.type)!=="barracks")return!1;const{d:s,lane:r}=Mn(e),o=Ee(s,r),a=Sr(n);if(It(he[t],e)>a||It(he[t],o)>a)return!1;for(const c of this.armies)c.home===t&&(c.targetId=void 0,c.march={goal:s,goalLane:r});return this.effect(o,"move"),!0}recruit(t,e,n){const s=this.armies.filter(a=>a.home===t),r=s[0];this.soldier(t,Ee(r.post.d,r.post.lane),e,1/0,n);const o=this.armies[this.armies.length-1];o.stance.z+=s.length===3?-.44:.44,s.length===4&&(o.stance.x+=.42),r.march&&(o.march={...r.march})}soldier(t,e,n,s,r){const o=Mn(e);this.armies.push({walkDistance:0,lastStep:-1/0,lastStrike:-1/0,post:o,road:{...o},role:r,home:t,p:e,stance:{x:e.x+(this.armies.length%2?.27:-.25),z:e.z},facing:-.6,level:n,expires:s,hp:oe.soldierHP*n,timer:0,cd:0})}walkSoldier(t,e,n,s){const r=t.road.d<0&&e<0&&t.road.lane!==n,o=(r?0:e)-t.road.d;if(t.road.d>=0&&(t.road.lane=n),o!==0){t.road.d=Math.abs(o)<=s?r?0:e:t.road.d+Math.sign(o)*s;const a=Ee(t.road.d,t.road.lane);t.walkDistance+=It(t.p,a),t.lastStep=this.time,t.facing=Hn(t.p,a,t.facing),t.stance.x+=a.x-t.p.x,t.stance.z+=a.z-t.p.z,t.p=a}return!r&&t.road.d===e}effect(t,e){this.fx.push(this.effectPool.acquire({p:{...t},type:e,age:0})),["shield","blast","burst","kill"].includes(e)||this.onSound(e)}attack(t,e,n,s,r=1,o){this.onAttack({kind:t,source:e,target:n,height:s,level:r,branch:o}),this.onSound("attack-"+t)}enemySwing(t,e){this.time<(t.nextSwing??0)||(t.nextSwing=this.time+.92,this.attack("claw",t.p,e,.68))}hit(t,e,n=!1,s=n?"mage":"melee",r=t.p,o=1,a){if(t.hp<=0)return;const c=Zh(e,Kn[t.type].armor,n);t.hp-=c,this.onImpact({kind:s,level:o,branch:a,source:{...r},p:{...t.p},id:t.id,type:t.type,facing:t.facing,amount:c,lethal:t.hp<=0}),this.onSound("hurt-"+s),t.flash=.13,t.hp<=0&&(this.gold+=Kn[t.type].reward,this.kills++,this.effect(t.p,"kill"),this.onChange())}iceBolt(t,e){const n={...this.hero.p};this.attack("mage",n,t.p,.95,1,0),this.shots.push(this.shotPool.acquire({a:n,b:{...t.p},target:t.id,type:"mage",level:1,branch:0,damage:e,launchHeight:.95,duration:.23,t:0}))}skill(t,e){if(this.paused||this.ended||this.cd[t]>0||!Number.isInteger(t)||t<0||t>3||t<2&&this.hero.hp<=0||t>=2&&!e)return!1;const n=this.hero.p,s=e||n;if(t<2&&this.heroId==="frost"){const r=this.enemies.filter(o=>o.hp>0&&It(n,o.p)<=(t===0?3.6:5));if(t===0){this.effect(n,"shield");for(const o of r)o.stun=Math.max(o.stun,2.5),this.hit(o,8,!0,"mage",n,1,0)}else{if(r.sort((o,a)=>It(n,o.p)-It(n,a.p)),!r.length)return!1;for(const o of r.slice(0,3))this.iceBolt(o,30)}this.hero.lastStrike=this.time}else if(t<2&&this.heroId==="forge")if(t===0){this.hero.lastStrike=this.time,this.effect(n,"blast");for(const r of this.enemies.filter(o=>o.hp>0&&o.type!=="bat"&&It(n,o.p)<=3.2))r.stun=Math.max(r.stun,.8),this.hit(r,36,!0,"blast",n)}else this.hero.hp=Math.min(this.profile.hp,this.hero.hp+24),this.barrierUntil=this.time+5,this.effect(n,"shield");else t===0?(this.attack("shield",n,n,.8),this.enemies.filter(r=>r.type!=="bat"&&It(n,r.p)<2.8).forEach(r=>{r.stun=1.8,this.hit(r,oe.shieldDamage,!1,"shield",n)}),this.effect(n,"shield")):t===1&&(this.hero.hp=Math.min(this.profile.hp,this.hero.hp+oe.heal),this.armies.filter(r=>r.hp>0&&It(r.p,n)<4).forEach(r=>r.hp=Math.min(oe.soldierHP*r.level,r.hp+oe.heal)),this.effect(n,"heal"));if(t===2){const{d:r,lane:o}=Mn(s);for(let a=0;a<3;a++)this.soldier(-1,Ee(r+a*.5,o),1,oe.reinforceTime,a===2?"hammer":"soldier");this.effect(Ee(r,o),"build")}return t===3&&(this.attack("blast",s,s,2.8),this.enemies.filter(r=>It(r.p,s)<=oe.blastRadius).forEach(r=>this.hit(r,oe.blast,!0,"blast",s)),this.effect(s,"blast")),this.cd[t]=oe.skillCD[t],this.onChange(),!0}targets(t,e){return this.enemies.filter(n=>n.hp>0&&(n.type!=="bat"||t.type==="arrow"||t.type==="mage")&&It(e,n.p)<=Sr(t)).sort((n,s)=>[s.d-n.d,It(n.p,e)-It(s.p,e),s.hp-n.hp,n.hp-s.hp][t.priority])}step(t){var r,o,a,c;if(this.paused||this.ended)return;if(this.time+=t,this.cd=this.cd.map(l=>Math.max(0,l-t)),this.fx.forEach(l=>l.age+=t),this.fx=this.fx.filter(l=>l.age<Ia?!0:(this.effectPool.release(l),!1)),this.phase==="rest"&&(this.rest-=t)<=0&&this.start(),this.phase==="fight")for(this.elapsed+=t;this.queue.length&&this.queue[0].at<=this.elapsed;){const{type:l}=this.queue.shift(),h=Kn[l].hp,f=this.seq%(Nn.length||1),u=-(((r=Nn[f])==null?void 0:r.total)??0);this.enemies.push(this.enemyPool.acquire({type:l,hp:h,max:h,id:++this.seq,d:u,lane:f,p:Ee(u,f),facing:Hn(Ee(u,f),Ee(u+.1,f),0),flash:0,nextSwing:0,stun:0}))}const e=new Set,n=this.hero;if(n.hp<=0)(n.dead-=t)<=0&&(n.hp=this.profile.hp,n.route=[],this.heroOrdered=!1);else{this.planHeroMovement(t);let l=t*4.4;for(;l>0&&n.route.length;){const u=n.route[0],d=It(n.p,u);n.walkDistance+=Math.min(l,d),d>0&&(n.lastStep=this.time),n.facing=Hn(n.p,u,n.facing),d<=l?(n.p=n.route.shift(),l-=d):(n.p={x:n.p.x+(u.x-n.p.x)*l/d,z:n.p.z+(u.z-n.p.z)*l/d},l=0)}this.heroOrdered&&!n.route.length&&(this.heroOrdered=!1,this.heroThink=.4);const h=n.p;n.cd-=t;const f=this.enemies.find(u=>u.hp>0&&(this.heroId==="frost"||u.type!=="bat")&&It(u.p,this.guardPost)<=this.profile.leash&&It(u.p,h)<this.profile.reach);if(f&&!this.heroOrdered){n.route=[],n.facing=Hn(h,f.p,n.facing);const u=f.type!=="bat"&&It(f.p,h)<1.45;u&&(f.facing=Hn(f.p,h,f.facing),e.add(f.id)),n.cd<=0&&(n.lastStrike=this.time,this.heroId==="frost"?this.iceBolt(f,this.profile.damage):(this.attack("melee",h,f.p,.83),this.hit(f,this.profile.damage,!1,"melee",h)),n.cd=this.profile.interval),u&&f.hp>0&&f.stun<=0&&(this.enemySwing(f,h),n.hp-=t*(f.type==="king"?18:5)*(this.time<this.barrierUntil?.35:1)),n.hp<=0&&(n.dead=oe.revive)}else n.hp=Math.min(this.profile.hp,n.hp+t*1.6)}const s=new Set;for(const l of this.armies){if(l.expires-=t,l.hp<=0){(l.timer-=t)<=0&&(l.hp=oe.soldierHP*l.level);continue}if(l.march){if(!this.walkSoldier(l,l.march.goal,l.march.goalLane,3.2*t))continue;l.post={...l.road},l.march=void 0}l.cd-=t;let h;if(l.home>=0){let u=1/0;const d=this.armies.filter(_=>_!==l&&_.home===l.home&&_.hp>0&&!_.march&&_.targetId!==void 0);for(const _ of this.enemies){if(_.hp<=0||_.type==="bat")continue;const m=_.d<0&&l.post.d<0&&(_.lane??0)!==l.post.lane?-_.d-l.post.d:Math.abs(_.d-l.post.d),v=d.some(A=>A.targetId===_.id&&It(A.stance,_.p)<=1.35);if(m>(v?3.8:2.8))continue;const x=e.has(_.id)||s.has(_.id),M=It(l.stance,_.p)+(x?10:0)-(_.id===l.targetId?.5:0);M<u&&(h=_,u=M)}if(l.targetId=h==null?void 0:h.id,!h){this.walkSoldier(l,l.post.d,l.post.lane,3.2*t);continue}s.add(h.id);const g=l.role==="pike"?1.05:.76;if(It(l.stance,h.p)>g&&(this.walkSoldier(l,h.d,h.lane??0,3.2*t),It(l.stance,h.p)>g))continue}else if(h=this.enemies.find(u=>u.hp>0&&u.type!=="bat"&&!e.has(u.id)&&It(u.p,l.p)<1.3),!h)continue;l.facing=Hn(l.stance,h.p,l.facing);const f=!e.has(h.id);f&&(h.facing=Hn(h.p,l.stance,h.facing)),e.add(h.id),l.cd<=0&&(l.lastStrike=this.time,this.attack("melee",l.stance,h.p,.56,l.level,(o=this.slots[l.home])==null?void 0:o.branch),this.hit(h,(l.role==="hammer"?12:7)*l.level*jl((a=this.slots[l.home])==null?void 0:a.training),!1,"melee",l.stance,l.level,(c=this.slots[l.home])==null?void 0:c.branch),l.role==="hammer"&&(h.stun=Math.max(h.stun,.45)),l.cd=l.role==="hammer"?1.6:1),f&&h.hp>0&&h.stun<=0&&(this.enemySwing(h,l.stance),l.hp-=t*(h.type==="king"?25:8)),l.hp<=0&&(l.timer=oe.soldierRevive)}this.armies=this.armies.filter(l=>l.expires>0),this.slots.forEach((l,h)=>{var d,g;if(!l||l.type==="barracks"||(l.cd-=t)>0)return;const f=this.targets(l,he[h]);if(!f.length){l.cd=.15;return}const u=l.type==="arrow"&&l.branch===0||l.type==="mage"&&l.branch===1;for(const[_,p]of f.slice(0,u?2:1).entries()){const m={...he[h]};u&&(m.x+=_===0?-.32:.32),l.type==="cannon"&&l.branch===1&&(m.x+=l.rightBarrel?.36:-.36,l.rightBarrel=!l.rightBarrel),this.attack(l.type,m,p.p,Io,l.level,l.branch),this.shots.push(this.shotPool.acquire({blastBonus:.2*(((d=l.training)==null?void 0:d.specialty)??0),launchHeight:Io,a:m,b:{...p.p},target:p.id,type:l.type,level:l.level,branch:l.branch,damage:hr(l),t:0,duration:l.type==="cannon"?.43:.22}))}l.cd=ue[l.type].interval*(l.type==="arrow"?1-.05*(((g=l.training)==null?void 0:g.specialty)??0):1)*(l.type==="cannon"&&l.branch===1?.6:1)});for(const l of this.shots){const h=this.enemies.find(f=>f.id===l.target&&f.hp>0);h&&l.type!=="cannon"&&(l.b=h.p),l.t+=t,!(l.t<l.duration)&&(l.type==="cannon"?(this.enemies.filter(f=>f.type!=="bat"&&It(f.p,l.b)<(l.branch===0?2.4:1.65)+(l.blastBonus??0)).forEach(f=>this.hit(f,l.damage,!1,"cannon",It(f.p,l.b)>.12?l.b:l.a,l.level,l.branch)),this.effect(l.b,"burst")):h&&(l.type==="mage"&&l.branch===0&&(h.stun=Math.max(h.stun,.65)),this.hit(h,l.damage,l.type==="mage",l.type==="mage"?"mage":"arrow",l.a,l.level,l.branch)))}this.shots=this.shots.filter(l=>l.t<l.duration?!0:(this.shotPool.release(l),!1));for(const l of this.enemies){if(l.hp<=0)continue;l.flash=Math.max(0,l.flash-t),l.stun=Math.max(0,l.stun-t),!e.has(l.id)&&!l.stun&&(l.d+=Kn[l.type].speed*t);const h=Ee(l.d,l.lane);l.facing=Hn(l.p,h,l.facing),l.p=h,l.d>=Wl&&(this.hp=Math.max(0,this.hp-Kn[l.type].leak),l.hp=0,this.effect(l.p,"leak"),this.onChange())}this.enemies=this.enemies.filter(l=>l.hp>0?!0:(this.enemyPool.release(l),!1)),this.hp?this.phase==="fight"&&!this.enemies.length&&!this.queue.length&&(this.gold+=oe.waveReward,this.phase=this.wave===Ln.length?"win":"rest",this.rest=oe.rest,this.onChange()):(this.phase="lose",this.onChange())}}const Jh={upgrade:'<path d="m5 11 7-7 7 7h-4v9H9v-9z"/>',target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>',castle:'<path d="M3 20h18M4 19V8h3V5h3v4h4V5h3v3h3v11M9 19v-4a3 3 0 016 0v4M5 5V3m14 2V3"/>',book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',sound:'<path d="M3 10h4l5-5v14l-5-5H3zM16 8q4 4 0 8m2-11q7 7 0 14"/>',mute:'<path d="M3 10h4l5-5v14l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3.4"/>',play:'<path fill="currentColor" d="m7 4 13 8-13 8z"/>',heart:'<path fill="currentColor" d="M12 20 3.4 12A5.4 5.4 0 0112 5.5 5.4 5.4 0 0120.6 12z"/>',coin:'<circle cx="12" cy="12" r="9" fill="currentColor"/><circle cx="12" cy="12" r="6" stroke="#fff0ab"/><path d="m12 8 2.5 4-2.5 4-2.5-4z" fill="#fff0ab" stroke="none"/>',flag:'<path d="M5 21V3m1 1h13l-3 4 3 4H6"/>',tower:'<path d="M4 21h16M7 20l1-10h8l1 10M5 4v5l3 2h8l3-2V4h-3v3h-3V4h-3v3H8V4z"/>',shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5z"/><path d="m13 6-4 7h4l-2 5 6-9h-4z" fill="currentColor" stroke="none"/>',heal:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',army:'<path d="m4 20 13-15 3-1-1 4L6 22m-2-8 7 6M4 3l3 1 13 15-2 2L5 6zM14 20l6-6"/>',bomb:'<circle cx="10" cy="15" r="6"/><path d="m12 9 2-4 3 1 1-3m0 7 3 1m-1-4 2-1M5 17l3 2"/>',chevron:'<path d="m9 5 7 7-7 7"/>',close:'<path d="m6 6 12 12m0-12L6 18"/>'},Yi=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(Jh[i]||"")+"</svg>",$h=["nw","ne","sw","se"],mc=["最前","最近","最高生命","最低生命"];class Qh{constructor(t,e,n){this.wheel=t,this.catalog=e,this.icons=n,this.index=-1,this.pending=null,this.signature=""}select(t){this.index=this.index===t?-1:t,this.pending=null}close(){this.index=-1,this.pending=null}previewRange(t){return this.pending&&this.pending in ue?ue[this.pending].range+Yl(this.pending,t.research[this.pending]):0}act(t,e){if(this.index<0||t.ended||t.paused)return;const n=t.slots[this.index];if(e==="priority"){n&&n.type!=="barracks"&&t.priority(this.index),this.pending=null;return}if(e in ue&&(n||t.gold<ue[e].cost)||e==="upgrade"&&(!n||!oe.upgrades[n.level-1]||oe.upgrades[n.level-1]>t.gold)||(e==="first"||e==="second")&&(!n||n.level!==3||n.branch!==void 0||t.gold<gi)||e==="sell"&&!n)return;if(this.pending!==e){this.pending=e;return}const s=this.index;this.close(),e==="upgrade"?t.upgrade(s):e==="first"||e==="second"?t.specialize(s,e==="first"?0:1):e==="sell"?t.sell(s):t.build(s,e)}render(t){if(this.wheel.hidden=this.index<0,this.index<0)return this.signature="","";const e=t.slots[this.index],n=e?oe.upgrades[e.level-1]:0,s=e?Math.floor(e.spent*oe.refund):0,r=(a,c,l,h,f,u,d)=>{const g=this.pending===a,_=g?"✓":a in ue?'<img alt="" src="'+this.icons[a]+'">':Yi(h);return'<button class="choice '+(g?"pending":"")+'" data-pos="'+c+'" data-act="'+a+'" aria-label="'+(g?"确认":"")+l+" "+f+'" title="'+d+'" '+(u?"disabled":"")+">"+_+"<span>"+(g?"确认":l)+"</span>"+(f?"<small>"+f+"</small>":"")+"</button>"},o=[this.index,this.pending,e==null?void 0:e.level,e==null?void 0:e.type,e==null?void 0:e.branch,e==null?void 0:e.priority,t.gold].join("/");if(o!==this.signature&&(this.signature=o,this.catalog.innerHTML=e?(e.level===3&&e.branch===void 0?ms[e.type].map((a,c)=>r(c===0?"first":"second",c===0?"nw":"ne",a.name,a.icon,String(gi),t.gold<gi,a.desc)).join(""):r("upgrade","n",n?"升级":"满级","upgrade",n?String(n):"",!n||t.gold<n,n&&t.gold<n?"还差 "+(n-t.gold)+" 金币":"升级防御塔"))+r("sell",e.level===3&&e.branch===void 0&&e.type!=="barracks"?"sw":"s","出售","coin","+"+s,!1,"出售返还 "+s+" 金币")+(e.type!=="barracks"?r("priority",e.level===3&&e.branch===void 0?"se":"e","索敌","target","",!1,"切换索敌 · "+mc[e.priority]):""):Object.keys(ue).map((a,c)=>{const l=ue[a];return r(a,$h[c],l.name,"",String(l.cost),l.cost>t.gold,l.cost>t.gold?"还差 "+(l.cost-t.gold)+" 金币":l.desc)}).join("")),e&&(this.pending==="first"||this.pending==="second")){const a=ms[e.type][this.pending==="first"?0:1];return a.name+" · "+a.desc+" · 再点确认"}if(this.pending==="sell")return"出售"+ue[e.type].name+" · 返还 "+s+" 金币 · 再点确认";if(this.pending==="upgrade"&&(e==null?void 0:e.type)==="barracks")return"升至 "+(e.level+1)+" 级 · 驻兵增至 "+(e.level+2)+" 名 · 再点确认";if(this.pending==="upgrade")return"升至 "+(e.level+1)+" 级 · 伤害 "+hr(e)+" → "+hr({...e,level:e.level+1})+" · 再点确认";if(this.pending&&this.pending in ue){const a=ue[this.pending];return a.name+" · "+a.desc+" · "+a.cost+" 金币 · 再点确认"}if((e==null?void 0:e.branch)!==void 0){const a=ms[e.type][e.branch];return a.name+" · "+a.desc+(e.type==="barracks"?" · 点击圈内道路集结":"")}return(e==null?void 0:e.level)===3?ue[e.type].name+" 三级 · 选择进阶方向（各 "+gi+" 金币）"+(e.type==="barracks"?" · 点击圈内道路集结":""):(e==null?void 0:e.type)==="barracks"?"兵营 "+e.level+" 级 · 点击范围圈内的道路设置集结点":e?ue[e.type].name+" "+e.level+" 级 · 伤害 "+hr(e)+" · 射程 "+Sr(e).toFixed(1)+(" · 索敌 "+mc[e.priority]):""}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Da="169",tu=0,gc=1,eu=2,Zl=1,Jl=2,Cn=3,ti=0,Ve=1,ze=2,Jn=0,Wi=1,_c=2,vc=3,xc=4,nu=5,fi=100,iu=101,su=102,ru=103,ou=104,au=200,cu=201,lu=202,hu=203,No=204,Fo=205,uu=206,fu=207,du=208,pu=209,mu=210,gu=211,_u=212,vu=213,xu=214,Oo=0,zo=1,Bo=2,ji=3,ko=4,Ho=5,Vo=6,Go=7,Ua=0,Mu=1,yu=2,$n=0,Su=1,bu=2,Eu=3,wu=4,Tu=5,Au=6,Ru=7,$l=300,Ki=301,Zi=302,Wo=303,Xo=304,Lr=306,qo=1e3,_i=1001,Yo=1002,sn=1003,Cu=1004,Ns=1005,dn=1006,Gr=1007,vi=1008,Fn=1009,Ql=1010,th=1011,Es=1012,Na=1013,xi=1014,In=1015,Ls=1016,Fa=1017,Oa=1018,Ji=1020,eh=35902,nh=1021,ih=1022,pn=1023,sh=1024,rh=1025,Xi=1026,$i=1027,oh=1028,za=1029,ah=1030,Ba=1031,ka=1033,ur=33776,fr=33777,dr=33778,pr=33779,jo=35840,Ko=35841,Zo=35842,Jo=35843,$o=36196,Qo=37492,ta=37496,ea=37808,na=37809,ia=37810,sa=37811,ra=37812,oa=37813,aa=37814,ca=37815,la=37816,ha=37817,ua=37818,fa=37819,da=37820,pa=37821,mr=36492,ma=36494,ga=36495,ch=36283,_a=36284,va=36285,xa=36286,Pu=3200,Lu=3201,Ha=0,Iu=1,Zn="",vn="srgb",ni="srgb-linear",Va="display-p3",Ir="display-p3-linear",br="linear",pe="srgb",Er="rec709",wr="p3",Ti=7680,Mc=519,Du=512,Uu=513,Nu=514,lh=515,Fu=516,Ou=517,zu=518,Bu=519,yc=35044,ku=35048,Sc="300 es",Dn=2e3,Tr=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bc=1234567;const gs=Math.PI/180,ws=180/Math.PI;function Si(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Ga(i,t){return(i%t+t)%t}function Hu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vu(i,t,e){return i!==t?(e-i)/(t-i):0}function _s(i,t,e){return(1-e)*i+e*t}function Gu(i,t,e,n){return _s(i,t,1-Math.exp(-e*n))}function Wu(i,t=1){return t-Math.abs(Ga(i,t*2)-t)}function Xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ju(i,t){return i+Math.random()*(t-i)}function Ku(i){return i*(.5-Math.random())}function Zu(i){i!==void 0&&(bc=i);let t=bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ju(i){return i*gs}function $u(i){return i*ws}function Qu(i){return(i&i-1)===0&&i!==0}function tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const tn={DEG2RAD:gs,RAD2DEG:ws,generateUUID:Si,clamp:we,euclideanModulo:Ga,mapLinear:Hu,inverseLerp:Vu,lerp:_s,damp:Gu,pingpong:Wu,smoothstep:Xu,smootherstep:qu,randInt:Yu,randFloat:ju,randFloatSpread:Ku,seededRandom:Zu,degToRad:Ju,radToDeg:$u,isPowerOfTwo:Qu,ceilPowerOfTwo:tf,floorPowerOfTwo:ef,setQuaternionFromProperEuler:nf,normalize:Fe,denormalize:Hi};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,s,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],x=s[4],M=s[7],A=s[2],w=s[5],T=s[8];return r[0]=o*_+a*v+c*A,r[3]=o*p+a*x+c*w,r[6]=o*m+a*M+c*T,r[1]=l*_+h*v+f*A,r[4]=l*p+h*x+f*w,r[7]=l*m+h*M+f*T,r[2]=u*_+d*v+g*A,r[5]=u*p+d*x+g*w,r[8]=u*m+d*M+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wr.makeScale(t,e)),this}rotate(t){return this.premultiply(Wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wr=new Jt;function hh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=Ar("canvas");return i.style.display="block",i}const Ec={};function gr(i){i in Ec||(Ec[i]=!0,console.warn(i))}function rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function of(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function af(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const wc=new Jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Tc=new Jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),os={[ni]:{transfer:br,primaries:Er,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[vn]:{transfer:pe,primaries:Er,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ir]:{transfer:br,primaries:wr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Tc),fromReference:i=>i.applyMatrix3(wc)},[Va]:{transfer:pe,primaries:wr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Tc),fromReference:i=>i.applyMatrix3(wc).convertLinearToSRGB()}},cf=new Set([ni,Ir]),ae={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!cf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=os[t].toReference,s=os[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return os[i].primaries},getTransfer:function(i){return i===Zn?br:os[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(os[t].luminanceCoefficients)}};function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class lf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=Ar("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hf=0;class uh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qr(s[o].image)):r.push(qr(s[o]))}else r=qr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uf=0;class Ge extends ns{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=_i,s=_i,r=dn,o=vi,a=pn,c=Fn,l=Ge.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Si(),this.name="",this.source=new uh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qo:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qo:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=$l;Ge.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,M=(d+1)/2,A=(m+1)/2,w=(h+u)/4,T=(f+_)/4,P=(g+p)/4;return x>M&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=T/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ff extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new uh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends ff{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fh extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Is{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==u||l!==d||h!==g){let p=1-a;const m=c*u+l*d+h*g+f*_,v=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const A=Math.sqrt(x),w=Math.atan2(A,m*v);p=Math.sin(p*w)/A,a=Math.sin(a*w)/A}const M=a*v;if(c=c*p+u*M,l=l*p+d*M,h=h*p+g*M,f=f*p+_*M,p===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ac.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yr.copy(this).projectOnVector(t),this.sub(Yr)}reflect(t){return this.sub(Yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yr=new L,Ac=new Is;class is{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(t.matrixWorld),this.union(Fs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),Os.subVectors(this.max,as),Ri.subVectors(t.a,as),Ci.subVectors(t.b,as),Pi.subVectors(t.c,as),Vn.subVectors(Ci,Ri),Gn.subVectors(Pi,Ci),si.subVectors(Ri,Pi);let e=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-si.z,si.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,si.z,0,-si.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-si.y,si.x,0];return!jr(e,Ri,Ci,Pi,Os)||(e=[1,0,0,0,1,0,0,0,1],!jr(e,Ri,Ci,Pi,Os))?!1:(zs.crossVectors(Vn,Gn),e=[zs.x,zs.y,zs.z],jr(e,Ri,Ci,Pi,Os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new L,new L,new L,new L,new L,new L,new L,new L],an=new L,Fs=new is,Ri=new L,Ci=new L,Pi=new L,Vn=new L,Gn=new L,si=new L,as=new L,Os=new L,zs=new L,ri=new L;function jr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ri.fromArray(i,r);const a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),c=t.dot(ri),l=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const pf=new is,cs=new L,Kr=new L;class Wa{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):pf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Kr)),this.expandByPoint(cs.copy(t.center).sub(Kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new L,Zr=new L,Bs=new L,Wn=new L,Jr=new L,ks=new L,$r=new L;class dh{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zr.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(Zr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Bs),a=Wn.dot(this.direction),c=-Wn.dot(Bs),l=Wn.lengthSq(),h=Math.abs(1-o*o);let f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){const _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zr).addScaledVector(Bs,u),d}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){Jr.subVectors(e,t),ks.subVectors(n,t),$r.crossVectors(Jr,ks);let o=this.direction.dot($r),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);const c=a*this.direction.dot(ks.crossVectors(Wn,ks));if(c<0)return null;const l=a*this.direction.dot(Jr.cross(Wn));if(l<0||c+l>o)return null;const h=-a*Wn.dot($r);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){const u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,gf)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Xn.crossVectors(n,qe),Xn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Xn.crossVectors(n,qe)),Xn.normalize(),Hs.crossVectors(qe,Xn),s[0]=Xn.x,s[4]=Hs.x,s[8]=qe.x,s[1]=Xn.y,s[5]=Hs.y,s[9]=qe.y,s[2]=Xn.z,s[6]=Hs.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],x=n[7],M=n[11],A=n[15],w=s[0],T=s[4],P=s[8],B=s[12],y=s[1],b=s[5],z=s[9],O=s[13],X=s[2],Z=s[6],N=s[10],tt=s[14],q=s[3],xt=s[7],j=s[11],K=s[15];return r[0]=o*w+a*y+c*X+l*q,r[4]=o*T+a*b+c*Z+l*xt,r[8]=o*P+a*z+c*N+l*j,r[12]=o*B+a*O+c*tt+l*K,r[1]=h*w+f*y+u*X+d*q,r[5]=h*T+f*b+u*Z+d*xt,r[9]=h*P+f*z+u*N+d*j,r[13]=h*B+f*O+u*tt+d*K,r[2]=g*w+_*y+p*X+m*q,r[6]=g*T+_*b+p*Z+m*xt,r[10]=g*P+_*z+p*N+m*j,r[14]=g*B+_*O+p*tt+m*K,r[3]=v*w+x*y+M*X+A*q,r[7]=v*T+x*b+M*Z+A*xt,r[11]=v*P+x*z+M*N+A*j,r[15]=v*B+x*O+M*tt+A*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+_*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+p*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=f*p*l-_*u*l+_*c*d-a*p*d-f*c*m+a*u*m,x=g*u*l-h*p*l-g*c*d+o*p*d+h*c*m-o*u*m,M=h*_*l-g*f*l+g*a*d-o*_*d-h*a*m+o*f*m,A=g*f*c-h*_*c-g*a*u+o*_*u+h*a*p-o*f*p,w=e*v+n*x+s*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=v*T,t[1]=(_*u*r-f*p*r-_*s*d+n*p*d+f*s*m-n*u*m)*T,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*T,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*T,t[4]=x*T,t[5]=(h*p*r-g*u*r+g*s*d-e*p*d-h*s*m+e*u*m)*T,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*T,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*T,t[8]=M*T,t[9]=(g*f*r-h*_*r-g*n*d+e*_*d+h*n*m-e*f*m)*T,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*T,t[12]=A*T,t[13]=(h*_*s-g*f*s+g*n*u-e*_*u-h*n*p+e*f*p)*T,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*T,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,_=o*h,p=o*f,m=a*f,v=c*l,x=c*h,M=c*f,A=n.x,w=n.y,T=n.z;return s[0]=(1-(_+m))*A,s[1]=(d+M)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(u+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(g+x)*T,s[9]=(p-v)*T,s[10]=(1-(u+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Li.set(s[0],s[1],s[2]).length();const o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);const l=1/r,h=1/o,f=1/a;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,e.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Dn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let d,g;if(a===Dn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Tr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Dn){const c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h;let g,_;if(a===Dn)g=(o+r)*f,_=-2*f;else if(a===Tr)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Li=new L,cn=new me,mf=new L(0,0,0),gf=new L(1,1,1),Xn=new L,Hs=new L,qe=new L,Rc=new me,Cc=new Is;class gn{constructor(t=0,e=0,n=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Xa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _f=0;const Pc=new L,Ii=new Is,Tn=new me,Vs=new L,ls=new L,vf=new L,xf=new Is,Lc=new L(1,0,0),Ic=new L(0,1,0),Dc=new L(0,0,1),Uc={type:"added"},Mf={type:"removed"},Di={type:"childadded",child:null},Qr={type:"childremoved",child:null};class Ie extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new L,e=new gn,n=new Is,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Dc,t)}translateOnAxis(t,e){return Pc.copy(t).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ls,Vs,this.up):Tn.lookAt(Vs,ls,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mf),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ie.DEFAULT_UP=new L(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new L,An=new L,to=new L,Rn=new L,Ui=new L,Ni=new L,Nc=new L,eo=new L,no=new L,io=new L,so=new ve,ro=new ve,oo=new ve;class en{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),An.subVectors(n,e),to.subVectors(t,e);const o=ln.dot(ln),a=ln.dot(An),c=ln.dot(to),l=An.dot(An),h=An.dot(to),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rn.x),c.addScaledVector(o,Rn.y),c.addScaledVector(a,Rn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return so.setScalar(0),ro.setScalar(0),oo.setScalar(0),so.fromBufferAttribute(t,e),ro.fromBufferAttribute(t,n),oo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(so,r.x),o.addScaledVector(ro,r.y),o.addScaledVector(oo,r.z),o}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),An.subVectors(t,e),ln.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),An.subVectors(this.a,this.b),ln.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return en.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,n),Ni.subVectors(r,n),eo.subVectors(t,n);const c=Ui.dot(eo),l=Ni.dot(eo);if(c<=0&&l<=0)return e.copy(n);no.subVectors(t,s);const h=Ui.dot(no),f=Ni.dot(no);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ui,o);io.subVectors(t,r);const d=Ui.dot(io),g=Ni.dot(io);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ni,a);const p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Nc.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Nc,a);const m=1/(p+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Ga(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ao(o,r,t+1/3),this.g=ao(o,r,t),this.b=ao(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const n=ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ae.fromWorkingColorSpace(Ue.copy(this),t),Math.round(we(Ue.r*255,0,255))*65536+Math.round(we(Ue.g*255,0,255))*256+Math.round(we(Ue.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,s=Ue.g,r=Ue.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=vn){ae.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,s=Ue.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(Gs);const n=_s(qn.h,Gs.h,e),s=_s(qn.s,Gs.s,e),r=_s(qn.l,Gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new qt;qt.NAMES=ph;let yf=0;class bi extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Wi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Fo,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==No&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class di extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new L,Ws=new ot;class Ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ws.fromBufferAttribute(this,e),Ws.applyMatrix3(t),this.setXY(e,Ws.x,Ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}}class mh extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gh extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Sf=0;const Qe=new me,co=new Ie,Fi=new L,Ye=new is,hs=new is,Re=new L;class ye extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hh(t)?gh:mh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return co.lookAt(t),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(Ye.min,hs.min),Ye.expandByPoint(Re),Re.addVectors(Ye.max,hs.max),Ye.expandByPoint(Re)):(Ye.expandByPoint(hs.min),Ye.expandByPoint(hs.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Re.fromBufferAttribute(a,l),c&&(Fi.fromBufferAttribute(t,l),Re.add(Fi)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new L,c[P]=new L;const l=new L,h=new L,f=new L,u=new ot,d=new ot,g=new ot,_=new L,p=new L;function m(P,B,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,B),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,B),g.fromBufferAttribute(r,y),h.sub(l),f.sub(l),d.sub(u),g.sub(u);const b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(b),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(b),a[P].add(_),a[B].add(_),a[y].add(_),c[P].add(p),c[B].add(p),c[y].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,B=v.length;P<B;++P){const y=v[P],b=y.start,z=y.count;for(let O=b,X=b+z;O<X;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new L,M=new L,A=new L,w=new L;function T(P){A.fromBufferAttribute(s,P),w.copy(A);const B=a[P];x.copy(B),x.sub(A.multiplyScalar(A.dot(B))).normalize(),M.crossVectors(w,B);const b=M.dot(c[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,b)}for(let P=0,B=v.length;P<B;++P){const y=v[P],b=y.start,z=y.count;for(let O=b,X=b+z;O<X;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[d++]}return new Ze(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fc=new me,oi=new dh,Xs=new Wa,Oc=new L,qs=new L,Ys=new L,js=new L,lo=new L,Ks=new L,zc=new L,Zs=new L;class ce extends Ie{constructor(t=new ye,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ks.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(lo.fromBufferAttribute(f,t),o?Ks.addScaledVector(lo,h):Ks.addScaledVector(lo.sub(e),h))}e.add(Ks)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(Xs.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Xs,Oc)===null||oi.origin.distanceToSquared(Oc)>(t.far-t.near)**2))&&(Fc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,A=x;M<A;M+=3){const w=a.getX(M),T=a.getX(M+1),P=a.getX(M+2);s=Js(this,m,t,n,l,h,f,w,T,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const v=a.getX(p),x=a.getX(p+1),M=a.getX(p+2);s=Js(this,o,t,n,l,h,f,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,A=x;M<A;M+=3){const w=M,T=M+1,P=M+2;s=Js(this,m,t,n,l,h,f,w,T,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const v=p,x=p+1,M=p+2;s=Js(this,o,t,n,l,h,f,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function bf(i,t,e,n,s,r,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ti,a),c===null)return null;Zs.copy(a),Zs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Zs);return l<e.near||l>e.far?null:{distance:l,point:Zs.clone(),object:i}}function Js(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,qs),i.getVertexPosition(c,Ys),i.getVertexPosition(l,js);const h=bf(i,t,e,n,qs,Ys,js,zc);if(h){const f=new L;en.getBarycoord(zc,qs,Ys,js,f),s&&(h.uv=en.getInterpolatedAttribute(s,a,c,l,f,new ot)),r&&(h.uv1=en.getInterpolatedAttribute(r,a,c,l,f,new ot)),o&&(h.normal=en.getInterpolatedAttribute(o,a,c,l,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new L,materialIndex:0};en.getNormal(qs,Ys,js,u.normal),h.face=u,h.barycoord=f}return h}class ss extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function g(_,p,m,v,x,M,A,w,T,P,B){const y=M/T,b=A/P,z=M/2,O=A/2,X=w/2,Z=T+1,N=P+1;let tt=0,q=0;const xt=new L;for(let j=0;j<N;j++){const K=j*b-O;for(let ht=0;ht<Z;ht++){const dt=ht*y-z;xt[_]=dt*v,xt[p]=K*x,xt[m]=X,l.push(xt.x,xt.y,xt.z),xt[_]=0,xt[p]=0,xt[m]=w>0?1:-1,h.push(xt.x,xt.y,xt.z),f.push(ht/T),f.push(1-j/P),tt+=1}}for(let j=0;j<P;j++)for(let K=0;K<T;K++){const ht=u+K+Z*j,dt=u+K+Z*(j+1),k=u+(K+1)+Z*(j+1),J=u+(K+1)+Z*j;c.push(ht,dt,J),c.push(dt,k,J),q+=6}a.addGroup(d,q,B),d+=q,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=Qi(i[e]);for(const s in n)t[s]=n[s]}return t}function Ef(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _h(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const wf={clone:Qi,merge:Oe};var Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vh extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new L,Bc=new ot,kc=new ot;class fn extends vh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,kc),e.subVectors(kc,Bc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,zi=1;class Rf extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(Oi,zi,t,e);s.layers=this.layers,this.add(s);const r=new fn(Oi,zi,t,e);r.layers=this.layers,this.add(r);const o=new fn(Oi,zi,t,e);o.layers=this.layers,this.add(o);const a=new fn(Oi,zi,t,e);a.layers=this.layers,this.add(a);const c=new fn(Oi,zi,t,e);c.layers=this.layers,this.add(c);const l=new fn(Oi,zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xh extends Ge{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cf extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ss(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Jn});r.uniforms.tEquirect.value=e;const o=new ce(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=dn),new Rf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const ho=new L,Pf=new L,Lf=new Jt;class Pn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ho.subVectors(n,e).cross(Pf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ho),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Lf.getNormalMatrix(t),s=this.coplanarPoint(ho).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Wa,$s=new L;class qa{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],_=s[10],p=s[11],m=s[12],v=s[13],x=s[14],M=s[15];if(n[0].setComponents(c-r,u-l,p-d,M-m).normalize(),n[1].setComponents(c+r,u+l,p+d,M+m).normalize(),n[2].setComponents(c+o,u+h,p+g,M+v).normalize(),n[3].setComponents(c-o,u-h,p-g,M-v).normalize(),n[4].setComponents(c-a,u-f,p-_,M-x).normalize(),e===Dn)n[5].setComponents(c+a,u+f,p+_,M+x).normalize();else if(e===Tr)n[5].setComponents(a,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($s.x=s.normal.x>0?t.max.x:t.min.x,$s.y=s.normal.y>0?t.max.y:t.min.y,$s.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Mh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function If(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const _=f[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class ts extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const v=m*u-o;for(let x=0;x<l;x++){const M=x*f-r;g.push(M,-v,0),_.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const x=v+l*m,M=v+l*(m+1),A=v+1+l*(m+1),w=v+1+l*m;d.push(x,M,w),d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.width,t.height,t.widthSegments,t.heightSegments)}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nd=`#define PI 3.141592653589793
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
} // validated`,id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sd=`vec3 transformedNormal = objectNormal;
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
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",hd=`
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
}`,ud=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Md=`#ifdef USE_GRADIENTMAP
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
}`,yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pd=`PhysicalMaterial material;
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
#endif`,Ld=`struct PhysicalMaterial {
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
}`,Id=`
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ep=`#ifdef USE_NORMALMAP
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
#endif`,np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,kp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`uniform float scale;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Yp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Kp=`#define LAMBERT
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
}`,Zp=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,o0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Df,alphahash_pars_fragment:Uf,alphamap_fragment:Nf,alphamap_pars_fragment:Ff,alphatest_fragment:Of,alphatest_pars_fragment:zf,aomap_fragment:Bf,aomap_pars_fragment:kf,batching_pars_vertex:Hf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Jf,color_fragment:$f,color_pars_fragment:Qf,color_pars_vertex:td,color_vertex:ed,common:nd,cube_uv_reflection_fragment:id,defaultnormal_vertex:sd,displacementmap_pars_vertex:rd,displacementmap_vertex:od,emissivemap_fragment:ad,emissivemap_pars_fragment:cd,colorspace_fragment:ld,colorspace_pars_fragment:hd,envmap_fragment:ud,envmap_common_pars_fragment:fd,envmap_pars_fragment:dd,envmap_pars_vertex:pd,envmap_physical_pars_fragment:wd,envmap_vertex:md,fog_vertex:gd,fog_pars_vertex:_d,fog_fragment:vd,fog_pars_fragment:xd,gradientmap_pars_fragment:Md,lightmap_pars_fragment:yd,lights_lambert_fragment:Sd,lights_lambert_pars_fragment:bd,lights_pars_begin:Ed,lights_toon_fragment:Td,lights_toon_pars_fragment:Ad,lights_phong_fragment:Rd,lights_phong_pars_fragment:Cd,lights_physical_fragment:Pd,lights_physical_pars_fragment:Ld,lights_fragment_begin:Id,lights_fragment_maps:Dd,lights_fragment_end:Ud,logdepthbuf_fragment:Nd,logdepthbuf_pars_fragment:Fd,logdepthbuf_pars_vertex:Od,logdepthbuf_vertex:zd,map_fragment:Bd,map_pars_fragment:kd,map_particle_fragment:Hd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Gd,metalnessmap_pars_fragment:Wd,morphinstance_vertex:Xd,morphcolor_vertex:qd,morphnormal_vertex:Yd,morphtarget_pars_vertex:jd,morphtarget_vertex:Kd,normal_fragment_begin:Zd,normal_fragment_maps:Jd,normal_pars_fragment:$d,normal_pars_vertex:Qd,normal_vertex:tp,normalmap_pars_fragment:ep,clearcoat_normal_fragment_begin:np,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:sp,iridescence_pars_fragment:rp,opaque_fragment:op,packing:ap,premultiplied_alpha_fragment:cp,project_vertex:lp,dithering_fragment:hp,dithering_pars_fragment:up,roughnessmap_fragment:fp,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:pp,shadowmap_pars_vertex:mp,shadowmap_vertex:gp,shadowmask_pars_fragment:_p,skinbase_vertex:vp,skinning_pars_vertex:xp,skinning_vertex:Mp,skinnormal_vertex:yp,specularmap_fragment:Sp,specularmap_pars_fragment:bp,tonemapping_fragment:Ep,tonemapping_pars_fragment:wp,transmission_fragment:Tp,transmission_pars_fragment:Ap,uv_pars_fragment:Rp,uv_pars_vertex:Cp,uv_vertex:Pp,worldpos_vertex:Lp,background_vert:Ip,background_frag:Dp,backgroundCube_vert:Up,backgroundCube_frag:Np,cube_vert:Fp,cube_frag:Op,depth_vert:zp,depth_frag:Bp,distanceRGBA_vert:kp,distanceRGBA_frag:Hp,equirect_vert:Vp,equirect_frag:Gp,linedashed_vert:Wp,linedashed_frag:Xp,meshbasic_vert:qp,meshbasic_frag:Yp,meshlambert_vert:jp,meshlambert_frag:Kp,meshmatcap_vert:Zp,meshmatcap_frag:Jp,meshnormal_vert:$p,meshnormal_frag:Qp,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:o0,points_frag:a0,shadow_vert:c0,shadow_frag:l0,sprite_vert:h0,sprite_frag:u0},vt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},xn={basic:{uniforms:Oe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Oe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Oe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Oe([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Oe([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Oe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Oe([vt.points,vt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Oe([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Oe([vt.common,vt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Oe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Oe([vt.sprite,vt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Oe([vt.common,vt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Oe([vt.lights,vt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};xn.physical={uniforms:Oe([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Qs={r:0,b:0,g:0},ci=new gn,f0=new me;function d0(i,t,e,n,s,r,o){const a=new qt(0);let c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const M=g(v);M===null?m(a,c):M&&M.isColor&&(m(M,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===Lr)?(h===void 0&&(h=new ce(new ss(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Qi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ci.copy(x.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(ci)),h.material.toneMapped=ae.getTransfer(M.colorSpace)!==pe,(f!==M||u!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ce(new ts(2,2),new On({name:"BackgroundMaterial",uniforms:Qi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ae.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(Qs,_h(i)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:p}}function p0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(y,b,z,O,X){let Z=!1;const N=f(O,z,b);r!==N&&(r=N,l(r.object)),Z=d(y,O,z,X),Z&&g(y,O,z,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(y,b,z,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,b,z){const O=z.wireframe===!0;let X=n[y.id];X===void 0&&(X={},n[y.id]=X);let Z=X[b.id];Z===void 0&&(Z={},X[b.id]=Z);let N=Z[O];return N===void 0&&(N=u(c()),Z[O]=N),N}function u(y){const b=[],z=[],O=[];for(let X=0;X<e;X++)b[X]=0,z[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:z,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,b,z,O){const X=r.attributes,Z=b.attributes;let N=0;const tt=z.getAttributes();for(const q in tt)if(tt[q].location>=0){const j=X[q];let K=Z[q];if(K===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),j===void 0||j.attribute!==K||K&&j.data!==K.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function g(y,b,z,O){const X={},Z=b.attributes;let N=0;const tt=z.getAttributes();for(const q in tt)if(tt[q].location>=0){let j=Z[q];j===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(j=y.instanceColor));const K={};K.attribute=j,j&&j.data&&(K.data=j.data),X[q]=K,N++}r.attributes=X,r.attributesNum=N,r.index=O}function _(){const y=r.newAttributes;for(let b=0,z=y.length;b<z;b++)y[b]=0}function p(y){m(y,0)}function m(y,b){const z=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;z[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),X[y]!==b&&(i.vertexAttribDivisor(y,b),X[y]=b)}function v(){const y=r.newAttributes,b=r.enabledAttributes;for(let z=0,O=b.length;z<O;z++)b[z]!==y[z]&&(i.disableVertexAttribArray(z),b[z]=0)}function x(y,b,z,O,X,Z,N){N===!0?i.vertexAttribIPointer(y,b,z,X,Z):i.vertexAttribPointer(y,b,z,O,X,Z)}function M(y,b,z,O){_();const X=O.attributes,Z=z.getAttributes(),N=b.defaultAttributeValues;for(const tt in Z){const q=Z[tt];if(q.location>=0){let xt=X[tt];if(xt===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor)),xt!==void 0){const j=xt.normalized,K=xt.itemSize,ht=t.get(xt);if(ht===void 0)continue;const dt=ht.buffer,k=ht.type,J=ht.bytesPerElement,ut=k===i.INT||k===i.UNSIGNED_INT||xt.gpuType===Na;if(xt.isInterleavedBufferAttribute){const at=xt.data,wt=at.stride,Pt=xt.offset;if(at.isInstancedInterleavedBuffer){for(let zt=0;zt<q.locationSize;zt++)m(q.location+zt,at.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let zt=0;zt<q.locationSize;zt++)p(q.location+zt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let zt=0;zt<q.locationSize;zt++)x(q.location+zt,K/q.locationSize,k,j,wt*J,(Pt+K/q.locationSize*zt)*J,ut)}else{if(xt.isInstancedBufferAttribute){for(let at=0;at<q.locationSize;at++)m(q.location+at,xt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let at=0;at<q.locationSize;at++)p(q.location+at);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let at=0;at<q.locationSize;at++)x(q.location+at,K/q.locationSize,k,j,K*J,K/q.locationSize*at*J,ut)}}else if(N!==void 0){const j=N[tt];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(q.location,j);break;case 3:i.vertexAttrib3fv(q.location,j);break;case 4:i.vertexAttrib4fv(q.location,j);break;default:i.vertexAttrib1fv(q.location,j)}}}}v()}function A(){P();for(const y in n){const b=n[y];for(const z in b){const O=b[z];for(const X in O)h(O[X].object),delete O[X];delete b[z]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const b=n[y.id];for(const z in b){const O=b[z];for(const X in O)h(O[X].object),delete O[X];delete b[z]}delete n[y.id]}function T(y){for(const b in n){const z=n[b];if(z[y.id]===void 0)continue;const O=z[y.id];for(const X in O)h(O[X].object),delete O[X];delete z[y.id]}}function P(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:B,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function m0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_];for(let _=0;_<u.length;_++)e.update(g,n,u[_])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function g0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==pn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==In&&!P)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:A,maxSamples:w}}function _0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Pn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const v=r?0:n,x=v*4;let M=m.clippingState||null;c.value=M,M=h(g,u,x,d);for(let A=0;A!==x;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=d+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=d;x!==_;++x,M+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function v0(i){let t=new WeakMap;function e(o,a){return a===Wo?o.mapping=Ki:a===Xo&&(o.mapping=Zi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Wo||a===Xo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Cf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Rr extends vh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Vi=4,Hc=[.125,.215,.35,.446,.526,.582],pi=20,uo=new Rr,Vc=new qt;let fo=null,po=0,mo=0,go=!1;const hi=(1+Math.sqrt(5))/2,Bi=1/hi,Gc=[new L(-hi,Bi,0),new L(hi,Bi,0),new L(-Bi,0,hi),new L(Bi,0,hi),new L(0,hi,-Bi),new L(0,hi,Bi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Wc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fo,po,mo),this._renderer.xr.enabled=go,t.scissorTest=!1,tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Ls,format:pn,colorSpace:ni,depthBuffer:!1},s=Xc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(r)),this._blurMaterial=M0(r,t,e)}return s}_compileMaterial(t){const e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,uo)}_sceneToCubeUV(t,e,n,s){const a=new fn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Vc),h.toneMapping=$n,h.autoClear=!1;const d=new di({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new ce(new ss,d);let _=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,_=!0):(d.color.copy(Vc),_=!0);for(let m=0;m<6;m++){const v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const x=this._cubeSize;tr(s,v*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ki||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;tr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,uo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gc[(s-r-1)%Gc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ce(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*pi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):pi;p>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${pi}`);const m=[];let v=0;for(let T=0;T<pi;++T){const P=T/_,B=Math.exp(-P*P/2);m.push(B),T===0?v+=B:T<p&&(v+=2*B)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const M=this._sizeLods[s],A=3*M*(s>x-Vi?s-x+Vi:0),w=4*(this._cubeSize-M);tr(e,A,w,3*M,2*M),c.setRenderTarget(e),c.render(f,uo)}}function x0(i){const t=[],e=[],n=[];let s=i;const r=i-Vi+1+Hc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Vi?c=Hc[o-i+Vi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*d),x=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let w=0;w<d;w++){const T=w%3*2/3-1,P=w>2?0:-1,B=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];v.set(B,_*g*w),x.set(u,p*g*w);const y=[w,w,w,w,w,w];M.set(y,m*g*w)}const A=new ye;A.setAttribute("position",new Ze(v,_)),A.setAttribute("uv",new Ze(x,p)),A.setAttribute("faceIndex",new Ze(M,m)),t.push(A),s>Vi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xc(i,t,e){const n=new Mi(i,t,e);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function M0(i,t,e){const n=new Float32Array(pi),s=new L(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function qc(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Yc(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function y0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Wo||c===Xo,h=c===Ki||c===Zi;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Wc(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Wc(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function S0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function b0(i,t,e,n){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const _=d[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(f){const u=[],d=f.index,g=f.attributes.position;let _=0;if(d!==null){const v=d.array;_=d.version;for(let x=0,M=v.length;x<M;x+=3){const A=v[x+0],w=v[x+1],T=v[x+2];u.push(A,w,w,T,T,A)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const A=x+0,w=x+1,T=x+2;u.push(A,w,w,T,T,A)}}else return;const p=new(hh(u)?gh:mh)(u,1);p.version=_;const m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function E0(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function f(u,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v];for(let v=0;v<_.length;v++)e.update(m,n,_[v])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function w0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function T0(i,t,e){const n=new WeakMap,s=new ve;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let y=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let A=a.attributes.position.count*M,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const T=new Float32Array(A*w*4*f),P=new fh(T,A,w,f);P.type=In,P.needsUpdate=!0;const B=M*4;for(let b=0;b<f;b++){const z=m[b],O=v[b],X=x[b],Z=A*w*4*b;for(let N=0;N<z.count;N++){const tt=N*B;g===!0&&(s.fromBufferAttribute(z,N),T[Z+tt+0]=s.x,T[Z+tt+1]=s.y,T[Z+tt+2]=s.z,T[Z+tt+3]=0),_===!0&&(s.fromBufferAttribute(O,N),T[Z+tt+4]=s.x,T[Z+tt+5]=s.y,T[Z+tt+6]=s.z,T[Z+tt+7]=0),p===!0&&(s.fromBufferAttribute(X,N),T[Z+tt+8]=s.x,T[Z+tt+9]=s.y,T[Z+tt+10]=s.z,T[Z+tt+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new ot(A,w)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function A0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class yh extends Ge{constructor(t,e,n,s,r,o,a,c,l,h=Xi){if(h!==Xi&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=xi),n===void 0&&h===$i&&(n=Ji),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Sh=new Ge,jc=new yh(1,1),bh=new fh,Eh=new df,wh=new xh,Kc=[],Zc=[],Jc=new Float32Array(16),$c=new Float32Array(9),Qc=new Float32Array(4);function rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dr(i,t){let e=Zc[t];e===void 0&&(e=new Int32Array(t),Zc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function I0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Qc.set(n),i.uniformMatrix2fv(this.addr,!1,Qc),Ae(e,n)}}function D0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;$c.set(n),i.uniformMatrix3fv(this.addr,!1,$c),Ae(e,n)}}function U0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Jc.set(n),i.uniformMatrix4fv(this.addr,!1,Jc),Ae(e,n)}}function N0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function O0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function B0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function G0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jc.compareFunction=lh,r=jc):r=Sh,e.setTexture2D(t||r,s)}function W0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eh,s)}function X0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wh,s)}function q0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bh,s)}function Y0(i){switch(i){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return L0;case 35674:return I0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return N0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return z0;case 5125:return B0;case 36294:return k0;case 36295:return H0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}function j0(i,t){i.uniform1fv(this.addr,t)}function K0(i,t){const e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Z0(i,t){const e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function J0(i,t){const e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function $0(i,t){const e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q0(i,t){const e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tm(i,t){const e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function em(i,t){i.uniform1iv(this.addr,t)}function nm(i,t){i.uniform2iv(this.addr,t)}function im(i,t){i.uniform3iv(this.addr,t)}function sm(i,t){i.uniform4iv(this.addr,t)}function rm(i,t){i.uniform1uiv(this.addr,t)}function om(i,t){i.uniform2uiv(this.addr,t)}function am(i,t){i.uniform3uiv(this.addr,t)}function cm(i,t){i.uniform4uiv(this.addr,t)}function lm(i,t,e){const n=this.cache,s=t.length,r=Dr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sh,r[o])}function hm(i,t,e){const n=this.cache,s=t.length,r=Dr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eh,r[o])}function um(i,t,e){const n=this.cache,s=t.length,r=Dr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wh,r[o])}function fm(i,t,e){const n=this.cache,s=t.length,r=Dr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bh,r[o])}function dm(i){switch(i){case 5126:return j0;case 35664:return K0;case 35665:return Z0;case 35666:return J0;case 35674:return $0;case 35675:return Q0;case 35676:return tm;case 5124:case 35670:return em;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return om;case 36295:return am;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return fm}}class pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y0(e.type)}}class mm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dm(e.type)}}class gm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function tl(i,t){i.seq.push(t),i.map[t.id]=t}function _m(i,t,e){const n=i.name,s=n.length;for(_o.lastIndex=0;;){const r=_o.exec(n),o=_o.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tl(e,l===void 0?new pm(a,i,t):new mm(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new gm(a),tl(e,f)),e=f}}}class _r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_m(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function el(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const vm=37297;let xm=0;function Mm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function ym(i){const t=ae.getPrimaries(ae.workingColorSpace),e=ae.getPrimaries(i);let n;switch(t===e?n="":t===wr&&e===Er?n="LinearDisplayP3ToLinearSRGB":t===Er&&e===wr&&(n="LinearSRGBToLinearDisplayP3"),i){case ni:case Ir:return[n,"LinearTransferOETF"];case vn:case Va:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function nl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Mm(i.getShaderSource(t),o)}else return s}function Sm(i,t){const e=ym(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function bm(i,t){let e;switch(t){case Su:e="Linear";break;case bu:e="Reinhard";break;case Eu:e="Cineon";break;case wu:e="ACESFilmic";break;case Au:e="AgX";break;case Ru:e="Neutral";break;case Tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const er=new L;function Em(){ae.getLuminanceCoefficients(er);const i=er.x.toFixed(4),t=er.y.toFixed(4),e=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function Tm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Am(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fs(i){return i!==""}function il(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(i){return i.replace(Rm,Pm)}const Cm=new Map;function Pm(i,t){let e=Zt[t];if(e===void 0){const n=Cm.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ma(e)}const Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rl(i){return i.replace(Lm,Im)}function Im(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ol(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Dm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function Um(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case Zi:t="ENVMAP_TYPE_CUBE";break;case Lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zi:t="ENVMAP_MODE_REFRACTION";break}return t}function Fm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ua:t="ENVMAP_BLENDING_MULTIPLY";break;case Mu:t="ENVMAP_BLENDING_MIX";break;case yu:t="ENVMAP_BLENDING_ADD";break}return t}function Om(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function zm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Dm(e),l=Um(e),h=Nm(e),f=Fm(e),u=Om(e),d=wm(e),g=Tm(r),_=s.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`)):(p=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),m=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Zt.tonemapping_pars_fragment:"",e.toneMapping!==$n?bm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Sm("linearToOutputTexel",e.outputColorSpace),Em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),o=Ma(o),o=il(o,e),o=sl(o,e),a=Ma(a),a=il(a,e),a=sl(a,e),o=rl(o),a=rl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=v+p+o,M=v+m+a,A=el(s,s.VERTEX_SHADER,x),w=el(s,s.FRAGMENT_SHADER,M);s.attachShader(_,A),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(b){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(A).trim(),X=s.getShaderInfoLog(w).trim();let Z=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,w);else{const tt=nl(s,A,"vertex"),q=nl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+z+`
`+tt+`
`+q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||X==="")&&(N=!1);N&&(b.diagnostics={runnable:Z,programLog:z,vertexShader:{log:O,prefix:p},fragmentShader:{log:X,prefix:m}})}s.deleteShader(A),s.deleteShader(w),P=new _r(s,_),B=Am(s,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let B;this.getAttributes=function(){return B===void 0&&T(this),B};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,vm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}let Bm=0;class km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hm(t),e.set(t,n)),n}}class Hm{constructor(t){this.id=Bm++,this.code=t,this.usedTimes=0}}function Vm(i,t,e,n,s,r,o){const a=new Xa,c=new km,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,d=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,b,z,O,X){const Z=O.fog,N=X.geometry,tt=y.isMeshStandardMaterial?O.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||tt),xt=q&&q.mapping===Lr?q.image.height:null,j=_[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ht=K!==void 0?K.length:0;let dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let k,J,ut,at;if(j){const He=xn[j];k=He.vertexShader,J=He.fragmentShader}else k=y.vertexShader,J=y.fragmentShader,c.update(y),ut=c.getVertexShaderID(y),at=c.getFragmentShaderID(y);const wt=i.getRenderTarget(),Pt=X.isInstancedMesh===!0,zt=X.isBatchedMesh===!0,Yt=!!y.map,et=!!y.matcap,C=!!q,mt=!!y.aoMap,pt=!!y.lightMap,ct=!!y.bumpMap,gt=!!y.normalMap,Ft=!!y.displacementMap,St=!!y.emissiveMap,R=!!y.metalnessMap,S=!!y.roughnessMap,F=y.anisotropy>0,$=y.clearcoat>0,it=y.dispersion>0,Q=y.iridescence>0,Dt=y.sheen>0,_t=y.transmission>0,Tt=F&&!!y.anisotropyMap,te=$&&!!y.clearcoatMap,lt=$&&!!y.clearcoatNormalMap,At=$&&!!y.clearcoatRoughnessMap,Wt=Q&&!!y.iridescenceMap,Xt=Q&&!!y.iridescenceThicknessMap,Rt=Dt&&!!y.sheenColorMap,ee=Dt&&!!y.sheenRoughnessMap,jt=!!y.specularMap,fe=!!y.specularColorMap,I=!!y.specularIntensityMap,bt=_t&&!!y.transmissionMap,Y=_t&&!!y.thicknessMap,st=!!y.gradientMap,Mt=!!y.alphaMap,Et=y.alphaTest>0,ne=!!y.alphaHash,Se=!!y.extensions;let ke=$n;y.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(ke=i.toneMapping);const ie={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:k,fragmentShader:J,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:at,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:zt,batchingColor:zt&&X._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&X.instanceColor!==null,instancingMorph:Pt&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:ni,alphaToCoverage:!!y.alphaToCoverage,map:Yt,matcap:et,envMap:C,envMapMode:C&&q.mapping,envMapCubeUVHeight:xt,aoMap:mt,lightMap:pt,bumpMap:ct,normalMap:gt,displacementMap:d&&Ft,emissiveMap:St,normalMapObjectSpace:gt&&y.normalMapType===Iu,normalMapTangentSpace:gt&&y.normalMapType===Ha,metalnessMap:R,roughnessMap:S,anisotropy:F,anisotropyMap:Tt,clearcoat:$,clearcoatMap:te,clearcoatNormalMap:lt,clearcoatRoughnessMap:At,dispersion:it,iridescence:Q,iridescenceMap:Wt,iridescenceThicknessMap:Xt,sheen:Dt,sheenColorMap:Rt,sheenRoughnessMap:ee,specularMap:jt,specularColorMap:fe,specularIntensityMap:I,transmission:_t,transmissionMap:bt,thicknessMap:Y,gradientMap:st,opaque:y.transparent===!1&&y.blending===Wi&&y.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Et,alphaHash:ne,combine:y.combine,mapUv:Yt&&p(y.map.channel),aoMapUv:mt&&p(y.aoMap.channel),lightMapUv:pt&&p(y.lightMap.channel),bumpMapUv:ct&&p(y.bumpMap.channel),normalMapUv:gt&&p(y.normalMap.channel),displacementMapUv:Ft&&p(y.displacementMap.channel),emissiveMapUv:St&&p(y.emissiveMap.channel),metalnessMapUv:R&&p(y.metalnessMap.channel),roughnessMapUv:S&&p(y.roughnessMap.channel),anisotropyMapUv:Tt&&p(y.anisotropyMap.channel),clearcoatMapUv:te&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:lt&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(y.sheenRoughnessMap.channel),specularMapUv:jt&&p(y.specularMap.channel),specularColorMapUv:fe&&p(y.specularColorMap.channel),specularIntensityMapUv:I&&p(y.specularIntensityMap.channel),transmissionMapUv:bt&&p(y.transmissionMap.channel),thicknessMapUv:Y&&p(y.thicknessMap.channel),alphaMapUv:Mt&&p(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(gt||F),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!N.attributes.uv&&(Yt||Mt),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:u,skinning:X.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Yt&&y.map.isVideoTexture===!0&&ae.getTransfer(y.map.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ze,flipSided:y.side===Ve,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Se&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&y.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function v(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const z in y.defines)b.push(z),b.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(x(b,y),M(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),y.push(a.mask)}function A(y){const b=_[y.type];let z;if(b){const O=xn[b];z=wf.clone(O.uniforms)}else z=y.uniforms;return z}function w(y,b){let z;for(let O=0,X=h.length;O<X;O++){const Z=h[O];if(Z.cacheKey===b){z=Z,++z.usedTimes;break}}return z===void 0&&(z=new zm(i,b,y,r),h.push(z)),z}function T(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function P(y){c.remove(y)}function B(){c.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:A,acquireProgram:w,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:B}}function Gm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function al(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,_,p){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=_,m.group=p),t++,m}function a(f,u,d,g,_,p){const m=o(f,u,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(f,u,d,g,_,p){const m=o(f,u,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,u){e.length>1&&e.sort(f||Wm),n.length>1&&n.sort(u||al),s.length>1&&s.sort(u||al)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Xm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new cl,i.set(n,[o])):s>=r.length?(o=new cl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function qm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new qt};break;case"SpotLight":e={position:new L,direction:new L,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Ym(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let jm=0;function Km(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zm(i){const t=new qm,e=Ym(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new me,o=new me;function a(l){let h=0,f=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,v=0,x=0,M=0,A=0,w=0,T=0;l.sort(Km);for(let B=0,y=l.length;B<y;B++){const b=l[B],z=b.color,O=b.intensity,X=b.distance,Z=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=z.r*O,f+=z.g*O,u+=z.b*O;else if(b.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(b.sh.coefficients[N],O);T++}else if(b.isDirectionalLight){const N=t.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const tt=b.shadow,q=e.get(b);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=b.shadow.matrix,v++}n.directional[d]=N,d++}else if(b.isSpotLight){const N=t.get(b);N.position.setFromMatrixPosition(b.matrixWorld),N.color.copy(z).multiplyScalar(O),N.distance=X,N.coneCos=Math.cos(b.angle),N.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),N.decay=b.decay,n.spot[_]=N;const tt=b.shadow;if(b.map&&(n.spotLightMap[A]=b.map,A++,tt.updateMatrices(b),b.castShadow&&w++),n.spotLightMatrix[_]=tt.matrix,b.castShadow){const q=e.get(b);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=Z,M++}_++}else if(b.isRectAreaLight){const N=t.get(b);N.color.copy(z).multiplyScalar(O),N.halfWidth.set(b.width*.5,0,0),N.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=N,p++}else if(b.isPointLight){const N=t.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),N.distance=b.distance,N.decay=b.decay,b.castShadow){const tt=b.shadow,q=e.get(b);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,q.shadowCameraNear=tt.camera.near,q.shadowCameraFar=tt.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=b.shadow.matrix,x++}n.point[g]=N,g++}else if(b.isHemisphereLight){const N=t.get(b);N.skyColor.copy(b.color).multiplyScalar(O),N.groundColor.copy(b.groundColor).multiplyScalar(O),n.hemi[m]=N,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==v||P.numPointShadows!==x||P.numSpotShadows!==M||P.numSpotMaps!==A||P.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,P.directionalLength=d,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=v,P.numPointShadows=x,P.numSpotShadows=M,P.numSpotMaps=A,P.numLightProbes=T,n.version=jm++)}function c(l,h){let f=0,u=0,d=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const x=l[m];if(x.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(x.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function ll(i){const t=new Zm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Jm(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ll(i),t.set(s,[a])):r>=o.length?(a=new ll(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class $m extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qm extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function ng(i,t,e){let n=new qa;const s=new ot,r=new ot,o=new ve,a=new $m({depthPacking:Lu}),c=new Qm,l={},h=e.maxTextureSize,f={[ti]:Ve,[Ve]:ti,[ze]:ze},u=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:tg,fragmentShader:eg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ce(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let m=this.type;this.render=function(w,T,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const B=i.getRenderTarget(),y=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Jn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=m!==Cn&&this.type===Cn,X=m===Cn&&this.type!==Cn;for(let Z=0,N=w.length;Z<N;Z++){const tt=w[Z],q=tt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const xt=q.getFrameExtents();if(s.multiply(xt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xt.x),s.x=r.x*xt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xt.y),s.y=r.y*xt.y,q.mapSize.y=r.y)),q.map===null||O===!0||X===!0){const K=this.type!==Cn?{minFilter:sn,magFilter:sn}:{};q.map!==null&&q.map.dispose(),q.map=new Mi(s.x,s.y,K),q.map.texture.name=tt.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const j=q.getViewportCount();for(let K=0;K<j;K++){const ht=q.getViewport(K);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),z.viewport(o),q.updateMatrices(tt,K),n=q.getFrustum(),M(T,P,q.camera,tt,this.type)}q.isPointLightShadow!==!0&&this.type===Cn&&v(q,P),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(B,y,b)};function v(w,T){const P=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mi(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,P,u,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,P,d,_,null)}function x(w,T,P,B){let y=null;const b=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)y=b;else if(y=P.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const z=y.uuid,O=T.uuid;let X=l[z];X===void 0&&(X={},l[z]=X);let Z=X[O];Z===void 0&&(Z=y.clone(),X[O]=Z,T.addEventListener("dispose",A)),y=Z}if(y.visible=T.visible,y.wireframe=T.wireframe,B===Cn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=i.properties.get(y);z.light=P}return y}function M(w,T,P,B,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Cn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const O=t.update(w),X=w.material;if(Array.isArray(X)){const Z=O.groups;for(let N=0,tt=Z.length;N<tt;N++){const q=Z[N],xt=X[q.materialIndex];if(xt&&xt.visible){const j=x(w,xt,B,y);w.onBeforeShadow(i,w,T,P,O,j,q),i.renderBufferDirect(P,null,O,j,w,q),w.onAfterShadow(i,w,T,P,O,j,q)}}}else if(X.visible){const Z=x(w,X,B,y);w.onBeforeShadow(i,w,T,P,O,Z,null),i.renderBufferDirect(P,null,O,Z,w,null),w.onAfterShadow(i,w,T,P,O,Z,null)}}const z=w.children;for(let O=0,X=z.length;O<X;O++)M(z[O],T,P,B,y)}function A(w){w.target.removeEventListener("dispose",A);for(const P in l){const B=l[P],y=w.target.uuid;y in B&&(B[y].dispose(),delete B[y])}}}const ig={[Oo]:zo,[Bo]:Vo,[ko]:Go,[ji]:Ho,[zo]:Oo,[Vo]:Bo,[Go]:ko,[Ho]:ji};function sg(i){function t(){let I=!1;const bt=new ve;let Y=null;const st=new ve(0,0,0,0);return{setMask:function(Mt){Y!==Mt&&!I&&(i.colorMask(Mt,Mt,Mt,Mt),Y=Mt)},setLocked:function(Mt){I=Mt},setClear:function(Mt,Et,ne,Se,ke){ke===!0&&(Mt*=Se,Et*=Se,ne*=Se),bt.set(Mt,Et,ne,Se),st.equals(bt)===!1&&(i.clearColor(Mt,Et,ne,Se),st.copy(bt))},reset:function(){I=!1,Y=null,st.set(-1,0,0,0)}}}function e(){let I=!1,bt=!1,Y=null,st=null,Mt=null;return{setReversed:function(Et){bt=Et},setTest:function(Et){Et?ut(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(Et){Y!==Et&&!I&&(i.depthMask(Et),Y=Et)},setFunc:function(Et){if(bt&&(Et=ig[Et]),st!==Et){switch(Et){case Oo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Vo:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Et}},setLocked:function(Et){I=Et},setClear:function(Et){Mt!==Et&&(i.clearDepth(Et),Mt=Et)},reset:function(){I=!1,Y=null,st=null,Mt=null}}}function n(){let I=!1,bt=null,Y=null,st=null,Mt=null,Et=null,ne=null,Se=null,ke=null;return{setTest:function(ie){I||(ie?ut(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(ie){bt!==ie&&!I&&(i.stencilMask(ie),bt=ie)},setFunc:function(ie,He,bn){(Y!==ie||st!==He||Mt!==bn)&&(i.stencilFunc(ie,He,bn),Y=ie,st=He,Mt=bn)},setOp:function(ie,He,bn){(Et!==ie||ne!==He||Se!==bn)&&(i.stencilOp(ie,He,bn),Et=ie,ne=He,Se=bn)},setLocked:function(ie){I=ie},setClear:function(ie){ke!==ie&&(i.clearStencil(ie),ke=ie)},reset:function(){I=!1,bt=null,Y=null,st=null,Mt=null,Et=null,ne=null,Se=null,ke=null}}}const s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},h={},f=new WeakMap,u=[],d=null,g=!1,_=null,p=null,m=null,v=null,x=null,M=null,A=null,w=new qt(0,0,0),T=0,P=!1,B=null,y=null,b=null,z=null,O=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,N=0;const tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Z=N>=1):tt.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Z=N>=2);let q=null,xt={};const j=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),ht=new ve().fromArray(j),dt=new ve().fromArray(K);function k(I,bt,Y,st){const Mt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(I,Et),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<Y;ne++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(bt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Et}const J={};J[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),r.setFunc(ji),pt(!1),ct(gc),ut(i.CULL_FACE),C(Jn);function ut(I){l[I]!==!0&&(i.enable(I),l[I]=!0)}function at(I){l[I]!==!1&&(i.disable(I),l[I]=!1)}function wt(I,bt){return h[I]!==bt?(i.bindFramebuffer(I,bt),h[I]=bt,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=bt),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function Pt(I,bt){let Y=u,st=!1;if(I){Y=f.get(bt),Y===void 0&&(Y=[],f.set(bt,Y));const Mt=I.textures;if(Y.length!==Mt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,ne=Mt.length;Et<ne;Et++)Y[Et]=i.COLOR_ATTACHMENT0+Et;Y.length=Mt.length,st=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,st=!0);st&&i.drawBuffers(Y)}function zt(I){return d!==I?(i.useProgram(I),d=I,!0):!1}const Yt={[fi]:i.FUNC_ADD,[iu]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};Yt[ru]=i.MIN,Yt[ou]=i.MAX;const et={[au]:i.ZERO,[cu]:i.ONE,[lu]:i.SRC_COLOR,[No]:i.SRC_ALPHA,[mu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[uu]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[pu]:i.ONE_MINUS_DST_COLOR,[fu]:i.ONE_MINUS_DST_ALPHA,[gu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[vu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function C(I,bt,Y,st,Mt,Et,ne,Se,ke,ie){if(I===Jn){g===!0&&(at(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),I!==nu){if(I!==_||ie!==P){if((p!==fi||x!==fi)&&(i.blendEquation(i.FUNC_ADD),p=fi,x=fi),ie)switch(I){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}m=null,v=null,M=null,A=null,w.set(0,0,0),T=0,_=I,P=ie}return}Mt=Mt||bt,Et=Et||Y,ne=ne||st,(bt!==p||Mt!==x)&&(i.blendEquationSeparate(Yt[bt],Yt[Mt]),p=bt,x=Mt),(Y!==m||st!==v||Et!==M||ne!==A)&&(i.blendFuncSeparate(et[Y],et[st],et[Et],et[ne]),m=Y,v=st,M=Et,A=ne),(Se.equals(w)===!1||ke!==T)&&(i.blendColor(Se.r,Se.g,Se.b,ke),w.copy(Se),T=ke),_=I,P=!1}function mt(I,bt){I.side===ze?at(i.CULL_FACE):ut(i.CULL_FACE);let Y=I.side===Ve;bt&&(Y=!Y),pt(Y),I.blending===Wi&&I.transparent===!1?C(Jn):C(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),s.setMask(I.colorWrite);const st=I.stencilWrite;o.setTest(st),st&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(I){B!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),B=I)}function ct(I){I!==tu?(ut(i.CULL_FACE),I!==y&&(I===gc?i.cullFace(i.BACK):I===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),y=I}function gt(I){I!==b&&(Z&&i.lineWidth(I),b=I)}function Ft(I,bt,Y){I?(ut(i.POLYGON_OFFSET_FILL),(z!==bt||O!==Y)&&(i.polygonOffset(bt,Y),z=bt,O=Y)):at(i.POLYGON_OFFSET_FILL)}function St(I){I?ut(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function R(I){I===void 0&&(I=i.TEXTURE0+X-1),q!==I&&(i.activeTexture(I),q=I)}function S(I,bt,Y){Y===void 0&&(q===null?Y=i.TEXTURE0+X-1:Y=q);let st=xt[Y];st===void 0&&(st={type:void 0,texture:void 0},xt[Y]=st),(st.type!==I||st.texture!==bt)&&(q!==Y&&(i.activeTexture(Y),q=Y),i.bindTexture(I,bt||J[I]),st.type=I,st.texture=bt)}function F(){const I=xt[q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xt(I){ht.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ht.copy(I))}function Rt(I){dt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),dt.copy(I))}function ee(I,bt){let Y=c.get(bt);Y===void 0&&(Y=new WeakMap,c.set(bt,Y));let st=Y.get(I);st===void 0&&(st=i.getUniformBlockIndex(bt,I.name),Y.set(I,st))}function jt(I,bt){const st=c.get(bt).get(I);a.get(bt)!==st&&(i.uniformBlockBinding(bt,st,I.__bindingPointIndex),a.set(bt,st))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},q=null,xt={},h={},f=new WeakMap,u=[],d=null,g=!1,_=null,p=null,m=null,v=null,x=null,M=null,A=null,w=new qt(0,0,0),T=0,P=!1,B=null,y=null,b=null,z=null,O=null,ht.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ut,disable:at,bindFramebuffer:wt,drawBuffers:Pt,useProgram:zt,setBlending:C,setMaterial:mt,setFlipSided:pt,setCullFace:ct,setLineWidth:gt,setPolygonOffset:Ft,setScissorTest:St,activeTexture:R,bindTexture:S,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:it,texImage2D:At,texImage3D:Wt,updateUBOMapping:ee,uniformBlockBinding:jt,texStorage2D:te,texStorage3D:lt,texSubImage2D:Q,texSubImage3D:Dt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Tt,scissor:Xt,viewport:Rt,reset:fe}}function hl(i,t,e,n){const s=rg(n);switch(e){case nh:return i*t;case sh:return i*t;case rh:return i*t*2;case oh:return i*t/s.components*s.byteLength;case za:return i*t/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case Ba:return i*t*2/s.components*s.byteLength;case ih:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case ka:return i*t*4/s.components*s.byteLength;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:case Jo:return Math.max(i,16)*Math.max(t,8)/4;case jo:case Zo:return Math.max(i,8)*Math.max(t,8)/2;case $o:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mr:case ma:case ga:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ch:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(i){switch(i){case Fn:case Ql:return{byteLength:1,components:1};case Es:case th:case Ls:return{byteLength:2,components:1};case Fa:case Oa:return{byteLength:2,components:4};case xi:case Na:case In:return{byteLength:4,components:1};case eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function og(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):Ar("canvas")}function _(R,S,F){let $=1;const it=St(R);if((it.width>F||it.height>F)&&($=F/Math.max(it.width,it.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor($*it.width),Dt=Math.floor($*it.height);f===void 0&&(f=g(Q,Dt));const _t=S?g(Q,Dt):f;return _t.width=Q,_t.height=Dt,_t.getContext("2d").drawImage(R,0,0,Q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Dt+")."),_t}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function p(R){return R.generateMipmaps&&R.minFilter!==sn&&R.minFilter!==dn}function m(R){i.generateMipmap(R)}function v(R,S,F,$,it=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=S;if(S===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8)),S===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),S===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8)),S===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),S===i.RGBA){const Dt=it?br:ae.getTransfer($);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=Dt===pe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(R,S){let F;return R?S===null||S===xi||S===Ji?F=i.DEPTH24_STENCIL8:S===In?F=i.DEPTH32F_STENCIL8:S===Es&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===Ji?F=i.DEPTH_COMPONENT24:S===In?F=i.DEPTH_COMPONENT32F:S===Es&&(F=i.DEPTH_COMPONENT16),F}function M(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){const S=R.target;S.removeEventListener("dispose",A),T(S),S.isVideoTexture&&h.delete(S)}function w(R){const S=R.target;S.removeEventListener("dispose",w),B(S)}function T(R){const S=n.get(R);if(S.__webglInit===void 0)return;const F=R.source,$=u.get(F);if($){const it=$[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&P(R),Object.keys($).length===0&&u.delete(F)}n.remove(R)}function P(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const F=R.source,$=u.get(F);delete $[S.__cacheKey],o.memory.textures--}function B(R){const S=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let it=0;it<S.__webglFramebuffer[$].length;it++)i.deleteFramebuffer(S.__webglFramebuffer[$][it]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=R.textures;for(let $=0,it=F.length;$<it;$++){const Q=n.get(F[$]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(F[$])}n.remove(R)}let y=0;function b(){y=0}function z(){const R=y;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),y+=1,R}function O(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function X(R,S){const F=n.get(R);if(R.isVideoTexture&&gt(R),R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{dt(F,R,S);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+S)}function Z(R,S){const F=n.get(R);if(R.version>0&&F.__version!==R.version){dt(F,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+S)}function N(R,S){const F=n.get(R);if(R.version>0&&F.__version!==R.version){dt(F,R,S);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+S)}function tt(R,S){const F=n.get(R);if(R.version>0&&F.__version!==R.version){k(F,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+S)}const q={[qo]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},xt={[sn]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Gr]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},j={[Du]:i.NEVER,[Bu]:i.ALWAYS,[Uu]:i.LESS,[lh]:i.LEQUAL,[Nu]:i.EQUAL,[zu]:i.GEQUAL,[Fu]:i.GREATER,[Ou]:i.NOTEQUAL};function K(R,S){if(S.type===In&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===Gr||S.magFilter===Ns||S.magFilter===vi||S.minFilter===dn||S.minFilter===Gr||S.minFilter===Ns||S.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,q[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,q[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,q[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,xt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,xt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==Ns&&S.minFilter!==vi||S.type===In&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ht(R,S){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));const $=S.source;let it=u.get($);it===void 0&&(it={},u.set($,it));const Q=O(S);if(Q!==R.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),it[Q].usedTimes++;const Dt=it[R.__cacheKey];Dt!==void 0&&(it[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&P(S)),R.__cacheKey=Q,R.__webglTexture=it[Q].texture}return F}function dt(R,S,F){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);const it=ht(R,S),Q=S.source;e.bindTexture($,R.__webglTexture,i.TEXTURE0+F);const Dt=n.get(Q);if(Q.version!==Dt.__version||it===!0){e.activeTexture(i.TEXTURE0+F);const _t=ae.getPrimaries(ae.workingColorSpace),Tt=S.colorSpace===Zn?null:ae.getPrimaries(S.colorSpace),te=S.colorSpace===Zn||_t===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let lt=_(S.image,!1,s.maxTextureSize);lt=Ft(S,lt);const At=r.convert(S.format,S.colorSpace),Wt=r.convert(S.type);let Xt=v(S.internalFormat,At,Wt,S.colorSpace,S.isVideoTexture);K($,S);let Rt;const ee=S.mipmaps,jt=S.isVideoTexture!==!0,fe=Dt.__version===void 0||it===!0,I=Q.dataReady,bt=M(S,lt);if(S.isDepthTexture)Xt=x(S.format===$i,S.type),fe&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Xt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,lt.width,lt.height,0,At,Wt,null));else if(S.isDataTexture)if(ee.length>0){jt&&fe&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,ee[0].width,ee[0].height);for(let Y=0,st=ee.length;Y<st;Y++)Rt=ee[Y],jt?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Rt.width,Rt.height,At,Wt,Rt.data):e.texImage2D(i.TEXTURE_2D,Y,Xt,Rt.width,Rt.height,0,At,Wt,Rt.data);S.generateMipmaps=!1}else jt?(fe&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,lt.width,lt.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,At,Wt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,lt.width,lt.height,0,At,Wt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){jt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Xt,ee[0].width,ee[0].height,lt.depth);for(let Y=0,st=ee.length;Y<st;Y++)if(Rt=ee[Y],S.format!==pn)if(At!==null)if(jt){if(I)if(S.layerUpdates.size>0){const Mt=hl(Rt.width,Rt.height,S.format,S.type);for(const Et of S.layerUpdates){const ne=Rt.data.subarray(Et*Mt/Rt.data.BYTES_PER_ELEMENT,(Et+1)*Mt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,Et,Rt.width,Rt.height,1,At,ne,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Rt.width,Rt.height,lt.depth,At,Rt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Xt,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Rt.width,Rt.height,lt.depth,At,Wt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Xt,Rt.width,Rt.height,lt.depth,0,At,Wt,Rt.data)}else{jt&&fe&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,ee[0].width,ee[0].height);for(let Y=0,st=ee.length;Y<st;Y++)Rt=ee[Y],S.format!==pn?At!==null?jt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Xt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Rt.width,Rt.height,At,Wt,Rt.data):e.texImage2D(i.TEXTURE_2D,Y,Xt,Rt.width,Rt.height,0,At,Wt,Rt.data)}else if(S.isDataArrayTexture)if(jt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Xt,lt.width,lt.height,lt.depth),I)if(S.layerUpdates.size>0){const Y=hl(lt.width,lt.height,S.format,S.type);for(const st of S.layerUpdates){const Mt=lt.data.subarray(st*Y/lt.data.BYTES_PER_ELEMENT,(st+1)*Y/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,At,Wt,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,Wt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,lt.width,lt.height,lt.depth,0,At,Wt,lt.data);else if(S.isData3DTexture)jt?(fe&&e.texStorage3D(i.TEXTURE_3D,bt,Xt,lt.width,lt.height,lt.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,Wt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,lt.width,lt.height,lt.depth,0,At,Wt,lt.data);else if(S.isFramebufferTexture){if(fe)if(jt)e.texStorage2D(i.TEXTURE_2D,bt,Xt,lt.width,lt.height);else{let Y=lt.width,st=lt.height;for(let Mt=0;Mt<bt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Xt,Y,st,0,At,Wt,null),Y>>=1,st>>=1}}else if(ee.length>0){if(jt&&fe){const Y=St(ee[0]);e.texStorage2D(i.TEXTURE_2D,bt,Xt,Y.width,Y.height)}for(let Y=0,st=ee.length;Y<st;Y++)Rt=ee[Y],jt?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,At,Wt,Rt):e.texImage2D(i.TEXTURE_2D,Y,Xt,At,Wt,Rt);S.generateMipmaps=!1}else if(jt){if(fe){const Y=St(lt);e.texStorage2D(i.TEXTURE_2D,bt,Xt,Y.width,Y.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Wt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,At,Wt,lt);p(S)&&m($),Dt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function k(R,S,F){if(S.image.length!==6)return;const $=ht(R,S),it=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);const Q=n.get(it);if(it.version!==Q.__version||$===!0){e.activeTexture(i.TEXTURE0+F);const Dt=ae.getPrimaries(ae.workingColorSpace),_t=S.colorSpace===Zn?null:ae.getPrimaries(S.colorSpace),Tt=S.colorSpace===Zn||Dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const te=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,At=[];for(let st=0;st<6;st++)!te&&!lt?At[st]=_(S.image[st],!0,s.maxCubemapSize):At[st]=lt?S.image[st].image:S.image[st],At[st]=Ft(S,At[st]);const Wt=At[0],Xt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),ee=v(S.internalFormat,Xt,Rt,S.colorSpace),jt=S.isVideoTexture!==!0,fe=Q.__version===void 0||$===!0,I=it.dataReady;let bt=M(S,Wt);K(i.TEXTURE_CUBE_MAP,S);let Y;if(te){jt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ee,Wt.width,Wt.height);for(let st=0;st<6;st++){Y=At[st].mipmaps;for(let Mt=0;Mt<Y.length;Mt++){const Et=Y[Mt];S.format!==pn?Xt!==null?jt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,0,0,Et.width,Et.height,Xt,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,ee,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,0,0,Et.width,Et.height,Xt,Rt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,ee,Et.width,Et.height,0,Xt,Rt,Et.data)}}}else{if(Y=S.mipmaps,jt&&fe){Y.length>0&&bt++;const st=St(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ee,st.width,st.height)}for(let st=0;st<6;st++)if(lt){jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,At[st].width,At[st].height,Xt,Rt,At[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ee,At[st].width,At[st].height,0,Xt,Rt,At[st].data);for(let Mt=0;Mt<Y.length;Mt++){const ne=Y[Mt].image[st].image;jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,0,0,ne.width,ne.height,Xt,Rt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,ee,ne.width,ne.height,0,Xt,Rt,ne.data)}}else{jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Xt,Rt,At[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ee,Xt,Rt,At[st]);for(let Mt=0;Mt<Y.length;Mt++){const Et=Y[Mt];jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,0,0,Xt,Rt,Et.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,ee,Xt,Rt,Et.image[st])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),Q.__version=it.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function J(R,S,F,$,it,Q){const Dt=r.convert(F.format,F.colorSpace),_t=r.convert(F.type),Tt=v(F.internalFormat,Dt,_t,F.colorSpace);if(!n.get(S).__hasExternalTextures){const lt=Math.max(1,S.width>>Q),At=Math.max(1,S.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,Tt,lt,At,S.depth,0,Dt,_t,null):e.texImage2D(it,Q,Tt,lt,At,0,Dt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,it,n.get(F).__webglTexture,0,pt(S)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,it,n.get(F).__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(R,S,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const $=S.depthTexture,it=$&&$.isDepthTexture?$.type:null,Q=x(S.stencilBuffer,it),Dt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=pt(S);ct(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,Q,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,R)}else{const $=S.textures;for(let it=0;it<$.length;it++){const Q=$[it],Dt=r.convert(Q.format,Q.colorSpace),_t=r.convert(Q.type),Tt=v(Q.internalFormat,Dt,_t,Q.colorSpace),te=pt(S);F&&ct(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Tt,S.width,S.height):ct(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);const $=n.get(S.depthTexture).__webglTexture,it=pt(S);if(S.depthTexture.format===Xi)ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(S.depthTexture.format===$i)ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function wt(R){const S=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",it)};$.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=$}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");at(S.__webglFramebuffer,R)}else if(F){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),ut(S.__webglDepthbuffer[$],R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ut(S.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(R,S,F){const $=n.get(R);S!==void 0&&J($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&wt(R)}function zt(R){const S=R.texture,F=n.get(R),$=n.get(S);R.addEventListener("dispose",w);const it=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),Q){F.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[_t]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)F.__webglFramebuffer[_t][Tt]=i.createFramebuffer()}else F.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let _t=0;_t<S.mipmaps.length;_t++)F.__webglFramebuffer[_t]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let _t=0,Tt=it.length;_t<Tt;_t++){const te=n.get(it[_t]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ct(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let _t=0;_t<it.length;_t++){const Tt=it[_t];F.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[_t]);const te=r.convert(Tt.format,Tt.colorSpace),lt=r.convert(Tt.type),At=v(Tt.internalFormat,te,lt,Tt.colorSpace,R.isXRRenderTarget===!0),Wt=pt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,At,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,F.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(F.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),K(i.TEXTURE_CUBE_MAP,S);for(let _t=0;_t<6;_t++)if(S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)J(F.__webglFramebuffer[_t][Tt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt);else J(F.__webglFramebuffer[_t],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let _t=0,Tt=it.length;_t<Tt;_t++){const te=it[_t],lt=n.get(te);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),K(i.TEXTURE_2D,te),J(F.__webglFramebuffer,R,te,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),p(te)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_t=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,$.__webglTexture),K(_t,S),S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)J(F.__webglFramebuffer[Tt],R,S,i.COLOR_ATTACHMENT0,_t,Tt);else J(F.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,_t,0);p(S)&&m(_t),e.unbindTexture()}R.depthBuffer&&wt(R)}function Yt(R){const S=R.textures;for(let F=0,$=S.length;F<$;F++){const it=S[F];if(p(it)){const Q=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Dt=n.get(it).__webglTexture;e.bindTexture(Q,Dt),m(Q),e.unbindTexture()}}}const et=[],C=[];function mt(R){if(R.samples>0){if(ct(R)===!1){const S=R.textures,F=R.width,$=R.height;let it=i.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(R),_t=S.length>1;if(_t)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const te=n.get(S[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,F,$,0,0,F,$,it,i.NEAREST),c===!0&&(et.length=0,C.length=0,et.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(et.push(Q),C.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const te=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function pt(R){return Math.min(s.maxSamples,R.samples)}function ct(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function gt(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ft(R,S){const F=R.colorSpace,$=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==ni&&F!==Zn&&(ae.getTransfer(F)===pe?($!==pn||it!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function St(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=b,this.setTexture2D=X,this.setTexture2DArray=Z,this.setTexture3D=N,this.setTextureCube=tt,this.rebindTextures=Pt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ct}function ag(i,t){function e(n,s=Zn){let r;const o=ae.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return i.BYTE;if(n===th)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Ls)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===pn)return i.RGBA;if(n===sh)return i.LUMINANCE;if(n===rh)return i.LUMINANCE_ALPHA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===za)return i.RED_INTEGER;if(n===ah)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===ur||n===fr||n===dr||n===pr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Ko||n===Zo||n===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Qo||n===ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Qo)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===na)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ia)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mr||n===ma||n===ga)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===_a||n===va||n===xa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class cg extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Gt extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lg={type:"move"};class vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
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

}`;class fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:hg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dg extends ns{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null;const _=new fg,p=e.getContextAttributes();let m=null,v=null;const x=[],M=[],A=new ot;let w=null;const T=new fn;T.layers.enable(1),T.viewport=new ve;const P=new fn;P.layers.enable(2),P.viewport=new ve;const B=[T,P],y=new cg;y.layers.enable(1),y.layers.enable(2);let b=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=x[k];return J===void 0&&(J=new vo,x[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=x[k];return J===void 0&&(J=new vo,x[k]=J),J.getGripSpace()},this.getHand=function(k){let J=x[k];return J===void 0&&(J=new vo,x[k]=J),J.getHandSpace()};function O(k){const J=M.indexOf(k.inputSource);if(J===-1)return;const ut=x[J];ut!==void 0&&(ut.update(k.inputSource,k.frame,l||o),ut.dispatchEvent({type:k.type,data:k.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let k=0;k<x.length;k++){const J=M[k];J!==null&&(M[k]=null,x[k].disconnect(J))}b=null,z=null,_.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,v=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Mi(d.framebufferWidth,d.framebufferHeight,{format:pn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,ut=null,at=null;p.depth&&(at=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=p.stencil?$i:Xi,ut=p.stencil?Ji:xi);const wt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Mi(u.textureWidth,u.textureHeight,{format:pn,type:Fn,depthTexture:new yh(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(k){for(let J=0;J<k.removed.length;J++){const ut=k.removed[J],at=M.indexOf(ut);at>=0&&(M[at]=null,x[at].disconnect(ut))}for(let J=0;J<k.added.length;J++){const ut=k.added[J];let at=M.indexOf(ut);if(at===-1){for(let Pt=0;Pt<x.length;Pt++)if(Pt>=M.length){M.push(ut),at=Pt;break}else if(M[Pt]===null){M[Pt]=ut,at=Pt;break}if(at===-1)break}const wt=x[at];wt&&wt.connect(ut)}}const N=new L,tt=new L;function q(k,J,ut){N.setFromMatrixPosition(J.matrixWorld),tt.setFromMatrixPosition(ut.matrixWorld);const at=N.distanceTo(tt),wt=J.projectionMatrix.elements,Pt=ut.projectionMatrix.elements,zt=wt[14]/(wt[10]-1),Yt=wt[14]/(wt[10]+1),et=(wt[9]+1)/wt[5],C=(wt[9]-1)/wt[5],mt=(wt[8]-1)/wt[0],pt=(Pt[8]+1)/Pt[0],ct=zt*mt,gt=zt*pt,Ft=at/(-mt+pt),St=Ft*-mt;if(J.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(St),k.translateZ(Ft),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),wt[10]===-1)k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const R=zt+Ft,S=Yt+Ft,F=ct-St,$=gt+(at-St),it=et*Yt/S*R,Q=C*Yt/S*R;k.projectionMatrix.makePerspective(F,$,it,Q,R,S),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function xt(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let J=k.near,ut=k.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),y.near=P.near=T.near=J,y.far=P.far=T.far=ut,(b!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,z=y.far);const at=k.parent,wt=y.cameras;xt(y,at);for(let Pt=0;Pt<wt.length;Pt++)xt(wt[Pt],at);wt.length===2?q(y,T,P):y.projectionMatrix.copy(T.projectionMatrix),j(k,y,at)};function j(k,J,ut){ut===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(ut.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ws*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(k){c=k,u!==null&&(u.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let K=null;function ht(k,J){if(h=J.getViewerPose(l||o),g=J,h!==null){const ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let at=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let Pt=0;Pt<ut.length;Pt++){const zt=ut[Pt];let Yt=null;if(d!==null)Yt=d.getViewport(zt);else{const C=f.getViewSubImage(u,zt);Yt=C.viewport,Pt===0&&(t.setRenderTargetTextures(v,C.colorTexture,u.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(v))}let et=B[Pt];et===void 0&&(et=new fn,et.layers.enable(Pt),et.viewport=new ve,B[Pt]=et),et.matrix.fromArray(zt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(zt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Pt===0&&(y.matrix.copy(et.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push(et)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Pt=f.getDepthInformation(ut[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let ut=0;ut<x.length;ut++){const at=M[ut],wt=x[ut];at!==null&&wt!==void 0&&wt.update(at,J,l||o)}K&&K(k,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const dt=new Mh;dt.setAnimationLoop(ht),this.setAnimationLoop=function(k){K=k},this.dispose=function(){}}}const li=new gn,pg=new me;function mg(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,_h(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ve&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ve&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),x=v.envMap,M=v.envMapRotation;x&&(p.envMap.value=x,li.copy(M),li.x*=-1,li.y*=-1,li.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),p.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(li)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ve&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const M=x.program;n.uniformBlockBinding(v,M)}function l(v,x){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",p));const A=x.program;n.updateUBOMapping(v,A);const w=t.render.frame;r[v.id]!==w&&(u(v),r[v.id]=w)}function h(v){const x=f();v.__bindingPointIndex=x;const M=i.createBuffer(),A=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const x=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,T=M.length;w<T;w++){const P=Array.isArray(M[w])?M[w]:[M[w]];for(let B=0,y=P.length;B<y;B++){const b=P[B];if(d(b,w,B,A)===!0){const z=b.__offset,O=Array.isArray(b.value)?b.value:[b.value];let X=0;for(let Z=0;Z<O.length;Z++){const N=O[Z],tt=_(N);typeof N=="number"||typeof N=="boolean"?(b.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,z+X,b.__data)):N.isMatrix3?(b.__data[0]=N.elements[0],b.__data[1]=N.elements[1],b.__data[2]=N.elements[2],b.__data[3]=0,b.__data[4]=N.elements[3],b.__data[5]=N.elements[4],b.__data[6]=N.elements[5],b.__data[7]=0,b.__data[8]=N.elements[6],b.__data[9]=N.elements[7],b.__data[10]=N.elements[8],b.__data[11]=0):(N.toArray(b.__data,X),X+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,M,A){const w=v.value,T=x+"_"+M;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{const P=A[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(v){const x=v.uniforms;let M=0;const A=16;for(let T=0,P=x.length;T<P;T++){const B=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,b=B.length;y<b;y++){const z=B[y],O=Array.isArray(z.value)?z.value:[z.value];for(let X=0,Z=O.length;X<Z;X++){const N=O[X],tt=_(N),q=M%A,xt=q%tt.boundary,j=q+xt;M+=xt,j!==0&&A-j<tt.storage&&(M+=A-j),z.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=tt.storage}}}const w=M%A;return w>0&&(M+=A-w),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){const x=v.target;x.removeEventListener("dispose",p);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class _g{constructor(t={}){const{canvas:e=sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const d=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=$n,this.toneMappingExposure=1;const x=this;let M=!1,A=0,w=0,T=null,P=-1,B=null;const y=new ve,b=new ve;let z=null;const O=new qt(0);let X=0,Z=e.width,N=e.height,tt=1,q=null,xt=null;const j=new ve(0,0,Z,N),K=new ve(0,0,Z,N);let ht=!1;const dt=new qa;let k=!1,J=!1;const ut=new me,at=new me,wt=new L,Pt=new ve,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function et(){return T===null?tt:1}let C=n;function mt(E,D){return e.getContext(E,D)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Da}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),C===null){const D="webgl2";if(C=mt(D,E),C===null)throw mt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let pt,ct,gt,Ft,St,R,S,F,$,it,Q,Dt,_t,Tt,te,lt,At,Wt,Xt,Rt,ee,jt,fe,I;function bt(){pt=new S0(C),pt.init(),jt=new ag(C,pt),ct=new g0(C,pt,t,jt),gt=new sg(C),ct.reverseDepthBuffer&&gt.buffers.depth.setReversed(!0),Ft=new w0(C),St=new Gm,R=new og(C,pt,gt,St,ct,jt,Ft),S=new v0(x),F=new y0(x),$=new If(C),fe=new p0(C,$),it=new b0(C,$,Ft,fe),Q=new A0(C,it,$,Ft),Xt=new T0(C,ct,R),lt=new _0(St),Dt=new Vm(x,S,F,pt,ct,fe,lt),_t=new mg(x,St),Tt=new Xm,te=new Jm(pt),Wt=new d0(x,S,F,gt,Q,u,c),At=new ng(x,Q,ct),I=new gg(C,Ft,ct,gt),Rt=new m0(C,pt,Ft),ee=new E0(C,pt,Ft),Ft.programs=Dt.programs,x.capabilities=ct,x.extensions=pt,x.properties=St,x.renderLists=Tt,x.shadowMap=At,x.state=gt,x.info=Ft}bt();const Y=new dg(x,C);this.xr=Y,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(E){E!==void 0&&(tt=E,this.setSize(Z,N,!1))},this.getSize=function(E){return E.set(Z,N)},this.setSize=function(E,D,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,N=D,e.width=Math.floor(E*tt),e.height=Math.floor(D*tt),H===!0&&(e.style.width=E+"px",e.style.height=D+"px"),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(Z*tt,N*tt).floor()},this.setDrawingBufferSize=function(E,D,H){Z=E,N=D,tt=H,e.width=Math.floor(E*H),e.height=Math.floor(D*H),this.setViewport(0,0,E,D)},this.getCurrentViewport=function(E){return E.copy(y)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,D,H,G){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,D,H,G),gt.viewport(y.copy(j).multiplyScalar(tt).round())},this.getScissor=function(E){return E.copy(K)},this.setScissor=function(E,D,H,G){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,D,H,G),gt.scissor(b.copy(K).multiplyScalar(tt).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){gt.setScissorTest(ht=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){xt=E},this.getClearColor=function(E){return E.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(E=!0,D=!0,H=!0){let G=0;if(E){let U=!1;if(T!==null){const ft=T.texture.format;U=ft===ka||ft===Ba||ft===za}if(U){const ft=T.texture.type,yt=ft===Fn||ft===xi||ft===Es||ft===Ji||ft===Fa||ft===Oa,Lt=Wt.getClearColor(),Ut=Wt.getClearAlpha(),Ht=Lt.r,Vt=Lt.g,Nt=Lt.b;yt?(d[0]=Ht,d[1]=Vt,d[2]=Nt,d[3]=Ut,C.clearBufferuiv(C.COLOR,0,d)):(g[0]=Ht,g[1]=Vt,g[2]=Nt,g[3]=Ut,C.clearBufferiv(C.COLOR,0,g))}else G|=C.COLOR_BUFFER_BIT}D&&(G|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Tt.dispose(),te.dispose(),St.dispose(),S.dispose(),F.dispose(),Q.dispose(),fe.dispose(),I.dispose(),Dt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",sc),Y.removeEventListener("sessionend",rc),ii.stop()};function st(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const E=Ft.autoReset,D=At.enabled,H=At.autoUpdate,G=At.needsUpdate,U=At.type;bt(),Ft.autoReset=E,At.enabled=D,At.autoUpdate=H,At.needsUpdate=G,At.type=U}function Et(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){const D=E.target;D.removeEventListener("dispose",ne),Se(D)}function Se(E){ke(E),St.remove(E)}function ke(E){const D=St.get(E).programs;D!==void 0&&(D.forEach(function(H){Dt.releaseProgram(H)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,H,G,U,ft){D===null&&(D=zt);const yt=U.isMesh&&U.matrixWorld.determinant()<0,Lt=Vh(E,D,H,G,U);gt.setMaterial(G,yt);let Ut=H.index,Ht=1;if(G.wireframe===!0){if(Ut=it.getWireframeAttribute(H),Ut===void 0)return;Ht=2}const Vt=H.drawRange,Nt=H.attributes.position;let le=Vt.start*Ht,de=(Vt.start+Vt.count)*Ht;ft!==null&&(le=Math.max(le,ft.start*Ht),de=Math.min(de,(ft.start+ft.count)*Ht)),Ut!==null?(le=Math.max(le,0),de=Math.min(de,Ut.count)):Nt!=null&&(le=Math.max(le,0),de=Math.min(de,Nt.count));const _e=de-le;if(_e<0||_e===1/0)return;fe.setup(U,G,Lt,H,Ut);let We,se=Rt;if(Ut!==null&&(We=$.get(Ut),se=ee,se.setIndex(We)),U.isMesh)G.wireframe===!0?(gt.setLineWidth(G.wireframeLinewidth*et()),se.setMode(C.LINES)):se.setMode(C.TRIANGLES);else if(U.isLine){let Ot=G.linewidth;Ot===void 0&&(Ot=1),gt.setLineWidth(Ot*et()),U.isLineSegments?se.setMode(C.LINES):U.isLineLoop?se.setMode(C.LINE_LOOP):se.setMode(C.LINE_STRIP)}else U.isPoints?se.setMode(C.POINTS):U.isSprite&&se.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)se.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))se.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ot=U._multiDrawStarts,Le=U._multiDrawCounts,re=U._multiDrawCount,on=Ut?$.get(Ut).bytesPerElement:1,Ei=St.get(G).currentProgram.getUniforms();for(let Xe=0;Xe<re;Xe++)Ei.setValue(C,"_gl_DrawID",Xe),se.render(Ot[Xe]/on,Le[Xe])}else if(U.isInstancedMesh)se.renderInstances(le,_e,U.count);else if(H.isInstancedBufferGeometry){const Ot=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Le=Math.min(H.instanceCount,Ot);se.renderInstances(le,_e,Le)}else se.render(le,_e)};function ie(E,D,H){E.transparent===!0&&E.side===ze&&E.forceSinglePass===!1?(E.side=Ve,E.needsUpdate=!0,Us(E,D,H),E.side=ti,E.needsUpdate=!0,Us(E,D,H),E.side=ze):Us(E,D,H)}this.compile=function(E,D,H=null){H===null&&(H=E),p=te.get(H),p.init(D),v.push(p),H.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),E!==H&&E.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const G=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ft=U.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){const Lt=ft[yt];ie(Lt,H,U),G.add(Lt)}else ie(ft,H,U),G.add(ft)}),v.pop(),p=null,G},this.compileAsync=function(E,D,H=null){const G=this.compile(E,D,H);return new Promise(U=>{function ft(){if(G.forEach(function(yt){St.get(yt).currentProgram.isReady()&&G.delete(yt)}),G.size===0){U(E);return}setTimeout(ft,10)}pt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let He=null;function bn(E){He&&He(E)}function sc(){ii.stop()}function rc(){ii.start()}const ii=new Mh;ii.setAnimationLoop(bn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(E){He=E,Y.setAnimationLoop(E),E===null?ii.stop():ii.start()},Y.addEventListener("sessionstart",sc),Y.addEventListener("sessionend",rc),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(D),D=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,D,T),p=te.get(E,v.length),p.init(D),v.push(p),at.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),dt.setFromProjectionMatrix(at),J=this.localClippingEnabled,k=lt.init(this.clippingPlanes,J),_=Tt.get(E,m.length),_.init(),m.push(_),Y.enabled===!0&&Y.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&zr(ft,D,-1/0,x.sortObjects)}zr(E,D,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(q,xt),Yt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Yt&&Wt.addToRenderList(_,E),this.info.render.frame++,k===!0&&lt.beginShadows();const H=p.state.shadowsArray;At.render(H,E,D),k===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=_.opaque,U=_.transmissive;if(p.setupLights(),D.isArrayCamera){const ft=D.cameras;if(U.length>0)for(let yt=0,Lt=ft.length;yt<Lt;yt++){const Ut=ft[yt];ac(G,U,E,Ut)}Yt&&Wt.render(E);for(let yt=0,Lt=ft.length;yt<Lt;yt++){const Ut=ft[yt];oc(_,E,Ut,Ut.viewport)}}else U.length>0&&ac(G,U,E,D),Yt&&Wt.render(E),oc(_,E,D);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(x,E,D),fe.resetDefaultState(),P=-1,B=null,v.pop(),v.length>0?(p=v[v.length-1],k===!0&&lt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function zr(E,D,H,G){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||dt.intersectsSprite(E)){G&&Pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(at);const yt=Q.update(E),Lt=E.material;Lt.visible&&_.push(E,yt,Lt,H,Pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||dt.intersectsObject(E))){const yt=Q.update(E),Lt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pt.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Pt.copy(yt.boundingSphere.center)),Pt.applyMatrix4(E.matrixWorld).applyMatrix4(at)),Array.isArray(Lt)){const Ut=yt.groups;for(let Ht=0,Vt=Ut.length;Ht<Vt;Ht++){const Nt=Ut[Ht],le=Lt[Nt.materialIndex];le&&le.visible&&_.push(E,yt,le,H,Pt.z,Nt)}}else Lt.visible&&_.push(E,yt,Lt,H,Pt.z,null)}}const ft=E.children;for(let yt=0,Lt=ft.length;yt<Lt;yt++)zr(ft[yt],D,H,G)}function oc(E,D,H,G){const U=E.opaque,ft=E.transmissive,yt=E.transparent;p.setupLightsView(H),k===!0&&lt.setGlobalState(x.clippingPlanes,H),G&&gt.viewport(y.copy(G)),U.length>0&&Ds(U,D,H),ft.length>0&&Ds(ft,D,H),yt.length>0&&Ds(yt,D,H),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function ac(E,D,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Mi(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Ls:Fn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ft=p.state.transmissionRenderTarget[G.id],yt=G.viewport||y;ft.setSize(yt.z,yt.w);const Lt=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(O),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),Yt&&Wt.render(H);const Ut=x.toneMapping;x.toneMapping=$n;const Ht=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),k===!0&&lt.setGlobalState(x.clippingPlanes,G),Ds(E,H,G),R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Nt=0,le=D.length;Nt<le;Nt++){const de=D[Nt],_e=de.object,We=de.geometry,se=de.material,Ot=de.group;if(se.side===ze&&_e.layers.test(G.layers)){const Le=se.side;se.side=Ve,se.needsUpdate=!0,cc(_e,H,G,We,se,Ot),se.side=Le,se.needsUpdate=!0,Vt=!0}}Vt===!0&&(R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft))}x.setRenderTarget(Lt),x.setClearColor(O,X),Ht!==void 0&&(G.viewport=Ht),x.toneMapping=Ut}function Ds(E,D,H){const G=D.isScene===!0?D.overrideMaterial:null;for(let U=0,ft=E.length;U<ft;U++){const yt=E[U],Lt=yt.object,Ut=yt.geometry,Ht=G===null?yt.material:G,Vt=yt.group;Lt.layers.test(H.layers)&&cc(Lt,D,H,Ut,Ht,Vt)}}function cc(E,D,H,G,U,ft){E.onBeforeRender(x,D,H,G,U,ft),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(x,D,H,G,E,ft),U.transparent===!0&&U.side===ze&&U.forceSinglePass===!1?(U.side=Ve,U.needsUpdate=!0,x.renderBufferDirect(H,D,G,U,E,ft),U.side=ti,U.needsUpdate=!0,x.renderBufferDirect(H,D,G,U,E,ft),U.side=ze):x.renderBufferDirect(H,D,G,U,E,ft),E.onAfterRender(x,D,H,G,U,ft)}function Us(E,D,H){D.isScene!==!0&&(D=zt);const G=St.get(E),U=p.state.lights,ft=p.state.shadowsArray,yt=U.state.version,Lt=Dt.getParameters(E,U.state,ft,D,H),Ut=Dt.getProgramCacheKey(Lt);let Ht=G.programs;G.environment=E.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(E.isMeshStandardMaterial?F:S).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",ne),Ht=new Map,G.programs=Ht);let Vt=Ht.get(Ut);if(Vt!==void 0){if(G.currentProgram===Vt&&G.lightsStateVersion===yt)return hc(E,Lt),Vt}else Lt.uniforms=Dt.getUniforms(E),E.onBeforeCompile(Lt,x),Vt=Dt.acquireProgram(Lt,Ut),Ht.set(Ut,Vt),G.uniforms=Lt.uniforms;const Nt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),hc(E,Lt),G.needsLights=Wh(E),G.lightsStateVersion=yt,G.needsLights&&(Nt.ambientLightColor.value=U.state.ambient,Nt.lightProbe.value=U.state.probe,Nt.directionalLights.value=U.state.directional,Nt.directionalLightShadows.value=U.state.directionalShadow,Nt.spotLights.value=U.state.spot,Nt.spotLightShadows.value=U.state.spotShadow,Nt.rectAreaLights.value=U.state.rectArea,Nt.ltc_1.value=U.state.rectAreaLTC1,Nt.ltc_2.value=U.state.rectAreaLTC2,Nt.pointLights.value=U.state.point,Nt.pointLightShadows.value=U.state.pointShadow,Nt.hemisphereLights.value=U.state.hemi,Nt.directionalShadowMap.value=U.state.directionalShadowMap,Nt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Nt.spotShadowMap.value=U.state.spotShadowMap,Nt.spotLightMatrix.value=U.state.spotLightMatrix,Nt.spotLightMap.value=U.state.spotLightMap,Nt.pointShadowMap.value=U.state.pointShadowMap,Nt.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=Vt,G.uniformsList=null,Vt}function lc(E){if(E.uniformsList===null){const D=E.currentProgram.getUniforms();E.uniformsList=_r.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function hc(E,D){const H=St.get(E);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Vh(E,D,H,G,U){D.isScene!==!0&&(D=zt),R.resetTextureUnits();const ft=D.fog,yt=G.isMeshStandardMaterial?D.environment:null,Lt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ni,Ut=(G.isMeshStandardMaterial?F:S).get(G.envMap||yt),Ht=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Nt=!!H.morphAttributes.position,le=!!H.morphAttributes.normal,de=!!H.morphAttributes.color;let _e=$n;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(_e=x.toneMapping);const We=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,se=We!==void 0?We.length:0,Ot=St.get(G),Le=p.state.lights;if(k===!0&&(J===!0||E!==B)){const $e=E===B&&G.id===P;lt.setState(G,E,$e)}let re=!1;G.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Le.state.version||Ot.outputColorSpace!==Lt||U.isBatchedMesh&&Ot.batching===!1||!U.isBatchedMesh&&Ot.batching===!0||U.isBatchedMesh&&Ot.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ot.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ot.instancing===!1||!U.isInstancedMesh&&Ot.instancing===!0||U.isSkinnedMesh&&Ot.skinning===!1||!U.isSkinnedMesh&&Ot.skinning===!0||U.isInstancedMesh&&Ot.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ot.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ot.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ot.instancingMorph===!1&&U.morphTexture!==null||Ot.envMap!==Ut||G.fog===!0&&Ot.fog!==ft||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==lt.numPlanes||Ot.numIntersection!==lt.numIntersection)||Ot.vertexAlphas!==Ht||Ot.vertexTangents!==Vt||Ot.morphTargets!==Nt||Ot.morphNormals!==le||Ot.morphColors!==de||Ot.toneMapping!==_e||Ot.morphTargetsCount!==se)&&(re=!0):(re=!0,Ot.__version=G.version);let on=Ot.currentProgram;re===!0&&(on=Us(G,D,U));let Ei=!1,Xe=!1,Br=!1;const xe=on.getUniforms(),kn=Ot.uniforms;if(gt.useProgram(on.program)&&(Ei=!0,Xe=!0,Br=!0),G.id!==P&&(P=G.id,Xe=!0),Ei||B!==E){ct.reverseDepthBuffer?(ut.copy(E.projectionMatrix),of(ut),af(ut),xe.setValue(C,"projectionMatrix",ut)):xe.setValue(C,"projectionMatrix",E.projectionMatrix),xe.setValue(C,"viewMatrix",E.matrixWorldInverse);const $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(C,wt.setFromMatrixPosition(E.matrixWorld)),ct.logarithmicDepthBuffer&&xe.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xe.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,Xe=!0,Br=!0)}if(U.isSkinnedMesh){xe.setOptional(C,U,"bindMatrix"),xe.setOptional(C,U,"bindMatrixInverse");const $e=U.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),xe.setValue(C,"boneTexture",$e.boneTexture,R))}U.isBatchedMesh&&(xe.setOptional(C,U,"batchingTexture"),xe.setValue(C,"batchingTexture",U._matricesTexture,R),xe.setOptional(C,U,"batchingIdTexture"),xe.setValue(C,"batchingIdTexture",U._indirectTexture,R),xe.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&xe.setValue(C,"batchingColorTexture",U._colorsTexture,R));const kr=H.morphAttributes;if((kr.position!==void 0||kr.normal!==void 0||kr.color!==void 0)&&Xt.update(U,H,on),(Xe||Ot.receiveShadow!==U.receiveShadow)&&(Ot.receiveShadow=U.receiveShadow,xe.setValue(C,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(kn.envMap.value=Ut,kn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null&&(kn.envMapIntensity.value=D.environmentIntensity),Xe&&(xe.setValue(C,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&Gh(kn,Br),ft&&G.fog===!0&&_t.refreshFogUniforms(kn,ft),_t.refreshMaterialUniforms(kn,G,tt,N,p.state.transmissionRenderTarget[E.id]),_r.upload(C,lc(Ot),kn,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(_r.upload(C,lc(Ot),kn,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xe.setValue(C,"center",U.center),xe.setValue(C,"modelViewMatrix",U.modelViewMatrix),xe.setValue(C,"normalMatrix",U.normalMatrix),xe.setValue(C,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const $e=G.uniformsGroups;for(let Hr=0,Xh=$e.length;Hr<Xh;Hr++){const uc=$e[Hr];I.update(uc,on),I.bind(uc,on)}}return on}function Gh(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function Wh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,D,H){St.get(E.texture).__webglTexture=D,St.get(E.depthTexture).__webglTexture=H;const G=St.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,D){const H=St.get(E);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,H=0){T=E,A=D,w=H;let G=!0,U=null,ft=!1,yt=!1;if(E){const Ut=St.get(E);if(Ut.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(Ut.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Ut.__hasExternalTextures)R.rebindTextures(E,St.get(E.texture).__webglTexture,St.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Nt=E.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&St.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(yt=!0);const Vt=St.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[D])?U=Vt[D][H]:U=Vt[D],ft=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?U=St.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?U=Vt[H]:U=Vt,y.copy(E.viewport),b.copy(E.scissor),z=E.scissorTest}else y.copy(j).multiplyScalar(tt).floor(),b.copy(K).multiplyScalar(tt).floor(),z=ht;if(gt.bindFramebuffer(C.FRAMEBUFFER,U)&&G&&gt.drawBuffers(E,U),gt.viewport(y),gt.scissor(b),gt.setScissorTest(z),ft){const Ut=St.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ut.__webglTexture,H)}else if(yt){const Ut=St.get(E.texture),Ht=D||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ut.__webglTexture,H||0,Ht)}P=-1},this.readRenderTargetPixels=function(E,D,H,G,U,ft,yt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(Lt=Lt[yt]),Lt){gt.bindFramebuffer(C.FRAMEBUFFER,Lt);try{const Ut=E.texture,Ht=Ut.format,Vt=Ut.type;if(!ct.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-G&&H>=0&&H<=E.height-U&&C.readPixels(D,H,G,U,jt.convert(Ht),jt.convert(Vt),ft)}finally{const Ut=T!==null?St.get(T).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,D,H,G,U,ft,yt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(Lt=Lt[yt]),Lt){const Ut=E.texture,Ht=Ut.format,Vt=Ut.type;if(!ct.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=E.width-G&&H>=0&&H<=E.height-U){gt.bindFramebuffer(C.FRAMEBUFFER,Lt);const Nt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Nt),C.bufferData(C.PIXEL_PACK_BUFFER,ft.byteLength,C.STREAM_READ),C.readPixels(D,H,G,U,jt.convert(Ht),jt.convert(Vt),0);const le=T!==null?St.get(T).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,le);const de=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await rf(C,de,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Nt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ft),C.deleteBuffer(Nt),C.deleteSync(de),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,D=null,H=0){E.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,E=arguments[1]);const G=Math.pow(2,-H),U=Math.floor(E.image.width*G),ft=Math.floor(E.image.height*G),yt=D!==null?D.x:0,Lt=D!==null?D.y:0;R.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,yt,Lt,U,ft),gt.unbindTexture()},this.copyTextureToTexture=function(E,D,H=null,G=null,U=0){E.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],D=arguments[2],U=arguments[3]||0,H=null);let ft,yt,Lt,Ut,Ht,Vt;H!==null?(ft=H.max.x-H.min.x,yt=H.max.y-H.min.y,Lt=H.min.x,Ut=H.min.y):(ft=E.image.width,yt=E.image.height,Lt=0,Ut=0),G!==null?(Ht=G.x,Vt=G.y):(Ht=0,Vt=0);const Nt=jt.convert(D.format),le=jt.convert(D.type);R.setTexture2D(D,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);const de=C.getParameter(C.UNPACK_ROW_LENGTH),_e=C.getParameter(C.UNPACK_IMAGE_HEIGHT),We=C.getParameter(C.UNPACK_SKIP_PIXELS),se=C.getParameter(C.UNPACK_SKIP_ROWS),Ot=C.getParameter(C.UNPACK_SKIP_IMAGES),Le=E.isCompressedTexture?E.mipmaps[U]:E.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Le.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Le.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Lt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ut),E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,U,Ht,Vt,ft,yt,Nt,le,Le.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,U,Ht,Vt,Le.width,Le.height,Nt,Le.data):C.texSubImage2D(C.TEXTURE_2D,U,Ht,Vt,ft,yt,Nt,le,Le),C.pixelStorei(C.UNPACK_ROW_LENGTH,de),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_e),C.pixelStorei(C.UNPACK_SKIP_PIXELS,We),C.pixelStorei(C.UNPACK_SKIP_ROWS,se),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ot),U===0&&D.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),gt.unbindTexture()},this.copyTextureToTexture3D=function(E,D,H=null,G=null,U=0){E.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,E=arguments[2],D=arguments[3],U=arguments[4]||0);let ft,yt,Lt,Ut,Ht,Vt,Nt,le,de;const _e=E.isCompressedTexture?E.mipmaps[U]:E.image;H!==null?(ft=H.max.x-H.min.x,yt=H.max.y-H.min.y,Lt=H.max.z-H.min.z,Ut=H.min.x,Ht=H.min.y,Vt=H.min.z):(ft=_e.width,yt=_e.height,Lt=_e.depth,Ut=0,Ht=0,Vt=0),G!==null?(Nt=G.x,le=G.y,de=G.z):(Nt=0,le=0,de=0);const We=jt.convert(D.format),se=jt.convert(D.type);let Ot;if(D.isData3DTexture)R.setTexture3D(D,0),Ot=C.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)R.setTexture2DArray(D,0),Ot=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);const Le=C.getParameter(C.UNPACK_ROW_LENGTH),re=C.getParameter(C.UNPACK_IMAGE_HEIGHT),on=C.getParameter(C.UNPACK_SKIP_PIXELS),Ei=C.getParameter(C.UNPACK_SKIP_ROWS),Xe=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,_e.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_e.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ut),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ht),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Vt),E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ot,U,Nt,le,de,ft,yt,Lt,We,se,_e.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(Ot,U,Nt,le,de,ft,yt,Lt,We,_e.data):C.texSubImage3D(Ot,U,Nt,le,de,ft,yt,Lt,We,se,_e),C.pixelStorei(C.UNPACK_ROW_LENGTH,Le),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,re),C.pixelStorei(C.UNPACK_SKIP_PIXELS,on),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ei),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xe),U===0&&D.generateMipmaps&&C.generateMipmap(Ot),gt.unbindTexture()},this.initRenderTarget=function(E){St.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),gt.unbindTexture()},this.resetState=function(){A=0,w=0,T=null,gt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Va?"display-p3":"srgb",e.unpackColorSpace=ae.workingColorSpace===Ir?"display-p3":"srgb"}}class ul extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],o=[],a=new L,c=new me;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ja extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vg extends ja{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ka(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const nr=new L,xo=new Ka,Mo=new Ka,yo=new Ka;class Th extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(nr.subVectors(s[0],s[1]).add(s[0]),l=nr);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),xo.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,_,p),Mo.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,_,p),yo.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Mo.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),yo.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(xo.calc(c),Mo.calc(c),yo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function xg(i,t){const e=1-i;return e*e*t}function Mg(i,t){return 2*(1-i)*i*t}function yg(i,t){return i*i*t}function vs(i,t,e,n){return xg(i,t)+Mg(i,e)+yg(i,n)}function Sg(i,t){const e=1-i;return e*e*e*t}function bg(i,t){const e=1-i;return 3*e*e*i*t}function Eg(i,t){return 3*(1-i)*i*i*t}function wg(i,t){return i*i*i*t}function xs(i,t,e,n,s){return Sg(i,t)+bg(i,e)+Eg(i,n)+wg(i,s)}class Ah extends Sn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xs(t,s.x,r.x,o.x,a.x),xs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tg extends Sn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xs(t,s.x,r.x,o.x,a.x),xs(t,s.y,r.y,o.y,a.y),xs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rh extends Sn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ag extends Sn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ch extends Sn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vs(t,s.x,r.x,o.x),vs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rg extends Sn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vs(t,s.x,r.x,o.x),vs(t,s.y,r.y,o.y),vs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(fl(a,c.x,l.x,h.x,f.x),fl(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var ya=Object.freeze({__proto__:null,ArcCurve:vg,CatmullRomCurve3:Th,CubicBezierCurve:Ah,CubicBezierCurve3:Tg,EllipseCurve:ja,LineCurve:Rh,LineCurve3:Ag,QuadraticBezierCurve:Ch,QuadraticBezierCurve3:Rg,SplineCurve:Ph});class Cg extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ya[s.type]().fromJSON(s))}return this}}class dl extends Cg{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Rh(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ch(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Ah(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ph(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new ja(t,e,n,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ur extends ye{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new L,u=new ot,d=new L,g=new L,_=new L;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=e;v++){const x=n+v*h*s,M=Math.sin(x),A=Math.cos(x);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*A,o.push(f.x,f.y,f.z),u.x=v/e,u.y=w/(t.length-1),a.push(u.x,u.y);const T=c[3*w+0]*M,P=c[3*w+1],B=c[3*w+0]*A;l.push(T,P,B)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const M=x+v*t.length,A=M,w=M+t.length,T=M+t.length+1,P=M+1;r.push(A,w,P),r.push(T,P,w)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.points,t.segments,t.phiStart,t.phiLength)}}class Za extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const _=[],p=n/2;let m=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function v(){const M=new L,A=new L;let w=0;const T=(e-t)/n;for(let P=0;P<=r;P++){const B=[],y=P/r,b=y*(e-t)+t;for(let z=0;z<=s;z++){const O=z/s,X=O*c+a,Z=Math.sin(X),N=Math.cos(X);A.x=b*Z,A.y=-y*n+p,A.z=b*N,f.push(A.x,A.y,A.z),M.set(Z,T,N).normalize(),u.push(M.x,M.y,M.z),d.push(O,1-y),B.push(g++)}_.push(B)}for(let P=0;P<s;P++)for(let B=0;B<r;B++){const y=_[B][P],b=_[B+1][P],z=_[B+1][P+1],O=_[B][P+1];t>0&&(h.push(y,b,O),w+=3),e>0&&(h.push(b,z,O),w+=3)}l.addGroup(m,w,0),m+=w}function x(M){const A=g,w=new ot,T=new L;let P=0;const B=M===!0?t:e,y=M===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,p*y,0),u.push(0,y,0),d.push(.5,.5),g++;const b=g;for(let z=0;z<=s;z++){const X=z/s*c+a,Z=Math.cos(X),N=Math.sin(X);T.x=B*N,T.y=p*y,T.z=B*Z,f.push(T.x,T.y,T.z),u.push(0,y,0),w.x=Z*.5+.5,w.y=N*.5*y+.5,d.push(w.x,w.y),g++}for(let z=0;z<s;z++){const O=A+z,X=b+z;M===!0?h.push(X,X+1,O):h.push(X+1,X,O),P+=3}l.addGroup(m,P,M===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Za(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ja extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new L,M=new L,A=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],M),d(e[w+2],A),c(x,M,A,v)}function c(v,x,M,A){const w=A+1,T=[];for(let P=0;P<=w;P++){T[P]=[];const B=v.clone().lerp(M,P/w),y=x.clone().lerp(M,P/w),b=w-P;for(let z=0;z<=b;z++)z===0&&P===w?T[P][z]=B:T[P][z]=B.clone().lerp(y,z/b)}for(let P=0;P<w;P++)for(let B=0;B<2*(w-P)-1;B++){const y=Math.floor(B/2);B%2===0?(u(T[P][y+1]),u(T[P+1][y]),u(T[P][y])):(u(T[P][y+1]),u(T[P+1][y+1]),u(T[P+1][y]))}}function l(v){const x=new L;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const v=new L;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const M=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(M,1-A)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){const x=o[v+0],M=o[v+2],A=o[v+4],w=Math.max(x,M,A),T=Math.min(x,M,A);w>.9&&T<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,x){const M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const v=new L,x=new L,M=new L,A=new L,w=new ot,T=new ot,P=new ot;for(let B=0,y=0;B<r.length;B+=9,y+=6){v.set(r[B+0],r[B+1],r[B+2]),x.set(r[B+3],r[B+4],r[B+5]),M.set(r[B+6],r[B+7],r[B+8]),w.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),A.copy(v).add(x).add(M).divideScalar(3);const b=p(A);_(w,y+0,v,b),_(T,y+2,x,b),_(P,y+4,M,b)}}function _(v,x,M,A){A<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.vertices,t.indices,t.radius,t.details)}}class Nr extends dl{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new dl().fromJSON(s))}return this}}const Pg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Lh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,d;if(n&&(r=Ng(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ts(r,o,e,a,c,d,0),o}};function Lh(i,t,e,n,s){let r,o;if(s===qg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=pl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=pl(r,i[r],i[r+1],o);return o&&Fr(o,o.next)&&(Rs(o),o=o.next),o}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fr(e,e.next)||ge(e.prev,e,e.next)===0)){if(Rs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ts(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Ig(i,n,s,r):Lg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Rs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Dg(yi(i),t,e),Ts(i,t,e,n,s,r,2)):o===2&&Ug(i,t,e,n,s,r):Ts(yi(i),t,e,n,s,r,1);break}}}function Lg(i){const t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Gi(s,a,r,c,o,l,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ig(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ge(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,_=a>c?a>l?a:l:c>l?c:l,p=h>f?h>u?h:u:f>u?f:u,m=Sa(d,g,t,e,n),v=Sa(_,p,t,e,n);let x=i.prevZ,M=i.nextZ;for(;x&&x.z>=m&&M&&M.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Gi(a,h,c,f,l,u,x.x,x.y)&&ge(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Gi(a,h,c,f,l,u,M.x,M.y)&&ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Gi(a,h,c,f,l,u,x.x,x.y)&&ge(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Gi(a,h,c,f,l,u,M.x,M.y)&&ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Dg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Fr(s,r)&&Ih(s,n,n.next,r)&&As(s,r)&&As(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Rs(n),Rs(n.next),n=i=r),n=n.next}while(n!==i);return yi(n)}function Ug(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gg(o,a)){let c=Dh(o,a);o=yi(o,o.next),c=yi(c,c.next),Ts(o,t,e,n,s,r,0),Ts(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ng(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Lh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Vg(l));for(s.sort(Fg),r=0;r<s.length;r++)e=Og(s[r],e);return e}function Fg(i,t){return i.x-t.x}function Og(i,t){const e=zg(i,t);if(!e)return t;const n=Dh(e,i);return yi(n,n.next),yi(e,e.next)}function zg(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),As(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Bg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Bg(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function kg(i,t,e,n){let s=i;do s.z===0&&(s.z=Sa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hg(s)}function Hg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Sa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Gg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wg(i,t)&&(As(i,t)&&As(t,i)&&Xg(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Fr(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fr(i,t){return i.x===t.x&&i.y===t.y}function Ih(i,t,e,n){const s=sr(ge(i,t,e)),r=sr(ge(i,t,n)),o=sr(ge(e,n,i)),a=sr(ge(e,n,t));return!!(s!==r&&o!==a||s===0&&ir(i,e,t)||r===0&&ir(i,n,t)||o===0&&ir(e,i,n)||a===0&&ir(e,t,n))}function ir(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sr(i){return i>0?1:i<0?-1:0}function Wg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function As(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function Xg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dh(i,t){const e=new ba(i.i,i.x,i.y),n=new ba(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pl(i,t,e,n){const s=new ba(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ba(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Un{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Un.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ml(t),gl(n,t);let o=t.length;e.forEach(ml);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,gl(n,e[c]);const a=Pg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function ml(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class $a extends ye{constructor(t=new Nr([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Yg;let x,M=!1,A,w,T,P;m&&(x=m.getSpacedPoints(h),M=!0,u=!1,A=m.computeFrenetFrames(h,!1),w=new L,T=new L,P=new L),u||(p=0,d=0,g=0,_=0);const B=a.extractPoints(l);let y=B.shape;const b=B.holes;if(!Un.isClockWise(y)){y=y.reverse();for(let et=0,C=b.length;et<C;et++){const mt=b[et];Un.isClockWise(mt)&&(b[et]=mt.reverse())}}const O=Un.triangulateShape(y,b),X=y;for(let et=0,C=b.length;et<C;et++){const mt=b[et];y=y.concat(mt)}function Z(et,C,mt){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(C,mt)}const N=y.length,tt=O.length;function q(et,C,mt){let pt,ct,gt;const Ft=et.x-C.x,St=et.y-C.y,R=mt.x-et.x,S=mt.y-et.y,F=Ft*Ft+St*St,$=Ft*S-St*R;if(Math.abs($)>Number.EPSILON){const it=Math.sqrt(F),Q=Math.sqrt(R*R+S*S),Dt=C.x-St/it,_t=C.y+Ft/it,Tt=mt.x-S/Q,te=mt.y+R/Q,lt=((Tt-Dt)*S-(te-_t)*R)/(Ft*S-St*R);pt=Dt+Ft*lt-et.x,ct=_t+St*lt-et.y;const At=pt*pt+ct*ct;if(At<=2)return new ot(pt,ct);gt=Math.sqrt(At/2)}else{let it=!1;Ft>Number.EPSILON?R>Number.EPSILON&&(it=!0):Ft<-Number.EPSILON?R<-Number.EPSILON&&(it=!0):Math.sign(St)===Math.sign(S)&&(it=!0),it?(pt=-St,ct=Ft,gt=Math.sqrt(F)):(pt=Ft,ct=St,gt=Math.sqrt(F/2))}return new ot(pt/gt,ct/gt)}const xt=[];for(let et=0,C=X.length,mt=C-1,pt=et+1;et<C;et++,mt++,pt++)mt===C&&(mt=0),pt===C&&(pt=0),xt[et]=q(X[et],X[mt],X[pt]);const j=[];let K,ht=xt.concat();for(let et=0,C=b.length;et<C;et++){const mt=b[et];K=[];for(let pt=0,ct=mt.length,gt=ct-1,Ft=pt+1;pt<ct;pt++,gt++,Ft++)gt===ct&&(gt=0),Ft===ct&&(Ft=0),K[pt]=q(mt[pt],mt[gt],mt[Ft]);j.push(K),ht=ht.concat(K)}for(let et=0;et<p;et++){const C=et/p,mt=d*Math.cos(C*Math.PI/2),pt=g*Math.sin(C*Math.PI/2)+_;for(let ct=0,gt=X.length;ct<gt;ct++){const Ft=Z(X[ct],xt[ct],pt);at(Ft.x,Ft.y,-mt)}for(let ct=0,gt=b.length;ct<gt;ct++){const Ft=b[ct];K=j[ct];for(let St=0,R=Ft.length;St<R;St++){const S=Z(Ft[St],K[St],pt);at(S.x,S.y,-mt)}}}const dt=g+_;for(let et=0;et<N;et++){const C=u?Z(y[et],ht[et],dt):y[et];M?(T.copy(A.normals[0]).multiplyScalar(C.x),w.copy(A.binormals[0]).multiplyScalar(C.y),P.copy(x[0]).add(T).add(w),at(P.x,P.y,P.z)):at(C.x,C.y,0)}for(let et=1;et<=h;et++)for(let C=0;C<N;C++){const mt=u?Z(y[C],ht[C],dt):y[C];M?(T.copy(A.normals[et]).multiplyScalar(mt.x),w.copy(A.binormals[et]).multiplyScalar(mt.y),P.copy(x[et]).add(T).add(w),at(P.x,P.y,P.z)):at(mt.x,mt.y,f/h*et)}for(let et=p-1;et>=0;et--){const C=et/p,mt=d*Math.cos(C*Math.PI/2),pt=g*Math.sin(C*Math.PI/2)+_;for(let ct=0,gt=X.length;ct<gt;ct++){const Ft=Z(X[ct],xt[ct],pt);at(Ft.x,Ft.y,f+mt)}for(let ct=0,gt=b.length;ct<gt;ct++){const Ft=b[ct];K=j[ct];for(let St=0,R=Ft.length;St<R;St++){const S=Z(Ft[St],K[St],pt);M?at(S.x,S.y+x[h-1].y,x[h-1].x+mt):at(S.x,S.y,f+mt)}}}k(),J();function k(){const et=s.length/3;if(u){let C=0,mt=N*C;for(let pt=0;pt<tt;pt++){const ct=O[pt];wt(ct[2]+mt,ct[1]+mt,ct[0]+mt)}C=h+p*2,mt=N*C;for(let pt=0;pt<tt;pt++){const ct=O[pt];wt(ct[0]+mt,ct[1]+mt,ct[2]+mt)}}else{for(let C=0;C<tt;C++){const mt=O[C];wt(mt[2],mt[1],mt[0])}for(let C=0;C<tt;C++){const mt=O[C];wt(mt[0]+N*h,mt[1]+N*h,mt[2]+N*h)}}n.addGroup(et,s.length/3-et,0)}function J(){const et=s.length/3;let C=0;ut(X,C),C+=X.length;for(let mt=0,pt=b.length;mt<pt;mt++){const ct=b[mt];ut(ct,C),C+=ct.length}n.addGroup(et,s.length/3-et,1)}function ut(et,C){let mt=et.length;for(;--mt>=0;){const pt=mt;let ct=mt-1;ct<0&&(ct=et.length-1);for(let gt=0,Ft=h+p*2;gt<Ft;gt++){const St=N*gt,R=N*(gt+1),S=C+pt+St,F=C+ct+St,$=C+ct+R,it=C+pt+R;Pt(S,F,$,it)}}}function at(et,C,mt){c.push(et),c.push(C),c.push(mt)}function wt(et,C,mt){zt(et),zt(C),zt(mt);const pt=s.length/3,ct=v.generateTopUV(n,s,pt-3,pt-2,pt-1);Yt(ct[0]),Yt(ct[1]),Yt(ct[2])}function Pt(et,C,mt,pt){zt(et),zt(C),zt(pt),zt(C),zt(mt),zt(pt);const ct=s.length/3,gt=v.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);Yt(gt[0]),Yt(gt[1]),Yt(gt[3]),Yt(gt[1]),Yt(gt[2]),Yt(gt[3])}function zt(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function Yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return jg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ya[s.type]().fromJSON(s)),new $a(n,t.options)}}const Yg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-f),new ot(u,1-g),new ot(_,1-m)]:[new ot(a,1-c),new ot(h,1-f),new ot(d,1-g),new ot(p,1-m)]}};function jg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Or extends Ja{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Or(t.radius,t.detail)}}class Cr extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const u=(e-t)/s,d=new L,g=new ot;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const v=m+p,x=v,M=v+n+1,A=v+n+2,w=v+1;a.push(x,M,w),a.push(M,A,w)}}this.setIndex(a),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qa extends ye{constructor(t=new Nr([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function l(h){const f=s.length/3,u=h.extractPoints(e);let d=u.shape;const g=u.holes;Un.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const v=g[p];Un.isClockWise(v)===!0&&(g[p]=v.reverse())}const _=Un.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const v=g[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){const v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){const v=_[p],x=v[0]+f,M=v[1]+f,A=v[2]+f;n.push(x,M,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Kg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Qa(n,t.curveSegments)}}function Kg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Cs extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,f=new L,u=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,p=d/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(_,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Zg extends bi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Bn extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jg extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Uh extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $g extends Uh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const So=new me,_l=new L,vl=new L;class Qg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_l.setFromMatrixPosition(t.matrixWorld),e.position.copy(_l),vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vl),e.updateMatrixWorld(),So.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(So),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(So)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class t1 extends Qg{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class e1 extends Uh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new t1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const xl=new me;class n1{constructor(t,e,n=0,s=1/0){this.ray=new dh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xl),this}intersectObject(t,e=!0,n=[]){return Ea(t,this,n,e),n.sort(Ml),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ea(t[s],this,n,e);return n.sort(Ml),n}}function Ml(i,t){return i.distance-t.distance}function Ea(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ea(r[o],t,e,!0)}}const yl=new ot;class Nh{constructor(t=new ot(1/0,1/0),e=new ot(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yl.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yl).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sl=new L,rr=new L;class i1{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Sl.subVectors(t,this.start),rr.subVectors(this.end,this.start);const n=rr.dot(rr);let r=rr.dot(Sl)/n;return e&&(r=we(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);const vr=0,s1=1,r1=new L,bl=new i1,bo=new Pn,El=new L,or=new en;class o1{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new wl,this.unassigned=new wl,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new a1(t[e]));this.compute()}return this}setFromObject(t){const e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){const s=n.geometry;if(s!==void 0){const r=s.attributes.position;if(r!==void 0)for(let o=0,a=r.count;o<a;o++){const c=new L;c.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(c)}}}),this.setFromPoints(e)}containsPoint(t){const e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){const n=this.faces;let s=-1/0,r=1/0;for(let o=0,a=n.length;o<a;o++){const c=n[o],l=c.distanceToPoint(t.origin),h=c.normal.dot(t.direction);if(l>0&&h>=0)return null;const f=h!==0?-l/h:0;if(!(f<=0)&&(h>0?r=Math.min(f,r):s=Math.max(f,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,r1)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}removeAllVerticesFromFace(t){if(t.outside!==null){const e=t.outside;let n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}deleteFaceVertices(t,e){const n=this.removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{const r=s.next;e.distanceToPoint(s.point)>this.tolerance?this.addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{const n=e.next;let s=this.tolerance,r=null;for(let o=0;o<t.length;o++){const a=t[o];if(a.mark===vr){const c=a.distanceToPoint(e.point);if(c>s&&(s=c,r=a),s>1e3*this.tolerance)break}}r!==null&&this.addVertexToFace(e,r),e=n}while(e!==null)}return this}computeExtremes(){const t=new L,e=new L,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){const a=this.vertices[r],c=a.point;for(let l=0;l<3;l++)c.getComponent(l)<t.getComponent(l)&&(t.setComponent(l,c.getComponent(l)),n[l]=a);for(let l=0;l<3;l++)c.getComponent(l)>e.getComponent(l)&&(e.setComponent(l,c.getComponent(l)),s[l]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}computeInitialHull(){const t=this.vertices,e=this.computeExtremes(),n=e.min,s=e.max;let r=0,o=0;for(let u=0;u<3;u++){const d=s[u].point.getComponent(u)-n[u].point.getComponent(u);d>r&&(r=d,o=u)}const a=n[o],c=s[o];let l,h;r=0,bl.set(a.point,c.point);for(let u=0,d=this.vertices.length;u<d;u++){const g=t[u];if(g!==a&&g!==c){bl.closestPointToPoint(g.point,!0,El);const _=El.distanceToSquared(g.point);_>r&&(r=_,l=g)}}r=-1,bo.setFromCoplanarPoints(a.point,c.point,l.point);for(let u=0,d=this.vertices.length;u<d;u++){const g=t[u];if(g!==a&&g!==c&&g!==l){const _=Math.abs(bo.distanceToPoint(g.point));_>r&&(r=_,h=g)}}const f=[];if(bo.distanceToPoint(h.point)<0){f.push(un.create(a,c,l),un.create(h,c,a),un.create(h,l,c),un.create(h,a,l));for(let u=0;u<3;u++){const d=(u+1)%3;f[u+1].getEdge(2).setTwin(f[0].getEdge(d)),f[u+1].getEdge(1).setTwin(f[d+1].getEdge(0))}}else{f.push(un.create(a,l,c),un.create(h,a,c),un.create(h,c,l),un.create(h,l,a));for(let u=0;u<3;u++){const d=(u+1)%3;f[u+1].getEdge(2).setTwin(f[0].getEdge((3-u)%3)),f[u+1].getEdge(0).setTwin(f[d+1].getEdge(1))}}for(let u=0;u<4;u++)this.faces.push(f[u]);for(let u=0,d=t.length;u<d;u++){const g=t[u];if(g!==a&&g!==c&&g!==l&&g!==h){r=this.tolerance;let _=null;for(let p=0;p<4;p++){const m=this.faces[p].distanceToPoint(g.point);m>r&&(r=m,_=this.faces[p])}_!==null&&this.addVertexToFace(g,_)}}return this}reindexFaces(){const t=[];for(let e=0;e<this.faces.length;e++){const n=this.faces[e];n.mark===vr&&t.push(n)}return this.faces=t,this}nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0;const n=this.assigned.first().face;let s=n.outside;do{const r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}computeHorizon(t,e,n,s){this.deleteFaceVertices(n),n.mark=s1;let r;e===null?r=e=n.getEdge(0):r=e.next;do{const o=r.twin,a=o.face;a.mark===vr&&(a.distanceToPoint(t)>this.tolerance?this.computeHorizon(t,o,a,s):s.push(r)),r=r.next}while(r!==e);return this}addAdjoiningFace(t,e){const n=un.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){const o=e[r],a=this.addAdjoiningFace(t,o);n===null?n=a:a.next.setTwin(s),this.newFaces.push(a.face),s=a}return n.next.setTwin(s),this}addVertexToHull(t){const e=[];return this.unassigned.clear(),this.removeVertexFromFace(t,t.face),this.computeHorizon(t.point,null,t.face,e),this.addNewFaces(t,e),this.resolveUnassignedPoints(this.newFaces),this}cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}compute(){let t;for(this.computeInitialHull();(t=this.nextVertexToAdd())!==void 0;)this.addVertexToHull(t);return this.reindexFaces(),this.cleanup(),this}}class un{constructor(){this.normal=new L,this.midpoint=new L,this.area=0,this.constant=0,this.outside=null,this.mark=vr,this.edge=null}static create(t,e,n){const s=new un,r=new Eo(t,s),o=new Eo(e,s),a=new Eo(n,s);return r.next=a.prev=o,o.next=r.prev=a,a.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){const t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return or.set(t.point,e.point,n.point),or.getNormal(this.normal),or.getMidpoint(this.midpoint),this.area=or.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}}class Eo{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}}class a1{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}}class wl{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}}class wa extends ye{constructor(t=[]){super();const e=[],n=[],r=new o1().setFromPoints(t).faces;for(let o=0;o<r.length;o++){const a=r[o];let c=a.edge;do{const l=c.head().point;e.push(l.x,l.y,l.z),n.push(a.normal.x,a.normal.y,a.normal.z),c=c.next}while(c!==a.edge)}this.setAttribute("position",new Qt(e,3)),this.setAttribute("normal",new Qt(n,3))}}function c1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ye;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=Tl(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);const g=Tl(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Tl(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ze(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);a.setComponent(u+f,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function l1(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),c={},l={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let v=0,x=a.length;v<x;v++){const M=a[v],A=i.attributes[M];c[M]=new A.constructor(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized);const w=i.morphAttributes[M];w&&(l[M]||(l[M]=[]),w.forEach((T,P)=>{const B=new T.array.constructor(T.count*T.itemSize);l[M][P]=new T.constructor(B,T.itemSize,T.normalized)}))}const d=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),p=d*_;for(let v=0;v<r;v++){const x=n?n.getX(v):v;let M="";for(let A=0,w=a.length;A<w;A++){const T=a[A],P=i.getAttribute(T),B=P.itemSize;for(let y=0;y<B;y++)M+=`${~~(P[f[y]](x)*_+p)},`}if(M in e)h.push(e[M]);else{for(let A=0,w=a.length;A<w;A++){const T=a[A],P=i.getAttribute(T),B=i.morphAttributes[T],y=P.itemSize,b=c[T],z=l[T];for(let O=0;O<y;O++){const X=f[O],Z=u[O];if(b[Z](o,P[X](x)),B)for(let N=0,tt=B.length;N<tt;N++)z[N][Z](o,B[N][X](x))}}e[M]=o,h.push(o),o++}}const m=i.clone();for(const v in i.attributes){const x=c[v];if(m.setAttribute(v,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),v in l)for(let M=0;M<l[v].length;M++){const A=l[v][M];m.morphAttributes[v][M]=new A.constructor(A.array.slice(0,o*A.itemSize),A.itemSize,A.normalized)}}return m.setIndex(h),m}const wo=new Map,To=new Map;function h1(i){return wo.has(i)||wo.set(i,new Bn({color:i,flatShading:!1,roughness:.96})),wo.get(i)}function yn(i,t,e,n,s,r,o,a,c,l){To.has(i)||To.set(i,t());const h=new ce(To.get(i),h1(e));return h.position.set(n,s,r),h.scale.set(o,a,c),l.add(h),h}const W=(i,t,e,n,s,r,o,a)=>yn("box",()=>new ss,t,e,n,s,r,o,a,i),nt=(i,t,e,n,s,r,o,a)=>yn("rock",()=>new Or(1,2),t,e,n,s,r,o,a,i);function Pe(i,t,e,n,s,r,o,a){const c=yn("fractured-stone",()=>{const l=[[-.85,-.68,-.52],[.45,-.82,-.76],[.9,-.51,.32],[.32,-.75,.9],[-.72,-.71,.7],[-1,.13,.35],[-.74,.72,-.6],[.46,.93,-.53],[.96,.18,-.39],[.76,.57,.61],[-.18,.65,.89]];return new wa(l.map(([h,f,u])=>new L(h,f,u)))},t,e,n,s,r,o,a,i);return c.rotation.y=Math.sin(e*13+s*7)*Math.PI,c}const V=(i,t,e,n,s,r,o,a,c=8)=>yn("c"+[r,o,a,c],()=>new Za(r,o,a,c>=8?Math.max(c,24):c),t,e,n,s,1,1,1,i);function kt(i,t,e,n,s){const r=new L(...n).sub(new L(...e)),o=W(i,t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,r.length(),s);return o.quaternion.setFromUnitVectors(new L(0,1,0),r.normalize()),o}function u1(i,t,e,n,s="#c3653a"){V(i,"#815737",t,e+.68,n,.045,.06,1.36),nt(i,"#f5c970",t,e+1.39,n,.09,.12,.09);const r=W(i,s,t+.32,e+1.12,n,.62,.34,.046);r.rotation.z=-.12,W(i,"#ffe8a5",t+.16,e+1.13,n+.028,.07,.22,.015)}function Ms(i,t,e,n,s){const r=new Gt;r.position.set(t,0,e),r.scale.setScalar(n),r.rotation.y=s*8,i.add(r),V(r,"#74533c",0,.4,0,.14,.19,.8,5);const o=s>.6?["#356a54","#50875e","#78a064"]:s>.27?["#245b4b","#39775a","#569065"]:["#225645","#346d51","#4a855e"];for(let a=0;a<3;a++){const c=1.03-a*.23,l=yn("fir-branches",()=>{const h=[[.02,-.48],[.7,-.46],[.95,-.38],[1,-.29],[.86,-.14],[.62,.12],[.35,.4],[.16,.6],[.015,.74]],f=new Ur(h.map(([d,g])=>new ot(d,g)),32),u=f.attributes.position;for(let d=0;d<u.count;d++){const g=u.getX(d),_=u.getY(d),p=u.getZ(d),m=Math.atan2(p,g),v=Math.cos(7*m+_)*Math.hypot(g,p);u.setXYZ(d,g*(1+.08*v),_-.12*v,p*(1+.08*v))}return f.computeVertexNormals(),f},o[a],0,1.04+a*.53,0,c,1.15-a*.07,c,r);l.rotation.y=a*.42}}function Al(i,t=1,e){const n=new Gt,s="#d6c5a1",r="#a38c69",o="#885c3d",a="#b27b48";if(V(n,r,0,.12,0,.95,1,.24,8),t>=2)for(let c=0;c<8;c++){const l=c*Math.PI/4;W(n,c%2?r:s,.8*Math.sin(l),.32,.8*Math.cos(l),.62,.32,.27).rotation.y=l}if(i==="arrow"){for(const c of[-.46,.46]){for(const l of[-.46,.46]){const h=V(n,o,c,.89,l,.115,.16,1.43,7);h.rotation.z=c*.15}kt(n,a,[c,.47,-.48],[c,1.38,.48],.13)}kt(n,a,[-.5,.49,.48],[.5,1.4,.48],.14);for(let c=-2;c<=2;c++)W(n,c%2?"#ba8853":a,c*.29,1.53,0,.28,.19,1.43);for(const c of[-.64,.64])W(n,o,c,1.8,0,.13,.32,1.44),W(n,"#53755a",c,2,0,.19,.1,1.48);for(const c of t>1?[-.31,.31]:[0]){V(n,"#476b49",c,1.94,0,.17,.26,.55,7),nt(n,"#375941",c,2.31,-.02,.24,.28,.24),nt(n,"#e2b484",c,2.28,.15,.16,.15,.13);const l=[[c+.25,1.85,.17],[c+.26,2.14,.38],[c+.25,2.47,.17]];kt(n,"#d4a863",l[0],l[1],.075),kt(n,"#d4a863",l[1],l[2],.075),kt(n,"#f0dbab",l[0],l[2],.027)}if(t>=3){for(const c of[-.72,.72])V(n,o,c,2.15,-.55,.075,.1,1.38,7);if(e!==1){for(const c of[-1,1]){const l=W(n,e===0?"#386954":"#808454",0,2.86,-.32+c*.32,1.88,.15,.83);l.rotation.x=c*.46}if(e===0){for(const c of[-.82,.82])nt(n,"#70945d",c,2.75,-.22,.5,.43,.6);nt(n,"#89a569",0,3.13,-.53,.88,.34,.61)}}else{W(n,o,0,2.6,-.28,.44,.45,.68),W(n,"#94704e",0,2.92,.12,.25,.23,1.55);for(const c of[-1,1])kt(n,"#cdac73",[0,2.96,.42],[c*.95,2.96,-.07],.15),kt(n,"#554a3f",[c*.95,2.96,-.07],[0,2.96,-.52],.035)}}}if(i==="barracks"){const c="#495962",l=e===1?"#877968":"#ad9e82",h=e===1?"#ac9781":"#cbbda0",f=.99+t*.16;W(n,"#ac916a",0,.245,0,1.64,.12,1.59);for(let g=0;g<4;g++)W(n,g%2?a:o,0,.32,.37+g*.18,.72,.09,.165);for(const g of[-1,1]){const _=g*.77;if(t===1){for(let m=0;m<5;m++){const v=-.64+m*.27,x=1.03+m%2*.09;V(n,m%2?o:a,_,x/2+.12,v,.14,.155,x-.19,7),V(n,"#c09460",_,x+.1,v,0,.14,.18,7)}W(n,o,_-g*.11,.72,-.11,.12,.12,1.47)}else{W(n,l,_,.71,-.12,.29,.95,1.56),W(n,h,_,1.18,-.12,.36,.13,1.6);for(const m of[-.75,-.29,.16])W(n,h,_,1.35,m,.31,.29,.25)}const p=f+(t===3?.47:.1);if(W(n,t===1?o:l,g*.59,(p+.24)/2,.55,.41,p-.24,.56),W(n,t===1?a:h,g*.59,p,.55,.52,.17,.66),t>=2){W(n,c,g*.59,p-.3,.841,.065,.25,.028);for(const m of[-.19,.19])W(n,h,g*.59,p+.15,.55+m,.46,.22,.2)}}if(W(n,t===1?a:c,0,f,.55,1.26,.24,.36),t>=2)for(const g of[-.3,-.15,0,.15,.3])W(n,c,g,f-.17,.56,.042,.32,.05),V(n,c,g,f-.36,.56,.037,0,.09,4);const u=V(n,"#c6a265",0,f+.04,.77,.22,.22,.065,5);u.rotation.x=Math.PI/2;const d=V(n,e===1?"#7e493a":"#426a77",0,f+.04,.81,.166,.166,.04,5);if(d.rotation.x=Math.PI/2,W(n,l,0,.64,-.71,1.47,.79,.3),e===1){W(n,"#645c54",0,.96,-.43,.98,1.33,.69),W(n,"#413d38",0,.87,-.075,.58,.52,.05),W(n,"#e39449",0,.74,-.035,.4,.21,.04),V(n,"#795f51",.22,1.94,-.54,.21,.33,.9,6),V(n,c,.22,2.43,-.54,.29,.26,.15,6),V(n,"#383939",.22,2.51,-.54,.16,.16,.024,6);for(const g of[-.61,.61])kt(n,o,[g*.69,1.39,.56],[g,2.14,.53],.1),W(n,c,g,2.19,.53,.41,.25,.26).rotation.z=-g*.31}else{const g=e===0?5:t===1?2:3;W(n,o,0,1.08,-.61,1.39,.15,.17);for(let _=0;_<g;_++){const p=_-(g-1)/2,m=p*.245,v=e===0?2.64-.13*Math.abs(p):1.59+.13*t,x=m+p*.085;kt(n,a,[m,.36,-.52],[x,v,-.55],.071),V(n,e===0?"#c6d5cb":"#abb7b2",x,v+.12,-.55,0,.091,.29,4)}if(e===0)for(const _ of[-.37,.37]){const p=V(n,"#578b87",_,1.32,-.35,.25,.25,.11,5);p.rotation.x=Math.PI/2}}}if(i==="mage"){V(n,"#80768b",0,.9,0,.47,.82,1.34,7);for(let l=0;l<3;l++){const h=l*Math.PI*2/3,f=Math.cos(h),u=Math.sin(h);kt(n,"#ada0ae",[f*.78,.31,u*.78],[f*.52,1.42,u*.52],.23)}V(n,"#51465f",0,1.58,0,.81,.55,.25,7),V(n,"#c2a261",0,1.73,0,.8,.79,.09,7);const c=yn("astrolabe",()=>new Cs(.7,.068,8,32),"#d6b46d",0,2.28,0,1,1,1,n);if(c.rotation.set(.62,.48,-.34),V(n,"#a878be",0,2.14,0,.39,.035,.59,5),V(n,"#ddbbef",0,2.72,0,.015,.39,.57,5),nt(n,"#efca84",0,1.09,.6,.11,.19,.085),t>=2)for(const l of[-.63,.63])V(n,"#686473",l,.83,.27,.21,.34,1.2,6),V(n,"#b99ccb",l,1.65,.27,0,.24,.54,5);if(t>=3){const l=c.clone();if(l.rotation.set(-.62,-.48,.42),n.add(l),e!==void 0){const h=e===0;for(const f of[-.75,.75])if(V(n,h?"#6facc2":"#8570a7",f,1.92,-.18,.29,.13,1.22,5),h)V(n,"#c2edf0",f,2.93,-.18,0,.29,.85,5);else{nt(n,"#eec786",f,2.78,-.18,.38,.39,.38);const u=c.clone();u.position.set(f,2.78,-.18),u.scale.setScalar(.66),n.add(u)}}}}if(i==="cannon"){const c=e===0,l=e===1,h=[.31,.5,.69][t-1];V(n,"#82745e",0,h/2,0,1.02,1.12,h,8);for(let _=-2;_<=2;_++)W(n,_%2?o:a,_*.34,h,0,.33,.14,1.76-Math.abs(_)*.19);const f=new Gt;f.position.y=h+.07,f.rotation.y=-.72,n.add(f);const u=c?.53:.4,d=l||c?.68:.49;for(const _ of[-1,1]){const p=_*d;kt(f,o,[p,u+.23,.18],[p*.53,.12,-.92],.25);const m=W(f,t===3?"#83513c":a,p,u+.11,0,.22,.48,.92);m.rotation.x=-.12;const v=new Gt;v.position.set(p+_*.13,u,.04),v.rotation.y=Math.PI/2,f.add(v),yn("gun-wheel",()=>new Cs(1,.18,6,16),"#464945",0,0,0,u*.86,u*.86,u*.86,v);for(let x=0;x<3;x++)W(v,a,0,0,0,.09,u*1.6,.11).rotation.z=x*Math.PI/3;V(v,"#76614a",0,0,0,.13,.13,.28,8).rotation.x=Math.PI/2}const g=l?[-.33,.33]:[0];for(const _ of g){const p=new Gt;p.position.set(_,u+(c?.59:.42),-.06),p.rotation.x=c?.88:1.35;const m=c?.61:l?.29:.34+.035*(t-1);p.scale.set(m,c?.72:.83+t*.07,m),f.add(p),yn("gun-casting",()=>new Ur([[0,-.82],[.54,-.79],[.91,-.67],[1,-.46],[.99,-.22],[.9,.1],[.77,.67],[.92,.71],[.95,.89],[.89,.94],[.65,.94],[.63,.5]].map(([v,x])=>new ot(v,x)),20),c?"#524b46":"#414d50",0,0,0,1,1,1,p),V(p,"#171d20",0,.5,0,.64,.64,.02,20),V(p,t===1?"#586265":"#ad804b",0,-.29,0,1.04,1.05,.1,20)}if(t>=2){W(n,o,.36,h+.15,-.66,.82,.15,.55);for(const[_,p,m]of[[.13,0,-.68],[.54,0,-.68],[.35,0,-.4],[.34,.29,-.58]])nt(n,"#353d40",_,h+.35+p,m,.21,.21,.21)}if(t===3)for(const _ of[-1,1]){const p=_*.84;W(n,"#9e8970",p,h+.17,-.3,.29,.38,.98);for(const m of[-.67,.06])W(n,"#c9b795",p,h+.45,m,.35,.26,.28)}}return n}function f1(i,t,e){const n="#859ba2",s="#bdc9c4",r="#31556b",o="#c99d5c";function a(u,d,g,_,p){return yn("hero-"+d,()=>{const m=p.flatMap(([M,A,w,T=0])=>Array.from({length:12},(P,B)=>{const y=B*Math.PI/6;return new L(A*Math.sin(y),M,T+w*Math.cos(y))})),v=new wa(m);v.deleteAttribute("normal");const x=l1(v);return x.computeVertexNormals(),v.dispose(),x},g,_,0,0,1,1,1,u)}a(i,"mantle",r,0,[[.32,.32,.048,-.28],[.4,.38,.07,-.25],[.91,.26,.09,-.12],[.96,.16,.05,-.11]]),a(i,"skirt","#425a65",0,[[.36,.26,.17],[.4,.29,.19],[.64,.19,.14]]),a(i,"cuirass",n,0,[[.53,.19,.14],[.67,.23,.17],[.82,.3,.21,.015],[.9,.28,.17],[.97,.15,.13]]),a(i,"belt","#655042",0,[[.51,.22,.165],[.57,.22,.17]]),nt(i,o,0,.55,.17,.064,.043,.017),a(i,"gorget",s,0,[[.89,.22,.17],[.97,.16,.13]]),a(i,"helm","#94a7aa",0,[[.98,.15,.14],[1.06,.215,.19],[1.23,.235,.205],[1.36,.17,.15],[1.42,.055,.065]]),a(i,"visor-shadow","#303e43",0,[[1.11,.205,.08,.12],[1.23,.22,.095,.13]]),a(i,"brow",s,0,[[1.205,.222,.078,.14],[1.235,.223,.085,.14],[1.27,.194,.065,.13]]),a(i,"bevor",n,0,[[.98,.075,.05,.13],[1.065,.177,.085,.14],[1.15,.214,.075,.14]]),kt(i,s,[0,1.235,.224],[0,1.115,.236],.035),a(i,"plume-socket",o,0,[[1.37,.083,.08],[1.45,.064,.067]]),a(i,"plume","#a23e38",0,[[1.29,.022,.035,-.34],[1.42,.06,.13,-.24],[1.5,.09,.21,-.13],[1.565,.07,.14,-.1],[1.59,.026,.06,-.14]]);for(const[u,d]of[[e,-1],[t,1]]){const g=d*.3;nt(u,"#455664",g,.76,.01,.12,.165,.12),a(u,"pauldron",n,g,[[.79,.147,.144],[.84,.153,.15],[.91,.12,.12],[.945,.05,.06]]),a(u,"bracer",s,d*.345,[[.585,.075,.072,.105],[.71,.098,.09,.055]]),nt(u,"#635348",d*.36,.595,.157,.083,.089,.083)}const c=new Gt;c.position.set(-.38,.63,.23),c.rotation.y=-.22,e.add(c);const l=[[-.31,.013,.013],[-.22,.105,.035],[.02,.224,.06],[.205,.208,.039],[.25,.085,.033]];a(c,"shield-rim",o,0,l);const h=a(c,"shield-field",r,0,l);h.scale.set(.87,.88,.92),h.position.z=.017,a(c,"shield-star",s,0,[[-.115,.003,.006,.084],[.025,.045,.014,.086],[.135,.004,.006,.078]]);const f=new Gt;f.position.set(.37,.59,.17),f.rotation.z=-.24,t.add(f),V(f,"#71523f",0,.02,0,.033,.037,.19,8),nt(f,o,0,-.095,0,.052,.053,.048),kt(f,o,[-.13,.082,0],[0,.128,0],.047),kt(f,o,[0,.128,0],[.13,.082,0],.047),yn("hero-sword",()=>new wa([[-.051,.12,0],[.051,.12,0],[-.052,.27,0],[.052,.27,0],[0,.15,.028],[0,.15,-.028],[0,.835,0]].map(([u,d,g])=>new L(u,d,g))),s,0,0,0,1,1,1,f)}function d1(i,t,e){V(i,"#42628a",0,.54,0,.205,.38,.6,12),V(i,"#93cbce",0,.3,0,.34,.38,.11,12),nt(i,"#526fa0",0,.8,0,.27,.32,.22),nt(i,"#d7beaa",0,1.15,.08,.2,.23,.17),nt(i,"#52769c",0,1.22,-.045,.248,.3,.2);for(const n of[-1,1]){const s=n<0?e:t;nt(s,"#d0ded9",n*.27,.84,-.015,.19,.13,.17),nt(s,"#547b9c",n*.32,.7,.06,.12,.16,.12),nt(s,"#ccae9c",n*.35,.61,.14,.08,.085,.085);const r=nt(i,"#e1e8dc",n*.173,1.09,.12,.068,.22,.066);r.rotation.z=n*.17;const o=nt(i,"#a4ddd9",n*.19,1.42,-.075,.057,.18,.075);o.rotation.z=-n*.55}kt(t,"#61566a",[.37,.17,.16],[.42,1.52,.16],.065);for(const n of[-1,1])kt(t,"#b6cbd0",[.42,1.28,.16],[.42+n*.14,1.53,.16],.052);V(t,"#65c8de",.42,1.51,.16,.125,0,.24,5),V(t,"#cbf6f2",.42,1.71,.16,0,.125,.16,5)}function p1(i,t,e){nt(i,"#554943",0,.71,0,.34,.33,.25),V(i,"#855a41",0,.47,0,.3,.32,.15,10),nt(i,"#a86e4d",0,.73,.07,.3,.26,.2),nt(i,"#d09c76",0,1.1,.06,.25,.23,.2),V(i,"#585b58",0,1.26,0,.18,.28,.21,10),V(i,"#ba925f",0,1.17,0,.28,.28,.07,10);for(const n of[-1,1]){const s=n<0?e:t;nt(s,"#615954",n*.34,.75,0,.17,.19,.18),nt(s,"#a37b57",n*.35,.87,0,.21,.13,.2),nt(s,"#705341",n*.37,.6,.12,.13,.12,.11);const r=nt(i,"#ad5c37",n*.094,.96,.195,.107,.19,.09);r.rotation.z=-n*.19,V(i,"#cf9963",n*.084,.84,.2,.068,.058,.045,8)}kt(t,"#694a37",[.38,.45,.15],[.48,1.26,.2],.1),W(t,"#4b5254",.48,1.26,.2,.56,.3,.3);for(const n of[-1,1])W(t,"#a17552",.48+n*.24,1.26,.2,.1,.32,.32);W(t,"#f5a451",.48,1.26,.36,.095,.18,.025).rotation.z=.48}function ar(i=!0,t="soldier",e=1,n,s="hero"){const r=new Gt,o=new Gt,a=new Gt;if(i&&s==="frost")d1(r,o,a);else if(i&&s==="forge")p1(r,o,a);else if(i)f1(r,o,a);else{W(r,"#39706c",0,.63,0,.6,.55,.4),W(r,"#d5a850",0,.48,.02,.63,.12,.43),nt(r,"#e8bb8b",0,1.06,.03,.36,.36,.3),V(r,"#aabec1",0,1.25,0,.24,.37,.29,8),W(r,"#485c64",0,1.12,.29,.44,.083,.03),W(r,"#d7d8c8",0,1.11,.31,.09,.18,.04),nt(r,"#438183",0,1.49,-.04,.13,.3,.28);for(const u of[-.34,.34])nt(u<0?a:o,"#c0c9bd",u,.82,0,.22,.18,.24);const f=V(a,"#dab46b",-.38,.64,.27,.3,.24,.17,5);if(f.rotation.x=Math.PI/2,W(a,"#416f8b",-.38,.66,.38,.29,.28,.04),W(a,"#eee3a8",-.38,.66,.41,.07,.22,.02),t==="pike"?(kt(o,"#886338",[.38,.15,.17],[.55,1.97,.36],.085),V(o,"#c6d5c8",.55,2.14,.36,0,.13,.38,4)):t==="hammer"?(kt(o,"#91623e",[.38,.45,.15],[.58,1.45,.2],.14),W(o,"#766d67",.58,1.48,.2,.64,.34,.36),W(o,"#bb945d",.58,1.48,.2,.16,.36,.38)):(kt(o,"#dce0cc",[.43,.57,.18],[.58,1.35,.2],.1),W(o,"#d4a344",.45,.71,.18,.3,.09,.11)),e>=2){W(r,"#879a9c",0,.76,.18,.57,.42,.18);for(const u of[-.33,.33])nt(u<0?a:o,"#a9b8ae",u,.9,0,.25,.18,.26);W(r,"#517586",0,.58,-.24,.59,.68,.09)}if(e>=3){const u=n===1?"#a78060":"#c4bc93";W(r,u,0,1.17,.28,.58,.18,.11),nt(r,n===0?"#469394":n===1?"#a65643":"#b38c53",0,1.6,-.08,.16,.28,.36);for(const d of[-.26,.26])W(r,u,d,1.02,.09,.13,.35,.31);n===1&&W(r,"#71544c",0,.66,.25,.64,.52,.16)}}const c=new Gt;function l(f,u,d){const g=Be(f);return g.children[0].position.set(-u,-d,0),g.position.set(u,d,0),g}for(const f of[-.16,.16]){const u=new Gt;i?(nt(u,"#45505a",f*.8,.36,0,.106,.18,.117),nt(u,"#83999c",f*.8,.23,.024,.091,.16,.103),nt(u,"#abb9b6",f*.8,.33,.077,.093,.08,.083),nt(u,"#51473d",f*.8,.095,.058,.1,.085,.16)):(W(u,"#464d4d",f,.22,0,.22,.4,.24),W(u,"#474442",f,.1,.055,.24,.16,.32)),c.add(l(u,f,.43))}const h=l(r,0,.43);c.add(h);for(const[f,u]of[[a,-.34],[o,.34]]){i||nt(f,"#a18d72",u,.62,.15,.12,.14,.13);const d=l(f,u,.82);d.position.y-=.43,h.add(d)}return c}function Rl(i,t,e,n){const[s,r,o]=i.children,[,a,c]=o.children,l=Math.max(0,1-(n-e.lastStep)/.12),h=Math.sin(e.walkDistance*5.4)*l,f=t==="hammer"?.6:.38,u=Math.min(1,(n-e.lastStrike)/f),d=u<1?Math.sin(Math.PI*Math.pow(u,.56)):0;s.rotation.x=.64*h+.15*d,r.rotation.x=-.64*h-.2*d,o.position.y=.43+.044*Math.abs(h),o.position.z=d*(t==="pike"?.22:.09),o.rotation.x=.07*l+.18*d,o.rotation.y=(t==="soldier"?.67:.2)*d,a.rotation.x=.38*h-.32*d,c.rotation.x=-.48*h+d*(t==="hammer"?1.98:t==="pike"?1.49:1.25),c.rotation.z=t==="soldier"?.76*d:0,c.position.z=t==="pike"?.37*d:0}function Cl(i){const t=new Gt;if(i==="bat"){nt(t,"#5e4a69",0,.46,0,.27,.32,.24);for(const s of[-1,1]){const r=nt(t,"#96729c",s*.43,.57,0,.52,.14,.31);r.rotation.z=s*.32,V(t,"#6e517d",s*.13,.82,0,0,.13,.36,3)}return t}const e=i==="stone"||i==="king",n=i==="king"?"#78533c":e?"#92a297":i==="wolf"?"#9e8570":"#84a752";for(const s of[-1,1])nt(t,"#555b46",s*.16,.17,0,.18,.26,.2),nt(t,n,s*.35,.57,0,.18,.28,.18);nt(t,e?n:"#866443",0,.5,0,.38,.45,.3),nt(t,n,0,.99,0,.36,.36,.32);for(const s of[-1,1]){W(t,"#443b30",s*.13,1.02,.267,.083,.082,.042);const r=V(t,n,s*.35,1.05,0,0,.13,.32,3);r.rotation.z=-s*.9}if(i==="orc"&&(nt(t,"#9aa49a",0,1.19,0,.39,.18,.35),W(t,"#899796",-.33,.55,.26,.43,.64,.13)),i==="wolf"&&(nt(t,"#656a68",0,.25,.35,.38,.25,.47),nt(t,"#757b78",0,.4,.65,.24,.22,.27)),i==="king"){for(const s of[-1,1])kt(t,"#674531",[s*.22,1.2,0],[s*.49,1.73,0],.14),nt(t,"#a9a45a",s*.47,1.66,0,.3,.24,.25);nt(t,"#be76b3",0,.63,.25,.14,.24,.08)}return t.scale.setScalar(i==="king"?1.8:e?1.37:i==="orc"?1.12:.83),t}const m1=new Bn({vertexColors:!0,flatShading:!1,roughness:.96,side:ze});function Be(i){i.updateMatrixWorld(!0);const t=[];i.traverse(s=>{if(!(s instanceof ce))return;const r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(s.matrixWorld),r.deleteAttribute("uv");const o=s.material.color,a=new Float32Array(r.getAttribute("position").count*3);for(let c=0;c<a.length;c+=3)o.toArray(a,c);r.setAttribute("color",new Ze(a,3)),t.push(r)});const e=new Gt,n=c1(t);if(n){const s=new ce(n,m1);s.castShadow=!0,s.receiveShadow=!0,e.add(s)}return t.forEach(s=>s.dispose()),e}const tc={indigo:["#84968a","#b7ac93","#d7c7a3","#728f7e","#97a789"],fossil:["#ab9072","#c5a782","#e3ce9e","#95836d","#b19b7c"],lotus:["#859c83","#b4ad88","#e0cfaa","#779a81","#a1ad91"],dragonforge:["#937a69","#af947f","#ceae92","#766f66","#9e897a"],harvest:["#a59d70","#c6b07e","#e2ce9e","#95a26c","#b3ae80"],observatory:["#868395","#aaa0a6","#cfbec1","#747f83","#9c99a3"],spore:["#84956a","#b3a17a","#d5c39d","#788b68","#9ea881"],bell:["#919e9c","#b0b9ac","#d4d6c3","#849391","#abb9ae"],aerie:["#859689","#b5ac8d","#d9ccab","#7d9588","#9fa99a"],amber:["#99885c","#cba673","#e1c18c","#797651","#a59b70"],marsh:["#627e68","#a29775","#c4b48a","#547f73","#849e80"],salt:["#aba488","#ccc4a7","#ede3c7","#829998","#b3b498"],kiln:["#a17458","#c28c68","#e2b38a","#876f58","#bb8569"],orchid:["#869469","#bcb091","#e1cdb0","#71895d","#aca580"],tide:["#748d89","#a6b1a0","#d1cfb3","#678d86","#a0aaa0"],crown:["#818473","#a5a18e","#c9c3a6","#687758","#999a7f"]},g1=i=>tc[i];function hn(i,t,e,n,s){W(i,n,t,.95,e,2.55,1.85,1.9);for(const r of[-1,1]){const o=W(i,s,t,2.22,e+r*.55,3.06,.21,1.43);o.rotation.x=r*.52;for(const a of[-1.22,0,1.22])W(i,"#79634a",t+a,.96,e+r*.96,.12,1.85,.1)}W(i,"#4b4a40",t-.55,.65,e+.97,.65,1.3,.08),W(i,"#e4bd76",t+.64,1.13,e+.98,.49,.51,.09),W(i,"#8a7765",t+.84,2.57,e-.44,.42,1.05,.4)}function jn(i,t,e,n){for(let s=0;s<n;s++)W(i,s%2?"#ae8a60":"#997959",t+s*.36,.29,e,.34,.19,1.18);for(const s of[0,(n-1)*.36])for(const r of[-.47,.47])V(i,"#715b48",t+s,.35,e+r,.08,.1,.92,7)}function ki(i,t,e,n,s){const r=new Gt;i.add(r),r.position.set(t,0,e),r.scale.setScalar(n),V(r,"#766348",0,1,0,.19,.34,2.1,7);for(let o=0;o<6;o++){const a=o*2.4,c=Math.cos(a),l=Math.sin(a);kt(r,"#79664a",[0,1,0],[c,2.3,l],.17),nt(r,s?"#8b809c":"#739569",c*.78,2.39,l*.78,.96,.55,.83);for(let h=0;h<3;h++)nt(r,s?h%2?"#bba1bb":"#a58dad":h%2?"#93a778":"#809a70",c*(1+.18*h),1.94+h*.09,l+.22*h,.25,.54,.29)}}function _1(i,t,e){const n=tc[t];if(!n)return;let s=e;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=Ke[Ke.length-1];for(let c=0;c<175;c++){const l=(r()-.5)*28,h=(r()-.5)*17,f=Kt(l,h);if((l/13.7)**2+(h/8.6)**2>.94||he.some(_=>It(_,f)<1.35))continue;const u=Mn(f);if(It(f,Ee(u.d,u.lane))<1.24)continue;const d=.23+r()*.67,g=V(i,n[c%2+3],l,.014,h,d,d,.018,9);if(g.scale.z=.4+r()*.4,g.rotation.y=r()*6,c%4===0)Pe(i,n[4],l,.12,h,d*.42,d*.38,d*.43);else if(c%3===0)for(let _=0;_<3;_++)V(i,n[3],l+_*.09,.13,h+.06*_,0,.065,.24+r()*.23,4).rotation.z=(_-1)*.22}const a=Nn.length?Nn.map(c=>c.points):[Ke];for(const c of a){const l=c[0],h=c[1],f=Math.atan2(h.x-l.x,h.z-l.z),u=new Gt;u.position.set(l.x,0,l.z),u.rotation.y=f,i.add(u);for(const d of[-1,1]){const g=d*1.06;if(t==="amber"||t==="crown"||t==="kiln")for(let _=0;_<3;_++)Pe(u,n[_%2?0:4],g+d*.28*_,.37+_*.17,-.38*_,.69,.65+_*.26,.81);else V(u,"#856d51",g,.65,0,.1,.15,1.3,7),t==="salt"||t==="tide"?V(u,"#e8d6ad",g,.91,0,.14,.14,.16,8):nt(u,t==="marsh"?"#e2be6f":"#b8a1be",g,1.36,0,.19,.25,.18)}}for(let c=0;c<23;c++){const l=c*2.4,h=12.3*Math.cos(l),f=7.7*Math.sin(l),u=Kt(h,f),d=Mn(u);if(!(It(u,o)<3.45||It(u,Ee(d.d,d.lane))<2.35||he.some(g=>It(g,u)<2.3))&&!i.children.some(g=>Math.hypot(g.position.x-h,g.position.z-f)<1.35&&g.position.y>.45))for(let g=0;g<3;g++){const _=h+.55*Math.cos(g*2.1),p=f+.5*Math.sin(g*2.1),m=.58+r()*.75;t==="amber"||t==="kiln"||t==="tide"||t==="salt"?(Pe(i,t==="amber"?"#a68b68":t==="kiln"?"#a97155":t==="salt"?"#b5afa0":"#839993",_,m*.36,p,.78,m*.85,.68),t==="amber"&&g===0&&V(i,"#e7b958",_,m+.26,p,.045,.22,.72,5)):t==="crown"?Ms(i,_,p,m*.88,g*.21):(V(i,"#817051",_,m*.5,p,.08,.12,m,7),nt(i,t==="marsh"?"#779269":"#85966e",_,m+.32,p,.49,m*.72,.48))}}if(t==="indigo"){hn(i,-1.8,-6.7,"#d1bd98","#5a858a");for(const[c,l]of[[1,-6],[2.4,-6.2],[4,-6]])V(i,"#896e54",c,.44,l,.57,.43,.88,12),V(i,"#4f728a",c,.9,l,.47,.47,.04,16);for(const c of[-4,1.4])W(i,"#80694f",c,1.34,6.4,.16,2.68,.16);kt(i,"#9f8561",[-4,2.57,6.4],[1.4,2.57,6.4],.1),jn(i,-3.8,5.9,13)}else if(t==="fossil"){for(let c=0;c<8;c++){const l=-4+c*.92,h=-6.45+.22*Math.sin(c);Pe(i,"#c3af8a",l,.42,h,.61,.43,.48);for(const f of[-1,1]){const u=1.26+.45*Math.sin(c*.48);kt(i,"#cdb998",[l,.38,h],[l+.11,.9,h+f*.92],.2),kt(i,"#e1cfa8",[l+.11,.9,h+f*.92],[l+.3,u,h+f*.64],.15)}}hn(i,-3,6.6,"#bfaa84","#978468"),jn(i,-5,6,6)}else if(t==="lotus"){for(const[c,l,h]of[[0,-6.35,2.3],[-3,6.5,1.9],[6.8,-5.9,1.35]]){V(i,"#688f8b",c,.035,l,h,h,.06,32).scale.z=.63;for(let f=0;f<8;f++){const u=f*2.4,d=c+Math.sin(u)*h*.73,g=l+Math.cos(u)*h*.42;if(V(i,"#91ac7e",d,.09,g,.3,.3,.035,10),f%3===0)for(let _=0;_<5;_++)nt(i,"#d99f9c",d+.12*Math.sin(_*1.26),.19,g+.12*Math.cos(_*1.26),.12,.15,.1)}}jn(i,-2,-5.6,11);for(const c of[-1.1,1.1])for(const l of[-6.9,-5.5])V(i,"#946f54",c,1.05,l,.12,.14,2,8);V(i,"#547b72",0,2.29,-6.2,.55,2,.9,6),V(i,"#74978a",0,2.99,-6.2,.05,.99,.62,6),ki(i,-5.6,6.3,1.05,!1)}else if(t==="dragonforge"){V(i,"#685e59",0,1.06,-6.5,1.28,1.72,2.12,10),V(i,"#a37b58",0,2.2,-6.5,1.37,1.35,.25,10),V(i,"#db8549",0,2.35,-6.5,1.08,1.08,.08,16);for(const c of[-1,1])kt(i,"#716559",[c*1.35,.2,-6.5],[c*1.7,2.65,-6.5],.44),kt(i,"#a48a69",[c*1.7,2.65,-6.5],[c*.94,3.28,-6.5],.3);W(i,"#4b4541",0,.75,-5.14,1,.98,.15),W(i,"#df8b4e",0,.55,-5.02,.73,.46,.09);for(const c of[-4,-2,0])Pe(i,"#736b61",c,.47,6.6,.94,.74,.76);hn(i,5.8,-6.1,"#9f8d7a","#646965")}if(t==="harvest"){V(i,"#c8b698",-1,1.5,-6.4,.91,1.37,3,12),V(i,"#8b6651",-1,3.45,-6.4,0,1.47,1.04,8),W(i,"#695b47",-1,.66,-5.19,.63,1.28,.12),hn(i,4.6,-6.6,"#c6b991","#927657");for(const[c,l]of[[-3,6.4],[1,6.7],[6,-6.1]]){W(i,"#967f56",c,.09,l,2.75,.16,1.35);for(let h=0;h<18;h++){const f=c+(h%6-2.5)*.43,u=l+(Math.floor(h/6)-1)*.39;V(i,"#aa9656",f,.38,u,.035,.05,.58,5),nt(i,"#d7b865",f,.68,u,.1,.23,.1)}}}else if(t==="observatory"){V(i,"#817c87",.2,.29,-6.25,1.92,2.24,.58,12),V(i,"#b4a6a0",.2,.81,-6.25,1.48,1.7,.49,12),V(i,"#7a747b",.2,1.24,-6.25,.51,.83,.8,8);for(const[c,l]of[[-4,6.3],[4,6.4],[6,-6.1]])V(i,"#888593",c,.24,l,.65,.89,.48,6),V(i,"#aba2ab",c,1.1,l,.18,.46,1.4,5),nt(i,"#b8cdd4",c,1.92,l,.24,.35,.24);hn(i,-4.4,-6.8,"#b0a7a4","#66717e")}else if(t==="spore"){for(const[c,l,h]of[[0,-6.2,3.6],[1.7,-6,2.2],[-1.7,-6.7,1.3],[-4,6.8,2.7],[-2.4,7,1.6],[8,-4.9,2.1]]){const f=h*.49;V(i,"#d5c8a3",c,h*.42,l,.15*h,.12*h,h*.84,9),nt(i,"#e2c99d",c,h*.83,l,f,.19*h,f),nt(i,"#ac5c50",c,h*.94,l,f*1.04,.29*h,f*1.04);for(let u=0;u<5;u++){const d=u*1.256;nt(i,"#e9cc92",c+f*.64*Math.cos(d),h*1.15,l+f*.64*Math.sin(d),f*.115,.055,f*.115)}}jn(i,-2.8,6.2,9),ki(i,6.1,-6.5,.83,!1)}else if(t==="bell"){hn(i,2.75,-6.6,"#b9bbb4","#718089");for(const c of[-1.05,1.05])for(const l of[-7.36,-5.68])W(i,"#9faaa7",c,1.74,l,.48,3.48,.48),W(i,"#d9dfd4",c,3.4,l,.64,.22,.64);W(i,"#806c57",0,3.54,-6.52,2.77,.32,2.24),V(i,"#677783",0,4.17,-6.52,0,2.18,1.36,4).rotation.y=Math.PI/4;for(let c=0;c<6;c++){const l=-4+c*1.43,h=6.75+.3*Math.sin(c);Ms(i,l,h,.88+.31*(c%2),c*.22),Pe(i,"#d8dfd7",l+.48,.15,h,.56,.29,.48)}}else if(t==="aerie"){jn(i,-2.4,-6.2,12),jn(i,-2.4,-7.23,12),hn(i,3.9,-6.17,"#c5b394","#568183");for(const[c,l]of[[-5.5,6.4],[-3.7,6.7],[4,6.8]]){W(i,"#ac865a",c,.46,l,1.05,.91,.85);for(const h of[-.35,.35])W(i,"#71634e",c+h,.49,l,.09,.96,.9)}}if(t==="amber"){for(const c of[-4.8,-3.2])for(const l of[6.2,7.2])kt(i,"#6e5342",[c,0,l],[c*.94,3.25,l],.22);for(const c of[6.2,7.2])kt(i,"#ac855c",[-4.8,.45,c],[-3.15,2.9,c],.17),kt(i,"#ac855c",[-3.2,.45,c],[-4.65,2.9,c],.17);W(i,"#675c4d",-3.8,3.15,6.7,2.5,.32,1.65),V(i,"#8d7354",-3.8,3.61,6.68,.57,.57,.42,16).rotation.x=Math.PI/2,kt(i,"#514f45",[-3.5,3.9,6.7],[.8,1.05,6.7],.055),hn(i,2,-7,"#bba181","#897255");for(let c=0;c<8;c++)Pe(i,c%2?"#90755a":"#a78965",-6+c*.8,.38,-6.6,.82,.48+c%3*.2,.76)}else if(t==="marsh"){jn(i,-5.4,5.9,14),hn(i,-.4,6.5,"#b2a382","#687a66"),ki(i,-7.9,-4.9,1.27,!1),ki(i,5.5,-6.3,.88,!1);for(const[c,l]of[[-7.8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]])for(let h=0;h<4;h++)V(i,"#8ea777",c+Math.cos(h*2.1)*.8,.071,l+Math.sin(h*2.1)*.48,.23,.22,.03,9)}else if(t==="salt"||t==="tide"){const c=t==="salt"?-2.9:2.4,l=t==="salt"?-6.6:6.5,h=V(i,"#6e9e9a",c,.027,l,2.8,2.8,.045,32);h.scale.z=.59;for(let _=0;_<5;_++)W(i,"#a6c3b7",c-1.7+_*.8,.056,l+.7*Math.sin(_*2),.53,.012,.075);jn(i,c-2.4,l+1.13,12);const f=new Gt;f.position.set(c,0,l),i.add(f);const u=V(f,"#87694e",0,.29,0,.83,.55,.43,10);u.scale.x=2,u.scale.z=.63,V(f,"#72583f",0,1.63,0,.055,.085,2.8,7);const d=new Nr;d.moveTo(.08,2.88),d.lineTo(1.37,.85),d.quadraticCurveTo(.69,.74,.08,.85);const g=new $a(d,{depth:.05,bevelEnabled:!1});f.add(new ce(g,new Bn({color:t==="salt"?"#e2c797":"#b77759"}))),hn(i,t==="salt"?2:-4,-6.3,"#d0c3a7",t==="salt"?"#70908b":"#827969")}else if(t==="kiln"){hn(i,-3,-6.3,"#bf9679","#925d48");for(let c=0;c<3;c++)for(let l=0;l<6-c;l++)W(i,l%2?"#c88661":"#af7053",-4+l*.54+c*.22,.15+.25*c,-4.9,.5,.23,.35);for(let c=0;c<7;c++){const l=2.2+c*.56,h=6.5;V(i,"#c89166",l,.4,h,.25,.32,.59,12),V(i,"#9b654d",l,.76,h,.2,.14,.16,12)}}else if(t==="orchid"){ki(i,-5.4,-6.3,1.24,!0),ki(i,4.4,6.4,1.08,!0);const c=1,l=-6.4;V(i,"#aaa594",c,.18,l,1.62,1.8,.36,8);for(const h of[-.9,.9])for(const f of[-.77,.77])V(i,"#926e59",c+h,1.18,l+f,.11,.14,2,8);V(i,"#637b75",c,2.44,l,.52,1.9,.85,6),V(i,"#89a09a",c,3.09,l,.05,.92,.58,6),nt(i,"#cfb87e",c,3.47,l,.14,.22,.14)}else if(t==="crown")for(let c=0;c<7;c++)Ms(i,-6+c*1.15,-6.8+.33*Math.cos(c),.79+.17*(c%3),c*.17)}function v1(i){if(!tc[i]||i==="crown")return;const t=new Gt;if(i==="indigo"){t.position.set(-1.3,2.54,6.4);for(let n=0;n<5;n++){const s=W(t,n%2?"#739599":"#496e87",-2+n,0,0,.76,1.29,.07);s.geometry=s.geometry.clone().translate(0,-.5,0)}return{model:t,update(n){t.children.forEach((s,r)=>s.rotation.x=.16*Math.sin(n*1.6+r*.8))}}}if(i==="fossil"){for(let n=0;n<3;n++){const s=new Gt;t.add(s);for(const r of[-1,1])kt(s,"#736354",[0,0,0],[r*.51,.14,-.13],.095)}return{model:t,update(n){t.children.forEach((s,r)=>{const o=n*.33+r*2.1;s.position.set(1+2.3*Math.cos(o),3.15+.26*Math.sin(2*o),-6+.92*Math.sin(o)),s.rotation.y=-o})}}}if(i==="lotus")return t.position.set(-2.7,.13,6.5),V(t,"#997653",0,.13,0,.67,.5,.3,10).scale.set(1.75,1,.52),kt(t,"#866b4c",[-.5,.4,-.5],[.65,.48,.5],.08),{model:t,update(s){t.rotation.y=.3+.1*Math.sin(s*.4),t.rotation.z=.035*Math.sin(s)}};if(i==="dragonforge"){for(let n=0;n<15;n++)nt(t,n%2?"#e3ab68":"#e08a51",0,0,0,.08,.1,.08);return{model:t,update(n){t.children.forEach((s,r)=>{const o=(n*.33+r/15)%1,a=r*2.4+o;s.position.set(Math.cos(a)*(.64+o*.45),2.38+o*2.4,-6.5+Math.sin(a)*.63),s.scale.setScalar(.1*Math.sin(o*Math.PI))})}}}if(i==="harvest"){t.position.set(-1,2.7,-5.36);for(let n=0;n<4;n++){const s=new Gt;t.add(s),s.rotation.z=n*Math.PI/2,W(s,"#795a40",0,.95,0,.1,1.98,.13),W(s,"#e3d6aa",.23,1.31,.015,.42,1.26,.07);for(let r=0;r<3;r++)W(s,"#af9168",.23,.86+r*.4,.07,.47,.045,.04)}return{model:t,update(n){t.rotation.z=n*.38}}}if(i==="observatory"){t.position.set(.2,2.67,-6.25);for(let n=0;n<3;n++){const s=new ce(new Cs(1.18+n*.11,.065,6,40),new Bn({color:n===1?"#718d88":"#ba985e"}));s.rotation.set(n*.72,.35+n*.8,.4),t.add(s)}return nt(t,"#95b9c7",0,0,0,.45,.45,.45),{model:t,update(n){t.rotation.y=n*.23}}}if(i==="bell")return t.position.set(0,3.35,-6.52),V(t,"#8d7955",0,-.61,0,.32,.57,.95,16),V(t,"#c2a36b",0,-1.11,0,.56,.76,.19,16),nt(t,"#695d48",0,-1.31,0,.15,.19,.15),{model:t,update(n){t.rotation.z=.31*Math.sin(n*1.8)}};if(i==="aerie"){const n=nt(t,"#c6875e",0,2.95,0,1.28,1.55,1.28);n.rotation.y=.4,V(t,"#e3c18b",0,2.8,0,1.27,1.23,.32,24),W(t,"#937654",0,.77,0,.91,.59,.76);for(const s of[-.4,.4])for(const r of[-.31,.31])kt(t,"#816e52",[s,1,r],[2*s,2.12,2*r],.045);return{model:t,update(s){t.position.set(-.56,1+.19*Math.sin(s),-6.6),t.rotation.z=.045*Math.sin(.8*s)}}}if(i==="spore"){for(let n=0;n<12;n++)nt(t,"#ead297",0,0,0,.06,.085,.06);return{model:t,update(n){t.children.forEach((s,r)=>{const o=(n*.17+r/12)%1;s.position.set(Math.sin(r*2.4+n*.5)*1.7,1+2.7*o,-6.1+Math.cos(r*2.4+n*.4)),s.scale.setScalar(.06*Math.sin(o*Math.PI))})}}}if(i==="amber")return V(t,"#846345",0,0,0,.32,.23,.43,9),V(t,"#5f6258",0,.13,0,.34,.34,.08,9),kt(t,"#74634f",[-.23,.22,0],[0,.66,0],.045),kt(t,"#74634f",[.23,.22,0],[0,.66,0],.045),{model:t,update(n){t.position.set(-3.77,1.12+.63*Math.sin(n*.6),6.72)}};const e=i==="salt"?3:10;for(let n=0;n<e;n++){const s=new Gt;if(t.add(s),i==="salt")for(const r of[-1,1])kt(s,"#f2ead7",[0,0,0],[r*.36,.14,-.08],.085);else if(i==="tide")W(s,"#cfdfc5",0,0,0,.48,.014,.05);else{const r=i==="marsh"?"#f7d974":i==="kiln"?"#ad9986":"#dbc0d2",o=i==="kiln"?.21:i==="marsh"?.062:.09;nt(s,r,0,0,0,o,o*(i==="orchid"?.35:1),o)}}return{model:t,update(n){t.children.forEach((s,r)=>{const o=n*.65+r*2.4,a=(n*.19+r*.113)%1;i==="salt"?(s.position.set(-2.7+2.5*Math.cos(o),3+.25*Math.sin(2*o),-6.4+1.1*Math.sin(o)),s.rotation.y=-o,s.rotation.z=.12*Math.sin(o*4)):i==="marsh"?(s.position.set(-6+.8*r+.38*Math.sin(o),.65+.29*Math.cos(o*1.3),6.2+.63*Math.cos(o)),s.scale.setScalar(.7+.3*Math.sin(o*1.7))):i==="kiln"?(s.position.set(1+a*.8,2.4+a*2.1,-6+.15*Math.sin(o)),s.scale.setScalar(Math.sin(a*Math.PI)*(1+a))):i==="orchid"?(s.position.set(-5.4+1.6*Math.sin(r*3)+a,2.8*(1-a),-6.3+.8*Math.cos(o)),s.rotation.z=o,s.scale.setScalar(Math.sin(a*Math.PI))):(s.position.set(2.4+1.9*Math.sin(r*2.8),.067,5.5+a*1.9),s.scale.x=Math.sin(a*Math.PI))})}}}const Me=Ct.id,mi=g1(Me),cr=mi?mi.slice(0,3):Me==="mill"?["#a49c5c","#cda65f","#e4c383"]:Me==="stones"?["#8e8686","#c7b6a1","#d8cbbb"]:Me==="beacon"?["#8c9290","#b7aea2","#c9bfb2"]:["#9da06a","#d4b983","#e4c996"],x1=mi?[mi[0],mi[4],mi[0],mi[3]]:Me==="beacon"?["#626e7f","#788392","#556472","#89949d"]:Me==="stones"?["#948982","#a99b90","#998d88","#b9ab9d"]:["#a08b67","#877961","#b19b72","#998964"],Ta=Me==="beacon"?2.9:Me==="mill"?.96:1.48;function M1(){const i=Me==="outpost"?13.4:15,t=Me==="outpost"?0:Ct.seed%360*Math.PI/180;return Array.from({length:72},(e,n)=>{const s=n*Math.PI/36,r=Math.cos(s),o=Math.sin(s),a=i/(r**8+o**8)**(1/8),c=.32*Math.sin(9*s+.4+t)+.18*Math.cos(17*s-t);return Kt(r*(a+c),o*(a+c))})}function Pl(i,t,e,n,s=0){const r=new Gt;i.add(r),r.position.set(t,0,e),r.rotation.y=s,r.scale.setScalar(n);for(const o of[-1,1]){W(r,"#a89b94",o*1.04,.13,0,.76,.26,.91);for(let a=0;a<3;a++)W(r,a%2?"#d4cbb5":"#c4bead",o*1.04,.48+a*.5,0,.51,.49,.68);W(r,"#d8cdb2",o*1.04,1.7,0,.72,.18,.83)}for(let o=0;o<9;o++){const a=Math.PI*(o+.5)/9,c=W(r,o===4?"#dfcba1":"#cbc2b3",1.07*Math.cos(a),1.75+1.07*Math.sin(a),0,.48,.46,.71);c.rotation.z=a-Math.PI/2}}function y1(i,t,e,n,s){const r=new Gt;i.add(r),r.position.set(t,0,e),r.rotation.y=t*.6;const o=7,a=[],c=[],l=(h,f)=>{const u=2*Math.PI*f/o,d=[1,.67,.39,0][h],g=n*d*(1+.14*Math.cos(3*u+t));return[Math.cos(u)*g+h*n*.065,h===0?-.08:h===1?s*.34:h===2?s*(.56+.12*Math.sin(3*u)):s,Math.sin(u)*g*.73]};for(let h=0;h<3;h++)for(let f=0;f<o;f++){const u=l(h,f),d=l(h,f+1),g=l(h+1,f+1),_=l(h+1,f),p=new qt(h===2?["#edf2ea","#e1e9e8","#d6e2e1"][f%3]:["#76818a","#889198","#74828d","#99a4aa"][f%4]);for(const m of[u,_,g,u,g,d])a.push(...m),c.push(p.r,p.g,p.b)}for(let h=0;h<a.length;h+=18){const f=new ye;f.setAttribute("position",new Qt(a.slice(h,h+18),3)),f.computeVertexNormals(),r.add(new ce(f,new Bn({color:new qt(c[h],c[h+1],c[h+2])})))}}function S1(i,t,e,n){V(i,"#866542",t,.48*n,e,.09*n,.16*n,1.04*n,6);for(const[s,r,o,a]of[[0,1.25,0,.85],[-.35,1.13,.13,.55],[.23,1.53,-.1,.6]])nt(i,a>.7?"#9eb354":"#b4bd59",t+s*n,r*n,e+o*n,a*n,a*n*.83,a*n*.9);for(let s=0;s<4;s++){const r=s*1.58;nt(i,"#c77443",t+Math.sin(r)*.56*n,1.12*n,e+Math.cos(r)*.55*n,.12*n,.13*n,.12*n)}}function b1(i,t,e,n,s){W(i,"#92774a",t,.025,e,n,.05,s);const r=Math.max(2,Math.floor(n/.36));for(let o=0;o<r;o++){const a=t-n/2+(o+.5)*n/r;W(i,"#c39847",a,.096,e,.19,.14,s*.96);for(let c=0;c<Math.floor(s/.34);c++){const l=e-s*.46+c*.34,h=nt(i,(o+c)%3?"#dfb757":"#edcc78",a,.24,l,.13,.24,.18);h.rotation.z=.17}}}function Ll(i,t,e,n){const s=new Gt;s.position.set(t,0,e),s.scale.setScalar(n),i.add(s),W(s,"#e3c998",0,.76,0,1.9,1.52,1.48);for(const r of[-1,1]){const o=W(s,"#b16440",0,1.78,r*.45,2.36,.17,1.18);o.rotation.x=r*.55,W(s,"#89623f",r*.83,.74,.77,.15,1.5,.14)}W(s,"#755838",0,.52,.76,.64,1.05,.08),kt(s,"#b79c69",[-.27,.12,.82],[.27,.92,.82],.09),W(s,"#887a68",.58,2.15,-.25,.25,.74,.29)}function E1(i){if(_1(i,Me,Ct.seed),Me==="salt"){for(const[t,e]of[[-5,6.4],[4,-5.6],[5,6.3]]){W(i,"#998a68",t,.12,e,2.8,.23,1.5);for(const n of[-.85,0,.82])V(i,"#eee6ce",t+n,.62,e,0,.65,.94,5)}for(let t=0;t<7;t++)W(i,"#957957",-3+t*.45,.2,-7,.41,.32,1.45)}else if(Me==="kiln")for(const[t,e]of[[-4,6.5],[1,-6],[6,-5.8]])V(i,"#9f674e",t,.75,e,.86,1.15,1.5,12),V(i,"#b37c57",t,1.72,e,.42,.86,.48,12),V(i,"#865843",t,2.15,e,.42,.44,.46,10),W(i,"#493f36",t,.45,e+.97,.68,.8,.1),W(i,"#e0954a",t,.29,e+1.04,.46,.34,.05);else if(Me==="orchid")for(const[t,e]of[[-7,6],[-2,-6.6],[7,3]]){for(const n of[-1,1])W(i,"#957956",t+n,1,e,.18,2,.22);W(i,"#ac916a",t,2,e,2.5,.18,.52);for(let n=0;n<7;n++)nt(i,"#6e8d65",t-1+n*.34,2.12,e,.32,.19,.42),nt(i,n%2?"#a58daa":"#b8a0c0",t-1+n*.34,1.86,e+.2,.18,.27+n%3*.12,.18)}else if(Me==="tide")for(const[t,e]of[[0,-6.1]])V(i,"#e1d2ad",t,1.4,e,.64,1.04,2.8,10),V(i,"#a55e4e",t,1.45,e,.84,.91,.45,10),V(i,"#575b53",t,2.84,e,.83,.82,.22,10),V(i,"#ebc474",t,3.25,e,.49,.49,.68,8),V(i,"#885e51",t,3.79,e,0,.76,.48,8);else if(Me==="crown")for(const[t,e]of[[-4,6.8],[1,-6.6],[5,6.2]]){W(i,"#a9a28a",t,1,e,3.2,2,.68);for(const n of[-1.65,1.65])V(i,"#969480",t+n,1.18,e,.58,.72,2.36,8),V(i,"#626f76",t+n,2.8,e,0,.83,1.03,8);for(let n=-1;n<=1;n++)W(i,"#bbb296",t+n,2.18,e,.46,.4,.7)}else if(Me==="amber"){for(const[t,e]of[[-8,-5.6],[-3,-7],[1,-6.5],[5,-5.6],[-8,5.6]])for(let n=0;n<4;n++){const s=.7+n%3*.47,r=V(i,n%2?"#d69745":"#f0b954",t+n*.38,s*.5,e+Math.sin(n),.14,.35,s,5);r.rotation.z=(n-1)*.13}for(const t of[6.45,7.05])W(i,"#675d50",0,.17,t,8,.12,.09);for(let t=-4;t<=4;t+=.6)W(i,"#947957",t,.08,6.75,.19,.12,1);W(i,"#77614b",1,.62,6.75,1.45,.7,.87);for(const t of[.5,1.5])for(const e of[6.39,7.11])V(i,"#463f39",t,.27,e,.21,.21,.14,8).rotation.x=Math.PI/2}else if(Me==="marsh")for(const[t,e]of[[-8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]]){const n=V(i,"#588f89",t,.025,e,1.5,1.55,.05,24);n.scale.z=.63;for(let s=0;s<8;s++){const r=s*2.4,o=t+1.35*Math.cos(r),a=e+.8*Math.sin(r);V(i,"#677f4b",o,.38,a,.035,.055,.76,5),nt(i,"#92674c",o,.79,a,.075,.18,.075)}W(i,"#75654c",t+1.4,.76,e,.11,1.52,.11),W(i,"#e7c878",t+1.4,1.5,e,.28,.38,.28),V(i,"#455e56",t+1.4,1.77,e,0,.32,.21,4)}else if(Me==="mill"){for(const[t,e,n,s]of[[-4.5,-4.7,4.3,1.9],[-1,-5.7,2,1.5],[3.8,6.1,3.4,1.7],[.4,6.8,1.9,1.2],[5.3,2.5,1.55,2]])b1(i,t,e,n,s);for(const[t,e,n]of[[-6,-5.8,.9],[-3,-6.7,.89],[-.4,-7,.86],[6.9,4.6,1],[8.6,4.5,.9],[-10.9,3.6,1],[-11.5,1.5,.86],[1.5,7.3,.85]])S1(i,t,e,n);Ll(i,12.3,-6.4,1.18),Ll(i,-2.8,-5.95,.88),V(i,"#c3ac75",13.2,1.05,-4.7,.66,.72,2.1,10),V(i,"#a16d49",13.2,2.38,-4.7,0,.85,.65,10);for(const t of[10.8,11.45,12.1])W(i,"#ad8858",t,.29,-6.1,.55,.58,.58)}else if(Me==="stones"){for(const t of[-5.7,-3.38,-1.06])Pl(i,t,-7.05,1.08);Pl(i,-11.9,-1,.94,-1.22);for(const[t,e,n]of[[-9,3.3,1.9],[-9,5.2,2.5],[-6.7,5.2,1.3],[-4.4,5.2,.75],[4.7,6.2,1.8],[6.5,6.2,1.2],[7.35,6.2,.54],[8.8,-5.7,2.3]]){W(i,"#a99c94",t,.16,e,.88,.32,.88),V(i,"#c4beb5",t,n/2+.27,e,.29,.4,n,8),W(i,"#ded1b5",t,n+.34,e,.83,.19,.83);const s=Math.ceil(n*6);for(let r=0;r<s;r++){const o=r/s,a=t+o*3,c=.39-o*.1,l=nt(i,r%3?"#627849":"#87955b",t+Math.cos(a)*c,.32+o*n,e+Math.sin(a)*c,.2,.14,.16);l.rotation.z=Math.sin(r)*.6}nt(i,"#87935f",t+.24,.08,e+.41,.52,.1,.27)}for(let t=0;t<3;t++)W(i,t%2?"#b6aba4":"#cac2b0",-6.4,.08+t*.13,5.95+t*.28,5.5-t*.38,.16,.71);for(const[t,e]of[[-9.8,-4.7],[8.4,4.2],[4,6.7],[-7.5,6.3]])V(i,"#747057",t,.38,e,.14,.18,.75,5),nt(i,"#627963",t,1.3,e,.46,1.25,.47)}else if(Me==="beacon"){for(const[t,e,n,s]of[[-9.9,-4.2,2.25,3.8],[-8.1,-5.7,2.65,5],[-5.9,-6.9,2.15,3.7],[-2.9,-6.9,1.7,4.1],[.1,-7.1,1.6,2.9],[2.9,-6.9,1.8,3.1],[-10,3.1,2,2.8],[-8.4,4.9,1.6,2.1],[6,5.1,1.75,1.6],[8,4.5,1.45,1.35]])y1(i,t,e,n,s);for(const[t,e]of[[-12,-2.2],[-12,.3],[10.2,-6.1],[13.3,-1.6]])V(i,"#626c76",t,.6,e,.6,.79,1.2,6),V(i,"#82858a",t,1.29,e,.8,.65,.26,6),nt(i,"#e18a44",t,1.75,e,.35,.6,.35),nt(i,"#ffca68",t+.07,1.66,e+.13,.2,.34,.18);for(const[t,e]of[[10,-4.8],[11,-4.8],[12,-4.8],[12.35,-3.7],[12.55,-2.6]])W(i,"#686d75",t,.56,e,1.05,1.12,.62),W(i,"#b9c6cb",t,1.18,e,1.13,.15,.7);for(const[t,e,n]of[[-8.1,2.8,.82],[-7.8,3.4,.62],[1.5,-6.5,.8],[2.3,-6.2,.6],[5.8,4,.95],[6.5,3.9,.7]])for(let s=0;s<4;s++){const r=s*2.4,o=t+Math.cos(r)*.27*n,a=e+Math.sin(r)*.27*n,c=(.24+.045*s)*n;nt(i,s%2?"#566e65":"#647d73",o,c*.54,a,.37*n,c,.32*n),nt(i,"#d8e3df",o-.04*n,c*1.21,a,.26*n,c*.4,.23*n)}}}function w1(i){for(let t=.46;t<Wl;t+=.88){const e=Ee(t),n=Ee(t+.15),s=Math.atan2(n.x-e.x,n.z-e.z);for(const r of[-1,1]){const o=W(i,Math.floor(t)%3?"#c7bcb1":"#d5cabb",e.x+r*.31*Math.cos(s),.069,e.z-r*.31*Math.sin(s),.58,.035,.76);o.rotation.y=s}}}const xr={arrow:{color:"#ffe8a1",force:.5},mage:{color:"#ddb0ff",force:.72},cannon:{color:"#ffbd69",force:1.18},melee:{color:"#fff0bb",force:.61},claw:{color:"#e8a787",force:.55},shield:{color:"#a4efff",force:.94},blast:{color:"#ffae69",force:1.35}},T1={arrow:["#d5ac65","#a8d98c","#ffdc72","#9ae7a0","#ffe5a0"],mage:["#bc89dc","#a9a4ff","#eca8fa","#9debff","#ffe5a1"],cannon:["#6e6356","#df9d58","#ff9952","#ffb14e","#f8d586"],melee:["#fff0bb","#c0dcde","#e9c881","#a4ebe5","#f3aa75"]};function Aa(i,t,e){return i!=="arrow"&&i!=="mage"&&i!=="cannon"&&i!=="melee"?xr[i].color:T1[i][e===void 0?t-1:3+e]}const Il=.19,us=.21,Ne=.85,A1=i=>i==="bat"?1.05+.6*Ne:i==="king"?2*Ne:i==="stone"?1.25*Ne:.75*Ne;class R1{constructor(t,e){this.canvas=document.createElement("canvas"),this.ctx=this.canvas.getContext("2d"),this.hits=[],this.swings=[],this.recent=new Map,this.clock=0,this.serial=0,this.stop=0,this.lastStop=-1,this.shake=0,this.shakeAge=1,this.width=1,this.screenHeight=1,this.ratio=1,this.labelScale=1,this.projected=new L,this.camera=e,this.canvas.className="combat-layer",this.canvas.setAttribute("aria-hidden","true"),t.append(this.canvas)}resize(t,e,n){this.width=t,this.screenHeight=e,this.ratio=n,this.labelScale=tn.clamp(Math.min(t,e)/480,.8,1.15),this.canvas.width=Math.round(t*n),this.canvas.height=Math.round(e*n)}reset(){this.hits.length=this.swings.length=0,this.recent.clear(),this.stop=this.shake=0,this.lastStop=-1,this.clock=0,this.shakeAge=1}attack(t){this.swings.length>=96&&this.swings.shift(),this.swings.push({...t,age:0})}impact(t){const e=xr[t.kind].force,n=t.p.x-t.source.x,s=t.p.z-t.source.z,r=Math.hypot(n,s),o=this.serial++,a={...t,force:e,age:0,dx:r>.01?n/r:-Math.sin(t.facing),dz:r>.01?s/r:-Math.cos(t.facing),lane:(o%5-2)*5,seed:o};this.hits.length>=160&&this.hits.shift(),this.hits.push(a),this.recent.set(t.id,a);const c=.015+e*.033;(this.clock-this.lastStop>.21||this.clock===this.lastStop)&&(this.stop=Math.max(this.stop,c),this.lastStop=this.clock);const l=e*e*1.5;(this.shakeAge>.12||l>=this.shake)&&(this.shake=l,this.shakeAge=0)}get holding(){return this.stop>0}advance(t){const e=Math.min(t,this.stop);this.stop-=e,this.clock+=t,this.shakeAge+=t;for(const n of this.hits)n.age+=t;for(const n of this.swings)n.age+=t;this.hits=this.hits.filter(n=>n.age<.91),this.swings=this.swings.filter(n=>n.age<Il);for(const[n,s]of this.recent)s.age>.31&&this.recent.delete(n);return t-e}contact(t){return this.recent.get(t)}deathPoses(){return this.recent.values()}pose(t,e){if(t.scale.setScalar(Ne),t.rotation.z=0,!e)return;const n=e.age,s=e.force,r=e.type==="king"?.54:e.type==="stone"?.74:1,o=n<.068?.27+.73*Math.sin(n/.068*Math.PI/2):Math.cos((n-.068)*21)*Math.exp(-(n-.068)*17),a=o*.28*s*r;t.position.x+=e.dx*a,t.position.z+=e.dz*a;const c=n<.045?1:Math.cos((n-.045)*29)*Math.exp(-(n-.045)*17),l=1-.31*s*r*c,h=1/Math.sqrt(l);t.scale.set(h,l,h).multiplyScalar(Ne),t.rotation.z=-.14*s*o*(e.dx*Math.cos(e.facing)-e.dz*Math.sin(e.facing)),e.lethal&&t.scale.multiplyScalar(Math.max(.001,1-Math.max(0,n-.075)/.14))}shakeCamera(){var s;if(this.shakeAge>=.12){(s=this.camera.view)!=null&&s.enabled&&this.camera.clearViewOffset();return}const e=this.shake*(1-this.shakeAge/.12)**2,n=this.shakeAge;this.camera.setViewOffset(this.width,this.screenHeight,Math.cos(n*130)*e,Math.sin(n*154+.7)*e*.68,this.width,this.screenHeight)}pixel(t,e){const n=this.projected.set(t.x,e,t.z).project(this.camera);return{x:(n.x+1)*this.width*.5,y:(1-n.y)*this.screenHeight*.5}}draw(t){const e=this.ctx;e.setTransform(this.ratio,0,0,this.ratio,0,0),e.clearRect(0,0,this.width,this.screenHeight);for(const n of t){if(!["heal","shield","burst","blast"].includes(n.type))continue;const s=n.age/Ia,r=this.pixel(n.p,.18);e.save(),e.translate(r.x,r.y),e.scale(this.labelScale,this.labelScale),e.globalAlpha=Math.sin(Math.PI*Math.min(1,s))*.85;for(let o=0;o<6;o++){const a=o*Math.PI/3+n.p.x,c=5+14*s,l=Math.cos(a)*c,h=Math.sin(a)*c*.5;if(n.type==="heal"){e.fillStyle=o%2?"#a6ecab":"#e3ffd7";const f=h-(9+o%3*4)*s;e.fillRect(l-3,f-1,6,2),e.fillRect(l-1,f-3,2,6)}else n.type==="shield"?(e.strokeStyle="#c1f4ff",e.beginPath(),e.moveTo(l-3,h-6),e.lineTo(l-2,h-1),e.lineTo(l,h+1),e.lineTo(l+2,h-1),e.lineTo(l+3,h-6),e.closePath(),e.stroke()):(e.fillStyle="rgba(99,83,65,.45)",e.beginPath(),e.arc(l,h-9*s,2+4*s,0,Math.PI*2),e.fill(),e.fillStyle=o%2?"#ffbb60":"#fff0af",e.fillRect(1.4*l,h-14*Math.sin(Math.PI*s),2.5,2.5))}e.restore()}for(const n of this.swings){const s=n.age/Il,r=n.kind==="melee"||n.kind==="claw"||n.kind==="shield",o=this.pixel(n.source,n.height*(r?Ne:1)),a=this.pixel(n.target,.7*Ne),c=Math.atan2(a.y-o.y,a.x-o.x);e.save(),e.translate(o.x,o.y),e.rotate(c),e.globalAlpha=1-s;const l=n.level??1,h=l>1?Aa(n.kind,l,n.branch):xr[n.kind].color;if(e.strokeStyle=e.fillStyle=h,r)e.lineWidth=3*(1-s)+1,e.beginPath(),n.kind==="melee"&&n.branch===0?(e.moveTo(-3,0),e.lineTo(15+7*s,0)):(e.arc(0,0,6+s*11,-1.25+s,1+s),l>=2&&(e.moveTo(0,-5),e.arc(0,0,5+s*6,-Math.PI/2,.9+s))),e.stroke();else if(n.kind==="mage")e.lineWidth=2,e.beginPath(),e.arc(0,0,3+9*s,0,2*Math.PI),e.stroke();else{const f=(n.kind==="arrow"?9:18)*(1-s);e.beginPath(),e.moveTo(-2,-3),e.lineTo(f,0),e.lineTo(-2,3),e.fill()}e.restore()}for(const n of this.hits){const s=this.pixel(n.p,A1(n.type)),r=n.age,o=(n.level??1)>1?Aa(n.kind,n.level??1,n.branch):xr[n.kind].color;if(r<us){e.save(),e.translate(s.x,s.y),e.globalAlpha=1-r/us,e.fillStyle=o;const f=n.level??1;if(f>=2){const d=(4+13*r/us)*this.labelScale;if(e.strokeStyle=o,e.lineWidth=f>=3?2:1,e.beginPath(),n.kind==="mage"){const g=n.branch===0?6:4;for(let _=0;_<=g;_++){const p=_*2*Math.PI/g+r*4;_===0?e.moveTo(d*Math.cos(p),d*Math.sin(p)):e.lineTo(d*Math.cos(p),d*Math.sin(p))}}else n.kind==="arrow"||n.kind==="melee"?(e.moveTo(-d,-d*.7),e.lineTo(d,d*.7),f>=3&&(e.moveTo(d,-d*.7),e.lineTo(-d,d*.7))):(e.ellipse(0,0,d*1.25,d*.55,0,0,Math.PI*2),f>=3&&(e.moveTo(d*.7,0),e.ellipse(0,0,d*.7,d*.3,0,0,Math.PI*2)));e.stroke()}const u=(n.force>=1?9:6)+f-1;for(let d=0;d<u;d++){const g=d*Math.PI*2/u+n.seed*.87,_=2+r/us*12*n.force,p=_+(1-r/us)*(6+d%3*3)*n.force;e.save(),e.rotate(g),e.beginPath(),e.moveTo(_,-1.8),e.lineTo(p,0),e.lineTo(_,1.8),e.fill(),e.restore()}e.restore()}const a=Math.max(0,(r-.1)/.81),c=1-(1-a)**3,l=r<.045?.75+.4*r/.045:r<.1?1.15-.15*(r-.045)/.055:1;e.save(),e.translate(s.x,s.y),e.scale(this.labelScale,this.labelScale),e.translate(n.lane*(.45+c),-4-18*c),e.scale(l,l),e.globalAlpha=Math.min(1,Math.max(0,(.91-r)/.24)),e.font="bold "+(n.force>=1?14:12)+"px Georgia,serif",e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=2,e.strokeStyle="#392c29",e.fillStyle=o;const h=String(Math.round(n.amount));e.strokeText(h,0,0),e.fillText(h,0,0),e.restore()}}}const C1={outpost:["#91a76b","#949e88","#d6bd78","fir","ridge","fir","orchard","fir","ridge"],mill:["#aaa56f","#9b9981","#dbbe70","crop","orchard","fir","crop","terrace","orchard"],stones:["#a6a395","#948d89","#bcba98","ruin","ridge","ruin","terrace","ruin","orchard"],beacon:["#999f97","#737f86","#ccd0c2","ridge","fir","ruin","ridge","terrace","fir"],amber:["#b79c70","#907957","#e9ad49","ridge","crystals","ridge","crystals","terrace","crystals"],marsh:["#769986","#738c79","#b9bb79","pool","orchard","pool","terrace","pool","orchard"],salt:["#c4bc9f","#a5aa9e","#eee5cb","crystals","pool","ridge","terrace","crystals","pool"],kiln:["#b78363","#9c6954","#dba579","kiln","ridge","kiln","terrace","kiln","ridge"],orchid:["#99a57b","#918e81","#bb96be","orchard","ruin","orchard","pool","orchard","terrace"],tide:["#819f97","#798e8e","#c5d8c4","ridge","pool","ruin","pool","terrace","ridge"],crown:["#929980","#848779","#b8aa87","ruin","fir","ruin","ridge","terrace","fir"],harvest:["#b5a674","#a19774","#e2be64","crop","orchard","crop","terrace","crop","orchard"],observatory:["#8b889b","#837f91","#adc9d4","ruin","crystals","ridge","crystals","terrace","ruin"],spore:["#8a9d7b","#7c8873","#b76b59","caps","ridge","caps","orchard","caps","terrace"],bell:["#b3c0bc","#8d989d","#e1e6df","fir","ruin","ridge","terrace","fir","ruin"],aerie:["#9ca88d","#90958a","#6b989b","ridge","cloth","fir","terrace","cloth","ridge"],indigo:["#90a490","#879587","#617f9c","cloth","pool","orchard","terrace","cloth","pool"],fossil:["#bda27e","#a08a73","#e5cda1","ridge","bones","ridge","bones","terrace","bones"],lotus:["#8da891","#829889","#dca7a0","orchard","pool","ruin","pool","terrace","pool"],dragonforge:["#998675","#746962","#dc8956","ridge","kiln","crystals","kiln","terrace","ridge"]};function Dl(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){const r=t[n],o=t[s];r.z>i.z!=o.z>i.z&&i.x<r.x+(i.z-r.z)*(o.x-r.x)/(o.z-r.z)&&(e=!e)}return e}function Ao(i,t,e,n,s,r){const o=new Nr;for(let l=0;l<32;l++){const h=l*Math.PI/16,f=1+.08*Math.sin(3*h+r)+.045*Math.cos(5*h-r),u=e*f*Math.cos(h),d=n*f*Math.sin(h);l?o.lineTo(u,-d):o.moveTo(u,-d)}o.closePath();const a=new Qa(o);a.rotateX(-Math.PI/2);const c=new ce(a,new Bn({color:t}));c.position.y=s,i.add(c)}function P1(i,t,[e,n,s],r){if(Ao(i,e,2.85,1.95,.025,r),t==="pool"){Ao(i,"#769994",2.43,1.57,.042,r),Ao(i,"#638985",1.78,1.09,.052,r+1);for(let o=0;o<7;o++){const a=o*.58+r,c=1.9*Math.cos(a),l=1.18*Math.sin(a);V(i,"#9bb689",c,.081,l,.25,.25,.03,12),o%3===0&&V(i,s,c,.17,l,.07,.13,.18,6);for(let h=0;h<3;h++)V(i,"#819465",c*1.23+h*.11,.32,l*1.23,0,.044,.64+h*.13,4).rotation.z=(h-1)*.2}}else if(t==="ridge"||t==="crystals"||t==="terrace")for(let o=0;o<7;o++){const a=(o-3)*.65,c=.55*Math.sin(o*.86+r),l=(t==="ridge"?1.85:t==="terrace"?.48:.8)*(1-.17*Math.abs(o-3));if(Pe(i,n,a,l*.45,c,.96,l,.84),t==="crystals"&&o%2===0){const h=V(i,s,a,l+.36,c,.18,.29,.98,5);h.rotation.z=.2*Math.sin(o+r),V(i,s,a-.1*Math.sin(o+r),l+.98,c,0,.18,.28,5)}else t==="terrace"&&Pe(i,e,a,l+.12,c-.1,.78,.17,.67)}else if(t==="fir"||t==="orchard"||t==="caps")for(const[o,a,c]of[[-1.35,-.28,.88],[.2,-.58,1.2],[1.38,.36,.7],[-.59,.89,.59]])if(t==="fir")Ms(i,o,a,c,Math.abs(Math.sin(r+o)));else if(t==="caps"){V(i,"#c5bb96",o,.61*c,a,.2*c,.28*c,1.22*c,9),Pe(i,"#dfc7a0",o,1.18*c,a,.93*c,.18*c,.87*c);const l=V(i,s,o,1.44*c,a,.25*c,1.02*c,.53*c,16);l.rotation.z=.09*Math.sin(o);for(let h=0;h<3;h++)V(i,"#ead39e",o+.37*c*Math.cos(h*2),1.66*c,a+.37*c*Math.sin(h*2),.07,.12,.055,8)}else{V(i,"#826b50",o,.64*c,a,.14*c,.23*c,1.3*c,7);for(let l=0;l<3;l++){const h=l*2.1+r,f=.55*c*Math.cos(h),u=.55*c*Math.sin(h);kt(i,"#826b50",[o,c,a],[o+f,1.65*c,a+u],.13*c);const d=Ct.id==="orchid"?["#a28aa6",s,"#92819c"]:["#839962","#98a873","#71885e"];nt(i,d[l],o+f,1.75*c,a+u,.83*c,.64*c,.79*c)}}else if(t==="crop")for(let o=0;o<4;o++){const a=(o-1.5)*.67;W(i,"#958154",0,.08,a,4.1,.12,.42);for(let c=0;c<9;c++){const l=(c-4)*.44,h=.56+.12*Math.sin(c+o);V(i,"#b49a5e",l,h/2,a,.033,.05,h,5),Pe(i,s,l,h,a,.14,.24,.13)}}else if(t==="ruin"){for(let o=0;o<6;o++){const a=o*.49+.25,c=2*Math.cos(a),l=1.45*Math.sin(a)-.5;W(i,n,c,.16,l,.75,.32,.7).rotation.y=-a;for(let h=0;h<o%3+1;h++)V(i,n,c,.53+h*.43,l,.29,.33,.42,7);V(i,s,c,.57+(o%3+.5)*.43,l,.39,.39,.15,7)}for(let o=0;o<3;o++)W(i,n,-1+o*.82,.12,-.84,.72,.22,.44).rotation.y=.16*o}else if(t==="bones")for(let o=0;o<6;o++){const a=(o-2.5)*.69,c=.32*Math.sin(o*.72);Pe(i,s,a,.19,c,.43,.23,.31);for(const l of[-1,1]){const h=.72+.41*Math.sin(o*.63);kt(i,s,[a,.13,c],[a+.12,h*.62,c+l*1.03],.17),kt(i,s,[a+.12,h*.62,c+l*1.03],[a+.22,h,c+l*.74],.12)}}else if(t==="kiln")for(const[o,a,c]of[[-.98,-.24,1],[.91,.31,.72]])V(i,n,o,.57*c,a,.92*c,1.14*c,1.14*c,12),V(i,n,o,1.41*c,a,.39*c,.92*c,.55*c,12),V(i,s,o,1.75*c,a,.45*c,.45*c,.14*c,12),V(i,"#524b44",o,1.83*c,a,.32*c,.32*c,.03*c,12),W(i,"#524b44",o,.42*c,a+.98*c,.63*c,.65*c,.16*c),W(i,s,o,.28*c,a+1.07*c,.41*c,.24*c,.05*c);else if(t==="cloth"){for(const o of[-1.85,1.85])W(i,"#7b674e",o,1.13,0,.14,2.26,.14),kt(i,"#978266",[o,1.08,0],[o,.08,.85],.11);W(i,"#907959",0,2.13,0,3.9,.12,.14);for(let o=0;o<4;o++){const a=(o-1.5)*.83,c=1.06+.3*Math.cos(o+r);W(i,s,a,2.06-c/2,0,.76,c,.06),W(i,"#d2c9ac",a,2.21-c,.037,.76,.07,.035)}}for(let o=0;o<5;o++){const a=r+o*2.4;Pe(i,n,2.43*Math.cos(a),.09,1.56*Math.sin(a),.32,.18,.25)}}function L1(i,t){const e=C1[Ct.id];if(!e)return;const n=Ke[Ke.length-1],r=Ct.id==="outpost"?13.4:15,o=Ct.seed%360*Math.PI/180,a=[[-.68,-.73,1.02],[-.08,-.78,1.12],[.59,-.74,1.08],[-.58,.72,.91],[.09,.79,.94],[.67,.71,.98],[-.8,-.47,.66],[.81,.43,.66],[-.8,.46,.66],[.8,-.47,.66]],c=[];for(const[h,[f,u,d]]of a.entries()){const g=u*r+.38*Math.cos(o+h),_=.38*Math.sin(h*2.4+o);for(const p of[0,.95,-.95,1.9,-1.9,2.85,-2.85]){const m=f*r+p,v=Kt(m,g);if(It(v,n)<2.15+3.23*d||c.some(A=>It(A.center,v)<A.radius+1.85*d))continue;const x=[v];for(let A=0;A<16;A++){const w=A*Math.PI/8,T=3.23*d*Math.cos(w),P=2.32*d*Math.sin(w);x.push(Kt(m+T*Math.cos(_)+P*Math.sin(_),g-T*Math.sin(_)+P*Math.cos(_)))}if(!t.some(A=>x.every(w=>Dl(w,A)))||x.some(A=>{const w=Mn(A);return It(A,Ee(w.d,w.lane))<1.55||he.some(T=>It(T,A)<1.75)}))continue;c.push({center:v,radius:2.35*d});const M=new Gt;M.position.set(m,0,g),M.rotation.y=_,M.scale.setScalar(d),i.add(M),P1(M,e[3+h%6],e,o+h*1.7);break}}const l=["amber","salt","kiln","fossil","dragonforge","stones","beacon"].includes(Ct.id);for(let h=0;h<92;h++){const f=h*2.39996+o,u=Math.cos(f),d=Math.sin(f),g=.71+.18*(.5+.5*Math.sin(h*1.97)),_=r*g/(u**8+d**8)**.125,p=Kt(u*_,d*_);if(Math.abs(p.z)<7.8&&Math.abs(p.x)<12||It(p,n)<3||c.some(v=>It(v.center,p)<v.radius+.45)||!t.some(v=>[p,Kt(p.x+.8,p.z),Kt(p.x-.8,p.z),Kt(p.x,p.z+.8),Kt(p.x,p.z-.8)].every(x=>Dl(x,v))))continue;const m=Mn(p);if(!(It(p,Ee(m.d,m.lane))<2.3||he.some(v=>It(v,p)<2.1)))for(let v=0;v<3;v++){const x=p.x+.48*v*Math.sin(f),M=p.z-.48*v*Math.cos(f),A=.19+.14*(1+Math.cos(h+v));if(l||(h+v)%4===0)Pe(i,v===1?e[1]:e[0],x,.16*A,M,A,.55*A,.67*A);else if(nt(i,v===1?"#90a277":"#829570",x,.28*A,M,A,.72*A,.85*A),v===1)for(let w=0;w<3;w++)V(i,e[2],x+.12*Math.cos(w*2.1),.15+A*.5,M+.14*Math.sin(w*2.1),.055,.075,.09,6)}}}const Fh=Ct.id==="mill"?Kt(-11,-4.3):Ct.id==="stones"?Kt(-.1,-2.2):Kt(5.7,-4.6);function I1(){const i=new Gt,t=new Gt,e=Fh;if(Ct.id==="mill"){W(i,"#cbbb95",0,.55,0,1.65,1.1,1.32);for(const r of[-.7,.7])W(i,"#886241",r,.68,.68,.12,1.35,.12);for(const r of[-1,1]){const o=W(i,"#a26642",0,1.42,r*.39,1.98,.15,.99);o.rotation.x=r*.52}W(i,"#654c37",.24,.39,.681,.41,.76,.04);for(const r of[-.38,.49])W(i,"#617e79",r,.86,.69,.22,.27,.04);for(let r=0;r<10;r++){const o=r*Math.PI/5,a=o+Math.PI/5;for(const l of[-.15,.15])kt(t,"#6e5139",[l,.72*Math.sin(o),.72*Math.cos(o)],[l,.72*Math.sin(a),.72*Math.cos(a)],.085),r%2===0&&kt(t,"#98724b",[l,0,0],[l,.72*Math.sin(o),.72*Math.cos(o)],.07);const c=W(t,"#bd9059",0,.72*Math.sin(o),.72*Math.cos(o),.48,.11,.2);c.rotation.x=-o}}else if(Ct.id==="stones"){for(let r=0;r<6;r++){const o=r*Math.PI/3,a=Math.cos(o)*.79,c=Math.sin(o)*.79,l=r===2?.45:1.05+r%2*.16;W(i,"#a09d80",a,.11,c,.53,.22,.48);const h=W(i,"#c5c5a5",a,.2+l/2,c,.34,l,.33);h.rotation.y=o,r!==2&&V(i,"#8f9b78",a,l+.25,c,.27,.28,.13,5)}kt(i,"#bac0a0",[.79,1.39,0],[.395,1.46,.685],.29),nt(i,"#849b74",-.44,.14,-.58,.43,.23,.24)}else if(Ct.id==="beacon"){for(const r of[-.46,.46])for(const o of[-.46,.46])kt(i,"#78573d",[r*1.35,0,o*1.35],[r,1.55,o],.17);for(const r of[-.5,.5])kt(i,"#a17c52",[-.55,.32,r],[.48,1.29,r],.11),kt(i,"#a17c52",[.55,.32,r],[-.48,1.29,r],.11);W(i,"#ac8254",0,1.47,0,1.48,.18,1.48),V(i,"#605c51",0,1.69,0,.67,.45,.35),nt(t,"#de763d",0,.36,0,.43,.6,.4),nt(t,"#ffd278",.12,.25,.15,.25,.46,.22);for(const r of[-.8,-.5,-.25])W(i,"#968b73",r,.12,1,.23,.24,.6)}const n=Be(i),s=t.children.length?Be(t):t;return n.add(s),n.position.set(e.x,0,e.z),Ct.id==="mill"&&s.position.set(1.04,.59,0),Ct.id==="beacon"&&(s.position.y=1.88),{model:n,update(r){Ct.id==="mill"?s.rotation.x=r*.48:Ct.id==="beacon"&&(s.scale.y=1+.14*Math.sin(r*6)+.07*Math.sin(r*9.2))}}}function D1(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){const r=t[n],o=t[s];r.z>i.z!=o.z>i.z&&i.x<r.x+(i.z-r.z)*(o.x-r.x)/(o.z-r.z)&&(e=!e)}return e}function U1(i,t,e){const r=new Nh().setFromPoints(i.flat().map(d=>new ot(d.x,d.z))),o=Math.ceil(r.getSize(new ot).x/.25)+2,a=Math.ceil((r.max.y-r.min.y)/.25)+2,c=new Uint8Array(o*a),l=d=>Kt(r.min.x+d%o*.25,r.min.y+Math.floor(d/o)*.25),h=d=>{const g=Math.round((d.x-r.min.x)/.25),_=Math.round((d.z-r.min.y)/.25);return g>=0&&g<o&&_>=0&&_<a?_*o+g:-1};for(let d=0;d<c.length;d++){const g=l(d),_=i.some(m=>D1(g,m)),p=t&&t.containsPoint(new ot(g.x,g.z));(_||p)&&he.every(m=>It(g,m)>1.25)&&(c[d]=1)}const f=c.slice();for(let d=0;d<c.length;d++)(!f[d-1]||!f[d+1]||!f[d-o]||!f[d+o])&&(c[d]=0);for(const d of e)d.updateMatrixWorld(!0),d.traverse(g=>{if(!(g instanceof ce))return;g.geometry.boundingBox||g.geometry.computeBoundingBox();const _=g.geometry.boundingBox.clone().applyMatrix4(g.matrixWorld);if(_.max.y<.38||_.min.y>1.05)return;const p=Math.max(0,Math.ceil((_.min.x-.24-r.min.x)/.25)),m=Math.min(o-1,Math.floor((_.max.x+.24-r.min.x)/.25)),v=Math.max(0,Math.ceil((_.min.z-.24-r.min.y)/.25)),x=Math.min(a-1,Math.floor((_.max.z+.24-r.min.y)/.25));for(let M=v;M<=x;M++)c.fill(0,M*o+p,M*o+m+1)});function u(d,g){const _=Math.max(1,Math.ceil(It(d,g)/.1));let p=h(d);if(!c[p])return!1;for(let m=1;m<=_;m++){const v=h(Kt(d.x+(g.x-d.x)*m/_,d.z+(g.z-d.z)*m/_));if(!c[v]||!c[Math.floor(p/o)*o+v%o]||!c[Math.floor(v/o)*o+p%o])return!1;p=v}return!0}return(d,g)=>{const _=h(d),p=h(g);if(!c[_]||!c[p])return[];if(u(d,g))return[g];const m=new Int32Array(c.length).fill(-1),v=[_];m[_]=_;for(let w=0;w<v.length&&m[p]<0;w++){const T=v[w];for(const P of[-1,0,1])for(const B of[-1,0,1]){const y=T%o+B,b=T+P*o+B;y<0||y>=o||!c[b]||m[b]>=0||!c[T+B]||!c[T+P*o]||(m[b]=T,v.push(b))}}if(m[p]<0)return[];const x=[g];for(let w=p;w!==_;w=m[w])x.push(l(w));x.push(l(_)),x.reverse();const M=[];let A=d;for(let w=1;w<x.length;w++)u(A,x[w])||(A=x[w-1],M.push(A));return M.push(g),M}}const _n=(i,t,e)=>Kt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function Ul(i,t,e){for(let n=0;n<e.length;n++){const s=e[n],r=e[(n+1)%e.length],o=r.x-s.x,a=r.z-s.z,c=t.x*a-t.z*o;if(Math.abs(c)<1e-7)continue;const l=((s.x-i.x)*a-(s.z-i.z)*o)/c,h=((s.x-i.x)*t.z-(s.z-i.z)*t.x)/c;if(l>=0&&h>=0&&h<=1)return{p:Kt(i.x+l*t.x,i.z+l*t.z),edge:n}}throw Error("溪岸未与地形边缘相交")}function N1(i,t,e=!1){const n=[[-9.95,-5.5],[-9.68,-4.2],[-8.83,-3.1],[-8.5,-1.2],[-9.5,.64],[-9.93,2.43],[-9.58,3.7],[-9,4.85],[-8.82,5.8]],s=new Th(n.map(([j,K])=>new L(j,0,K))),r=[];let o=0;for(let j=0;j<=28;j++){const K=j/28,ht=s.getPointAt(K),dt=s.getTangentAt(K),k=(e?.76*(1-Math.exp(-((ht.z+1.2)**2)/2.6)):0)+.68+.17*Math.sin(3*K*Math.PI+.8)+.07*Math.sin(8*K*Math.PI),J=k*(1+.11*Math.sin(K*13)),ut=Kt(ht.x-dt.z*k,ht.z+dt.x*k),at=Kt(ht.x+dt.z*J,ht.z-dt.x*J);r.push({left:ut,right:at,d:0})}function a(j){const K=j?r[r.length-1]:r[0],ht=s.getTangentAt(j?1:0),dt=Kt(ht.x*(j?1:-1),ht.z*(j?1:-1));return{left:Ul(K.left,dt,i),right:Ul(K.right,dt,i)}}const c=a(!1),l=a(!0);r.unshift({left:c.left.p,right:c.right.p,d:0}),r.push({left:l.left.p,right:l.right.p,d:0}),r.forEach((j,K)=>{K&&(o+=It(_n(j.left,j.right,.5),_n(r[K-1].left,r[K-1].right,.5))),j.d=o});function h(j,K){const ht=[j.p];let dt=j.edge;for(;dt!==K.edge;)dt=(dt+1)%i.length,ht.push(i[dt]);return ht.push(K.p),ht}const f=h(l.left,c.left),u=h(c.right,l.right),d=[f.concat(r.slice(1,-1).map(j=>j.left)),u.concat(r.slice(1,-1).reverse().map(j=>j.right))],g=[],_=[];function p(j,K,ht,dt,k,J,ut){const at=new qt(ut);for(const[wt,Pt]of[[j,k],[K,k],[ht,J],[j,k],[ht,J],[dt,J]])g.push(wt.x,Pt,wt.z),_.push(at.r,at.g,at.b)}for(let j=1;j<r.length;j++){const K=r[j-1],ht=r[j];for(const dt of["left","right"]){const k=dt==="left"?"right":"left",J=_n(K[dt],K[k],.09),ut=_n(ht[dt],ht[k],.09);p(K[dt],ht[dt],ut,J,0,-.09,"#9caa6c"),p(J,ut,_n(ht[dt],ht[k],.23),_n(K[dt],K[k],.23),-.09,-.32,"#a29879")}}for(const j of[c,l]){const K=j.left.p,ht=j.right.p,dt=k=>Kt(k.x*.96,k.z*.96);p(K,ht,dt(ht),dt(K),-.15,-1.48,"#92826b")}const m=new ye;m.setAttribute("position",new Qt(g,3)),m.setAttribute("color",new Qt(_,3)),m.computeVertexNormals();const v=new Gt,x=new ce(m,new Jg({vertexColors:!0,side:ze}));x.receiveShadow=!0,v.add(x);const M=[],A=[],w=[],T=[],P=[],B=[-.96,-.59,-.13,.34,.68,.96],y=new qt("#91c6bb"),b=new qt("#4c9fad"),z=new qt("#76bbc0");function O(j,K,ht=!1){const dt=T.length;B.forEach((k,J)=>{const ut=_n(j.left,j.right,(k+1)/2);M.push(ut.x,K,ut.z),T.push(k),P.push(j.d);const at=tn.smoothstep(Math.abs(k+.09*Math.sin(j.d*.85)),.38,.97),wt=b.clone().lerp(y,at*.88);if(ht&&wt.lerp(z,.75),A.push(wt.r,wt.g,wt.b),dt&&J){const Pt=dt+J,zt=B.length;w.push(Pt-zt-1,Pt-1,Pt-zt,Pt-1,Pt,Pt-zt)}})}r.forEach(j=>O(j,-.111));const X=r[r.length-1],Z=T.length;for(const[j,K]of[[.12,.05],[.24,.32],[.32,.83],[.34,1.36]]){const ht=dt=>Kt(dt.x+j*dt.x/12,dt.z+j*dt.z/9);O({left:ht(X.left),right:ht(X.right),d:o+K},-.111-K,!0)}const N=new ye,tt=new Qt(M,3);tt.setUsage(ku),N.setAttribute("position",tt),N.setAttribute("color",new Qt(A,3)),N.setIndex(w),N.computeVertexNormals();const q=new ce(N,new Bn({vertexColors:!0,flatShading:!0,roughness:.85,side:ze}));q.receiveShadow=!0,v.add(q);for(const[j,K,ht]of[[4,-.74,.31],[5,-.8,.16],[9,.85,.25],[17,.56,.29],[18,.72,.17],[23,-.86,.39],[24,-.65,.18],[28,.85,.25]]){const dt=r[j],k=_n(dt.left,dt.right,(K+1)*.5);if(Pe(t,"#909987",k.x,-.07,k.z,ht,.52*ht,ht*.76),j%2===0){const J=K<0?dt.left:dt.right;for(let ut=0;ut<3;ut++){const at=V(t,"#899958",J.x+.06*ut,.13,J.z+.04*ut,0,.045,.26+.08*ut,3);at.rotation.z=.16*(ut-1)}}}const xt=[];if(e)for(const[j,K]of[[4,1],[20,0],[24,1],[26,0]]){const ht=r[j],dt=K?ht.right:ht.left;for(let wt=0;wt<5;wt++){const Pt=wt*2.4,zt=dt.x+.23*Math.cos(Pt),Yt=dt.z+.24*Math.sin(Pt),et=.5+.09*(wt%3);V(t,"#70814c",zt,et/2-.07,Yt,.018,.025,et,5),V(t,"#88673e",zt,et-.07,Yt,.048,.048,.18,6);const C=V(t,"#899b58",zt+.06,.15,Yt,0,.044,.49,3);C.rotation.z=.26*Math.cos(Pt)}if(j!==20&&j!==24)continue;const k=new Gt;nt(k,"#788749",0,.09,0,.13,.1,.19),nt(k,"#92a55b",0,.14,.13,.15,.09,.12);for(const wt of[-1,1])nt(k,"#536a42",wt*.13,.055,-.08,.095,.065,.14),nt(k,"#40503b",wt*.082,.211,.16,.03,.029,.028);const J=Be(k);v.add(J);const ut=_n(ht.left,ht.right,K?1.12:-.12),at=r[j+1];xt.push({model:J,start:ut,end:_n(at.left,at.right,K?1.13:-.13)})}return{land:d,rimArcs:[f,u],model:v,update(j){xt.forEach(({model:K,start:ht,end:dt},k)=>{const J=(j+k*2.6)%12,ut=J>=6,at=Math.min(1,J%6/.38),wt=ut?1-at:at;K.position.set(ht.x+(dt.x-ht.x)*wt,.012+.24*Math.sin(Math.PI*at),ht.z+(dt.z-ht.z)*wt),K.rotation.y=Math.atan2(dt.x-ht.x,dt.z-ht.z)+(ut?Math.PI:0)});for(let K=0;K<T.length;K++){const ht=T[K],dt=P[K],k=1-.64*ht*ht,J=.026*Math.sin(dt*3.9-j*3.6+ht*1.7)+.012*Math.sin(dt*6-j*4.5-ht*2.1);K<Z?tt.setY(K,M[K*3+1]+J*k):tt.setZ(K,M[K*3+2]+J*k*.8)}tt.needsUpdate=!0}}}const ds=[Kt(-2.1,6.65),Kt(7.4,3.85)],F1=i=>ds.some(t=>It(i,t)<1.45);function Nl(i,t){const e=new Gt,n=nt(e,t,.21*i,0,.11,.25,.045,.21);return n.rotation.y=-.34*i,nt(e,t,.14*i,0,-.13,.17,.039,.14),nt(e,"#efd186",.28*i,.028,.13,.09,.021,.069),Be(e)}function O1(i){const t=new Gt;nt(t,"#605046",0,0,0,.048,.055,.2);const e=Be(t),n=Nl(-1,i),s=Nl(1,i);return e.add(n,s),e.scale.setScalar(.42),{model:e,flap(r){n.rotation.z=-r,s.rotation.z=r}}}function Ro(i){const t=i?"#bd693a":"#e9d7af",e=i?"#f0d2a3":"#fff0cf",n=new Gt,s=new Gt,r=new Gt;nt(n,t,0,.3,0,i?.25:.3,.3,i?.55:.38);for(const l of[-1,1])if(nt(n,t,l*.18,.2,-.17,.16,.22,.2),nt(n,i?"#694538":e,l*.17,.087,.24,.098,.09,.16),nt(s,"#403830",l*.137,.055,.147,.038,.046,.035),i)V(s,t,l*.13,.22,-.04,0,.113,.29,3);else{const h=nt(s,t,l*.118,.32,-.03,.084,.28,.074);h.rotation.z=-l*.19;const f=nt(s,"#d89f91",l*.135,.34,.025,.043,.186,.032);f.rotation.z=-l*.19}if(nt(s,t,0,0,0,.23,.215,.22),nt(s,e,0,-.07,.17,.15,.11,i?.22:.11),nt(s,"#584236",0,-.045,i?.34:.26,.052,.04,.048),i){const l=nt(r,t,0,.1,-.26,.19,.17,.43);l.rotation.x=.24,nt(r,e,0,.185,-.58,.13,.12,.2)}else nt(r,e,0,.055,-.05,.15,.15,.15);const o=Be(n),a=Be(s),c=Be(r);return a.position.set(0,i?.53:.57,i?.37:.24),c.position.set(0,.32,i?-.42:-.32),o.add(a,c),{model:o,head:a,tail:c}}function z1(i){const t=new Gt,e=[Ro(!1),Ro(!1)],n=Ro(!0);e[0].model.scale.setScalar(.6),e[1].model.scale.setScalar(.46),n.model.scale.setScalar(.6);const s=[];for(const a of i)if(a.z>-3&&s.every(c=>It(a,c)>3.6)&&s.push(a),s.length===4)break;const r=s.map((a,c)=>O1(["#c77b38","#b785c1","#e2b448","#79a9c0"][c]));for(const a of[...e,n,...r])t.add(a.model);function o(a){e.forEach((f,u)=>{const d=(a+u*2.4)%10,g=d<5?0:1,_=d-g*5,p=Math.min(1,_/1.5),m=Math.abs(Math.sin(p*2*Math.PI)),v=g?1-p:p;f.model.position.set(ds[0].x+(v-.5)*1.18+u*.46,.015+.18*m,ds[0].z+u*.51+v*.23),f.model.rotation.y=(g?-1.76:1.38)+.12*Math.sin(a+u),f.model.rotation.x=-.15*Math.sin(p*4*Math.PI),f.head.rotation.y=p===1?.47*Math.sin(2*a+u):0,f.head.rotation.x=.12*Math.sin(a*2.1+u)});const c=a%14,l=Math.min(1,c%7/2.8),h=c<7?l:1-l;n.model.position.set(ds[1].x+.55*h,.015+.042*Math.abs(Math.sin(l*4*Math.PI)),ds[1].z+.94*h),n.model.rotation.y=c<7?.53:.53+Math.PI,n.head.rotation.y=l===1?.55*Math.sin(a*1.5):0,n.tail.rotation.y=.35*Math.sin(a*2.6),r.forEach((f,u)=>{const d=a*1.8+u*1.67,g=s[u];f.model.position.set(g.x+.48*Math.sin(d),.79+.18*Math.sin(d*1.4),g.z+.32*Math.sin(2*d)),f.model.rotation.y=Math.atan2(.48*Math.cos(d),.64*Math.cos(2*d)),f.flap(.66+.62*Math.sin(a*15.3+u))})}return o(0),{model:t,update:o}}function B1(i){const t=Be(i),e=t.children[0],n=e.geometry,s=n.getAttribute("position");n.morphTargetsRelative=!0,n.morphAttributes.position=[Math.sin,Math.cos].map(o=>{const a=new Float32Array(s.count*3);for(let c=0;c<s.count;c++){const l=Math.max(0,s.getY(c)-.48),h=s.getX(c)*.42+s.getZ(c)*.31,f=.049*l*l*o(h);a[c*3]=f*.42,a[c*3+2]=f}return new Ze(a,3)}),e.updateMorphTargets();const r=e.morphTargetInfluences;return{model:t,update(o){const a=o*1.85,c=.8+.2*Math.sin(o*.7);r[0]=Math.cos(a)*c,r[1]=Math.sin(a)*c}}}let ys=17;function Ce(){return ys=ys*1664525+1013904223>>>0,ys/4294967296}function Co(i,t,e,n,s){const r=[],o=t.map((c,l)=>{const h=t[Math.max(0,l-1)],f=t[Math.min(t.length-1,l+1)],u=It(h,f)||1;return[Kt(c.x-(f.z-h.z)*e/u,c.z+(f.x-h.x)*e/u),Kt(c.x+(f.z-h.z)*e/u,c.z-(f.x-h.x)*e/u)]});for(let c=1;c<o.length;c++)for(const l of[o[c-1][0],o[c][0],o[c][1],o[c-1][0],o[c][1],o[c-1][1]])r.push(l.x,s,l.z);const a=new ye;a.setAttribute("position",new Qt(r,3)),a.computeVertexNormals(),i.add(new ce(a,new Bn({color:n,side:ze})))}function k1(i){const t=new Gt,e=Ke[Ke.length-1],n=Ke[Ke.length-2];t.position.set(e.x,0,e.z),t.rotation.y=Math.atan2(n.x-e.x,n.z-e.z),i.add(t);for(const s of[-1.08,1.08])V(t,"#a48d70",s,.22,0,.77,.89,.4),V(t,"#e0ccab",s,1.22,0,.63,.74,1.85),V(t,"#bdab8f",s,2.15,0,.79,.67,.22),V(t,"#597f89",s,2.8,0,0,.98,1.22,8),W(t,"#52605a",s,1.55,.61,.13,.38,.04);W(t,"#dbc4a1",0,1.73,0,2.1,.49,.85);for(let s=-2;s<=2;s++)W(t,"#c6b394",s*.36,2.07,0,.24,.28,.82);for(const s of[-.59,.59])W(t,"#a58a67",s,.76,0,.26,1.5,.79);W(t,"#aa5337",0,1.58,.45,.44,.63,.04),W(t,"#edc979",0,1.61,.48,.12,.24,.04)}function H1(){ys=17;const i=new Gt,t=new Gt,e=M1(),n=e.flatMap((v,x)=>{const M=e[(x+e.length-1)%e.length],A=e[(x+1)%e.length];return[0,.25,.5,.75,1].map(w=>{const T=.18*(1-w)**2,P=.18*w**2;return Kt(v.x+T*(M.x-v.x)+P*(A.x-v.x),v.z+T*(M.z-v.z)+P*(A.z-v.z))})}),s=[],r=[];function o(v,x,M,A){s.push(...v,...x,...M);const w=new qt(A);for(let T=0;T<3;T++)r.push(w.r,w.g,w.b)}const a=x1,c=["outpost","mill"].includes(Ct.id)?N1(n,i,Ct.id==="mill"):{land:[n],rimArcs:[[...n,n[0]]],model:new Gt,update:v=>{}};for(const v of c.land){const x=Un.triangulateShape(v.map(M=>new ot(M.x,M.z)),[]);for(const[M,A,w]of x){const T=v[M],P=v[A],B=v[w];o([T.x,0,T.z],[B.x,0,B.z],[P.x,0,P.z],Ct.grass)}}for(const v of c.rimArcs)for(let x=0;x<v.length-1;x++){const M=v[x],A=v[x+1],w=[M.x,0,M.z],T=[A.x,0,A.z],P=[A.x*.995,-.38,A.z*.995],B=[M.x*.995,-.38,M.z*.995];o(w,T,P,Ct.id==="stones"?"#a29489":Ct.id==="beacon"?"#98a6b1":"#85965f"),o(w,P,B,Ct.id==="stones"?"#a29489":Ct.id==="beacon"?"#98a6b1":"#83945d");const y=[M.x*.96,-Ta,M.z*.96],b=[A.x*.96,-Ta,A.z*.96],z=a[Math.floor(x/18)%a.length];o(B,P,b,z),o(B,b,y,z)}const l=new ye;l.setAttribute("position",new Qt(s,3)),l.setAttribute("color",new Qt(r,3)),l.computeVertexNormals();const h=new ce(l,new Bn({vertexColors:!0,flatShading:!0,side:ze}));h.receiveShadow=!0,h.castShadow=!0,ys=Ct.seed;for(const v of bs)Co(i,v.points,.87,cr[0],.04),Co(i,v.points,.77,cr[1],.052),Co(i,v.points,.6,cr[2],.058);if(bs.length>1&&V(i,cr[2],Ke[0].x,.054,Ke[0].z,.78,.78,.012,24),Ct.id==="stones")w1(i);else for(let v=0;v<105;v++){const x=Ke[Math.floor(Ce()*Ke.length)];nt(i,Ct.id==="beacon"?"#a5a9ac":v%2?"#c4a974":"#f0d8a8",x.x+(Ce()-.5)*1.1,.069,x.z+(Ce()-.5)*1.1,.08+Ce()*.09,.018,.07)}const f=["mill","outpost"].includes(Ct.id)?new Nh(new ot(-9.65,-1.84),new ot(-7.35,-.56)):null;if(f){for(let v=0;v<11;v++)W(i,v%2?"#bc925c":"#cba16a",-9.55+v*.21,.14,-1.2,.19,.15,1.64);for(const v of[-2.01,-.39]){W(i,"#906f45",-8.5,.47,v,2.31,.11,.12);for(const x of[-9.32,-7.74])W(i,"#866240",x,.34,v,.16,.7,.16)}}const u=[];if(Ct.id==="outpost"){const v=x=>(Ct.id==="outpost"||It(x,Fh)>2)&&he.every(M=>It(x,M)>1.42)&&It(Ee(Lo(x)),x)>1.65&&!(x.x<-6.4&&x.x>-11.1&&Math.abs(x.z+1.2)<1.5);for(let x=0;x<210;x++){const M=(Ce()-.5)*28,A=(Ce()-.5)*17;if((M/14.2)**2+(A/9)**2>.89||!v(Kt(M,A))||Math.hypot(M-10.8,A+3)<2.5||Math.hypot(M+11.9,A+1)<2)continue;const w=F1(Kt(M,A));if((A<-4||M<-10||M>9||A>5.7)&&Ce()>.28){const T=(.57+Ce()*.68)*(A>4?.78:1),P=Ce();!w&&(Ct.id==="outpost"||he.every(B=>It(B,Kt(M,A))>2.35))&&Ms(t,M,A,T,P)}else if(Ce()>.65){const T=i.children.length;for(let P=0;P<3;P++)Pe(i,P%2?"#9da697":"#aeb5a3",M+Ce()*.42,.15,A+Ce()*.4,.26+Ce()*.32,.24+Ce()*.36,.3);w&&i.remove(...i.children.slice(T))}else{const T=i.children.length;nt(i,"#71975a",M,.22,A,.43,.31,.38);for(let P=0;P<3;P++)nt(i,"#eed28a",M+Ce()*.42,.35,A+Ce()*.4,.074,.085,.07);w?i.remove(...i.children.slice(T)):u.push(Kt(M,A))}}for(let x=0;x<140;x++){const M=(Ce()-.5)*27,A=(Ce()-.5)*16;if(!((M/14)**2+(A/8.7)**2>.94||!v(Kt(M,A))))for(let w=0;w<3;w++){const T=V(i,x%4?"#8fa75f":"#d4bc6a",M+w*.065,.09,A,0,.045,.22+w*.042,3);T.rotation.z=(w-1)*.28}}for(let x=0;x<9;x++){const M=x*Math.PI/8;Pe(i,x%2?"#7a8873":"#909780",-12.1,.25+Math.sin(M)*1.56,-1+Math.cos(M)*1.17,.78,.62,.58)}Pe(i,"#344b42",-12.45,.68,-1,.48,1.06,1.18);for(const[x,M,A]of[[-5.8,-5.05,2.3],[.2,6.35,2.7],[5.7,-4.65,1.4]])if(!(Ct.id!=="outpost"&&![0,.5,1].every(w=>v(Kt(x+w*A,M))))){for(let w=0;w<=3;w++)W(i,"#9a7952",x+w*A/3,.37,M,.13,.72,.13);for(const w of[.26,.56])W(i,"#b99462",x+A/2,w,M,A,.096,.1)}}else E1(i);L1(i,c.land),k1(i);const d=Be(i),g=v1(Ct.id);g&&d.add(g.model);const _=["mill","stones","beacon"].includes(Ct.id)?I1():void 0;_&&d.add(_.model);const p=t.children.length?B1(t):void 0;p&&d.add(p.model);const m=Ct.id==="outpost"?z1(u):void 0;return m&&d.add(m.model),d.add(h,c.model),{findHeroPath:U1(c.land,f,_?[i,t,_.model]:[i,t]),rim:n,model:d,update(v){g==null||g.update(v),_==null||_.update(v),p==null||p.update(v),c.update(v),m==null||m.update(v)}}}const Fl=i=>{i.add(new $g(16774617,10332300,1.85));const t=new e1(16769975,2.35);return t.position.set(-9,20,12),i.add(t),t},Ol=Math.atan2(30,15),zl=.8;function Bl(i,t,e){return new ce(i,new On({uniforms:{tint:{value:new qt(t)}},transparent:!0,depthTest:e,depthWrite:!1,vertexShader:`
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
      }`}))}class V1{constructor(t){this.host=t,this.renderer=new _g({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.scene=new ul,this.camera=new Rr,this.waveMarkers=[],this.entrances=(Nn.length?Nn:[bs[0]]).map(d=>d.points[0]),this.callWave=()=>{},this.markers=[],this.structures=he.map(()=>null),this.keys=he.map(()=>""),this.icons={},this.pools=new Map,this.counts=new Map,this.resources=new Map,this.environment=H1(),this.lastEnvironmentTime=-1,this.ray=new n1,this.plane=new Pn(new L(0,1,0),0),this.pointer=new Map,this.moved=!1,this.previewRange=0,this.anchor=(d,g)=>{},this.dismiss=()=>{},this.selected=-1,this.ground=d=>{},this.heroSelected=!1,this.selectHero=()=>{},this.heroPosition=null,this.select=d=>{},this.hover=null,this.aim=!1,this.angle=0,this.zoomCenter=new ot,this.introElapsed=null,this.feedback=new R1(t,this.camera);const e=this.renderer;e.setPixelRatio(Math.min(devicePixelRatio,1.65)),e.setClearColor(0,0),e.shadowMap.enabled=!0,e.shadowMap.type=Jl;const n=e.domElement;n.id="battlefield",this.host.prepend(n);const s=new ul;Fl(s);const r=new Rr(-1.7,1.7,1.7,-1.7,.1,40);e.setSize(156,156,!1);for(const d of[...Object.keys(ue),...yr,"goblin","wolf","orc","bat","stone","king"]){let g=Uo(d)?ar(!0,"soldier",1,void 0,d):d in ue?Al(d):Cl(d);s.add(g);const _=new is().setFromObject(g),p=_.getCenter(new L),m=_.getSize(new L).length()*.425;r.left=r.bottom=-m,r.top=r.right=m,r.position.copy(p).add(new L(3,2.3,5)),r.lookAt(p),r.updateProjectionMatrix(),e.render(s,r),this.icons[d]=n.toDataURL(),s.remove(g)}const o=Fl(this.scene);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-19,right:19,top:18,bottom:-18}),o.shadow.bias=-7e-4,o.shadow.normalBias=.035,this.scene.add(this.environment.model);const a=new ce(new ts(150,150),new Zg({opacity:.18}));a.rotation.x=-Math.PI/2,a.position.y=-Ta-.04,a.receiveShadow=!0,this.scene.add(a),he.forEach((d,g)=>{const _=new Gt;V(_,"#8b876c",0,.092,0,.99,1.04,.18,8),V(_,"#ded0a6",0,.2,0,.9,.97,.14,8),V(_,"#afa784",0,.282,0,.72,.75,.04,8);const p=Be(_);p.position.set(d.x,0,d.z),this.scene.add(p);const m=document.createElement("button");m.className="marker",m.setAttribute("aria-label","建造点 "+(g+1)),m.textContent="+",t.append(m),m.onclick=v=>{const x=m.getBoundingClientRect(),M=Math.hypot(v.clientX-x.left-x.width/2,v.clientY-x.top-x.height/2);v.detail&&M>8&&this.hitsHero(v.clientX,v.clientY,8)?this.selectHero():this.select(g)},this.markers.push(m)});for(let d=0;d<this.entrances.length;d++){const g=document.createElement("button");g.type="button",g.className="wave-entry",g.hidden=!0,g.onclick=()=>this.callWave(),t.append(g),this.waveMarkers.push(g)}const c=new di({color:16374386,transparent:!0,opacity:.85,depthWrite:!1});this.ring=new ce(new Cr(.978,1,80),c),this.ring.rotation.x=-Math.PI/2,this.scene.add(this.ring);for(const d of yr)this.resources.set(d,ar(!0,"soldier",1,void 0,d));const l=new Gt;u1(l,0,0,0,"#49869a"),this.resources.set("rallyFlag",Be(l));for(const d of["soldier","pike","hammer"])this.resources.set(d,ar(!1,d));const h=new Gt,f=new ts(1,1);for(const d of[3426361,9820787]){const g=Bl(f,d,!1);g.renderOrder=10+h.children.length,h.add(g)}this.resources.set("allyBar",h);const u=new di({color:16776688});for(const d of Object.keys(Kn)){const g=Be(Cl(d)),_=g.clone();_.traverse(p=>{p instanceof ce&&(p.material=u)}),this.resources.set(d,g),this.resources.set("white-"+d,_)}for(const[d,g]of Object.entries({arrow:12753478,mage:12814591,cannon:4279883}))this.resources.set(d,new ce(new Or(d==="arrow"?.082:.15),new di({color:g})));for(const[d,g]of Object.entries({blast:16747060,burst:16756038,heal:7332003,kill:16768113,build:16504193,shield:9165294,move:12971681,leak:16737619})){const _=new ce(new Cr(.8,1,28),new di({color:g,side:ze,transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,this.resources.set("fx"+d,_)}for(const[d,g]of[["bar",4540736],["health",13588807]]){const _=Bl(f,g,!0);_.renderOrder=d==="bar"?8:9,this.resources.set(d,_)}this.inputs(),this.camera.zoom=1.15,new ResizeObserver(()=>this.resize()).observe(t),this.resize()}selectAnchor(t){const e=this.markers[t];e&&this.anchor(parseFloat(e.style.left)||50,parseFloat(e.style.top)||50)}hitsHero(t,e,n){if(!this.heroPosition||this.aim||this.heroSelected||this.host.classList.contains("mission-home"))return!1;const s=this.heroPosition,r=this.host.getBoundingClientRect(),o=new L(s.x,.07,s.z).project(this.camera),a=new L(s.x,.07+1.8*Ne,s.z).project(this.camera),c=r.left+(1+o.x)*r.width/2,l=r.top+(1-a.y)*r.height/2,h=r.top+(1-o.y)*r.height/2,f=Math.max(n,(h-l)*.45+n*.35);return Math.hypot(t-c,e-tn.clamp(e,l,h))<=f}findHeroPath(t,e){return this.environment.findHeroPath(t,e)}frameMissionPreview(){this.camera.zoom=.765,this.zoomCenter.x=.36/this.camera.zoom,this.resize()}startBattleIntro(){this.introElapsed=matchMedia("(prefers-reduced-motion: reduce)").matches?zl:0}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.feedback.resize(t,e,this.renderer.getPixelRatio()),this.updateCamera(t/e))}updateCamera(t){const e=Ol+this.angle,n=Math.cos(e),s=Math.sin(e),r=Math.max(...this.environment.rim.map(c=>Math.abs(c.x*n-c.z*s))),o=Math.max(25.42,2*r/(.92*t));Object.assign(this.camera,{left:(this.zoomCenter.x-1)*o*t/2,right:(this.zoomCenter.x+1)*o*t/2,top:(this.zoomCenter.y+1)*o/2,bottom:(this.zoomCenter.y-1)*o/2,near:.1,far:100});const a=Math.hypot(30,15);this.camera.position.set(a*Math.sin(e),.11+a*Math.tan(tn.degToRad(34.5)),a*Math.cos(e)),this.camera.lookAt(0,.11,0),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}point(t,e){const n=this.host.getBoundingClientRect();this.ray.setFromCamera(new ot((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.camera);const s=new L;return this.ray.ray.intersectPlane(this.plane,s),Kt(s.x,s.z)}inputs(){const t=this.renderer.domElement,e=()=>this.host.classList.contains("mission-home");t.oncontextmenu=u=>u.preventDefault(),this.host.addEventListener("wheel",u=>{if(u.target!==t&&!(u.target instanceof Element&&u.target.closest(".marker"))||(u.preventDefault(),e()))return;this.introElapsed=null;const d=this.host.getBoundingClientRect(),g=u.deltaMode===WheelEvent.DOM_DELTA_LINE?16:u.deltaMode===WheelEvent.DOM_DELTA_PAGE?d.height:1,_=this.camera.zoom,p=tn.clamp(_*Math.exp(-u.deltaY*g*.0018),.6,3);if(_===p)return;const m=1/_-1/p;this.zoomCenter.x+=((u.clientX-d.left)/d.width*2-1)*m,this.zoomCenter.y+=(1-(u.clientY-d.top)/d.height*2)*m,this.zoomCenter.clampScalar(-.9,.9),this.camera.zoom=p,this.updateCamera(d.width/d.height),this.aim&&(this.hover=this.point(u.clientX,u.clientY))},{passive:!1});const n=u=>bs.some(({points:d})=>d.slice(1).some((g,_)=>{const p=d[_],m=g.x-p.x,v=g.z-p.z,x=Math.max(0,Math.min(1,((u.x-p.x)*m+(u.z-p.z)*v)/(m*m+v*v||1)));return Math.hypot(u.x-p.x-x*m,u.z-p.z-x*v)<.96}));let s=null,r=0,o=0;const a=new Map;let c=null;const l=()=>{if(c=null,a.size!==2)return;const[u,d]=[...a.values()];c={span:Math.max(1,It(u,d)),bearing:Math.atan2(d.z-u.z,d.x-u.x),zoom:this.camera.zoom,yaw:this.angle,center:this.zoomCenter.clone()}},h=u=>u.target===t||u.target===document.body;document.body.addEventListener("pointerdown",u=>{if(u.button!==0||((h(u)||u.target instanceof Element&&u.target.closest(".marker"))&&(this.introElapsed=null),!h(u)))return;u.target.setPointerCapture(u.pointerId),this.pointer.set(u.pointerId,Kt(u.clientX,u.clientY)),this.moved=this.pointer.size>1,u.pointerType==="touch"&&(a.set(u.pointerId,Kt(u.clientX,u.clientY)),l());const d=this.point(u.clientX,u.clientY),g=u.target!==t||!n(d)&&he.every(_=>It(_,d)>=1.15);s=null,g&&!this.moved&&!this.aim&&this.selected<0&&(e()?s=u.pointerType==="mouse"&&u.shiftKey?null:"rotate":u.pointerType==="mouse"?s=u.shiftKey?"pan":"rotate":s=u.shiftKey?"rotate":"pan",r=u.clientX,o=u.clientY)}),document.body.addEventListener("pointermove",u=>{u.target===t&&(this.hover=this.point(u.clientX,u.clientY));const d=this.pointer.get(u.pointerId);if(d){if(a.has(u.pointerId)&&a.set(u.pointerId,Kt(u.clientX,u.clientY)),c){const[g,_]=[...a.values()],p=this.host.getBoundingClientRect();this.angle=c.yaw+Math.atan2(_.z-g.z,_.x-g.x)-c.bearing,e()||(this.camera.zoom=tn.clamp(c.zoom*It(g,_)/c.span,.6,3),this.zoomCenter.copy(c.center).multiplyScalar(c.zoom/this.camera.zoom)),this.updateCamera(p.width/p.height);return}if(It(d,Kt(u.clientX,u.clientY))>=6&&(this.moved=!0),this.moved&&s){const g=this.host.clientWidth,_=this.host.clientHeight,p=u.clientX-r,m=u.clientY-o;s==="rotate"?this.angle-=p*Math.PI/g:(this.zoomCenter.x-=2*p/(g*this.camera.zoom),this.zoomCenter.y+=2*m/(_*this.camera.zoom),this.zoomCenter.clampScalar(-.9,.9)),r=u.clientX,o=u.clientY,this.updateCamera(g/_)}}});const f=u=>{this.pointer.delete(u.pointerId)&&(a.delete(u.pointerId)&&l(),this.moved=!0,s=null)};document.body.addEventListener("pointercancel",f),document.body.addEventListener("lostpointercapture",f),document.body.addEventListener("pointerup",u=>{if(!this.pointer.delete(u.pointerId)||(a.delete(u.pointerId)&&l(),s=null,this.moved))return;const d=this.point(u.clientX,u.clientY),g=u.target===t&&(d.x/15)**2+(d.z/9.5)**2<=1,_=g?he.findIndex(p=>It(p,d)<1.15):-1;if(this.aim){g?this.ground(d):this.dismiss();return}if(u.target===t&&this.hitsHero(u.clientX,u.clientY,u.pointerType==="mouse"?20:26)){this.selectHero();return}if(_>=0){this.select(_);return}if(this.selected>=0){n(d)&&g?this.ground(d):this.dismiss();return}if(this.heroSelected&&u.target===t){this.ground(d);return}})}take(t){let e=this.pools.get(t);e||(e=[],this.pools.set(t,e));const n=this.counts.get(t)||0;if(this.counts.set(t,n+1),!e[n]){e[n]=this.resources.get(t).clone();const s=e[n];t.startsWith("fx")&&s instanceof ce&&(s.material=s.material.clone()),this.scene.add(s)}return e[n].visible=!0,e[n]}drawAllyBar(t,e,n,s){if(this.host.classList.contains("mission-home"))return;const r=(this.camera.top-this.camera.bottom)/(this.camera.zoom*this.host.clientHeight),o=tn.clamp((s?1.4:1)/r,s?28:20,s?48:34),a=s?6:5,c=this.take("allyBar");c.quaternion.copy(this.camera.quaternion),c.position.set(t.x,.07,t.z),c.translateY(-(a/2+1)*r);const[l,h]=c.children,f=(o-2)*tn.clamp(e/n,0,1);l.scale.set(o*r,a*r,1),h.scale.set(f*r,(a-1.5)*r,1),h.position.x=(f-o+2)*r/2}updateWaveMarkers(t){const n=t.phase==="rest"||t.phase==="ready"?Ln[t.wave].reduce((o,a)=>o+a[1],0):0,s=this.entrances.length,r=t.phase==="rest"?String(Math.max(0,Math.ceil(t.rest))):"";this.waveMarkers.forEach((o,a)=>{const c=(a-t.seq%s+s)%s;if(o.hidden=c>=n,o.hidden)return;const l=this.entrances[a],h=new L(l.x,.5,l.z).project(this.camera);o.style.left=`clamp(24px, ${(h.x+1)*50}%, calc(100% - 24px))`,o.style.top=`clamp(46px, ${(1-h.y)*50}%, calc(100% - 7px))`,o.style.setProperty("--remaining",(t.phase==="rest"?t.rest/oe.rest:1)*100+"%"),o.disabled=t.paused,o.textContent!==r&&(o.textContent=r);const f="入口 "+(a+1)+"，"+(r?"剩余 "+r+" 秒，提前":"")+"开始第 "+(t.wave+1)+" 波";o.title!==f&&(o.title=f,o.setAttribute("aria-label",f))})}draw(t,e){if(this.introElapsed!==null){this.introElapsed+=e;const a=tn.smoothstep(this.introElapsed,0,zl);this.angle=-Ol*a,this.camera.zoom=tn.lerp(1.15,1.38,a),this.zoomCenter.x=.05*a/this.camera.zoom,this.updateCamera(this.host.clientWidth/this.host.clientHeight),a===1&&(this.introElapsed=null)}this.feedback.shakeCamera(),this.host.classList.contains("mission-home")||this.updateWaveMarkers(t),t.time!==this.lastEnvironmentTime&&(this.environment.update(t.time),this.lastEnvironmentTime=t.time),this.counts.clear(),he.forEach((a,c)=>{const l=t.slots[c],h=l?l.type+l.level+(l.branch??""):"";if(this.keys[c]!==h){const d=this.structures[c];if(d&&(this.scene.remove(d),d.traverse(g=>{g instanceof ce&&g.geometry.dispose()})),this.structures[c]=null,l){const g=Be(Al(l.type,l.level,l.branch));g.scale.setScalar(Xl),g.position.set(a.x,.28,a.z),this.structures[c]=g,this.scene.add(g)}this.keys[c]=h}const f=new L(a.x,l?1.15:.39,a.z).project(this.camera),u=this.markers[c];c===this.selected&&this.anchor((f.x+1)*50,(1-f.y)*50),u.style.left=(f.x+1)*50+"%",u.style.top=(1-f.y)*50+"%",u.classList.toggle("built",!!l),u.classList.toggle("chosen",c===this.selected),u.classList.toggle("off",this.aim),u.title=(l?l.branch===void 0?ue[l.type].name:ms[l.type][l.branch].name:"建造点")+" "+(c+1)});const n=this.selected>=0&&!this.aim,s=this.aim?this.hover:he[this.selected];if(this.ring.visible=!!s&&(n||this.aim),this.ring.visible&&s){this.ring.position.set(s.x,.12,s.z);const a=t.slots[this.selected];this.ring.scale.setScalar(this.aim?3:a?Sr(a):this.previewRange||1.2)}if(this.host.classList.contains("mission-home")){this.heroPosition=null,this.renderer.render(this.scene,this.camera);return}for(const a of t.enemies){const c=this.feedback.contact(a.id),l=this.take(c&&c.age<.075?"white-"+a.type:a.type);if(l.position.set(a.p.x,(a.type==="bat"?1.05:.07)+Math.abs(Math.sin(t.time*7+a.id))*.07,a.p.z),l.rotation.y=a.facing,this.feedback.pose(l,c),a.hp<a.max||a.type==="king"){const h=a.type==="king"?3.4:a.type==="stone"?2:1.6;for(const f of["bar","health"]){const u=this.take(f);u.position.copy(l.position),u.position.y+=h*Ne+(f==="health"?.009:0),u.quaternion.copy(this.camera.quaternion),u.scale.set((f==="bar"?1:tn.clamp(a.hp/a.max,0,1))*Ne,.092,1),f==="health"&&u.translateZ(.015)}}}for(const a of this.feedback.deathPoses()){if(!a.lethal||a.age>=.215)continue;const c=this.take(a.age<.075?"white-"+a.type:a.type);c.position.set(a.p.x,a.type==="bat"?1.05:.07,a.p.z),c.rotation.y=a.facing,this.feedback.pose(c,a)}const r=t.hero;if(this.heroPosition=r.hp>0?r.p:null,r.hp>0){const a=r.p,c=this.take(t.heroId);if(c.position.set(a.x,.07,a.z),c.scale.setScalar(Ne),c.rotation.y=r.facing,Rl(c,t.heroId==="forge"?"hammer":t.heroId==="frost"?"pike":"soldier",r,t.time),this.drawAllyBar(a,r.hp,t.profile.hp,!0),this.heroSelected){const l=this.take("fxmove");l.material.opacity=1,l.position.set(a.x,.09,a.z),l.scale.setScalar(.88*Ne)}}const o=new Set;t.armies.forEach(a=>{var f;if(a.march&&!o.has(a.home)){o.add(a.home);const u=Ee(a.march.goal,a.march.goalLane),d=this.take("rallyFlag");d.position.set(u.x,.07,u.z),d.rotation.y=this.camera.rotation.y}if(a.hp<=0)return;const c=(f=t.slots[a.home])==null?void 0:f.branch,l=a.level===1?a.role:a.role+a.level+(c??"");this.resources.has(l)||this.resources.set(l,ar(!1,a.role,a.level,c));const h=this.take(l);h.position.set(a.stance.x,.06,a.stance.z),h.scale.setScalar(.65*Ne),h.rotation.y=a.facing,Rl(h,a.role,a,t.time),this.drawAllyBar(a.stance,a.hp,oe.soldierHP*a.level,!1)});for(const a of t.shots){if(a.type==="barracks")continue;const c=a.t/a.duration,l=a.type+a.level+(a.branch??"");if(!this.resources.has(l)){const f=this.resources.get(a.type);this.resources.set(l,new ce(f.geometry,new di({color:Aa(a.type,a.level,a.branch)})))}const h=(a.type==="mage"?3:0)+(a.level-1)*2;for(let f=0;f<=h;f++){const u=Math.max(0,c-f*.045),d=this.take(l);d.position.set(a.a.x+(a.b.x-a.a.x)*u,(a.launchHeight??Io)*(1-u)+.68*Ne*u+(a.type==="cannon"?2.6:.36)*Math.sin(Math.PI*u),a.a.z+(a.b.z-a.a.z)*u);const g=(1-f/(h+1))*(1+.16*(a.level-1));a.type==="arrow"?(d.lookAt(a.b.x,.68*Ne,a.b.z),d.scale.set(.55*g,.55*g,(a.branch===1?5:3.6)*g)):(d.scale.setScalar(g),a.type==="mage"&&a.level>=3&&f>0&&(d.position.x+=.16*Math.cos(12*u+f),d.position.y+=.16*Math.sin(12*u+f)))}}for(const a of t.fx){const c=this.take("fx"+a.type),l=a.age/Ia;c.material.opacity=1-tn.smoothstep(l,.22,1),c.position.set(a.p.x,.12+a.age*.15,a.p.z),c.scale.setScalar(.22+(a.type==="blast"?4.5:a.type==="shield"?4:2.2)*.7*(1-(1-l)**3))}this.pools.forEach((a,c)=>{for(let l=this.counts.get(c)||0;l<a.length;l++)a[l].visible=!1}),this.renderer.render(this.scene,this.camera),this.feedback.draw(t.fx)}}const G1={arrow:["triangle",960,270,.075,3400,.028],mage:["sine",360,1080,.15,0,.036],cannon:["triangle",135,36,.2,950,.065],melee:["triangle",530,160,.08,2600,.03],claw:["sawtooth",260,90,.065,1850,.019],shield:["triangle",740,185,.15,2200,.04],blast:["sawtooth",310,54,.18,1150,.034]},W1={arrow:["triangle",310,78,.085,1700,.053],mage:["sine",790,212,.135,2700,.047],cannon:["triangle",104,34,.205,1250,.074],melee:["square",170,56,.075,2050,.031],claw:["triangle",210,65,.09,1700,.036],shield:["triangle",230,61,.14,1300,.061],blast:["triangle",95,29,.25,1050,.08]};class X1{play(t,e){const[n,s]=e.split("-"),r=(n==="hurt"?W1:G1)[s];if(!r)return;const[o,a,c,l,h,f]=r,u=t.currentTime,d=t.createGain(),g=t.createOscillator();if(d.gain.setValueAtTime(1e-4,u),d.gain.exponentialRampToValueAtTime(f,u+.003),d.gain.exponentialRampToValueAtTime(1e-4,u+l),g.type=o,g.frequency.setValueAtTime(a,u),g.frequency.exponentialRampToValueAtTime(c,u+l),g.connect(d).connect(t.destination),g.start(u),g.stop(u+l+.004),g.onended=()=>{g.disconnect(),d.disconnect()},!h)return;if(!this.noise){this.noise=t.createBuffer(1,Math.ceil(t.sampleRate*.3),t.sampleRate);const v=this.noise.getChannelData(0);for(let x=0;x<v.length;x++)v[x]=Math.random()*2-1}const _=t.createBufferSource(),p=t.createBiquadFilter(),m=t.createGain();_.buffer=this.noise,p.type=n==="hurt"?"lowpass":"bandpass",p.frequency.setValueAtTime(h,u),p.frequency.exponentialRampToValueAtTime(h*.28,u+l),m.gain.setValueAtTime(f*.9,u),m.gain.exponentialRampToValueAtTime(1e-4,u+l*.82),_.connect(p).connect(m).connect(t.destination),_.start(u),_.stop(u+l),_.onended=()=>{_.disconnect(),p.disconnect(),m.disconnect()}}}class q1{constructor(){this.best=0,this.sound=!0,this.last=new Map,this.combatAudio=new X1,this.records={};try{const t=JSON.parse(localStorage.getItem("frontier.watch")||"{}");this.records=t.schemaVersion===2&&t.records&&typeof t.records=="object"?t.records:{outpost:t.best||0},this.sound=t.sound!==!1,this.best=this.bestFor(Ct.id)}catch{}}bestFor(t){return Math.max(0,Math.min(3,Number(this.records[t])||0))}save(t){try{const e=JSON.parse(localStorage.getItem("frontier.watch")||"{}");e.schemaVersion===2&&Object.assign(this.records,e.records)}catch{}this.best=Math.max(this.best,this.bestFor(Ct.id),t),this.records[Ct.id]=this.best;try{localStorage.setItem("frontier.watch",JSON.stringify({schemaVersion:2,records:this.records,sound:this.sound}))}catch{}}toggle(){this.sound=!this.sound,this.save(this.best),this.play("build")}play(t){var e;if(!(!this.sound||!((e=navigator.userActivation)!=null&&e.hasBeenActive)))try{const n=this.audio??(this.audio=new AudioContext);n.state==="suspended"&&n.resume();const s=t.startsWith("attack-")?"attack":t.startsWith("hurt-")?"hurt":"event",r=s+(t.endsWith("-blast")||t.endsWith("-cannon")?"-heavy":"");if(n.currentTime-(this.last.get(r)??-1)<.055)return;if(this.last.set(r,n.currentTime),s!=="event"){this.combatAudio.play(n,t);return}const o=n.createOscillator(),a=n.createGain();o.type=t==="burst"||t==="blast"?"triangle":"sine",o.frequency.value={build:470,kill:620,wave:305,burst:95,blast:75,heal:740,leak:145}[t]||410,o.frequency.exponentialRampToValueAtTime(o.frequency.value*(t==="build"?1.6:.6),n.currentTime+.13),a.gain.setValueAtTime(.037,n.currentTime),a.gain.exponentialRampToValueAtTime(2e-4,n.currentTime+.19),o.connect(a).connect(n.destination),o.start(),o.stop(n.currentTime+.2)}catch{}}}const Bt=i=>document.getElementById(i);document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=Yi(i.dataset.icon));const nn=window.frontierPlatform??new q1;let rt=new Kl(La(),Mr(Pa(nn))),rn=-1,es="",Ra=!1;const $t=new V1(Bt("map")),Ps=Bt("dialog"),mn=new Qh(Bt("wheel"),Bt("catalog"),$t.icons),ec=[...rt.profile.skills,"王国援军","皇家轰炸"],Y1=[...rt.profile.icons,"army","bomb"],j1=[...rt.profile.tips,"点选道路，召唤三名临时士兵","点选区域，造成范围伤害"];Bt("map").setAttribute("aria-label",Ct.name+"战场");document.title=Ct.name+" · 微境王国";const Po=je[je.indexOf(Ct)+1],Qn=new URLSearchParams(location.search).get("level")!==Ct.id;let Oh="";function nc(i){if(!je.some(e=>e.id===i))return;const t=new URL(location.href);t.searchParams.delete("preview"),t.hash="",t.searchParams.set("level",i),location.assign(t.href)}function zh(){rt.findHeroPath=(i,t)=>$t.findHeroPath(i,t),$t.feedback.reset(),rt.onAttack=i=>$t.feedback.attack(i),rt.onImpact=i=>$t.feedback.impact(i),rt.onChange=Je,rt.onSound=i=>nn.play(i)}function ei(){$t.heroSelected=!1,mn.close(),rn=-1}function K1(){return{ready:"战前布防",rest:"波间休整",fight:"交战中",win:"守望成功",lose:"防线失守"}[rt.phase]}function Bh(){Bt("hp").innerHTML=rt.hp+"<em> / 20</em>",Bt("gold").textContent=String(rt.gold),Bt("hero-hp").textContent=rt.hero.hp>0?Math.ceil(rt.hero.hp)+" / "+rt.profile.hp:Math.ceil(rt.hero.dead)+" 秒后复活",Bt("hero-bar").style.width=Math.max(0,rt.hero.hp/rt.profile.hp*100)+"%",Bt("speed").textContent=rt.speed+"×",Bt("stage").textContent=rt.paused?"已暂停":K1();const i=Bt("start");i.disabled=rt.phase==="fight"||rt.ended||rt.paused,i.innerHTML=Yi(rt.phase==="fight"?"flag":"play")+(rt.phase==="ready"?"开始第一波":rt.phase==="rest"?"提前迎敌":rt.ended?"战斗结束":"第 "+rt.wave+" 波进行中"),document.querySelectorAll("[data-skill]").forEach(t=>{const e=Number(t.dataset.skill);t.disabled=rt.cd[e]>0||rt.paused||rt.ended||e<2&&rt.hero.hp<=0,t.classList.toggle("pick",rn===e),t.querySelector("span:last-of-type").textContent=rt.cd[e]>0?Math.ceil(rt.cd[e])+" 秒":ec[e]})}function Je(){var s;(rt.hero.hp<=0||rt.ended)&&($t.heroSelected=!1),Bt("hero-select").setAttribute("aria-pressed",String($t.heroSelected)),$t.selected=mn.index,$t.previewRange=mn.previewRange(rt),$t.aim=rn>=2,Bt("sound").innerHTML=Yi(nn.sound?"sound":"mute"),Bt("pause").innerHTML=Yi(rt.paused?"play":"pause"),Bh();const i=Math.min(9,Math.max(0,rt.phase==="fight"||rt.ended?rt.wave-1:rt.wave));Bt("wave-num").innerHTML=String(i+1).padStart(2,"0")+" <em>/ 10</em>",Bt("progress").innerHTML=Ln.map((r,o)=>'<i class="'+(o<i?"done":o===i?"active":"")+'"></i>').join("");const t=new Map;Ln[i].forEach(([r,o])=>t.set(r,(t.get(r)||0)+o));const e=((s=Ln[i].find(r=>r[0]==="king"))==null?void 0:s[0])||Ln[i][0][0];Bt("enemy-info").innerHTML='<img alt="" src="'+$t.icons[e]+'"><span><small>'+(rt.phase==="fight"?"来袭敌军":"敌军预告")+"</small><br>"+Array.from(t,([r,o])=>Kn[r].name+" ×"+o).join(" · ")+"</span>";const n=mn.render(rt);Bt("map-tip").textContent=n||(rn>=0?"选择"+ec[rn]+"的目标位置":$t.heroSelected?"点击道路或空地移动"+rt.profile.name:""),Bt("map-tip").hidden=!Bt("map-tip").textContent,rt.ended&&!Ra&&(Ra=!0,nn.save(rt.stars),zn("result"))}$t.selectHero=()=>{rt.ended||rt.paused||rt.hero.hp<=0||Qn||(ei(),$t.heroSelected=!0,Je())};Bt("hero-select").onclick=$t.selectHero;$t.select=i=>{rt.ended||rt.paused||(rn=-1,$t.heroSelected=!1,mn.select(i),$t.selectAnchor(i),Je())};$t.anchor=(i,t)=>{const e=Bt("wheel").style;e.setProperty("--x",i+"%"),e.setProperty("--y",t+"%")};$t.dismiss=()=>{ei(),Je()};$t.ground=i=>{var t;if(mn.index>=0){if(((t=rt.slots[mn.index])==null?void 0:t.type)==="barracks"&&!rt.rally(mn.index,i)){Bt("map-tip").textContent="超出集结范围，请点击圈内道路",Bt("map-tip").hidden=!1;return}ei()}else if(rn>=2)rt.skill(rn,i),ei();else if($t.heroSelected){const e=$t.findHeroPath(rt.hero.p,i);if(!e.length){Bt("map-tip").hidden=!1,Bt("map-tip").textContent="此处无法到达，请选择道路或空地";return}rt.move(e),$t.heroSelected=!1}Je()};Bt("dismiss").onclick=()=>{ei(),Je()};Bt("catalog").onclick=i=>{const t=i.target.closest("button");t&&!t.disabled&&(mn.act(rt,t.dataset.act),Je())};Bt("intel").onclick=()=>{const i=Bt("enemy-info");i.hidden=!i.hidden,Bt("intel").setAttribute("aria-expanded",String(!i.hidden))};function kh(i){rt.paused||rt.ended||rt.cd[i]>0||($t.heroSelected=!1,mn.close(),i<2?(rn=-1,rt.skill(i)):rn=rn===i?-1:i,Je())}ec.forEach((i,t)=>{const e=document.createElement("button");e.dataset.skill=String(t),e.className="skill",e.title=i+" · "+j1[t]+"（"+oe.skillCD[t]+" 秒冷却）",e.innerHTML='<span class="skill-icon">'+Yi(Y1[t])+"</span><span>"+i+"</span><kbd>"+["Q","W","1","2"][t]+"</kbd>",e.onclick=()=>kh(t),Bt(t<2?"hero-skills":"tactics").append(e)});function zn(i){i==="campaign"&&(Oh=es),ei(),Je(),es=i,!rt.ended&&!rt.paused&&rt.pause();const t=Bt("modal");let e="",n="";i==="campaign"?(e="选择地图",n=(rt.ended||rt.phase==="ready"&&rt.slots.every(s=>!s)?"":"<p>进入其他关卡将结束当前驻防。</p>")+je.map(s=>{var c;const o=[s.road,...(s.approaches??[]).map(l=>[...l,s.road[0]])].map(l=>'<polyline points="'+l.map(([f,u])=>f+15+","+(u+9)).join(" ")+'" />').join(""),a=((c=nn.bestFor)==null?void 0:c.call(nn,s.id))??(s.id===Ct.id?nn.best:0);return'<button class="mission-card" data-level="'+s.id+'" '+(!Qn&&s.id===Ct.id?"disabled":"")+'><svg aria-hidden="true" viewBox="0 0 30 18" fill="none" stroke="#ba9a59" stroke-width="1.5" stroke-linejoin="round">'+o+"</svg><span><strong>"+s.name+"</strong><small>"+s.brief+"</small></span><b>"+(a?"★".repeat(a):!Qn&&s.id===Ct.id?"当前":"进入")+"</b></button>"}).join("")):i==="guide"?(e="守望手册",n="<p>守住当前关卡的 10 波进攻。在暂停菜单中选择「选择地图」可切换战场。点击空塔位，在圆盘上选择塔型，再点同一按钮确认建造。点击已建塔，上方升级，三级可从两个方向中选择一个进阶，下方出售，均需再次点击确认。点空白处或按 Esc 收起圆盘。</p><p>箭塔与法师塔可对空。法师对付重甲，炮塔清理集群，兵营士兵拦截地面敌人。</p><p>鼠标在空白处按住左键左右拖动可旋转地图，按住 Shift 加左键拖动可平移。触屏上单指拖动战场空白处可平移，双指转动可旋转，张开或捏合可缩放。先点击英雄或其头像，再点击道路或空地移动。Q、W 释放英雄技能，按 1 或 2 再点击战场释放援军或轰炸。出兵口的圆环显示下一波倒计时，点击圆环或按空格可提前迎敌。Esc 暂停。</p>"):i==="result"?(e=rt.stars?Ct.name+"守住了":"防线失守",n='<div class="stars">'+"★".repeat(rt.stars)+"☆".repeat(3-rt.stars)+"</div><p>王国生命 "+rt.hp+" / 20　击败 "+rt.kills+" 名敌人<br>战斗波次 "+rt.wave+" / 10　历史最佳 "+nn.best+" 星</p>"):i==="restart"?(e="重新驻防？",n="<p>本局将结束，重新从 500 金币和第一波开始。</p>"):(e="战斗已暂停",n="<p>"+Ct.name+" · 第 "+rt.wave+" / 10 波<br>王国生命 "+rt.hp+"　王国金币 "+rt.gold+"</p>"),t.innerHTML="<h2>"+e+"</h2>"+n+(i==="campaign"?Qn?"":'<button class="secondary" data-action="back">返回</button>':i==="result"?(rt.stars&&Po?'<button class="primary" data-level="'+Po.id+'">下一关 · '+Po.name+"</button>":"")+'<button class="secondary" data-action="home">返回首页</button><button class="secondary" data-action="campaign">选择地图</button><button class="secondary" data-action="reset">再次驻防</button>':i==="restart"?'<button class="primary" data-action="reset">重新开始</button><button class="secondary" data-action="resume">返回战场</button>':'<button class="primary" data-action="resume">返回战场</button>'+(i==="pause"?'<button class="secondary" data-action="home">返回首页</button><button class="secondary" data-action="campaign">选择地图</button><button class="secondary" data-action="restart">重新驻防</button>':"")),Ps.open||Ps.showModal()}function Hh(){if(Qn){nc(Ct.id);return}rt.ended?zn("result"):Oh==="pause"?zn("pause"):ic()}function ic(){rt.ended||(es="",Ps.close(),rt.paused&&rt.pause())}function Z1(){Ps.close(),es="",rt=new Kl(La(),Mr(Pa(nn))),Ra=!1,ei(),zh(),Je()}Bt("modal").onclick=i=>{const t=i.target.closest("button");if(!t||t.disabled)return;if(t.dataset.level){nc(t.dataset.level);return}const e=t.dataset.action;e==="home"&&J1(),e==="campaign"&&zn("campaign"),e==="back"&&Hh(),e==="reset"&&Z1(),e==="resume"&&ic(),e==="restart"&&zn("restart")};Ps.oncancel=i=>{i.preventDefault(),es==="campaign"?Hh():ic()};function J1(){if(!rt.ended&&(rt.phase!=="ready"||rt.slots.some(Boolean))&&!window.confirm("返回首页将结束本次驻防，确定离开吗？")){Pr=performance.now();return}const t=new URL(location.href);t.searchParams.delete("level"),t.searchParams.set("preview",Ct.id),location.assign(t.href)}Bt("help").onclick=()=>zn("guide");Bt("pause").onclick=()=>zn("pause");Bt("speed").onclick=()=>rt.toggleSpeed();$t.callWave=()=>rt.start();Bt("start").onclick=$t.callWave;Bt("sound").onclick=()=>{nn.toggle(),Je()};document.onkeydown=i=>{if(Qn||i.repeat||es)return;const t=i.key.toLowerCase();t==="escape"&&($t.heroSelected||rn>=0||mn.index>=0?(ei(),Je()):zn("pause")),t===" "&&(i.preventDefault(),rt.start());const e=["q","w","1","2"].indexOf(t);e>=0&&kh(e)};Bt("hero-img").setAttribute("src",$t.icons[rt.heroId]);Bt("hero-img").setAttribute("alt",rt.profile.name);Bt("hero-label").textContent=rt.profile.name;Bt("hero-select").setAttribute("aria-label","选择"+rt.profile.name);zh();Je();if(Qn){const i=je.indexOf(Ct);Bt("map").classList.add("mission-home"),document.title="选择关卡 · 边境守望",Bt("map").setAttribute("aria-label",Ct.name+"立体地图预览"),Bt("mission-home").hidden=!1,$t.frameMissionPreview(),Kh(nn,$t.icons),Bt("deploy").setAttribute("aria-label","进入"+Ct.name+"驻防");for(const[t,e]of[["previous-map",-1],["next-map",1]]){const n=je[(i+e+je.length)%je.length],s=new URL(location.href);s.searchParams.delete("level"),s.searchParams.set("preview",n.id);const r=Bt(t);r.href=s.href,r.setAttribute("aria-label","预览"+n.name)}Bt("deploy").onclick=()=>nc(Ct.id),$t.ground=()=>{},$t.select=()=>{}}else $t.startBattleIntro();let Pr=performance.now(),ps=0,kl=0;document.addEventListener("visibilitychange",()=>{Pr=performance.now(),ps=0,document.hidden&&rt.phase==="fight"&&!rt.paused&&zn("pause")});const $1=matchMedia("(orientation: portrait)");function Ca(i){const t=Math.min(.2,(i-Pr)/1e3);if(Pr=i,$1.matches||Qn&&Bt("battle-page").hidden){requestAnimationFrame(Ca);return}const e=!document.hidden&&!rt.paused?$t.feedback.advance(t):0;if(e>0&&!rt.ended){for(ps+=e*rt.speed;ps>=oe.step;)if(rt.step(oe.step),ps-=oe.step,$t.feedback.holding){ps=0;break}}i-kl>150&&(Bh(),kl=i),$t.draw(rt,t),requestAnimationFrame(Ca)}requestAnimationFrame(Ca);
