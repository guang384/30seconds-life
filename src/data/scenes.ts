// 场景数据结构

export interface Choice {
  id: string;
  text: string;
  resultText: string;  // 选择后的即时反馈
  nextStepId: string;  // 跳转到不同的剧情ID
}

export interface SceneStep {
  id: string;           // 步骤唯一ID
  content: string;
  background?: string;
  choices: Choice[];
}

export interface Scene {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  playCount: number;
  rating: number;
  endingCount: number;
  estimatedTime: number;
  tags: string[];
  steps: Record<string, SceneStep>;  // 用对象存储，方便按ID查找
  startStepId: string;  // 开始步骤的ID
}

export interface Ending {
  id: string;
  sceneId: string;
  type: 'perfect' | 'good' | 'normal' | 'awkward' | 'bad' | 'hidden';
  name: string;
  description: string;
  goldSentence: string;
  probability: number;
}

// 场景数据
export const scenes: Record<string, Scene> = {
  elevator: {
    id: 'elevator',
    name: '电梯惊魂',
    description: '你和暗恋的人被困在电梯里...',
    icon: '🚪',
    color: '#FF6B6B',
    playCount: 23456,
    rating: 4.8,
    endingCount: 4,
    estimatedTime: 30,
    tags: ['浪漫', '职场', '短剧'],
    startStepId: 'start',
    steps: {
      'start': {
        id: 'start',
        content: '你和暗恋的人一起走进电梯。按下楼层键后，电梯缓缓上升。空气突然安静得可怕。',
        choices: [
          { id: 'A', text: '偷偷看她', resultText: '你余光瞥向她...', nextStepId: 'step1_a' },
          { id: 'B', text: '假装看手机', resultText: '你低头刷着手机...', nextStepId: 'step1_b' },
          { id: 'C', text: '主动搭话', resultText: '你随便找了个话题...', nextStepId: 'step1_c' },
          { id: 'D', text: '保持沉默', resultText: '你选择沉默...', nextStepId: 'step1_d' },
        ],
      },
      'step1_a': {
        id: 'step1_a',
        content: '她似乎察觉到了你的目光，转头对你笑了笑。你的心跳漏了一拍。',
        choices: [
          { id: 'A', text: '鼓起勇气说话', resultText: '你终于开口了...', nextStepId: 'step2_a1' },
          { id: 'B', text: '尴尬地低头', resultText: '你赶紧低下头...', nextStepId: 'step2_a2' },
          { id: 'C', text: '回以微笑', resultText: '你冲她笑了笑...', nextStepId: 'step2_a3' },
          { id: 'D', text: '按电梯按钮', resultText: '你假装去按按钮...', nextStepId: 'step2_a2' },
        ],
      },
      'step1_b': {
        id: 'step1_b',
        content: '手机屏幕的亮光在昏暗的电梯里格外刺眼。你余光瞥见她也在看手机。',
        choices: [
          { id: 'A', text: '刷朋友圈', resultText: '你漫不经心地刷着...', nextStepId: 'step2_b1' },
          { id: 'B', text: '收起手机', resultText: '你把手机收起来...', nextStepId: 'step2_b2' },
          { id: 'C', text: '偷偷拍照', resultText: '你想偷拍一张...', nextStepId: 'step2_b3' },
          { id: 'D', text: '假装打电话', resultText: '你假装打电话...', nextStepId: 'step2_b2' },
        ],
      },
      'step1_c': {
        id: 'step1_c',
        content: '你随便找了个话题，她礼貌地回应着。气氛似乎没那么尴尬了。',
        choices: [
          { id: 'A', text: '继续聊天', resultText: '你继续找话题...', nextStepId: 'step2_c1' },
          { id: 'B', text: '聊工作', resultText: '你聊起工作...', nextStepId: 'step2_c2' },
          { id: 'C', text: '聊天气', resultText: '你说了句"今天天气真好"...', nextStepId: 'step2_c3' },
          { id: 'D', text: '沉默下来', resultText: '你又沉默了...', nextStepId: 'step2_c2' },
        ],
      },
      'step1_d': {
        id: 'step1_d',
        content: '电梯里安静得能听见彼此的呼吸。你能闻到她身上淡淡的香水味。',
        choices: [
          { id: 'A', text: '深呼吸', resultText: '你深吸一口气...', nextStepId: 'step2_d1' },
          { id: 'B', text: '偷看她', resultText: '你偷偷看了她一眼...', nextStepId: 'step2_d2' },
          { id: 'C', text: '整理衣服', resultText: '你假装整理衣服...', nextStepId: 'step2_d2' },
          { id: 'D', text: '看向楼层', resultText: '你盯着跳动的数字...', nextStepId: 'step2_d3' },
        ],
      },
      'step2_a1': {
        id: 'step2_a1',
        content: '你们聊了起来，从工作聊到生活。你发现你们有好多共同话题。',
        choices: [
          { id: 'A', text: '要联系方式', resultText: '你鼓起勇气开口...', nextStepId: 'ending_perfect' },
          { id: 'B', text: '继续聊天', resultText: '你舍不得结束对话...', nextStepId: 'ending_good' },
          { id: 'C', text: '开玩笑', resultText: '你开了个玩笑...', nextStepId: 'ending_normal' },
          { id: 'D', text: '告别', resultText: '你到站了...', nextStepId: 'ending_awkward' },
        ],
      },
      'step2_a2': {
        id: 'step2_a2',
        content: '空气突然安静下来，弥漫着尴尬的气息。',
        choices: [
          { id: 'A', text: '找话题', resultText: '你想找话题...', nextStepId: 'ending_awkward' },
          { id: 'B', text: '看手机', resultText: '你低头看手机...', nextStepId: 'ending_normal' },
          { id: 'C', text: '等她先说', resultText: '你等着她开口...', nextStepId: 'ending_awkward' },
          { id: 'D', text: '深呼吸', resultText: '你深呼吸...', nextStepId: 'ending_normal' },
        ],
      },
      'step2_a3': {
        id: 'step2_a3',
        content: '你们相视一笑，仿佛认识了很久的老朋友。',
        choices: [
          { id: 'A', text: '自我介绍', resultText: '你做了自我介绍...', nextStepId: 'ending_perfect' },
          { id: 'B', text: '聊聊天', resultText: '你们聊了起来...', nextStepId: 'ending_good' },
          { id: 'C', text: '保持微笑', resultText: '你继续微笑...', nextStepId: 'ending_normal' },
          { id: 'D', text: '道别', resultText: '电梯门开了...', nextStepId: 'ending_good' },
        ],
      },
      'step2_b1': { id: 'step2_b1', content: '你刷着手机，时间过得很慢。', choices: [{ id: 'A', text: '收起手机', resultText: '你收起手机...', nextStepId: 'step3_shared' }, { id: 'B', text: '继续刷', resultText: '你继续刷...', nextStepId: 'step3_shared' }, { id: 'C', text: '偷看她', resultText: '你偷偷看她...', nextStepId: 'step3_shared' }, { id: 'D', text: '叹气', resultText: '你叹了口气...', nextStepId: 'step3_shared' }] },
      'step2_b2': { id: 'step2_b2', content: '你收起手机，发现她正在看你。', choices: [{ id: 'A', text: '打招呼', resultText: '你打了个招呼...', nextStepId: 'step3_shared' }, { id: 'B', text: '点头', resultText: '你点了点头...', nextStepId: 'step3_shared' }, { id: 'C', text: '微笑', resultText: '你笑了笑...', nextStepId: 'step3_shared' }, { id: 'D', text: '低头', resultText: '你又低下了头...', nextStepId: 'step3_shared' }] },
      'step2_b3': { id: 'step2_b3', content: '你偷拍了一张，闪光灯忘了关...', choices: [{ id: 'A', text: '道歉', resultText: '你连忙道歉...', nextStepId: 'ending_awkward' }, { id: 'B', text: '删掉', resultText: '你删掉了照片...', nextStepId: 'ending_normal' }, { id: 'C', text: '开玩笑', resultText: '你开了个玩笑...', nextStepId: 'ending_good' }, { id: 'D', text: '假装没事', resultText: '你假装没事...', nextStepId: 'ending_awkward' }] },
      'step2_c1': { id: 'step2_c1', content: '你们越聊越投机，电梯仿佛变成了聊天室。', choices: [{ id: 'A', text: '要微信', resultText: '你加了微信...', nextStepId: 'ending_perfect' }, { id: 'B', text: '继续聊', resultText: '你们一直聊...', nextStepId: 'ending_good' }, { id: 'C', text: '聊别的话题', resultText: '你换个话题...', nextStepId: 'ending_normal' }, { id: 'D', text: '听她说', resultText: '你听她讲...', nextStepId: 'ending_good' }] },
      'step2_c2': { id: 'step2_c2', content: '工作的话题有点无聊，气氛逐渐冷却。', choices: [{ id: 'A', text: '换话题', resultText: '你换个话题...', nextStepId: 'step3_shared' }, { id: 'B', text: '沉默', resultText: '你沉默了...', nextStepId: 'step3_shared' }, { id: 'C', text: '聊生活', resultText: '你聊起生活...', nextStepId: 'step3_shared' }, { id: 'D', text: '看手机', resultText: '你看手机...', nextStepId: 'step3_shared' }] },
      'step2_c3': { id: 'step2_c3', content: '"今天天气真好"——电梯里没有窗户。她说你在开玩笑。', choices: [{ id: 'A', text: '道歉', resultText: '你道歉...', nextStepId: 'ending_awkward' }, { id: 'B', text: '解释', resultText: '你解释了一下...', nextStepId: 'ending_normal' }, { id: 'C', text: '笑着说', resultText: '你笑着说...', nextStepId: 'ending_good' }, { id: 'D', text: '换个话题', resultText: '你换个话题...', nextStepId: 'step3_shared' }] },
      'step2_d1': { id: 'step2_d1', content: '深吸一口气，你平静了一些。但心跳还是很快。', choices: [{ id: 'A', text: '主动说话', resultText: '你主动开口...', nextStepId: 'ending_good' }, { id: 'B', text: '继续等待', resultText: '你继续等待...', nextStepId: 'step3_shared' }, { id: 'C', text: '整理思路', resultText: '你整理了一下思路...', nextStepId: 'ending_normal' }, { id: 'D', text: '听音乐', resultText: '你假装听音乐...', nextStepId: 'step3_shared' }] },
      'step2_d2': { id: 'step2_d2', content: '她正在看你，四目相对的那一刻，时间仿佛静止了。', choices: [{ id: 'A', text: '打招呼', resultText: '你打了个招呼...', nextStepId: 'ending_perfect' }, { id: 'B', text: '微笑', resultText: '你笑了笑...', nextStepId: 'ending_good' }, { id: 'C', text: '低头', resultText: '你低下了头...', nextStepId: 'ending_awkward' }, { id: 'D', text: '说Hi', resultText: '你说了声Hi...', nextStepId: 'ending_good' }] },
      'step2_d3': { id: 'step2_d3', content: '数字跳动得很慢，电梯迟迟不到。', choices: [{ id: 'A', text: '按报警', resultText: '你想按报警...', nextStepId: 'step3_shared' }, { id: 'B', text: '耐心等待', resultText: '你耐心等待...', nextStepId: 'step3_shared' }, { id: 'C', text: '和她说话', resultText: '你和她说话...', nextStepId: 'ending_good' }, { id: 'D', text: '检查手机', resultText: '你检查手机...', nextStepId: 'step3_shared' }] },
      'step3_shared': {
        id: 'step3_shared',
        content: '突然，电梯剧烈晃动了一下，灯光闪烁后熄灭。黑暗中，你发现电梯停了。',
        choices: [
          { id: 'A', text: '深呼吸', resultText: '你深吸一口气...', nextStepId: 'ending_normal' },
          { id: 'B', text: '打开手电筒', resultText: '你打开手机手电筒...', nextStepId: 'ending_good' },
          { id: 'C', text: '喊"有人吗"', resultText: '你试着喊了两声...', nextStepId: 'ending_awkward' },
          { id: 'D', text: '等对方先说', resultText: '你等着她先开口...', nextStepId: 'ending_normal' },
        ],
      },
    },
  },

  // 场景2：相亲翻车
  blind_date: {
    id: 'blind_date',
    name: '相亲翻车',
    description: '相亲对象居然是前任！更尴尬的是...',
    icon: '💔',
    color: '#FF6B6B',
    playCount: 18234,
    rating: 4.9,
    endingCount: 4,
    estimatedTime: 30,
    tags: ['尴尬', '前任', '短剧'],
    startStepId: 'start',
    steps: {
      'start': {
        id: 'start',
        content: '你推开咖啡厅的门，准备迎接今天的相亲。等等...坐在窗边的那个人，怎么这么眼熟？',
        choices: [
          { id: 'A', text: '转身就跑', resultText: '你想转身逃跑...', nextStepId: 'step1_a' },
          { id: 'B', text: '硬着头皮上', resultText: '你深呼吸走了过去...', nextStepId: 'step1_b' },
          { id: 'C', text: '假装打电话', resultText: '你假装打电话...', nextStepId: 'step1_c' },
          { id: 'D', text: '仔细确认', resultText: '你揉了揉眼睛...', nextStepId: 'step1_d' },
        ],
      },
      'step1_a': {
        id: 'step1_a',
        content: '你已经转身，但门被服务员挡住了。更糟的是，她已经看到你了。',
        choices: [
          { id: 'A', text: '说是路人', resultText: '你说是路过...', nextStepId: 'step2_a1' },
          { id: 'B', text: '尴尬挥手', resultText: '你尴尬地挥了挥手...', nextStepId: 'step2_a2' },
          { id: 'C', text: '说走错了', resultText: '你说走错地方了...', nextStepId: 'step2_a3' },
          { id: 'D', text: '原地愣住', resultText: '你僵在原地...', nextStepId: 'step2_a4' },
        ],
      },
      'step1_b': {
        id: 'step1_b',
        content: '"好久不见。"你们异口同声。气氛瞬间凝固。咖啡师端来两杯咖啡，你们的。',
        choices: [
          { id: 'A', text: '问你也来相亲？', resultText: '你问她怎么也在这...', nextStepId: 'step2_b1' },
          { id: 'B', text: '说是巧合', resultText: '你说是巧合...', nextStepId: 'step2_b2' },
          { id: 'C', text: '坐下来聊聊', resultText: '你坐了下来...', nextStepId: 'step2_b3' },
          { id: 'D', text: '找个借口离开', resultText: '你找了个借口...', nextStepId: 'step2_b4' },
        ],
      },
      'step1_c': {
        id: 'step1_c',
        content: '你假装打电话，但里面传来的是："妈妈问我为什么跪着玩手机..."全咖啡厅都听见了。',
        choices: [
          { id: 'A', text: '挂掉电话', resultText: '你赶紧挂掉...', nextStepId: 'step2_c1' },
          { id: 'B', text: '继续演', resultText: '你继续演...', nextStepId: 'step2_c2' },
          { id: 'C', text: '静音跑路', resultText: '你静音跑路...', nextStepId: 'ending_awkward' },
        ],
      },
      'step1_d': {
        id: 'step1_d',
        content: '没错，就是她。你的前任。更糟糕的是，双方父母都在隔壁桌打麻将。',
        choices: [
          { id: 'A', text: '镇定打招呼', resultText: '你镇定地打招呼...', nextStepId: 'step2_d1' },
          { id: 'B', text: '假装没看到', resultText: '你假装没看到...', nextStepId: 'step2_d2' },
          { id: 'C', text: '落荒而逃', resultText: '你撒腿就跑...', nextStepId: 'ending_awkward' },
          { id: 'D', text: '上前确认', resultText: '你走过去确认...', nextStepId: 'ending_bad' },
        ],
      },
      'step2_a1': {
        id: 'step2_a1',
        content: '"你以为我是傻子吗？"她冷笑一声。你的相亲彻底失败了。',
        choices: [
          { id: 'A', text: '道歉', resultText: '你连忙道歉...', nextStepId: 'ending_awkward' },
          { id: 'B', text: '沉默', resultText: '你沉默了...', nextStepId: 'ending_bad' },
        ],
      },
      'step2_a2': {
        id: 'step2_a2',
        content: '"你也是来相亲的？"她笑着问。你尴尬地点点头。',
        choices: [
          { id: 'A', text: '说是', resultText: '你说是的...', nextStepId: 'ending_normal' },
          { id: 'B', text: '说不是', resultText: '你说不是...', nextStepId: 'ending_awkward' },
        ],
      },
      // 新增步骤
      'step2_b1': {
        id: 'step2_b1',
        content: '"对啊，你呢？"她反问你。你一时不知如何回答。空气凝固了三秒。',
        choices: [
          { id: 'A', text: '我也是', resultText: '你说是的...', nextStepId: 'step3_b1' },
          { id: 'B', text: '路过', resultText: '你说路过...', nextStepId: 'step3_b2' },
          { id: 'C', text: '开玩笑', resultText: '你开了个玩笑...', nextStepId: 'step3_b3' },
        ],
      },
      'step3_b1': {
        id: 'step3_b1',
        content: '"这么巧..."她低下头搅动咖啡。你们都知道这是命运的安排。',
        choices: [
          { id: 'A', text: '说缘分', resultText: '你说是缘分...', nextStepId: 'ending_good' },
          { id: 'B', text: '沉默', resultText: '你沉默了...', nextStepId: 'ending_normal' },
          { id: 'C', text: '问她意见', resultText: '你问她怎么想...', nextStepId: 'ending_perfect' },
        ],
      },
      'step3_b2': {
        id: 'step3_b2',
        content: '"这么巧？"她的眼神意味深长。你感觉心跳加速。',
        choices: [
          { id: 'A', text: '坐下聊聊', resultText: '你坐下了...', nextStepId: 'ending_good' },
          { id: 'B', text: '找借口走', resultText: '你找借口走了...', nextStepId: 'ending_awkward' },
        ],
      },
      'step3_b3': {
        id: 'step3_b3',
        content: '你开了个玩笑，她笑了。气氛突然轻松了很多。',
        choices: [
          { id: 'A', text: '继续聊', resultText: '你们继续聊...', nextStepId: 'ending_good' },
          { id: 'B', text: '要联系方式', resultText: '你要了联系方式...', nextStepId: 'ending_perfect' },
          { id: 'C', text: '尴尬告别', resultText: '你尴尬告别...', nextStepId: 'ending_normal' },
        ],
      },
      'step2_b2': {
        id: 'step2_b2',
        content: '"这么巧？"她的眼神意味深长。你感觉心跳加速。',
        choices: [
          { id: 'A', text: '坐下聊聊', resultText: '你坐下了...', nextStepId: 'step3_b4' },
          { id: 'B', text: '找借口走', resultText: '你找借口走了...', nextStepId: 'ending_awkward' },
        ],
      },
      'step3_b4': {
        id: 'step3_b4',
        content: '你们坐了下来，回忆起当年的点点滴滴。气氛逐渐轻松。',
        choices: [
          { id: 'A', text: '复合', resultText: '你提出复合...', nextStepId: 'ending_perfect' },
          { id: 'B', text: '重新认识', resultText: '你决定重新认识...', nextStepId: 'ending_good' },
          { id: 'C', text: '尴尬告别', resultText: '你尴尬告别...', nextStepId: 'ending_normal' },
        ],
      },
      'step2_b3': {
        id: 'step2_b3',
        content: '你们坐了下来，回忆起当年的点点滴滴。气氛逐渐轻松。',
        choices: [
          { id: 'A', text: '复合', resultText: '你提出复合...', nextStepId: 'ending_perfect' },
          { id: 'B', text: '重新认识', resultText: '你决定重新认识...', nextStepId: 'ending_good' },
          { id: 'C', text: '尴尬告别', resultText: '你尴尬告别...', nextStepId: 'ending_normal' },
        ],
      },
      'step2_b4': {
        id: 'step2_b4',
        content: '"其实..."她叫住了你。你回头，看到她复杂的眼神。',
        choices: [
          { id: 'A', text: '回去坐下', resultText: '你坐了回去...', nextStepId: 'ending_good' },
          { id: 'B', text: '快步离开', resultText: '你快步离开...', nextStepId: 'ending_awkward' },
        ],
      },
      'step2_c1': {
        id: 'step2_c1',
        content: '电话挂了，但她的目光一直追着你。你无处可逃。',
        choices: [
          { id: 'A', text: '硬着头皮上', resultText: '你硬着头皮走过去...', nextStepId: 'ending_normal' },
          { id: 'B', text: '从后门走', resultText: '你从后门溜走...', nextStepId: 'ending_awkward' },
        ],
      },
      'step2_c2': {
        id: 'step2_c2',
        content: '电话那头你妈说："儿子，相亲顺利吗？"全咖啡厅都听见了。',
        choices: [
          { id: 'A', text: '说很顺利', resultText: '你只能说很顺利...', nextStepId: 'ending_awkward' },
          { id: 'B', text: '挂掉跑路', resultText: '你挂掉就跑...', nextStepId: 'ending_bad' },
        ],
      },
      'step2_d1': {
        id: 'step2_d1',
        content: '双方父母看到了你们，气氛变得更加微妙。',
        choices: [
          { id: 'A', text: '大方介绍', resultText: '你大方介绍...', nextStepId: 'ending_perfect' },
          { id: 'B', text: '找借口拉走', resultText: '你找借口拉走她...', nextStepId: 'ending_good' },
          { id: 'C', text: '原地尴尬', resultText: '你原地尴尬...', nextStepId: 'ending_awkward' },
        ],
      },
      'step2_d2': {
        id: 'step2_d2',
        content: '你假装没看到，但她已经走过来了。',
        choices: [
          { id: 'A', text: '打招呼', resultText: '你打了个招呼...', nextStepId: 'ending_normal' },
          { id: 'B', text: '逃跑', resultText: '你撒腿就跑...', nextStepId: 'ending_awkward' },
        ],
      },
    },
  },

  // 场景3：用回第一版
  first_version: {
    id: 'first_version',
    name: '用回第一版',
    description: '甲方说"还是用回第一版吧"...',
    icon: '💼',
    color: '#4ECDC4',
    playCount: 34521,
    rating: 4.7,
    endingCount: 4,
    estimatedTime: 30,
    tags: ['职场', '甲方', '短剧'],
    startStepId: 'start',
    steps: {
      'start': {
        id: 'start',
        content: '周五晚上11点，甲方爸爸发来消息："还是用回第一版吧。"你盯着屏幕，深吸一口气。',
        choices: [
          { id: 'A', text: '好的收到', resultText: '你回复"好的"...', nextStepId: 'step1_a' },
          { id: 'B', text: '询问原因', resultText: '你问为什么...', nextStepId: 'step1_b' },
          { id: 'C', text: '表达不满', resultText: '你忍不住吐槽...', nextStepId: 'step1_c' },
          { id: 'D', text: '假装没看到', resultText: '你假装没看到...', nextStepId: 'step1_d' },
        ],
      },
      'step1_a': {
        id: 'step1_a',
        content: '"好的"发送成功。你开始默默改回第一版。改着改着，你突然意识到：这已经是第12版了。',
        choices: [
          { id: 'A', text: '继续改', resultText: '你继续改...', nextStepId: 'step2_a' },
          { id: 'B', text: '发朋友圈吐槽', resultText: '你发了条朋友圈...', nextStepId: 'ending_bad' },
          { id: 'C', text: '问甲方', resultText: '你问甲方...', nextStepId: 'step2_b' },
          { id: 'D', text: '提出建议', resultText: '你提出了优化建议...', nextStepId: 'ending_good' },
        ],
      },
      'step1_b': {
        id: 'step1_b',
        content: '"没什么原因，就是感觉第一版好。"甲方如是说。你压抑着怒火，试图讲道理。',
        choices: [
          { id: 'A', text: '说明成本', resultText: '你说明改版成本...', nextStepId: 'step2_c' },
          { id: 'B', text: '好的没问题', resultText: '你接受了...', nextStepId: 'step2_d' },
          { id: 'C', text: '直接开怼', resultText: '你忍不住了...', nextStepId: 'ending_bad' },
        ],
      },
      'step1_c': {
        id: 'step1_c',
        content: '"这已经是我们第13版了，您能明确说明需求吗？"你颤抖着发出这句话。甲方已读不回。',
        choices: [
          { id: 'A', text: '等待回复', resultText: '你等待回复...', nextStepId: 'step2_e' },
          { id: 'B', text: '主动打电话', resultText: '你打了电话过去...', nextStepId: 'ending_good' },
          { id: 'C', text: '撤回消息', resultText: '你撤回了消息...', nextStepId: 'ending_awkward' },
        ],
      },
      'step1_d': {
        id: 'step1_d',
        content: '周六早上，甲方消息："周末怎么没改？"你愣住了，这才想起自己根本没有改。',
        choices: [
          { id: 'A', text: '道歉并承诺', resultText: '你连忙道歉...', nextStepId: 'step2_f' },
          { id: 'B', text: '说明没看到', resultText: '你说没看到...', nextStepId: 'step2_g' },
          { id: 'C', text: '说周末有灵感', resultText: '你说周末有灵感...', nextStepId: 'step2_h' },
        ],
      },
      'step2_f': {
        id: 'step2_f',
        content: '你承诺周一交。甲方秒回："周五就要。"你发现这周有7天。',
        choices: [
          { id: 'A', text: '通宵改', resultText: '你通宵改...', nextStepId: 'ending_normal' },
          { id: 'B', text: '说明困难', resultText: '你说明困难...', nextStepId: 'ending_good' },
          { id: 'C', text: '拒绝', resultText: '你拒绝了...', nextStepId: 'ending_bad' },
        ],
      },
      'step2_g': {
        id: 'step2_g',
        content: '甲方回复："我周五发的，你周六没看到？"你无言以对。',
        choices: [
          { id: 'A', text: '道歉', resultText: '你道歉...', nextStepId: 'ending_normal' },
          { id: 'B', text: '解释', resultText: '你解释了...', nextStepId: 'ending_awkward' },
          { id: 'C', text: '开摆', resultText: '你开摆了...', nextStepId: 'ending_bad' },
        ],
      },
      'step2_h': {
        id: 'step2_h',
        content: '甲方说："灵感不能当饭吃，周一交。"你默默流泪。',
        choices: [
          { id: 'A', text: '好的', resultText: '你接受了...', nextStepId: 'ending_normal' },
          { id: 'B', text: '吐槽', resultText: '你吐槽了...', nextStepId: 'ending_bad' },
          { id: 'C', text: '离职', resultText: '你离职了...', nextStepId: 'ending_perfect' },
        ],
      },
      // 第二步
      'step2_a': {
        id: 'step2_a',
        content: '你改到凌晨2点，终于改完了。甲方回复："还是第一版好。"你沉默了。',
        choices: [
          { id: 'A', text: '默默接受', resultText: '你默默接受了...', nextStepId: 'ending_normal' },
          { id: 'B', text: '提出建议', resultText: '你提出建议...', nextStepId: 'ending_good' },
          { id: 'C', text: '发疯', resultText: '你崩溃了...', nextStepId: 'ending_bad' },
        ],
      },
      'step2_b': {
        id: 'step2_b',
        content: '你鼓起勇气问甲方："可以不改吗？"甲方秒回："不行。"',
        choices: [
          { id: 'A', text: '接受现实', resultText: '你接受了...', nextStepId: 'ending_normal' },
          { id: 'B', text: '继续争取', resultText: '你继续争取...', nextStepId: 'ending_good' },
          { id: 'C', text: '开摆', resultText: '你开摆了...', nextStepId: 'ending_awkward' },
        ],
      },
      'step2_c': {
        id: 'step2_c',
        content: '你发了一段小作文说明改版成本。甲方回复："我不懂技术，你看着办吧。"',
        choices: [
          { id: 'A', text: '好的收到', resultText: '你回复好的...', nextStepId: 'ending_normal' },
          { id: 'B', text: '坚持建议', resultText: '你坚持建议...', nextStepId: 'ending_good' },
          { id: 'C', text: '怼回去', resultText: '你怼回去了...', nextStepId: 'ending_bad' },
        ],
      },
      'step2_d': {
        id: 'step2_d',
        content: '你接受了。改完发给甲方，甲方说："还是用回第一版吧。"',
        choices: [
          { id: 'A', text: '好的', resultText: '你接受了...', nextStepId: 'ending_normal' },
          { id: 'B', text: '问为什么', resultText: '你问为什么...', nextStepId: 'ending_awkward' },
        ],
      },
      'step2_e': {
        id: 'step2_e',
        content: '等了半小时，甲方终于回复："用回第一版吧。"你吐血。',
        choices: [
          { id: 'A', text: '好的', resultText: '你接受了...', nextStepId: 'ending_normal' },
          { id: 'B', text: '开怼', resultText: '你开怼了...', nextStepId: 'ending_bad' },
          { id: 'C', text: '哭诉', resultText: '你哭诉了...', nextStepId: 'ending_good' },
        ],
      },
      'step2_f': {
        id: 'step2_f',
        content: '你承诺周一交。甲方说："周五就要。"你发现这周有7天。',
        choices: [
          { id: 'A', text: '通宵改', resultText: '你通宵改...', nextStepId: 'ending_normal' },
          { id: 'B', text: '说明困难', resultText: '你说明困难...', nextStepId: 'ending_good' },
          { id: 'C', text: '拒绝', resultText: '你拒绝了...', nextStepId: 'ending_bad' },
        ],
      },
    },
  },
};

// 结局数据
export const endings: Record<string, Ending[]> = {
  elevator: [
    {
      id: 'ending_perfect',
      sceneId: 'elevator',
      type: 'perfect',
      name: '在一起',
      description: '你们交换了联系方式，后来经常一起出来。你们在一起了！',
      goldSentence: '原来最暗的时刻，才能看到最真的心。',
      probability: 0.15,
    },
    {
      id: 'ending_good',
      sceneId: 'elevator',
      type: 'good',
      name: '朋友以上',
      description: '虽然没有在一起，但你们成了好朋友，偶尔会约出来吃饭。',
      goldSentence: '有些话，说出口就赢了。',
      probability: 0.25,
    },
    {
      id: 'ending_normal',
      sceneId: 'elevator',
      type: 'normal',
      name: '各回各家',
      description: '尴尬地告别，各自回到各自的生活。',
      goldSentence: '最怕空气突然安静。',
      probability: 0.30,
    },
    {
      id: 'ending_awkward',
      sceneId: 'elevator',
      type: 'awkward',
      name: '朋友都做不成',
      description: '你说了什么不该说的话，现在连朋友都没得做了。',
      goldSentence: '30秒毁掉所有。',
      probability: 0.30,
    },
  ],

  // 相亲翻车结局
  blind_date: [
    {
      id: 'ending_perfect',
      sceneId: 'blind_date',
      type: 'perfect',
      name: '复合',
      description: '原来都是命中注定！你们决定重新在一起。',
      goldSentence: '有些人，注定会再相遇。',
      probability: 0.15,
    },
    {
      id: 'ending_good',
      sceneId: 'blind_date',
      type: 'good',
      name: '重新认识',
      description: '你们决定放下过去，重新认识彼此。',
      goldSentence: '有些人，值得再给一次机会。',
      probability: 0.25,
    },
    {
      id: 'ending_normal',
      sceneId: 'blind_date',
      type: 'normal',
      name: '尴尬散场',
      description: '这次相亲以尴尬收场，但至少礼貌地道了别。',
      goldSentence: '有些人，不合适就是不合适。',
      probability: 0.35,
    },
    {
      id: 'ending_awkward',
      sceneId: 'blind_date',
      type: 'awkward',
      name: '被父母混合双打',
      description: '双方父母都在隔壁桌！大型社死现场。',
      goldSentence: '相亲有风险，投资需谨慎。',
      probability: 0.25,
    },
    {
      id: 'ending_bad',
      sceneId: 'blind_date',
      type: 'bad',
      name: '彻底失败',
      description: '你说了什么不该说的话，相亲彻底失败。',
      goldSentence: '有些话，宁愿烂在心里。',
      probability: 0.10,
    },
  ],

  // 用回第一版结局
  first_version: [
    {
      id: 'ending_perfect',
      sceneId: 'first_version',
      type: 'perfect',
      name: '说服甲方',
      description: '你成功说服甲方，第一版确实最好，节省了大量时间。',
      goldSentence: '专业的人，做专业的事。',
      probability: 0.15,
    },
    {
      id: 'ending_good',
      sceneId: 'first_version',
      type: 'good',
      name: '默默接受',
      description: '虽然无奈，但你还是接受了。成年人嘛。',
      goldSentence: '成年人的世界，没有容易二字。',
      probability: 0.30,
    },
    {
      id: 'ending_normal',
      sceneId: 'first_version',
      type: 'normal',
      name: '继续改第13版',
      description: '你开始了第13版的修改。',
      goldSentence: '甲方虐我千百遍，我待甲方如初恋。',
      probability: 0.35,
    },
    {
      id: 'ending_bad',
      sceneId: 'first_version',
      type: 'bad',
      name: '失业',
      description: '你终于忍不住了："老子不干了！"',
      goldSentence: '世界这么大，我想去看看。',
      probability: 0.20,
    },
    {
      id: 'ending_awkward',
      sceneId: 'first_version',
      type: 'awkward',
      name: '撤回消息',
      description: '你撤回了那条消息，但甲方已经看到了。',
      goldSentence: '覆水难收。',
      probability: 0.10,
    },
  ],
};

// 辅助函数
export function getSceneStep(sceneId: string, stepId: string): SceneStep | null {
  const scene = scenes[sceneId];
  if (!scene) return null;
  return scene.steps[stepId] || null;
}

export function getStartStep(sceneId: string): SceneStep | null {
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
