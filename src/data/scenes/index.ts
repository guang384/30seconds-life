import { Scene, Ending, Choice, SceneStep } from './types';

// 导出类型
export type { Scene, Ending, Choice, SceneStep };

// 导入所有场景
import { scene as elevatorScene, endings as elevatorEndings } from './elevator';
import { scene as blindDateScene, endings as blindDateEndings } from './blind_date';
import { scene as firstVersionScene, endings as firstVersionEndings } from './first_version';
import { scene as suspiciousLoveScene, endings as suspiciousLoveEndings } from './suspiciouslove';
import { scene as wrongMessageScene, endings as wrongMessageEndings } from './wrongmessage';
import { scene as toastBossScene, endings as toastBossEndings } from './toastboss';
import { scene as stolenFoodScene, endings as stolenFoodEndings } from './stolenfood';
import { scene as bumpIntoStrangerScene, endings as bumpIntoStrangerEndings } from './bumpintostranger';
import { scene as wrongNameScene, endings as wrongNameEndings } from './wrongname';
import { scene as wechatRedPacketScene, endings as wechatRedPacketEndings } from './wechatredpacket';
import { scene as firstDateScene, endings as firstDateEndings } from './firstdate';
import { scene as elevatorTalkScene, endings as elevatorTalkEndings } from './elevatortalk';
import { scene as wrongGiftScene, endings as wrongGiftEndings } from './wronggift';
import { scene as publicPraiseScene, endings as publicPraiseEndings } from './publicpraise';
import { scene as wrongSeatScene, endings as wrongSeatEndings } from './wrongseat';
import { scene as onlineDatingScene, endings as onlineDatingEndings } from './onlinedating';
import { scene as parentsCallScene, endings as parentsCallEndings } from './parentscall';
import { scene as microwaveScene, endings as microwaveEndings } from './microwave';
import { scene as interviewScene, endings as interviewEndings } from './interview';
import { scene as strangerHelpScene, endings as strangerHelpEndings } from './strangerhelp';
import { scene as groupPhotoScene, endings as groupPhotoEndings } from './groupphoto';
import { scene as sleepCallScene, endings as sleepCallEndings } from './sleepcall';
import { scene as breakUpScene, endings as breakUpEndings } from './breakup';
import { scene as tiktokScene, endings as tiktokEndings } from './tiktok';
import { scene as prankCallScene, endings as prankCallEndings } from './prankcall';
import { scene as neighborScene, endings as neighborEndings } from './neighbor';
import { scene as taobaoRefundScene, endings as taobaoRefundEndings } from './taobaorefund';
import { scene as carShareScene, endings as carShareEndings } from './carshare';
import { scene as speechScene, endings as speechEndings } from './speech';
import { scene as wechatGroupScene, endings as wechatGroupEndings } from './wechatgroup';
import { scene as gymCrushScene, endings as gymCrushEndings } from './gymcrush';
import { scene as blindDateBossScene, endings as blindDateBossEndings } from './blinddateboss';
import { scene as examCheatScene, endings as examCheatEndings } from './examcheat';
import { scene as weddingScene, endings as weddingEndings } from './wedding';
import { scene as friendMoneyScene, endings as friendMoneyEndings } from './friendmoney';
import { scene as bathroomScene, endings as bathroomEndings } from './bathroom';
import { scene as douyinLiveScene, endings as douyinLiveEndings } from './douyinlive';
import { scene as subwayScene, endings as subwayEndings } from './subway';
import { scene as apartmentScene, endings as apartmentEndings } from './apartment';
import { scene as deliveryScene, endings as deliveryEndings } from './delivery';
import { scene as giftScene, endings as giftEndings } from './gift';
import { scene as newyearScene, endings as newyearEndings } from './newyear';
import { scene as taxiScene, endings as taxiEndings } from './taxi';
import { scene as douyinFollowScene, endings as douyinFollowEndings } from './douyinfollow';

// 心理学场景
import { scene as socialAnxietyScene, endings as socialAnxietyEndings } from './socialanxiety';
import { scene as peoplesPleaderScene, endings as peoplesPleaderEndings } from './peoplespleaser';
import { scene as choiceAnxietyScene, endings as choiceAnxietyEndings } from './choiceanxiety';
import { scene as socialMediaScene, endings as socialMediaEndings } from './socialmedia';
import { scene as familyCompareScene, endings as familyCompareEndings } from './familycompare';
import { scene as workPressureScene, endings as workPressureEndings } from './workpressure';
import { scene as relationshipAnxietyScene, endings as relationshipAnxietyEndings } from './relationshipanxiety';
import { scene as selfWorthScene, endings as selfWorthEndings } from './selfworth';
import { scene as groupPressureScene, endings as groupPressureEndings } from './grouppressure';
import { scene as regretScene, endings as regretEndings } from './regret';
import { scene as lonelinessScene, endings as lonelinessEndings } from './loneliness';
import { scene as imposterScene, endings as imposterEndings } from './imposter';
import { scene as procrastinationScene, endings as procrastinationEndings } from './procrastination';
import { scene as growthPainScene, endings as growthPainEndings } from './growthpain';
import { scene as compareOthersScene, endings as compareOthersEndings } from './compareothers';
import { scene as perfectionismScene, endings as perfectionismEndings } from './perfectionism';
import { scene as needToBeUnderstoodScene, endings as needToBeUnderstoodEndings } from './needtobeunderstood';
import { scene as selfIdentityScene, endings as selfIdentityEndings } from './selfidentity';
import { scene as traumaScene, endings as traumaEndings } from './trauma';
import { scene as fearOfFailureScene, endings as fearOfFailureEndings } from './fearoffailure';
import { scene as toxicRelationshipScene, endings as toxicRelationshipEndings } from './toxicrelationship';
import { scene as boundaryScene, endings as boundaryEndings } from './boundary';

// 更多心理学场景
import { scene as avoidantAttachmentScene, endings as avoidantAttachmentEndings } from './avoidantattachment';
import { scene as catastrophizingScene, endings as catastrophizingEndings } from './catastrophizing';
import { scene as learnedHelplessnessScene, endings as learnedHelplessnessEndings } from './learnedhelplessness';
import { scene as rejectionScene, endings as rejectionEndings } from './rejection';
import { scene as ruminationScene, endings as ruminationEndings } from './rumination';
import { scene as shameScene, endings as shameEndings } from './shame';
import { scene as guiltScene, endings as guiltEndings } from './guilt';
import { scene as angerScene, endings as angerEndings } from './anger';
import { scene as emotionalNeglectScene, endings as emotionalNeglectEndings } from './emotionalneglect';
import { scene as identityCrisisScene, endings as identityCrisisEndings } from './identitycrisis';
import { scene as emptinessScene, endings as emptinessEndings } from './emptiness';
import { scene as healthAnxietyScene, endings as healthAnxietyEndings } from './healthanxiety';
import { scene as workLifeBalanceScene, endings as workLifeBalanceEndings } from './worklifebalance';
import { scene as moneyAnxietyScene, endings as moneyAnxietyEndings } from './moneyanxiety';
import { scene as agingAnxietyScene, endings as agingAnxietyEndings } from './aginganxiety';
import { scene as deathAnxietyScene, endings as deathAnxietyEndings } from './deathanxiety';
import { scene as insomniaScene, endings as insomniaEndings } from './insomnia';
import { scene as addictionScene, endings as addictionEndings } from './addiction';
import { scene as moralConflictScene, endings as moralConflictEndings } from './moralconflict';
import { scene as postpartumScene, endings as postpartumEndings } from './postpartum';
import { scene as careerBurnoutScene, endings as careerBurnoutEndings } from './careerburnout';
import { scene as decisionFatigueScene, endings as decisionFatigueEndings } from './decisionfatigue';
import { scene as separationAnxietyScene, endings as separationAnxietyEndings } from './separationanxiety';
import { scene as lossAndGriefScene, endings as lossAndGriefEndings } from './lossandgrief';
import { scene as compassionFatigueScene, endings as compassionFatigueEndings } from './compassionfatigue';
import { scene as secondaryTraumaScene, endings as secondaryTraumaEndings } from './secondarytrauma';
import { scene as lowSelfEsteemScene, endings as lowSelfEsteemEndings } from './lowselfesteem';
import { scene as emotionalDysregulationScene, endings as emotionalDysregulationEndings } from './emotionaldysregulation';
import { scene as alexithymiaScene, endings as alexithymiaEndings } from './alexithymia';
import { scene as impulseControlScene, endings as impulseControlEndings } from './impulsecontrol';
import { scene as dissociationScene, endings as dissociationEndings } from './dissociation';
import { scene as psychosomaticScene, endings as psychosomaticEndings } from './psychsomatic';
import { scene as hoardingScene, endings as hoardingEndings } from './hoarding';
import { scene as trustIssuesScene, endings as trustIssuesEndings } from './trustissues';
import { scene as bodyImageScene, endings as bodyImageEndings } from './bodyimage';
import { scene as seasonalAffectectionScene, endings as seasonalAffectectionEndings } from './seasonalaffection';
import { scene as hyperVigilanceScene, endings as hyperVigilanceEndings } from './hypervigilance';
import { scene as learnedOptimismScene, endings as learnedOptimismEndings } from './learnedoptimism';
import { scene as cognitiveBiasScene, endings as cognitiveBiasEndings } from './cognitivebias';
import { scene as emotionalIntelligenceScene, endings as emotionalIntelligenceEndings } from './emotionalintelligence';
import { scene as selfCareScene, endings as selfCareEndings } from './selfcare';
import { scene as forgivenessScene, endings as forgivenessEndings } from './forgiveness';

// 场景列表
export const scenes: Record<string, Scene> = {
  // 原有场景
  elevator: elevatorScene,
  blind_date: blindDateScene,
  first_version: firstVersionScene,
  suspiciouslove: suspiciousLoveScene,
  wrongmessage: wrongMessageScene,
  toastboss: toastBossScene,
  stolenfood: stolenFoodScene,
  bumpintostranger: bumpIntoStrangerScene,
  wrongname: wrongNameScene,
  wechatredpacket: wechatRedPacketScene,
  firstdate: firstDateScene,
  elevatortalk: elevatorTalkScene,
  wronggift: wrongGiftScene,
  publicpraise: publicPraiseScene,
  wrongseat: wrongSeatScene,
  onlinedating: onlineDatingScene,
  parentscall: parentsCallScene,
  microwave: microwaveScene,
  interview: interviewScene,
  strangerhelp: strangerHelpScene,
  groupphoto: groupPhotoScene,
  sleepcall: sleepCallScene,
  breakup: breakUpScene,
  tiktok: tiktokScene,
  prankcall: prankCallScene,
  neighbor: neighborScene,
  taobaorefund: taobaoRefundScene,
  carshare: carShareScene,
  speech: speechScene,
  wechatgroup: wechatGroupScene,
  gymcrush: gymCrushScene,
  blinddateboss: blindDateBossScene,
  examcheat: examCheatScene,
  wedding: weddingScene,
  friendmoney: friendMoneyScene,
  bathroom: bathroomScene,
  douyinlive: douyinLiveScene,
  subway: subwayScene,
  apartment: apartmentScene,
  delivery: deliveryScene,
  gift: giftScene,
  newyear: newyearScene,
  taxi: taxiScene,
  douyinfollow: douyinFollowScene,
  
  // 第一批心理学场景
  socialanxiety: socialAnxietyScene,
  peoplespleaser: peoplesPleaderScene,
  choiceanxiety: choiceAnxietyScene,
  socialmedia: socialMediaScene,
  familycompare: familyCompareScene,
  workpressure: workPressureScene,
  relationshipanxiety: relationshipAnxietyScene,
  selfworth: selfWorthScene,
  grouppressure: groupPressureScene,
  regret: regretScene,
  loneliness: lonelinessScene,
  imposter: imposterScene,
  procrastination: procrastinationScene,
  growthpain: growthPainScene,
  compareothers: compareOthersScene,
  perfectionism: perfectionismScene,
  needtobeunderstood: needToBeUnderstoodScene,
  selfidentity: selfIdentityScene,
  trauma: traumaScene,
  fearoffailure: fearOfFailureScene,
  toxicrelationship: toxicRelationshipScene,
  boundary: boundaryScene,
  
  // 第二批心理学场景
  avoidantattachment: avoidantAttachmentScene,
  catastrophizing: catastrophizingScene,
  learnedhelplessness: learnedHelplessnessScene,
  rejection: rejectionScene,
  rumination: ruminationScene,
  shame: shameScene,
  guilt: guiltScene,
  anger: angerScene,
  emotionalneglect: emotionalNeglectScene,
  identitycrisis: identityCrisisScene,
  emptiness: emptinessScene,
  healthanxiety: healthAnxietyScene,
  worklifebalance: workLifeBalanceScene,
  moneyanxiety: moneyAnxietyScene,
  aginganxiety: agingAnxietyScene,
  deathanxiety: deathAnxietyScene,
  insomnia: insomniaScene,
  addiction: addictionScene,
  moralconflict: moralConflictScene,
  postpartum: postpartumScene,
  careerburnout: careerBurnoutScene,
  decisionfatigue: decisionFatigueScene,
  separationanxiety: separationAnxietyScene,
  lossandgrief: lossAndGriefScene,
  compassionfatigue: compassionFatigueScene,
  secondarytrauma: secondaryTraumaScene,
  lowselfesteem: lowSelfEsteemScene,
  emotionaldysregulation: emotionalDysregulationScene,
  alexithymia: alexithymiaScene,
  impulsecontrol: impulseControlScene,
  dissociation: dissociationScene,
  psychsomatic: psychosomaticScene,
  hoarding: hoardingScene,
  trustissues: trustIssuesScene,
  bodyimage: bodyImageScene,
  seasonalaffection: seasonalAffectectionScene,
  hypervigilance: hyperVigilanceScene,
  learnedoptimism: learnedOptimismScene,
  cognitivebias: cognitiveBiasScene,
  emotionalintelligence: emotionalIntelligenceScene,
  selfcare: selfCareScene,
  forgiveness: forgivenessScene,
};

// 结局列表
export const endings: Record<string, Ending[]> = {
  // 原有场景
  elevator: elevatorEndings,
  blind_date: blindDateEndings,
  first_version: firstVersionEndings,
  suspiciouslove: suspiciousLoveEndings,
  wrongmessage: wrongMessageEndings,
  toastboss: toastBossEndings,
  stolenfood: stolenFoodEndings,
  bumpintostranger: bumpIntoStrangerEndings,
  wrongname: wrongNameEndings,
  wechatredpacket: wechatRedPacketEndings,
  firstdate: firstDateEndings,
  elevatortalk: elevatorTalkEndings,
  wronggift: wrongGiftEndings,
  publicpraise: publicPraiseEndings,
  wrongseat: wrongSeatEndings,
  onlinedating: onlineDatingEndings,
  parentscall: parentsCallEndings,
  microwave: microwaveEndings,
  interview: interviewEndings,
  strangerhelp: strangerHelpEndings,
  groupphoto: groupPhotoEndings,
  sleepcall: sleepCallEndings,
  breakup: breakUpEndings,
  tiktok: tiktokEndings,
  prankcall: prankCallEndings,
  neighbor: neighborEndings,
  taobaorefund: taobaoRefundEndings,
  carshare: carShareEndings,
  speech: speechEndings,
  wechatgroup: wechatGroupEndings,
  gymcrush: gymCrushEndings,
  blinddateboss: blindDateBossEndings,
  examcheat: examCheatEndings,
  wedding: weddingEndings,
  friendmoney: friendMoneyEndings,
  bathroom: bathroomEndings,
  douyinlive: douyinLiveEndings,
  subway: subwayEndings,
  apartment: apartmentEndings,
  delivery: deliveryEndings,
  gift: giftEndings,
  newyear: newyearEndings,
  taxi: taxiEndings,
  douyinfollow: douyinFollowEndings,
  
  // 第一批心理学场景
  socialanxiety: socialAnxietyEndings,
  peoplespleaser: peoplesPleaderEndings,
  choiceanxiety: choiceAnxietyEndings,
  socialmedia: socialMediaEndings,
  familycompare: familyCompareEndings,
  workpressure: workPressureEndings,
  relationshipanxiety: relationshipAnxietyEndings,
  selfworth: selfWorthEndings,
  grouppressure: groupPressureEndings,
  regret: regretEndings,
  loneliness: lonelinessEndings,
  imposter: imposterEndings,
  procrastination: procrastinationEndings,
  growthpain: growthPainEndings,
  compareothers: compareOthersEndings,
  perfectionism: perfectionismEndings,
  needtobeunderstood: needToBeUnderstoodEndings,
  selfidentity: selfIdentityEndings,
  trauma: traumaEndings,
  fearoffailure: fearOfFailureEndings,
  toxicrelationship: toxicRelationshipEndings,
  boundary: boundaryEndings,
  
  // 第二批心理学场景
  avoidantattachment: avoidantAttachmentEndings,
  catastrophizing: catastrophizingEndings,
  learnedhelplessness: learnedHelplessnessEndings,
  rejection: rejectionEndings,
  rumination: ruminationEndings,
  shame: shameEndings,
  guilt: guiltEndings,
  anger: angerEndings,
  emotionalneglect: emotionalNeglectEndings,
  identitycrisis: identityCrisisEndings,
  emptiness: emptinessEndings,
  healthanxiety: healthAnxietyEndings,
  worklifebalance: workLifeBalanceEndings,
  moneyanxiety: moneyAnxietyEndings,
  aginganxiety: agingAnxietyEndings,
  deathanxiety: deathAnxietyEndings,
  insomnia: insomniaEndings,
  addiction: addictionEndings,
  moralconflict: moralConflictEndings,
  postpartum: postpartumEndings,
  careerburnout: careerBurnoutEndings,
  decisionfatigue: decisionFatigueEndings,
  separationanxiety: separationAnxietyEndings,
  lossandgrief: lossAndGriefEndings,
  compassionfatigue: compassionFatigueEndings,
  secondarytrauma: secondaryTraumaEndings,
  lowselfesteem: lowSelfEsteemEndings,
  emotionaldysregulation: emotionalDysregulationEndings,
  alexithymia: alexithymiaEndings,
  impulsecontrol: impulseControlEndings,
  dissociation: dissociationEndings,
  psychsomatic: psychosomaticEndings,
  hoarding: hoardingEndings,
  trustissues: trustIssuesEndings,
  bodyimage: bodyImageEndings,
  seasonalaffection: seasonalAffectectionEndings,
  hypervigilance: hyperVigilanceEndings,
  learnedoptimism: learnedOptimismEndings,
  cognitivebias: cognitiveBiasEndings,
  emotionalintelligence: emotionalIntelligenceEndings,
  selfcare: selfCareEndings,
  forgiveness: forgivenessEndings,
};

// 辅助函数
export function getSceneStep(sceneId: string, stepId: string) {
  const scene = scenes[sceneId];
  if (!scene) return null;
  return scene.steps[stepId] || null;
}

export function getStartStep(sceneId: string) {
  const scene = scenes[sceneId];
  if (!scene) return null;
  return scene.steps[scene.startStepId] || null;
}

export function getRandomSceneId(): string {
  const keys = Object.keys(scenes);
  return keys[Math.floor(Math.random() * keys.length)];
}

export function calculateEnding(sceneId: string, choices: { stepId: string; choice: string }[]): Ending {
  const sceneEndings = endings[sceneId] || [];
  const random = Math.random();
  let cumulative = 0;
  
  for (const ending of sceneEndings) {
    cumulative += ending.probability;
    if (random <= cumulative) {
      return ending;
    }
  }
  
  return sceneEndings[sceneEndings.length - 1] || sceneEndings[0];
}

export function getEndingById(endingId: string, sceneId: string): Ending | null {
  const sceneEndings = endings[sceneId] || [];
  return sceneEndings.find(e => e.id === endingId) || null;
}

// 重新导出 useGameStore
export { useGameStore } from "@/stores/gameStore";
