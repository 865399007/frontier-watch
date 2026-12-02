import type { TowerId, Branch } from "./data";
type Stage = {type: TowerId; level: number; branch?: Branch};
function stage(name:string,cost:number,min:number,max:number,interval:number,range:number,splash=0) {
  return {name,cost,min,max,interval,range,splash};
}
export const stages = {
  arrow: [stage("木弩楼",70,4,6,.6,5),stage("精弩楼",110,8,12,.6,5.5),stage("神机弩楼",160,15,21,.6,6),stage("双机连弩",230,10,14,.5,6.5),stage("鹰眼弩台",230,45,65,1.5,9)],
  barracks: [stage("木甲卫所",70,3,5,1,4),stage("铜甲卫所",110,6,10,1,4.5),stage("铁甲卫所",160,10,16,1,5),stage("虎机卫营",230,16,24,1.2,5.5),stage("神机哨楼",230,24,36,.8,6)],
  mage: [stage("墨火塔",100,12,20,1.5,4.5),stage("聚火塔",160,28,40,1.5,5),stage("玄火塔",240,48,66,1.5,5.5),stage("爆炎炉塔",300,90,130,2,6.5),stage("玄关破甲塔",300,8,12,.25,6)],
  cannon: [stage("投石台",125,10,18,2.8,5,1.2),stage("重石台",200,24,36,2.8,5.5,1.5),stage("霹雳台",320,45,65,2.8,6,1.8),stage("重载霹雳台",400,75,115,3,7,2.6),stage("千钧碎石台",400,18,26,2.4,7.5,.8)]
};
export const form = (t:Stage) => t.branch === undefined ? t.level-1 : 3+t.branch;
export const stats = (t:Stage) => stages[t.type][form(t)];
const ability = (name:string,tip:string,...cost:number[])=>({name,tip,cost});
export const abilities = {
  arrow:[[ability("淬毒连弩","弩箭附加持续三秒的真实毒伤",100,100,100),ability("天罗地网","束缚多个地面敌人",120,150,180)],
    [ability("追魂重弩","狙击高生命目标，有机会直接击杀",200,150,150),ability("破阵穿云箭","贯穿同一直线上的敌人",150,100,100)]],
  barracks:[[ability("机关自修","低于六成生命时逐步自修",120,120,120),ability("玄铁重甲","增加驻军护甲和生命",100,150,200),ability("虎盾震击","震击并眩晕周围地面敌人",120,120,120)],
    [ability("双刃强化","提高驻军近战攻击",100,100,100),ability("飞刃投掷","未接战时投掷飞刃，可对空",150,100,100),ability("机关旋刃","近战命中时有机会造成范围伤害",120,120,120)]],
  mage:[[ability("焚灭射线","击杀单个敌人，对免疫目标造成能量伤害",250,150,150),ability("逆火冲击","将多个地面敌人沿路击退",150,150,150)],
    [ability("玄光蚀甲","提高每层物理破甲比例",250,150,150),ability("玄关共鸣","满四层时削弱能量抗性",150,150,150)]],
  cannon:[[ability("子母雷石","分裂轰击地面敌群",200,150,150),ability("飞火追袭","远距离追踪并轰击地面或空中目标",200,150,150)],
    [ability("漫天石雨","普通齐射额外发射碎石",150,150,150),ability("碎石追袭","每十二秒额外散射一轮碎石",200,150,150)]]
};
export const skillsFor = (t:Stage) => t.branch === undefined ? [] : abilities[t.type][t.branch];
export const roll = (min:number,max:number) => min+Math.floor(Math.random()*(max-min+1));
