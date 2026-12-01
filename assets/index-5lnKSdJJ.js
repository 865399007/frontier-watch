(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ui=(...i)=>[[-12,-1],[-9,-1],...i,[11,-3]],gu=[{id:"outpost",name:"林间哨站",brief:"沿森林弯道建立第一条防线，守住通往城门的最后一个转角。",seed:2318744269,grass:"#acbf7c",road:Ui([-7,-4],[-3,-4],[-1,-2],[-1,2],[-3,4],[-1,5],[3,5],[5,3],[5,-1],[7,-3]),sites:[[-8,1.1],[-5,-1.65],[-3.6,-6.05],[1,-3.6],[-4.3,1.65],[1.9,2.6],[7.35,1.45],[7,-5.25]],assaults:[]},{id:"mill",name:"溪湾磨坊",brief:"狼骑沿溪湾急转南下。在磨坊旁的回头弯设置兵营，让快骑两次经过同一片火力区。",seed:8192,grass:"#b4bc7c",road:Ui([-6,-1],[-5,2],[-6,4.7],[-3.6,5.5],[-1,4.4],[.2,.1],[1,-3.8],[3.5,-5.1],[6,-3],[7,.3],[9,.7],[10,-1]),sites:[[-7.2,1.5],[-3.2,2.8],[-3.1,-.8],[2.4,-1.1],[2.6,3.1],[4.6,-.6],[8.2,-2.4],[9.4,2.6]],assaults:[[["wolf",8,1.3,0],["goblin",8,.8,4]],[["goblin",15,.65,0],["wolf",9,.75,5]],[["wolf",15,.58,0],["orc",5,1.3,4]],[["bat",11,.8,0],["wolf",12,.75,3]],[["stone",3,4,0],["goblin",18,.5,2]],[["orc",10,1.15,0],["wolf",19,.52,4]],[["bat",17,.7,0],["wolf",18,.52,7]],[["stone",5,2.6,0],["orc",12,1,3],["wolf",15,.55,8]],[["wolf",28,.44,0],["bat",20,.58,3],["stone",4,2.7,6]],[["king",1,1,3],["wolf",26,.48,0],["orc",14,.88,5],["bat",17,.65,10]]]},{id:"stones",name:"古环遗迹",brief:"敌军绕石环行进。法师塔可从环内持续打击重甲，炮塔适合守住兽人聚集的入口。",seed:15177,grass:"#b6ada2",road:Ui([-6,-.7],[-5,-3.6],[-2.8,-5.3],[2,-5.6],[5.1,-4],[6,-.4],[4.4,3.4],[1.2,4.9],[-2.5,3.8],[-3.8,1.5],[-2,.2],[1.5,-.2],[4.6,1.4],[7.4,2.4],[9,.5]),sites:[[-7.1,-3.3],[-3.1,-2.4],[1.8,-3.5],[3.6,-2.1],[-1.2,2.2],[2.1,2.25],[7.8,-1.2],[10,2.3]],assaults:[[["orc",5,1.7,0],["goblin",9,.93,2]],[["orc",8,1.35,0],["wolf",7,1,5]],[["stone",2,6,0],["goblin",15,.7,2]],[["orc",13,.9,0],["bat",8,1,3]],[["stone",4,3.2,0],["orc",8,1.1,4]],[["orc",16,.82,0],["wolf",13,.74,5]],[["bat",19,.62,0],["stone",5,2.6,3]],[["stone",7,2.2,0],["goblin",23,.45,1],["orc",12,.85,6]],[["orc",23,.68,0],["stone",7,2,2]],[["king",1,1,5],["stone",8,2.15,0],["orc",20,.75,3],["bat",15,.8,10]]]},{id:"beacon",name:"烽火山口",brief:"敌军穿过山脊的两段折返路，蝙蝠与地面队伍交错抵达。沿中段展开防空，留一座塔守住出口。",seed:32093,grass:"#c1ccd1",road:Ui([-6.5,-3.7],[-3.7,-5],[.3,-4.6],[2,-2.8],[-.5,-1.3],[-4.8,.4],[-5.7,2.5],[-3.4,4.9],[.6,5.2],[3.4,3.1],[3.6,.4],[5.5,-1.1],[7.7,-.8]),sites:[[-6.4,-1],[-3.5,-2.9],[2,-.6],[-1.8,1.25],[-.6,3.2],[1.5,2.05],[5.6,1.4],[7.8,-3.15]],assaults:[[["goblin",12,.75,0],["bat",6,1.1,4]],[["bat",12,.79,0],["wolf",9,.83,4]],[["orc",9,1.2,0],["bat",11,.8,3]],[["wolf",19,.57,0],["goblin",14,.6,3]],[["stone",4,3.4,0],["bat",15,.66,3]],[["bat",20,.56,0],["orc",13,.9,4]],[["wolf",18,.6,0],["stone",6,2.4,2],["bat",12,.65,6]],[["bat",23,.52,0],["orc",15,.8,3],["wolf",14,.62,8]],[["stone",7,2.05,0],["bat",26,.52,2],["wolf",20,.55,5]],[["king",1,1,4],["orc",18,.77,0],["bat",28,.53,2],["stone",6,2.3,7]]]},{id:"amber",name:"琥珀矿谷",seed:17851,grass:"#c5ab7d",brief:"矿车轨道旁的发夹弯能让炮塔反复覆盖石巨人。留意从后方追上的狼骑。",road:Ui([-7,-4],[-3,-4],[0,-2],[-3,1],[-6,3],[-4,5],[2,5],[5,3],[3,0],[6,-3]),sites:[[-8,1],[-5,-2],[-1,-4.8],[-1.6,1.8],[-4,3.1],[1.6,3],[5.4,.7],[8,-1]],assaults:[[["goblin",12,.8,0],["wolf",4,1,5]],[["orc",8,1.3,0],["goblin",12,.7,4]],[["stone",2,3,0],["wolf",10,.8,4]],[["wolf",18,.7,0],["bat",8,1,6]],[["stone",4,2.8,0],["orc",10,1,5]],[["goblin",24,.48,0],["wolf",12,.8,6]],[["stone",5,2.3,0],["bat",14,.8,4]],[["orc",17,.8,0],["wolf",16,.6,6]],[["stone",7,2,0],["orc",16,.85,4]],[["king",1,1,6],["stone",5,2,0],["wolf",20,.65,7]]]},{id:"marsh",name:"萤灯湿地",seed:27534,grass:"#86aa91",brief:"芦苇水塘之间有两段长直道。蝙蝠越过驻军，需在堤岸内侧布置防空火力。",road:Ui([-7,2],[-6,4],[1,4],[3,2],[1,0],[-4,-1],[-5,-4],[-2,-5],[5,-5],[7,-2]),sites:[[-8.6,2.8],[-5,2],[-1,2],[4.5,2],[-2.6,-2.8],[0,-3.3],[4,-2.8],[8.4,-.7]],assaults:[[["wolf",9,.9,0],["bat",5,1,4]],[["goblin",14,.7,0],["bat",8,.9,4]],[["orc",8,1.2,0],["wolf",9,.8,3]],[["bat",16,.7,0],["orc",8,1,5]],[["stone",3,2.8,0],["bat",13,.85,4]],[["wolf",20,.55,0],["bat",12,.7,6]],[["orc",16,.9,0],["bat",18,.6,4]],[["stone",5,2.3,0],["wolf",14,.75,5]],[["bat",26,.56,0],["orc",18,.8,4]],[["king",1,1,5],["bat",23,.65,0],["orc",18,.8,6]]]},{id:"salt",name:"白盐风港",grass:"#d4caa5",seed:43100,brief:"南北两条盐道在码头前汇合，狼骑从两翼逼近。",road:[[-2,0],[2,3],[6,3],[8,-2],[11,-3]],approaches:[[[-12,-3],[-8,-5],[-5,-4]],[[-10,5],[-7,4],[-5,2]]],sites:[[-9,-2],[-8,2],[-2,-3],[-2,3],[2,0],[5,1],[6,-2],[9,1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,4]],[["goblin",11,.75,0],["bat",9,.9,4]],[["wolf",10,.85,0],["bat",10,.9,4]],[["goblin",13,.75,0],["wolf",11,.85,4],["bat",11,.9,8]],[["wolf",12,.85,0],["goblin",14,.75,4]],[["goblin",15,.75,0],["bat",13,.9,4]],[["wolf",14,.85,0],["bat",14,.9,4]],[["goblin",17,.75,0],["wolf",15,.85,4],["bat",15,.9,8]],[["wolf",16,.85,0],["goblin",18,.75,4]],[["goblin",19,.75,0],["bat",17,.9,4],["king",1,1,7]]]},{id:"kiln",name:"赤陶窑场",grass:"#c39775",seed:43951,brief:"三条运陶道汇入窑场，留住重甲队伍再用炮塔集中打击。",road:[[0,1],[3,4],[6,2],[5,-2],[11,-3]],approaches:[[[-10,-5],[-6,-4],[-3,-1]],[[-12,0],[-7,0],[-4,1]],[[-9,6],[-5,5],[-2,3]]],sites:[[-9,-2],[-7,3],[-2,-3],[-2,5],[2,0],[6,4],[7,-4],[8,1]],assaults:[[["orc",5,1.2,0],["stone",2,2.7,4]],[["stone",2,2.7,0],["goblin",11,.75,4]],[["orc",7,1.2,0],["goblin",12,.75,4]],[["stone",3,2.7,0],["orc",8,1.2,4],["goblin",13,.75,8]],[["orc",9,1.2,0],["stone",4,2.7,4]],[["stone",4,2.7,0],["goblin",15,.75,4]],[["orc",11,1.2,0],["goblin",16,.75,4]],[["stone",5,2.7,0],["orc",12,1.2,4],["goblin",17,.75,8]],[["orc",13,1.2,0],["stone",6,2.7,4]],[["stone",6,2.7,0],["goblin",19,.75,4],["king",1,1,7]]]},{id:"orchid",name:"紫藤庭院",grass:"#afb58c",seed:44802,brief:"两条花径从庭院两端绕入中央，蝙蝠与步兵在花架前交汇。",road:[[1,0],[4,-3],[7,-4],[9,-2],[11,-3]],approaches:[[[-11,-4],[-7,-5],[-4,-3],[-5,-1]],[[-10,5],[-5,3],[-2,5],[1,3]]],sites:[[-9,-2],[-7,2],[-2,-3],[-2,3],[3,1],[3,4],[7,-1],[10,0]],assaults:[[["bat",8,.9,0],["wolf",8,.85,4]],[["wolf",9,.85,0],["orc",6,1.2,4]],[["bat",10,.9,0],["orc",7,1.2,4]],[["wolf",11,.85,0],["bat",11,.9,4],["orc",8,1.2,8]],[["bat",12,.9,0],["wolf",12,.85,4]],[["wolf",13,.85,0],["orc",10,1.2,4]],[["bat",14,.9,0],["orc",11,1.2,4]],[["wolf",15,.85,0],["bat",15,.9,4],["orc",12,1.2,8]],[["bat",16,.9,0],["wolf",16,.85,4]],[["wolf",17,.85,0],["orc",14,1.2,4],["king",1,1,7]]]},{id:"tide",name:"潮汐灯塔",grass:"#90aaa1",seed:45653,brief:"三条堤道在灯塔下合流，守住回折的海堤就能覆盖两段主路。",road:[[-1,0],[2,-3],[5,-1],[4,3],[7,4],[9,1],[11,-3]],approaches:[[[-10,-5],[-7,-4],[-4,-2]],[[-13,0],[-8,1],[-5,0]],[[-9,6],[-6,4],[-3,3]]],sites:[[-9,-2],[-8,3],[-2,-3],[-1,3],[2,0],[7,1],[7,-2],[10,3]],assaults:[[["goblin",10,.75,0],["bat",8,.9,4]],[["bat",9,.9,0],["stone",2,2.7,4]],[["goblin",12,.75,0],["stone",3,2.7,4]],[["bat",11,.9,0],["goblin",13,.75,4],["stone",3,2.7,8]],[["goblin",14,.75,0],["bat",12,.9,4]],[["bat",13,.9,0],["stone",4,2.7,4]],[["goblin",16,.75,0],["stone",5,2.7,4]],[["bat",15,.9,0],["goblin",17,.75,4],["stone",5,2.7,8]],[["goblin",18,.75,0],["bat",16,.9,4]],[["bat",17,.9,0],["stone",6,2.7,4],["king",1,1,7]]]},{id:"crown",name:"王冠隘门",grass:"#a5a694",seed:46504,brief:"南北山道合流后绕过城墙，树王由一翼进场，另一翼仍会增援。",road:[[-3,0],[0,3],[3,3],[4,-1],[6,-4],[9,-4],[11,-3]],approaches:[[[-10,-5],[-6,-5],[-4,-3]],[[-11,4],[-7,5],[-5,2]]],sites:[[-9,-3],[-8,3],[-2,-3],[-3,3],[2,0],[5,2],[7,-2],[10,-1]],assaults:[[["stone",2,2.7,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["wolf",9,.85,4]],[["stone",3,2.7,0],["wolf",10,.85,4]],[["orc",8,1.2,0],["stone",3,2.7,4],["wolf",11,.85,8]],[["stone",4,2.7,0],["orc",9,1.2,4]],[["orc",10,1.2,0],["wolf",13,.85,4]],[["stone",5,2.7,0],["wolf",14,.85,4]],[["orc",12,1.2,0],["stone",5,2.7,4],["wolf",15,.85,8]],[["stone",6,2.7,0],["orc",13,1.2,4]],[["orc",14,1.2,0],["wolf",17,.85,4],["king",1,1,7]]]},{id:"harvest",name:"金穗风原",grass:"#c1bc88",seed:58321,brief:"两条田埂在风车前相接，狼骑快袭与密集步兵交替进场。",road:[[-2,1],[1,4],[6,4],[7,1],[4,-2],[7,-4],[12,-2]],approaches:[[[-12,-3],[-8,-4],[-6,-1]],[[-10,5],[-6,4],[-4,2]]],sites:[[-9,-2],[-7,2],[-3,-2],[-2,4],[2,-1],[4,2],[7,-2],[9,1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,3]],[["goblin",11,.75,0],["orc",6,1.2,4]],[["wolf",10,.85,0],["orc",7,1.2,5]],[["goblin",13,.75,0],["wolf",11,.85,3],["orc",8,1.2,6]],[["wolf",12,.85,0],["goblin",14,.75,4]],[["goblin",15,.75,0],["orc",10,1.2,5]],[["wolf",15,.85,0],["orc",12,1.2,3]],[["goblin",18,.75,0],["wolf",16,.85,4],["orc",13,1.2,7]],[["wolf",17,.85,0],["goblin",19,.75,5]],[["goblin",20,.75,0],["orc",15,1.2,3],["king",1,1,7]]]},{id:"observatory",name:"铜环星台",grass:"#9a9cad",seed:59294,brief:"三条石径汇向星台，空袭与重甲交替抵达，在环形主路内侧兼顾两段射界。",road:[[0,-1],[4,-4],[7,-2],[7,2],[4,4],[2,2],[0,4],[1,7]],approaches:[[[-11,-4],[-7,-5],[-3,-3]],[[-13,0],[-8,0],[-4,-1]],[[-10,5],[-6,4],[-3,1]]],sites:[[-9,-2],[-7,2],[-1,-4],[-2,3],[2,0],[5,1],[7,-4],[9,1]],assaults:[[["bat",8,.9,0],["stone",2,2.7,4]],[["stone",2,2.7,0],["wolf",9,.85,5]],[["bat",10,.9,0],["wolf",10,.85,6]],[["stone",3,2.7,0],["bat",11,.9,4],["wolf",11,.85,8]],[["bat",12,.9,0],["stone",4,2.7,5]],[["stone",4,2.7,0],["wolf",13,.85,6]],[["bat",15,.9,0],["wolf",15,.85,4]],[["stone",5,2.7,0],["bat",16,.9,5],["wolf",16,.85,9]],[["bat",17,.9,0],["stone",6,2.7,6]],[["stone",6,2.7,0],["wolf",18,.85,4],["king",1,1,7]]]},{id:"spore",name:"绯伞菌林",grass:"#9bb093",seed:60267,brief:"菌盖下的南北小径合流后绕过林中空地，在折返处拦截成群兽人。",road:[[-1,1],[2,-2],[5,-2],[6,1],[3,4],[5,6],[10,4]],approaches:[[[-12,-2],[-9,-4],[-5,-4],[-6,-1]],[[-11,4],[-8,3],[-5,5],[-3,3]]],sites:[[-9,-2],[-6,2],[-3,-2],[-1,4],[2,1],[7,3],[7,-2],[10,2]],assaults:[[["orc",5,1.2,0],["goblin",10,.75,5]],[["goblin",11,.75,0],["bat",9,.9,6]],[["orc",7,1.2,0],["bat",10,.9,7]],[["goblin",13,.75,0],["orc",8,1.2,5],["bat",11,.9,10]],[["orc",9,1.2,0],["goblin",14,.75,6]],[["goblin",15,.75,0],["bat",13,.9,7]],[["orc",12,1.2,0],["bat",15,.9,5]],[["goblin",18,.75,0],["orc",13,1.2,6],["bat",16,.9,11]],[["orc",14,1.2,0],["goblin",19,.75,7]],[["goblin",20,.75,0],["bat",18,.9,5],["king",1,1,7]]]},{id:"bell",name:"霜钟修院",grass:"#c3cecd",seed:61240,brief:"三条雪径汇到钟楼前，石巨人掩护后续狼骑。守住钟楼东侧的回头弯。",road:[[-2,-1],[0,-3],[4,-3],[3,0],[1,2],[4,4],[8,2],[12,1]],approaches:[[[-10,-5],[-7,-4],[-4,-3]],[[-13,1],[-9,0],[-5,0]],[[-9,6],[-6,4],[-4,2]]],sites:[[-9,-2],[-8,3],[-2,-4],[-2,3],[1,-1],[4,2],[6,-2],[9,0]],assaults:[[["stone",2,2.7,0],["wolf",8,.85,3]],[["wolf",9,.85,0],["orc",6,1.2,4]],[["stone",3,2.7,0],["orc",7,1.2,5]],[["wolf",11,.85,0],["stone",3,2.7,3],["orc",8,1.2,6]],[["stone",4,2.7,0],["wolf",12,.85,4]],[["wolf",13,.85,0],["orc",10,1.2,5]],[["stone",5,2.7,0],["orc",12,1.2,3]],[["wolf",16,.85,0],["stone",5,2.7,4],["orc",13,1.2,7]],[["stone",6,2.7,0],["wolf",17,.85,5]],[["wolf",18,.85,0],["orc",15,1.2,3],["king",1,1,7]]]},{id:"aerie",name:"云帆驿站",grass:"#a8b6a5",seed:62213,brief:"两路山道从西南和西北登上系留坪，地面重甲与蝙蝠混编，出口前的折弯是最后一道防线。",road:[[1,0],[4,3],[7,3],[8,0],[6,-3],[9,-4],[12,-3]],approaches:[[[-11,-4],[-7,-5],[-5,-2],[-2,-3]],[[-10,5],[-7,3],[-5,5],[-2,4],[0,2]]],sites:[[-9,-2],[-7,1],[-3,0],[0,5],[3,-1],[5,1],[9,-2],[10,1]],assaults:[[["bat",8,.9,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["stone",2,2.7,5]],[["bat",10,.9,0],["stone",3,2.7,6]],[["orc",8,1.2,0],["bat",11,.9,4],["stone",3,2.7,8]],[["bat",12,.9,0],["orc",9,1.2,5]],[["orc",10,1.2,0],["stone",4,2.7,6]],[["bat",15,.9,0],["stone",5,2.7,4]],[["orc",13,1.2,0],["bat",16,.9,5],["stone",5,2.7,9]],[["bat",17,.9,0],["orc",14,1.2,6]],[["orc",15,1.2,0],["stone",6,2.7,4],["king",1,1,7]]]},{id:"indigo",name:"靛溪染坊",grass:"#9fb6a1",seed:76101,brief:"两条布商小径汇入曲折的堤道，利用染坊前的弯道阻击狼骑。",road:[[-3,1],[0,4],[4,4],[5,1],[2,-1],[5,-4],[10,-4],[12,-2]],approaches:[[[-12,-2],[-9,-4],[-6,-4],[-5,-1]],[[-10,5],[-7,4],[-5,2]]],sites:[[-9,-2],[-8,2],[-3,-2],[-3,4],[2,1],[7,2],[7,-2],[10,-1]],assaults:[[["wolf",8,.85,0],["goblin",10,.75,3]],[["goblin",11,.75,0],["bat",9,.9,3]],[["wolf",10,.85,0],["bat",10,.9,3]],[["goblin",13,.75,0],["wolf",11,.85,3],["bat",11,.9,6]],[["wolf",12,.85,0],["goblin",14,.75,3]],[["goblin",15,.75,0],["bat",13,.9,3]],[["wolf",14,.85,0],["bat",14,.9,3]],[["goblin",17,.75,0],["wolf",15,.85,3],["bat",15,.9,6]],[["wolf",16,.85,0],["goblin",18,.75,3]],[["goblin",19,.75,0],["bat",17,.9,3],["king",1,1,7]]]},{id:"fossil",name:"巨骨旱谷",grass:"#c8af89",seed:76994,brief:"三路敌军沿化石谷聚集，石巨人与重甲步兵在狭长谷道中重叠。",road:[[0,-1],[3,1],[1,4],[4,5],[8,3],[7,0],[10,-3]],approaches:[[[-11,-4],[-7,-5],[-4,-3]],[[-13,0],[-8,1],[-5,-1]],[[-9,6],[-6,4],[-3,3]]],sites:[[-9,-2],[-8,3],[-2,-4],[-1,4],[3,-1],[5,2],[6,-2],[10,1]],assaults:[[["stone",2,2.7,0],["orc",5,1.2,4]],[["orc",6,1.2,0],["wolf",9,.85,4]],[["stone",3,2.7,0],["wolf",10,.85,4]],[["orc",8,1.2,0],["stone",3,2.7,4],["wolf",11,.85,8]],[["stone",4,2.7,0],["orc",9,1.2,4]],[["orc",10,1.2,0],["wolf",13,.85,4]],[["stone",5,2.7,0],["wolf",14,.85,4]],[["orc",12,1.2,0],["stone",5,2.7,4],["wolf",15,.85,8]],[["stone",6,2.7,0],["orc",13,1.2,4]],[["orc",14,1.2,0],["wolf",17,.85,4],["king",1,1,7]]]},{id:"lotus",name:"青莲水榭",grass:"#9db6a3",seed:77887,brief:"两路敌人沿荷塘堤岸合流，蝙蝠混在地面队伍间，水榭东侧适合集中防空。",road:[[0,1],[2,-3],[6,-3],[7,0],[4,3],[7,5],[11,3]],approaches:[[[-11,-3],[-8,-4],[-6,-1],[-3,-2]],[[-10,5],[-7,3],[-4,4],[-2,2]]],sites:[[-9,-1],[-7,1],[-3,-4],[-1,4],[2,1],[7,3],[8,-3],[9,1]],assaults:[[["bat",8,.9,0],["wolf",8,.85,5]],[["wolf",9,.85,0],["goblin",11,.75,5]],[["bat",10,.9,0],["goblin",12,.75,5]],[["wolf",11,.85,0],["bat",11,.9,5],["goblin",13,.75,10]],[["bat",12,.9,0],["wolf",12,.85,5]],[["wolf",13,.85,0],["goblin",15,.75,5]],[["bat",14,.9,0],["goblin",16,.75,5]],[["wolf",15,.85,0],["bat",15,.9,5],["goblin",17,.75,10]],[["bat",16,.9,0],["wolf",16,.85,5]],[["wolf",17,.85,0],["goblin",19,.75,5],["king",1,1,7]]]},{id:"dragonforge",name:"赤龙熔炉",grass:"#a99583",seed:78780,brief:"三条矿道通向王国终炉，末波的树王、石巨人和蝙蝠同时威胁最后的城门。",road:[[-2,0],[1,-3],[5,-3],[4,0],[1,3],[4,5],[8,3],[9,0],[12,-2]],approaches:[[[-11,-4],[-8,-5],[-5,-3]],[[-13,0],[-9,1],[-6,0]],[[-9,6],[-6,4],[-4,2]]],sites:[[-9,-2],[-8,3],[-2,-3],[-2,3],[1,0],[5,2],[7,-2],[10,3]],assaults:[[["orc",5,1.2,0],["bat",8,.9,3]],[["bat",9,.9,0],["stone",2,2.7,3]],[["orc",7,1.2,0],["stone",3,2.7,3]],[["bat",11,.9,0],["orc",8,1.2,3],["stone",3,2.7,6]],[["orc",9,1.2,0],["bat",12,.9,3]],[["bat",13,.9,0],["stone",4,2.7,3]],[["orc",11,1.2,0],["stone",5,2.7,3]],[["bat",15,.9,0],["orc",12,1.2,3],["stone",5,2.7,6]],[["orc",13,1.2,0],["bat",16,.9,3]],[["bat",17,.9,0],["stone",6,2.7,3],["king",1,1,7],["stone",4,2.1,4]]]}],ln=gu.map((i,t)=>({...i,name:String(t+1).padStart(2,"0")+" · "+i.name}));var oh;const Rc=new URLSearchParams((oh=globalThis.location)==null?void 0:oh.search),_u=Rc.get("level")??Rc.get("preview"),Lt=ln.find(i=>i.id===_u)??ln[0],Yt=(i,t)=>({x:i,z:t}),Ut=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),ah=Lt.road.map(([i,t])=>Yt(i,t)),xi=(i,t,e)=>Yt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function ch(i){const t=[i[0]];for(let n=1;n<i.length-1;n++){const s=xi(i[n],i[n-1],.23),r=xi(i[n],i[n+1],.23);for(let o=0;o<=8;o++){const a=o/8;t.push(xi(xi(s,i[n],a),xi(i[n],r,a),a))}}t.push(i[i.length-1]);const e=t.map((n,s)=>s?Ut(n,t[s-1]):0);return{points:t,lengths:e,total:e.reduce((n,s)=>n+s,0)}}const Us=ch(ah),Gn=(Lt.approaches??[]).map(i=>ch([...i.map(([t,e])=>Yt(t,e)),ah[0]])),Ns=[Us,...Gn],tn=Us.points,lh=Us.total;function Ae(i,t=0){const e=i<0&&Gn[t]?Gn[t]:Us;e!==Us&&(i+=e.total);for(let n=1;n<e.points.length;n++){if(i<=e.lengths[n])return xi(e.points[n-1],e.points[n],Math.max(0,i)/e.lengths[n]);i-=e.lengths[n]}return e.points[e.points.length-1]}function Tn(i){let t={d:0,lane:0},e=1/0;for(const[n,s]of Ns.entries()){let r=n?-s.total:0;for(let o=1;o<s.points.length;o++){const a=s.points[o-1],c=s.points[o],l=s.lengths[o],h=Math.max(0,Math.min(1,((i.x-a.x)*(c.x-a.x)+(i.z-a.z)*(c.z-a.z))/(l*l))),u=Ut(i,xi(a,c,h));u<e&&(e=u,t={d:r+h*l,lane:Math.max(0,n-1)}),r+=l}}return t}const Wo=i=>Tn(i).d,he=Lt.sites.map(([i,t])=>Yt(i,t)),hh=.85,Xo=.28+(2.05-.28)*hh,ue={arrow:{name:"箭塔",en:"ARCHER",desc:"快速单攻 · 可对空",cost:100,damage:12,range:5.5,interval:.78,color:"#488356"},barracks:{name:"兵营",en:"BARRACKS",desc:"士兵拦截 · 仅地面",cost:120,damage:7,range:3.6,interval:1,color:"#40849a"},mage:{name:"法师塔",en:"ARCANE",desc:"魔法破甲 · 可对空",cost:150,damage:29,range:5.2,interval:1.3,color:"#9065aa"},cannon:{name:"炮塔",en:"CANNON",desc:"范围爆炸 · 仅地面",cost:160,damage:32,range:5.3,interval:1.75,color:"#ad7242"}},bi=240,Ts={arrow:[{name:"林卫双弓",desc:"两名游侠同时射击两个目标",icon:"army"},{name:"鹰眼弩台",desc:"射程增加，单发重弩伤害更高",icon:"target"}],barracks:[{name:"银槊营",desc:"五名长枪兵分头拦截，集结范围扩大",icon:"army"},{name:"铁锤堡",desc:"四名重锤卫士，击中敌人时造成眩晕",icon:"shield"}],mage:[{name:"霜晶塔",desc:"冰晶短暂冻结命中的敌人",icon:"shield"},{name:"双星塔",desc:"双星同时向两个目标发射魔弹",icon:"target"}],cannon:[{name:"地鸣炮",desc:"重弹威力更强，爆炸范围扩大",icon:"bomb"},{name:"双联炮",desc:"双炮交替开火，装填时间缩短",icon:"army"}]},ii={goblin:{name:"哥布林",hp:55,speed:1.35,armor:0,reward:8,leak:1},wolf:{name:"狼骑兵",hp:77,speed:2.15,armor:.06,reward:9,leak:1},orc:{name:"盾牌兽人",hp:155,speed:1.08,armor:.65,reward:14,leak:2},bat:{name:"飞行蝙蝠",hp:65,speed:1.9,armor:0,reward:9,leak:1},stone:{name:"石巨人",hp:430,speed:.84,armor:.36,reward:32,leak:3},king:{name:"腐化树王",hp:2300,speed:.73,armor:.38,reward:140,leak:5}},Bn=Lt.assaults.length?Lt.assaults:[[["goblin",8,.9,0],["goblin",6,1.1,8]],[["goblin",10,.7,0],["wolf",8,.95,4]],[["orc",8,1.4,0],["goblin",12,.66,2]],[["bat",14,.85,0],["goblin",12,.72,3]],[["stone",3,5,1],["goblin",18,.6,0]],[["orc",12,1,0],["wolf",18,.65,3]],[["stone",5,3,0],["bat",18,.7,2]],[["goblin",22,.45,0],["orc",16,.8,3],["wolf",12,.65,9]],[["stone",8,2,0],["bat",22,.6,3],["orc",14,.9,4]],[["orc",16,.85,0],["king",1,1,5],["stone",5,2,8],["bat",20,.65,7]]],ae={gold:500,hp:20,upgrades:[100,180],refund:.6,rest:12,waveReward:35,heroHP:160,revive:12,heal:48,shieldDamage:32,skillCD:[13,18,24,32],blast:110,blastRadius:3,reinforceTime:14,soldierHP:48,soldierRevive:7,step:1/30};function xu(){if(he.length!==8||Bn.length!==10||Bn.some(i=>i.some(([t,e,n,s])=>!ii[t]||e<1||n<=0||s<0))||Object.values(ue).some(i=>Math.min(i.cost,i.damage,i.interval,i.range)<=0))throw Error("关卡配置无效")}const Sr=5,qo="frontier.tower-research",Pc={arrow:["精钢箭头","速射训练","射击间隔 −5%"],barracks:["武器训练","前线部署","集结半径 +0.3"],mage:["奥术增幅","远距施法","攻击半径 +0.3"],cannon:["重型炮弹","扩散装药","爆炸半径 +0.2"]};function Ya(i){return 3+ln.reduce((t,e)=>{var s;const n=((s=i.bestFor)==null?void 0:s.call(i,e.id))??(e.id===Lt.id?i.best:0);return t+(Number.isFinite(n)?Math.max(0,Math.min(3,Math.floor(n))):0)},0)}function Lc(i){return Object.values(i).reduce((t,e)=>t+e.power+e.specialty,0)}function Ur(i){var e;const t={};try{const n=JSON.parse(localStorage.getItem(qo)||"{}");for(const s of Object.keys(ue)){const r={power:0,specialty:0};for(const o of["power","specialty"]){const a=(e=n==null?void 0:n[s])==null?void 0:e[o];r[o]=Number.isInteger(a)?Math.max(0,Math.min(a,Sr,i)):0,i-=r[o]}t[s]=r}}catch{}return t}const Nr=["hero","frost","forge"],uh={hero:{name:"圣骑士",role:"近战守卫",hp:160,reach:1.35,leash:2.8,damage:13,interval:.85,skills:["盾击","圣光治疗"],icons:["shield","heal"],tips:["震晕身边地面敌人","治疗自己与附近士兵"]},frost:{name:"霜羽先知",role:"远程控场 · 可对空",hp:110,reach:3.8,leash:4.8,damage:12,interval:1.25,skills:["冰封环","三棱冰矢"],icons:["target","army"],tips:["冻结周围敌人 2.5 秒","向最近的至多三个敌人各射出一枚强力冰矢"]},forge:{name:"熔炉铁卫",role:"近战重装 · 震地重锤",hp:220,reach:1.45,leash:2.8,damage:24,interval:1.45,skills:["熔岩震击","铸铁壁垒"],icons:["bomb","shield"],tips:["灼伤周围地面敌人并使其短暂眩晕","恢复 24 点生命，接下来 5 秒所受伤害降低 65%"]}},Yo=i=>Nr.some(t=>t===i);function ja(){const i=new URLSearchParams(location.search).get("hero");if(Yo(i))return i;try{const t=localStorage.getItem("frontier.hero");if(Yo(t))return t}catch{}return"hero"}function vu(i,t){const e=document.querySelector("#mission-home"),n=e.querySelector("dialog"),s=v=>{var x;return((x=i.bestFor)==null?void 0:x.call(i,v))??(v===Lt.id?i.best:0)};e.querySelector("#home-name").textContent=Lt.name;const r=e.querySelector("#home-medals"),o=ln.map(v=>v.name+"　"+s(v.id)+" / 3 星");function a(v,x){n.querySelector("h2").textContent=v,n.querySelector(".panel-content").replaceChildren(...x.map(M=>{const T=document.createElement("p");return T.textContent=M,T})),n.showModal()}for(let v=1;v<=3;v++){const x=document.createElement("button");x.className=v<=s(Lt.id)?"earned":"",x.innerHTML='<i class="chest" aria-hidden="true"></i><span>'+v+" 星</span>",x.setAttribute("aria-label",Lt.name+" "+v+" 星记录"),x.onclick=()=>a("战役记录",o),r.append(x)}const c=Object.keys(ue);function l(v,x,M){const T=document.createElement("article");if(M){const B=new Image;B.alt="",B.src=M,T.append(B)}const E=document.createElement("div"),w=document.createElement("h2");w.textContent=v;const L=document.createElement("p");return L.textContent=x,E.append(w,L),T.append(E),T}e.querySelector("#shop-page .page-content").append(...c.map(v=>l(ue[v].name,ue[v].desc+" · 建造 "+ue[v].cost+" 金币",t[v])));const h=e.querySelector("#tech-page .page-content"),u=Ya(i);function f(){const v=Ur(u),x=u-Lc(v),M=document.createElement("header");M.innerHTML='<strong aria-live="polite">可用科技点　'+x+"</strong><span>初始 3 点，每新增一颗关卡最佳星再得 1 点。每级消耗 1 点，可免费退点。</span>",h.replaceChildren(M);for(const T of c){const E=v[T]??{power:0,specialty:0},w=l(ue[T].name,Ts[T].map(B=>B.name).join(" / "),t[T]),L=w.lastElementChild;for(const B of["power","specialty"]){const y=E[B],S=document.createElement("div");S.className="research-line";const H=Pc[T][B==="power"?0:1],W=B==="power"?"伤害 +10%":Pc[T][2],j=document.createElement("div");j.innerHTML="<b>"+H+"</b><small>每级"+W+"</small>",S.append(j);for(const tt of[-1,1]){const V=document.createElement("button");if(V.textContent=tt<0?"−":"+",V.setAttribute("aria-label",ue[T].name+H+(tt<0?"退点":"加点")),V.disabled=tt<0?y===0:y===Sr||x===0,V.onclick=()=>{const et=Ur(u),Z=et[T]??{power:0,specialty:0},_t=Z[B]+tt;if(_t>=0&&_t<=Sr&&(tt<0||Lc(et)<u)){et[T]={...Z,[B]:_t};try{localStorage.setItem(qo,JSON.stringify(et))}catch{M.textContent="未能保存，请检查浏览器存储后重试。";return}}f()},S.append(V),tt<0){const et=document.createElement("span");et.textContent=y+"/"+Sr,S.append(et)}}L.append(S)}h.append(w)}}f(),window.addEventListener("storage",v=>{v.key===qo&&f()});const d=e.querySelector("#hero-page .page-content");function g(){const v=ja();d.replaceChildren(...Nr.map(x=>{const M=uh[x],T=l(M.name,M.role+" · 生命 "+M.hp+`
`+M.skills.map((w,L)=>w+" · "+M.tips[L]).join(`
`),t[x]),E=document.createElement("button");return E.textContent=v===x?"已出战":"选择出战",E.disabled=v===x,E.setAttribute("aria-label",M.name+" · "+E.textContent),E.onclick=()=>{try{localStorage.setItem("frontier.hero",x)}catch{}const w=new URL(location.href);w.searchParams.set("hero",x),history.replaceState(null,"",w);for(const L of Array.from(e.querySelectorAll("a[href]"))){const B=new URL(L.href);B.searchParams.set("hero",x),L.href=B.href}g()},T.lastElementChild.append(E),T}))}g();const _=Array.from(e.querySelectorAll("#battle-page, .lobby-page")),m=e.querySelector("#return-town");m.onclick=()=>{location.hash="town"};function p(){var T;const v=location.hash.slice(1)||(new URLSearchParams(location.search).has("preview")?"battle":"town"),x=((T=_.find(E=>E.id===v+"-page"))==null?void 0:T.id)??"town-page";for(const E of _)E.hidden=E.id!==x;m.hidden=x==="town-page",e.parentElement.classList.toggle("town-open",x==="town-page"),e.parentElement.classList.toggle("lobby-subpage",x!=="battle-page");const M=x==="battle-page"?"选择关卡":e.querySelector("#"+x+" h1").textContent;document.title=M+" · 边境守望"}window.addEventListener("hashchange",p),p(),e.querySelector("#home-close").onclick=()=>n.close()}class eo{constructor(t){this.limit=t,this.free=[]}acquire(t){const e=this.free.pop();return e?Object.assign(e,t):t}release(t){this.free.length<this.limit&&this.free.push(t)}}function jn(i,t,e){const n=t.x-i.x,s=t.z-i.z;return n*n+s*s>1e-10?Math.atan2(n,s):e}const Ka=.65,fh=(i,t)=>i==="mage"||i==="barracks"?.3*((t==null?void 0:t.specialty)??0):0,dh=i=>1+.1*((i==null?void 0:i.power)??0),Fr=i=>fh(i.type,i.training)+ue[i.type].range+(i.level-1)*.35+(i.type==="arrow"&&i.branch===1?1.75:i.type==="barracks"&&i.branch===0?1.2:0),Er=i=>Math.round(dh(i.training)*ue[i.type].damage*(1+.78*(i.level-1))*(i.type==="arrow"&&i.branch===1?1.65:i.type==="cannon"&&i.branch===0?1.35:1));function Mu(i,t,e=!1){return Math.max(1,i*(e?1:1-t))}class ph{constructor(t="hero",e={}){this.heroId=t,this.research=e,this.gold=ae.gold,this.hp=ae.hp,this.wave=0,this.phase="ready",this.paused=!1,this.speed=1,this.time=0,this.rest=0,this.kills=0,this.seq=0,this.hero={walkDistance:0,lastStep:-1/0,lastStrike:-1/0,facing:.3,p:Ae(Wo(he[6]),Tn(he[6]).lane),route:[],hp:ae.heroHP,dead:0,cd:0},this.guardPost=this.hero.p,this.heroOrdered=!1,this.heroThink=0,this.findHeroPath=()=>[],this.cd=[0,0,0,0],this.armies=[],this.enemies=[],this.shots=[],this.fx=[],this.slots=he.map(()=>null),this.queue=[],this.elapsed=0,this.enemyPool=new eo(160),this.shotPool=new eo(200),this.effectPool=new eo(200),this.onChange=()=>{},this.onAttack=n=>{},this.onImpact=n=>{},this.onSound=n=>{},this.barrierUntil=0,this.hero.hp=this.profile.hp,xu()}get profile(){return uh[this.heroId]}get ended(){return this.phase==="win"||this.phase==="lose"}get stars(){return this.phase==="win"?this.hp>=16?3:this.hp>=10?2:1:0}build(t,e){const n=ue[e];if(this.ended||!he[t]||this.slots[t]||this.gold<n.cost)return!1;if(this.gold-=n.cost,this.slots[t]={type:e,training:this.research[e],level:1,spent:n.cost,cd:0,priority:0},e==="barracks")for(let s=0;s<2;s++)this.soldier(t,Ae(Wo(he[t])+s*.7,Tn(he[t]).lane),1,1/0,s===0?"soldier":"pike");return this.effect(he[t],"build"),this.onChange(),!0}upgrade(t){const e=this.slots[t];if(!e||this.ended)return;const n=ae.upgrades[e.level-1];!n||this.gold<n||(this.gold-=n,e.spent+=n,e.level++,this.armies.filter(s=>s.home===t).forEach(s=>{s.level=e.level,s.hp>0&&(s.hp+=ae.soldierHP)}),e.type==="barracks"&&this.recruit(t,e.level,e.level===2?"soldier":"pike"),this.effect(he[t],"build"),this.onChange())}specialize(t,e){const n=this.slots[t];if(!n||n.level!==3||n.branch!==void 0||this.ended||this.paused||this.gold<bi)return!1;if(this.gold-=bi,n.spent+=bi,n.branch=e,n.type==="barracks"){const s=this.armies.filter(r=>r.home===t);for(const r of s)r.role=e===0?"pike":"hammer";e===0&&this.recruit(t,n.level,"pike")}return this.effect(he[t],"build"),this.onChange(),!0}sell(t){const e=this.slots[t];!e||this.ended||(this.gold+=Math.floor(e.spent*ae.refund),this.slots[t]=null,this.armies=this.armies.filter(n=>n.home!==t),this.onChange())}priority(t){const e=this.slots[t];e&&(e.priority=(e.priority+1)%4,this.onChange())}pause(){this.ended||(this.paused=!this.paused,this.onChange())}toggleSpeed(){this.speed=3-this.speed,this.onChange()}start(){this.paused||this.phase!=="rest"&&this.phase!=="ready"||(this.phase==="rest"&&(this.gold+=Math.ceil(this.rest/2)),this.phase="fight",this.elapsed=0,this.queue=Bn[this.wave++].flatMap(([t,e,n,s])=>Array.from({length:e},(r,o)=>({at:s+o*n,type:t}))).sort((t,e)=>t.at-e.at),this.onSound("wave"),this.onChange())}move(t){!t.length||this.paused||this.ended||this.hero.hp<=0||(this.guardPost=t[t.length-1],this.heroOrdered=!0,this.hero.route=t.slice(),this.effect(t[t.length-1],"move"))}planHeroMovement(t){const e=this.hero;if(this.heroOrdered||(this.heroThink-=t,this.heroThink>0))return;const n=this.enemies.filter(s=>s.hp>0&&(this.heroId==="frost"||s.type!=="bat")&&Ut(this.guardPost,s.p)<=this.profile.leash).sort((s,r)=>Ut(s.p,e.p)-Ut(r.p,e.p));this.heroThink=.32;for(const s of n){if(Ut(e.p,s.p)<this.profile.reach){e.route=[];return}const r=this.findHeroPath(e.p,s.p);if(r.length&&r.every(o=>Ut(o,this.guardPost)<=this.profile.leash)){e.route=r;return}}Ut(e.p,this.guardPost)>0?e.route=this.findHeroPath(e.p,this.guardPost):e.route.length=0}rally(t,e){const n=this.slots[t];if(this.paused||this.ended||(n==null?void 0:n.type)!=="barracks")return!1;const{d:s,lane:r}=Tn(e),o=Ae(s,r),a=Fr(n);if(Ut(he[t],e)>a||Ut(he[t],o)>a)return!1;for(const c of this.armies)c.home===t&&(c.targetId=void 0,c.march={goal:s,goalLane:r});return this.effect(o,"move"),!0}recruit(t,e,n){const s=this.armies.filter(a=>a.home===t),r=s[0];this.soldier(t,Ae(r.post.d,r.post.lane),e,1/0,n);const o=this.armies[this.armies.length-1];o.stance.z+=s.length===3?-.44:.44,s.length===4&&(o.stance.x+=.42),r.march&&(o.march={...r.march})}soldier(t,e,n,s,r){const o=Tn(e);this.armies.push({walkDistance:0,lastStep:-1/0,lastStrike:-1/0,post:o,road:{...o},role:r,home:t,p:e,stance:{x:e.x+(this.armies.length%2?.27:-.25),z:e.z},facing:-.6,level:n,expires:s,hp:ae.soldierHP*n,timer:0,cd:0})}walkSoldier(t,e,n,s){const r=t.road.d<0&&e<0&&t.road.lane!==n,o=(r?0:e)-t.road.d;if(t.road.d>=0&&(t.road.lane=n),o!==0){t.road.d=Math.abs(o)<=s?r?0:e:t.road.d+Math.sign(o)*s;const a=Ae(t.road.d,t.road.lane);t.walkDistance+=Ut(t.p,a),t.lastStep=this.time,t.facing=jn(t.p,a,t.facing),t.stance.x+=a.x-t.p.x,t.stance.z+=a.z-t.p.z,t.p=a}return!r&&t.road.d===e}effect(t,e){this.fx.push(this.effectPool.acquire({p:{...t},type:e,age:0})),["shield","blast","burst","kill"].includes(e)||this.onSound(e)}attack(t,e,n,s,r=1,o){this.onAttack({kind:t,source:e,target:n,height:s,level:r,branch:o}),this.onSound("attack-"+t)}enemySwing(t,e){this.time<(t.nextSwing??0)||(t.nextSwing=this.time+.92,this.attack("claw",t.p,e,.68))}hit(t,e,n=!1,s=n?"mage":"melee",r=t.p,o=1,a){if(t.hp<=0)return;const c=Mu(e,ii[t.type].armor,n);t.hp-=c,this.onImpact({kind:s,level:o,branch:a,source:{...r},p:{...t.p},id:t.id,type:t.type,facing:t.facing,amount:c,lethal:t.hp<=0}),this.onSound("hurt-"+s),t.flash=.13,t.hp<=0&&(this.gold+=ii[t.type].reward,this.kills++,this.effect(t.p,"kill"),this.onChange())}iceBolt(t,e){const n={...this.hero.p};this.attack("mage",n,t.p,.95,1,0),this.shots.push(this.shotPool.acquire({a:n,b:{...t.p},target:t.id,type:"mage",level:1,branch:0,damage:e,launchHeight:.95,duration:.23,t:0}))}skill(t,e){if(this.paused||this.ended||this.cd[t]>0||!Number.isInteger(t)||t<0||t>3||t<2&&this.hero.hp<=0||t>=2&&!e)return!1;const n=this.hero.p,s=e||n;if(t<2&&this.heroId==="frost"){const r=this.enemies.filter(o=>o.hp>0&&Ut(n,o.p)<=(t===0?3.6:5));if(t===0){this.effect(n,"shield");for(const o of r)o.stun=Math.max(o.stun,2.5),this.hit(o,8,!0,"mage",n,1,0)}else{if(r.sort((o,a)=>Ut(n,o.p)-Ut(n,a.p)),!r.length)return!1;for(const o of r.slice(0,3))this.iceBolt(o,30)}this.hero.lastStrike=this.time}else if(t<2&&this.heroId==="forge")if(t===0){this.hero.lastStrike=this.time,this.effect(n,"blast");for(const r of this.enemies.filter(o=>o.hp>0&&o.type!=="bat"&&Ut(n,o.p)<=3.2))r.stun=Math.max(r.stun,.8),this.hit(r,36,!0,"blast",n)}else this.hero.hp=Math.min(this.profile.hp,this.hero.hp+24),this.barrierUntil=this.time+5,this.effect(n,"shield");else t===0?(this.attack("shield",n,n,.8),this.enemies.filter(r=>r.type!=="bat"&&Ut(n,r.p)<2.8).forEach(r=>{r.stun=1.8,this.hit(r,ae.shieldDamage,!1,"shield",n)}),this.effect(n,"shield")):t===1&&(this.hero.hp=Math.min(this.profile.hp,this.hero.hp+ae.heal),this.armies.filter(r=>r.hp>0&&Ut(r.p,n)<4).forEach(r=>r.hp=Math.min(ae.soldierHP*r.level,r.hp+ae.heal)),this.effect(n,"heal"));if(t===2){const{d:r,lane:o}=Tn(s);for(let a=0;a<3;a++)this.soldier(-1,Ae(r+a*.5,o),1,ae.reinforceTime,a===2?"hammer":"soldier");this.effect(Ae(r,o),"build")}return t===3&&(this.attack("blast",s,s,2.8),this.enemies.filter(r=>Ut(r.p,s)<=ae.blastRadius).forEach(r=>this.hit(r,ae.blast,!0,"blast",s)),this.effect(s,"blast")),this.cd[t]=ae.skillCD[t],this.onChange(),!0}targets(t,e){return this.enemies.filter(n=>n.hp>0&&(n.type!=="bat"||t.type==="arrow"||t.type==="mage")&&Ut(e,n.p)<=Fr(t)).sort((n,s)=>[s.d-n.d,Ut(n.p,e)-Ut(s.p,e),s.hp-n.hp,n.hp-s.hp][t.priority])}step(t){var r,o,a,c;if(this.paused||this.ended)return;if(this.time+=t,this.cd=this.cd.map(l=>Math.max(0,l-t)),this.fx.forEach(l=>l.age+=t),this.fx=this.fx.filter(l=>l.age<Ka?!0:(this.effectPool.release(l),!1)),this.phase==="rest"&&(this.rest-=t)<=0&&this.start(),this.phase==="fight")for(this.elapsed+=t;this.queue.length&&this.queue[0].at<=this.elapsed;){const{type:l}=this.queue.shift(),h=ii[l].hp,u=this.seq%(Gn.length||1),f=-(((r=Gn[u])==null?void 0:r.total)??0);this.enemies.push(this.enemyPool.acquire({type:l,hp:h,max:h,id:++this.seq,d:f,lane:u,p:Ae(f,u),facing:jn(Ae(f,u),Ae(f+.1,u),0),flash:0,nextSwing:0,stun:0}))}const e=new Set,n=this.hero;if(n.hp<=0)(n.dead-=t)<=0&&(n.hp=this.profile.hp,n.route=[],this.heroOrdered=!1);else{this.planHeroMovement(t);let l=t*4.4;for(;l>0&&n.route.length;){const f=n.route[0],d=Ut(n.p,f);n.walkDistance+=Math.min(l,d),d>0&&(n.lastStep=this.time),n.facing=jn(n.p,f,n.facing),d<=l?(n.p=n.route.shift(),l-=d):(n.p={x:n.p.x+(f.x-n.p.x)*l/d,z:n.p.z+(f.z-n.p.z)*l/d},l=0)}this.heroOrdered&&!n.route.length&&(this.heroOrdered=!1,this.heroThink=.4);const h=n.p;n.cd-=t;const u=this.enemies.find(f=>f.hp>0&&(this.heroId==="frost"||f.type!=="bat")&&Ut(f.p,this.guardPost)<=this.profile.leash&&Ut(f.p,h)<this.profile.reach);if(u&&!this.heroOrdered){n.route=[],n.facing=jn(h,u.p,n.facing);const f=u.type!=="bat"&&Ut(u.p,h)<1.45;f&&(u.facing=jn(u.p,h,u.facing),e.add(u.id)),n.cd<=0&&(n.lastStrike=this.time,this.heroId==="frost"?this.iceBolt(u,this.profile.damage):(this.attack("melee",h,u.p,.83),this.hit(u,this.profile.damage,!1,"melee",h)),n.cd=this.profile.interval),f&&u.hp>0&&u.stun<=0&&(this.enemySwing(u,h),n.hp-=t*(u.type==="king"?18:5)*(this.time<this.barrierUntil?.35:1)),n.hp<=0&&(n.dead=ae.revive)}else n.hp=Math.min(this.profile.hp,n.hp+t*1.6)}const s=new Set;for(const l of this.armies){if(l.expires-=t,l.hp<=0){(l.timer-=t)<=0&&(l.hp=ae.soldierHP*l.level);continue}if(l.march){if(!this.walkSoldier(l,l.march.goal,l.march.goalLane,3.2*t))continue;l.post={...l.road},l.march=void 0}l.cd-=t;let h;if(l.home>=0){let f=1/0;const d=this.armies.filter(_=>_!==l&&_.home===l.home&&_.hp>0&&!_.march&&_.targetId!==void 0);for(const _ of this.enemies){if(_.hp<=0||_.type==="bat")continue;const p=_.d<0&&l.post.d<0&&(_.lane??0)!==l.post.lane?-_.d-l.post.d:Math.abs(_.d-l.post.d),v=d.some(T=>T.targetId===_.id&&Ut(T.stance,_.p)<=1.35);if(p>(v?3.8:2.8))continue;const x=e.has(_.id)||s.has(_.id),M=Ut(l.stance,_.p)+(x?10:0)-(_.id===l.targetId?.5:0);M<f&&(h=_,f=M)}if(l.targetId=h==null?void 0:h.id,!h){this.walkSoldier(l,l.post.d,l.post.lane,3.2*t);continue}s.add(h.id);const g=l.role==="pike"?1.05:.76;if(Ut(l.stance,h.p)>g&&(this.walkSoldier(l,h.d,h.lane??0,3.2*t),Ut(l.stance,h.p)>g))continue}else if(h=this.enemies.find(f=>f.hp>0&&f.type!=="bat"&&!e.has(f.id)&&Ut(f.p,l.p)<1.3),!h)continue;l.facing=jn(l.stance,h.p,l.facing);const u=!e.has(h.id);u&&(h.facing=jn(h.p,l.stance,h.facing)),e.add(h.id),l.cd<=0&&(l.lastStrike=this.time,this.attack("melee",l.stance,h.p,.56,l.level,(o=this.slots[l.home])==null?void 0:o.branch),this.hit(h,(l.role==="hammer"?12:7)*l.level*dh((a=this.slots[l.home])==null?void 0:a.training),!1,"melee",l.stance,l.level,(c=this.slots[l.home])==null?void 0:c.branch),l.role==="hammer"&&(h.stun=Math.max(h.stun,.45)),l.cd=l.role==="hammer"?1.6:1),u&&h.hp>0&&h.stun<=0&&(this.enemySwing(h,l.stance),l.hp-=t*(h.type==="king"?25:8)),l.hp<=0&&(l.timer=ae.soldierRevive)}this.armies=this.armies.filter(l=>l.expires>0),this.slots.forEach((l,h)=>{var d,g;if(!l||l.type==="barracks"||(l.cd-=t)>0)return;const u=this.targets(l,he[h]);if(!u.length){l.cd=.15;return}const f=l.type==="arrow"&&l.branch===0||l.type==="mage"&&l.branch===1;for(const[_,m]of u.slice(0,f?2:1).entries()){const p={...he[h]};f&&(p.x+=_===0?-.32:.32),l.type==="cannon"&&l.branch===1&&(p.x+=l.rightBarrel?.36:-.36,l.rightBarrel=!l.rightBarrel),this.attack(l.type,p,m.p,Xo,l.level,l.branch),this.shots.push(this.shotPool.acquire({blastBonus:.2*(((d=l.training)==null?void 0:d.specialty)??0),launchHeight:Xo,a:p,b:{...m.p},target:m.id,type:l.type,level:l.level,branch:l.branch,damage:Er(l),t:0,duration:l.type==="cannon"?.43:.22}))}l.cd=ue[l.type].interval*(l.type==="arrow"?1-.05*(((g=l.training)==null?void 0:g.specialty)??0):1)*(l.type==="cannon"&&l.branch===1?.6:1)});for(const l of this.shots){const h=this.enemies.find(u=>u.id===l.target&&u.hp>0);h&&l.type!=="cannon"&&(l.b=h.p),l.t+=t,!(l.t<l.duration)&&(l.type==="cannon"?(this.enemies.filter(u=>u.type!=="bat"&&Ut(u.p,l.b)<(l.branch===0?2.4:1.65)+(l.blastBonus??0)).forEach(u=>this.hit(u,l.damage,!1,"cannon",Ut(u.p,l.b)>.12?l.b:l.a,l.level,l.branch)),this.effect(l.b,"burst")):h&&(l.type==="mage"&&l.branch===0&&(h.stun=Math.max(h.stun,.65)),this.hit(h,l.damage,l.type==="mage",l.type==="mage"?"mage":"arrow",l.a,l.level,l.branch)))}this.shots=this.shots.filter(l=>l.t<l.duration?!0:(this.shotPool.release(l),!1));for(const l of this.enemies){if(l.hp<=0)continue;l.flash=Math.max(0,l.flash-t),l.stun=Math.max(0,l.stun-t),!e.has(l.id)&&!l.stun&&(l.d+=ii[l.type].speed*t);const h=Ae(l.d,l.lane);l.facing=jn(l.p,h,l.facing),l.p=h,l.d>=lh&&(this.hp=Math.max(0,this.hp-ii[l.type].leak),l.hp=0,this.effect(l.p,"leak"),this.onChange())}this.enemies=this.enemies.filter(l=>l.hp>0?!0:(this.enemyPool.release(l),!1)),this.hp?this.phase==="fight"&&!this.enemies.length&&!this.queue.length&&(this.gold+=ae.waveReward,this.phase=this.wave===Bn.length?"win":"rest",this.rest=ae.rest,this.onChange()):(this.phase="lose",this.onChange())}}const yu={upgrade:'<path d="m5 11 7-7 7 7h-4v9H9v-9z"/>',target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>',castle:'<path d="M3 20h18M4 19V8h3V5h3v4h4V5h3v3h3v11M9 19v-4a3 3 0 016 0v4M5 5V3m14 2V3"/>',book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',sound:'<path d="M3 10h4l5-5v14l-5-5H3zM16 8q4 4 0 8m2-11q7 7 0 14"/>',mute:'<path d="M3 10h4l5-5v14l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3.4"/>',play:'<path fill="currentColor" d="m7 4 13 8-13 8z"/>',heart:'<path fill="currentColor" d="M12 20 3.4 12A5.4 5.4 0 0112 5.5 5.4 5.4 0 0120.6 12z"/>',coin:'<circle cx="12" cy="12" r="9" fill="currentColor"/><circle cx="12" cy="12" r="6" stroke="#fff0ab"/><path d="m12 8 2.5 4-2.5 4-2.5-4z" fill="#fff0ab" stroke="none"/>',flag:'<path d="M5 21V3m1 1h13l-3 4 3 4H6"/>',tower:'<path d="M4 21h16M7 20l1-10h8l1 10M5 4v5l3 2h8l3-2V4h-3v3h-3V4h-3v3H8V4z"/>',shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5z"/><path d="m13 6-4 7h4l-2 5 6-9h-4z" fill="currentColor" stroke="none"/>',heal:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',army:'<path d="m4 20 13-15 3-1-1 4L6 22m-2-8 7 6M4 3l3 1 13 15-2 2L5 6zM14 20l6-6"/>',bomb:'<circle cx="10" cy="15" r="6"/><path d="m12 9 2-4 3 1 1-3m0 7 3 1m-1-4 2-1M5 17l3 2"/>',chevron:'<path d="m9 5 7 7-7 7"/>',close:'<path d="m6 6 12 12m0-12L6 18"/>'},ns=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(yu[i]||"")+"</svg>",bu=["nw","ne","sw","se"],Ic=["最前","最近","最高生命","最低生命"];class Su{constructor(t,e,n){this.wheel=t,this.catalog=e,this.icons=n,this.index=-1,this.pending=null,this.signature=""}select(t){this.index=this.index===t?-1:t,this.pending=null}close(){this.index=-1,this.pending=null}previewRange(t){return this.pending&&this.pending in ue?ue[this.pending].range+fh(this.pending,t.research[this.pending]):0}act(t,e){if(this.index<0||t.ended||t.paused)return;const n=t.slots[this.index];if(e==="priority"){n&&n.type!=="barracks"&&t.priority(this.index),this.pending=null;return}if(e in ue&&(n||t.gold<ue[e].cost)||e==="upgrade"&&(!n||!ae.upgrades[n.level-1]||ae.upgrades[n.level-1]>t.gold)||(e==="first"||e==="second")&&(!n||n.level!==3||n.branch!==void 0||t.gold<bi)||e==="sell"&&!n)return;if(this.pending!==e){this.pending=e;return}const s=this.index;this.close(),e==="upgrade"?t.upgrade(s):e==="first"||e==="second"?t.specialize(s,e==="first"?0:1):e==="sell"?t.sell(s):t.build(s,e)}render(t){if(this.wheel.hidden=this.index<0,this.index<0)return this.signature="","";const e=t.slots[this.index],n=e?ae.upgrades[e.level-1]:0,s=e?Math.floor(e.spent*ae.refund):0,r=(a,c,l,h,u,f,d)=>{const g=this.pending===a,_=g?"✓":a in ue?'<img alt="" src="'+this.icons[a]+'">':ns(h);return'<button class="choice '+(g?"pending":"")+'" data-pos="'+c+'" data-act="'+a+'" aria-label="'+(g?"确认":"")+l+" "+u+'" title="'+d+'" '+(f?"disabled":"")+">"+_+"<span>"+(g?"确认":l)+"</span>"+(u?"<small>"+u+"</small>":"")+"</button>"},o=[this.index,this.pending,e==null?void 0:e.level,e==null?void 0:e.type,e==null?void 0:e.branch,e==null?void 0:e.priority,t.gold].join("/");if(o!==this.signature&&(this.signature=o,this.catalog.innerHTML=e?(e.level===3&&e.branch===void 0?Ts[e.type].map((a,c)=>r(c===0?"first":"second",c===0?"nw":"ne",a.name,a.icon,String(bi),t.gold<bi,a.desc)).join(""):r("upgrade","n",n?"升级":"满级","upgrade",n?String(n):"",!n||t.gold<n,n&&t.gold<n?"还差 "+(n-t.gold)+" 金币":"升级防御塔"))+r("sell",e.level===3&&e.branch===void 0&&e.type!=="barracks"?"sw":"s","出售","coin","+"+s,!1,"出售返还 "+s+" 金币")+(e.type!=="barracks"?r("priority",e.level===3&&e.branch===void 0?"se":"e","索敌","target","",!1,"切换索敌 · "+Ic[e.priority]):""):Object.keys(ue).map((a,c)=>{const l=ue[a];return r(a,bu[c],l.name,"",String(l.cost),l.cost>t.gold,l.cost>t.gold?"还差 "+(l.cost-t.gold)+" 金币":l.desc)}).join("")),e&&(this.pending==="first"||this.pending==="second")){const a=Ts[e.type][this.pending==="first"?0:1];return a.name+" · "+a.desc+" · 再点确认"}if(this.pending==="sell")return"出售"+ue[e.type].name+" · 返还 "+s+" 金币 · 再点确认";if(this.pending==="upgrade"&&(e==null?void 0:e.type)==="barracks")return"升至 "+(e.level+1)+" 级 · 驻兵增至 "+(e.level+2)+" 名 · 再点确认";if(this.pending==="upgrade")return"升至 "+(e.level+1)+" 级 · 伤害 "+Er(e)+" → "+Er({...e,level:e.level+1})+" · 再点确认";if(this.pending&&this.pending in ue){const a=ue[this.pending];return a.name+" · "+a.desc+" · "+a.cost+" 金币 · 再点确认"}if((e==null?void 0:e.branch)!==void 0){const a=Ts[e.type][e.branch];return a.name+" · "+a.desc+(e.type==="barracks"?" · 点击圈内道路集结":"")}return(e==null?void 0:e.level)===3?ue[e.type].name+" 三级 · 选择进阶方向（各 "+bi+" 金币）"+(e.type==="barracks"?" · 点击圈内道路集结":""):(e==null?void 0:e.type)==="barracks"?"兵营 "+e.level+" 级 · 点击范围圈内的道路设置集结点":e?ue[e.type].name+" "+e.level+" 级 · 伤害 "+Er(e)+" · 射程 "+Fr(e).toFixed(1)+(" · 索敌 "+Ic[e.priority]):""}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Za="169",Eu=0,Dc=1,wu=2,mh=1,gh=2,Fn=3,ai=0,qe=1,Ue=2,ri=0,Qi=1,Uc=2,Nc=3,Fc=4,Tu=5,vi=100,Au=101,Cu=102,Ru=103,Pu=104,Lu=200,Iu=201,Du=202,Uu=203,jo=204,Ko=205,Nu=206,Fu=207,zu=208,Ou=209,Bu=210,ku=211,Hu=212,Vu=213,Gu=214,Zo=0,Jo=1,$o=2,is=3,Qo=4,ta=5,ea=6,na=7,Ja=0,Wu=1,Xu=2,oi=0,qu=1,Yu=2,ju=3,Ku=4,Zu=5,Ju=6,$u=7,_h=300,ss=301,rs=302,ia=303,sa=304,Gr=306,ra=1e3,Si=1001,oa=1002,hn=1003,Qu=1004,Ks=1005,vn=1006,no=1007,Ei=1008,Wn=1009,xh=1010,vh=1011,Fs=1012,$a=1013,Ai=1014,kn=1015,Gs=1016,Qa=1017,tc=1018,os=1020,Mh=35902,yh=1021,bh=1022,Mn=1023,Sh=1024,Eh=1025,ts=1026,as=1027,wh=1028,ec=1029,Th=1030,nc=1031,ic=1033,wr=33776,Tr=33777,Ar=33778,Cr=33779,aa=35840,ca=35841,la=35842,ha=35843,ua=36196,fa=37492,da=37496,pa=37808,ma=37809,ga=37810,_a=37811,xa=37812,va=37813,Ma=37814,ya=37815,ba=37816,Sa=37817,Ea=37818,wa=37819,Ta=37820,Aa=37821,Rr=36492,Ca=36494,Ra=36495,Ah=36283,Pa=36284,La=36285,Ia=36286,tf=3200,ef=3201,sc=0,nf=1,si="",En="srgb",li="srgb-linear",rc="display-p3",Wr="display-p3-linear",zr="linear",pe="srgb",Or="rec709",Br="p3",Ni=7680,zc=519,sf=512,rf=513,of=514,Ch=515,af=516,cf=517,lf=518,hf=519,Oc=35044,uf=35048,Bc="300 es",Hn=2e3,kr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kc=1234567;const As=Math.PI/180,zs=180/Math.PI;function Li(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function oc(i,t){return(i%t+t)%t}function ff(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function df(i,t,e){return i!==t?(e-i)/(t-i):0}function Cs(i,t,e){return(1-e)*i+e*t}function pf(i,t,e,n){return Cs(i,t,1-Math.exp(-e*n))}function mf(i,t=1){return t-Math.abs(oc(i,t*2)-t)}function gf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function vf(i,t){return i+Math.random()*(t-i)}function Mf(i){return i*(.5-Math.random())}function yf(i){i!==void 0&&(kc=i);let t=kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bf(i){return i*As}function Sf(i){return i*zs}function Ef(i){return(i&i-1)===0&&i!==0}function wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Af(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const an={DEG2RAD:As,RAD2DEG:zs,generateUUID:Li,clamp:Ce,euclideanModulo:oc,mapLinear:ff,inverseLerp:df,lerp:Cs,damp:pf,pingpong:mf,smoothstep:gf,smootherstep:_f,randInt:xf,randFloat:vf,randFloatSpread:Mf,seededRandom:yf,degToRad:bf,radToDeg:Sf,isPowerOfTwo:Ef,ceilPowerOfTwo:wf,floorPowerOfTwo:Tf,setQuaternionFromProperEuler:Af,normalize:ke,denormalize:Zi};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,s,r,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],x=s[4],M=s[7],T=s[2],E=s[5],w=s[8];return r[0]=o*_+a*v+c*T,r[3]=o*m+a*x+c*E,r[6]=o*p+a*M+c*w,r[1]=l*_+h*v+u*T,r[4]=l*m+h*x+u*E,r[7]=l*p+h*M+u*w,r[2]=f*_+d*v+g*T,r[5]=f*m+d*x+g*E,r[8]=f*p+d*M+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(io.makeScale(t,e)),this}rotate(t){return this.premultiply(io.makeRotation(-t)),this}translate(t,e){return this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const io=new $t;function Rh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cf(){const i=Hr("canvas");return i.style.display="block",i}const Hc={};function Pr(i){i in Hc||(Hc[i]=!0,console.warn(i))}function Rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Lf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Vc=new $t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gc=new $t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_s={[li]:{transfer:zr,primaries:Or,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[En]:{transfer:pe,primaries:Or,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wr]:{transfer:zr,primaries:Br,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Gc),fromReference:i=>i.applyMatrix3(Vc)},[rc]:{transfer:pe,primaries:Br,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Gc),fromReference:i=>i.applyMatrix3(Vc).convertLinearToSRGB()}},If=new Set([li,Wr]),ce={enabled:!0,_workingColorSpace:li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!If.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=_s[t].toReference,s=_s[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return _s[i].primaries},getTransfer:function(i){return i===si?zr:_s[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(_s[t].luminanceCoefficients)}};function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Fi;class Df{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fi===void 0&&(Fi=Hr("canvas")),Fi.width=t.width,Fi.height=t.height;const n=Fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uf=0;class Ph{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ro(s[o].image)):r.push(ro(s[o]))}else r=ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Df.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nf=0;class Ye extends fs{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=Si,s=Si,r=vn,o=Ei,a=Mn,c=Wn,l=Ye.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Li(),this.name="",this.source=new Ph(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=_h;Ye.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,M=(d+1)/2,T=(p+1)/2,E=(h+f)/4,w=(u+_)/4,L=(g+m)/4;return x>M&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=w/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=L/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ff extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ph(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Ff{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Lh extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zf extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ws{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),E=Math.atan2(T,p*v);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}const M=a*v;if(c=c*m+f*M,l=l*m+d*M,h=h*m+g*M,u=u*m+_*M,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oo.copy(this).projectOnVector(t),this.sub(oo)}reflect(t){return this.sub(oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oo=new U,Wc=new Ws;class ds{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Js.subVectors(this.max,xs),zi.subVectors(t.a,xs),Oi.subVectors(t.b,xs),Bi.subVectors(t.c,xs),Kn.subVectors(Oi,zi),Zn.subVectors(Bi,Oi),ui.subVectors(zi,Bi);let e=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-ui.z,ui.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,ui.z,0,-ui.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-ui.y,ui.x,0];return!ao(e,zi,Oi,Bi,Js)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,zi,Oi,Bi,Js))?!1:($s.crossVectors(Kn,Zn),e=[$s.x,$s.y,$s.z],ao(e,zi,Oi,Bi,Js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new U,new U,new U,new U,new U,new U,new U,new U],dn=new U,Zs=new ds,zi=new U,Oi=new U,Bi=new U,Kn=new U,Zn=new U,ui=new U,xs=new U,Js=new U,$s=new U,fi=new U;function ao(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fi.fromArray(i,r);const a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),c=t.dot(fi),l=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Of=new ds,vs=new U,co=new U;class ac{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Of.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(co)),this.expandByPoint(vs.copy(t.center).sub(co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new U,lo=new U,Qs=new U,Jn=new U,ho=new U,tr=new U,uo=new U;class Ih{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lo.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(lo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),a=Jn.dot(this.direction),c=-Jn.dot(Qs),l=Jn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lo).addScaledVector(Qs,f),d}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){ho.subVectors(e,t),tr.subVectors(n,t),uo.crossVectors(ho,tr);let o=this.direction.dot(uo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,t);const c=a*this.direction.dot(tr.crossVectors(Jn,tr));if(c<0)return null;const l=a*this.direction.dot(ho.cross(Jn));if(l<0||c+l>o)return null;const h=-a*Jn.dot(uo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),o=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bf,t,kf)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),$n.crossVectors(n,Je),$n.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),$n.crossVectors(n,Je)),$n.normalize(),er.crossVectors(Je,$n),s[0]=$n.x,s[4]=er.x,s[8]=Je.x,s[1]=$n.y,s[5]=er.y,s[9]=Je.y,s[2]=$n.z,s[6]=er.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],M=n[11],T=n[15],E=s[0],w=s[4],L=s[8],B=s[12],y=s[1],S=s[5],H=s[9],W=s[13],j=s[2],tt=s[6],V=s[10],et=s[14],Z=s[3],_t=s[7],P=s[11],D=s[15];return r[0]=o*E+a*y+c*j+l*Z,r[4]=o*w+a*S+c*tt+l*_t,r[8]=o*L+a*H+c*V+l*P,r[12]=o*B+a*W+c*et+l*D,r[1]=h*E+u*y+f*j+d*Z,r[5]=h*w+u*S+f*tt+d*_t,r[9]=h*L+u*H+f*V+d*P,r[13]=h*B+u*W+f*et+d*D,r[2]=g*E+_*y+m*j+p*Z,r[6]=g*w+_*S+m*tt+p*_t,r[10]=g*L+_*H+m*V+p*P,r[14]=g*B+_*W+m*et+p*D,r[3]=v*E+x*y+M*j+T*Z,r[7]=v*w+x*S+M*tt+T*_t,r[11]=v*L+x*H+M*V+T*P,r[15]=v*B+x*W+M*et+T*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,x=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,M=h*_*l-g*u*l+g*a*d-o*_*d-h*a*p+o*u*p,T=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,E=e*v+n*x+s*M+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=v*w,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*w,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=x*w,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=M*w,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*w,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*w,t[12]=T*w,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*w,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,v=c*l,x=c*h,M=c*u,T=n.x,E=n.y,w=n.z;return s[0]=(1-(_+p))*T,s[1]=(d+M)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+x)*w,s[9]=(m-v)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),a=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);const l=1/r,h=1/o,u=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===Hn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===kr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h;let g,_;if(a===Hn)g=(o+r)*u,_=-2*u;else if(a===kr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new U,pn=new _e,Bf=new U(0,0,0),kf=new U(1,1,1),$n=new U,er=new U,Je=new U,Xc=new _e,qc=new Ws;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class cc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hf=0;const Yc=new U,Hi=new Ws,Dn=new _e,nr=new U,Ms=new U,Vf=new U,Gf=new Ws,jc=new U(1,0,0),Kc=new U(0,1,0),Zc=new U(0,0,1),Jc={type:"added"},Wf={type:"removed"},Vi={type:"childadded",child:null},fo={type:"childremoved",child:null};class ze extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new U,e=new bn,n=new Ws,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new $t}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Ms,nr,this.up):Dn.lookAt(nr,Ms,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ze.DEFAULT_UP=new U(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new U,Un=new U,po=new U,Nn=new U,Gi=new U,Wi=new U,$c=new U,mo=new U,go=new U,_o=new U,xo=new Me,vo=new Me,Mo=new Me;class cn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Un.subVectors(n,e),po.subVectors(t,e);const o=mn.dot(mn),a=mn.dot(Un),c=mn.dot(po),l=Un.dot(Un),h=Un.dot(po),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(o,Nn.y),c.addScaledVector(a,Nn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return xo.setScalar(0),vo.setScalar(0),Mo.setScalar(0),xo.fromBufferAttribute(t,e),vo.fromBufferAttribute(t,n),Mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xo,r.x),o.addScaledVector(vo,r.y),o.addScaledVector(Mo,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Un.subVectors(t,e),mn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),mn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Gi.subVectors(s,n),Wi.subVectors(r,n),mo.subVectors(t,n);const c=Gi.dot(mo),l=Wi.dot(mo);if(c<=0&&l<=0)return e.copy(n);go.subVectors(t,s);const h=Gi.dot(go),u=Wi.dot(go);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Gi,o);_o.subVectors(t,r);const d=Gi.dot(_o),g=Wi.dot(_o);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Wi,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return $c.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector($c,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Gi,o).addScaledVector(Wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function yo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=oc(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yo(o,r,t+1/3),this.g=yo(o,r,t),this.b=yo(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){const n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return ce.fromWorkingColorSpace(Be.copy(this),t),Math.round(Ce(Be.r*255,0,255))*65536+Math.round(Ce(Be.g*255,0,255))*256+Math.round(Ce(Be.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=En){ce.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(ir);const n=Cs(Qn.h,ir.h,e),s=Cs(Qn.s,ir.s,e),r=Cs(Qn.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new jt;jt.NAMES=Dh;let Xf=0;class Ii extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Qi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Ko,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class An extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new U,sr=new ht;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oc&&(t.usage=this.usage),t}}class Uh extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nh extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qf=0;const on=new _e,bo=new ze,Xi=new U,$e=new ds,ys=new ds,Le=new U;class me extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?Nh:Uh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return bo.lookAt(t),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Kt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ac);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors($e.min,ys.min),$e.expandByPoint(Le),Le.addVectors($e.max,ys.max),$e.expandByPoint(Le)):($e.expandByPoint(ys.min),$e.expandByPoint(ys.max))}$e.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(Xi.fromBufferAttribute(t,l),Le.add(Xi)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new U,c[L]=new U;const l=new U,h=new U,u=new U,f=new ht,d=new ht,g=new ht,_=new U,m=new U;function p(L,B,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,B),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),a[L].add(_),a[B].add(_),a[y].add(_),c[L].add(m),c[B].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,B=v.length;L<B;++L){const y=v[L],S=y.start,H=y.count;for(let W=S,j=S+H;W<j;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const x=new U,M=new U,T=new U,E=new U;function w(L){T.fromBufferAttribute(s,L),E.copy(T);const B=a[L];x.copy(B),x.sub(T.multiplyScalar(T.dot(B))).normalize(),M.crossVectors(E,B);const S=M.dot(c[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,S)}for(let L=0,B=v.length;L<B;++L){const y=v[L],S=y.start,H=y.count;for(let W=S,j=S+H;W<j;W+=3)w(t.getX(W+0)),w(t.getX(W+1)),w(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new en(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new _e,di=new Ih,rr=new ac,tl=new U,or=new U,ar=new U,cr=new U,So=new U,lr=new U,el=new U,hr=new U;class Qt extends ze{constructor(t=new me,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){lr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(So.fromBufferAttribute(u,t),o?lr.addScaledVector(So,h):lr.addScaledVector(So.sub(e),h))}e.add(lr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(rr.containsPoint(di.origin)===!1&&(di.intersectSphere(rr,tl)===null||di.origin.distanceToSquared(tl)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),di.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=x;M<T;M+=3){const E=a.getX(M),w=a.getX(M+1),L=a.getX(M+2);s=ur(this,p,t,n,l,h,u,E,w,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);s=ur(this,o,t,n,l,h,u,v,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=x;M<T;M+=3){const E=M,w=M+1,L=M+2;s=ur(this,p,t,n,l,h,u,E,w,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=m,x=m+1,M=m+2;s=ur(this,o,t,n,l,h,u,v,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Yf(i,t,e,n,s,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ai,a),c===null)return null;hr.copy(a),hr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(hr);return l<e.near||l>e.far?null:{distance:l,point:hr.clone(),object:i}}function ur(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,or),i.getVertexPosition(c,ar),i.getVertexPosition(l,cr);const h=Yf(i,t,e,n,or,ar,cr,el);if(h){const u=new U;cn.getBarycoord(el,or,ar,cr,u),s&&(h.uv=cn.getInterpolatedAttribute(s,a,c,l,u,new ht)),r&&(h.uv1=cn.getInterpolatedAttribute(r,a,c,l,u,new ht)),o&&(h.normal=cn.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};cn.getNormal(or,ar,cr,f.normal),h.face=f,h.barycoord=u}return h}class ps extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(_,m,p,v,x,M,T,E,w,L,B){const y=M/w,S=T/L,H=M/2,W=T/2,j=E/2,tt=w+1,V=L+1;let et=0,Z=0;const _t=new U;for(let P=0;P<V;P++){const D=P*S-W;for(let q=0;q<tt;q++){const $=q*y-H;_t[_]=$*v,_t[m]=D*x,_t[p]=j,l.push(_t.x,_t.y,_t.z),_t[_]=0,_t[m]=0,_t[p]=E>0?1:-1,h.push(_t.x,_t.y,_t.z),u.push(q/w),u.push(1-P/L),et+=1}}for(let P=0;P<L;P++)for(let D=0;D<w;D++){const q=f+D+tt*P,$=f+D+tt*(P+1),z=f+(D+1)+tt*(P+1),K=f+(D+1)+tt*P;c.push(q,$,K),c.push($,z,K),Z+=6}a.addGroup(d,Z,B),d+=Z,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){const t={};for(let e=0;e<i.length;e++){const n=cs(i[e]);for(const s in n)t[s]=n[s]}return t}function jf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Kf={clone:cs,merge:He};var Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zh extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new U,nl=new ht,il=new ht;class xn extends zh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,nl,il),e.subVectors(il,nl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qi=-90,Yi=1;class $f extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(qi,Yi,t,e);s.layers=this.layers,this.add(s);const r=new xn(qi,Yi,t,e);r.layers=this.layers,this.add(r);const o=new xn(qi,Yi,t,e);o.layers=this.layers,this.add(o);const a=new xn(qi,Yi,t,e);a.layers=this.layers,this.add(a);const c=new xn(qi,Yi,t,e);c.layers=this.layers,this.add(c);const l=new xn(qi,Yi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Oh extends Ye{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qf extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ri});r.uniforms.tEquirect.value=e;const o=new Qt(s,r),a=e.minFilter;return e.minFilter===Ei&&(e.minFilter=vn),new $f(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Eo=new U,td=new U,ed=new $t;class zn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Eo.subVectors(n,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Eo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ed.getNormalMatrix(t),s=this.coplanarPoint(Eo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new ac,fr=new U;class lc{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],x=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,m-d,M-p).normalize(),n[1].setComponents(c+r,f+l,m+d,M+p).normalize(),n[2].setComponents(c+o,f+h,m+g,M+v).normalize(),n[3].setComponents(c-o,f-h,m-g,M-v).normalize(),n[4].setComponents(c-a,f-u,m-_,M-x).normalize(),e===Hn)n[5].setComponents(c+a,f+u,m+_,M+x).normalize();else if(e===kr)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class ls extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*f-o;for(let x=0;x<l;x++){const M=x*u-r;g.push(M,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const x=v+l*p,M=v+l*(p+1),T=v+1+l*(p+1),E=v+1+l*p;d.push(x,M,E),d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.width,t.height,t.widthSegments,t.heightSegments)}}var id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ld=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ud=`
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
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,lp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,up=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,vp=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,yp=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,Sp=`#define NORMAL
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
}`,Ep=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Tp=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Rp=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Up=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:od,alphatest_fragment:ad,alphatest_pars_fragment:cd,aomap_fragment:ld,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:fd,begin_vertex:dd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:_d,clipping_planes_fragment:xd,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:yd,color_fragment:bd,color_pars_fragment:Sd,color_pars_vertex:Ed,color_vertex:wd,common:Td,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Rd,displacementmap_vertex:Pd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Id,colorspace_fragment:Dd,colorspace_pars_fragment:Ud,envmap_fragment:Nd,envmap_common_pars_fragment:Fd,envmap_pars_fragment:zd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:Kd,envmap_vertex:Bd,fog_vertex:kd,fog_pars_vertex:Hd,fog_fragment:Vd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:Yd,lights_pars_begin:jd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Jd,lights_phong_fragment:$d,lights_phong_pars_fragment:Qd,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:c0,map_fragment:l0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:_0,morphtarget_pars_vertex:x0,morphtarget_vertex:v0,normal_fragment_begin:M0,normal_fragment_maps:y0,normal_pars_fragment:b0,normal_pars_vertex:S0,normal_vertex:E0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:R0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:I0,project_vertex:D0,dithering_fragment:U0,dithering_pars_fragment:N0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:k0,shadowmask_pars_fragment:H0,skinbase_vertex:V0,skinning_pars_vertex:G0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:j0,tonemapping_pars_fragment:K0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:$0,uv_pars_vertex:Q0,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:op,cube_frag:ap,depth_vert:cp,depth_frag:lp,distanceRGBA_vert:hp,distanceRGBA_frag:up,equirect_vert:fp,equirect_frag:dp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:_p,meshlambert_vert:xp,meshlambert_frag:vp,meshmatcap_vert:Mp,meshmatcap_frag:yp,meshnormal_vert:bp,meshnormal_frag:Sp,meshphong_vert:Ep,meshphong_frag:wp,meshphysical_vert:Tp,meshphysical_frag:Ap,meshtoon_vert:Cp,meshtoon_frag:Rp,points_vert:Pp,points_frag:Lp,shadow_vert:Ip,shadow_frag:Dp,sprite_vert:Up,sprite_frag:Np},vt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},wn={basic:{uniforms:He([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:He([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:He([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:He([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:He([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:He([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:He([vt.points,vt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:He([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:He([vt.common,vt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:He([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:He([vt.sprite,vt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:He([vt.common,vt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:He([vt.lights,vt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};wn.physical={uniforms:He([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const dr={r:0,b:0,g:0},mi=new bn,Fp=new _e;function zp(i,t,e,n,s,r,o){const a=new jt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===Gr)?(h===void 0&&(h=new Qt(new ps(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:cs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(x.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(mi)),h.material.toneMapped=ce.getTransfer(M.colorSpace)!==pe,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Qt(new ls(2,2),new Xn({name:"BackgroundMaterial",uniforms:cs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ce.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(dr,Fh(i)),n.buffers.color.setClear(dr.r,dr.g,dr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:_,addToRenderList:m}}function Op(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,S,H,W,j){let tt=!1;const V=u(W,H,S);r!==V&&(r=V,l(r.object)),tt=d(y,W,H,j),tt&&g(y,W,H,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,M(y,S,H,W),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,S,H){const W=H.wireframe===!0;let j=n[y.id];j===void 0&&(j={},n[y.id]=j);let tt=j[S.id];tt===void 0&&(tt={},j[S.id]=tt);let V=tt[W];return V===void 0&&(V=f(c()),tt[W]=V),V}function f(y){const S=[],H=[],W=[];for(let j=0;j<e;j++)S[j]=0,H[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:H,attributeDivisors:W,object:y,attributes:{},index:null}}function d(y,S,H,W){const j=r.attributes,tt=S.attributes;let V=0;const et=H.getAttributes();for(const Z in et)if(et[Z].location>=0){const P=j[Z];let D=tt[Z];if(D===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(D=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(D=y.instanceColor)),P===void 0||P.attribute!==D||D&&P.data!==D.data)return!0;V++}return r.attributesNum!==V||r.index!==W}function g(y,S,H,W){const j={},tt=S.attributes;let V=0;const et=H.getAttributes();for(const Z in et)if(et[Z].location>=0){let P=tt[Z];P===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(P=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(P=y.instanceColor));const D={};D.attribute=P,P&&P.data&&(D.data=P.data),j[Z]=D,V++}r.attributes=j,r.attributesNum=V,r.index=W}function _(){const y=r.newAttributes;for(let S=0,H=y.length;S<H;S++)y[S]=0}function m(y){p(y,0)}function p(y,S){const H=r.newAttributes,W=r.enabledAttributes,j=r.attributeDivisors;H[y]=1,W[y]===0&&(i.enableVertexAttribArray(y),W[y]=1),j[y]!==S&&(i.vertexAttribDivisor(y,S),j[y]=S)}function v(){const y=r.newAttributes,S=r.enabledAttributes;for(let H=0,W=S.length;H<W;H++)S[H]!==y[H]&&(i.disableVertexAttribArray(H),S[H]=0)}function x(y,S,H,W,j,tt,V){V===!0?i.vertexAttribIPointer(y,S,H,j,tt):i.vertexAttribPointer(y,S,H,W,j,tt)}function M(y,S,H,W){_();const j=W.attributes,tt=H.getAttributes(),V=S.defaultAttributeValues;for(const et in tt){const Z=tt[et];if(Z.location>=0){let _t=j[et];if(_t===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor)),_t!==void 0){const P=_t.normalized,D=_t.itemSize,q=t.get(_t);if(q===void 0)continue;const $=q.buffer,z=q.type,K=q.bytesPerElement,ft=z===i.INT||z===i.UNSIGNED_INT||_t.gpuType===$a;if(_t.isInterleavedBufferAttribute){const ut=_t.data,Mt=ut.stride,bt=_t.offset;if(ut.isInstancedInterleavedBuffer){for(let Ot=0;Ot<Z.locationSize;Ot++)p(Z.location+Ot,ut.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ot=0;Ot<Z.locationSize;Ot++)m(Z.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ot=0;Ot<Z.locationSize;Ot++)x(Z.location+Ot,D/Z.locationSize,z,P,Mt*K,(bt+D/Z.locationSize*Ot)*K,ft)}else{if(_t.isInstancedBufferAttribute){for(let ut=0;ut<Z.locationSize;ut++)p(Z.location+ut,_t.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ut=0;ut<Z.locationSize;ut++)m(Z.location+ut);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ut=0;ut<Z.locationSize;ut++)x(Z.location+ut,D/Z.locationSize,z,P,D*K,D/Z.locationSize*ut*K,ft)}}else if(V!==void 0){const P=V[et];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(Z.location,P);break;case 3:i.vertexAttrib3fv(Z.location,P);break;case 4:i.vertexAttrib4fv(Z.location,P);break;default:i.vertexAttrib1fv(Z.location,P)}}}}v()}function T(){L();for(const y in n){const S=n[y];for(const H in S){const W=S[H];for(const j in W)h(W[j].object),delete W[j];delete S[H]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const S=n[y.id];for(const H in S){const W=S[H];for(const j in W)h(W[j].object),delete W[j];delete S[H]}delete n[y.id]}function w(y){for(const S in n){const H=n[S];if(H[y.id]===void 0)continue;const W=H[y.id];for(const j in W)h(W[j].object),delete W[j];delete H[y.id]}}function L(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:B,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Bp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<f.length;_++)e.update(g,n,f[_])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Mn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const L=w===Gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==kn&&!L)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:T,maxSamples:E}}function Hp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new zn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,x=v*4;let M=p.clippingState||null;c.value=M,M=h(g,f,x,d);for(let T=0;T!==x;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=d;x!==_;++x,M+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Vp(i){let t=new WeakMap;function e(o,a){return a===ia?o.mapping=ss:a===sa&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ia||a===sa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Qf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Rs extends zh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ji=4,sl=[.125,.215,.35,.446,.526,.582],Mi=20,wo=new Rs,rl=new jt;let To=null,Ao=0,Co=0,Ro=!1;const _i=(1+Math.sqrt(5))/2,ji=1/_i,ol=[new U(-_i,ji,0),new U(_i,ji,0),new U(-ji,0,_i),new U(ji,0,_i),new U(0,_i,-ji),new U(0,_i,ji),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){To=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(To,Ao,Co),this._renderer.xr.enabled=Ro,t.scissorTest=!1,pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),To=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Gs,format:Mn,colorSpace:li,depthBuffer:!1},s=cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gp(r)),this._blurMaterial=Wp(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,wo)}_sceneToCubeUV(t,e,n,s){const a=new xn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(rl),h.toneMapping=oi,h.autoClear=!1;const d=new An({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new Qt(new ps,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(rl),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;pr(s,v*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;pr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ol[(s-r-1)%ol.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Mi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Mi;m>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const p=[];let v=0;for(let w=0;w<Mi;++w){const L=w/_,B=Math.exp(-L*L/2);p.push(B),w===0?v+=B:w<m&&(v+=2*B)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const M=this._sizeLods[s],T=3*M*(s>x-Ji?s-x+Ji:0),E=4*(this._cubeSize-M);pr(e,T,E,3*M,2*M),c.setRenderTarget(e),c.render(u,wo)}}function Gp(i){const t=[],e=[],n=[];let s=i;const r=i-Ji+1+sl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ji?c=sl[o-i+Ji-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*d),x=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let E=0;E<d;E++){const w=E%3*2/3-1,L=E>2?0:-1,B=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];v.set(B,_*g*E),x.set(f,m*g*E);const y=[E,E,E,E,E,E];M.set(y,p*g*E)}const T=new me;T.setAttribute("position",new en(v,_)),T.setAttribute("uv",new en(x,m)),T.setAttribute("faceIndex",new en(M,p)),t.push(T),s>Ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cl(i,t,e){const n=new Ci(i,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wp(i,t,e){const n=new Float32Array(Mi),s=new U(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ll(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function hl(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function Xp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ia||c===sa,h=c===ss||c===rs;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new al(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new al(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yp(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const v=d.array;_=d.version;for(let x=0,M=v.length;x<M;x+=3){const T=v[x+0],E=v[x+1],w=v[x+2];f.push(T,E,E,w,w,T)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const T=x+0,E=x+1,w=x+2;f.push(T,E,E,w,w,T)}}else return;const m=new(Rh(f)?Nh:Uh)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function jp(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v];for(let v=0;v<_.length;v++)e.update(p,n,_[v])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zp(i,t,e){const n=new WeakMap,s=new Me;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let T=a.attributes.position.count*M,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const w=new Float32Array(T*E*4*u),L=new Lh(w,T,E,u);L.type=kn,L.needsUpdate=!0;const B=M*4;for(let S=0;S<u;S++){const H=p[S],W=v[S],j=x[S],tt=T*E*4*S;for(let V=0;V<H.count;V++){const et=V*B;g===!0&&(s.fromBufferAttribute(H,V),w[tt+et+0]=s.x,w[tt+et+1]=s.y,w[tt+et+2]=s.z,w[tt+et+3]=0),_===!0&&(s.fromBufferAttribute(W,V),w[tt+et+4]=s.x,w[tt+et+5]=s.y,w[tt+et+6]=s.z,w[tt+et+7]=0),m===!0&&(s.fromBufferAttribute(j,V),w[tt+et+8]=s.x,w[tt+et+9]=s.y,w[tt+et+10]=s.z,w[tt+et+11]=j.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new ht(T,E)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jp(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class kh extends Ye{constructor(t,e,n,s,r,o,a,c,l,h=ts){if(h!==ts&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=Ai),n===void 0&&h===as&&(n=os),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hh=new Ye,ul=new kh(1,1),Vh=new Lh,Gh=new zf,Wh=new Oh,fl=[],dl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function ms(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=fl[s];if(r===void 0&&(r=new Float32Array(s),fl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xr(i,t){let e=dl[t];e===void 0&&(e=new Int32Array(t),dl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $p(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function nm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),Pe(e,n)}}function im(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),Pe(e,n)}}function sm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),Pe(e,n)}}function rm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function lm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=Ch,r=ul):r=Hh,e.setTexture2D(t||r,s)}function pm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gh,s)}function mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wh,s)}function gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vh,s)}function _m(i){switch(i){case 5126:return $p;case 35664:return Qp;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return om;case 35668:case 35672:return am;case 35669:case 35673:return cm;case 5125:return lm;case 36294:return hm;case 36295:return um;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function xm(i,t){i.uniform1fv(this.addr,t)}function vm(i,t){const e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function Mm(i,t){const e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function ym(i,t){const e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function bm(i,t){const e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sm(i,t){const e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Em(i,t){const e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wm(i,t){i.uniform1iv(this.addr,t)}function Tm(i,t){i.uniform2iv(this.addr,t)}function Am(i,t){i.uniform3iv(this.addr,t)}function Cm(i,t){i.uniform4iv(this.addr,t)}function Rm(i,t){i.uniform1uiv(this.addr,t)}function Pm(i,t){i.uniform2uiv(this.addr,t)}function Lm(i,t){i.uniform3uiv(this.addr,t)}function Im(i,t){i.uniform4uiv(this.addr,t)}function Dm(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hh,r[o])}function Um(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gh,r[o])}function Nm(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wh,r[o])}function Fm(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vh,r[o])}function zm(i){switch(i){case 5126:return xm;case 35664:return vm;case 35665:return Mm;case 35666:return ym;case 35674:return bm;case 35675:return Sm;case 35676:return Em;case 5124:case 35670:return wm;case 35667:case 35671:return Tm;case 35668:case 35672:return Am;case 35669:case 35673:return Cm;case 5125:return Rm;case 36294:return Pm;case 36295:return Lm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Fm}}class Om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_m(e.type)}}class Bm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zm(e.type)}}class km{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Po=/(\w+)(\])?(\[|\.)?/g;function _l(i,t){i.seq.push(t),i.map[t.id]=t}function Hm(i,t,e){const n=i.name,s=n.length;for(Po.lastIndex=0;;){const r=Po.exec(n),o=Po.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_l(e,l===void 0?new Om(a,i,t):new Bm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new km(a),_l(e,u)),e=u}}}class Lr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Hm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function xl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vm=37297;let Gm=0;function Wm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Xm(i){const t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(i);let n;switch(t===e?n="":t===Br&&e===Or?n="LinearDisplayP3ToLinearSRGB":t===Or&&e===Br&&(n="LinearSRGBToLinearDisplayP3"),i){case li:case Wr:return[n,"LinearTransferOETF"];case En:case rc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function vl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wm(i.getShaderSource(t),o)}else return s}function qm(i,t){const e=Xm(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ym(i,t){let e;switch(t){case qu:e="Linear";break;case Yu:e="Reinhard";break;case ju:e="Cineon";break;case Ku:e="ACESFilmic";break;case Ju:e="AgX";break;case $u:e="Neutral";break;case Zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mr=new U;function jm(){ce.getLuminanceCoefficients(mr);const i=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function Zm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ss(i){return i!==""}function Ml(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $m=/^[ \t]*#include +<([\w\d./]+)>/gm;function Da(i){return i.replace($m,t1)}const Qm=new Map;function t1(i,t){let e=Jt[t];if(e===void 0){const n=Qm.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Da(e)}const e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bl(i){return i.replace(e1,n1)}function n1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function i1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function s1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function o1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ja:t="ENVMAP_BLENDING_MULTIPLY";break;case Wu:t="ENVMAP_BLENDING_MIX";break;case Xu:t="ENVMAP_BLENDING_ADD";break}return t}function a1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function c1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=i1(e),l=s1(e),h=r1(e),u=o1(e),f=a1(e),d=Km(e),g=Zm(r),_=s.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),p.length>0&&(p+=`
`)):(m=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),p=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==oi?Ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Da(o),o=Ml(o,e),o=yl(o,e),a=Da(a),a=Ml(a,e),a=yl(a,e),o=bl(o),a=bl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=v+m+o,M=v+p+a,T=xl(s,s.VERTEX_SHADER,x),E=xl(s,s.FRAGMENT_SHADER,M);s.attachShader(_,T),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(S){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(_).trim(),W=s.getShaderInfoLog(T).trim(),j=s.getShaderInfoLog(E).trim();let tt=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,E);else{const et=vl(s,T,"vertex"),Z=vl(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+H+`
`+et+`
`+Z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||j==="")&&(V=!1);V&&(S.diagnostics={runnable:tt,programLog:H,vertexShader:{log:W,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(T),s.deleteShader(E),L=new Lr(s,_),B=Jm(s,_)}let L;this.getUniforms=function(){return L===void 0&&w(this),L};let B;this.getAttributes=function(){return B===void 0&&w(this),B};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Vm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let l1=0;class h1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new u1(t),e.set(t,n)),n}}class u1{constructor(t){this.id=l1++,this.code=t,this.usedTimes=0}}function f1(i,t,e,n,s,r,o){const a=new cc,c=new h1,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,H,W,j){const tt=W.fog,V=j.geometry,et=y.isMeshStandardMaterial?W.environment:null,Z=(y.isMeshStandardMaterial?e:t).get(y.envMap||et),_t=Z&&Z.mapping===Gr?Z.image.height:null,P=_[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const D=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,q=D!==void 0?D.length:0;let $=0;V.morphAttributes.position!==void 0&&($=1),V.morphAttributes.normal!==void 0&&($=2),V.morphAttributes.color!==void 0&&($=3);let z,K,ft,ut;if(P){const Xe=wn[P];z=Xe.vertexShader,K=Xe.fragmentShader}else z=y.vertexShader,K=y.fragmentShader,c.update(y),ft=c.getVertexShaderID(y),ut=c.getFragmentShaderID(y);const Mt=i.getRenderTarget(),bt=j.isInstancedMesh===!0,Ot=j.isBatchedMesh===!0,Vt=!!y.map,st=!!y.matcap,R=!!Z,gt=!!y.aoMap,rt=!!y.lightMap,ct=!!y.bumpMap,pt=!!y.normalMap,zt=!!y.displacementMap,yt=!!y.emissiveMap,C=!!y.metalnessMap,b=!!y.roughnessMap,G=y.anisotropy>0,nt=y.clearcoat>0,ot=y.dispersion>0,it=y.iridescence>0,Nt=y.sheen>0,xt=y.transmission>0,At=G&&!!y.anisotropyMap,ee=nt&&!!y.clearcoatMap,dt=nt&&!!y.clearcoatNormalMap,Ct=nt&&!!y.clearcoatRoughnessMap,Xt=it&&!!y.iridescenceMap,qt=it&&!!y.iridescenceThicknessMap,Pt=Nt&&!!y.sheenColorMap,ne=Nt&&!!y.sheenRoughnessMap,Zt=!!y.specularMap,fe=!!y.specularColorMap,N=!!y.specularIntensityMap,wt=xt&&!!y.transmissionMap,Q=xt&&!!y.thicknessMap,at=!!y.gradientMap,St=!!y.alphaMap,Tt=y.alphaTest>0,ie=!!y.alphaHash,we=!!y.extensions;let We=oi;y.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(We=i.toneMapping);const se={shaderID:P,shaderType:y.type,shaderName:y.name,vertexShader:z,fragmentShader:K,defines:y.defines,customVertexShaderID:ft,customFragmentShaderID:ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Ot,batchingColor:Ot&&j._colorsTexture!==null,instancing:bt,instancingColor:bt&&j.instanceColor!==null,instancingMorph:bt&&j.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:li,alphaToCoverage:!!y.alphaToCoverage,map:Vt,matcap:st,envMap:R,envMapMode:R&&Z.mapping,envMapCubeUVHeight:_t,aoMap:gt,lightMap:rt,bumpMap:ct,normalMap:pt,displacementMap:d&&zt,emissiveMap:yt,normalMapObjectSpace:pt&&y.normalMapType===nf,normalMapTangentSpace:pt&&y.normalMapType===sc,metalnessMap:C,roughnessMap:b,anisotropy:G,anisotropyMap:At,clearcoat:nt,clearcoatMap:ee,clearcoatNormalMap:dt,clearcoatRoughnessMap:Ct,dispersion:ot,iridescence:it,iridescenceMap:Xt,iridescenceThicknessMap:qt,sheen:Nt,sheenColorMap:Pt,sheenRoughnessMap:ne,specularMap:Zt,specularColorMap:fe,specularIntensityMap:N,transmission:xt,transmissionMap:wt,thicknessMap:Q,gradientMap:at,opaque:y.transparent===!1&&y.blending===Qi&&y.alphaToCoverage===!1,alphaMap:St,alphaTest:Tt,alphaHash:ie,combine:y.combine,mapUv:Vt&&m(y.map.channel),aoMapUv:gt&&m(y.aoMap.channel),lightMapUv:rt&&m(y.lightMap.channel),bumpMapUv:ct&&m(y.bumpMap.channel),normalMapUv:pt&&m(y.normalMap.channel),displacementMapUv:zt&&m(y.displacementMap.channel),emissiveMapUv:yt&&m(y.emissiveMap.channel),metalnessMapUv:C&&m(y.metalnessMap.channel),roughnessMapUv:b&&m(y.roughnessMap.channel),anisotropyMapUv:At&&m(y.anisotropyMap.channel),clearcoatMapUv:ee&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:ne&&m(y.sheenRoughnessMap.channel),specularMapUv:Zt&&m(y.specularMap.channel),specularColorMapUv:fe&&m(y.specularColorMap.channel),specularIntensityMapUv:N&&m(y.specularIntensityMap.channel),transmissionMapUv:wt&&m(y.transmissionMap.channel),thicknessMapUv:Q&&m(y.thicknessMap.channel),alphaMapUv:St&&m(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(pt||G),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!V.attributes.uv&&(Vt||St),fog:!!tt,useFog:y.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:j.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Vt&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ue,flipSided:y.side===qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:we&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&y.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function v(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const H in y.defines)S.push(H),S.push(y.defines[H]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),y.push(a.mask)}function T(y){const S=_[y.type];let H;if(S){const W=wn[S];H=Kf.clone(W.uniforms)}else H=y.uniforms;return H}function E(y,S){let H;for(let W=0,j=h.length;W<j;W++){const tt=h[W];if(tt.cacheKey===S){H=tt,++H.usedTimes;break}}return H===void 0&&(H=new c1(i,S,y,r),h.push(H)),H}function w(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function L(y){c.remove(y)}function B(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:T,acquireProgram:E,releaseProgram:w,releaseShaderCache:L,programs:h,dispose:B}}function d1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function El(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||p1),n.length>1&&n.sort(f||El),s.length>1&&s.sort(f||El)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function m1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new wl,i.set(n,[o])):s>=r.length?(o=new wl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function g1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new jt};break;case"SpotLight":e={position:new U,direction:new U,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function _1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let x1=0;function v1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M1(i){const t=new g1,e=_1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new _e,o=new _e;function a(l){let h=0,u=0,f=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,v=0,x=0,M=0,T=0,E=0,w=0;l.sort(v1);for(let B=0,y=l.length;B<y;B++){const S=l[B],H=S.color,W=S.intensity,j=S.distance,tt=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=H.r*W,u+=H.g*W,f+=H.b*W;else if(S.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(S.sh.coefficients[V],W);w++}else if(S.isDirectionalLight){const V=t.get(S);if(V.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const et=S.shadow,Z=e.get(S);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=tt,n.directionalShadowMatrix[d]=S.shadow.matrix,v++}n.directional[d]=V,d++}else if(S.isSpotLight){const V=t.get(S);V.position.setFromMatrixPosition(S.matrixWorld),V.color.copy(H).multiplyScalar(W),V.distance=j,V.coneCos=Math.cos(S.angle),V.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),V.decay=S.decay,n.spot[_]=V;const et=S.shadow;if(S.map&&(n.spotLightMap[T]=S.map,T++,et.updateMatrices(S),S.castShadow&&E++),n.spotLightMatrix[_]=et.matrix,S.castShadow){const Z=e.get(S);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=tt,M++}_++}else if(S.isRectAreaLight){const V=t.get(S);V.color.copy(H).multiplyScalar(W),V.halfWidth.set(S.width*.5,0,0),V.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=V,m++}else if(S.isPointLight){const V=t.get(S);if(V.color.copy(S.color).multiplyScalar(S.intensity),V.distance=S.distance,V.decay=S.decay,S.castShadow){const et=S.shadow,Z=e.get(S);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,Z.shadowCameraNear=et.camera.near,Z.shadowCameraFar=et.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=S.shadow.matrix,x++}n.point[g]=V,g++}else if(S.isHemisphereLight){const V=t.get(S);V.skyColor.copy(S.color).multiplyScalar(W),V.groundColor.copy(S.groundColor).multiplyScalar(W),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==x||L.numSpotShadows!==M||L.numSpotMaps!==T||L.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=x,L.numSpotShadows=M,L.numSpotMaps=T,L.numLightProbes=w,n.version=x1++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const x=l[p];if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(x.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Tl(i){const t=new M1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function y1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Tl(i),t.set(s,[a])):r>=o.length?(a=new Tl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class b1 extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class S1 extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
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
}`;function T1(i,t,e){let n=new lc;const s=new ht,r=new ht,o=new Me,a=new b1({depthPacking:ef}),c=new S1,l={},h=e.maxTextureSize,u={[ai]:qe,[qe]:ai,[Ue]:Ue},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:E1,fragmentShader:w1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new me;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Qt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mh;let p=this.type;this.render=function(E,w,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const B=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ri),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const W=p!==Fn&&this.type===Fn,j=p===Fn&&this.type!==Fn;for(let tt=0,V=E.length;tt<V;tt++){const et=E[tt],Z=et.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const _t=Z.getFrameExtents();if(s.multiply(_t),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_t.x),s.x=r.x*_t.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_t.y),s.y=r.y*_t.y,Z.mapSize.y=r.y)),Z.map===null||W===!0||j===!0){const D=this.type!==Fn?{minFilter:hn,magFilter:hn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ci(s.x,s.y,D),Z.map.texture.name=et.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();const P=Z.getViewportCount();for(let D=0;D<P;D++){const q=Z.getViewport(D);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),H.viewport(o),Z.updateMatrices(et,D),n=Z.getFrustum(),M(w,L,Z.camera,et,this.type)}Z.isPointLightShadow!==!0&&this.type===Fn&&v(Z,L),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(B,y,S)};function v(E,w){const L=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,L,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,L,d,_,null)}function x(E,w,L,B){let y=null;const S=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)y=S;else if(y=L.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const H=y.uuid,W=w.uuid;let j=l[H];j===void 0&&(j={},l[H]=j);let tt=j[W];tt===void 0&&(tt=y.clone(),j[W]=tt,w.addEventListener("dispose",T)),y=tt}if(y.visible=w.visible,y.wireframe=w.wireframe,B===Fn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const H=i.properties.get(y);H.light=L}return y}function M(E,w,L,B,y){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Fn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const W=t.update(E),j=E.material;if(Array.isArray(j)){const tt=W.groups;for(let V=0,et=tt.length;V<et;V++){const Z=tt[V],_t=j[Z.materialIndex];if(_t&&_t.visible){const P=x(E,_t,B,y);E.onBeforeShadow(i,E,w,L,W,P,Z),i.renderBufferDirect(L,null,W,P,E,Z),E.onAfterShadow(i,E,w,L,W,P,Z)}}}else if(j.visible){const tt=x(E,j,B,y);E.onBeforeShadow(i,E,w,L,W,tt,null),i.renderBufferDirect(L,null,W,tt,E,null),E.onAfterShadow(i,E,w,L,W,tt,null)}}const H=E.children;for(let W=0,j=H.length;W<j;W++)M(H[W],w,L,B,y)}function T(E){E.target.removeEventListener("dispose",T);for(const L in l){const B=l[L],y=E.target.uuid;y in B&&(B[y].dispose(),delete B[y])}}}const A1={[Zo]:Jo,[$o]:ea,[Qo]:na,[is]:ta,[Jo]:Zo,[ea]:$o,[na]:Qo,[ta]:is};function C1(i){function t(){let N=!1;const wt=new Me;let Q=null;const at=new Me(0,0,0,0);return{setMask:function(St){Q!==St&&!N&&(i.colorMask(St,St,St,St),Q=St)},setLocked:function(St){N=St},setClear:function(St,Tt,ie,we,We){We===!0&&(St*=we,Tt*=we,ie*=we),wt.set(St,Tt,ie,we),at.equals(wt)===!1&&(i.clearColor(St,Tt,ie,we),at.copy(wt))},reset:function(){N=!1,Q=null,at.set(-1,0,0,0)}}}function e(){let N=!1,wt=!1,Q=null,at=null,St=null;return{setReversed:function(Tt){wt=Tt},setTest:function(Tt){Tt?ft(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Tt){Q!==Tt&&!N&&(i.depthMask(Tt),Q=Tt)},setFunc:function(Tt){if(wt&&(Tt=A1[Tt]),at!==Tt){switch(Tt){case Zo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case ta:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){St!==Tt&&(i.clearDepth(Tt),St=Tt)},reset:function(){N=!1,Q=null,at=null,St=null}}}function n(){let N=!1,wt=null,Q=null,at=null,St=null,Tt=null,ie=null,we=null,We=null;return{setTest:function(se){N||(se?ft(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(se){wt!==se&&!N&&(i.stencilMask(se),wt=se)},setFunc:function(se,Xe,Pn){(Q!==se||at!==Xe||St!==Pn)&&(i.stencilFunc(se,Xe,Pn),Q=se,at=Xe,St=Pn)},setOp:function(se,Xe,Pn){(Tt!==se||ie!==Xe||we!==Pn)&&(i.stencilOp(se,Xe,Pn),Tt=se,ie=Xe,we=Pn)},setLocked:function(se){N=se},setClear:function(se){We!==se&&(i.clearStencil(se),We=se)},reset:function(){N=!1,wt=null,Q=null,at=null,St=null,Tt=null,ie=null,we=null,We=null}}}const s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,m=null,p=null,v=null,x=null,M=null,T=null,E=new jt(0,0,0),w=0,L=!1,B=null,y=null,S=null,H=null,W=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,V=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(et)[1]),tt=V>=1):et.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),tt=V>=2);let Z=null,_t={};const P=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),q=new Me().fromArray(P),$=new Me().fromArray(D);function z(N,wt,Q,at){const St=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(N,Tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<Q;ie++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(wt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Tt}const K={};K[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),r.setFunc(is),rt(!1),ct(Dc),ft(i.CULL_FACE),R(ri);function ft(N){l[N]!==!0&&(i.enable(N),l[N]=!0)}function ut(N){l[N]!==!1&&(i.disable(N),l[N]=!1)}function Mt(N,wt){return h[N]!==wt?(i.bindFramebuffer(N,wt),h[N]=wt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=wt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function bt(N,wt){let Q=f,at=!1;if(N){Q=u.get(wt),Q===void 0&&(Q=[],u.set(wt,Q));const St=N.textures;if(Q.length!==St.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,ie=St.length;Tt<ie;Tt++)Q[Tt]=i.COLOR_ATTACHMENT0+Tt;Q.length=St.length,at=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,at=!0);at&&i.drawBuffers(Q)}function Ot(N){return d!==N?(i.useProgram(N),d=N,!0):!1}const Vt={[vi]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[Cu]:i.FUNC_REVERSE_SUBTRACT};Vt[Ru]=i.MIN,Vt[Pu]=i.MAX;const st={[Lu]:i.ZERO,[Iu]:i.ONE,[Du]:i.SRC_COLOR,[jo]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[Nu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Fu]:i.ONE_MINUS_DST_ALPHA,[ku]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Vu]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function R(N,wt,Q,at,St,Tt,ie,we,We,se){if(N===ri){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(ft(i.BLEND),g=!0),N!==Tu){if(N!==_||se!==L){if((m!==vi||x!==vi)&&(i.blendEquation(i.FUNC_ADD),m=vi,x=vi),se)switch(N){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}p=null,v=null,M=null,T=null,E.set(0,0,0),w=0,_=N,L=se}return}St=St||wt,Tt=Tt||Q,ie=ie||at,(wt!==m||St!==x)&&(i.blendEquationSeparate(Vt[wt],Vt[St]),m=wt,x=St),(Q!==p||at!==v||Tt!==M||ie!==T)&&(i.blendFuncSeparate(st[Q],st[at],st[Tt],st[ie]),p=Q,v=at,M=Tt,T=ie),(we.equals(E)===!1||We!==w)&&(i.blendColor(we.r,we.g,we.b,We),E.copy(we),w=We),_=N,L=!1}function gt(N,wt){N.side===Ue?ut(i.CULL_FACE):ft(i.CULL_FACE);let Q=N.side===qe;wt&&(Q=!Q),rt(Q),N.blending===Qi&&N.transparent===!1?R(ri):R(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const at=N.stencilWrite;o.setTest(at),at&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),zt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(N){B!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),B=N)}function ct(N){N!==Eu?(ft(i.CULL_FACE),N!==y&&(N===Dc?i.cullFace(i.BACK):N===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),y=N}function pt(N){N!==S&&(tt&&i.lineWidth(N),S=N)}function zt(N,wt,Q){N?(ft(i.POLYGON_OFFSET_FILL),(H!==wt||W!==Q)&&(i.polygonOffset(wt,Q),H=wt,W=Q)):ut(i.POLYGON_OFFSET_FILL)}function yt(N){N?ft(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+j-1),Z!==N&&(i.activeTexture(N),Z=N)}function b(N,wt,Q){Q===void 0&&(Z===null?Q=i.TEXTURE0+j-1:Q=Z);let at=_t[Q];at===void 0&&(at={type:void 0,texture:void 0},_t[Q]=at),(at.type!==N||at.texture!==wt)&&(Z!==Q&&(i.activeTexture(Q),Z=Q),i.bindTexture(N,wt||K[N]),at.type=N,at.texture=wt)}function G(){const N=_t[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(N){q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function Pt(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function ne(N,wt){let Q=c.get(wt);Q===void 0&&(Q=new WeakMap,c.set(wt,Q));let at=Q.get(N);at===void 0&&(at=i.getUniformBlockIndex(wt,N.name),Q.set(N,at))}function Zt(N,wt){const at=c.get(wt).get(N);a.get(wt)!==at&&(i.uniformBlockBinding(wt,at,N.__bindingPointIndex),a.set(wt,at))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Z=null,_t={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,m=null,p=null,v=null,x=null,M=null,T=null,E=new jt(0,0,0),w=0,L=!1,B=null,y=null,S=null,H=null,W=null,q.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ft,disable:ut,bindFramebuffer:Mt,drawBuffers:bt,useProgram:Ot,setBlending:R,setMaterial:gt,setFlipSided:rt,setCullFace:ct,setLineWidth:pt,setPolygonOffset:zt,setScissorTest:yt,activeTexture:C,bindTexture:b,unbindTexture:G,compressedTexImage2D:nt,compressedTexImage3D:ot,texImage2D:Ct,texImage3D:Xt,updateUBOMapping:ne,uniformBlockBinding:Zt,texStorage2D:ee,texStorage3D:dt,texSubImage2D:it,texSubImage3D:Nt,compressedTexSubImage2D:xt,compressedTexSubImage3D:At,scissor:qt,viewport:Pt,reset:fe}}function Al(i,t,e,n){const s=R1(n);switch(e){case yh:return i*t;case Sh:return i*t;case Eh:return i*t*2;case wh:return i*t/s.components*s.byteLength;case ec:return i*t/s.components*s.byteLength;case Th:return i*t*2/s.components*s.byteLength;case nc:return i*t*2/s.components*s.byteLength;case bh:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case ic:return i*t*4/s.components*s.byteLength;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:case ha:return Math.max(i,16)*Math.max(t,8)/4;case aa:case la:return Math.max(i,8)*Math.max(t,8)/2;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ah:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function R1(i){switch(i){case Wn:case xh:return{byteLength:1,components:1};case Fs:case vh:case Gs:return{byteLength:2,components:1};case Qa:case tc:return{byteLength:2,components:4};case Ai:case $a:case kn:return{byteLength:4,components:1};case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function P1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return d?new OffscreenCanvas(C,b):Hr("canvas")}function _(C,b,G){let nt=1;const ot=yt(C);if((ot.width>G||ot.height>G)&&(nt=G/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const it=Math.floor(nt*ot.width),Nt=Math.floor(nt*ot.height);u===void 0&&(u=g(it,Nt));const xt=b?g(it,Nt):u;return xt.width=it,xt.height=Nt,xt.getContext("2d").drawImage(C,0,0,it,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+it+"x"+Nt+")."),xt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),C;return C}function m(C){return C.generateMipmaps&&C.minFilter!==hn&&C.minFilter!==vn}function p(C){i.generateMipmap(C)}function v(C,b,G,nt,ot=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=b;if(b===i.RED&&(G===i.FLOAT&&(it=i.R32F),G===i.HALF_FLOAT&&(it=i.R16F),G===i.UNSIGNED_BYTE&&(it=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(it=i.R8UI),G===i.UNSIGNED_SHORT&&(it=i.R16UI),G===i.UNSIGNED_INT&&(it=i.R32UI),G===i.BYTE&&(it=i.R8I),G===i.SHORT&&(it=i.R16I),G===i.INT&&(it=i.R32I)),b===i.RG&&(G===i.FLOAT&&(it=i.RG32F),G===i.HALF_FLOAT&&(it=i.RG16F),G===i.UNSIGNED_BYTE&&(it=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(it=i.RG8UI),G===i.UNSIGNED_SHORT&&(it=i.RG16UI),G===i.UNSIGNED_INT&&(it=i.RG32UI),G===i.BYTE&&(it=i.RG8I),G===i.SHORT&&(it=i.RG16I),G===i.INT&&(it=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(it=i.RGB8UI),G===i.UNSIGNED_SHORT&&(it=i.RGB16UI),G===i.UNSIGNED_INT&&(it=i.RGB32UI),G===i.BYTE&&(it=i.RGB8I),G===i.SHORT&&(it=i.RGB16I),G===i.INT&&(it=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),G===i.UNSIGNED_INT&&(it=i.RGBA32UI),G===i.BYTE&&(it=i.RGBA8I),G===i.SHORT&&(it=i.RGBA16I),G===i.INT&&(it=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),b===i.RGBA){const Nt=ot?zr:ce.getTransfer(nt);G===i.FLOAT&&(it=i.RGBA32F),G===i.HALF_FLOAT&&(it=i.RGBA16F),G===i.UNSIGNED_BYTE&&(it=Nt===pe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(C,b){let G;return C?b===null||b===Ai||b===os?G=i.DEPTH24_STENCIL8:b===kn?G=i.DEPTH32F_STENCIL8:b===Fs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ai||b===os?G=i.DEPTH_COMPONENT24:b===kn?G=i.DEPTH_COMPONENT32F:b===Fs&&(G=i.DEPTH_COMPONENT16),G}function M(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){const b=C.target;b.removeEventListener("dispose",T),w(b),b.isVideoTexture&&h.delete(b)}function E(C){const b=C.target;b.removeEventListener("dispose",E),B(b)}function w(C){const b=n.get(C);if(b.__webglInit===void 0)return;const G=C.source,nt=f.get(G);if(nt){const ot=nt[b.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&L(C),Object.keys(nt).length===0&&f.delete(G)}n.remove(C)}function L(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const G=C.source,nt=f.get(G);delete nt[b.__cacheKey],o.memory.textures--}function B(C){const b=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let ot=0;ot<b.__webglFramebuffer[nt].length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[nt][ot]);else i.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[nt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=C.textures;for(let nt=0,ot=G.length;nt<ot;nt++){const it=n.get(G[nt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(G[nt])}n.remove(C)}let y=0;function S(){y=0}function H(){const C=y;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),y+=1,C}function W(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function j(C,b){const G=n.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const nt=C.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,C,b);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function tt(C,b){const G=n.get(C);if(C.version>0&&G.__version!==C.version){$(G,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function V(C,b){const G=n.get(C);if(C.version>0&&G.__version!==C.version){$(G,C,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function et(C,b){const G=n.get(C);if(C.version>0&&G.__version!==C.version){z(G,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const Z={[ra]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},_t={[hn]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},P={[sf]:i.NEVER,[hf]:i.ALWAYS,[rf]:i.LESS,[Ch]:i.LEQUAL,[of]:i.EQUAL,[lf]:i.GEQUAL,[af]:i.GREATER,[cf]:i.NOTEQUAL};function D(C,b){if(b.type===kn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===vn||b.magFilter===no||b.magFilter===Ks||b.magFilter===Ei||b.minFilter===vn||b.minFilter===no||b.minFilter===Ks||b.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Z[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Z[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Z[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,_t[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,_t[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,P[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==Ks&&b.minFilter!==Ei||b.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function q(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const nt=b.source;let ot=f.get(nt);ot===void 0&&(ot={},f.set(nt,ot));const it=W(b);if(it!==C.__cacheKey){ot[it]===void 0&&(ot[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ot[it].usedTimes++;const Nt=ot[C.__cacheKey];Nt!==void 0&&(ot[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&L(b)),C.__cacheKey=it,C.__webglTexture=ot[it].texture}return G}function $(C,b,G){let nt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=i.TEXTURE_3D);const ot=q(C,b),it=b.source;e.bindTexture(nt,C.__webglTexture,i.TEXTURE0+G);const Nt=n.get(it);if(it.version!==Nt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);const xt=ce.getPrimaries(ce.workingColorSpace),At=b.colorSpace===si?null:ce.getPrimaries(b.colorSpace),ee=b.colorSpace===si||xt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let dt=_(b.image,!1,s.maxTextureSize);dt=zt(b,dt);const Ct=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type);let qt=v(b.internalFormat,Ct,Xt,b.colorSpace,b.isVideoTexture);D(nt,b);let Pt;const ne=b.mipmaps,Zt=b.isVideoTexture!==!0,fe=Nt.__version===void 0||ot===!0,N=it.dataReady,wt=M(b,dt);if(b.isDepthTexture)qt=x(b.format===as,b.type),fe&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,qt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,qt,dt.width,dt.height,0,Ct,Xt,null));else if(b.isDataTexture)if(ne.length>0){Zt&&fe&&e.texStorage2D(i.TEXTURE_2D,wt,qt,ne[0].width,ne[0].height);for(let Q=0,at=ne.length;Q<at;Q++)Pt=ne[Q],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Ct,Xt,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,qt,Pt.width,Pt.height,0,Ct,Xt,Pt.data);b.generateMipmaps=!1}else Zt?(fe&&e.texStorage2D(i.TEXTURE_2D,wt,qt,dt.width,dt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Ct,Xt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,qt,dt.width,dt.height,0,Ct,Xt,dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Zt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,qt,ne[0].width,ne[0].height,dt.depth);for(let Q=0,at=ne.length;Q<at;Q++)if(Pt=ne[Q],b.format!==Mn)if(Ct!==null)if(Zt){if(N)if(b.layerUpdates.size>0){const St=Al(Pt.width,Pt.height,b.format,b.type);for(const Tt of b.layerUpdates){const ie=Pt.data.subarray(Tt*St/Pt.data.BYTES_PER_ELEMENT,(Tt+1)*St/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Tt,Pt.width,Pt.height,1,Ct,ie,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,dt.depth,Ct,Pt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,qt,Pt.width,Pt.height,dt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,dt.depth,Ct,Xt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,qt,Pt.width,Pt.height,dt.depth,0,Ct,Xt,Pt.data)}else{Zt&&fe&&e.texStorage2D(i.TEXTURE_2D,wt,qt,ne[0].width,ne[0].height);for(let Q=0,at=ne.length;Q<at;Q++)Pt=ne[Q],b.format!==Mn?Ct!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Ct,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,qt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?N&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Ct,Xt,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,qt,Pt.width,Pt.height,0,Ct,Xt,Pt.data)}else if(b.isDataArrayTexture)if(Zt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,qt,dt.width,dt.height,dt.depth),N)if(b.layerUpdates.size>0){const Q=Al(dt.width,dt.height,b.format,b.type);for(const at of b.layerUpdates){const St=dt.data.subarray(at*Q/dt.data.BYTES_PER_ELEMENT,(at+1)*Q/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,dt.width,dt.height,1,Ct,Xt,St)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ct,Xt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,dt.width,dt.height,dt.depth,0,Ct,Xt,dt.data);else if(b.isData3DTexture)Zt?(fe&&e.texStorage3D(i.TEXTURE_3D,wt,qt,dt.width,dt.height,dt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ct,Xt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,qt,dt.width,dt.height,dt.depth,0,Ct,Xt,dt.data);else if(b.isFramebufferTexture){if(fe)if(Zt)e.texStorage2D(i.TEXTURE_2D,wt,qt,dt.width,dt.height);else{let Q=dt.width,at=dt.height;for(let St=0;St<wt;St++)e.texImage2D(i.TEXTURE_2D,St,qt,Q,at,0,Ct,Xt,null),Q>>=1,at>>=1}}else if(ne.length>0){if(Zt&&fe){const Q=yt(ne[0]);e.texStorage2D(i.TEXTURE_2D,wt,qt,Q.width,Q.height)}for(let Q=0,at=ne.length;Q<at;Q++)Pt=ne[Q],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ct,Xt,Pt):e.texImage2D(i.TEXTURE_2D,Q,qt,Ct,Xt,Pt);b.generateMipmaps=!1}else if(Zt){if(fe){const Q=yt(dt);e.texStorage2D(i.TEXTURE_2D,wt,qt,Q.width,Q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Xt,dt)}else e.texImage2D(i.TEXTURE_2D,0,qt,Ct,Xt,dt);m(b)&&p(nt),Nt.__version=it.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function z(C,b,G){if(b.image.length!==6)return;const nt=q(C,b),ot=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const it=n.get(ot);if(ot.version!==it.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);const Nt=ce.getPrimaries(ce.workingColorSpace),xt=b.colorSpace===si?null:ce.getPrimaries(b.colorSpace),At=b.colorSpace===si||Nt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const ee=b.isCompressedTexture||b.image[0].isCompressedTexture,dt=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let at=0;at<6;at++)!ee&&!dt?Ct[at]=_(b.image[at],!0,s.maxCubemapSize):Ct[at]=dt?b.image[at].image:b.image[at],Ct[at]=zt(b,Ct[at]);const Xt=Ct[0],qt=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),ne=v(b.internalFormat,qt,Pt,b.colorSpace),Zt=b.isVideoTexture!==!0,fe=it.__version===void 0||nt===!0,N=ot.dataReady;let wt=M(b,Xt);D(i.TEXTURE_CUBE_MAP,b);let Q;if(ee){Zt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ne,Xt.width,Xt.height);for(let at=0;at<6;at++){Q=Ct[at].mipmaps;for(let St=0;St<Q.length;St++){const Tt=Q[St];b.format!==Mn?qt!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,0,0,Tt.width,Tt.height,qt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,ne,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,0,0,Tt.width,Tt.height,qt,Pt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,ne,Tt.width,Tt.height,0,qt,Pt,Tt.data)}}}else{if(Q=b.mipmaps,Zt&&fe){Q.length>0&&wt++;const at=yt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ne,at.width,at.height)}for(let at=0;at<6;at++)if(dt){Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ct[at].width,Ct[at].height,qt,Pt,Ct[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ne,Ct[at].width,Ct[at].height,0,qt,Pt,Ct[at].data);for(let St=0;St<Q.length;St++){const ie=Q[St].image[at].image;Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,0,0,ie.width,ie.height,qt,Pt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,ne,ie.width,ie.height,0,qt,Pt,ie.data)}}else{Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,qt,Pt,Ct[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ne,qt,Pt,Ct[at]);for(let St=0;St<Q.length;St++){const Tt=Q[St];Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,0,0,qt,Pt,Tt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,ne,qt,Pt,Tt.image[at])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),it.__version=ot.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function K(C,b,G,nt,ot,it){const Nt=r.convert(G.format,G.colorSpace),xt=r.convert(G.type),At=v(G.internalFormat,Nt,xt,G.colorSpace);if(!n.get(b).__hasExternalTextures){const dt=Math.max(1,b.width>>it),Ct=Math.max(1,b.height>>it);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,it,At,dt,Ct,b.depth,0,Nt,xt,null):e.texImage2D(ot,it,At,dt,Ct,0,Nt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ot,n.get(G).__webglTexture,0,rt(b)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ot,n.get(G).__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(C,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const nt=b.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,it=x(b.stencilBuffer,ot),Nt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=rt(b);ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,it,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,C)}else{const nt=b.textures;for(let ot=0;ot<nt.length;ot++){const it=nt[ot],Nt=r.convert(it.format,it.colorSpace),xt=r.convert(it.type),At=v(it.internalFormat,Nt,xt,it.colorSpace),ee=rt(b);G&&ct(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,At,b.width,b.height):ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const nt=n.get(b.depthTexture).__webglTexture,ot=rt(b);if(b.depthTexture.format===ts)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(b.depthTexture.format===as)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Mt(C){const b=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const nt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){const ot=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),b.__depthDisposeCallback=ot}b.__boundDepthTexture=nt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ut(b.__webglFramebuffer,C)}else if(G){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=i.createRenderbuffer(),ft(b.__webglDepthbuffer[nt],C,!1);else{const ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ft(b.__webglDepthbuffer,C,!1);else{const nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(C,b,G){const nt=n.get(C);b!==void 0&&K(nt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Mt(C)}function Ot(C){const b=C.texture,G=n.get(C),nt=n.get(b);C.addEventListener("dispose",E);const ot=C.textures,it=C.isWebGLCubeRenderTarget===!0,Nt=ot.length>1;if(Nt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=b.version,o.memory.textures++),it){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let At=0;At<b.mipmaps.length;At++)G.__webglFramebuffer[xt][At]=i.createFramebuffer()}else G.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)G.__webglFramebuffer[xt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let xt=0,At=ot.length;xt<At;xt++){const ee=n.get(ot[xt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ct(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<ot.length;xt++){const At=ot[xt];G.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);const ee=r.convert(At.format,At.colorSpace),dt=r.convert(At.type),Ct=v(At.internalFormat,ee,dt,At.colorSpace,C.isXRRenderTarget===!0),Xt=rt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),D(i.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)K(G.__webglFramebuffer[xt][At],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At);else K(G.__webglFramebuffer[xt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let xt=0,At=ot.length;xt<At;xt++){const ee=ot[xt],dt=n.get(ee);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),D(i.TEXTURE_2D,ee),K(G.__webglFramebuffer,C,ee,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(ee)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,nt.__webglTexture),D(xt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)K(G.__webglFramebuffer[At],C,b,i.COLOR_ATTACHMENT0,xt,At);else K(G.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,xt,0);m(b)&&p(xt),e.unbindTexture()}C.depthBuffer&&Mt(C)}function Vt(C){const b=C.textures;for(let G=0,nt=b.length;G<nt;G++){const ot=b[G];if(m(ot)){const it=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Nt=n.get(ot).__webglTexture;e.bindTexture(it,Nt),p(it),e.unbindTexture()}}}const st=[],R=[];function gt(C){if(C.samples>0){if(ct(C)===!1){const b=C.textures,G=C.width,nt=C.height;let ot=i.COLOR_BUFFER_BIT;const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(C),xt=b.length>1;if(xt)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let At=0;At<b.length;At++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);const ee=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,G,nt,0,0,G,nt,ot,i.NEAREST),c===!0&&(st.length=0,R.length=0,st.push(i.COLOR_ATTACHMENT0+At),C.depthBuffer&&C.resolveDepthBuffer===!1&&(st.push(it),R.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);const ee=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function rt(C){return Math.min(s.maxSamples,C.samples)}function ct(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pt(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function zt(C,b){const G=C.colorSpace,nt=C.format,ot=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==li&&G!==si&&(ce.getTransfer(G)===pe?(nt!==Mn||ot!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=S,this.setTexture2D=j,this.setTexture2DArray=tt,this.setTexture3D=V,this.setTextureCube=et,this.rebindTextures=bt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ct}function L1(i,t){function e(n,s=si){let r;const o=ce.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.BYTE;if(n===vh)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Gs)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===bh)return i.RGB;if(n===Mn)return i.RGBA;if(n===Sh)return i.LUMINANCE;if(n===Eh)return i.LUMINANCE_ALPHA;if(n===ts)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===wh)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===Th)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===wr||n===Tr||n===Ar||n===Cr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===ca||n===la||n===ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===fa||n===da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===fa)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===Ma||n===ya||n===ba||n===Sa||n===Ea||n===wa||n===Ta||n===Aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ea)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ta)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Ca||n===Ra)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ah||n===Pa||n===La||n===Ia)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class I1 extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class It extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const D1={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`;class F1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xn({vertexShader:U1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z1 extends fs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=new F1,m=e.getContextAttributes();let p=null,v=null;const x=[],M=[],T=new ht;let E=null;const w=new xn;w.layers.enable(1),w.viewport=new Me;const L=new xn;L.layers.enable(2),L.viewport=new Me;const B=[w,L],y=new I1;y.layers.enable(1),y.layers.enable(2);let S=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=x[z];return K===void 0&&(K=new Lo,x[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=x[z];return K===void 0&&(K=new Lo,x[z]=K),K.getGripSpace()},this.getHand=function(z){let K=x[z];return K===void 0&&(K=new Lo,x[z]=K),K.getHandSpace()};function W(z){const K=M.indexOf(z.inputSource);if(K===-1)return;const ft=x[K];ft!==void 0&&(ft.update(z.inputSource,z.frame,l||o),ft.dispatchEvent({type:z.type,data:z.inputSource}))}function j(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",tt);for(let z=0;z<x.length;z++){const K=M[z];K!==null&&(M[z]=null,x[z].disconnect(K))}S=null,H=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",j),s.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ci(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,ft=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=m.stencil?as:ts,ft=m.stencil?os:Ai);const Mt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ci(f.textureWidth,f.textureHeight,{format:Mn,type:Wn,depthTexture:new kh(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function tt(z){for(let K=0;K<z.removed.length;K++){const ft=z.removed[K],ut=M.indexOf(ft);ut>=0&&(M[ut]=null,x[ut].disconnect(ft))}for(let K=0;K<z.added.length;K++){const ft=z.added[K];let ut=M.indexOf(ft);if(ut===-1){for(let bt=0;bt<x.length;bt++)if(bt>=M.length){M.push(ft),ut=bt;break}else if(M[bt]===null){M[bt]=ft,ut=bt;break}if(ut===-1)break}const Mt=x[ut];Mt&&Mt.connect(ft)}}const V=new U,et=new U;function Z(z,K,ft){V.setFromMatrixPosition(K.matrixWorld),et.setFromMatrixPosition(ft.matrixWorld);const ut=V.distanceTo(et),Mt=K.projectionMatrix.elements,bt=ft.projectionMatrix.elements,Ot=Mt[14]/(Mt[10]-1),Vt=Mt[14]/(Mt[10]+1),st=(Mt[9]+1)/Mt[5],R=(Mt[9]-1)/Mt[5],gt=(Mt[8]-1)/Mt[0],rt=(bt[8]+1)/bt[0],ct=Ot*gt,pt=Ot*rt,zt=ut/(-gt+rt),yt=zt*-gt;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(yt),z.translateZ(zt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Mt[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const C=Ot+zt,b=Vt+zt,G=ct-yt,nt=pt+(ut-yt),ot=st*Vt/b*C,it=R*Vt/b*C;z.projectionMatrix.makePerspective(G,nt,ot,it,C,b),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function _t(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,ft=z.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),y.near=L.near=w.near=K,y.far=L.far=w.far=ft,(S!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,H=y.far);const ut=z.parent,Mt=y.cameras;_t(y,ut);for(let bt=0;bt<Mt.length;bt++)_t(Mt[bt],ut);Mt.length===2?Z(y,w,L):y.projectionMatrix.copy(w.projectionMatrix),P(z,y,ut)};function P(z,K,ft){ft===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(ft.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=zs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let D=null;function q(z,K){if(h=K.getViewerPose(l||o),g=K,h!==null){const ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ut=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let bt=0;bt<ft.length;bt++){const Ot=ft[bt];let Vt=null;if(d!==null)Vt=d.getViewport(Ot);else{const R=u.getViewSubImage(f,Ot);Vt=R.viewport,bt===0&&(t.setRenderTargetTextures(v,R.colorTexture,f.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(v))}let st=B[bt];st===void 0&&(st=new xn,st.layers.enable(bt),st.viewport=new Me,B[bt]=st),st.matrix.fromArray(Ot.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Ot.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),bt===0&&(y.matrix.copy(st.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(st)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){const bt=u.getDepthInformation(ft[0]);bt&&bt.isValid&&bt.texture&&_.init(t,bt,s.renderState)}}for(let ft=0;ft<x.length;ft++){const ut=M[ft],Mt=x[ft];ut!==null&&Mt!==void 0&&Mt.update(ut,K,l||o)}D&&D(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const $=new Bh;$.setAnimationLoop(q),this.setAnimationLoop=function(z){D=z},this.dispose=function(){}}}const gi=new bn,O1=new _e;function B1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),x=v.envMap,M=v.envMapRotation;x&&(m.envMap.value=x,gi.copy(M),gi.x*=-1,gi.y*=-1,gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(gi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const M=x.program;n.uniformBlockBinding(v,M)}function l(v,x){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",m));const T=x.program;n.updateUBOMapping(v,T);const E=t.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function h(v){const x=u();v.__bindingPointIndex=x;const M=i.createBuffer(),T=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,w=M.length;E<w;E++){const L=Array.isArray(M[E])?M[E]:[M[E]];for(let B=0,y=L.length;B<y;B++){const S=L[B];if(d(S,E,B,T)===!0){const H=S.__offset,W=Array.isArray(S.value)?S.value:[S.value];let j=0;for(let tt=0;tt<W.length;tt++){const V=W[tt],et=_(V);typeof V=="number"||typeof V=="boolean"?(S.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,H+j,S.__data)):V.isMatrix3?(S.__data[0]=V.elements[0],S.__data[1]=V.elements[1],S.__data[2]=V.elements[2],S.__data[3]=0,S.__data[4]=V.elements[3],S.__data[5]=V.elements[4],S.__data[6]=V.elements[5],S.__data[7]=0,S.__data[8]=V.elements[6],S.__data[9]=V.elements[7],S.__data[10]=V.elements[8],S.__data[11]=0):(V.toArray(S.__data,j),j+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,M,T){const E=v.value,w=x+"_"+M;if(T[w]===void 0)return typeof E=="number"||typeof E=="boolean"?T[w]=E:T[w]=E.clone(),!0;{const L=T[w];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return T[w]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(v){const x=v.uniforms;let M=0;const T=16;for(let w=0,L=x.length;w<L;w++){const B=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,S=B.length;y<S;y++){const H=B[y],W=Array.isArray(H.value)?H.value:[H.value];for(let j=0,tt=W.length;j<tt;j++){const V=W[j],et=_(V),Z=M%T,_t=Z%et.boundary,P=Z+_t;M+=_t,P!==0&&T-P<et.storage&&(M+=T-P),H.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=et.storage}}}const E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class H1{constructor(t={}){const{canvas:e=Cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const d=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=En,this.toneMapping=oi,this.toneMappingExposure=1;const x=this;let M=!1,T=0,E=0,w=null,L=-1,B=null;const y=new Me,S=new Me;let H=null;const W=new jt(0);let j=0,tt=e.width,V=e.height,et=1,Z=null,_t=null;const P=new Me(0,0,tt,V),D=new Me(0,0,tt,V);let q=!1;const $=new lc;let z=!1,K=!1;const ft=new _e,ut=new _e,Mt=new U,bt=new Me,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function st(){return w===null?et:1}let R=n;function gt(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Za}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),R===null){const F="webgl2";if(R=gt(F,A),R===null)throw gt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let rt,ct,pt,zt,yt,C,b,G,nt,ot,it,Nt,xt,At,ee,dt,Ct,Xt,qt,Pt,ne,Zt,fe,N;function wt(){rt=new qp(R),rt.init(),Zt=new L1(R,rt),ct=new kp(R,rt,t,Zt),pt=new C1(R),ct.reverseDepthBuffer&&pt.buffers.depth.setReversed(!0),zt=new Kp(R),yt=new d1,C=new P1(R,rt,pt,yt,ct,Zt,zt),b=new Vp(x),G=new Xp(x),nt=new nd(R),fe=new Op(R,nt),ot=new Yp(R,nt,zt,fe),it=new Jp(R,ot,nt,zt),qt=new Zp(R,ct,C),dt=new Hp(yt),Nt=new f1(x,b,G,rt,ct,fe,dt),xt=new B1(x,yt),At=new m1,ee=new y1(rt),Xt=new zp(x,b,G,pt,it,f,c),Ct=new T1(x,it,ct),N=new k1(R,zt,ct,pt),Pt=new Bp(R,rt,zt),ne=new jp(R,rt,zt),zt.programs=Nt.programs,x.capabilities=ct,x.extensions=rt,x.properties=yt,x.renderLists=At,x.shadowMap=Ct,x.state=pt,x.info=zt}wt();const Q=new z1(x,R);this.xr=Q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(A){A!==void 0&&(et=A,this.setSize(tt,V,!1))},this.getSize=function(A){return A.set(tt,V)},this.setSize=function(A,F,X=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=A,V=F,e.width=Math.floor(A*et),e.height=Math.floor(F*et),X===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(tt*et,V*et).floor()},this.setDrawingBufferSize=function(A,F,X){tt=A,V=F,et=X,e.width=Math.floor(A*X),e.height=Math.floor(F*X),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(y)},this.getViewport=function(A){return A.copy(P)},this.setViewport=function(A,F,X,Y){A.isVector4?P.set(A.x,A.y,A.z,A.w):P.set(A,F,X,Y),pt.viewport(y.copy(P).multiplyScalar(et).round())},this.getScissor=function(A){return A.copy(D)},this.setScissor=function(A,F,X,Y){A.isVector4?D.set(A.x,A.y,A.z,A.w):D.set(A,F,X,Y),pt.scissor(S.copy(D).multiplyScalar(et).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(A){pt.setScissorTest(q=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(A=!0,F=!0,X=!0){let Y=0;if(A){let O=!1;if(w!==null){const mt=w.texture.format;O=mt===ic||mt===nc||mt===ec}if(O){const mt=w.texture.type,Et=mt===Wn||mt===Ai||mt===Fs||mt===os||mt===Qa||mt===tc,Dt=Xt.getClearColor(),Ft=Xt.getClearAlpha(),Gt=Dt.r,Wt=Dt.g,Bt=Dt.b;Et?(d[0]=Gt,d[1]=Wt,d[2]=Bt,d[3]=Ft,R.clearBufferuiv(R.COLOR,0,d)):(g[0]=Gt,g[1]=Wt,g[2]=Bt,g[3]=Ft,R.clearBufferiv(R.COLOR,0,g))}else Y|=R.COLOR_BUFFER_BIT}F&&(Y|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),At.dispose(),ee.dispose(),yt.dispose(),b.dispose(),G.dispose(),it.dispose(),fe.dispose(),N.dispose(),Nt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",yc),Q.removeEventListener("sessionend",bc),hi.stop()};function at(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const A=zt.autoReset,F=Ct.enabled,X=Ct.autoUpdate,Y=Ct.needsUpdate,O=Ct.type;wt(),zt.autoReset=A,Ct.enabled=F,Ct.autoUpdate=X,Ct.needsUpdate=Y,Ct.type=O}function Tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){const F=A.target;F.removeEventListener("dispose",ie),we(F)}function we(A){We(A),yt.remove(A)}function We(A){const F=yt.get(A).programs;F!==void 0&&(F.forEach(function(X){Nt.releaseProgram(X)}),A.isShaderMaterial&&Nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,Y,O,mt){F===null&&(F=Ot);const Et=O.isMesh&&O.matrixWorld.determinant()<0,Dt=fu(A,F,X,Y,O);pt.setMaterial(Y,Et);let Ft=X.index,Gt=1;if(Y.wireframe===!0){if(Ft=ot.getWireframeAttribute(X),Ft===void 0)return;Gt=2}const Wt=X.drawRange,Bt=X.attributes.position;let le=Wt.start*Gt,de=(Wt.start+Wt.count)*Gt;mt!==null&&(le=Math.max(le,mt.start*Gt),de=Math.min(de,(mt.start+mt.count)*Gt)),Ft!==null?(le=Math.max(le,0),de=Math.min(de,Ft.count)):Bt!=null&&(le=Math.max(le,0),de=Math.min(de,Bt.count));const ve=de-le;if(ve<0||ve===1/0)return;fe.setup(O,Y,Dt,X,Ft);let Ke,re=Pt;if(Ft!==null&&(Ke=nt.get(Ft),re=ne,re.setIndex(Ke)),O.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*st()),re.setMode(R.LINES)):re.setMode(R.TRIANGLES);else if(O.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),pt.setLineWidth(kt*st()),O.isLineSegments?re.setMode(R.LINES):O.isLineLoop?re.setMode(R.LINE_LOOP):re.setMode(R.LINE_STRIP)}else O.isPoints?re.setMode(R.POINTS):O.isSprite&&re.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const kt=O._multiDrawStarts,Ne=O._multiDrawCounts,oe=O._multiDrawCount,fn=Ft?nt.get(Ft).bytesPerElement:1,Di=yt.get(Y).currentProgram.getUniforms();for(let Ze=0;Ze<oe;Ze++)Di.setValue(R,"_gl_DrawID",Ze),re.render(kt[Ze]/fn,Ne[Ze])}else if(O.isInstancedMesh)re.renderInstances(le,ve,O.count);else if(X.isInstancedBufferGeometry){const kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ne=Math.min(X.instanceCount,kt);re.renderInstances(le,ve,Ne)}else re.render(le,ve)};function se(A,F,X){A.transparent===!0&&A.side===Ue&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,js(A,F,X),A.side=ai,A.needsUpdate=!0,js(A,F,X),A.side=Ue):js(A,F,X)}this.compile=function(A,F,X=null){X===null&&(X=A),m=ee.get(X),m.init(F),v.push(m),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),A!==X&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const Y=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const mt=O.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){const Dt=mt[Et];se(Dt,X,O),Y.add(Dt)}else se(mt,X,O),Y.add(mt)}),v.pop(),m=null,Y},this.compileAsync=function(A,F,X=null){const Y=this.compile(A,F,X);return new Promise(O=>{function mt(){if(Y.forEach(function(Et){yt.get(Et).currentProgram.isReady()&&Y.delete(Et)}),Y.size===0){O(A);return}setTimeout(mt,10)}rt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Xe=null;function Pn(A){Xe&&Xe(A)}function yc(){hi.stop()}function bc(){hi.start()}const hi=new Bh;hi.setAnimationLoop(Pn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(A){Xe=A,Q.setAnimationLoop(A),A===null?hi.stop():hi.start()},Q.addEventListener("sessionstart",yc),Q.addEventListener("sessionend",bc),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(F),F=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,F,w),m=ee.get(A,v.length),m.init(F),v.push(m),ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix(ut),K=this.localClippingEnabled,z=dt.init(this.clippingPlanes,K),_=At.get(A,p.length),_.init(),p.push(_),Q.enabled===!0&&Q.isPresenting===!0){const mt=x.xr.getDepthSensingMesh();mt!==null&&Jr(mt,F,-1/0,x.sortObjects)}Jr(A,F,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(Z,_t),Vt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Vt&&Xt.addToRenderList(_,A),this.info.render.frame++,z===!0&&dt.beginShadows();const X=m.state.shadowsArray;Ct.render(X,A,F),z===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=_.opaque,O=_.transmissive;if(m.setupLights(),F.isArrayCamera){const mt=F.cameras;if(O.length>0)for(let Et=0,Dt=mt.length;Et<Dt;Et++){const Ft=mt[Et];Ec(Y,O,A,Ft)}Vt&&Xt.render(A);for(let Et=0,Dt=mt.length;Et<Dt;Et++){const Ft=mt[Et];Sc(_,A,Ft,Ft.viewport)}}else O.length>0&&Ec(Y,O,A,F),Vt&&Xt.render(A),Sc(_,A,F);w!==null&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(x,A,F),fe.resetDefaultState(),L=-1,B=null,v.pop(),v.length>0?(m=v[v.length-1],z===!0&&dt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Jr(A,F,X,Y){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){Y&&bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ut);const Et=it.update(A),Dt=A.material;Dt.visible&&_.push(A,Et,Dt,X,bt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const Et=it.update(A),Dt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),bt.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),bt.copy(Et.boundingSphere.center)),bt.applyMatrix4(A.matrixWorld).applyMatrix4(ut)),Array.isArray(Dt)){const Ft=Et.groups;for(let Gt=0,Wt=Ft.length;Gt<Wt;Gt++){const Bt=Ft[Gt],le=Dt[Bt.materialIndex];le&&le.visible&&_.push(A,Et,le,X,bt.z,Bt)}}else Dt.visible&&_.push(A,Et,Dt,X,bt.z,null)}}const mt=A.children;for(let Et=0,Dt=mt.length;Et<Dt;Et++)Jr(mt[Et],F,X,Y)}function Sc(A,F,X,Y){const O=A.opaque,mt=A.transmissive,Et=A.transparent;m.setupLightsView(X),z===!0&&dt.setGlobalState(x.clippingPlanes,X),Y&&pt.viewport(y.copy(Y)),O.length>0&&Ys(O,F,X),mt.length>0&&Ys(mt,F,X),Et.length>0&&Ys(Et,F,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Ec(A,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Ci(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Gs:Wn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const mt=m.state.transmissionRenderTarget[Y.id],Et=Y.viewport||y;mt.setSize(Et.z,Et.w);const Dt=x.getRenderTarget();x.setRenderTarget(mt),x.getClearColor(W),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),Vt&&Xt.render(X);const Ft=x.toneMapping;x.toneMapping=oi;const Gt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),z===!0&&dt.setGlobalState(x.clippingPlanes,Y),Ys(A,X,Y),C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Bt=0,le=F.length;Bt<le;Bt++){const de=F[Bt],ve=de.object,Ke=de.geometry,re=de.material,kt=de.group;if(re.side===Ue&&ve.layers.test(Y.layers)){const Ne=re.side;re.side=qe,re.needsUpdate=!0,wc(ve,X,Y,Ke,re,kt),re.side=Ne,re.needsUpdate=!0,Wt=!0}}Wt===!0&&(C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt))}x.setRenderTarget(Dt),x.setClearColor(W,j),Gt!==void 0&&(Y.viewport=Gt),x.toneMapping=Ft}function Ys(A,F,X){const Y=F.isScene===!0?F.overrideMaterial:null;for(let O=0,mt=A.length;O<mt;O++){const Et=A[O],Dt=Et.object,Ft=Et.geometry,Gt=Y===null?Et.material:Y,Wt=Et.group;Dt.layers.test(X.layers)&&wc(Dt,F,X,Ft,Gt,Wt)}}function wc(A,F,X,Y,O,mt){A.onBeforeRender(x,F,X,Y,O,mt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(x,F,X,Y,A,mt),O.transparent===!0&&O.side===Ue&&O.forceSinglePass===!1?(O.side=qe,O.needsUpdate=!0,x.renderBufferDirect(X,F,Y,O,A,mt),O.side=ai,O.needsUpdate=!0,x.renderBufferDirect(X,F,Y,O,A,mt),O.side=Ue):x.renderBufferDirect(X,F,Y,O,A,mt),A.onAfterRender(x,F,X,Y,O,mt)}function js(A,F,X){F.isScene!==!0&&(F=Ot);const Y=yt.get(A),O=m.state.lights,mt=m.state.shadowsArray,Et=O.state.version,Dt=Nt.getParameters(A,O.state,mt,F,X),Ft=Nt.getProgramCacheKey(Dt);let Gt=Y.programs;Y.environment=A.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(A.isMeshStandardMaterial?G:b).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",ie),Gt=new Map,Y.programs=Gt);let Wt=Gt.get(Ft);if(Wt!==void 0){if(Y.currentProgram===Wt&&Y.lightsStateVersion===Et)return Ac(A,Dt),Wt}else Dt.uniforms=Nt.getUniforms(A),A.onBeforeCompile(Dt,x),Wt=Nt.acquireProgram(Dt,Ft),Gt.set(Ft,Wt),Y.uniforms=Dt.uniforms;const Bt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=dt.uniform),Ac(A,Dt),Y.needsLights=pu(A),Y.lightsStateVersion=Et,Y.needsLights&&(Bt.ambientLightColor.value=O.state.ambient,Bt.lightProbe.value=O.state.probe,Bt.directionalLights.value=O.state.directional,Bt.directionalLightShadows.value=O.state.directionalShadow,Bt.spotLights.value=O.state.spot,Bt.spotLightShadows.value=O.state.spotShadow,Bt.rectAreaLights.value=O.state.rectArea,Bt.ltc_1.value=O.state.rectAreaLTC1,Bt.ltc_2.value=O.state.rectAreaLTC2,Bt.pointLights.value=O.state.point,Bt.pointLightShadows.value=O.state.pointShadow,Bt.hemisphereLights.value=O.state.hemi,Bt.directionalShadowMap.value=O.state.directionalShadowMap,Bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Bt.spotShadowMap.value=O.state.spotShadowMap,Bt.spotLightMatrix.value=O.state.spotLightMatrix,Bt.spotLightMap.value=O.state.spotLightMap,Bt.pointShadowMap.value=O.state.pointShadowMap,Bt.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Wt,Y.uniformsList=null,Wt}function Tc(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Lr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Ac(A,F){const X=yt.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function fu(A,F,X,Y,O){F.isScene!==!0&&(F=Ot),C.resetTextureUnits();const mt=F.fog,Et=Y.isMeshStandardMaterial?F.environment:null,Dt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:li,Ft=(Y.isMeshStandardMaterial?G:b).get(Y.envMap||Et),Gt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Wt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!X.morphAttributes.position,le=!!X.morphAttributes.normal,de=!!X.morphAttributes.color;let ve=oi;Y.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ve=x.toneMapping);const Ke=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,re=Ke!==void 0?Ke.length:0,kt=yt.get(Y),Ne=m.state.lights;if(z===!0&&(K===!0||A!==B)){const rn=A===B&&Y.id===L;dt.setState(Y,A,rn)}let oe=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ne.state.version||kt.outputColorSpace!==Dt||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==Ft||Y.fog===!0&&kt.fog!==mt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==dt.numPlanes||kt.numIntersection!==dt.numIntersection)||kt.vertexAlphas!==Gt||kt.vertexTangents!==Wt||kt.morphTargets!==Bt||kt.morphNormals!==le||kt.morphColors!==de||kt.toneMapping!==ve||kt.morphTargetsCount!==re)&&(oe=!0):(oe=!0,kt.__version=Y.version);let fn=kt.currentProgram;oe===!0&&(fn=js(Y,F,O));let Di=!1,Ze=!1,$r=!1;const be=fn.getUniforms(),Yn=kt.uniforms;if(pt.useProgram(fn.program)&&(Di=!0,Ze=!0,$r=!0),Y.id!==L&&(L=Y.id,Ze=!0),Di||B!==A){ct.reverseDepthBuffer?(ft.copy(A.projectionMatrix),Pf(ft),Lf(ft),be.setValue(R,"projectionMatrix",ft)):be.setValue(R,"projectionMatrix",A.projectionMatrix),be.setValue(R,"viewMatrix",A.matrixWorldInverse);const rn=be.map.cameraPosition;rn!==void 0&&rn.setValue(R,Mt.setFromMatrixPosition(A.matrixWorld)),ct.logarithmicDepthBuffer&&be.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&be.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,Ze=!0,$r=!0)}if(O.isSkinnedMesh){be.setOptional(R,O,"bindMatrix"),be.setOptional(R,O,"bindMatrixInverse");const rn=O.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),be.setValue(R,"boneTexture",rn.boneTexture,C))}O.isBatchedMesh&&(be.setOptional(R,O,"batchingTexture"),be.setValue(R,"batchingTexture",O._matricesTexture,C),be.setOptional(R,O,"batchingIdTexture"),be.setValue(R,"batchingIdTexture",O._indirectTexture,C),be.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&be.setValue(R,"batchingColorTexture",O._colorsTexture,C));const Qr=X.morphAttributes;if((Qr.position!==void 0||Qr.normal!==void 0||Qr.color!==void 0)&&qt.update(O,X,fn),(Ze||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,be.setValue(R,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Yn.envMap.value=Ft,Yn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(Yn.envMapIntensity.value=F.environmentIntensity),Ze&&(be.setValue(R,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&du(Yn,$r),mt&&Y.fog===!0&&xt.refreshFogUniforms(Yn,mt),xt.refreshMaterialUniforms(Yn,Y,et,V,m.state.transmissionRenderTarget[A.id]),Lr.upload(R,Tc(kt),Yn,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Lr.upload(R,Tc(kt),Yn,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&be.setValue(R,"center",O.center),be.setValue(R,"modelViewMatrix",O.modelViewMatrix),be.setValue(R,"normalMatrix",O.normalMatrix),be.setValue(R,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const rn=Y.uniformsGroups;for(let to=0,mu=rn.length;to<mu;to++){const Cc=rn[to];N.update(Cc,fn),N.bind(Cc,fn)}}return fn}function du(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function pu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,F,X){yt.get(A.texture).__webglTexture=F,yt.get(A.depthTexture).__webglTexture=X;const Y=yt.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const X=yt.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,X=0){w=A,T=F,E=X;let Y=!0,O=null,mt=!1,Et=!1;if(A){const Ft=yt.get(A);if(Ft.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(R.FRAMEBUFFER,null),Y=!1;else if(Ft.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Ft.__hasExternalTextures)C.rebindTextures(A,yt.get(A.texture).__webglTexture,yt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Bt=A.depthTexture;if(Ft.__boundDepthTexture!==Bt){if(Bt!==null&&yt.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const Gt=A.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Et=!0);const Wt=yt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?O=Wt[F][X]:O=Wt[F],mt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?O=yt.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?O=Wt[X]:O=Wt,y.copy(A.viewport),S.copy(A.scissor),H=A.scissorTest}else y.copy(P).multiplyScalar(et).floor(),S.copy(D).multiplyScalar(et).floor(),H=q;if(pt.bindFramebuffer(R.FRAMEBUFFER,O)&&Y&&pt.drawBuffers(A,O),pt.viewport(y),pt.scissor(S),pt.setScissorTest(H),mt){const Ft=yt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ft.__webglTexture,X)}else if(Et){const Ft=yt.get(A.texture),Gt=F||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ft.__webglTexture,X||0,Gt)}L=-1},this.readRenderTargetPixels=function(A,F,X,Y,O,mt,Et){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt){pt.bindFramebuffer(R.FRAMEBUFFER,Dt);try{const Ft=A.texture,Gt=Ft.format,Wt=Ft.type;if(!ct.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Y&&X>=0&&X<=A.height-O&&R.readPixels(F,X,Y,O,Zt.convert(Gt),Zt.convert(Wt),mt)}finally{const Ft=w!==null?yt.get(w).__webglFramebuffer:null;pt.bindFramebuffer(R.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,Y,O,mt,Et){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt){const Ft=A.texture,Gt=Ft.format,Wt=Ft.type;if(!ct.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-Y&&X>=0&&X<=A.height-O){pt.bindFramebuffer(R.FRAMEBUFFER,Dt);const Bt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Bt),R.bufferData(R.PIXEL_PACK_BUFFER,mt.byteLength,R.STREAM_READ),R.readPixels(F,X,Y,O,Zt.convert(Gt),Zt.convert(Wt),0);const le=w!==null?yt.get(w).__webglFramebuffer:null;pt.bindFramebuffer(R.FRAMEBUFFER,le);const de=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Rf(R,de,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Bt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,mt),R.deleteBuffer(Bt),R.deleteSync(de),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,X=0){A.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const Y=Math.pow(2,-X),O=Math.floor(A.image.width*Y),mt=Math.floor(A.image.height*Y),Et=F!==null?F.x:0,Dt=F!==null?F.y:0;C.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,Et,Dt,O,mt),pt.unbindTexture()},this.copyTextureToTexture=function(A,F,X=null,Y=null,O=0){A.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],F=arguments[2],O=arguments[3]||0,X=null);let mt,Et,Dt,Ft,Gt,Wt;X!==null?(mt=X.max.x-X.min.x,Et=X.max.y-X.min.y,Dt=X.min.x,Ft=X.min.y):(mt=A.image.width,Et=A.image.height,Dt=0,Ft=0),Y!==null?(Gt=Y.x,Wt=Y.y):(Gt=0,Wt=0);const Bt=Zt.convert(F.format),le=Zt.convert(F.type);C.setTexture2D(F,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const de=R.getParameter(R.UNPACK_ROW_LENGTH),ve=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ke=R.getParameter(R.UNPACK_SKIP_PIXELS),re=R.getParameter(R.UNPACK_SKIP_ROWS),kt=R.getParameter(R.UNPACK_SKIP_IMAGES),Ne=A.isCompressedTexture?A.mipmaps[O]:A.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,Ne.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ne.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Dt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ft),A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,O,Gt,Wt,mt,Et,Bt,le,Ne.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,O,Gt,Wt,Ne.width,Ne.height,Bt,Ne.data):R.texSubImage2D(R.TEXTURE_2D,O,Gt,Wt,mt,Et,Bt,le,Ne),R.pixelStorei(R.UNPACK_ROW_LENGTH,de),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ve),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ke),R.pixelStorei(R.UNPACK_SKIP_ROWS,re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,kt),O===0&&F.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),pt.unbindTexture()},this.copyTextureToTexture3D=function(A,F,X=null,Y=null,O=0){A.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],F=arguments[3],O=arguments[4]||0);let mt,Et,Dt,Ft,Gt,Wt,Bt,le,de;const ve=A.isCompressedTexture?A.mipmaps[O]:A.image;X!==null?(mt=X.max.x-X.min.x,Et=X.max.y-X.min.y,Dt=X.max.z-X.min.z,Ft=X.min.x,Gt=X.min.y,Wt=X.min.z):(mt=ve.width,Et=ve.height,Dt=ve.depth,Ft=0,Gt=0,Wt=0),Y!==null?(Bt=Y.x,le=Y.y,de=Y.z):(Bt=0,le=0,de=0);const Ke=Zt.convert(F.format),re=Zt.convert(F.type);let kt;if(F.isData3DTexture)C.setTexture3D(F,0),kt=R.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)C.setTexture2DArray(F,0),kt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const Ne=R.getParameter(R.UNPACK_ROW_LENGTH),oe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),fn=R.getParameter(R.UNPACK_SKIP_PIXELS),Di=R.getParameter(R.UNPACK_SKIP_ROWS),Ze=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ve.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ve.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ft),R.pixelStorei(R.UNPACK_SKIP_ROWS,Gt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Wt),A.isDataTexture||A.isData3DTexture?R.texSubImage3D(kt,O,Bt,le,de,mt,Et,Dt,Ke,re,ve.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(kt,O,Bt,le,de,mt,Et,Dt,Ke,ve.data):R.texSubImage3D(kt,O,Bt,le,de,mt,Et,Dt,Ke,re,ve),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ne),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,oe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,fn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Di),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ze),O===0&&F.generateMipmaps&&R.generateMipmap(kt),pt.unbindTexture()},this.initRenderTarget=function(A){yt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){T=0,E=0,w=null,pt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===rc?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===Wr?"display-p3":"srgb"}}class Ua extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ht:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],r=[],o=[],a=new U,c=new _e;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class uc extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class V1 extends uc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const gr=new U,Io=new fc,Do=new fc,Uo=new fc;class Xh extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(gr.subVectors(s[0],s[1]).add(s[0]),l=gr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Io.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),Do.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),Uo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Io.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Do.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Uo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Io.calc(c),Do.calc(c),Uo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function G1(i,t){const e=1-i;return e*e*t}function W1(i,t){return 2*(1-i)*i*t}function X1(i,t){return i*i*t}function Ps(i,t,e,n){return G1(i,t)+W1(i,e)+X1(i,n)}function q1(i,t){const e=1-i;return e*e*e*t}function Y1(i,t){const e=1-i;return 3*e*e*i*t}function j1(i,t){return 3*(1-i)*i*i*t}function K1(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return q1(i,t)+Y1(i,e)+j1(i,n)+K1(i,s)}class qh extends Rn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Z1 extends Rn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y),Ls(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yh extends Rn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class J1 extends Rn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends Rn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $1 extends Rn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y),Ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cl(a,c.x,l.x,h.x,u.x),Cl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var Na=Object.freeze({__proto__:null,ArcCurve:V1,CatmullRomCurve3:Xh,CubicBezierCurve:qh,CubicBezierCurve3:Z1,EllipseCurve:uc,LineCurve:Yh,LineCurve3:J1,QuadraticBezierCurve:jh,QuadraticBezierCurve3:$1,SplineCurve:Kh});class Q1 extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Na[s.type]().fromJSON(s))}return this}}class Rl extends Q1{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yh(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new jh(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new qh(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Kh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new uc(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class qr extends me{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new U,f=new ht,d=new U,g=new U,_=new U;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=e;v++){const x=n+v*h*s,M=Math.sin(x),T=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*T,o.push(u.x,u.y,u.z),f.x=v/e,f.y=E/(t.length-1),a.push(f.x,f.y);const w=c[3*E+0]*M,L=c[3*E+1],B=c[3*E+0]*T;l.push(w,L,B)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const M=x+v*t.length,T=M,E=M+t.length,w=M+t.length+1,L=M+1;r.push(T,E,L),r.push(w,L,E)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.points,t.segments,t.phiStart,t.phiLength)}}class dc extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,h=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Yr extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function v(){const M=new U,T=new U;let E=0;const w=(e-t)/n;for(let L=0;L<=r;L++){const B=[],y=L/r,S=y*(e-t)+t;for(let H=0;H<=s;H++){const W=H/s,j=W*c+a,tt=Math.sin(j),V=Math.cos(j);T.x=S*tt,T.y=-y*n+m,T.z=S*V,u.push(T.x,T.y,T.z),M.set(tt,w,V).normalize(),f.push(M.x,M.y,M.z),d.push(W,1-y),B.push(g++)}_.push(B)}for(let L=0;L<s;L++)for(let B=0;B<r;B++){const y=_[B][L],S=_[B+1][L],H=_[B+1][L+1],W=_[B][L+1];t>0&&(h.push(y,S,W),E+=3),e>0&&(h.push(S,H,W),E+=3)}l.addGroup(p,E,0),p+=E}function x(M){const T=g,E=new ht,w=new U;let L=0;const B=M===!0?t:e,y=M===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const S=g;for(let H=0;H<=s;H++){const j=H/s*c+a,tt=Math.cos(j),V=Math.sin(j);w.x=B*V,w.y=m*y,w.z=B*tt,u.push(w.x,w.y,w.z),f.push(0,y,0),E.x=tt*.5+.5,E.y=V*.5*y+.5,d.push(E.x,E.y),g++}for(let H=0;H<s;H++){const W=T+H,j=S+H;M===!0?h.push(j,j+1,W):h.push(j+1,j,W),L+=3}l.addGroup(p,L,M===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pc extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new U,M=new U,T=new U;for(let E=0;E<e.length;E+=3)d(e[E+0],x),d(e[E+1],M),d(e[E+2],T),c(x,M,T,v)}function c(v,x,M,T){const E=T+1,w=[];for(let L=0;L<=E;L++){w[L]=[];const B=v.clone().lerp(M,L/E),y=x.clone().lerp(M,L/E),S=E-L;for(let H=0;H<=S;H++)H===0&&L===E?w[L][H]=B:w[L][H]=B.clone().lerp(y,H/S)}for(let L=0;L<E;L++)for(let B=0;B<2*(E-L)-1;B++){const y=Math.floor(B/2);B%2===0?(f(w[L][y+1]),f(w[L+1][y]),f(w[L][y])):(f(w[L][y+1]),f(w[L+1][y+1]),f(w[L+1][y]))}}function l(v){const x=new U;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const v=new U;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const M=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(M,1-T)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const x=o[v+0],M=o[v+2],T=o[v+4],E=Math.max(x,M,T),w=Math.min(x,M,T);E>.9&&w<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){const M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const v=new U,x=new U,M=new U,T=new U,E=new ht,w=new ht,L=new ht;for(let B=0,y=0;B<r.length;B+=9,y+=6){v.set(r[B+0],r[B+1],r[B+2]),x.set(r[B+3],r[B+4],r[B+5]),M.set(r[B+6],r[B+7],r[B+8]),E.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),T.copy(v).add(x).add(M).divideScalar(3);const S=m(T);_(E,y+0,v,S),_(w,y+2,x,S),_(L,y+4,M,S)}}function _(v,x,M,T){T<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pc(t.vertices,t.indices,t.radius,t.details)}}class gs extends Rl{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Rl().fromJSON(s))}return this}}const tg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Zh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=rg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Os(r,o,e,a,c,d,0),o}};function Zh(i,t,e,n,s){let r,o;if(s===gg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Pl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Pl(r,i[r],i[r+1],o);return o&&jr(o,o.next)&&(ks(o),o=o.next),o}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||xe(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,s,r,o){if(!i)return;!o&&r&&hg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?ng(i,n,s,r):eg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ks(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ig(Ri(i),t,e),Os(i,t,e,n,s,r,2)):o===2&&sg(i,t,e,n,s,r):Os(Ri(i),t,e,n,s,r,1);break}}}function eg(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&$i(s,a,r,c,o,l,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ng(i,t,e,n){const s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Fa(d,g,t,e,n),v=Fa(_,m,t,e,n);let x=i.prevZ,M=i.nextZ;for(;x&&x.z>=p&&M&&M.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&$i(a,h,c,u,l,f,x.x,x.y)&&xe(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&$i(a,h,c,u,l,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&$i(a,h,c,u,l,f,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&$i(a,h,c,u,l,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ig(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!jr(s,r)&&Jh(s,n,n.next,r)&&Bs(s,r)&&Bs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function sg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dg(o,a)){let c=$h(o,a);o=Ri(o,o.next),c=Ri(c,c.next),Os(o,t,e,n,s,r,0),Os(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function rg(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Zh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(fg(l));for(s.sort(og),r=0;r<s.length;r++)e=ag(s[r],e);return e}function og(i,t){return i.x-t.x}function ag(i,t){const e=cg(i,t);if(!e)return t;const n=$h(e,i);return Ri(n,n.next),Ri(e,e.next)}function cg(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&$i(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Bs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&lg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function lg(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function hg(i,t,e,n){let s=i;do s.z===0&&(s.z=Fa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ug(s)}function ug(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Fa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $i(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function dg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pg(i,t)&&(Bs(i,t)&&Bs(t,i)&&mg(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||jr(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function Jh(i,t,e,n){const s=xr(xe(i,t,e)),r=xr(xe(i,t,n)),o=xr(xe(e,n,i)),a=xr(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&_r(i,e,t)||r===0&&_r(i,n,t)||o===0&&_r(e,i,n)||a===0&&_r(e,t,n))}function _r(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xr(i){return i>0?1:i<0?-1:0}function pg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function mg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $h(i,t){const e=new za(i.i,i.x,i.y),n=new za(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pl(i,t,e,n){const s=new za(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function za(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Vn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Vn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ll(t),Il(n,t);let o=t.length;e.forEach(Ll);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Il(n,e[c]);const a=tg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ll(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Il(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Xs extends me{constructor(t=new gs([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:_g;let x,M=!1,T,E,w,L;p&&(x=p.getSpacedPoints(h),M=!0,f=!1,T=p.computeFrenetFrames(h,!1),E=new U,w=new U,L=new U),f||(m=0,d=0,g=0,_=0);const B=a.extractPoints(l);let y=B.shape;const S=B.holes;if(!Vn.isClockWise(y)){y=y.reverse();for(let st=0,R=S.length;st<R;st++){const gt=S[st];Vn.isClockWise(gt)&&(S[st]=gt.reverse())}}const W=Vn.triangulateShape(y,S),j=y;for(let st=0,R=S.length;st<R;st++){const gt=S[st];y=y.concat(gt)}function tt(st,R,gt){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(R,gt)}const V=y.length,et=W.length;function Z(st,R,gt){let rt,ct,pt;const zt=st.x-R.x,yt=st.y-R.y,C=gt.x-st.x,b=gt.y-st.y,G=zt*zt+yt*yt,nt=zt*b-yt*C;if(Math.abs(nt)>Number.EPSILON){const ot=Math.sqrt(G),it=Math.sqrt(C*C+b*b),Nt=R.x-yt/ot,xt=R.y+zt/ot,At=gt.x-b/it,ee=gt.y+C/it,dt=((At-Nt)*b-(ee-xt)*C)/(zt*b-yt*C);rt=Nt+zt*dt-st.x,ct=xt+yt*dt-st.y;const Ct=rt*rt+ct*ct;if(Ct<=2)return new ht(rt,ct);pt=Math.sqrt(Ct/2)}else{let ot=!1;zt>Number.EPSILON?C>Number.EPSILON&&(ot=!0):zt<-Number.EPSILON?C<-Number.EPSILON&&(ot=!0):Math.sign(yt)===Math.sign(b)&&(ot=!0),ot?(rt=-yt,ct=zt,pt=Math.sqrt(G)):(rt=zt,ct=yt,pt=Math.sqrt(G/2))}return new ht(rt/pt,ct/pt)}const _t=[];for(let st=0,R=j.length,gt=R-1,rt=st+1;st<R;st++,gt++,rt++)gt===R&&(gt=0),rt===R&&(rt=0),_t[st]=Z(j[st],j[gt],j[rt]);const P=[];let D,q=_t.concat();for(let st=0,R=S.length;st<R;st++){const gt=S[st];D=[];for(let rt=0,ct=gt.length,pt=ct-1,zt=rt+1;rt<ct;rt++,pt++,zt++)pt===ct&&(pt=0),zt===ct&&(zt=0),D[rt]=Z(gt[rt],gt[pt],gt[zt]);P.push(D),q=q.concat(D)}for(let st=0;st<m;st++){const R=st/m,gt=d*Math.cos(R*Math.PI/2),rt=g*Math.sin(R*Math.PI/2)+_;for(let ct=0,pt=j.length;ct<pt;ct++){const zt=tt(j[ct],_t[ct],rt);ut(zt.x,zt.y,-gt)}for(let ct=0,pt=S.length;ct<pt;ct++){const zt=S[ct];D=P[ct];for(let yt=0,C=zt.length;yt<C;yt++){const b=tt(zt[yt],D[yt],rt);ut(b.x,b.y,-gt)}}}const $=g+_;for(let st=0;st<V;st++){const R=f?tt(y[st],q[st],$):y[st];M?(w.copy(T.normals[0]).multiplyScalar(R.x),E.copy(T.binormals[0]).multiplyScalar(R.y),L.copy(x[0]).add(w).add(E),ut(L.x,L.y,L.z)):ut(R.x,R.y,0)}for(let st=1;st<=h;st++)for(let R=0;R<V;R++){const gt=f?tt(y[R],q[R],$):y[R];M?(w.copy(T.normals[st]).multiplyScalar(gt.x),E.copy(T.binormals[st]).multiplyScalar(gt.y),L.copy(x[st]).add(w).add(E),ut(L.x,L.y,L.z)):ut(gt.x,gt.y,u/h*st)}for(let st=m-1;st>=0;st--){const R=st/m,gt=d*Math.cos(R*Math.PI/2),rt=g*Math.sin(R*Math.PI/2)+_;for(let ct=0,pt=j.length;ct<pt;ct++){const zt=tt(j[ct],_t[ct],rt);ut(zt.x,zt.y,u+gt)}for(let ct=0,pt=S.length;ct<pt;ct++){const zt=S[ct];D=P[ct];for(let yt=0,C=zt.length;yt<C;yt++){const b=tt(zt[yt],D[yt],rt);M?ut(b.x,b.y+x[h-1].y,x[h-1].x+gt):ut(b.x,b.y,u+gt)}}}z(),K();function z(){const st=s.length/3;if(f){let R=0,gt=V*R;for(let rt=0;rt<et;rt++){const ct=W[rt];Mt(ct[2]+gt,ct[1]+gt,ct[0]+gt)}R=h+m*2,gt=V*R;for(let rt=0;rt<et;rt++){const ct=W[rt];Mt(ct[0]+gt,ct[1]+gt,ct[2]+gt)}}else{for(let R=0;R<et;R++){const gt=W[R];Mt(gt[2],gt[1],gt[0])}for(let R=0;R<et;R++){const gt=W[R];Mt(gt[0]+V*h,gt[1]+V*h,gt[2]+V*h)}}n.addGroup(st,s.length/3-st,0)}function K(){const st=s.length/3;let R=0;ft(j,R),R+=j.length;for(let gt=0,rt=S.length;gt<rt;gt++){const ct=S[gt];ft(ct,R),R+=ct.length}n.addGroup(st,s.length/3-st,1)}function ft(st,R){let gt=st.length;for(;--gt>=0;){const rt=gt;let ct=gt-1;ct<0&&(ct=st.length-1);for(let pt=0,zt=h+m*2;pt<zt;pt++){const yt=V*pt,C=V*(pt+1),b=R+rt+yt,G=R+ct+yt,nt=R+ct+C,ot=R+rt+C;bt(b,G,nt,ot)}}}function ut(st,R,gt){c.push(st),c.push(R),c.push(gt)}function Mt(st,R,gt){Ot(st),Ot(R),Ot(gt);const rt=s.length/3,ct=v.generateTopUV(n,s,rt-3,rt-2,rt-1);Vt(ct[0]),Vt(ct[1]),Vt(ct[2])}function bt(st,R,gt,rt){Ot(st),Ot(R),Ot(rt),Ot(R),Ot(gt),Ot(rt);const ct=s.length/3,pt=v.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);Vt(pt[0]),Vt(pt[1]),Vt(pt[3]),Vt(pt[1]),Vt(pt[2]),Vt(pt[3])}function Ot(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function Vt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Na[s.type]().fromJSON(s)),new Xs(n,t.options)}}const _g={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ht(r,o),new ht(a,c),new ht(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ht(o,1-c),new ht(l,1-u),new ht(f,1-g),new ht(_,1-p)]:[new ht(a,1-c),new ht(h,1-u),new ht(d,1-g),new ht(m,1-p)]}};function xg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Kr extends pc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Kr(t.radius,t.detail)}}class hs extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new U,g=new ht;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const v=p+m,x=v,M=v+n+1,T=v+n+2,E=v+1;a.push(x,M,E),a.push(M,T,E)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class mc extends me{constructor(t=new gs([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Vn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];Vn.isClockWise(v)===!0&&(g[m]=v.reverse())}const _=Vn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=_.length;m<p;m++){const v=_[m],x=v[0]+u,M=v[1]+u,T=v[2]+u;n.push(x,M,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return vg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new mc(n,t.curveSegments)}}function vg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Hs extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mg extends Ii{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Ge extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yg extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qh extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class tu extends Qh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const No=new _e,Dl=new U,Ul=new U;class bg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dl),Ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ul),e.updateMatrixWorld(),No.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(No)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Sg extends bg{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eu extends Qh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Sg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Nl=new _e;class Eg{constructor(t,e,n=0,s=1/0){this.ray=new Ih(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nl),this}intersectObject(t,e=!0,n=[]){return Oa(t,this,n,e),n.sort(Fl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Oa(t[s],this,n,e);return n.sort(Fl),n}}function Fl(i,t){return i.distance-t.distance}function Oa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Oa(r[o],t,e,!0)}}const zl=new ht;class nu{constructor(t=new ht(1/0,1/0),e=new ht(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zl.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zl).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ol=new U,vr=new U;class wg{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ol.subVectors(t,this.start),vr.subVectors(this.end,this.start);const n=vr.dot(vr);let r=vr.dot(Ol)/n;return e&&(r=Ce(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);const Ir=0,Tg=1,Ag=new U,Bl=new wg,Fo=new zn,kl=new U,Mr=new cn;class Cg{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Hl,this.unassigned=new Hl,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new Rg(t[e]));this.compute()}return this}setFromObject(t){const e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){const s=n.geometry;if(s!==void 0){const r=s.attributes.position;if(r!==void 0)for(let o=0,a=r.count;o<a;o++){const c=new U;c.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(c)}}}),this.setFromPoints(e)}containsPoint(t){const e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){const n=this.faces;let s=-1/0,r=1/0;for(let o=0,a=n.length;o<a;o++){const c=n[o],l=c.distanceToPoint(t.origin),h=c.normal.dot(t.direction);if(l>0&&h>=0)return null;const u=h!==0?-l/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,Ag)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}removeAllVerticesFromFace(t){if(t.outside!==null){const e=t.outside;let n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}deleteFaceVertices(t,e){const n=this.removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{const r=s.next;e.distanceToPoint(s.point)>this.tolerance?this.addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{const n=e.next;let s=this.tolerance,r=null;for(let o=0;o<t.length;o++){const a=t[o];if(a.mark===Ir){const c=a.distanceToPoint(e.point);if(c>s&&(s=c,r=a),s>1e3*this.tolerance)break}}r!==null&&this.addVertexToFace(e,r),e=n}while(e!==null)}return this}computeExtremes(){const t=new U,e=new U,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){const a=this.vertices[r],c=a.point;for(let l=0;l<3;l++)c.getComponent(l)<t.getComponent(l)&&(t.setComponent(l,c.getComponent(l)),n[l]=a);for(let l=0;l<3;l++)c.getComponent(l)>e.getComponent(l)&&(e.setComponent(l,c.getComponent(l)),s[l]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}computeInitialHull(){const t=this.vertices,e=this.computeExtremes(),n=e.min,s=e.max;let r=0,o=0;for(let f=0;f<3;f++){const d=s[f].point.getComponent(f)-n[f].point.getComponent(f);d>r&&(r=d,o=f)}const a=n[o],c=s[o];let l,h;r=0,Bl.set(a.point,c.point);for(let f=0,d=this.vertices.length;f<d;f++){const g=t[f];if(g!==a&&g!==c){Bl.closestPointToPoint(g.point,!0,kl);const _=kl.distanceToSquared(g.point);_>r&&(r=_,l=g)}}r=-1,Fo.setFromCoplanarPoints(a.point,c.point,l.point);for(let f=0,d=this.vertices.length;f<d;f++){const g=t[f];if(g!==a&&g!==c&&g!==l){const _=Math.abs(Fo.distanceToPoint(g.point));_>r&&(r=_,h=g)}}const u=[];if(Fo.distanceToPoint(h.point)<0){u.push(_n.create(a,c,l),_n.create(h,c,a),_n.create(h,l,c),_n.create(h,a,l));for(let f=0;f<3;f++){const d=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge(d)),u[f+1].getEdge(1).setTwin(u[d+1].getEdge(0))}}else{u.push(_n.create(a,l,c),_n.create(h,a,c),_n.create(h,c,l),_n.create(h,l,a));for(let f=0;f<3;f++){const d=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge((3-f)%3)),u[f+1].getEdge(0).setTwin(u[d+1].getEdge(1))}}for(let f=0;f<4;f++)this.faces.push(u[f]);for(let f=0,d=t.length;f<d;f++){const g=t[f];if(g!==a&&g!==c&&g!==l&&g!==h){r=this.tolerance;let _=null;for(let m=0;m<4;m++){const p=this.faces[m].distanceToPoint(g.point);p>r&&(r=p,_=this.faces[m])}_!==null&&this.addVertexToFace(g,_)}}return this}reindexFaces(){const t=[];for(let e=0;e<this.faces.length;e++){const n=this.faces[e];n.mark===Ir&&t.push(n)}return this.faces=t,this}nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0;const n=this.assigned.first().face;let s=n.outside;do{const r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}computeHorizon(t,e,n,s){this.deleteFaceVertices(n),n.mark=Tg;let r;e===null?r=e=n.getEdge(0):r=e.next;do{const o=r.twin,a=o.face;a.mark===Ir&&(a.distanceToPoint(t)>this.tolerance?this.computeHorizon(t,o,a,s):s.push(r)),r=r.next}while(r!==e);return this}addAdjoiningFace(t,e){const n=_n.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){const o=e[r],a=this.addAdjoiningFace(t,o);n===null?n=a:a.next.setTwin(s),this.newFaces.push(a.face),s=a}return n.next.setTwin(s),this}addVertexToHull(t){const e=[];return this.unassigned.clear(),this.removeVertexFromFace(t,t.face),this.computeHorizon(t.point,null,t.face,e),this.addNewFaces(t,e),this.resolveUnassignedPoints(this.newFaces),this}cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}compute(){let t;for(this.computeInitialHull();(t=this.nextVertexToAdd())!==void 0;)this.addVertexToHull(t);return this.reindexFaces(),this.cleanup(),this}}class _n{constructor(){this.normal=new U,this.midpoint=new U,this.area=0,this.constant=0,this.outside=null,this.mark=Ir,this.edge=null}static create(t,e,n){const s=new _n,r=new zo(t,s),o=new zo(e,s),a=new zo(n,s);return r.next=a.prev=o,o.next=r.prev=a,a.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){const t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return Mr.set(t.point,e.point,n.point),Mr.getNormal(this.normal),Mr.getMidpoint(this.midpoint),this.area=Mr.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}}class zo{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}}class Rg{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}}class Hl{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}}class Ba extends me{constructor(t=[]){super();const e=[],n=[],r=new Cg().setFromPoints(t).faces;for(let o=0;o<r.length;o++){const a=r[o];let c=a.edge;do{const l=c.head().point;e.push(l.x,l.y,l.z),n.push(a.normal.x,a.normal.y,a.normal.z),c=c.next}while(c!==a.edge)}this.setAttribute("position",new Kt(e,3)),this.setAttribute("normal",new Kt(n,3))}}function Pg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new me;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Vl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=Vl(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Vl(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new en(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Lg(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,x=a.length;v<x;v++){const M=a[v],T=i.attributes[M];c[M]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const E=i.morphAttributes[M];E&&(l[M]||(l[M]=[]),E.forEach((w,L)=>{const B=new w.array.constructor(w.count*w.itemSize);l[M][L]=new w.constructor(B,w.itemSize,w.normalized)}))}const d=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=d*_;for(let v=0;v<r;v++){const x=n?n.getX(v):v;let M="";for(let T=0,E=a.length;T<E;T++){const w=a[T],L=i.getAttribute(w),B=L.itemSize;for(let y=0;y<B;y++)M+=`${~~(L[u[y]](x)*_+m)},`}if(M in e)h.push(e[M]);else{for(let T=0,E=a.length;T<E;T++){const w=a[T],L=i.getAttribute(w),B=i.morphAttributes[w],y=L.itemSize,S=c[w],H=l[w];for(let W=0;W<y;W++){const j=u[W],tt=f[W];if(S[tt](o,L[j](x)),B)for(let V=0,et=B.length;V<et;V++)H[V][tt](o,B[V][j](x))}}e[M]=o,h.push(o),o++}}const p=i.clone();for(const v in i.attributes){const x=c[v];if(p.setAttribute(v,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),v in l)for(let M=0;M<l[v].length;M++){const T=l[v][M];p.morphAttributes[v][M]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(h),p}const Oo=new Map,Bo=new Map;function Ig(i){return Oo.has(i)||Oo.set(i,new Ge({color:i,flatShading:!1,roughness:.96})),Oo.get(i)}function Cn(i,t,e,n,s,r,o,a,c,l){Bo.has(i)||Bo.set(i,t());const h=new Qt(Bo.get(i),Ig(e));return h.position.set(n,s,r),h.scale.set(o,a,c),l.add(h),h}const I=(i,t,e,n,s,r,o,a)=>Cn("box",()=>new ps,t,e,n,s,r,o,a,i),J=(i,t,e,n,s,r,o,a)=>Cn("rock",()=>new Kr(1,2),t,e,n,s,r,o,a,i);function De(i,t,e,n,s,r,o,a){const c=Cn("fractured-stone",()=>{const l=[[-.85,-.68,-.52],[.45,-.82,-.76],[.9,-.51,.32],[.32,-.75,.9],[-.72,-.71,.7],[-1,.13,.35],[-.74,.72,-.6],[.46,.93,-.53],[.96,.18,-.39],[.76,.57,.61],[-.18,.65,.89]];return new Ba(l.map(([h,u,f])=>new U(h,u,f)))},t,e,n,s,r,o,a,i);return c.rotation.y=Math.sin(e*13+s*7)*Math.PI,c}const k=(i,t,e,n,s,r,o,a,c=8)=>Cn("c"+[r,o,a,c],()=>new Yr(r,o,a,c>=8?Math.max(c,24):c),t,e,n,s,1,1,1,i);function Rt(i,t,e,n,s){const r=new U(...n).sub(new U(...e)),o=I(i,t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,r.length(),s);return o.quaternion.setFromUnitVectors(new U(0,1,0),r.normalize()),o}function Dg(i,t,e,n,s="#c3653a"){k(i,"#815737",t,e+.68,n,.045,.06,1.36),J(i,"#f5c970",t,e+1.39,n,.09,.12,.09);const r=I(i,s,t+.32,e+1.12,n,.62,.34,.046);r.rotation.z=-.12,I(i,"#ffe8a5",t+.16,e+1.13,n+.028,.07,.22,.015)}function Is(i,t,e,n,s){const r=new It;r.position.set(t,0,e),r.scale.setScalar(n),r.rotation.y=s*8,i.add(r),k(r,"#74533c",0,.4,0,.14,.19,.8,5);const o=s>.6?["#356a54","#50875e","#78a064"]:s>.27?["#245b4b","#39775a","#569065"]:["#225645","#346d51","#4a855e"];for(let a=0;a<3;a++){const c=1.03-a*.23,l=Cn("fir-branches",()=>{const h=[[.02,-.48],[.7,-.46],[.95,-.38],[1,-.29],[.86,-.14],[.62,.12],[.35,.4],[.16,.6],[.015,.74]],u=new qr(h.map(([d,g])=>new ht(d,g)),32),f=u.attributes.position;for(let d=0;d<f.count;d++){const g=f.getX(d),_=f.getY(d),m=f.getZ(d),p=Math.atan2(m,g),v=Math.cos(7*p+_)*Math.hypot(g,m);f.setXYZ(d,g*(1+.08*v),_-.12*v,m*(1+.08*v))}return u.computeVertexNormals(),u},o[a],0,1.04+a*.53,0,c,1.15-a*.07,c,r);l.rotation.y=a*.42}}function Gl(i,t=1,e){const n=new It,s="#d6c5a1",r="#a38c69",o="#885c3d",a="#b27b48";if(k(n,r,0,.12,0,.95,1,.24,8),t>=2)for(let c=0;c<8;c++){const l=c*Math.PI/4;I(n,c%2?r:s,.8*Math.sin(l),.32,.8*Math.cos(l),.62,.32,.27).rotation.y=l}if(i==="arrow"){for(const c of[-.46,.46]){for(const l of[-.46,.46]){const h=k(n,o,c,.89,l,.115,.16,1.43,7);h.rotation.z=c*.15}Rt(n,a,[c,.47,-.48],[c,1.38,.48],.13)}Rt(n,a,[-.5,.49,.48],[.5,1.4,.48],.14);for(let c=-2;c<=2;c++)I(n,c%2?"#ba8853":a,c*.29,1.53,0,.28,.19,1.43);for(const c of[-.64,.64])I(n,o,c,1.8,0,.13,.32,1.44),I(n,"#53755a",c,2,0,.19,.1,1.48);for(const c of t>1?[-.31,.31]:[0]){k(n,"#476b49",c,1.94,0,.17,.26,.55,7),J(n,"#375941",c,2.31,-.02,.24,.28,.24),J(n,"#e2b484",c,2.28,.15,.16,.15,.13);const l=[[c+.25,1.85,.17],[c+.26,2.14,.38],[c+.25,2.47,.17]];Rt(n,"#d4a863",l[0],l[1],.075),Rt(n,"#d4a863",l[1],l[2],.075),Rt(n,"#f0dbab",l[0],l[2],.027)}if(t>=3){for(const c of[-.72,.72])k(n,o,c,2.15,-.55,.075,.1,1.38,7);if(e!==1){for(const c of[-1,1]){const l=I(n,e===0?"#386954":"#808454",0,2.86,-.32+c*.32,1.88,.15,.83);l.rotation.x=c*.46}if(e===0){for(const c of[-.82,.82])J(n,"#70945d",c,2.75,-.22,.5,.43,.6);J(n,"#89a569",0,3.13,-.53,.88,.34,.61)}}else{I(n,o,0,2.6,-.28,.44,.45,.68),I(n,"#94704e",0,2.92,.12,.25,.23,1.55);for(const c of[-1,1])Rt(n,"#cdac73",[0,2.96,.42],[c*.95,2.96,-.07],.15),Rt(n,"#554a3f",[c*.95,2.96,-.07],[0,2.96,-.52],.035)}}}if(i==="barracks"){const c="#495962",l=e===1?"#877968":"#ad9e82",h=e===1?"#ac9781":"#cbbda0",u=.99+t*.16;I(n,"#ac916a",0,.245,0,1.64,.12,1.59);for(let g=0;g<4;g++)I(n,g%2?a:o,0,.32,.37+g*.18,.72,.09,.165);for(const g of[-1,1]){const _=g*.77;if(t===1){for(let p=0;p<5;p++){const v=-.64+p*.27,x=1.03+p%2*.09;k(n,p%2?o:a,_,x/2+.12,v,.14,.155,x-.19,7),k(n,"#c09460",_,x+.1,v,0,.14,.18,7)}I(n,o,_-g*.11,.72,-.11,.12,.12,1.47)}else{I(n,l,_,.71,-.12,.29,.95,1.56),I(n,h,_,1.18,-.12,.36,.13,1.6);for(const p of[-.75,-.29,.16])I(n,h,_,1.35,p,.31,.29,.25)}const m=u+(t===3?.47:.1);if(I(n,t===1?o:l,g*.59,(m+.24)/2,.55,.41,m-.24,.56),I(n,t===1?a:h,g*.59,m,.55,.52,.17,.66),t>=2){I(n,c,g*.59,m-.3,.841,.065,.25,.028);for(const p of[-.19,.19])I(n,h,g*.59,m+.15,.55+p,.46,.22,.2)}}if(I(n,t===1?a:c,0,u,.55,1.26,.24,.36),t>=2)for(const g of[-.3,-.15,0,.15,.3])I(n,c,g,u-.17,.56,.042,.32,.05),k(n,c,g,u-.36,.56,.037,0,.09,4);const f=k(n,"#c6a265",0,u+.04,.77,.22,.22,.065,5);f.rotation.x=Math.PI/2;const d=k(n,e===1?"#7e493a":"#426a77",0,u+.04,.81,.166,.166,.04,5);if(d.rotation.x=Math.PI/2,I(n,l,0,.64,-.71,1.47,.79,.3),e===1){I(n,"#645c54",0,.96,-.43,.98,1.33,.69),I(n,"#413d38",0,.87,-.075,.58,.52,.05),I(n,"#e39449",0,.74,-.035,.4,.21,.04),k(n,"#795f51",.22,1.94,-.54,.21,.33,.9,6),k(n,c,.22,2.43,-.54,.29,.26,.15,6),k(n,"#383939",.22,2.51,-.54,.16,.16,.024,6);for(const g of[-.61,.61])Rt(n,o,[g*.69,1.39,.56],[g,2.14,.53],.1),I(n,c,g,2.19,.53,.41,.25,.26).rotation.z=-g*.31}else{const g=e===0?5:t===1?2:3;I(n,o,0,1.08,-.61,1.39,.15,.17);for(let _=0;_<g;_++){const m=_-(g-1)/2,p=m*.245,v=e===0?2.64-.13*Math.abs(m):1.59+.13*t,x=p+m*.085;Rt(n,a,[p,.36,-.52],[x,v,-.55],.071),k(n,e===0?"#c6d5cb":"#abb7b2",x,v+.12,-.55,0,.091,.29,4)}if(e===0)for(const _ of[-.37,.37]){const m=k(n,"#578b87",_,1.32,-.35,.25,.25,.11,5);m.rotation.x=Math.PI/2}}}if(i==="mage"){k(n,"#80768b",0,.9,0,.47,.82,1.34,7);for(let l=0;l<3;l++){const h=l*Math.PI*2/3,u=Math.cos(h),f=Math.sin(h);Rt(n,"#ada0ae",[u*.78,.31,f*.78],[u*.52,1.42,f*.52],.23)}k(n,"#51465f",0,1.58,0,.81,.55,.25,7),k(n,"#c2a261",0,1.73,0,.8,.79,.09,7);const c=Cn("astrolabe",()=>new Hs(.7,.068,8,32),"#d6b46d",0,2.28,0,1,1,1,n);if(c.rotation.set(.62,.48,-.34),k(n,"#a878be",0,2.14,0,.39,.035,.59,5),k(n,"#ddbbef",0,2.72,0,.015,.39,.57,5),J(n,"#efca84",0,1.09,.6,.11,.19,.085),t>=2)for(const l of[-.63,.63])k(n,"#686473",l,.83,.27,.21,.34,1.2,6),k(n,"#b99ccb",l,1.65,.27,0,.24,.54,5);if(t>=3){const l=c.clone();if(l.rotation.set(-.62,-.48,.42),n.add(l),e!==void 0){const h=e===0;for(const u of[-.75,.75])if(k(n,h?"#6facc2":"#8570a7",u,1.92,-.18,.29,.13,1.22,5),h)k(n,"#c2edf0",u,2.93,-.18,0,.29,.85,5);else{J(n,"#eec786",u,2.78,-.18,.38,.39,.38);const f=c.clone();f.position.set(u,2.78,-.18),f.scale.setScalar(.66),n.add(f)}}}}if(i==="cannon"){const c=e===0,l=e===1,h=[.31,.5,.69][t-1];k(n,"#82745e",0,h/2,0,1.02,1.12,h,8);for(let _=-2;_<=2;_++)I(n,_%2?o:a,_*.34,h,0,.33,.14,1.76-Math.abs(_)*.19);const u=new It;u.position.y=h+.07,u.rotation.y=-.72,n.add(u);const f=c?.53:.4,d=l||c?.68:.49;for(const _ of[-1,1]){const m=_*d;Rt(u,o,[m,f+.23,.18],[m*.53,.12,-.92],.25);const p=I(u,t===3?"#83513c":a,m,f+.11,0,.22,.48,.92);p.rotation.x=-.12;const v=new It;v.position.set(m+_*.13,f,.04),v.rotation.y=Math.PI/2,u.add(v),Cn("gun-wheel",()=>new Hs(1,.18,6,16),"#464945",0,0,0,f*.86,f*.86,f*.86,v);for(let x=0;x<3;x++)I(v,a,0,0,0,.09,f*1.6,.11).rotation.z=x*Math.PI/3;k(v,"#76614a",0,0,0,.13,.13,.28,8).rotation.x=Math.PI/2}const g=l?[-.33,.33]:[0];for(const _ of g){const m=new It;m.position.set(_,f+(c?.59:.42),-.06),m.rotation.x=c?.88:1.35;const p=c?.61:l?.29:.34+.035*(t-1);m.scale.set(p,c?.72:.83+t*.07,p),u.add(m),Cn("gun-casting",()=>new qr([[0,-.82],[.54,-.79],[.91,-.67],[1,-.46],[.99,-.22],[.9,.1],[.77,.67],[.92,.71],[.95,.89],[.89,.94],[.65,.94],[.63,.5]].map(([v,x])=>new ht(v,x)),20),c?"#524b46":"#414d50",0,0,0,1,1,1,m),k(m,"#171d20",0,.5,0,.64,.64,.02,20),k(m,t===1?"#586265":"#ad804b",0,-.29,0,1.04,1.05,.1,20)}if(t>=2){I(n,o,.36,h+.15,-.66,.82,.15,.55);for(const[_,m,p]of[[.13,0,-.68],[.54,0,-.68],[.35,0,-.4],[.34,.29,-.58]])J(n,"#353d40",_,h+.35+m,p,.21,.21,.21)}if(t===3)for(const _ of[-1,1]){const m=_*.84;I(n,"#9e8970",m,h+.17,-.3,.29,.38,.98);for(const p of[-.67,.06])I(n,"#c9b795",m,h+.45,p,.35,.26,.28)}}return n}function Ug(i,t,e){const n="#859ba2",s="#bdc9c4",r="#31556b",o="#c99d5c";function a(f,d,g,_,m){return Cn("hero-"+d,()=>{const p=m.flatMap(([M,T,E,w=0])=>Array.from({length:12},(L,B)=>{const y=B*Math.PI/6;return new U(T*Math.sin(y),M,w+E*Math.cos(y))})),v=new Ba(p);v.deleteAttribute("normal");const x=Lg(v);return x.computeVertexNormals(),v.dispose(),x},g,_,0,0,1,1,1,f)}a(i,"mantle",r,0,[[.32,.32,.048,-.28],[.4,.38,.07,-.25],[.91,.26,.09,-.12],[.96,.16,.05,-.11]]),a(i,"skirt","#425a65",0,[[.36,.26,.17],[.4,.29,.19],[.64,.19,.14]]),a(i,"cuirass",n,0,[[.53,.19,.14],[.67,.23,.17],[.82,.3,.21,.015],[.9,.28,.17],[.97,.15,.13]]),a(i,"belt","#655042",0,[[.51,.22,.165],[.57,.22,.17]]),J(i,o,0,.55,.17,.064,.043,.017),a(i,"gorget",s,0,[[.89,.22,.17],[.97,.16,.13]]),a(i,"helm","#94a7aa",0,[[.98,.15,.14],[1.06,.215,.19],[1.23,.235,.205],[1.36,.17,.15],[1.42,.055,.065]]),a(i,"visor-shadow","#303e43",0,[[1.11,.205,.08,.12],[1.23,.22,.095,.13]]),a(i,"brow",s,0,[[1.205,.222,.078,.14],[1.235,.223,.085,.14],[1.27,.194,.065,.13]]),a(i,"bevor",n,0,[[.98,.075,.05,.13],[1.065,.177,.085,.14],[1.15,.214,.075,.14]]),Rt(i,s,[0,1.235,.224],[0,1.115,.236],.035),a(i,"plume-socket",o,0,[[1.37,.083,.08],[1.45,.064,.067]]),a(i,"plume","#a23e38",0,[[1.29,.022,.035,-.34],[1.42,.06,.13,-.24],[1.5,.09,.21,-.13],[1.565,.07,.14,-.1],[1.59,.026,.06,-.14]]);for(const[f,d]of[[e,-1],[t,1]]){const g=d*.3;J(f,"#455664",g,.76,.01,.12,.165,.12),a(f,"pauldron",n,g,[[.79,.147,.144],[.84,.153,.15],[.91,.12,.12],[.945,.05,.06]]),a(f,"bracer",s,d*.345,[[.585,.075,.072,.105],[.71,.098,.09,.055]]),J(f,"#635348",d*.36,.595,.157,.083,.089,.083)}const c=new It;c.position.set(-.38,.63,.23),c.rotation.y=-.22,e.add(c);const l=[[-.31,.013,.013],[-.22,.105,.035],[.02,.224,.06],[.205,.208,.039],[.25,.085,.033]];a(c,"shield-rim",o,0,l);const h=a(c,"shield-field",r,0,l);h.scale.set(.87,.88,.92),h.position.z=.017,a(c,"shield-star",s,0,[[-.115,.003,.006,.084],[.025,.045,.014,.086],[.135,.004,.006,.078]]);const u=new It;u.position.set(.37,.59,.17),u.rotation.z=-.24,t.add(u),k(u,"#71523f",0,.02,0,.033,.037,.19,8),J(u,o,0,-.095,0,.052,.053,.048),Rt(u,o,[-.13,.082,0],[0,.128,0],.047),Rt(u,o,[0,.128,0],[.13,.082,0],.047),Cn("hero-sword",()=>new Ba([[-.051,.12,0],[.051,.12,0],[-.052,.27,0],[.052,.27,0],[0,.15,.028],[0,.15,-.028],[0,.835,0]].map(([f,d,g])=>new U(f,d,g))),s,0,0,0,1,1,1,u)}function Ng(i,t,e){k(i,"#42628a",0,.54,0,.205,.38,.6,12),k(i,"#93cbce",0,.3,0,.34,.38,.11,12),J(i,"#526fa0",0,.8,0,.27,.32,.22),J(i,"#d7beaa",0,1.15,.08,.2,.23,.17),J(i,"#52769c",0,1.22,-.045,.248,.3,.2);for(const n of[-1,1]){const s=n<0?e:t;J(s,"#d0ded9",n*.27,.84,-.015,.19,.13,.17),J(s,"#547b9c",n*.32,.7,.06,.12,.16,.12),J(s,"#ccae9c",n*.35,.61,.14,.08,.085,.085);const r=J(i,"#e1e8dc",n*.173,1.09,.12,.068,.22,.066);r.rotation.z=n*.17;const o=J(i,"#a4ddd9",n*.19,1.42,-.075,.057,.18,.075);o.rotation.z=-n*.55}Rt(t,"#61566a",[.37,.17,.16],[.42,1.52,.16],.065);for(const n of[-1,1])Rt(t,"#b6cbd0",[.42,1.28,.16],[.42+n*.14,1.53,.16],.052);k(t,"#65c8de",.42,1.51,.16,.125,0,.24,5),k(t,"#cbf6f2",.42,1.71,.16,0,.125,.16,5)}function Fg(i,t,e){J(i,"#554943",0,.71,0,.34,.33,.25),k(i,"#855a41",0,.47,0,.3,.32,.15,10),J(i,"#a86e4d",0,.73,.07,.3,.26,.2),J(i,"#d09c76",0,1.1,.06,.25,.23,.2),k(i,"#585b58",0,1.26,0,.18,.28,.21,10),k(i,"#ba925f",0,1.17,0,.28,.28,.07,10);for(const n of[-1,1]){const s=n<0?e:t;J(s,"#615954",n*.34,.75,0,.17,.19,.18),J(s,"#a37b57",n*.35,.87,0,.21,.13,.2),J(s,"#705341",n*.37,.6,.12,.13,.12,.11);const r=J(i,"#ad5c37",n*.094,.96,.195,.107,.19,.09);r.rotation.z=-n*.19,k(i,"#cf9963",n*.084,.84,.2,.068,.058,.045,8)}Rt(t,"#694a37",[.38,.45,.15],[.48,1.26,.2],.1),I(t,"#4b5254",.48,1.26,.2,.56,.3,.3);for(const n of[-1,1])I(t,"#a17552",.48+n*.24,1.26,.2,.1,.32,.32);I(t,"#f5a451",.48,1.26,.36,.095,.18,.025).rotation.z=.48}function yr(i=!0,t="soldier",e=1,n,s="hero"){const r=new It,o=new It,a=new It;if(i&&s==="frost")Ng(r,o,a);else if(i&&s==="forge")Fg(r,o,a);else if(i)Ug(r,o,a);else{I(r,"#39706c",0,.63,0,.6,.55,.4),I(r,"#d5a850",0,.48,.02,.63,.12,.43),J(r,"#e8bb8b",0,1.06,.03,.36,.36,.3),k(r,"#aabec1",0,1.25,0,.24,.37,.29,8),I(r,"#485c64",0,1.12,.29,.44,.083,.03),I(r,"#d7d8c8",0,1.11,.31,.09,.18,.04),J(r,"#438183",0,1.49,-.04,.13,.3,.28);for(const f of[-.34,.34])J(f<0?a:o,"#c0c9bd",f,.82,0,.22,.18,.24);const u=k(a,"#dab46b",-.38,.64,.27,.3,.24,.17,5);if(u.rotation.x=Math.PI/2,I(a,"#416f8b",-.38,.66,.38,.29,.28,.04),I(a,"#eee3a8",-.38,.66,.41,.07,.22,.02),t==="pike"?(Rt(o,"#886338",[.38,.15,.17],[.55,1.97,.36],.085),k(o,"#c6d5c8",.55,2.14,.36,0,.13,.38,4)):t==="hammer"?(Rt(o,"#91623e",[.38,.45,.15],[.58,1.45,.2],.14),I(o,"#766d67",.58,1.48,.2,.64,.34,.36),I(o,"#bb945d",.58,1.48,.2,.16,.36,.38)):(Rt(o,"#dce0cc",[.43,.57,.18],[.58,1.35,.2],.1),I(o,"#d4a344",.45,.71,.18,.3,.09,.11)),e>=2){I(r,"#879a9c",0,.76,.18,.57,.42,.18);for(const f of[-.33,.33])J(f<0?a:o,"#a9b8ae",f,.9,0,.25,.18,.26);I(r,"#517586",0,.58,-.24,.59,.68,.09)}if(e>=3){const f=n===1?"#a78060":"#c4bc93";I(r,f,0,1.17,.28,.58,.18,.11),J(r,n===0?"#469394":n===1?"#a65643":"#b38c53",0,1.6,-.08,.16,.28,.36);for(const d of[-.26,.26])I(r,f,d,1.02,.09,.13,.35,.31);n===1&&I(r,"#71544c",0,.66,.25,.64,.52,.16)}}const c=new It;function l(u,f,d){const g=Ee(u);return g.children[0].position.set(-f,-d,0),g.position.set(f,d,0),g}for(const u of[-.16,.16]){const f=new It;i?(J(f,"#45505a",u*.8,.36,0,.106,.18,.117),J(f,"#83999c",u*.8,.23,.024,.091,.16,.103),J(f,"#abb9b6",u*.8,.33,.077,.093,.08,.083),J(f,"#51473d",u*.8,.095,.058,.1,.085,.16)):(I(f,"#464d4d",u,.22,0,.22,.4,.24),I(f,"#474442",u,.1,.055,.24,.16,.32)),c.add(l(f,u,.43))}const h=l(r,0,.43);c.add(h);for(const[u,f]of[[a,-.34],[o,.34]]){i||J(u,"#a18d72",f,.62,.15,.12,.14,.13);const d=l(u,f,.82);d.position.y-=.43,h.add(d)}return c}function Wl(i,t,e,n){const[s,r,o]=i.children,[,a,c]=o.children,l=Math.max(0,1-(n-e.lastStep)/.12),h=Math.sin(e.walkDistance*5.4)*l,u=t==="hammer"?.6:.38,f=Math.min(1,(n-e.lastStrike)/u),d=f<1?Math.sin(Math.PI*Math.pow(f,.56)):0;s.rotation.x=.64*h+.15*d,r.rotation.x=-.64*h-.2*d,o.position.y=.43+.044*Math.abs(h),o.position.z=d*(t==="pike"?.22:.09),o.rotation.x=.07*l+.18*d,o.rotation.y=(t==="soldier"?.67:.2)*d,a.rotation.x=.38*h-.32*d,c.rotation.x=-.48*h+d*(t==="hammer"?1.98:t==="pike"?1.49:1.25),c.rotation.z=t==="soldier"?.76*d:0,c.position.z=t==="pike"?.37*d:0}function Xl(i){const t=new It;if(i==="bat"){J(t,"#5e4a69",0,.46,0,.27,.32,.24);for(const s of[-1,1]){const r=J(t,"#96729c",s*.43,.57,0,.52,.14,.31);r.rotation.z=s*.32,k(t,"#6e517d",s*.13,.82,0,0,.13,.36,3)}return t}const e=i==="stone"||i==="king",n=i==="king"?"#78533c":e?"#92a297":i==="wolf"?"#9e8570":"#84a752";for(const s of[-1,1])J(t,"#555b46",s*.16,.17,0,.18,.26,.2),J(t,n,s*.35,.57,0,.18,.28,.18);J(t,e?n:"#866443",0,.5,0,.38,.45,.3),J(t,n,0,.99,0,.36,.36,.32);for(const s of[-1,1]){I(t,"#443b30",s*.13,1.02,.267,.083,.082,.042);const r=k(t,n,s*.35,1.05,0,0,.13,.32,3);r.rotation.z=-s*.9}if(i==="orc"&&(J(t,"#9aa49a",0,1.19,0,.39,.18,.35),I(t,"#899796",-.33,.55,.26,.43,.64,.13)),i==="wolf"&&(J(t,"#656a68",0,.25,.35,.38,.25,.47),J(t,"#757b78",0,.4,.65,.24,.22,.27)),i==="king"){for(const s of[-1,1])Rt(t,"#674531",[s*.22,1.2,0],[s*.49,1.73,0],.14),J(t,"#a9a45a",s*.47,1.66,0,.3,.24,.25);J(t,"#be76b3",0,.63,.25,.14,.24,.08)}return t.scale.setScalar(i==="king"?1.8:e?1.37:i==="orc"?1.12:.83),t}const zg=new Ge({vertexColors:!0,flatShading:!1,roughness:.96,side:Ue});function Ee(i){i.updateMatrixWorld(!0);const t=[];i.traverse(s=>{if(!(s instanceof Qt))return;const r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(s.matrixWorld),r.deleteAttribute("uv");const o=s.material,a=r.getAttribute("color");if(o.vertexColors&&a)for(let c=0;c<a.count;c++)a.setXYZ(c,a.getX(c)*o.color.r,a.getY(c)*o.color.g,a.getZ(c)*o.color.b);else{const c=new Float32Array(r.getAttribute("position").count*3);for(let l=0;l<c.length;l+=3)o.color.toArray(c,l);r.setAttribute("color",new en(c,3))}t.push(r)});const e=new It,n=Pg(t);if(n){const s=new Qt(n,zg);s.castShadow=!0,s.receiveShadow=!0,e.add(s)}return t.forEach(s=>s.dispose()),e}const gc={indigo:["#84968a","#b7ac93","#d7c7a3","#728f7e","#97a789"],fossil:["#ab9072","#c5a782","#e3ce9e","#95836d","#b19b7c"],lotus:["#859c83","#b4ad88","#e0cfaa","#779a81","#a1ad91"],dragonforge:["#937a69","#af947f","#ceae92","#766f66","#9e897a"],harvest:["#a59d70","#c6b07e","#e2ce9e","#95a26c","#b3ae80"],observatory:["#868395","#aaa0a6","#cfbec1","#747f83","#9c99a3"],spore:["#84956a","#b3a17a","#d5c39d","#788b68","#9ea881"],bell:["#919e9c","#b0b9ac","#d4d6c3","#849391","#abb9ae"],aerie:["#859689","#b5ac8d","#d9ccab","#7d9588","#9fa99a"],amber:["#99885c","#cba673","#e1c18c","#797651","#a59b70"],marsh:["#627e68","#a29775","#c4b48a","#547f73","#849e80"],salt:["#aba488","#ccc4a7","#ede3c7","#829998","#b3b498"],kiln:["#a17458","#c28c68","#e2b38a","#876f58","#bb8569"],orchid:["#869469","#bcb091","#e1cdb0","#71895d","#aca580"],tide:["#748d89","#a6b1a0","#d1cfb3","#678d86","#a0aaa0"],crown:["#818473","#a5a18e","#c9c3a6","#687758","#999a7f"]},Og=i=>gc[i];function gn(i,t,e,n,s){I(i,n,t,.95,e,2.55,1.85,1.9);for(const r of[-1,1]){const o=I(i,s,t,2.22,e+r*.55,3.06,.21,1.43);o.rotation.x=r*.52;for(const a of[-1.22,0,1.22])I(i,"#79634a",t+a,.96,e+r*.96,.12,1.85,.1)}I(i,"#4b4a40",t-.55,.65,e+.97,.65,1.3,.08),I(i,"#e4bd76",t+.64,1.13,e+.98,.49,.51,.09),I(i,"#8a7765",t+.84,2.57,e-.44,.42,1.05,.4)}function ei(i,t,e,n){for(let s=0;s<n;s++)I(i,s%2?"#ae8a60":"#997959",t+s*.36,.29,e,.34,.19,1.18);for(const s of[0,(n-1)*.36])for(const r of[-.47,.47])k(i,"#715b48",t+s,.35,e+r,.08,.1,.92,7)}function Ki(i,t,e,n,s){const r=new It;i.add(r),r.position.set(t,0,e),r.scale.setScalar(n),k(r,"#766348",0,1,0,.19,.34,2.1,7);for(let o=0;o<6;o++){const a=o*2.4,c=Math.cos(a),l=Math.sin(a);Rt(r,"#79664a",[0,1,0],[c,2.3,l],.17),J(r,s?"#8b809c":"#739569",c*.78,2.39,l*.78,.96,.55,.83);for(let h=0;h<3;h++)J(r,s?h%2?"#bba1bb":"#a58dad":h%2?"#93a778":"#809a70",c*(1+.18*h),1.94+h*.09,l+.22*h,.25,.54,.29)}}function Bg(i,t,e){const n=gc[t];if(!n)return;let s=e;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=tn[tn.length-1];for(let c=0;c<175;c++){const l=(r()-.5)*28,h=(r()-.5)*17,u=Yt(l,h);if((l/13.7)**2+(h/8.6)**2>.94||he.some(_=>Ut(_,u)<1.35))continue;const f=Tn(u);if(Ut(u,Ae(f.d,f.lane))<1.24)continue;const d=.23+r()*.67,g=k(i,n[c%2+3],l,.014,h,d,d,.018,9);if(g.scale.z=.4+r()*.4,g.rotation.y=r()*6,c%4===0)De(i,n[4],l,.12,h,d*.42,d*.38,d*.43);else if(c%3===0)for(let _=0;_<3;_++)k(i,n[3],l+_*.09,.13,h+.06*_,0,.065,.24+r()*.23,4).rotation.z=(_-1)*.22}const a=Gn.length?Gn.map(c=>c.points):[tn];for(const c of a){const l=c[0],h=c[1],u=Math.atan2(h.x-l.x,h.z-l.z),f=new It;f.position.set(l.x,0,l.z),f.rotation.y=u,i.add(f);for(const d of[-1,1]){const g=d*1.06;if(t==="amber"||t==="crown"||t==="kiln")for(let _=0;_<3;_++)De(f,n[_%2?0:4],g+d*.28*_,.37+_*.17,-.38*_,.69,.65+_*.26,.81);else k(f,"#856d51",g,.65,0,.1,.15,1.3,7),t==="salt"||t==="tide"?k(f,"#e8d6ad",g,.91,0,.14,.14,.16,8):J(f,t==="marsh"?"#e2be6f":"#b8a1be",g,1.36,0,.19,.25,.18)}}for(let c=0;c<23;c++){const l=c*2.4,h=12.3*Math.cos(l),u=7.7*Math.sin(l),f=Yt(h,u),d=Tn(f);if(!(Ut(f,o)<3.45||Ut(f,Ae(d.d,d.lane))<2.35||he.some(g=>Ut(g,f)<2.3))&&!i.children.some(g=>Math.hypot(g.position.x-h,g.position.z-u)<1.35&&g.position.y>.45))for(let g=0;g<3;g++){const _=h+.55*Math.cos(g*2.1),m=u+.5*Math.sin(g*2.1),p=.58+r()*.75;t==="amber"||t==="kiln"||t==="tide"||t==="salt"?(De(i,t==="amber"?"#a68b68":t==="kiln"?"#a97155":t==="salt"?"#b5afa0":"#839993",_,p*.36,m,.78,p*.85,.68),t==="amber"&&g===0&&k(i,"#e7b958",_,p+.26,m,.045,.22,.72,5)):t==="crown"?Is(i,_,m,p*.88,g*.21):(k(i,"#817051",_,p*.5,m,.08,.12,p,7),J(i,t==="marsh"?"#779269":"#85966e",_,p+.32,m,.49,p*.72,.48))}}if(t==="indigo"){gn(i,-1.8,-6.7,"#d1bd98","#5a858a");for(const[c,l]of[[1,-6],[2.4,-6.2],[4,-6]])k(i,"#896e54",c,.44,l,.57,.43,.88,12),k(i,"#4f728a",c,.9,l,.47,.47,.04,16);for(const c of[-4,1.4])I(i,"#80694f",c,1.34,6.4,.16,2.68,.16);Rt(i,"#9f8561",[-4,2.57,6.4],[1.4,2.57,6.4],.1),ei(i,-3.8,5.9,13)}else if(t==="fossil"){for(let c=0;c<8;c++){const l=-4+c*.92,h=-6.45+.22*Math.sin(c);De(i,"#c3af8a",l,.42,h,.61,.43,.48);for(const u of[-1,1]){const f=1.26+.45*Math.sin(c*.48);Rt(i,"#cdb998",[l,.38,h],[l+.11,.9,h+u*.92],.2),Rt(i,"#e1cfa8",[l+.11,.9,h+u*.92],[l+.3,f,h+u*.64],.15)}}gn(i,-3,6.6,"#bfaa84","#978468"),ei(i,-5,6,6)}else if(t==="lotus"){for(const[c,l,h]of[[0,-6.35,2.3],[-3,6.5,1.9],[6.8,-5.9,1.35]]){k(i,"#688f8b",c,.035,l,h,h,.06,32).scale.z=.63;for(let u=0;u<8;u++){const f=u*2.4,d=c+Math.sin(f)*h*.73,g=l+Math.cos(f)*h*.42;if(k(i,"#91ac7e",d,.09,g,.3,.3,.035,10),u%3===0)for(let _=0;_<5;_++)J(i,"#d99f9c",d+.12*Math.sin(_*1.26),.19,g+.12*Math.cos(_*1.26),.12,.15,.1)}}ei(i,-2,-5.6,11);for(const c of[-1.1,1.1])for(const l of[-6.9,-5.5])k(i,"#946f54",c,1.05,l,.12,.14,2,8);k(i,"#547b72",0,2.29,-6.2,.55,2,.9,6),k(i,"#74978a",0,2.99,-6.2,.05,.99,.62,6),Ki(i,-5.6,6.3,1.05,!1)}else if(t==="dragonforge"){k(i,"#685e59",0,1.06,-6.5,1.28,1.72,2.12,10),k(i,"#a37b58",0,2.2,-6.5,1.37,1.35,.25,10),k(i,"#db8549",0,2.35,-6.5,1.08,1.08,.08,16);for(const c of[-1,1])Rt(i,"#716559",[c*1.35,.2,-6.5],[c*1.7,2.65,-6.5],.44),Rt(i,"#a48a69",[c*1.7,2.65,-6.5],[c*.94,3.28,-6.5],.3);I(i,"#4b4541",0,.75,-5.14,1,.98,.15),I(i,"#df8b4e",0,.55,-5.02,.73,.46,.09);for(const c of[-4,-2,0])De(i,"#736b61",c,.47,6.6,.94,.74,.76);gn(i,5.8,-6.1,"#9f8d7a","#646965")}if(t==="harvest"){k(i,"#c8b698",-1,1.5,-6.4,.91,1.37,3,12),k(i,"#8b6651",-1,3.45,-6.4,0,1.47,1.04,8),I(i,"#695b47",-1,.66,-5.19,.63,1.28,.12),gn(i,4.6,-6.6,"#c6b991","#927657");for(const[c,l]of[[-3,6.4],[1,6.7],[6,-6.1]]){I(i,"#967f56",c,.09,l,2.75,.16,1.35);for(let h=0;h<18;h++){const u=c+(h%6-2.5)*.43,f=l+(Math.floor(h/6)-1)*.39;k(i,"#aa9656",u,.38,f,.035,.05,.58,5),J(i,"#d7b865",u,.68,f,.1,.23,.1)}}}else if(t==="observatory"){k(i,"#817c87",.2,.29,-6.25,1.92,2.24,.58,12),k(i,"#b4a6a0",.2,.81,-6.25,1.48,1.7,.49,12),k(i,"#7a747b",.2,1.24,-6.25,.51,.83,.8,8);for(const[c,l]of[[-4,6.3],[4,6.4],[6,-6.1]])k(i,"#888593",c,.24,l,.65,.89,.48,6),k(i,"#aba2ab",c,1.1,l,.18,.46,1.4,5),J(i,"#b8cdd4",c,1.92,l,.24,.35,.24);gn(i,-4.4,-6.8,"#b0a7a4","#66717e")}else if(t==="spore"){for(const[c,l,h]of[[0,-6.2,3.6],[1.7,-6,2.2],[-1.7,-6.7,1.3],[-4,6.8,2.7],[-2.4,7,1.6],[8,-4.9,2.1]]){const u=h*.49;k(i,"#d5c8a3",c,h*.42,l,.15*h,.12*h,h*.84,9),J(i,"#e2c99d",c,h*.83,l,u,.19*h,u),J(i,"#ac5c50",c,h*.94,l,u*1.04,.29*h,u*1.04);for(let f=0;f<5;f++){const d=f*1.256;J(i,"#e9cc92",c+u*.64*Math.cos(d),h*1.15,l+u*.64*Math.sin(d),u*.115,.055,u*.115)}}ei(i,-2.8,6.2,9),Ki(i,6.1,-6.5,.83,!1)}else if(t==="bell"){gn(i,2.75,-6.6,"#b9bbb4","#718089");for(const c of[-1.05,1.05])for(const l of[-7.36,-5.68])I(i,"#9faaa7",c,1.74,l,.48,3.48,.48),I(i,"#d9dfd4",c,3.4,l,.64,.22,.64);I(i,"#806c57",0,3.54,-6.52,2.77,.32,2.24),k(i,"#677783",0,4.17,-6.52,0,2.18,1.36,4).rotation.y=Math.PI/4;for(let c=0;c<6;c++){const l=-4+c*1.43,h=6.75+.3*Math.sin(c);Is(i,l,h,.88+.31*(c%2),c*.22),De(i,"#d8dfd7",l+.48,.15,h,.56,.29,.48)}}else if(t==="aerie"){ei(i,-2.4,-6.2,12),ei(i,-2.4,-7.23,12),gn(i,3.9,-6.17,"#c5b394","#568183");for(const[c,l]of[[-5.5,6.4],[-3.7,6.7],[4,6.8]]){I(i,"#ac865a",c,.46,l,1.05,.91,.85);for(const h of[-.35,.35])I(i,"#71634e",c+h,.49,l,.09,.96,.9)}}if(t==="amber"){for(const c of[-4.8,-3.2])for(const l of[6.2,7.2])Rt(i,"#6e5342",[c,0,l],[c*.94,3.25,l],.22);for(const c of[6.2,7.2])Rt(i,"#ac855c",[-4.8,.45,c],[-3.15,2.9,c],.17),Rt(i,"#ac855c",[-3.2,.45,c],[-4.65,2.9,c],.17);I(i,"#675c4d",-3.8,3.15,6.7,2.5,.32,1.65),k(i,"#8d7354",-3.8,3.61,6.68,.57,.57,.42,16).rotation.x=Math.PI/2,Rt(i,"#514f45",[-3.5,3.9,6.7],[.8,1.05,6.7],.055),gn(i,2,-7,"#bba181","#897255");for(let c=0;c<8;c++)De(i,c%2?"#90755a":"#a78965",-6+c*.8,.38,-6.6,.82,.48+c%3*.2,.76)}else if(t==="marsh"){ei(i,-5.4,5.9,14),gn(i,-.4,6.5,"#b2a382","#687a66"),Ki(i,-7.9,-4.9,1.27,!1),Ki(i,5.5,-6.3,.88,!1);for(const[c,l]of[[-7.8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]])for(let h=0;h<4;h++)k(i,"#8ea777",c+Math.cos(h*2.1)*.8,.071,l+Math.sin(h*2.1)*.48,.23,.22,.03,9)}else if(t==="salt"||t==="tide"){const c=t==="salt"?-2.9:2.4,l=t==="salt"?-6.6:6.5,h=k(i,"#6e9e9a",c,.027,l,2.8,2.8,.045,32);h.scale.z=.59;for(let _=0;_<5;_++)I(i,"#a6c3b7",c-1.7+_*.8,.056,l+.7*Math.sin(_*2),.53,.012,.075);ei(i,c-2.4,l+1.13,12);const u=new It;u.position.set(c,0,l),i.add(u);const f=k(u,"#87694e",0,.29,0,.83,.55,.43,10);f.scale.x=2,f.scale.z=.63,k(u,"#72583f",0,1.63,0,.055,.085,2.8,7);const d=new gs;d.moveTo(.08,2.88),d.lineTo(1.37,.85),d.quadraticCurveTo(.69,.74,.08,.85);const g=new Xs(d,{depth:.05,bevelEnabled:!1});u.add(new Qt(g,new Ge({color:t==="salt"?"#e2c797":"#b77759"}))),gn(i,t==="salt"?2:-4,-6.3,"#d0c3a7",t==="salt"?"#70908b":"#827969")}else if(t==="kiln"){gn(i,-3,-6.3,"#bf9679","#925d48");for(let c=0;c<3;c++)for(let l=0;l<6-c;l++)I(i,l%2?"#c88661":"#af7053",-4+l*.54+c*.22,.15+.25*c,-4.9,.5,.23,.35);for(let c=0;c<7;c++){const l=2.2+c*.56,h=6.5;k(i,"#c89166",l,.4,h,.25,.32,.59,12),k(i,"#9b654d",l,.76,h,.2,.14,.16,12)}}else if(t==="orchid"){Ki(i,-5.4,-6.3,1.24,!0),Ki(i,4.4,6.4,1.08,!0);const c=1,l=-6.4;k(i,"#aaa594",c,.18,l,1.62,1.8,.36,8);for(const h of[-.9,.9])for(const u of[-.77,.77])k(i,"#926e59",c+h,1.18,l+u,.11,.14,2,8);k(i,"#637b75",c,2.44,l,.52,1.9,.85,6),k(i,"#89a09a",c,3.09,l,.05,.92,.58,6),J(i,"#cfb87e",c,3.47,l,.14,.22,.14)}else if(t==="crown")for(let c=0;c<7;c++)Is(i,-6+c*1.15,-6.8+.33*Math.cos(c),.79+.17*(c%3),c*.17)}function kg(i){if(!gc[i]||i==="crown")return;const t=new It;if(i==="indigo"){t.position.set(-1.3,2.54,6.4);for(let n=0;n<5;n++){const s=I(t,n%2?"#739599":"#496e87",-2+n,0,0,.76,1.29,.07);s.geometry=s.geometry.clone().translate(0,-.5,0)}return{model:t,update(n){t.children.forEach((s,r)=>s.rotation.x=.16*Math.sin(n*1.6+r*.8))}}}if(i==="fossil"){for(let n=0;n<3;n++){const s=new It;t.add(s);for(const r of[-1,1])Rt(s,"#736354",[0,0,0],[r*.51,.14,-.13],.095)}return{model:t,update(n){t.children.forEach((s,r)=>{const o=n*.33+r*2.1;s.position.set(1+2.3*Math.cos(o),3.15+.26*Math.sin(2*o),-6+.92*Math.sin(o)),s.rotation.y=-o})}}}if(i==="lotus")return t.position.set(-2.7,.13,6.5),k(t,"#997653",0,.13,0,.67,.5,.3,10).scale.set(1.75,1,.52),Rt(t,"#866b4c",[-.5,.4,-.5],[.65,.48,.5],.08),{model:t,update(s){t.rotation.y=.3+.1*Math.sin(s*.4),t.rotation.z=.035*Math.sin(s)}};if(i==="dragonforge"){for(let n=0;n<15;n++)J(t,n%2?"#e3ab68":"#e08a51",0,0,0,.08,.1,.08);return{model:t,update(n){t.children.forEach((s,r)=>{const o=(n*.33+r/15)%1,a=r*2.4+o;s.position.set(Math.cos(a)*(.64+o*.45),2.38+o*2.4,-6.5+Math.sin(a)*.63),s.scale.setScalar(.1*Math.sin(o*Math.PI))})}}}if(i==="harvest"){t.position.set(-1,2.7,-5.36);for(let n=0;n<4;n++){const s=new It;t.add(s),s.rotation.z=n*Math.PI/2,I(s,"#795a40",0,.95,0,.1,1.98,.13),I(s,"#e3d6aa",.23,1.31,.015,.42,1.26,.07);for(let r=0;r<3;r++)I(s,"#af9168",.23,.86+r*.4,.07,.47,.045,.04)}return{model:t,update(n){t.rotation.z=n*.38}}}if(i==="observatory"){t.position.set(.2,2.67,-6.25);for(let n=0;n<3;n++){const s=new Qt(new Hs(1.18+n*.11,.065,6,40),new Ge({color:n===1?"#718d88":"#ba985e"}));s.rotation.set(n*.72,.35+n*.8,.4),t.add(s)}return J(t,"#95b9c7",0,0,0,.45,.45,.45),{model:t,update(n){t.rotation.y=n*.23}}}if(i==="bell")return t.position.set(0,3.35,-6.52),k(t,"#8d7955",0,-.61,0,.32,.57,.95,16),k(t,"#c2a36b",0,-1.11,0,.56,.76,.19,16),J(t,"#695d48",0,-1.31,0,.15,.19,.15),{model:t,update(n){t.rotation.z=.31*Math.sin(n*1.8)}};if(i==="aerie"){const n=J(t,"#c6875e",0,2.95,0,1.28,1.55,1.28);n.rotation.y=.4,k(t,"#e3c18b",0,2.8,0,1.27,1.23,.32,24),I(t,"#937654",0,.77,0,.91,.59,.76);for(const s of[-.4,.4])for(const r of[-.31,.31])Rt(t,"#816e52",[s,1,r],[2*s,2.12,2*r],.045);return{model:t,update(s){t.position.set(-.56,1+.19*Math.sin(s),-6.6),t.rotation.z=.045*Math.sin(.8*s)}}}if(i==="spore"){for(let n=0;n<12;n++)J(t,"#ead297",0,0,0,.06,.085,.06);return{model:t,update(n){t.children.forEach((s,r)=>{const o=(n*.17+r/12)%1;s.position.set(Math.sin(r*2.4+n*.5)*1.7,1+2.7*o,-6.1+Math.cos(r*2.4+n*.4)),s.scale.setScalar(.06*Math.sin(o*Math.PI))})}}}if(i==="amber")return k(t,"#846345",0,0,0,.32,.23,.43,9),k(t,"#5f6258",0,.13,0,.34,.34,.08,9),Rt(t,"#74634f",[-.23,.22,0],[0,.66,0],.045),Rt(t,"#74634f",[.23,.22,0],[0,.66,0],.045),{model:t,update(n){t.position.set(-3.77,1.12+.63*Math.sin(n*.6),6.72)}};const e=i==="salt"?3:10;for(let n=0;n<e;n++){const s=new It;if(t.add(s),i==="salt")for(const r of[-1,1])Rt(s,"#f2ead7",[0,0,0],[r*.36,.14,-.08],.085);else if(i==="tide")I(s,"#cfdfc5",0,0,0,.48,.014,.05);else{const r=i==="marsh"?"#f7d974":i==="kiln"?"#ad9986":"#dbc0d2",o=i==="kiln"?.21:i==="marsh"?.062:.09;J(s,r,0,0,0,o,o*(i==="orchid"?.35:1),o)}}return{model:t,update(n){t.children.forEach((s,r)=>{const o=n*.65+r*2.4,a=(n*.19+r*.113)%1;i==="salt"?(s.position.set(-2.7+2.5*Math.cos(o),3+.25*Math.sin(2*o),-6.4+1.1*Math.sin(o)),s.rotation.y=-o,s.rotation.z=.12*Math.sin(o*4)):i==="marsh"?(s.position.set(-6+.8*r+.38*Math.sin(o),.65+.29*Math.cos(o*1.3),6.2+.63*Math.cos(o)),s.scale.setScalar(.7+.3*Math.sin(o*1.7))):i==="kiln"?(s.position.set(1+a*.8,2.4+a*2.1,-6+.15*Math.sin(o)),s.scale.setScalar(Math.sin(a*Math.PI)*(1+a))):i==="orchid"?(s.position.set(-5.4+1.6*Math.sin(r*3)+a,2.8*(1-a),-6.3+.8*Math.cos(o)),s.rotation.z=o,s.scale.setScalar(Math.sin(a*Math.PI))):(s.position.set(2.4+1.9*Math.sin(r*2.8),.067,5.5+a*1.9),s.scale.x=Math.sin(a*Math.PI))})}}}const Se=Lt.id,yi=Og(Se),br=yi?yi.slice(0,3):Se==="mill"?["#a49c5c","#cda65f","#e4c383"]:Se==="stones"?["#8e8686","#c7b6a1","#d8cbbb"]:Se==="beacon"?["#8c9290","#b7aea2","#c9bfb2"]:["#9da06a","#d4b983","#e4c996"],Hg=yi?[yi[0],yi[4],yi[0],yi[3]]:Se==="beacon"?["#626e7f","#788392","#556472","#89949d"]:Se==="stones"?["#948982","#a99b90","#998d88","#b9ab9d"]:["#a08b67","#877961","#b19b72","#998964"],ka=Se==="beacon"?2.9:Se==="mill"?.96:1.48;function iu(i=Se==="outpost"?13.4:15,t=Se==="outpost"?0:Lt.seed%360*Math.PI/180){return Array.from({length:72},(e,n)=>{const s=n*Math.PI/36,r=Math.cos(s),o=Math.sin(s),a=i/(r**8+o**8)**(1/8),c=.32*Math.sin(9*s+.4+t)+.18*Math.cos(17*s-t);return Yt(r*(a+c),o*(a+c))})}function ql(i,t,e,n,s=0){const r=new It;i.add(r),r.position.set(t,0,e),r.rotation.y=s,r.scale.setScalar(n);for(const o of[-1,1]){I(r,"#a89b94",o*1.04,.13,0,.76,.26,.91);for(let a=0;a<3;a++)I(r,a%2?"#d4cbb5":"#c4bead",o*1.04,.48+a*.5,0,.51,.49,.68);I(r,"#d8cdb2",o*1.04,1.7,0,.72,.18,.83)}for(let o=0;o<9;o++){const a=Math.PI*(o+.5)/9,c=I(r,o===4?"#dfcba1":"#cbc2b3",1.07*Math.cos(a),1.75+1.07*Math.sin(a),0,.48,.46,.71);c.rotation.z=a-Math.PI/2}}function Vg(i,t,e,n,s){const r=new It;i.add(r),r.position.set(t,0,e),r.rotation.y=t*.6;const o=7,a=[],c=[],l=(h,u)=>{const f=2*Math.PI*u/o,d=[1,.67,.39,0][h],g=n*d*(1+.14*Math.cos(3*f+t));return[Math.cos(f)*g+h*n*.065,h===0?-.08:h===1?s*.34:h===2?s*(.56+.12*Math.sin(3*f)):s,Math.sin(f)*g*.73]};for(let h=0;h<3;h++)for(let u=0;u<o;u++){const f=l(h,u),d=l(h,u+1),g=l(h+1,u+1),_=l(h+1,u),m=new jt(h===2?["#edf2ea","#e1e9e8","#d6e2e1"][u%3]:["#76818a","#889198","#74828d","#99a4aa"][u%4]);for(const p of[f,_,g,f,g,d])a.push(...p),c.push(m.r,m.g,m.b)}for(let h=0;h<a.length;h+=18){const u=new me;u.setAttribute("position",new Kt(a.slice(h,h+18),3)),u.computeVertexNormals(),r.add(new Qt(u,new Ge({color:new jt(c[h],c[h+1],c[h+2])})))}}function Gg(i,t,e,n){k(i,"#866542",t,.48*n,e,.09*n,.16*n,1.04*n,6);for(const[s,r,o,a]of[[0,1.25,0,.85],[-.35,1.13,.13,.55],[.23,1.53,-.1,.6]])J(i,a>.7?"#9eb354":"#b4bd59",t+s*n,r*n,e+o*n,a*n,a*n*.83,a*n*.9);for(let s=0;s<4;s++){const r=s*1.58;J(i,"#c77443",t+Math.sin(r)*.56*n,1.12*n,e+Math.cos(r)*.55*n,.12*n,.13*n,.12*n)}}function Wg(i,t,e,n,s){I(i,"#92774a",t,.025,e,n,.05,s);const r=Math.max(2,Math.floor(n/.36));for(let o=0;o<r;o++){const a=t-n/2+(o+.5)*n/r;I(i,"#c39847",a,.096,e,.19,.14,s*.96);for(let c=0;c<Math.floor(s/.34);c++){const l=e-s*.46+c*.34,h=J(i,(o+c)%3?"#dfb757":"#edcc78",a,.24,l,.13,.24,.18);h.rotation.z=.17}}}function Yl(i,t,e,n){const s=new It;s.position.set(t,0,e),s.scale.setScalar(n),i.add(s),I(s,"#e3c998",0,.76,0,1.9,1.52,1.48);for(const r of[-1,1]){const o=I(s,"#b16440",0,1.78,r*.45,2.36,.17,1.18);o.rotation.x=r*.55,I(s,"#89623f",r*.83,.74,.77,.15,1.5,.14)}I(s,"#755838",0,.52,.76,.64,1.05,.08),Rt(s,"#b79c69",[-.27,.12,.82],[.27,.92,.82],.09),I(s,"#887a68",.58,2.15,-.25,.25,.74,.29)}function Xg(i){if(Bg(i,Se,Lt.seed),Se==="salt"){for(const[t,e]of[[-5,6.4],[4,-5.6],[5,6.3]]){I(i,"#998a68",t,.12,e,2.8,.23,1.5);for(const n of[-.85,0,.82])k(i,"#eee6ce",t+n,.62,e,0,.65,.94,5)}for(let t=0;t<7;t++)I(i,"#957957",-3+t*.45,.2,-7,.41,.32,1.45)}else if(Se==="kiln")for(const[t,e]of[[-4,6.5],[1,-6],[6,-5.8]])k(i,"#9f674e",t,.75,e,.86,1.15,1.5,12),k(i,"#b37c57",t,1.72,e,.42,.86,.48,12),k(i,"#865843",t,2.15,e,.42,.44,.46,10),I(i,"#493f36",t,.45,e+.97,.68,.8,.1),I(i,"#e0954a",t,.29,e+1.04,.46,.34,.05);else if(Se==="orchid")for(const[t,e]of[[-7,6],[-2,-6.6],[7,3]]){for(const n of[-1,1])I(i,"#957956",t+n,1,e,.18,2,.22);I(i,"#ac916a",t,2,e,2.5,.18,.52);for(let n=0;n<7;n++)J(i,"#6e8d65",t-1+n*.34,2.12,e,.32,.19,.42),J(i,n%2?"#a58daa":"#b8a0c0",t-1+n*.34,1.86,e+.2,.18,.27+n%3*.12,.18)}else if(Se==="tide")for(const[t,e]of[[0,-6.1]])k(i,"#e1d2ad",t,1.4,e,.64,1.04,2.8,10),k(i,"#a55e4e",t,1.45,e,.84,.91,.45,10),k(i,"#575b53",t,2.84,e,.83,.82,.22,10),k(i,"#ebc474",t,3.25,e,.49,.49,.68,8),k(i,"#885e51",t,3.79,e,0,.76,.48,8);else if(Se==="crown")for(const[t,e]of[[-4,6.8],[1,-6.6],[5,6.2]]){I(i,"#a9a28a",t,1,e,3.2,2,.68);for(const n of[-1.65,1.65])k(i,"#969480",t+n,1.18,e,.58,.72,2.36,8),k(i,"#626f76",t+n,2.8,e,0,.83,1.03,8);for(let n=-1;n<=1;n++)I(i,"#bbb296",t+n,2.18,e,.46,.4,.7)}else if(Se==="amber"){for(const[t,e]of[[-8,-5.6],[-3,-7],[1,-6.5],[5,-5.6],[-8,5.6]])for(let n=0;n<4;n++){const s=.7+n%3*.47,r=k(i,n%2?"#d69745":"#f0b954",t+n*.38,s*.5,e+Math.sin(n),.14,.35,s,5);r.rotation.z=(n-1)*.13}for(const t of[6.45,7.05])I(i,"#675d50",0,.17,t,8,.12,.09);for(let t=-4;t<=4;t+=.6)I(i,"#947957",t,.08,6.75,.19,.12,1);I(i,"#77614b",1,.62,6.75,1.45,.7,.87);for(const t of[.5,1.5])for(const e of[6.39,7.11])k(i,"#463f39",t,.27,e,.21,.21,.14,8).rotation.x=Math.PI/2}else if(Se==="marsh")for(const[t,e]of[[-8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]]){const n=k(i,"#588f89",t,.025,e,1.5,1.55,.05,24);n.scale.z=.63;for(let s=0;s<8;s++){const r=s*2.4,o=t+1.35*Math.cos(r),a=e+.8*Math.sin(r);k(i,"#677f4b",o,.38,a,.035,.055,.76,5),J(i,"#92674c",o,.79,a,.075,.18,.075)}I(i,"#75654c",t+1.4,.76,e,.11,1.52,.11),I(i,"#e7c878",t+1.4,1.5,e,.28,.38,.28),k(i,"#455e56",t+1.4,1.77,e,0,.32,.21,4)}else if(Se==="mill"){for(const[t,e,n,s]of[[-4.5,-4.7,4.3,1.9],[-1,-5.7,2,1.5],[3.8,6.1,3.4,1.7],[.4,6.8,1.9,1.2],[5.3,2.5,1.55,2]])Wg(i,t,e,n,s);for(const[t,e,n]of[[-6,-5.8,.9],[-3,-6.7,.89],[-.4,-7,.86],[6.9,4.6,1],[8.6,4.5,.9],[-10.9,3.6,1],[-11.5,1.5,.86],[1.5,7.3,.85]])Gg(i,t,e,n);Yl(i,12.3,-6.4,1.18),Yl(i,-2.8,-5.95,.88),k(i,"#c3ac75",13.2,1.05,-4.7,.66,.72,2.1,10),k(i,"#a16d49",13.2,2.38,-4.7,0,.85,.65,10);for(const t of[10.8,11.45,12.1])I(i,"#ad8858",t,.29,-6.1,.55,.58,.58)}else if(Se==="stones"){for(const t of[-5.7,-3.38,-1.06])ql(i,t,-7.05,1.08);ql(i,-11.9,-1,.94,-1.22);for(const[t,e,n]of[[-9,3.3,1.9],[-9,5.2,2.5],[-6.7,5.2,1.3],[-4.4,5.2,.75],[4.7,6.2,1.8],[6.5,6.2,1.2],[7.35,6.2,.54],[8.8,-5.7,2.3]]){I(i,"#a99c94",t,.16,e,.88,.32,.88),k(i,"#c4beb5",t,n/2+.27,e,.29,.4,n,8),I(i,"#ded1b5",t,n+.34,e,.83,.19,.83);const s=Math.ceil(n*6);for(let r=0;r<s;r++){const o=r/s,a=t+o*3,c=.39-o*.1,l=J(i,r%3?"#627849":"#87955b",t+Math.cos(a)*c,.32+o*n,e+Math.sin(a)*c,.2,.14,.16);l.rotation.z=Math.sin(r)*.6}J(i,"#87935f",t+.24,.08,e+.41,.52,.1,.27)}for(let t=0;t<3;t++)I(i,t%2?"#b6aba4":"#cac2b0",-6.4,.08+t*.13,5.95+t*.28,5.5-t*.38,.16,.71);for(const[t,e]of[[-9.8,-4.7],[8.4,4.2],[4,6.7],[-7.5,6.3]])k(i,"#747057",t,.38,e,.14,.18,.75,5),J(i,"#627963",t,1.3,e,.46,1.25,.47)}else if(Se==="beacon"){for(const[t,e,n,s]of[[-9.9,-4.2,2.25,3.8],[-8.1,-5.7,2.65,5],[-5.9,-6.9,2.15,3.7],[-2.9,-6.9,1.7,4.1],[.1,-7.1,1.6,2.9],[2.9,-6.9,1.8,3.1],[-10,3.1,2,2.8],[-8.4,4.9,1.6,2.1],[6,5.1,1.75,1.6],[8,4.5,1.45,1.35]])Vg(i,t,e,n,s);for(const[t,e]of[[-12,-2.2],[-12,.3],[10.2,-6.1],[13.3,-1.6]])k(i,"#626c76",t,.6,e,.6,.79,1.2,6),k(i,"#82858a",t,1.29,e,.8,.65,.26,6),J(i,"#e18a44",t,1.75,e,.35,.6,.35),J(i,"#ffca68",t+.07,1.66,e+.13,.2,.34,.18);for(const[t,e]of[[10,-4.8],[11,-4.8],[12,-4.8],[12.35,-3.7],[12.55,-2.6]])I(i,"#686d75",t,.56,e,1.05,1.12,.62),I(i,"#b9c6cb",t,1.18,e,1.13,.15,.7);for(const[t,e,n]of[[-8.1,2.8,.82],[-7.8,3.4,.62],[1.5,-6.5,.8],[2.3,-6.2,.6],[5.8,4,.95],[6.5,3.9,.7]])for(let s=0;s<4;s++){const r=s*2.4,o=t+Math.cos(r)*.27*n,a=e+Math.sin(r)*.27*n,c=(.24+.045*s)*n;J(i,s%2?"#566e65":"#647d73",o,c*.54,a,.37*n,c,.32*n),J(i,"#d8e3df",o-.04*n,c*1.21,a,.26*n,c*.4,.23*n)}}}function qg(i){for(let t=.46;t<lh;t+=.88){const e=Ae(t),n=Ae(t+.15),s=Math.atan2(n.x-e.x,n.z-e.z);for(const r of[-1,1]){const o=I(i,Math.floor(t)%3?"#c7bcb1":"#d5cabb",e.x+r*.31*Math.cos(s),.069,e.z-r*.31*Math.sin(s),.58,.035,.76);o.rotation.y=s}}}const ge="#846044",nn="#57473b",On="#ad9f80",wi=["#415b61","#536d72","#5c787b"],Pi="#964c3b";function Ti(i,t,e,n,s,r){const o=Math.max(.12,(t-e)*.45);function a(c,l,h){const u=t*.5*(1-h)+o*h,f=e*.5*(1-h)+.045*h,d=[-u,l*u,u,-l*u][c],g=[l*f,f,-l*f,-f][c],_=.21*Math.pow(Math.abs(l),4)*(1-h)**2;return[d,n+s*(.48*h+.52*h*h)+_,g]}for(let c=0;c<4;c++)for(let l=0;l<4;l++){const h=[];for(let f=0;f<8;f++){const d=f/4-1,g=d+.25,_=l/4,m=_+.25,p=a(c,d,_),v=a(c,g,_),x=a(c,g,m),M=a(c,d,m);h.push(...p,...v,...x,...p,...x,...M),l===0&&Rt(i,r[0],p,v,.105)}const u=new me;u.setAttribute("position",new Kt(h,3)),u.computeVertexNormals(),i.add(new Qt(u,new Ge({color:r[l%r.length],side:Ue}))),Rt(i,r[0],a(c,-1,l/4),a(c,-1,(l+1)/4),.085)}I(i,r[0],0,n+s+.04,0,o*2+.16,.13,.14);for(const c of[-1,1])Rt(i,r[0],[c*o,n+s,0],[c*(o+.13),n+s+.21,0],.11)}function Yg(i,t,e,n){Rt(i,nn,[t,e+.44,n],[t,e+.18,n],.035),J(i,"#ba5040",t,e,n,.2,.24,.18);for(const s of[-1,1])k(i,"#c4a063",t,e+s*.19,n,.12,.12,.055);I(i,"#ce9550",t,e-.3,n,.045,.16,.045)}function ni(i,t,e,n,s=!1){const r=new It;r.position.set(i,0,t);const o=s?2.85:2.1;I(r,On,0,.2,0,e+.15,.4,o+.12),I(r,s?"#e0ccb0":"#dac3a6",0,n/2+.2,0,e,n,o);for(const a of[-1,1]){for(const l of[-1,1])I(r,Pi,a*(e/2-.06),n/2+.2,l*o/2,.16,n,.15);const c=a*e*.31;I(r,nn,c,n*.56,o*.5+.03,.65,.65,.09);for(const l of[-.16,.16])I(r,"#d2a871",c+l,n*.56,o*.5+.09,.055,.58,.05);I(r,ge,c,n*.55,o*.5+.1,.67,.07,.06)}if(I(r,nn,0,.72,o/2+.04,.77,1.28,.12),I(r,"#bc9a70",0,.19,o/2+.23,1.13,.18,.55),s){I(r,ge,0,1.7,0,e+.15,.18,o+.15),I(r,ge,0,1.8,o*.5+.3,e+.32,.16,.79);for(let a=0;a<=8;a++)I(r,ge,(a/8-.5)*e,2.09,o/2+.62,.08,.55,.08);I(r,"#ad7851",0,2.35,o/2+.62,e+.18,.1,.12);for(const a of[-1.35,0,1.35])I(r,ge,a,2.7,o/2,.14,1.7,.15);I(r,"#8f5c37",0,2.98,o/2+.12,1.55,.52,.16);for(const a of[-e*.43,e*.43])Yg(r,a,2.77,o*.5+.49)}for(const a of[-e*.4,0,e*.4])I(r,Pi,a,n+.04,o*.5,.28,.16,.3),I(r,"#9a7150",a,n+.16,o*.5,.49,.11,.46);Ti(r,e+.9,o+1.12,n+.26,s?1.18:.87,wi),I(r,"#a06c48",0,n+.21,o*.5+.29,e+.5,.14,.18);for(let a=-Math.floor(e/.75);a<=Math.floor(e/.75);a++){const c=a*.3;Rt(r,"#526d70",[c,n+.36,o*.5+.48],[c*.56,n+.79,o*.28],.035)}return r}function jg(i){const t=new It,e="#4b6266",n="#bc965c";t.position.set(i*1.64,.13,1.48),t.rotation.y=-i*.16;for(const r of[-1,1])J(t,nn,r*.095,.19,.035,.094,.18,.12),J(t,e,r*.19,.79,0,.1,.14,.13);k(t,Pi,0,.45,0,.18,.24,.3,10);for(let r=0;r<3;r++)k(t,r===0?nn:e,0,.57+r*.094,0,.21+r*.009,.23+r*.009,.12,10);I(t,n,0,.56,.21,.095,.07,.04),J(t,"#d3a17b",0,.99,.026,.16,.18,.15),k(t,e,0,1.12,0,.08,.195,.16,12),k(t,n,0,1.047,0,.193,.196,.035,12),J(t,"#a54336",0,1.26,-.045,.067,.13,.094);const s=i*.28;return Rt(t,ge,[s,.16,.12],[s,1.66,.12],.05),k(t,Pi,s,1.61,.12,.042,.078,.16,8),k(t,"#bdccca",s,1.79,.12,0,.073,.25,4),Rt(t,e,[i*.18,.78,0],[s,.67,.12],.105),J(t,"#d3a17b",s,.67,.12,.063,.063,.06),J(t,nn,-i*.2,.63,.03,.074,.12,.076),t}function _c(i,t=!0){const e=new gs;e.moveTo(-2.85,0),e.lineTo(-1.17,0),e.lineTo(-1.17,1.08),e.absarc(0,1.08,1.17,Math.PI,0,!0),e.lineTo(1.17,0),e.lineTo(2.85,0),e.lineTo(2.66,2.85),e.lineTo(-2.66,2.85),e.closePath();const n=new Qt(new Xs(e,{depth:2.05,bevelEnabled:!1,curveSegments:16}),new Ge({color:"#968c79"}));n.position.z=-1.05,i.add(n);for(let s=0;s<11;s++){const r=(s+.5)*Math.PI/11,o=I(i,s%2?"#c2b49b":"#b7a88f",1.31*Math.cos(r),1.08+1.31*Math.sin(r),1.035,.3,.38,.14);o.rotation.z=r}for(const s of[-1,1]){t&&i.add(jg(s));for(let o=0;o<3;o++)I(i,"#bcaf98",s*1.3,.19+o*.36,1.035,.28,.34,.14);const r=new It;r.position.set(s*1.16,.14,.26),r.rotation.y=-s*.8,i.add(r),I(r,"#823e31",-s*.54,.84,0,1.08,1.7,.16);for(const o of[.4,1.22]){I(r,nn,-s*.54,o,.09,1.06,.085,.05);for(const a of[.23,.55,.86])J(r,"#d1a35d",-s*a,o,.13,.044,.044,.025)}}I(i,"#c0b197",0,2.87,0,5.68,.22,2.37),I(i,"#a76a50",0,3.44,0,3.55,1.03,1.36);for(const s of[-.71,.71]){for(const r of[-1.65,-.57,.57,1.65])I(i,Pi,r,3.46,s,.15,1.04,.16);for(const r of[-1.12,0,1.12]){I(i,nn,r,3.48,s,.61,.49,.12);for(const o of[-.17,0,.17])I(i,"#bc925f",r+o,3.48,s*1.12,.047,.45,.04)}}I(i,ge,0,3.95,0,4.03,.18,1.65),Ti(i,4.83,2.35,4.05,1.03,wi)}const Ha=23,Ve=i=>-12.7+1.65*Math.sin((i-2)*.115),Qe=i=>1.76+.95*Math.exp(-((i+15)**2)/18),Va=[-4.7,15.1];function Ga(i,t){const e=(i-Ve(t))/(Qe(t)+.68);return Math.max(0,1-e*e)*1.46}function Kg(i){const t=[];for(let n=-20;n<21;n+=.5){const s=n+.5,r=Ve(n)-Qe(n),o=Ve(n)+Qe(n),a=Ve(s)-Qe(s),c=Ve(s)+Qe(s);t.push(r,.18,n,a,.18,s,o,.18,n,o,.18,n,a,.18,s,c,.18,s),Rt(i,On,[r,.21,n],[a,.21,s],.18),Rt(i,On,[o,.21,n],[c,.21,s],.18),Number.isInteger(n)&&I(i,"#9fc5ae",Ve(n)+Math.sin(n*17),.19,n,.14,.014,.47)}const e=new me;e.setAttribute("position",new Kt(t,3)),e.computeVertexNormals(),i.add(new Qt(e,new Ge({color:"#64b2bc"})));for(const n of Va){const s=Ve(n),r=Qe(n)+.68,o=r/8;for(let a=0;a<16;a++){const c=s-r+a*o,l=c+o,h=.19+Ga(c,n),u=.19+Ga(l,n),f=I(i,a%3?"#cfbda0":"#bdac91",(c+l)/2,(h+u)/2,n,Math.hypot(o,u-h)+.014,.22,1.95);f.rotation.z=Math.atan2(u-h,o);for(const d of[-.89,.89])Rt(i,"#b9aa8c",[c,h+.52,n+d],[l,u+.52,n+d],.115),(a%2===0||a===15)&&I(i,On,c,h+.26,n+d,.12,.57,.13),Rt(i,"#a49880",[c,h-.16,n+d],[l,u-.16,n+d],.25)}}for(const n of[-10,6.5,11.4]){const s=Ve(n)+Qe(n)-.27;for(let r=0;r<9;r++)I(i,"#aa8057",s,.35,n+r*.23,.97,.14,.22);for(const r of[0,1.84])k(i,nn,s-.46,.4,n+r,.09,.09,.7)}}function jl(i){const t=new It,e=[[-1.4,.035,.29],[-1.12,.31,.15],[-.64,.43,.09],[.58,.43,.09],[1.07,.31,.16],[1.43,.026,.34]],n=[],s=[];for(let o=1;o<e.length;o++){const[a,c,l]=e[o-1],[h,u,f]=e[o];n.push(a,l,-c,a,l,c,h,f,u,a,l,-c,h,f,u,h,f,-u);for(const d of[-1,1]){const g=[a,l,d*c],_=[h,f,d*u],m=[h,f-.25,d*u*.59],p=[a,l-.25,d*c*.59];s.push(...g,..._,...m,...g,...m,...p),Rt(t,"#80583e",g,_,.075)}}for(const[o,a]of[[n,"#ba946a"],[s,"#704e39"]]){const c=new me;c.setAttribute("position",new Kt(o,3)),c.computeVertexNormals(),t.add(new Qt(c,new Ge({color:a,side:Ue})))}if(i){const o=new Qt(new Yr(.39,.39,1.15,14,1,!0,0,Math.PI),new Ge({color:"#c6a875",side:Ue}));o.position.y=.42,o.rotation.set(0,0,Math.PI/2),t.add(o);for(const a of[-.55,.55])for(const c of[-.35,.35])I(t,ge,a,.28,c,.058,.42,.058)}else for(const o of[-.46,.04,.52])J(t,"#b99b6a",o,.24,.03,.28,.18,.25);const r=su("#547978",!0,0);return r.scale.setScalar(.68),r.position.set(-.89,.16,0),r.rotation.y=Math.PI/2,t.add(r),Rt(t,ge,[-.88,.53,.15],[-1.33,.08,.56],.043),Ee(t)}function Zg(i){const t=Ha,e="#bbab99",n="#9a9286";function s(r,o,a){const c=a-o,l=(o+a)/2;I(r,"#a39787",l,.28,0,c,.5,.86),I(r,e,l,.92,0,c,1.03,.72),I(r,n,l,1.48,0,c,.14,.82);const h=Math.ceil(c/.88);for(let u=0;u<h;u++)I(r,"#c4b5a0",o+(u+.5)*c/h,1.67,.23,.49,.32,.33)}for(let r=0;r<4;r++){const o=new It;if(o.rotation.y=r*Math.PI/2,o.position.set(t*Math.sin(o.rotation.y),0,t*Math.cos(o.rotation.y)),i.add(o),r!==0){s(o,-t,t);continue}const a=0;s(o,-t,-2.65),s(o,2.65,t);const c=new It;c.position.x=a,o.add(c),_c(c)}for(const r of[-t,t])for(const o of[-t,0,t]){const a=new It;a.position.set(r,0,o),i.add(a),I(a,e,0,1.03,0,1.65,2,1.65),I(a,n,0,2.06,0,1.91,.2,1.91);for(const c of[-.6,.6])for(const l of[-.6,.6])k(a,Pi,c,2.55,l,.09,.105,.9);Ti(a,2.48,2.48,3,.83,wi)}}function su(i,t,e){const n=new It;k(n,i,0,.48,0,.16,.225,.45,9),J(n,i,0,.67,0,.19,.16,.14),Rt(n,"#d7bc91",[-.1,.76,.11],[.11,.55,.14],.037),k(n,"#675242",0,.47,0,.193,.198,.062,9);const s=["#d5a37b","#bc8968","#dfb78c"][e%3];J(n,s,0,.9,.02,.155,.18,.15),J(n,"#58493e",0,1.01,-.018,.16,.115,.15),t?k(n,"#c3a06a",0,1.08,0,.045,.26,.14,12):J(n,"#534438",0,1.13,-.065,.084,.091,.085);for(const o of[-1,1])J(n,i,o*.18,.61,.02,.074,.125,.08),J(n,s,o*.19,.49,.045,.062,.068,.065);const r=new It;r.add(Ee(n));for(const o of[-1,1]){const a=new It;J(a,"#544c40",0,-.115,.02,.077,.145,.09);const c=Ee(a);c.position.set(o*.09,.27,0),r.add(c)}return r}function Jg(i,t,e,n){const s=new It;s.position.set(i,0,t),I(s,ge,0,.55,0,1.95,.74,.78),I(s,"#b48a59",0,.94,0,2.14,.12,.91);for(const r of[-1,1])I(s,nn,r*.95,.98,-.28,.09,1.95,.09);for(let r=0;r<5;r++){const o=r%2?"#e7d6a9":e,a=I(s,o,(r-2)*.46,1.89,.01,.46,.09,1.32);a.rotation.x=.14,I(s,o,(r-2)*.46,1.72,.65,.46,.16,.075)}for(let r=0;r<3;r++){const o=(r-1)*.62;if(n===3){I(s,ge,o,1.04,0,.54,.1,.57);for(const a of[-.14,.12])J(s,"#a1bcb3",o,1.15,a,.17,.075,.083),k(s,"#78958f",o-.19,1.15,a,0,.079,.13,3).rotation.z=-Math.PI/2}else if(n===2)k(s,["#a36548","#997757","#668480"][r],o,1.15,0,.16,.21,.32),k(s,"#544c42",o,1.32,0,.105,.105,.03);else{I(s,"#92704c",o,1.04,0,.57,.11,.64);for(let a=0;a<5;a++){const c=J(s,(n?["#d8b271","#c69959","#e3bc78"]:["#ab5844","#9ba65b","#d09a44"])[r],o+(a%2-.5)*.17,1.15+(a===4?.1:0),(a%3-1)*.14,.125,.11,n?.195:.12);c.rotation.y=a*.5}}}return s}function $g(){const i=new Ua,t=new It,e=new tu(16054783,15192756,2.4),n=new eu(16772559,2.15);n.position.set(-13,29,16),n.castShadow=!0,i.add(e,n),Object.assign(n.shadow.camera,{left:-33,right:33,top:36,bottom:-36}),n.shadow.mapSize.set(1024,1024),n.shadow.normalBias=.035;const s=iu(25.8,.7),r=new gs(s.map(P=>new ht(P.x,-P.z)));for(const[P,D,q]of[["#8c7957",1.28,-1.41],["#c1c58f",.16,-.14]]){const $=new Xs(r,{depth:D,bevelEnabled:!0,bevelSize:.12,bevelThickness:.09,bevelSegments:1}),z=new Qt($,new Ge({color:P}));z.rotation.x=-Math.PI/2,z.position.y=q,t.add(z)}const o=(P,D,q,$)=>I(t,"#d9c8a9",P,.105,D,q,.065,$);o(0,2.6,3.35,43.2);for(const P of[10.8,19.4])o(P,.3,1.52,39);for(const P of[-10.6,.2,10.6,19.5])o(15,P,12.9,1.62);for(const P of Va)o(-11.6,P,18.6,1.9);for(let P=-10;P<=10;P++)for(let D=-7;D<=8;D++){if(Math.abs(P)*.69+Math.abs(D)>11.9)continue;const q=D*1.06+P%2*.23,$=2+P*.9;I(t,["#e2d2b9","#dac8ad","#e4d5be"][Math.abs(D*17+P*11)%3],q,.14,$,1.055,.065,.894)}for(let P=0;P<16;P++)I(t,"#cbbca4",0,.145,12+P*.81,2.85,.06,.79);for(const[P,D,q]of[[.84,.18,.24],[.6,.18,.42],[.42,.98,.98],[.34,.2,1.57]])k(t,"#a99f8a",0,q,2,P*.88,P,D,8);for(const P of[1.69,2.31])I(t,"#807f72",0,.98,P,.17,.53,.045);const a=ni(7.1,6.2,4.45,3.15,!0);a.rotation.y=.4;for(const P of[-1.65,1.62])J(a,"#96634a",P,.62,1.7,.35,.48,.35),k(a,"#b95543",P,1.04,1.7,.21,.19,.12);I(a,ge,-2.12,2.52,1.9,.1,.12,1.32),I(a,"#ab4c37",-2.12,1.94,2.34,.07,1.03,.53);const c=ni(-5.6,-7.8,3.95,2.85,!0);Ti(c,2.75,2.16,3.88,.76,wi);for(const P of[-1,1]){const D=P*1.22;I(c,"#834834",D,.54,1.62,1.05,.76,.62),I(c,"#d7b77a",D,.94,1.62,1.16,.1,.71);for(const q of[-.25,0,.25]){const $=k(c,q===0?"#62aa91":"#ba8056",D+q,1.15,1.62,.07,.17,.29,8);$.rotation.z=q*.46}}const l=ni(16,-4.8,5,2.86,!0);I(l,"#a05540",0,4.31,0,3.38,.96,1.78),Ti(l,4.65,2.82,4.72,1.02,wi);for(const P of[-1,1]){I(l,On,P*3.85,.55,.72,.34,1.1,4.48),I(l,"#566866",P*3.85,1.14,.72,.48,.15,4.55),I(l,On,P*2.66,.54,2.9,2.66,1.08,.34),I(l,"#566866",P*2.66,1.11,2.9,2.8,.14,.48),I(l,Pi,P*1.23,1.12,2.9,.24,2.24,.26);for(const D of[-.38,0,.38]){const q=P*2.45+D;k(l,ge,q,1.08,2.05,.046,.05,1.75,7),k(l,"#91a5a0",q,2.07,2.05,0,.11,.35,4)}I(l,nn,P*2.45,1.02,2.05,1.25,.14,.24)}Ti(l,3.05,1.4,2.22,.6,wi),l.rotation.y=.02;const h=[{route:"hero",group:a,height:4.8},{route:"shop",group:c,height:5.1},{route:"tech",group:l,height:6.05}].map(({route:P,group:D,height:q})=>{const $=Ee(D);return $.children[0].name=P,i.add($),{model:$,anchor:new U(D.position.x,q,D.position.z),button:document.querySelector('[data-town-route="'+P+'"]')}});o(0,-16.9,13.4,10.8);const u=ni(0,-20,6.8,3.22,!0);u.position.y=.65,t.add(u),I(t,"#c0ad8e",0,.45,-20,8,.84,4);for(let P=0;P<4;P++)I(t,"#d2c2a3",0,.17+P*.11,-16.95-P*.32,3.8,.19+P*.22,.4);I(u,"#a55940",0,4.36,0,4.29,1.12,1.88),Ti(u,5.5,2.88,4.92,1.27,wi);const f=new It;f.position.set(0,0,-11.6),f.scale.setScalar(.76),_c(f,!1),t.add(f);for(const P of[-1,1]){I(t,On,P*6.45,.91,-17,.48,1.8,10.9),I(t,On,P*4.28,.91,-11.6,4.5,1.8,.56),I(t,"#7c8275",P*4.28,1.84,-11.6,4.56,.16,.67);const D=ni(P*5.2,-17.25,6.55,1.6);D.rotation.y=-P*Math.PI/2,t.add(D);for(const q of[-21.85,-12.55]){const $=ni(P*5.92,q,1.52,1.71);$.scale.setScalar(.85),t.add($)}}for(const[P,D,q,$,z]of[[-20,-16,3.2,1.85,1.15],[-20,-8.8,3.8,2.17,1.02],[-20,3.8,3.3,2.05,.39],[-20,13,2.67,1.8,1.36],[-16,13,2.4,1.5,.22],[-8,0,2.48,1.95,1.18],[-3.2,-.9,2.08,1.65,.18],[4.8,-8.1,3.13,2.1,-.08],[8.85,-4.4,2.15,2,-.28],[-4.1,8.1,2.5,1.82,.18],[4.5,14.4,2.92,1.8,0],[-5.3,19.5,2.85,1.76,.06],[6.15,19.7,2.38,1.64,-.06],[16.2,-15.8,4.1,2.1,0],[13.8,-14.5,1.88,1.49,0],[14.9,8.3,3.12,2.06,0],[20,4.6,2.22,1.56,.2],[20.2,15.3,2.3,1.61,-.09]]){const K=ni(P,D,q,$);K.rotation.y=z,t.add(K)}const d=[[-2.5,-4.6,"#cf7350",0],[1.2,-4.5,"#cba34d",1],[4.3,-4.2,"#638f96",2],[-4.35,2.9,"#739472",1],[-4.3,5.4,"#c78a4e",0],[4.6,.6,"#aa6447",2],[3.9,3.15,"#678c95",3],[1.85,8.2,"#bf734c",1],[-8.2,-3,"#7c9d86",3]];for(const[P,D,q,$]of d)t.add(Jg(P,D,q,$));for(const[P,D,q]of[[3.8,7.3,"#c26c43"],[-2.95,.82,"#c7a255"],[6.8,-2,"#bc9459"]])k(t,ge,P,1.1,D,.058,.075,2.15),k(t,q,P,2.32,D,.1,1.08,.52,10),k(t,"#d8b474",P,2.62,D,.07,.09,.13,8);function g(P,D,q,$){const z=new It;z.position.set(P,0,D),z.scale.setScalar(q),t.add(z),k(z,ge,0,.79,0,.13,.21,1.55);const K=$==="blossom"?["#c28d84","#e2b1a2"]:$==="willow"?["#879b58","#adba6a"]:["#7c975f","#adba71"];for(const[ft,ut,Mt]of[[-.48,.15,1.8],[.45,.18,2.05],[.08,-.29,2.53]])if(Rt(z,ge,[0,1.08,0],[ft,Mt,ut],.15),J(z,K[0],ft,Mt,ut,.76,.71,.72),J(z,K[1],ft-.11,Mt+.26,ut,.6,.56,.57),$==="willow")for(const bt of[-.33,.28])J(z,"#a3b464",ft+bt,Mt-.43,ut+.23,.18,.86,.18)}for(const P of[-14,-2.3,2.4,9.2,18.1])g(Ve(P)-Qe(P)-.65,P,.91,"willow");for(const P of[-7.75,7.75])g(P,-15.7,1.22,"blossom");for(const[P,D]of[[-21,-20],[-18.4,-12.1],[-19,-1],[-18.7,8.5],[-19.6,19.5],[-7,11.8],[8.7,11.6],[12,-18.8],[18.8,-13],[12.5,-9],[20.9,-8.4],[13.2,-.6],[20,1.7],[12.6,13],[10,20.3]])g(P,D,.8+.24*Math.abs(Math.sin(P*D)),"green");for(let P=-19.5;P<20.5;P+=.75)for(const D of[-1,1]){const q=Ve(P)+D*(Qe(P)+.51),$=Ve(P+.75)+D*(Qe(P+.75)+.51),z=I(t,"#c3b496",(q+$)/2,.15,P+.375,1,.09,Math.hypot($-q,.75)+.02);z.rotation.y=Math.atan2($-q,.75)}for(const P of[-20,21])I(t,On,Ve(P),.32,P,2*Qe(P)+.45,.46,.35);o(-17.5,3,1.18,31.7);for(const[P,D]of[[-16.7,10.9],[-17.4,11.6],[-18.2,11.6],[-9.4,-10.5],[18.8,8.1]]){I(t,"#ac855a",P,.5,D,.65,.65,.73);for(const q of[-.21,.21])I(t,"#795e43",P+q,.5,D,.055,.67,.75)}for(const[P,D]of[[-7.2,-7.3],[3.35,-8.2],[10.8,6.8],[-1.8,12.6]]){I(t,ge,P,1.79,D,.105,3.4,.105),I(t,ge,P,3.42,D,1,.09,.1),I(t,"#a64f3d",P,2.76,D,.68,1.24,.045);for(const q of[2.23,3.29])I(t,"#d2a05f",P,q,D+.032,.61,.07,.03);k(t,"#d9ad64",P,2.78,D+.045,.17,.17,.038,6).rotation.x=Math.PI/2}for(const[P,D]of[[6.2,8.7],[8.1,8.15],[-5.8,-5.8]]){k(t,ge,P,.44,D,.11,.17,.62),k(t,"#aa8052",P,.78,D,.47,.46,.1),k(t,"#a3805e",P,.9,D,.09,.12,.19);for(const q of[-1,1])I(t,ge,P+q*.62,.37,D,.28,.44,.55)}for(const[P,D]of[[-18,16.5],[15.7,-11.6],[14.8,3.55]]){for(const q of[-1.04,0,1.04])I(t,ge,P+q,.46,D,.14,.78,.14);for(const q of[.36,.66])I(t,"#ad895e",P,q,D,2.18,.1,.12)}for(const[P,D]of[[13.15,15.05],[16.9,15.05],[13.15,18.65],[16.9,18.65]]){I(t,"#ab9160",P,.14,D,3.45,.1,3.26);for(let q=0;q<7;q++)for(let $=0;$<9;$++){const z=P-1.48+$*.36,K=D-1.32+q*.43,ft=.38+.12*Math.sin($*5+q*17);k(t,"#caa251",z,.2+ft/2,K,.036,.048,ft,5),J(t,($+q)%3?"#debc69":"#cfa958",z+.025,.21+ft,K,.09,.16,.09)}}for(const P of[13.25,20.42]){I(t,ge,15,.6,P,7.8,.12,.11);for(let D=11.2;D<19.2;D+=1.5)I(t,ge,D,.42,P,.14,.84,.14)}const _=-14.1,m=Ve(_)+Qe(_)+1.35,p=ni(m,_,2.55,1.64);t.add(p);const v=new It;k(v,nn,0,0,0,.16,.16,1.25).rotation.x=Math.PI/2;for(let P=0;P<12;P++){const D=P*Math.PI/6,q=(P+1)*Math.PI/6,$=Math.cos(D),z=Math.sin(D);for(const K of[-.31,.31])Rt(v,ge,[$,z,K],[Math.cos(q),Math.sin(q),K],.11),P%2===0&&Rt(v,nn,[0,0,K],[$,z,K],.083);I(v,"#ad8157",$,z,0,.24,.1,.81).rotation.z=D}const x=Ee(v);x.position.set(m-1.58,1.19,_+.76),i.add(x),Kg(t);const M=jl(!0);i.add(M);let T=-.83;for(const P of[7.6,12]){const D=jl(!1);D.position.set(Ve(P)+Qe(P)-.72,.33,P),D.rotation.y=-1.32,i.add(D)}o(0,Ha+1.27,2.45,2.9),Zg(t);const E=new It;E.position.set(0,.16,Ha+1.92),E.rotation.x=-Math.PI/2,i.add(E);const w=new An({color:"#55ead7",transparent:!0,opacity:.56,depthWrite:!1});E.add(new Qt(new dc(.85,48),w));const L=new An({color:"#ffdd8a"}),B=new An({color:"#b7fff0"});E.add(new Qt(new hs(.89,.98,48),L));const y=new It;y.position.z=.012,E.add(y);for(let P=0;P<4;P++)y.add(new Qt(new hs(.65,.76,16,1,P*Math.PI/2,1.08),B));const S=new U,H=document.getElementById("town-portal");i.add(Ee(t));const j=["#587f76","#a7614e","#6e7793","#ad894f","#7f9161","#a37484"].map((P,D)=>su(P,D%2===0,D));for(const[P,[D,q]]of d.entries()){const $=j[P%j.length].clone();$.position.set(D,.16,q-.82),i.add($)}const tt=[[[-1.4,-10.6],[-1.4,-6.1],[2.85,-6.1],[2.85,-2.3],[1.35,-1.8],[1.35,4.9],[-1.36,5],[-1.36,-2.2],[-1.4,-10.6]],[[0,20.8],[0,11.6],[-1.55,9.9],[-1.55,5.9],[1.45,5.8],[1.45,10.4],[.46,12],[.46,20.8],[0,20.8]],[[-17.5,-4.7],[-7.2,-4.7],[-6.55,-4.7],[-6.55,6.6],[-8,9.4],[-8,15.1],[-19,15.1],[-17.5,15.1],[-17.5,8.1],[-17.5,-4.7]],[[10.8,-10.6],[19.4,-10.6],[19.4,.2],[10.8,.2],[10.8,10.6],[18.5,10.6],[10.8,10.6],[10.8,-10.6]],[[-1.2,-2.45],[6.5,-2.45],[6.5,-.65],[5.95,1.9],[5.95,4.1],[2.2,5.1],[-1.2,5.1],[-1.2,-2.45]]],V=Array.from({length:40},(P,D)=>{const q=j[D%j.length].clone();i.add(q);const $=tt[D%tt.length].slice();return D%2&&$.reverse(),{model:q,route:$,index:D%($.length-1),progress:D*.37%1,wait:0,speed:.77+D%4*.11,phase:D*1.7}}),et=31,Z=(P,D,q,{angle:$,zoomCenter:z,camera:K})=>{y.rotation.z+=D*.85,w.opacity=.5+.16*Math.sin(y.rotation.z*3),x.rotation.z+=D*.42,T+=D*.071;const ft=15.9*Math.sin(T),ut=15.9*Math.cos(T),Mt=Ve(ft)-.2+.42*Math.cos(T);M.position.set(Mt,.33+.016*Math.sin(T*28),ft),M.rotation.y=-Math.atan2(ut,.18975*Math.cos((ft-2)*.115)*ut-.42*Math.sin(T));for(const rt of V){const ct=rt.route[rt.index],pt=rt.route[rt.index+1];rt.wait<=0?(rt.progress+=D*rt.speed/Math.max(.01,Math.hypot(pt[0]-ct[0],pt[1]-ct[1])),rt.phase+=D*rt.speed*10):rt.wait-=D;const zt=Math.min(1,rt.progress),yt=rt.wait>0?0:Math.sin(rt.phase),C=ct[0]+(pt[0]-ct[0])*zt,b=ct[1]+(pt[1]-ct[1])*zt,G=Va.some(nt=>Math.abs(nt-b)<.96)?Ga(C,b):0;rt.model.position.set(C,.16+G+.025*Math.abs(yt),b),rt.model.rotation.y=rt.wait>0&&ct[1]===.17?Math.PI:Math.atan2(pt[0]-ct[0],pt[1]-ct[1]),rt.model.children[1].rotation.x=yt*.46,rt.model.children[2].rotation.x=-yt*.46,rt.progress>=1&&(rt.progress=0,rt.index=(rt.index+1)%(rt.route.length-1),pt[1]===.17&&(rt.wait=1.7))}const{clientWidth:bt,clientHeight:Ot}=P.domElement,Vt=Math.max(26.7,bt/q*19.6),st=Vt*Ot/bt,R=$;K.position.set(et*Math.sin(R),27,-.1+et*Math.cos(R)),K.lookAt(0,.68,-.1),K.left=(z.x-1)*Vt,K.right=(z.x+1)*Vt;const gt=z.y-(Ot-q)/Ot/K.zoom;K.top=(gt+1)*st,K.bottom=(gt-1)*st,K.updateProjectionMatrix(),P.render(i,K);for(const{button:rt,anchor:ct}of h)S.copy(ct).project(K),rt.style.left=(1+S.x)*bt/2+"px",rt.style.top=(1-S.y)*Ot/2+"px";S.copy(E.position).project(K),H.style.left=(1+S.x)*bt/2+"px",H.style.top=(1-S.y)*Ot/2+"px",H.style.setProperty("--portal-hit-size",Math.max(44,bt*K.zoom/Vt)+"px")},_t=h.map(P=>P.model.children[0]);return{render:Z,pick:P=>{var D;return(D=P.intersectObjects(_t,!1)[0])==null?void 0:D.object.name}}}const Dr={arrow:{color:"#ffe8a1",force:.5},mage:{color:"#ddb0ff",force:.72},cannon:{color:"#ffbd69",force:1.18},melee:{color:"#fff0bb",force:.61},claw:{color:"#e8a787",force:.55},shield:{color:"#a4efff",force:.94},blast:{color:"#ffae69",force:1.35}},Qg={arrow:["#d5ac65","#a8d98c","#ffdc72","#9ae7a0","#ffe5a0"],mage:["#bc89dc","#a9a4ff","#eca8fa","#9debff","#ffe5a1"],cannon:["#6e6356","#df9d58","#ff9952","#ffb14e","#f8d586"],melee:["#fff0bb","#c0dcde","#e9c881","#a4ebe5","#f3aa75"]};function Wa(i,t,e){return i!=="arrow"&&i!=="mage"&&i!=="cannon"&&i!=="melee"?Dr[i].color:Qg[i][e===void 0?t-1:3+e]}const Kl=.19,bs=.21,Fe=.85,t_=i=>i==="bat"?1.05+.6*Fe:i==="king"?2*Fe:i==="stone"?1.25*Fe:.75*Fe;class e_{constructor(t,e){this.canvas=document.createElement("canvas"),this.ctx=this.canvas.getContext("2d"),this.hits=[],this.swings=[],this.recent=new Map,this.clock=0,this.serial=0,this.stop=0,this.lastStop=-1,this.shake=0,this.shakeAge=1,this.width=1,this.screenHeight=1,this.ratio=1,this.labelScale=1,this.projected=new U,this.camera=e,this.canvas.className="combat-layer",this.canvas.setAttribute("aria-hidden","true"),t.append(this.canvas)}resize(t,e,n){this.width=t,this.screenHeight=e,this.ratio=n,this.labelScale=an.clamp(Math.min(t,e)/480,.8,1.15),this.canvas.width=Math.round(t*n),this.canvas.height=Math.round(e*n)}reset(){this.hits.length=this.swings.length=0,this.recent.clear(),this.stop=this.shake=0,this.lastStop=-1,this.clock=0,this.shakeAge=1}attack(t){this.swings.length>=96&&this.swings.shift(),this.swings.push({...t,age:0})}impact(t){const e=Dr[t.kind].force,n=t.p.x-t.source.x,s=t.p.z-t.source.z,r=Math.hypot(n,s),o=this.serial++,a={...t,force:e,age:0,dx:r>.01?n/r:-Math.sin(t.facing),dz:r>.01?s/r:-Math.cos(t.facing),lane:(o%5-2)*5,seed:o};this.hits.length>=160&&this.hits.shift(),this.hits.push(a),this.recent.set(t.id,a);const c=.015+e*.033;(this.clock-this.lastStop>.21||this.clock===this.lastStop)&&(this.stop=Math.max(this.stop,c),this.lastStop=this.clock);const l=e*e*1.5;(this.shakeAge>.12||l>=this.shake)&&(this.shake=l,this.shakeAge=0)}get holding(){return this.stop>0}advance(t){const e=Math.min(t,this.stop);this.stop-=e,this.clock+=t,this.shakeAge+=t;for(const n of this.hits)n.age+=t;for(const n of this.swings)n.age+=t;this.hits=this.hits.filter(n=>n.age<.91),this.swings=this.swings.filter(n=>n.age<Kl);for(const[n,s]of this.recent)s.age>.31&&this.recent.delete(n);return t-e}contact(t){return this.recent.get(t)}deathPoses(){return this.recent.values()}pose(t,e){if(t.scale.setScalar(Fe),t.rotation.z=0,!e)return;const n=e.age,s=e.force,r=e.type==="king"?.54:e.type==="stone"?.74:1,o=n<.068?.27+.73*Math.sin(n/.068*Math.PI/2):Math.cos((n-.068)*21)*Math.exp(-(n-.068)*17),a=o*.28*s*r;t.position.x+=e.dx*a,t.position.z+=e.dz*a;const c=n<.045?1:Math.cos((n-.045)*29)*Math.exp(-(n-.045)*17),l=1-.31*s*r*c,h=1/Math.sqrt(l);t.scale.set(h,l,h).multiplyScalar(Fe),t.rotation.z=-.14*s*o*(e.dx*Math.cos(e.facing)-e.dz*Math.sin(e.facing)),e.lethal&&t.scale.multiplyScalar(Math.max(.001,1-Math.max(0,n-.075)/.14))}shakeCamera(){var s;if(this.shakeAge>=.12){(s=this.camera.view)!=null&&s.enabled&&this.camera.clearViewOffset();return}const e=this.shake*(1-this.shakeAge/.12)**2,n=this.shakeAge;this.camera.setViewOffset(this.width,this.screenHeight,Math.cos(n*130)*e,Math.sin(n*154+.7)*e*.68,this.width,this.screenHeight)}pixel(t,e){const n=this.projected.set(t.x,e,t.z).project(this.camera);return{x:(n.x+1)*this.width*.5,y:(1-n.y)*this.screenHeight*.5}}draw(t){const e=this.ctx;e.setTransform(this.ratio,0,0,this.ratio,0,0),e.clearRect(0,0,this.width,this.screenHeight);for(const n of t){if(!["heal","shield","burst","blast"].includes(n.type))continue;const s=n.age/Ka,r=this.pixel(n.p,.18);e.save(),e.translate(r.x,r.y),e.scale(this.labelScale,this.labelScale),e.globalAlpha=Math.sin(Math.PI*Math.min(1,s))*.85;for(let o=0;o<6;o++){const a=o*Math.PI/3+n.p.x,c=5+14*s,l=Math.cos(a)*c,h=Math.sin(a)*c*.5;if(n.type==="heal"){e.fillStyle=o%2?"#a6ecab":"#e3ffd7";const u=h-(9+o%3*4)*s;e.fillRect(l-3,u-1,6,2),e.fillRect(l-1,u-3,2,6)}else n.type==="shield"?(e.strokeStyle="#c1f4ff",e.beginPath(),e.moveTo(l-3,h-6),e.lineTo(l-2,h-1),e.lineTo(l,h+1),e.lineTo(l+2,h-1),e.lineTo(l+3,h-6),e.closePath(),e.stroke()):(e.fillStyle="rgba(99,83,65,.45)",e.beginPath(),e.arc(l,h-9*s,2+4*s,0,Math.PI*2),e.fill(),e.fillStyle=o%2?"#ffbb60":"#fff0af",e.fillRect(1.4*l,h-14*Math.sin(Math.PI*s),2.5,2.5))}e.restore()}for(const n of this.swings){const s=n.age/Kl,r=n.kind==="melee"||n.kind==="claw"||n.kind==="shield",o=this.pixel(n.source,n.height*(r?Fe:1)),a=this.pixel(n.target,.7*Fe),c=Math.atan2(a.y-o.y,a.x-o.x);e.save(),e.translate(o.x,o.y),e.rotate(c),e.globalAlpha=1-s;const l=n.level??1,h=l>1?Wa(n.kind,l,n.branch):Dr[n.kind].color;if(e.strokeStyle=e.fillStyle=h,r)e.lineWidth=3*(1-s)+1,e.beginPath(),n.kind==="melee"&&n.branch===0?(e.moveTo(-3,0),e.lineTo(15+7*s,0)):(e.arc(0,0,6+s*11,-1.25+s,1+s),l>=2&&(e.moveTo(0,-5),e.arc(0,0,5+s*6,-Math.PI/2,.9+s))),e.stroke();else if(n.kind==="mage")e.lineWidth=2,e.beginPath(),e.arc(0,0,3+9*s,0,2*Math.PI),e.stroke();else{const u=(n.kind==="arrow"?9:18)*(1-s);e.beginPath(),e.moveTo(-2,-3),e.lineTo(u,0),e.lineTo(-2,3),e.fill()}e.restore()}for(const n of this.hits){const s=this.pixel(n.p,t_(n.type)),r=n.age,o=(n.level??1)>1?Wa(n.kind,n.level??1,n.branch):Dr[n.kind].color;if(r<bs){e.save(),e.translate(s.x,s.y),e.globalAlpha=1-r/bs,e.fillStyle=o;const u=n.level??1;if(u>=2){const d=(4+13*r/bs)*this.labelScale;if(e.strokeStyle=o,e.lineWidth=u>=3?2:1,e.beginPath(),n.kind==="mage"){const g=n.branch===0?6:4;for(let _=0;_<=g;_++){const m=_*2*Math.PI/g+r*4;_===0?e.moveTo(d*Math.cos(m),d*Math.sin(m)):e.lineTo(d*Math.cos(m),d*Math.sin(m))}}else n.kind==="arrow"||n.kind==="melee"?(e.moveTo(-d,-d*.7),e.lineTo(d,d*.7),u>=3&&(e.moveTo(d,-d*.7),e.lineTo(-d,d*.7))):(e.ellipse(0,0,d*1.25,d*.55,0,0,Math.PI*2),u>=3&&(e.moveTo(d*.7,0),e.ellipse(0,0,d*.7,d*.3,0,0,Math.PI*2)));e.stroke()}const f=(n.force>=1?9:6)+u-1;for(let d=0;d<f;d++){const g=d*Math.PI*2/f+n.seed*.87,_=2+r/bs*12*n.force,m=_+(1-r/bs)*(6+d%3*3)*n.force;e.save(),e.rotate(g),e.beginPath(),e.moveTo(_,-1.8),e.lineTo(m,0),e.lineTo(_,1.8),e.fill(),e.restore()}e.restore()}const a=Math.max(0,(r-.1)/.81),c=1-(1-a)**3,l=r<.045?.75+.4*r/.045:r<.1?1.15-.15*(r-.045)/.055:1;e.save(),e.translate(s.x,s.y),e.scale(this.labelScale,this.labelScale),e.translate(n.lane*(.45+c),-4-18*c),e.scale(l,l),e.globalAlpha=Math.min(1,Math.max(0,(.91-r)/.24)),e.font="bold "+(n.force>=1?14:12)+"px Georgia,serif",e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=2,e.strokeStyle="#392c29",e.fillStyle=o;const h=String(Math.round(n.amount));e.strokeText(h,0,0),e.fillText(h,0,0),e.restore()}}}const n_={outpost:["#91a76b","#949e88","#d6bd78","fir","ridge","fir","orchard","fir","ridge"],mill:["#aaa56f","#9b9981","#dbbe70","crop","orchard","fir","crop","terrace","orchard"],stones:["#a6a395","#948d89","#bcba98","ruin","ridge","ruin","terrace","ruin","orchard"],beacon:["#999f97","#737f86","#ccd0c2","ridge","fir","ruin","ridge","terrace","fir"],amber:["#b79c70","#907957","#e9ad49","ridge","crystals","ridge","crystals","terrace","crystals"],marsh:["#769986","#738c79","#b9bb79","pool","orchard","pool","terrace","pool","orchard"],salt:["#c4bc9f","#a5aa9e","#eee5cb","crystals","pool","ridge","terrace","crystals","pool"],kiln:["#b78363","#9c6954","#dba579","kiln","ridge","kiln","terrace","kiln","ridge"],orchid:["#99a57b","#918e81","#bb96be","orchard","ruin","orchard","pool","orchard","terrace"],tide:["#819f97","#798e8e","#c5d8c4","ridge","pool","ruin","pool","terrace","ridge"],crown:["#929980","#848779","#b8aa87","ruin","fir","ruin","ridge","terrace","fir"],harvest:["#b5a674","#a19774","#e2be64","crop","orchard","crop","terrace","crop","orchard"],observatory:["#8b889b","#837f91","#adc9d4","ruin","crystals","ridge","crystals","terrace","ruin"],spore:["#8a9d7b","#7c8873","#b76b59","caps","ridge","caps","orchard","caps","terrace"],bell:["#b3c0bc","#8d989d","#e1e6df","fir","ruin","ridge","terrace","fir","ruin"],aerie:["#9ca88d","#90958a","#6b989b","ridge","cloth","fir","terrace","cloth","ridge"],indigo:["#90a490","#879587","#617f9c","cloth","pool","orchard","terrace","cloth","pool"],fossil:["#bda27e","#a08a73","#e5cda1","ridge","bones","ridge","bones","terrace","bones"],lotus:["#8da891","#829889","#dca7a0","orchard","pool","ruin","pool","terrace","pool"],dragonforge:["#998675","#746962","#dc8956","ridge","kiln","crystals","kiln","terrace","ridge"]};function Zl(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){const r=t[n],o=t[s];r.z>i.z!=o.z>i.z&&i.x<r.x+(i.z-r.z)*(o.x-r.x)/(o.z-r.z)&&(e=!e)}return e}function ko(i,t,e,n,s,r){const o=new gs;for(let l=0;l<32;l++){const h=l*Math.PI/16,u=1+.08*Math.sin(3*h+r)+.045*Math.cos(5*h-r),f=e*u*Math.cos(h),d=n*u*Math.sin(h);l?o.lineTo(f,-d):o.moveTo(f,-d)}o.closePath();const a=new mc(o);a.rotateX(-Math.PI/2);const c=new Qt(a,new Ge({color:t}));c.position.y=s,i.add(c)}function i_(i,t,[e,n,s],r){if(ko(i,e,2.85,1.95,.025,r),t==="pool"){ko(i,"#769994",2.43,1.57,.042,r),ko(i,"#638985",1.78,1.09,.052,r+1);for(let o=0;o<7;o++){const a=o*.58+r,c=1.9*Math.cos(a),l=1.18*Math.sin(a);k(i,"#9bb689",c,.081,l,.25,.25,.03,12),o%3===0&&k(i,s,c,.17,l,.07,.13,.18,6);for(let h=0;h<3;h++)k(i,"#819465",c*1.23+h*.11,.32,l*1.23,0,.044,.64+h*.13,4).rotation.z=(h-1)*.2}}else if(t==="ridge"||t==="crystals"||t==="terrace")for(let o=0;o<7;o++){const a=(o-3)*.65,c=.55*Math.sin(o*.86+r),l=(t==="ridge"?1.85:t==="terrace"?.48:.8)*(1-.17*Math.abs(o-3));if(De(i,n,a,l*.45,c,.96,l,.84),t==="crystals"&&o%2===0){const h=k(i,s,a,l+.36,c,.18,.29,.98,5);h.rotation.z=.2*Math.sin(o+r),k(i,s,a-.1*Math.sin(o+r),l+.98,c,0,.18,.28,5)}else t==="terrace"&&De(i,e,a,l+.12,c-.1,.78,.17,.67)}else if(t==="fir"||t==="orchard"||t==="caps")for(const[o,a,c]of[[-1.35,-.28,.88],[.2,-.58,1.2],[1.38,.36,.7],[-.59,.89,.59]])if(t==="fir")Is(i,o,a,c,Math.abs(Math.sin(r+o)));else if(t==="caps"){k(i,"#c5bb96",o,.61*c,a,.2*c,.28*c,1.22*c,9),De(i,"#dfc7a0",o,1.18*c,a,.93*c,.18*c,.87*c);const l=k(i,s,o,1.44*c,a,.25*c,1.02*c,.53*c,16);l.rotation.z=.09*Math.sin(o);for(let h=0;h<3;h++)k(i,"#ead39e",o+.37*c*Math.cos(h*2),1.66*c,a+.37*c*Math.sin(h*2),.07,.12,.055,8)}else{k(i,"#826b50",o,.64*c,a,.14*c,.23*c,1.3*c,7);for(let l=0;l<3;l++){const h=l*2.1+r,u=.55*c*Math.cos(h),f=.55*c*Math.sin(h);Rt(i,"#826b50",[o,c,a],[o+u,1.65*c,a+f],.13*c);const d=Lt.id==="orchid"?["#a28aa6",s,"#92819c"]:["#839962","#98a873","#71885e"];J(i,d[l],o+u,1.75*c,a+f,.83*c,.64*c,.79*c)}}else if(t==="crop")for(let o=0;o<4;o++){const a=(o-1.5)*.67;I(i,"#958154",0,.08,a,4.1,.12,.42);for(let c=0;c<9;c++){const l=(c-4)*.44,h=.56+.12*Math.sin(c+o);k(i,"#b49a5e",l,h/2,a,.033,.05,h,5),De(i,s,l,h,a,.14,.24,.13)}}else if(t==="ruin"){for(let o=0;o<6;o++){const a=o*.49+.25,c=2*Math.cos(a),l=1.45*Math.sin(a)-.5;I(i,n,c,.16,l,.75,.32,.7).rotation.y=-a;for(let h=0;h<o%3+1;h++)k(i,n,c,.53+h*.43,l,.29,.33,.42,7);k(i,s,c,.57+(o%3+.5)*.43,l,.39,.39,.15,7)}for(let o=0;o<3;o++)I(i,n,-1+o*.82,.12,-.84,.72,.22,.44).rotation.y=.16*o}else if(t==="bones")for(let o=0;o<6;o++){const a=(o-2.5)*.69,c=.32*Math.sin(o*.72);De(i,s,a,.19,c,.43,.23,.31);for(const l of[-1,1]){const h=.72+.41*Math.sin(o*.63);Rt(i,s,[a,.13,c],[a+.12,h*.62,c+l*1.03],.17),Rt(i,s,[a+.12,h*.62,c+l*1.03],[a+.22,h,c+l*.74],.12)}}else if(t==="kiln")for(const[o,a,c]of[[-.98,-.24,1],[.91,.31,.72]])k(i,n,o,.57*c,a,.92*c,1.14*c,1.14*c,12),k(i,n,o,1.41*c,a,.39*c,.92*c,.55*c,12),k(i,s,o,1.75*c,a,.45*c,.45*c,.14*c,12),k(i,"#524b44",o,1.83*c,a,.32*c,.32*c,.03*c,12),I(i,"#524b44",o,.42*c,a+.98*c,.63*c,.65*c,.16*c),I(i,s,o,.28*c,a+1.07*c,.41*c,.24*c,.05*c);else if(t==="cloth"){for(const o of[-1.85,1.85])I(i,"#7b674e",o,1.13,0,.14,2.26,.14),Rt(i,"#978266",[o,1.08,0],[o,.08,.85],.11);I(i,"#907959",0,2.13,0,3.9,.12,.14);for(let o=0;o<4;o++){const a=(o-1.5)*.83,c=1.06+.3*Math.cos(o+r);I(i,s,a,2.06-c/2,0,.76,c,.06),I(i,"#d2c9ac",a,2.21-c,.037,.76,.07,.035)}}for(let o=0;o<5;o++){const a=r+o*2.4;De(i,n,2.43*Math.cos(a),.09,1.56*Math.sin(a),.32,.18,.25)}}function s_(i,t){const e=n_[Lt.id];if(!e)return;const n=tn[tn.length-1],r=Lt.id==="outpost"?13.4:15,o=Lt.seed%360*Math.PI/180,a=[[-.68,-.73,1.02],[-.08,-.78,1.12],[.59,-.74,1.08],[-.58,.72,.91],[.09,.79,.94],[.67,.71,.98],[-.8,-.47,.66],[.81,.43,.66],[-.8,.46,.66],[.8,-.47,.66]],c=[];for(const[h,[u,f,d]]of a.entries()){const g=f*r+.38*Math.cos(o+h),_=.38*Math.sin(h*2.4+o);for(const m of[0,.95,-.95,1.9,-1.9,2.85,-2.85]){const p=u*r+m,v=Yt(p,g);if(Ut(v,n)<2.15+3.23*d||c.some(T=>Ut(T.center,v)<T.radius+1.85*d))continue;const x=[v];for(let T=0;T<16;T++){const E=T*Math.PI/8,w=3.23*d*Math.cos(E),L=2.32*d*Math.sin(E);x.push(Yt(p+w*Math.cos(_)+L*Math.sin(_),g-w*Math.sin(_)+L*Math.cos(_)))}if(!t.some(T=>x.every(E=>Zl(E,T)))||x.some(T=>{const E=Tn(T);return Ut(T,Ae(E.d,E.lane))<1.55||he.some(w=>Ut(w,T)<1.75)}))continue;c.push({center:v,radius:2.35*d});const M=new It;M.position.set(p,0,g),M.rotation.y=_,M.scale.setScalar(d),i.add(M),i_(M,e[3+h%6],e,o+h*1.7);break}}const l=["amber","salt","kiln","fossil","dragonforge","stones","beacon"].includes(Lt.id);for(let h=0;h<92;h++){const u=h*2.39996+o,f=Math.cos(u),d=Math.sin(u),g=.71+.18*(.5+.5*Math.sin(h*1.97)),_=r*g/(f**8+d**8)**.125,m=Yt(f*_,d*_);if(Math.abs(m.z)<7.8&&Math.abs(m.x)<12||Ut(m,n)<3||c.some(v=>Ut(v.center,m)<v.radius+.45)||!t.some(v=>[m,Yt(m.x+.8,m.z),Yt(m.x-.8,m.z),Yt(m.x,m.z+.8),Yt(m.x,m.z-.8)].every(x=>Zl(x,v))))continue;const p=Tn(m);if(!(Ut(m,Ae(p.d,p.lane))<2.3||he.some(v=>Ut(v,m)<2.1)))for(let v=0;v<3;v++){const x=m.x+.48*v*Math.sin(u),M=m.z-.48*v*Math.cos(u),T=.19+.14*(1+Math.cos(h+v));if(l||(h+v)%4===0)De(i,v===1?e[1]:e[0],x,.16*T,M,T,.55*T,.67*T);else if(J(i,v===1?"#90a277":"#829570",x,.28*T,M,T,.72*T,.85*T),v===1)for(let E=0;E<3;E++)k(i,e[2],x+.12*Math.cos(E*2.1),.15+T*.5,M+.14*Math.sin(E*2.1),.055,.075,.09,6)}}}const ru=Lt.id==="mill"?Yt(-11,-4.3):Lt.id==="stones"?Yt(-.1,-2.2):Yt(5.7,-4.6);function r_(){const i=new It,t=new It,e=ru;if(Lt.id==="mill"){I(i,"#cbbb95",0,.55,0,1.65,1.1,1.32);for(const r of[-.7,.7])I(i,"#886241",r,.68,.68,.12,1.35,.12);for(const r of[-1,1]){const o=I(i,"#a26642",0,1.42,r*.39,1.98,.15,.99);o.rotation.x=r*.52}I(i,"#654c37",.24,.39,.681,.41,.76,.04);for(const r of[-.38,.49])I(i,"#617e79",r,.86,.69,.22,.27,.04);for(let r=0;r<10;r++){const o=r*Math.PI/5,a=o+Math.PI/5;for(const l of[-.15,.15])Rt(t,"#6e5139",[l,.72*Math.sin(o),.72*Math.cos(o)],[l,.72*Math.sin(a),.72*Math.cos(a)],.085),r%2===0&&Rt(t,"#98724b",[l,0,0],[l,.72*Math.sin(o),.72*Math.cos(o)],.07);const c=I(t,"#bd9059",0,.72*Math.sin(o),.72*Math.cos(o),.48,.11,.2);c.rotation.x=-o}}else if(Lt.id==="stones"){for(let r=0;r<6;r++){const o=r*Math.PI/3,a=Math.cos(o)*.79,c=Math.sin(o)*.79,l=r===2?.45:1.05+r%2*.16;I(i,"#a09d80",a,.11,c,.53,.22,.48);const h=I(i,"#c5c5a5",a,.2+l/2,c,.34,l,.33);h.rotation.y=o,r!==2&&k(i,"#8f9b78",a,l+.25,c,.27,.28,.13,5)}Rt(i,"#bac0a0",[.79,1.39,0],[.395,1.46,.685],.29),J(i,"#849b74",-.44,.14,-.58,.43,.23,.24)}else if(Lt.id==="beacon"){for(const r of[-.46,.46])for(const o of[-.46,.46])Rt(i,"#78573d",[r*1.35,0,o*1.35],[r,1.55,o],.17);for(const r of[-.5,.5])Rt(i,"#a17c52",[-.55,.32,r],[.48,1.29,r],.11),Rt(i,"#a17c52",[.55,.32,r],[-.48,1.29,r],.11);I(i,"#ac8254",0,1.47,0,1.48,.18,1.48),k(i,"#605c51",0,1.69,0,.67,.45,.35),J(t,"#de763d",0,.36,0,.43,.6,.4),J(t,"#ffd278",.12,.25,.15,.25,.46,.22);for(const r of[-.8,-.5,-.25])I(i,"#968b73",r,.12,1,.23,.24,.6)}const n=Ee(i),s=t.children.length?Ee(t):t;return n.add(s),n.position.set(e.x,0,e.z),Lt.id==="mill"&&s.position.set(1.04,.59,0),Lt.id==="beacon"&&(s.position.y=1.88),{model:n,update(r){Lt.id==="mill"?s.rotation.x=r*.48:Lt.id==="beacon"&&(s.scale.y=1+.14*Math.sin(r*6)+.07*Math.sin(r*9.2))}}}function o_(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){const r=t[n],o=t[s];r.z>i.z!=o.z>i.z&&i.x<r.x+(i.z-r.z)*(o.x-r.x)/(o.z-r.z)&&(e=!e)}return e}function a_(i,t,e){const r=new nu().setFromPoints(i.flat().map(d=>new ht(d.x,d.z))),o=Math.ceil(r.getSize(new ht).x/.25)+2,a=Math.ceil((r.max.y-r.min.y)/.25)+2,c=new Uint8Array(o*a),l=d=>Yt(r.min.x+d%o*.25,r.min.y+Math.floor(d/o)*.25),h=d=>{const g=Math.round((d.x-r.min.x)/.25),_=Math.round((d.z-r.min.y)/.25);return g>=0&&g<o&&_>=0&&_<a?_*o+g:-1};for(let d=0;d<c.length;d++){const g=l(d),_=i.some(p=>o_(g,p)),m=t&&t.containsPoint(new ht(g.x,g.z));(_||m)&&he.every(p=>Ut(g,p)>1.25)&&(c[d]=1)}const u=c.slice();for(let d=0;d<c.length;d++)(!u[d-1]||!u[d+1]||!u[d-o]||!u[d+o])&&(c[d]=0);for(const d of e)d.updateMatrixWorld(!0),d.traverse(g=>{if(!(g instanceof Qt))return;g.geometry.boundingBox||g.geometry.computeBoundingBox();const _=g.geometry.boundingBox.clone().applyMatrix4(g.matrixWorld);if(_.max.y<.38||_.min.y>1.05)return;const m=Math.max(0,Math.ceil((_.min.x-.24-r.min.x)/.25)),p=Math.min(o-1,Math.floor((_.max.x+.24-r.min.x)/.25)),v=Math.max(0,Math.ceil((_.min.z-.24-r.min.y)/.25)),x=Math.min(a-1,Math.floor((_.max.z+.24-r.min.y)/.25));for(let M=v;M<=x;M++)c.fill(0,M*o+m,M*o+p+1)});function f(d,g){const _=Math.max(1,Math.ceil(Ut(d,g)/.1));let m=h(d);if(!c[m])return!1;for(let p=1;p<=_;p++){const v=h(Yt(d.x+(g.x-d.x)*p/_,d.z+(g.z-d.z)*p/_));if(!c[v]||!c[Math.floor(m/o)*o+v%o]||!c[Math.floor(v/o)*o+m%o])return!1;m=v}return!0}return(d,g)=>{const _=h(d),m=h(g);if(!c[_]||!c[m])return[];if(f(d,g))return[g];const p=new Int32Array(c.length).fill(-1),v=[_];p[_]=_;for(let E=0;E<v.length&&p[m]<0;E++){const w=v[E];for(const L of[-1,0,1])for(const B of[-1,0,1]){const y=w%o+B,S=w+L*o+B;y<0||y>=o||!c[S]||p[S]>=0||!c[w+B]||!c[w+L*o]||(p[S]=w,v.push(S))}}if(p[m]<0)return[];const x=[g];for(let E=m;E!==_;E=p[E])x.push(l(E));x.push(l(_)),x.reverse();const M=[];let T=d;for(let E=1;E<x.length;E++)f(T,x[E])||(T=x[E-1],M.push(T));return M.push(g),M}}const Sn=(i,t,e)=>Yt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function Jl(i,t,e){for(let n=0;n<e.length;n++){const s=e[n],r=e[(n+1)%e.length],o=r.x-s.x,a=r.z-s.z,c=t.x*a-t.z*o;if(Math.abs(c)<1e-7)continue;const l=((s.x-i.x)*a-(s.z-i.z)*o)/c,h=((s.x-i.x)*t.z-(s.z-i.z)*t.x)/c;if(l>=0&&h>=0&&h<=1)return{p:Yt(i.x+l*t.x,i.z+l*t.z),edge:n}}throw Error("溪岸未与地形边缘相交")}function c_(i,t,e=!1){const n=[[-9.95,-5.5],[-9.68,-4.2],[-8.83,-3.1],[-8.5,-1.2],[-9.5,.64],[-9.93,2.43],[-9.58,3.7],[-9,4.85],[-8.82,5.8]],s=new Xh(n.map(([P,D])=>new U(P,0,D))),r=[];let o=0;for(let P=0;P<=28;P++){const D=P/28,q=s.getPointAt(D),$=s.getTangentAt(D),z=(e?.76*(1-Math.exp(-((q.z+1.2)**2)/2.6)):0)+.68+.17*Math.sin(3*D*Math.PI+.8)+.07*Math.sin(8*D*Math.PI),K=z*(1+.11*Math.sin(D*13)),ft=Yt(q.x-$.z*z,q.z+$.x*z),ut=Yt(q.x+$.z*K,q.z-$.x*K);r.push({left:ft,right:ut,d:0})}function a(P){const D=P?r[r.length-1]:r[0],q=s.getTangentAt(P?1:0),$=Yt(q.x*(P?1:-1),q.z*(P?1:-1));return{left:Jl(D.left,$,i),right:Jl(D.right,$,i)}}const c=a(!1),l=a(!0);r.unshift({left:c.left.p,right:c.right.p,d:0}),r.push({left:l.left.p,right:l.right.p,d:0}),r.forEach((P,D)=>{D&&(o+=Ut(Sn(P.left,P.right,.5),Sn(r[D-1].left,r[D-1].right,.5))),P.d=o});function h(P,D){const q=[P.p];let $=P.edge;for(;$!==D.edge;)$=($+1)%i.length,q.push(i[$]);return q.push(D.p),q}const u=h(l.left,c.left),f=h(c.right,l.right),d=[u.concat(r.slice(1,-1).map(P=>P.left)),f.concat(r.slice(1,-1).reverse().map(P=>P.right))],g=[],_=[];function m(P,D,q,$,z,K,ft){const ut=new jt(ft);for(const[Mt,bt]of[[P,z],[D,z],[q,K],[P,z],[q,K],[$,K]])g.push(Mt.x,bt,Mt.z),_.push(ut.r,ut.g,ut.b)}for(let P=1;P<r.length;P++){const D=r[P-1],q=r[P];for(const $ of["left","right"]){const z=$==="left"?"right":"left",K=Sn(D[$],D[z],.09),ft=Sn(q[$],q[z],.09);m(D[$],q[$],ft,K,0,-.09,"#9caa6c"),m(K,ft,Sn(q[$],q[z],.23),Sn(D[$],D[z],.23),-.09,-.32,"#a29879")}}for(const P of[c,l]){const D=P.left.p,q=P.right.p,$=z=>Yt(z.x*.96,z.z*.96);m(D,q,$(q),$(D),-.15,-1.48,"#92826b")}const p=new me;p.setAttribute("position",new Kt(g,3)),p.setAttribute("color",new Kt(_,3)),p.computeVertexNormals();const v=new It,x=new Qt(p,new yg({vertexColors:!0,side:Ue}));x.receiveShadow=!0,v.add(x);const M=[],T=[],E=[],w=[],L=[],B=[-.96,-.59,-.13,.34,.68,.96],y=new jt("#91c6bb"),S=new jt("#4c9fad"),H=new jt("#76bbc0");function W(P,D,q=!1){const $=w.length;B.forEach((z,K)=>{const ft=Sn(P.left,P.right,(z+1)/2);M.push(ft.x,D,ft.z),w.push(z),L.push(P.d);const ut=an.smoothstep(Math.abs(z+.09*Math.sin(P.d*.85)),.38,.97),Mt=S.clone().lerp(y,ut*.88);if(q&&Mt.lerp(H,.75),T.push(Mt.r,Mt.g,Mt.b),$&&K){const bt=$+K,Ot=B.length;E.push(bt-Ot-1,bt-1,bt-Ot,bt-1,bt,bt-Ot)}})}r.forEach(P=>W(P,-.111));const j=r[r.length-1],tt=w.length;for(const[P,D]of[[.12,.05],[.24,.32],[.32,.83],[.34,1.36]]){const q=$=>Yt($.x+P*$.x/12,$.z+P*$.z/9);W({left:q(j.left),right:q(j.right),d:o+D},-.111-D,!0)}const V=new me,et=new Kt(M,3);et.setUsage(uf),V.setAttribute("position",et),V.setAttribute("color",new Kt(T,3)),V.setIndex(E),V.computeVertexNormals();const Z=new Qt(V,new Ge({vertexColors:!0,flatShading:!0,roughness:.85,side:Ue}));Z.receiveShadow=!0,v.add(Z);for(const[P,D,q]of[[4,-.74,.31],[5,-.8,.16],[9,.85,.25],[17,.56,.29],[18,.72,.17],[23,-.86,.39],[24,-.65,.18],[28,.85,.25]]){const $=r[P],z=Sn($.left,$.right,(D+1)*.5);if(De(t,"#909987",z.x,-.07,z.z,q,.52*q,q*.76),P%2===0){const K=D<0?$.left:$.right;for(let ft=0;ft<3;ft++){const ut=k(t,"#899958",K.x+.06*ft,.13,K.z+.04*ft,0,.045,.26+.08*ft,3);ut.rotation.z=.16*(ft-1)}}}const _t=[];if(e)for(const[P,D]of[[4,1],[20,0],[24,1],[26,0]]){const q=r[P],$=D?q.right:q.left;for(let Mt=0;Mt<5;Mt++){const bt=Mt*2.4,Ot=$.x+.23*Math.cos(bt),Vt=$.z+.24*Math.sin(bt),st=.5+.09*(Mt%3);k(t,"#70814c",Ot,st/2-.07,Vt,.018,.025,st,5),k(t,"#88673e",Ot,st-.07,Vt,.048,.048,.18,6);const R=k(t,"#899b58",Ot+.06,.15,Vt,0,.044,.49,3);R.rotation.z=.26*Math.cos(bt)}if(P!==20&&P!==24)continue;const z=new It;J(z,"#788749",0,.09,0,.13,.1,.19),J(z,"#92a55b",0,.14,.13,.15,.09,.12);for(const Mt of[-1,1])J(z,"#536a42",Mt*.13,.055,-.08,.095,.065,.14),J(z,"#40503b",Mt*.082,.211,.16,.03,.029,.028);const K=Ee(z);v.add(K);const ft=Sn(q.left,q.right,D?1.12:-.12),ut=r[P+1];_t.push({model:K,start:ft,end:Sn(ut.left,ut.right,D?1.13:-.13)})}return{land:d,rimArcs:[u,f],model:v,update(P){_t.forEach(({model:D,start:q,end:$},z)=>{const K=(P+z*2.6)%12,ft=K>=6,ut=Math.min(1,K%6/.38),Mt=ft?1-ut:ut;D.position.set(q.x+($.x-q.x)*Mt,.012+.24*Math.sin(Math.PI*ut),q.z+($.z-q.z)*Mt),D.rotation.y=Math.atan2($.x-q.x,$.z-q.z)+(ft?Math.PI:0)});for(let D=0;D<w.length;D++){const q=w[D],$=L[D],z=1-.64*q*q,K=.026*Math.sin($*3.9-P*3.6+q*1.7)+.012*Math.sin($*6-P*4.5-q*2.1);D<tt?et.setY(D,M[D*3+1]+K*z):et.setZ(D,M[D*3+2]+K*z*.8)}et.needsUpdate=!0}}}const Es=[Yt(-2.1,6.65),Yt(7.4,3.85)],l_=i=>Es.some(t=>Ut(i,t)<1.45);function $l(i,t){const e=new It,n=J(e,t,.21*i,0,.11,.25,.045,.21);return n.rotation.y=-.34*i,J(e,t,.14*i,0,-.13,.17,.039,.14),J(e,"#efd186",.28*i,.028,.13,.09,.021,.069),Ee(e)}function h_(i){const t=new It;J(t,"#605046",0,0,0,.048,.055,.2);const e=Ee(t),n=$l(-1,i),s=$l(1,i);return e.add(n,s),e.scale.setScalar(.42),{model:e,flap(r){n.rotation.z=-r,s.rotation.z=r}}}function Ho(i){const t=i?"#bd693a":"#e9d7af",e=i?"#f0d2a3":"#fff0cf",n=new It,s=new It,r=new It;J(n,t,0,.3,0,i?.25:.3,.3,i?.55:.38);for(const l of[-1,1])if(J(n,t,l*.18,.2,-.17,.16,.22,.2),J(n,i?"#694538":e,l*.17,.087,.24,.098,.09,.16),J(s,"#403830",l*.137,.055,.147,.038,.046,.035),i)k(s,t,l*.13,.22,-.04,0,.113,.29,3);else{const h=J(s,t,l*.118,.32,-.03,.084,.28,.074);h.rotation.z=-l*.19;const u=J(s,"#d89f91",l*.135,.34,.025,.043,.186,.032);u.rotation.z=-l*.19}if(J(s,t,0,0,0,.23,.215,.22),J(s,e,0,-.07,.17,.15,.11,i?.22:.11),J(s,"#584236",0,-.045,i?.34:.26,.052,.04,.048),i){const l=J(r,t,0,.1,-.26,.19,.17,.43);l.rotation.x=.24,J(r,e,0,.185,-.58,.13,.12,.2)}else J(r,e,0,.055,-.05,.15,.15,.15);const o=Ee(n),a=Ee(s),c=Ee(r);return a.position.set(0,i?.53:.57,i?.37:.24),c.position.set(0,.32,i?-.42:-.32),o.add(a,c),{model:o,head:a,tail:c}}function u_(i){const t=new It,e=[Ho(!1),Ho(!1)],n=Ho(!0);e[0].model.scale.setScalar(.6),e[1].model.scale.setScalar(.46),n.model.scale.setScalar(.6);const s=[];for(const a of i)if(a.z>-3&&s.every(c=>Ut(a,c)>3.6)&&s.push(a),s.length===4)break;const r=s.map((a,c)=>h_(["#c77b38","#b785c1","#e2b448","#79a9c0"][c]));for(const a of[...e,n,...r])t.add(a.model);function o(a){e.forEach((u,f)=>{const d=(a+f*2.4)%10,g=d<5?0:1,_=d-g*5,m=Math.min(1,_/1.5),p=Math.abs(Math.sin(m*2*Math.PI)),v=g?1-m:m;u.model.position.set(Es[0].x+(v-.5)*1.18+f*.46,.015+.18*p,Es[0].z+f*.51+v*.23),u.model.rotation.y=(g?-1.76:1.38)+.12*Math.sin(a+f),u.model.rotation.x=-.15*Math.sin(m*4*Math.PI),u.head.rotation.y=m===1?.47*Math.sin(2*a+f):0,u.head.rotation.x=.12*Math.sin(a*2.1+f)});const c=a%14,l=Math.min(1,c%7/2.8),h=c<7?l:1-l;n.model.position.set(Es[1].x+.55*h,.015+.042*Math.abs(Math.sin(l*4*Math.PI)),Es[1].z+.94*h),n.model.rotation.y=c<7?.53:.53+Math.PI,n.head.rotation.y=l===1?.55*Math.sin(a*1.5):0,n.tail.rotation.y=.35*Math.sin(a*2.6),r.forEach((u,f)=>{const d=a*1.8+f*1.67,g=s[f];u.model.position.set(g.x+.48*Math.sin(d),.79+.18*Math.sin(d*1.4),g.z+.32*Math.sin(2*d)),u.model.rotation.y=Math.atan2(.48*Math.cos(d),.64*Math.cos(2*d)),u.flap(.66+.62*Math.sin(a*15.3+f))})}return o(0),{model:t,update:o}}function f_(i){const t=Ee(i),e=t.children[0],n=e.geometry,s=n.getAttribute("position");n.morphTargetsRelative=!0,n.morphAttributes.position=[Math.sin,Math.cos].map(o=>{const a=new Float32Array(s.count*3);for(let c=0;c<s.count;c++){const l=Math.max(0,s.getY(c)-.48),h=s.getX(c)*.42+s.getZ(c)*.31,u=.049*l*l*o(h);a[c*3]=u*.42,a[c*3+2]=u}return new en(a,3)}),e.updateMorphTargets();const r=e.morphTargetInfluences;return{model:t,update(o){const a=o*1.85,c=.8+.2*Math.sin(o*.7);r[0]=Math.cos(a)*c,r[1]=Math.sin(a)*c}}}let Ds=17;function Ie(){return Ds=Ds*1664525+1013904223>>>0,Ds/4294967296}function Vo(i,t,e,n,s){const r=[],o=t.map((c,l)=>{const h=t[Math.max(0,l-1)],u=t[Math.min(t.length-1,l+1)],f=Ut(h,u)||1;return[Yt(c.x-(u.z-h.z)*e/f,c.z+(u.x-h.x)*e/f),Yt(c.x+(u.z-h.z)*e/f,c.z-(u.x-h.x)*e/f)]});for(let c=1;c<o.length;c++)for(const l of[o[c-1][0],o[c][0],o[c][1],o[c-1][0],o[c][1],o[c-1][1]])r.push(l.x,s,l.z);const a=new me;a.setAttribute("position",new Kt(r,3)),a.computeVertexNormals(),i.add(new Qt(a,new Ge({color:n,side:Ue})))}function d_(i,t){const e=new It,n=tn[tn.length-1],s=tn[tn.length-2];e.position.set(n.x,0,n.z),e.rotation.y=Math.atan2(s.x-n.x,s.z-n.z),i.add(e),e.scale.setScalar(.72),_c(e,t)}function p_(i=!0){Ds=17;const t=new It,e=new It,n=iu(),s=n.flatMap((x,M)=>{const T=n[(M+n.length-1)%n.length],E=n[(M+1)%n.length];return[0,.25,.5,.75,1].map(w=>{const L=.18*(1-w)**2,B=.18*w**2;return Yt(x.x+L*(T.x-x.x)+B*(E.x-x.x),x.z+L*(T.z-x.z)+B*(E.z-x.z))})}),r=[],o=[];function a(x,M,T,E){r.push(...x,...M,...T);const w=new jt(E);for(let L=0;L<3;L++)o.push(w.r,w.g,w.b)}const c=Hg,l=["outpost","mill"].includes(Lt.id)?c_(s,t,Lt.id==="mill"):{land:[s],rimArcs:[[...s,s[0]]],model:new It,update:x=>{}};for(const x of l.land){const M=Vn.triangulateShape(x.map(T=>new ht(T.x,T.z)),[]);for(const[T,E,w]of M){const L=x[T],B=x[E],y=x[w];a([L.x,0,L.z],[y.x,0,y.z],[B.x,0,B.z],Lt.grass)}}for(const x of l.rimArcs)for(let M=0;M<x.length-1;M++){const T=x[M],E=x[M+1],w=[T.x,0,T.z],L=[E.x,0,E.z],B=[E.x*.995,-.38,E.z*.995],y=[T.x*.995,-.38,T.z*.995];a(w,L,B,Lt.id==="stones"?"#a29489":Lt.id==="beacon"?"#98a6b1":"#85965f"),a(w,B,y,Lt.id==="stones"?"#a29489":Lt.id==="beacon"?"#98a6b1":"#83945d");const S=[T.x*.96,-ka,T.z*.96],H=[E.x*.96,-ka,E.z*.96],W=c[Math.floor(M/18)%c.length];a(y,B,H,W),a(y,H,S,W)}const h=new me;h.setAttribute("position",new Kt(r,3)),h.setAttribute("color",new Kt(o,3)),h.computeVertexNormals();const u=new Qt(h,new Ge({vertexColors:!0,flatShading:!0,side:Ue}));u.receiveShadow=!0,u.castShadow=!0,Ds=Lt.seed;for(const x of Ns)Vo(t,x.points,.87,br[0],.04),Vo(t,x.points,.77,br[1],.052),Vo(t,x.points,.6,br[2],.058);if(Ns.length>1&&k(t,br[2],tn[0].x,.054,tn[0].z,.78,.78,.012,24),Lt.id==="stones")qg(t);else for(let x=0;x<105;x++){const M=tn[Math.floor(Ie()*tn.length)];J(t,Lt.id==="beacon"?"#a5a9ac":x%2?"#c4a974":"#f0d8a8",M.x+(Ie()-.5)*1.1,.069,M.z+(Ie()-.5)*1.1,.08+Ie()*.09,.018,.07)}const f=["mill","outpost"].includes(Lt.id)?new nu(new ht(-9.65,-1.84),new ht(-7.35,-.56)):null;if(f){for(let x=0;x<11;x++)I(t,x%2?"#bc925c":"#cba16a",-9.55+x*.21,.14,-1.2,.19,.15,1.64);for(const x of[-2.01,-.39]){I(t,"#906f45",-8.5,.47,x,2.31,.11,.12);for(const M of[-9.32,-7.74])I(t,"#866240",M,.34,x,.16,.7,.16)}}const d=[];if(Lt.id==="outpost"){const x=M=>(Lt.id==="outpost"||Ut(M,ru)>2)&&he.every(T=>Ut(M,T)>1.42)&&Ut(Ae(Wo(M)),M)>1.65&&!(M.x<-6.4&&M.x>-11.1&&Math.abs(M.z+1.2)<1.5);for(let M=0;M<210;M++){const T=(Ie()-.5)*28,E=(Ie()-.5)*17;if((T/14.2)**2+(E/9)**2>.89||!x(Yt(T,E))||Math.hypot(T-10.8,E+3)<2.5||Math.hypot(T+11.9,E+1)<2)continue;const w=l_(Yt(T,E));if((E<-4||T<-10||T>9||E>5.7)&&Ie()>.28){const L=(.57+Ie()*.68)*(E>4?.78:1),B=Ie();!w&&(Lt.id==="outpost"||he.every(y=>Ut(y,Yt(T,E))>2.35))&&Is(e,T,E,L,B)}else if(Ie()>.65){const L=t.children.length;for(let B=0;B<3;B++)De(t,B%2?"#9da697":"#aeb5a3",T+Ie()*.42,.15,E+Ie()*.4,.26+Ie()*.32,.24+Ie()*.36,.3);w&&t.remove(...t.children.slice(L))}else{const L=t.children.length;J(t,"#71975a",T,.22,E,.43,.31,.38);for(let B=0;B<3;B++)J(t,"#eed28a",T+Ie()*.42,.35,E+Ie()*.4,.074,.085,.07);w?t.remove(...t.children.slice(L)):d.push(Yt(T,E))}}for(let M=0;M<140;M++){const T=(Ie()-.5)*27,E=(Ie()-.5)*16;if(!((T/14)**2+(E/8.7)**2>.94||!x(Yt(T,E))))for(let w=0;w<3;w++){const L=k(t,M%4?"#8fa75f":"#d4bc6a",T+w*.065,.09,E,0,.045,.22+w*.042,3);L.rotation.z=(w-1)*.28}}for(let M=0;M<9;M++){const T=M*Math.PI/8;De(t,M%2?"#7a8873":"#909780",-12.1,.25+Math.sin(T)*1.56,-1+Math.cos(T)*1.17,.78,.62,.58)}De(t,"#344b42",-12.45,.68,-1,.48,1.06,1.18);for(const[M,T,E]of[[-5.8,-5.05,2.3],[.2,6.35,2.7],[5.7,-4.65,1.4]])if(!(Lt.id!=="outpost"&&![0,.5,1].every(w=>x(Yt(M+w*E,T))))){for(let w=0;w<=3;w++)I(t,"#9a7952",M+w*E/3,.37,T,.13,.72,.13);for(const w of[.26,.56])I(t,"#b99462",M+E/2,w,T,E,.096,.1)}}else Xg(t);s_(t,l.land),d_(t,i);const g=Ee(t),_=kg(Lt.id);_&&g.add(_.model);const m=["mill","stones","beacon"].includes(Lt.id)?r_():void 0;m&&g.add(m.model);const p=e.children.length?f_(e):void 0;p&&g.add(p.model);const v=Lt.id==="outpost"?u_(d):void 0;return v&&g.add(v.model),g.add(u,l.model),{findHeroPath:a_(l.land,f,m?[t,e,m.model]:[t,e]),rim:s,model:g,update(x){_==null||_.update(x),m==null||m.update(x),p==null||p.update(x),l.update(x),v==null||v.update(x)}}}const Ql=i=>{i.add(new tu(16774617,10332300,1.85));const t=new eu(16769975,2.35);return t.position.set(-9,20,12),i.add(t),t},th=Math.atan2(30,15),eh=.8;function nh(i,t,e){return new Qt(i,new Xn({uniforms:{tint:{value:new jt(t)}},transparent:!0,depthTest:e,depthWrite:!1,vertexShader:`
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
      }`}))}class m_{constructor(t,e){this.host=t,this.renderer=new H1({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.scene=new Ua,this.camera=new Rs,this.waveMarkers=[],this.entrances=(Gn.length?Gn:[Ns[0]]).map(g=>g.points[0]),this.callWave=()=>{},this.markers=[],this.structures=he.map(()=>null),this.keys=he.map(()=>""),this.icons={},this.pools=new Map,this.counts=new Map,this.resources=new Map,this.lastEnvironmentTime=-1,this.ray=new Eg,this.plane=new zn(new U(0,1,0),0),this.pointer=new Map,this.moved=!1,this.previewRange=0,this.anchor=(g,_)=>{},this.dismiss=()=>{},this.selected=-1,this.ground=g=>{},this.heroSelected=!1,this.selectHero=()=>{},this.heroPosition=null,this.select=g=>{},this.hover=null,this.aim=!1,this.battleControls={angle:0,zoomCenter:new ht,camera:this.camera},this.introElapsed=null,this.townControls={angle:0,zoomCenter:new ht,camera:new Rs(-12,12,7,-7,.1,100)},this.environment=p_(!e),this.feedback=new e_(t,this.camera);const n=this.renderer;n.setPixelRatio(Math.min(devicePixelRatio,1.65)),n.setClearColor(0,0),n.shadowMap.enabled=!0,n.shadowMap.type=gh;const s=n.domElement;s.id="battlefield",this.host.prepend(s);const r=new Ua;Ql(r);const o=new Rs(-1.7,1.7,1.7,-1.7,.1,40);n.setSize(156,156,!1);for(const g of[...Object.keys(ue),...Nr,"goblin","wolf","orc","bat","stone","king"]){let _=Yo(g)?yr(!0,"soldier",1,void 0,g):g in ue?Gl(g):Xl(g);r.add(_);const m=new ds().setFromObject(_),p=m.getCenter(new U),v=m.getSize(new U).length()*.425;o.left=o.bottom=-v,o.top=o.right=v,o.position.copy(p).add(new U(3,2.3,5)),o.lookAt(p),o.updateProjectionMatrix(),n.render(r,o),this.icons[g]=s.toDataURL(),r.remove(_)}const a=Ql(this.scene);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-19,right:19,top:18,bottom:-18}),a.shadow.bias=-7e-4,a.shadow.normalBias=.035,this.scene.add(this.environment.model);const c=new Qt(new ls(150,150),new Mg({opacity:.18}));c.rotation.x=-Math.PI/2,c.position.y=-ka-.04,c.receiveShadow=!0,this.scene.add(c),he.forEach((g,_)=>{const m=new It;k(m,"#8b876c",0,.092,0,.99,1.04,.18,8),k(m,"#ded0a6",0,.2,0,.9,.97,.14,8),k(m,"#afa784",0,.282,0,.72,.75,.04,8);const p=Ee(m);p.position.set(g.x,0,g.z),this.scene.add(p);const v=document.createElement("button");v.className="marker",v.setAttribute("aria-label","建造点 "+(_+1)),v.textContent="+",t.append(v),v.onclick=x=>{const M=v.getBoundingClientRect(),T=Math.hypot(x.clientX-M.left-M.width/2,x.clientY-M.top-M.height/2);x.detail&&T>8&&this.hitsHero(x.clientX,x.clientY,8)?this.selectHero():this.select(_)},this.markers.push(v)});for(let g=0;g<this.entrances.length;g++){const _=document.createElement("button");_.type="button",_.className="wave-entry",_.hidden=!0,_.onclick=()=>this.callWave(),t.append(_),this.waveMarkers.push(_)}const l=new An({color:16374386,transparent:!0,opacity:.85,depthWrite:!1});this.ring=new Qt(new hs(.978,1,80),l),this.ring.rotation.x=-Math.PI/2,this.scene.add(this.ring);for(const g of Nr)this.resources.set(g,yr(!0,"soldier",1,void 0,g));const h=new It;Dg(h,0,0,0,"#49869a"),this.resources.set("rallyFlag",Ee(h));for(const g of["soldier","pike","hammer"])this.resources.set(g,yr(!1,g));const u=new It,f=new ls(1,1);for(const g of[3426361,9820787]){const _=nh(f,g,!1);_.renderOrder=10+u.children.length,u.add(_)}this.resources.set("allyBar",u);const d=new An({color:16776688});for(const g of Object.keys(ii)){const _=Ee(Xl(g)),m=_.clone();m.traverse(p=>{p instanceof Qt&&(p.material=d)}),this.resources.set(g,_),this.resources.set("white-"+g,m)}for(const[g,_]of Object.entries({arrow:12753478,mage:12814591,cannon:4279883}))this.resources.set(g,new Qt(new Kr(g==="arrow"?.082:.15),new An({color:_})));for(const[g,_]of Object.entries({blast:16747060,burst:16756038,heal:7332003,kill:16768113,build:16504193,shield:9165294,move:12971681,leak:16737619})){const m=new Qt(new hs(.8,1,28),new An({color:_,side:Ue,transparent:!0,depthWrite:!1}));m.rotation.x=-Math.PI/2,this.resources.set("fx"+g,m)}for(const[g,_]of[["bar",4540736],["health",13588807]]){const m=nh(f,_,!0);m.renderOrder=g==="bar"?8:9,this.resources.set(g,m)}this.inputs(),this.camera.zoom=1.15,new ResizeObserver(()=>this.resize()).observe(t),this.resize()}selectAnchor(t){const e=this.markers[t];e&&this.anchor(parseFloat(e.style.left)||50,parseFloat(e.style.top)||50)}hitsHero(t,e,n){if(!this.heroPosition||this.aim||this.heroSelected||this.host.classList.contains("mission-home"))return!1;const s=this.heroPosition,r=this.host.getBoundingClientRect(),o=new U(s.x,.07,s.z).project(this.camera),a=new U(s.x,.07+1.8*Fe,s.z).project(this.camera),c=r.left+(1+o.x)*r.width/2,l=r.top+(1-a.y)*r.height/2,h=r.top+(1-o.y)*r.height/2,u=Math.max(n,(h-l)*.45+n*.35);return Math.hypot(t-c,e-an.clamp(e,l,h))<=u}findHeroPath(t,e){return this.environment.findHeroPath(t,e)}drawTown(t,e){(this.town??(this.town=$g())).render(this.renderer,t,e,this.townControls)}frameMissionPreview(){this.camera.zoom=.765,this.battleControls.zoomCenter.x=.36/this.camera.zoom,this.resize()}startBattleIntro(){this.introElapsed=matchMedia("(prefers-reduced-motion: reduce)").matches?eh:0}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.feedback.resize(t,e,this.renderer.getPixelRatio()),this.updateCamera(t/e))}updateCamera(t){const e=th+this.battleControls.angle,n=Math.cos(e),s=Math.sin(e),r=Math.max(...this.environment.rim.map(c=>Math.abs(c.x*n-c.z*s))),o=Math.max(25.42,2*r/(.92*t));Object.assign(this.camera,{left:(this.battleControls.zoomCenter.x-1)*o*t/2,right:(this.battleControls.zoomCenter.x+1)*o*t/2,top:(this.battleControls.zoomCenter.y+1)*o/2,bottom:(this.battleControls.zoomCenter.y-1)*o/2,near:.1,far:100});const a=Math.hypot(30,15);this.camera.position.set(a*Math.sin(e),.11+a*Math.tan(an.degToRad(34.5)),a*Math.cos(e)),this.camera.lookAt(0,.11,0),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}point(t,e){const n=this.host.getBoundingClientRect();this.ray.setFromCamera(new ht((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.camera);const s=new U;return this.ray.ray.intersectPlane(this.plane,s),Yt(s.x,s.z)}inputs(){const t=this.renderer.domElement,e=p=>p instanceof HTMLElement?p.dataset.townRoute:void 0;for(const p of Array.from(document.querySelectorAll("[data-town-route]")))p.onclick=v=>{v.detail===0&&(location.hash=p.dataset.townRoute)};const n=()=>this.host.classList.contains("town-open"),s=()=>this.host.classList.contains("mission-home")&&!n(),r=()=>n()?this.townControls:this.battleControls,o=()=>{n()||this.updateCamera(this.host.clientWidth/this.host.clientHeight)},a=p=>p===t||!!e(p)||p instanceof Element&&!!p.closest(".marker, .wave-entry");this.host.addEventListener("contextmenu",p=>{a(p.target)&&p.preventDefault()}),this.host.addEventListener("wheel",p=>{if(p.target!==t&&!e(p.target)&&!(p.target instanceof Element&&p.target.closest(".marker"))||(p.preventDefault(),s()))return;this.introElapsed=null;const v=this.host.getBoundingClientRect(),x=p.deltaMode===WheelEvent.DOM_DELTA_LINE?16:p.deltaMode===WheelEvent.DOM_DELTA_PAGE?v.height:1,M=r(),T=M.camera.zoom,E=an.clamp(T*Math.exp(-p.deltaY*x*.0018),.6,3);if(T===E)return;const w=1/T-1/E;M.zoomCenter.x+=((p.clientX-v.left)/v.width*2-1)*w;const L=n()?document.getElementById("town-page").clientHeight/2:v.height/2;M.zoomCenter.y+=2*(L-(p.clientY-v.top))/v.height*w,M.zoomCenter.clampScalar(-.9,.9),M.camera.zoom=E,o(),this.aim&&(this.hover=this.point(p.clientX,p.clientY))},{passive:!1});const c=p=>Ns.some(({points:v})=>v.slice(1).some((x,M)=>{const T=v[M],E=x.x-T.x,w=x.z-T.z,L=Math.max(0,Math.min(1,((p.x-T.x)*E+(p.z-T.z)*w)/(E*E+w*w||1)));return Math.hypot(p.x-T.x-L*E,p.z-T.z-L*w)<.96}));let l=null,h=0,u=0;const f=new Map;let d=null;const g=()=>{if(d=null,f.size!==2)return;const[p,v]=[...f.values()],x=r();d={span:Math.max(1,Ut(p,v)),bearing:Math.atan2(v.z-p.z,v.x-p.x),zoom:x.camera.zoom,yaw:x.angle,center:x.zoomCenter.clone()}},_=p=>p.target===t||!!e(p.target)||p.target===document.body;document.body.addEventListener("pointerdown",p=>{if(p.pointerType==="mouse"&&p.button===2){if(s()||!a(p.target))return;p.preventDefault(),this.introElapsed=null,t.setPointerCapture(p.pointerId),this.pointer.set(p.pointerId,Yt(p.clientX,p.clientY)),this.moved=!0,l="pan",h=p.clientX,u=p.clientY;return}if(p.button!==0||((_(p)||p.target instanceof Element&&p.target.closest(".marker"))&&(this.introElapsed=null),!_(p)))return;p.target.setPointerCapture(p.pointerId),this.pointer.set(p.pointerId,Yt(p.clientX,p.clientY)),this.moved=this.pointer.size>1,p.pointerType==="touch"&&(f.set(p.pointerId,Yt(p.clientX,p.clientY)),g());const v=this.point(p.clientX,p.clientY),x=n()||p.target!==t||!c(v)&&he.every(M=>Ut(M,v)>=1.15);l=null,x&&!this.moved&&!this.aim&&this.selected<0&&(s()?l=p.pointerType==="mouse"&&p.shiftKey?null:"rotate":p.pointerType==="mouse"?l=p.shiftKey?"pan":"rotate":l=p.shiftKey?"rotate":"pan",h=p.clientX,u=p.clientY)}),document.body.addEventListener("pointermove",p=>{p.target===t&&(this.hover=this.point(p.clientX,p.clientY));const v=r(),x=this.pointer.get(p.pointerId);if(x){if(f.has(p.pointerId)&&f.set(p.pointerId,Yt(p.clientX,p.clientY)),d){const[M,T]=[...f.values()];v.angle=d.yaw+Math.atan2(T.z-M.z,T.x-M.x)-d.bearing,s()||(v.camera.zoom=an.clamp(d.zoom*Ut(M,T)/d.span,.6,3),v.zoomCenter.copy(d.center).multiplyScalar(d.zoom/v.camera.zoom)),o();return}if(Ut(x,Yt(p.clientX,p.clientY))>=6&&(this.moved=!0),this.moved&&l){const M=this.host.clientWidth,T=this.host.clientHeight,E=p.clientX-h,w=p.clientY-u;l==="rotate"?v.angle-=E*Math.PI/M:(v.zoomCenter.x-=2*E/(M*v.camera.zoom),v.zoomCenter.y+=2*w/(T*v.camera.zoom),v.zoomCenter.clampScalar(-.9,.9)),h=p.clientX,u=p.clientY,o()}}});const m=p=>{this.pointer.delete(p.pointerId)&&(f.delete(p.pointerId)&&g(),this.moved=!0,l=null)};document.body.addEventListener("pointercancel",m),document.body.addEventListener("lostpointercapture",m),document.body.addEventListener("pointerup",p=>{if(!this.pointer.delete(p.pointerId)||(f.delete(p.pointerId)&&g(),l=null,this.moved))return;if(n()){let T=e(p.target);if(!T&&p.target===t&&this.town){const E=t.getBoundingClientRect();this.ray.setFromCamera(new ht(2*(p.clientX-E.left)/E.width-1,1-2*(p.clientY-E.top)/E.height),this.townControls.camera),T=this.town.pick(this.ray)}T&&(location.hash=T);return}const v=this.point(p.clientX,p.clientY),x=p.target===t&&(v.x/15)**2+(v.z/9.5)**2<=1,M=x?he.findIndex(T=>Ut(T,v)<1.15):-1;if(this.aim){x?this.ground(v):this.dismiss();return}if(p.target===t&&this.hitsHero(p.clientX,p.clientY,p.pointerType==="mouse"?20:26)){this.selectHero();return}if(M>=0){this.select(M);return}if(this.selected>=0){c(v)&&x?this.ground(v):this.dismiss();return}if(this.heroSelected&&p.target===t){this.ground(v);return}})}take(t){let e=this.pools.get(t);e||(e=[],this.pools.set(t,e));const n=this.counts.get(t)||0;if(this.counts.set(t,n+1),!e[n]){e[n]=this.resources.get(t).clone();const s=e[n];t.startsWith("fx")&&s instanceof Qt&&(s.material=s.material.clone()),this.scene.add(s)}return e[n].visible=!0,e[n]}drawAllyBar(t,e,n,s){if(this.host.classList.contains("mission-home"))return;const r=(this.camera.top-this.camera.bottom)/(this.camera.zoom*this.host.clientHeight),o=an.clamp((s?1.4:1)/r,s?28:20,s?48:34),a=s?6:5,c=this.take("allyBar");c.quaternion.copy(this.camera.quaternion),c.position.set(t.x,.07,t.z),c.translateY(-(a/2+1)*r);const[l,h]=c.children,u=(o-2)*an.clamp(e/n,0,1);l.scale.set(o*r,a*r,1),h.scale.set(u*r,(a-1.5)*r,1),h.position.x=(u-o+2)*r/2}updateWaveMarkers(t){const n=t.phase==="rest"||t.phase==="ready"?Bn[t.wave].reduce((o,a)=>o+a[1],0):0,s=this.entrances.length,r=t.phase==="rest"?String(Math.max(0,Math.ceil(t.rest))):"";this.waveMarkers.forEach((o,a)=>{const c=(a-t.seq%s+s)%s;if(o.hidden=c>=n,o.hidden)return;const l=this.entrances[a],h=new U(l.x,.5,l.z).project(this.camera);o.style.left=`clamp(24px, ${(h.x+1)*50}%, calc(100% - 24px))`,o.style.top=`clamp(46px, ${(1-h.y)*50}%, calc(100% - 7px))`,o.style.setProperty("--remaining",(t.phase==="rest"?t.rest/ae.rest:1)*100+"%"),o.disabled=t.paused,o.textContent!==r&&(o.textContent=r);const u="入口 "+(a+1)+"，"+(r?"剩余 "+r+" 秒，提前":"")+"开始第 "+(t.wave+1)+" 波";o.title!==u&&(o.title=u,o.setAttribute("aria-label",u))})}draw(t,e){if(this.introElapsed!==null){this.introElapsed+=e;const a=an.smoothstep(this.introElapsed,0,eh);this.battleControls.angle=-th*a,this.camera.zoom=an.lerp(1.15,1.38,a),this.battleControls.zoomCenter.x=.05*a/this.camera.zoom,this.updateCamera(this.host.clientWidth/this.host.clientHeight),a===1&&(this.introElapsed=null)}this.feedback.shakeCamera(),this.host.classList.contains("mission-home")||this.updateWaveMarkers(t),t.time!==this.lastEnvironmentTime&&(this.environment.update(t.time),this.lastEnvironmentTime=t.time),this.counts.clear(),he.forEach((a,c)=>{const l=t.slots[c],h=l?l.type+l.level+(l.branch??""):"";if(this.keys[c]!==h){const d=this.structures[c];if(d&&(this.scene.remove(d),d.traverse(g=>{g instanceof Qt&&g.geometry.dispose()})),this.structures[c]=null,l){const g=Ee(Gl(l.type,l.level,l.branch));g.scale.setScalar(hh),g.position.set(a.x,.28,a.z),this.structures[c]=g,this.scene.add(g)}this.keys[c]=h}const u=new U(a.x,l?1.15:.39,a.z).project(this.camera),f=this.markers[c];c===this.selected&&this.anchor((u.x+1)*50,(1-u.y)*50),f.style.left=(u.x+1)*50+"%",f.style.top=(1-u.y)*50+"%",f.classList.toggle("built",!!l),f.classList.toggle("chosen",c===this.selected),f.classList.toggle("off",this.aim),f.title=(l?l.branch===void 0?ue[l.type].name:Ts[l.type][l.branch].name:"建造点")+" "+(c+1)});const n=this.selected>=0&&!this.aim,s=this.aim?this.hover:he[this.selected];if(this.ring.visible=!!s&&(n||this.aim),this.ring.visible&&s){this.ring.position.set(s.x,.12,s.z);const a=t.slots[this.selected];this.ring.scale.setScalar(this.aim?3:a?Fr(a):this.previewRange||1.2)}if(this.host.classList.contains("mission-home")){this.heroPosition=null,this.renderer.render(this.scene,this.camera);return}for(const a of t.enemies){const c=this.feedback.contact(a.id),l=this.take(c&&c.age<.075?"white-"+a.type:a.type);if(l.position.set(a.p.x,(a.type==="bat"?1.05:.07)+Math.abs(Math.sin(t.time*7+a.id))*.07,a.p.z),l.rotation.y=a.facing,this.feedback.pose(l,c),a.hp<a.max||a.type==="king"){const h=a.type==="king"?3.4:a.type==="stone"?2:1.6;for(const u of["bar","health"]){const f=this.take(u);f.position.copy(l.position),f.position.y+=h*Fe+(u==="health"?.009:0),f.quaternion.copy(this.camera.quaternion),f.scale.set((u==="bar"?1:an.clamp(a.hp/a.max,0,1))*Fe,.092,1),u==="health"&&(f.translateX((f.scale.x-Fe)/2),f.translateZ(.015))}}}for(const a of this.feedback.deathPoses()){if(!a.lethal||a.age>=.215)continue;const c=this.take(a.age<.075?"white-"+a.type:a.type);c.position.set(a.p.x,a.type==="bat"?1.05:.07,a.p.z),c.rotation.y=a.facing,this.feedback.pose(c,a)}const r=t.hero;if(this.heroPosition=r.hp>0?r.p:null,r.hp>0){const a=r.p,c=this.take(t.heroId);if(c.position.set(a.x,.07,a.z),c.scale.setScalar(Fe),c.rotation.y=r.facing,Wl(c,t.heroId==="forge"?"hammer":t.heroId==="frost"?"pike":"soldier",r,t.time),this.drawAllyBar(a,r.hp,t.profile.hp,!0),this.heroSelected){const l=this.take("fxmove");l.material.opacity=1,l.position.set(a.x,.09,a.z),l.scale.setScalar(.88*Fe)}}const o=new Set;t.armies.forEach(a=>{var u;if(a.march&&!o.has(a.home)){o.add(a.home);const f=Ae(a.march.goal,a.march.goalLane),d=this.take("rallyFlag");d.position.set(f.x,.07,f.z),d.rotation.y=this.camera.rotation.y}if(a.hp<=0)return;const c=(u=t.slots[a.home])==null?void 0:u.branch,l=a.level===1?a.role:a.role+a.level+(c??"");this.resources.has(l)||this.resources.set(l,yr(!1,a.role,a.level,c));const h=this.take(l);h.position.set(a.stance.x,.06,a.stance.z),h.scale.setScalar(.65*Fe),h.rotation.y=a.facing,Wl(h,a.role,a,t.time),this.drawAllyBar(a.stance,a.hp,ae.soldierHP*a.level,!1)});for(const a of t.shots){if(a.type==="barracks")continue;const c=a.t/a.duration,l=a.type+a.level+(a.branch??"");if(!this.resources.has(l)){const u=this.resources.get(a.type);this.resources.set(l,new Qt(u.geometry,new An({color:Wa(a.type,a.level,a.branch)})))}const h=(a.type==="mage"?3:0)+(a.level-1)*2;for(let u=0;u<=h;u++){const f=Math.max(0,c-u*.045),d=this.take(l);d.position.set(a.a.x+(a.b.x-a.a.x)*f,(a.launchHeight??Xo)*(1-f)+.68*Fe*f+(a.type==="cannon"?2.6:.36)*Math.sin(Math.PI*f),a.a.z+(a.b.z-a.a.z)*f);const g=(1-u/(h+1))*(1+.16*(a.level-1));a.type==="arrow"?(d.lookAt(a.b.x,.68*Fe,a.b.z),d.scale.set(.55*g,.55*g,(a.branch===1?5:3.6)*g)):(d.scale.setScalar(g),a.type==="mage"&&a.level>=3&&u>0&&(d.position.x+=.16*Math.cos(12*f+u),d.position.y+=.16*Math.sin(12*f+u)))}}for(const a of t.fx){const c=this.take("fx"+a.type),l=a.age/Ka;c.material.opacity=1-an.smoothstep(l,.22,1),c.position.set(a.p.x,.12+a.age*.15,a.p.z),c.scale.setScalar(.22+(a.type==="blast"?4.5:a.type==="shield"?4:2.2)*.7*(1-(1-l)**3))}this.pools.forEach((a,c)=>{for(let l=this.counts.get(c)||0;l<a.length;l++)a[l].visible=!1}),this.renderer.render(this.scene,this.camera),this.feedback.draw(t.fx)}}const ih={market:{bpm:94,roots:[50,55,52,50,55,57,52,50],melody:[[74,0,76,78,81,0,78,76],[74,71,0,69,71,0,74,0],[76,0,78,81,83,81,0,78],[76,74,0,0,69,0,71,0],[78,81,0,83,86,0,83,81],[81,0,78,76,74,76,0,69],[71,74,76,0,78,76,74,71],[74,0,0,0,0,69,71,0]]},campaign:{bpm:72,roots:[48,53,45,55,48,53,50,55],melody:[[67,0,0,69,72,0,0,0],[69,0,67,0,65,0,0,0],[64,0,67,0,69,0,72,0],[71,0,0,0,67,0,0,0],[72,0,0,74,76,0,0,0],[77,0,76,0,72,0,69,0],[74,0,69,0,65,0,0,0],[67,0,0,0,62,0,0,0]]},garrison:{bpm:86,roots:[50,53,48,55,50,46,48,45],melody:[[69,0,0,65,67,69,0,0],[72,0,69,0,65,0,0,0],[67,0,64,67,72,0,0,0],[70,0,69,0,67,0,0,0],[74,0,72,0,69,0,65,0],[65,0,67,0,70,0,0,0],[72,0,67,0,64,67,0,0],[69,0,64,0,61,0,0,0]]},battle:{bpm:112,roots:[50,50,46,48,50,53,48,45],melody:[[62,0,65,0,69,67,65,0],[62,0,0,65,69,0,72,0],[70,0,65,0,62,0,65,0],[67,0,63,65,67,0,0,0],[69,0,72,0,74,72,69,0],[72,0,69,0,65,0,69,0],[67,0,70,0,72,0,67,0],[69,0,64,0,61,0,0,0]]}};class g_{constructor(){this.scene=null,this.step=0,this.next=0}set(t,e){if(e===this.scene)return;if(window.clearInterval(this.timer),this.bus){const r=this.bus,o=r.context.currentTime;r.gain.cancelScheduledValues(o),r.gain.setTargetAtTime(0,o,.034),window.setTimeout(()=>r.disconnect(),220),this.bus=void 0}if(this.scene=e,!t||!e)return;const n=t.createGain();this.bus=n,n.connect(t.destination),n.gain.setValueAtTime(0,t.currentTime),n.gain.linearRampToValueAtTime(.25,t.currentTime+.35),this.step=0,this.next=t.currentTime+.035;const s=()=>{if(t.state==="running")for(this.next=Math.max(this.next,t.currentTime+.005);this.next<t.currentTime+.2;)this.beat(t,n,e,this.next,this.step++),this.next+=30/ih[e].bpm};s(),this.timer=window.setInterval(s,60)}beat(t,e,n,s,r){const o=ih[n],a=Math.floor(r/8)%8,c=r%8,l=o.roots[a],h=o.melody[a][c],u=30/o.bpm;function f(d,g,_,m,p,v=0){const x=t.createOscillator(),M=t.createGain();x.type=m,x.frequency.setValueAtTime(440*2**((d-69)/12),s),v&&x.frequency.exponentialRampToValueAtTime(v,s+g),M.gain.setValueAtTime(1e-4,s),M.gain.exponentialRampToValueAtTime(_,s+p),M.gain.exponentialRampToValueAtTime(1e-4,s+g),x.connect(M).connect(e),x.onended=()=>{x.disconnect(),M.disconnect()},x.start(s),x.stop(s+g+.01)}n==="market"?(h&&(f(h,u*1.9,.32,"triangle",.013),f(h+12,u*.7,.065,"sine",.008)),c%2===0&&f(l+[0,7,12,7][c/2],u*2.2,.2,"sine",.014),(c===3||c===7)&&f(82,.055,.07,"triangle",.004,360)):n==="campaign"?(h&&f(h,u*3.2,.32,"sine",.09),(c===0||c===4)&&f(l-12,u*4.4,.2,"triangle",.11),c%2===0&&f(l+[12,19,24,19][c/2],u*2.3,.17,"triangle",.018)):n==="garrison"?(h&&f(h,u*1.9,.32,"triangle",.065),c%2===0&&f(l+[0,7,12,7][c/2],u*1.8,.21,"sine",.018),(c===0||c===6)&&f(44,.16,.2,"sine",.008,48)):(h&&f(h,u*1.7,.28,"triangle",.035),c%2===0&&f(l-(c===6?5:12),u*1.6,.3,"triangle",.015),[0,3,4,6].includes(c)&&f(41,.17,c===0?.43:.2,"sine",.005,43))}}const __={arrow:["triangle",960,270,.075,3400,.028],mage:["sine",360,1080,.15,0,.036],cannon:["triangle",135,36,.2,950,.065],melee:["triangle",530,160,.08,2600,.03],claw:["sawtooth",260,90,.065,1850,.019],shield:["triangle",740,185,.15,2200,.04],blast:["sawtooth",310,54,.18,1150,.034]},x_={arrow:["triangle",310,78,.085,1700,.053],mage:["sine",790,212,.135,2700,.047],cannon:["triangle",104,34,.205,1250,.074],melee:["square",170,56,.075,2050,.031],claw:["triangle",210,65,.09,1700,.036],shield:["triangle",230,61,.14,1300,.061],blast:["triangle",95,29,.25,1050,.08]};class v_{play(t,e){const[n,s]=e.split("-"),r=(n==="hurt"?x_:__)[s];if(!r)return;const[o,a,c,l,h,u]=r,f=t.currentTime,d=t.createGain(),g=t.createOscillator();if(d.gain.setValueAtTime(1e-4,f),d.gain.exponentialRampToValueAtTime(u,f+.003),d.gain.exponentialRampToValueAtTime(1e-4,f+l),g.type=o,g.frequency.setValueAtTime(a,f),g.frequency.exponentialRampToValueAtTime(c,f+l),g.connect(d).connect(t.destination),g.start(f),g.stop(f+l+.004),g.onended=()=>{g.disconnect(),d.disconnect()},!h)return;if(!this.noise){this.noise=t.createBuffer(1,Math.ceil(t.sampleRate*.3),t.sampleRate);const v=this.noise.getChannelData(0);for(let x=0;x<v.length;x++)v[x]=Math.random()*2-1}const _=t.createBufferSource(),m=t.createBiquadFilter(),p=t.createGain();_.buffer=this.noise,m.type=n==="hurt"?"lowpass":"bandpass",m.frequency.setValueAtTime(h,f),m.frequency.exponentialRampToValueAtTime(h*.28,f+l),p.gain.setValueAtTime(u*.9,f),p.gain.exponentialRampToValueAtTime(1e-4,f+l*.82),_.connect(m).connect(p).connect(t.destination),_.start(f),_.stop(f+l),_.onended=()=>{_.disconnect(),m.disconnect(),p.disconnect()}}}class ou{constructor(){this.best=0,this.sound=!0,this.last=new Map,this.score=new g_,this.combatAudio=new v_,this.records={};try{const t=JSON.parse(localStorage.getItem("frontier.watch")||"{}");this.records=t.schemaVersion===2&&t.records&&typeof t.records=="object"?t.records:{outpost:t.best||0},this.sound=t.sound!==!1,this.best=this.bestFor(Lt.id)}catch{}}bestFor(t){return Math.max(0,Math.min(3,Number(this.records[t])||0))}save(t){try{const e=JSON.parse(localStorage.getItem("frontier.watch")||"{}");e.schemaVersion===2&&Object.assign(this.records,e.records)}catch{}this.best=Math.max(this.best,this.bestFor(Lt.id),t),this.records[Lt.id]=this.best;try{localStorage.setItem("frontier.watch",JSON.stringify({schemaVersion:2,records:this.records,sound:this.sound}))}catch{}}toggle(){this.sound=!this.sound,this.save(this.best),this.play("build")}music(t){this.score.set(this.audio,this.sound&&this.audio?t:null)}unlockAudio(){if(this.sound)try{const t=this.audio??(this.audio=new AudioContext);t.state!=="running"&&t.resume().catch(()=>{})}catch{}}play(t){var e;if(!(!this.sound||!((e=navigator.userActivation)!=null&&e.hasBeenActive)))try{const n=this.audio??(this.audio=new AudioContext);n.state==="suspended"&&n.resume();const s=t.startsWith("attack-")?"attack":t.startsWith("hurt-")?"hurt":"event",r=s+(t.endsWith("-blast")||t.endsWith("-cannon")?"-heavy":"");if(n.currentTime-(this.last.get(r)??-1)<.055)return;if(this.last.set(r,n.currentTime),s!=="event"){this.combatAudio.play(n,t);return}const o=n.createOscillator(),a=n.createGain();o.type=t==="burst"||t==="blast"?"triangle":"sine",o.frequency.value={build:470,kill:620,wave:305,burst:95,blast:75,heal:740,leak:145}[t]||410,o.frequency.exponentialRampToValueAtTime(o.frequency.value*(t==="build"?1.6:.6),n.currentTime+.13),a.gain.setValueAtTime(.037,n.currentTime),a.gain.exponentialRampToValueAtTime(2e-4,n.currentTime+.19),o.connect(a).connect(n.destination),o.start(),o.stop(n.currentTime+.2)}catch{}}}const Ht=i=>document.getElementById(i);document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=ns(i.dataset.icon));const ye=window.frontierPlatform??new ou;let lt=new ph(ja(),Ur(Ya(ye))),un=-1,us="",Xa=!1;const je=new URLSearchParams(location.search).get("level")!==Lt.id,te=new m_(Ht("map"),je),Vs=Ht("dialog"),yn=new Su(Ht("wheel"),Ht("catalog"),te.icons),xc=[...lt.profile.skills,"王国援军","皇家轰炸"],M_=[...lt.profile.icons,"army","bomb"],y_=[...lt.profile.tips,"点选道路，召唤三名临时士兵","点选区域，造成范围伤害"];Ht("map").setAttribute("aria-label",Lt.name+"战场");document.title=Lt.name+" · 微境王国";const Go=ln[ln.indexOf(Lt)+1];let au="";function vc(i){if(!ln.some(e=>e.id===i))return;const t=new URL(location.href);t.searchParams.delete("preview"),t.hash="",t.searchParams.set("level",i),location.assign(t.href)}function cu(){lt.findHeroPath=(i,t)=>te.findHeroPath(i,t),te.feedback.reset(),lt.onAttack=i=>te.feedback.attack(i),lt.onImpact=i=>te.feedback.impact(i),lt.onChange=sn,lt.onSound=i=>ye.play(i)}function ci(){te.heroSelected=!1,yn.close(),un=-1}function b_(){return{ready:"战前布防",rest:"波间休整",fight:"交战中",win:"守望成功",lose:"防线失守"}[lt.phase]}function lu(){Ht("hp").innerHTML=lt.hp+"<em> / 20</em>",Ht("gold").textContent=String(lt.gold),Ht("hero-hp").textContent=lt.hero.hp>0?Math.ceil(lt.hero.hp)+" / "+lt.profile.hp:Math.ceil(lt.hero.dead)+" 秒后复活",Ht("hero-bar").style.width=Math.max(0,lt.hero.hp/lt.profile.hp*100)+"%",Ht("speed").textContent=lt.speed+"×",Ht("stage").textContent=lt.paused?"已暂停":b_();const i=Ht("start");i.disabled=lt.phase==="fight"||lt.ended||lt.paused,i.innerHTML=ns(lt.phase==="fight"?"flag":"play")+(lt.phase==="ready"?"开始第一波":lt.phase==="rest"?"提前迎敌":lt.ended?"战斗结束":"第 "+lt.wave+" 波进行中"),document.querySelectorAll("[data-skill]").forEach(t=>{const e=Number(t.dataset.skill);t.disabled=lt.cd[e]>0||lt.paused||lt.ended||e<2&&lt.hero.hp<=0,t.classList.toggle("pick",un===e),t.querySelector("span:last-of-type").textContent=lt.cd[e]>0?Math.ceil(lt.cd[e])+" 秒":xc[e]})}function sn(){var s;qs(),(lt.hero.hp<=0||lt.ended)&&(te.heroSelected=!1),Ht("hero-select").setAttribute("aria-pressed",String(te.heroSelected)),te.selected=yn.index,te.previewRange=yn.previewRange(lt),te.aim=un>=2;for(const r of["sound","home-sound"]){const o=Ht(r);o.innerHTML=ns(ye.sound?"sound":"mute"),o.setAttribute("aria-pressed",String(ye.sound)),o.title=ye.sound?"关闭音乐和音效":"开启音乐和音效"}Ht("pause").innerHTML=ns(lt.paused?"play":"pause"),lu();const i=Math.min(9,Math.max(0,lt.phase==="fight"||lt.ended?lt.wave-1:lt.wave));Ht("wave-num").innerHTML=String(i+1).padStart(2,"0")+" <em>/ 10</em>",Ht("progress").innerHTML=Bn.map((r,o)=>'<i class="'+(o<i?"done":o===i?"active":"")+'"></i>').join("");const t=new Map;Bn[i].forEach(([r,o])=>t.set(r,(t.get(r)||0)+o));const e=((s=Bn[i].find(r=>r[0]==="king"))==null?void 0:s[0])||Bn[i][0][0];Ht("enemy-info").innerHTML='<img alt="" src="'+te.icons[e]+'"><span><small>'+(lt.phase==="fight"?"来袭敌军":"敌军预告")+"</small><br>"+Array.from(t,([r,o])=>ii[r].name+" ×"+o).join(" · ")+"</span>";const n=yn.render(lt);Ht("map-tip").textContent=n||(un>=0?"选择"+xc[un]+"的目标位置":te.heroSelected?"点击道路或空地移动"+lt.profile.name:""),Ht("map-tip").hidden=!Ht("map-tip").textContent,lt.ended&&!Xa&&(Xa=!0,ye.save(lt.stars),qn("result"))}te.selectHero=()=>{lt.ended||lt.paused||lt.hero.hp<=0||je||(ci(),te.heroSelected=!0,sn())};Ht("hero-select").onclick=te.selectHero;te.select=i=>{lt.ended||lt.paused||(un=-1,te.heroSelected=!1,yn.select(i),te.selectAnchor(i),sn())};te.anchor=(i,t)=>{const e=Ht("wheel").style;e.setProperty("--x",i+"%"),e.setProperty("--y",t+"%")};te.dismiss=()=>{ci(),sn()};te.ground=i=>{var t;if(yn.index>=0){if(((t=lt.slots[yn.index])==null?void 0:t.type)==="barracks"&&!lt.rally(yn.index,i)){Ht("map-tip").textContent="超出集结范围，请点击圈内道路",Ht("map-tip").hidden=!1;return}ci()}else if(un>=2)lt.skill(un,i),ci();else if(te.heroSelected){const e=te.findHeroPath(lt.hero.p,i);if(!e.length){Ht("map-tip").hidden=!1,Ht("map-tip").textContent="此处无法到达，请选择道路或空地";return}lt.move(e),te.heroSelected=!1}sn()};Ht("dismiss").onclick=()=>{ci(),sn()};Ht("catalog").onclick=i=>{const t=i.target.closest("button");t&&!t.disabled&&(yn.act(lt,t.dataset.act),sn())};Ht("intel").onclick=()=>{const i=Ht("enemy-info");i.hidden=!i.hidden,Ht("intel").setAttribute("aria-expanded",String(!i.hidden))};function hu(i){lt.paused||lt.ended||lt.cd[i]>0||(te.heroSelected=!1,yn.close(),i<2?(un=-1,lt.skill(i)):un=un===i?-1:i,sn())}xc.forEach((i,t)=>{const e=document.createElement("button");e.dataset.skill=String(t),e.className="skill",e.title=i+" · "+y_[t]+"（"+ae.skillCD[t]+" 秒冷却）",e.innerHTML='<span class="skill-icon">'+ns(M_[t])+"</span><span>"+i+"</span><kbd>"+["Q","W","1","2"][t]+"</kbd>",e.onclick=()=>hu(t),Ht(t<2?"hero-skills":"tactics").append(e)});function qn(i){i==="campaign"&&(au=us),ci(),sn(),us=i,!lt.ended&&!lt.paused&&lt.pause();const t=Ht("modal");let e="",n="";i==="campaign"?(e="选择地图",n=(lt.ended||lt.phase==="ready"&&lt.slots.every(s=>!s)?"":"<p>进入其他关卡将结束当前驻防。</p>")+ln.map(s=>{var c;const o=[s.road,...(s.approaches??[]).map(l=>[...l,s.road[0]])].map(l=>'<polyline points="'+l.map(([u,f])=>u+15+","+(f+9)).join(" ")+'" />').join(""),a=((c=ye.bestFor)==null?void 0:c.call(ye,s.id))??(s.id===Lt.id?ye.best:0);return'<button class="mission-card" data-level="'+s.id+'" '+(!je&&s.id===Lt.id?"disabled":"")+'><svg aria-hidden="true" viewBox="0 0 30 18" fill="none" stroke="#ba9a59" stroke-width="1.5" stroke-linejoin="round">'+o+"</svg><span><strong>"+s.name+"</strong><small>"+s.brief+"</small></span><b>"+(a?"★".repeat(a):!je&&s.id===Lt.id?"当前":"进入")+"</b></button>"}).join("")):i==="guide"?(e="守望手册",n="<p>守住当前关卡的 10 波进攻。可从暂停菜单返回首页切换关卡。点击空塔位，在圆盘上选择塔型，再点同一按钮确认建造。点击已建塔，上方升级，三级可从两个方向中选择一个进阶，下方出售，均需再次点击确认。点空白处或按 Esc 收起圆盘。</p><p>箭塔与法师塔可对空。法师对付重甲，炮塔清理集群，兵营士兵拦截地面敌人。</p><p>鼠标在空白处按住左键左右拖动可旋转地图，按住右键拖动可平移，也可以在空白处按住 Shift 加左键平移。触屏上单指拖动战场空白处可平移，双指转动可旋转，张开或捏合可缩放。先点击英雄或其头像，再点击道路或空地移动。Q、W 释放英雄技能，按 1 或 2 再点击战场释放援军或轰炸。出兵口的圆环显示下一波倒计时，点击圆环或按空格可提前迎敌。Esc 暂停。</p>"):i==="result"?(e=lt.stars?Lt.name+"守住了":"防线失守",n='<div class="stars">'+"★".repeat(lt.stars)+"☆".repeat(3-lt.stars)+"</div><p>王国生命 "+lt.hp+" / 20　击败 "+lt.kills+" 名敌人<br>战斗波次 "+lt.wave+" / 10　历史最佳 "+ye.best+" 星</p>"):i==="restart"?(e="重新驻防？",n="<p>本局将结束，重新从 500 金币和第一波开始。</p>"):(e="战斗已暂停",n="<p>"+Lt.name+" · 第 "+lt.wave+" / 10 波<br>王国生命 "+lt.hp+"　王国金币 "+lt.gold+"</p>"),t.innerHTML="<h2>"+e+"</h2>"+n+(i==="campaign"?je?"":'<button class="secondary" data-action="back">返回</button>':i==="result"?(lt.stars&&Go?'<button class="primary" data-level="'+Go.id+'">下一关 · '+Go.name+"</button>":"")+'<button class="secondary" data-action="home">返回首页</button><button class="secondary" data-action="campaign">选择地图</button><button class="secondary" data-action="reset">再次驻防</button>':i==="restart"?'<button class="primary" data-action="reset">重新开始</button><button class="secondary" data-action="resume">返回战场</button>':'<button class="primary" data-action="resume">返回战场</button>'+(i==="pause"?'<button class="secondary" data-action="home">返回首页</button><button class="secondary" data-action="restart">重新驻防</button>':"")),Vs.open||Vs.showModal()}function uu(){if(je){vc(Lt.id);return}lt.ended?qn("result"):au==="pause"?qn("pause"):Mc()}function Mc(){lt.ended||(us="",Vs.close(),lt.paused&&lt.pause())}function S_(){Vs.close(),us="",lt=new ph(ja(),Ur(Ya(ye))),Xa=!1,ci(),cu(),sn()}Ht("modal").onclick=i=>{const t=i.target.closest("button");if(!t||t.disabled)return;if(t.dataset.level){vc(t.dataset.level);return}const e=t.dataset.action;e==="home"&&E_(),e==="campaign"&&qn("campaign"),e==="back"&&uu(),e==="reset"&&S_(),e==="resume"&&Mc(),e==="restart"&&qn("restart")};Vs.oncancel=i=>{i.preventDefault(),us==="campaign"?uu():Mc()};function E_(){if(!lt.ended&&(lt.phase!=="ready"||lt.slots.some(Boolean))&&!window.confirm("返回首页将结束本次驻防，确定离开吗？")){Vr=performance.now();return}const t=new URL(location.href);t.searchParams.delete("level"),t.searchParams.set("preview",Lt.id),t.hash="town",location.assign(t.href)}Ht("help").onclick=()=>qn("guide");Ht("pause").onclick=()=>qn("pause");Ht("speed").onclick=()=>lt.toggleSpeed();te.callWave=()=>lt.start();Ht("start").onclick=te.callWave;Ht("home-sound").onclick=Ht("sound").onclick=()=>{ye.toggle(),Zr(),sn()};document.onkeydown=i=>{if(je||i.repeat||us)return;const t=i.key.toLowerCase();t==="escape"&&(te.heroSelected||un>=0||yn.index>=0?(ci(),sn()):qn("pause")),t===" "&&(i.preventDefault(),lt.start());const e=["q","w","1","2"].indexOf(t);e>=0&&hu(e)};Ht("hero-img").setAttribute("src",te.icons[lt.heroId]);Ht("hero-img").setAttribute("alt",lt.profile.name);Ht("hero-label").textContent=lt.profile.name;Ht("hero-select").setAttribute("aria-label","选择"+lt.profile.name);cu();sn();if(je){const i=ln.indexOf(Lt);Ht("map").classList.add("mission-home"),document.title="选择关卡 · 边境守望",Ht("map").setAttribute("aria-label",Lt.name+"立体地图预览"),Ht("mission-home").hidden=!1,te.frameMissionPreview(),vu(ye,te.icons),Ht("deploy").setAttribute("aria-label","进入"+Lt.name+"驻防");for(const[t,e]of[["previous-map",-1],["next-map",1]]){const n=ln[(i+e+ln.length)%ln.length],s=new URL(location.href);s.searchParams.delete("level"),s.searchParams.set("preview",n.id),s.hash="battle";const r=Ht(t);r.href=s.href,r.setAttribute("aria-label","预览"+n.name)}Ht("deploy").onclick=()=>vc(Lt.id),te.ground=()=>{},te.select=()=>{}}else te.startBattleIntro();let Vr=performance.now(),ws=0,sh=0;document.addEventListener("visibilitychange",()=>{Vr=performance.now(),ws=0,document.hidden&&lt.phase==="fight"&&!lt.paused&&qn("pause")});function qs(){var t;const i=document.hidden||!je&&(lt.paused||lt.ended);(t=ye.music)==null||t.call(ye,i?null:je&&Ht("map").classList.contains("town-open")?"market":je?"campaign":lt.phase==="fight"?"battle":"garrison")}function Zr(){ye instanceof ou&&ye.unlockAudio(),qs()}window.addEventListener("pointerup",Zr);window.addEventListener("keydown",Zr);window.addEventListener("hashchange",qs);document.addEventListener("visibilitychange",qs);window.addEventListener("pagehide",()=>{var i;return(i=ye.music)==null?void 0:i.call(ye,null)});window.addEventListener("pageshow",je?qs:Zr);const rh=matchMedia("(orientation: portrait)");function qa(i){const t=Math.min(.2,(i-Vr)/1e3);if(Vr=i,rh.matches||je&&Ht("battle-page").hidden){je&&!rh.matches&&!document.hidden&&!Ht("town-page").hidden&&te.drawTown(t,Ht("town-page").clientHeight),requestAnimationFrame(qa);return}const e=!document.hidden&&!lt.paused?te.feedback.advance(t):0;if(e>0&&!lt.ended){for(ws+=e*lt.speed;ws>=ae.step;)if(lt.step(ae.step),ws-=ae.step,te.feedback.holding){ws=0;break}}i-sh>150&&(lu(),sh=i),te.draw(lt,t),requestAnimationFrame(qa)}requestAnimationFrame(qa);
