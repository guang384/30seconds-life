import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'parentscall',
  name: '父母查岗',
  description: '父母突然视频查岗，房间里还有...',
  icon: '📞',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['家庭', '父母', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '周六晚上，你正在室友房间打游戏。父母突然发来视频通话。你接起来，妈妈说："让妈看看你房间。"你看了眼凌乱的房间，还有满地的零食和外卖盒。',
      choices: [
        { id: 'A', text: '展示房间', resultText: '你转摄像头...', nextStepId: 'step2_show' },
        { id: 'B', text: '找借口', resultText: '你说"在忙"...', nextStepId: 'step2_excuse' },
        { id: 'C', text: '美颜', resultText: '你开了美颜...', nextStepId: 'step2_filter' },
        { id: 'D', text: '室友入镜', resultText: '室友突然入镜...', nextStepId: 'step2_roommate' },
      ],
    },
    'step2_show': {
      id: 'step2_show',
      content: '你转过摄像头，妈妈沉默了3秒："你房间怎么这么乱？外卖吃这么多？有没有好好吃饭？"你无言以对。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你说"知道了"...', nextStepId: 'ending_normal' },
        { id: 'B', text: '辩解', resultText: '你说"最近忙"...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_excuse': {
      id: 'step2_excuse',
      content: '"妈，我在写代码，很忙。"妈妈说："那你忙吧。"但你听到爸爸在旁边说"又在打游戏吧"。',
      choices: [
        { id: 'A', text: '承认', resultText: '你承认了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '挂掉', resultText: '你找借口挂了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_filter': {
      id: 'step2_filter',
      content: '你开了大眼瘦脸特效，妈妈看了说："我儿子真帅，在学校要好好吃饭，别老熬夜。"',
      choices: [
        { id: 'A', text: '接受', resultText: '你笑着接受了...', nextStepId: 'ending_good' },
        { id: 'B', text: '关掉', resultText: '你关掉了特效...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_roommate': {
      id: 'step2_roommate',
      content: '室友从外面进来，大大咧咧打招呼："阿姨好！"妈妈愣住了："这位是...？"',
      choices: [
        { id: 'A', text: '介绍', resultText: '你说是室友...', nextStepId: 'ending_normal' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'parentscall',
    type: 'perfect',
    name: '温馨时刻',
    description: '妈妈看到你很好，很开心。你们聊了很久。',
    goldSentence: '儿行千里母担忧。',
    probability: 0.15,
  },
  {
    id: 'ending_good',
    sceneId: 'parentscall',
    type: 'good',
    name: '平安无事',
    description: '你成功敷衍过去了，父母没有追问。',
    goldSentence: '上有政策，下有对策。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'parentscall',
    type: 'normal',
    name: '例行公事',
    description: "被念叨了几句挂了电话，生活继续。",
    goldSentence: '天下父母心。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'parentscall',
    type: 'awkward',
    name: '有点尴尬',
    description: '室友或者房间被看到了，有点尴尬。',
    goldSentence: '在父母眼里你永远是孩子。',
    probability: 0.20,
  },
  {
    id: 'ending_bad',
    sceneId: 'parentscall',
    type: 'bad',
    name: '被识破',
    description: '父母知道你在骗他们，事后被狠狠批评。',
    goldSentence: '纸包不住火。',
    probability: 0.10,
  },
];
