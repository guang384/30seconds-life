import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'neighbor',
  name: '邻居噪音',
  description: '楼上邻居半夜2点还在跳绳...',
  icon: '🏃',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['邻居', '噪音', '投诉'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '凌晨2点，你被一阵"咚咚咚"的声音吵醒。仔细听——楼上邻居在跳绳。你躺在床上，烦躁到睡不着。',
      choices: [
        { id: 'A', text: '忍了', resultText: '你翻个身继续睡...', nextStepId: 'step2_endure' },
        { id: 'B', text: '上楼理论', resultText: '你上楼敲门...', nextStepId: 'step2_knock' },
        { id: 'C', text: '找物业', resultText: '你打电话给物业...', nextStepId: 'step2_property' },
        { id: 'D', text: '发朋友圈', resultText: '你发朋友圈吐槽...', nextStepId: 'step2_post' },
      ],
    },
    'step2_endure': {
      id: 'step2_endure',
      content: '你忍了半小时，声音越来越大。你实在受不了了。',
      choices: [
        { id: 'A', text: '还是去说', resultText: '你最终还是去了...', nextStepId: 'step2_knock' },
        { id: 'B', text: '戴耳塞', resultText: '你戴了耳塞...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_knock': {
      id: 'step2_knock',
      content: '你上楼敲门，开门的是个健身达人。他说"不好意思，我在备战马拉松"。',
      choices: [
        { id: 'A', text: '要求小声', resultText: '你要求他小声点...', nextStepId: 'ending_good' },
        { id: 'B', text: '吵架', resultText: '你和他吵了起来...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_property': {
      id: 'step2_property',
      content: '物业说"我们派人去看看"。10分钟后，声音停了。你不知道是物业的效果还是他跳完了。',
      choices: [
        { id: 'A', text: '感谢物业', resultText: '你感谢了物业...', nextStepId: 'ending_normal' },
        { id: 'B', text: '担心报复', resultText: '你担心被邻居知道...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_post': {
      id: 'step2_post',
      content: '你发朋友圈："凌晨2点的跳绳声，楼上邻居是认真的吗？"3分钟后，有人评论："不好意思，是我。"——你楼下的邻居。',
      choices: [
        { id: 'A', text: '删除', resultText: '你删除了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'neighbor',
    type: 'perfect',
    name: '不打不相识',
    description: '邻居后来成了你的健身伙伴，你们经常一起锻炼。',
    goldSentence: '不打不相识。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'neighbor',
    type: 'good',
    name: '和平解决',
    description: '邻居道歉了，后来再也没有深夜运动。',
    goldSentence: '沟通是桥梁。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'neighbor',
    type: 'normal',
    name: '小插曲',
    description: "噪音停了，你继续睡了。生活继续。",
    goldSentence: '忍一时风平浪静。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'neighbor',
    type: 'awkward',
    name: '有点尴尬',
    description: '邻居可能知道了是你投诉的，见面有点不自然。',
    goldSentence: '邻里关系微妙。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'neighbor',
    type: 'bad',
    name: '邻里纠纷',
    description: '你们大吵一架，后来互相找麻烦。',
    goldSentence: '远亲不如近邻。',
    probability: 0.10,
  },
];
