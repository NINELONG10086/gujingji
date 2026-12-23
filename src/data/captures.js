/**
 * 妖精定影小关卡配置。
 * 关卡数据里的 visitor / spirit 只需写 capture: '<id>'，点击镜中形象时
 * 由 LevelScene 打开对应小关卡；成功或跳过后才录入原有线索。
 */
export const CAPTURE_GAMES = {
  shan: {
    type: 'spot',
    title: '照异',
    seal: '异',
    hint: '镜光扫过，找出四处不属于人的破绽。',
    initialProgress: '破绽 0 / 4',
    image: 'assets/capture/shan-capture.png',
    targets: [
      { id: 'arm', label: '长臂', x: 14, y: 52, w: 20, h: 26 },
      { id: 'fur', label: '白毛', x: 27, y: 24, w: 19, h: 18 },
      { id: 'handFur', label: '袖中白毛', x: 46, y: 39, w: 16, h: 15 },
      { id: 'claw', label: '卷指', x: 64, y: 63, w: 18, h: 20 },
    ],
    wrongFeedback: [
      '镜光掠过，只是一道寻常的衣褶。',
      '那里还是人的模样，换个地方再看。',
      '破绽藏在长臂、肩头、袖口与垂出的手上。',
    ],
    successMessage: '四处破绽齐现，白猿之形再藏不住。',
    successSeal: '异',
    skipLabel: '跳过定影',
  },

  mao: {
    type: 'channels',
    title: '引水',
    seal: '水',
    hint: '转动石槽，把水引到毛生藏身的墙角。',
    initialProgress: '水路未通',
    reward: 'assets/objects/visitor-mao-awake.png',
    grid: { cols: 3, rows: 3 },
    start: { col: 0, row: 1, side: 'W', label: '阶前水迹' },
    exit: { col: 2, row: 1, side: 'E', label: '墙角湿影' },
    tiles: [
      { id: 'a', col: 0, row: 1, kind: 'elbow', baseEdges: ['W', 'S'], solvedTurns: 0 },
      { id: 'b', col: 0, row: 2, kind: 'elbow', baseEdges: ['W', 'S'], solvedTurns: 2 },
      { id: 'c', col: 1, row: 2, kind: 'elbow', baseEdges: ['W', 'S'], solvedTurns: 1 },
      { id: 'd', col: 1, row: 1, kind: 'elbow', baseEdges: ['W', 'S'], solvedTurns: 3 },
      { id: 'e', col: 2, row: 1, kind: 'straight', baseEdges: ['W', 'E'], solvedTurns: 0 },
    ],
    successMessage: '水到湿处，青甲自现。',
    successSeal: '水',
    skipLabel: '跳过定影',
  },

  rooster: {
    type: 'trap',
    title: '围鸡',
    seal: '围',
    hint: '在六边形棋盘上落子，堵住老雄鸡逃向边缘的去路。',
    initialProgress: '未围住 · 已落 0 子',
    board: { radius: 4, walls: 10 },
    roosterSprite: 'assets/objects/spirit-rooster.png',
    escapeMessage: '它从边缘溜走了，这一局重来。',
    successMessage: '退路尽封，戴冠郎被围在镜中。',
    successSeal: '围',
    skipLabel: '跳过定影',
  },

  gecko: {
    type: 'geckoSlides',
    title: '拼影',
    seal: '形',
    hint: '移动图块，把打乱的守宫拼回原形。',
    initialProgress: '守宫 0 / 8',
    image: 'assets/capture/spirit-gecko-square.png',
    referenceImage: 'assets/capture/spirit-gecko-square.png',
    size: 3,
    shuffleMoves: 30,
    successMessage: '守宫拼回原形，尾尖灯灰也亮了。',
    successSeal: '形',
    skipLabel: '跳过定影',
  },

  weasel: {
    type: 'measure',
    title: '倒茶',
    seal: '茶',
    hint: '三只茶器互相倒茶，每次倒到倒空或倒满；量出中盏里的四份茶。',
    initialProgress: '中盏 0 / 4',
    vessels: [
      { id: 'pot', label: '茶海', capacity: 8, size: 'large' },
      { id: 'mid', label: '中盏', capacity: 5, size: 'medium' },
      { id: 'small', label: '小盏', capacity: 3, size: 'small' },
    ],
    initialAmounts: [8, 0, 0],
    targetVessel: 'mid',
    targetAmount: 4,
    reward: 'assets/objects/spirit-weasel.png',
    resetLabel: '倒掉重来',
    successMessage: '四份茶刚刚好，壁孔里探出鼠狼的细影。',
    successSeal: '茶',
    skipLabel: '跳过定影',
  },

  rat: {
    type: 'moles',
    title: '镜光打地鼠',
    seal: '照',
    hint: '镜光作准星，照中探头的老鼠五次。',
    initialProgress: '已照中 0 / 5',
    hits: 5,
    popMs: 1500,
    gapMs: 420,
    background: 'assets/backgrounds/lifu-attic.png',
    ratSprite: 'assets/objects/spirit-rat.png',
    holes: [
      { id: 'hole-1', x: 48, y: 80, w: 9, h: 11 },
      { id: 'hole-2', x: 59, y: 74, w: 9, h: 11 },
      { id: 'hole-3', x: 70, y: 79, w: 9, h: 11 },
      { id: 'hole-4', x: 80, y: 73, w: 9, h: 11 },
    ],
    successMessage: '木屑落尽，墙脚肥影无处可躲。',
    successSeal: '照',
    skipLabel: '跳过定影',
  },

  fox: {
    type: 'foxThreads',
    title: '解线',
    seal: '线',
    hint: '她身上的红线缠成了五段旧梦。先替她解开红绳，再一根根解开旧梦。',
    initialProgress: '红线未解',
    tiedImage: 'assets/capture/fox/fox-tied.png',
    tiedCaption: '五根红线缠着她。每一根，都是她做过的一场人。',
    tiedButtonLabel: '帮她解开红绳',
    foxSprite: 'assets/objects/spirit-fox.png',
    humanSprite: 'assets/objects/yingwu.png',
    finalCaption: '五线尽解，她终于以人形散去。',
    identities: [
      {
        id: 'huashan',
        label: '华山松下老狸',
        title: '华山松下',
        subtitle: '华山 · 府君庙前长松',
        background: 'assets/capture/fox/bg-huashan.png',
        sprites: [
          { src: 'assets/objects/spirit-fox.png', left: 45, bottom: 5, height: 74 },
        ],
        story: [
          '华山府君庙前，长松下的风她听了千年。府君追捕的那一夜，她第一次把身子缩成人形，逃入人间。',
        ],
        tasks: [
          {
            id: 'fox',
            label: '松下老狸',
            rect: { x: 31, y: 23, w: 31, h: 60 },
            lines: [
              { speaker: '古镜', text: '她坐在松下，尾巴上还缠着山雾。千年光阴，对她不过一场长梦。' },
              { speaker: '老狸', text: '府君追捕那夜，我只想着：若能变成人的模样，或许就能在人世多留一会儿。' },
            ],
          },
          {
            id: 'pine',
            label: '古松',
            rect: { x: 5, y: 8, w: 27, h: 54 },
            lines: [
              { speaker: '古镜', text: '古松的根扎在府君庙前，她的影子曾藏在每一道松影里。' },
              { speaker: '老狸', text: '我听过庙里的钟，也听过山下人家的更漏。' },
            ],
          },
          {
            id: 'temple',
            label: '府君庙',
            rect: { x: 66, y: 38, w: 22, h: 28 },
            lines: [
              { speaker: '古镜', text: '山雾深处露出旧庙的飞檐。府君庙前，长松之下，是她最初的地方。' },
              { speaker: '老狸', text: '庙里的灯太冷了。我逃了那么远，还是没能逃出那面镜子。' },
            ],
          },
        ],
        exit: { label: '拨开松枝', icon: 'branch' },
      },
      {
        id: 'chen',
        label: '陈思恭义女',
        title: '陈思恭义女',
        subtitle: '河渭之间 · 檐下旧影',
        background: 'assets/capture/fox/bg-chen.png',
        sprites: [
          { src: 'assets/capture/fox/yingwu-daughter.png', left: 30, bottom: 0, height: 84 },
          { src: 'assets/capture/fox/chen-si-gong.png', left: 70, bottom: 1, height: 80 },
        ],
        story: [
          '逃到河渭之间，陈思恭收她做了义女。檐下读书、晨起奉茶，人间的灯火第一次照到她身上。',
        ],
        tasks: [
          {
            id: 'chen',
            label: '陈思恭',
            rect: { x: 55, y: 19, w: 30, h: 70 },
            lines: [
              { speaker: '陈思恭', text: '那日她倒在门前，问她姓名也不说，只道自己无处可去。' },
              { speaker: '陈思恭', text: '我便收她做了义女。她识字很快，也懂得照顾人。' },
            ],
          },
          {
            id: 'yingwu',
            label: '鹦鹉',
            rect: { x: 14, y: 16, w: 30, h: 78 },
            lines: [
              { speaker: '古镜', text: '她学人束发，学人奉茶，也学着把耳朵与尾巴藏好。' },
              { speaker: '老狸', text: '义父教我读书。我那时真以为，日子可以一直这样过下去。' },
            ],
          },
          {
            id: 'scroll',
            label: '檐下书卷',
            image: 'assets/capture/fox/items/eave-books.png',
            imageScale: 0.78,
            rect: { x: 38, y: 60, w: 12, h: 22 },
            lines: [
              { speaker: '古镜', text: '檐下的旧书还摊开着，书页间夹着一片干去的松针。' },
              { speaker: '老狸', text: '人间最暖的一个字，是“家”。' },
            ],
          },
        ],
        exit: { label: '对义父一拜', icon: 'bow' },
      },
      {
        id: 'chai',
        label: '柴华之妻',
        title: '柴华之妻',
        subtitle: '灯下旧酒 · 一时安稳',
        background: 'assets/capture/fox/bg-chai.png',
        sprites: [
          { src: 'assets/capture/fox/yingwu-wife.png', left: 16, bottom: 0, height: 84 },
          { src: 'assets/capture/fox/chai-hua.png', left: 36, bottom: 0, height: 82 },
        ],
        story: [
          '后来她嫁给柴华。灯下添酒、灯外添衣，日子像一场她不敢醒的梦。',
        ],
        tasks: [
          {
            id: 'chai',
            label: '柴华',
            rect: { x: 28, y: 17, w: 25, h: 72 },
            lines: [
              { speaker: '柴华', text: '她话不多，却把一间旧屋收拾得很暖。' },
              { speaker: '柴华', text: '我不知她从何处来。她不说，我也就不再问。' },
            ],
          },
          {
            id: 'yingwu',
            label: '鹦鹉',
            rect: { x: 4, y: 15, w: 22, h: 80 },
            lines: [
              { speaker: '古镜', text: '她为人添酒时，手指总会停一停，像要记住这一刻的灯色。' },
              { speaker: '老狸', text: '我嫁过人。也想过，就在这盏灯下过完一辈子。' },
            ],
          },
          {
            id: 'wine',
            label: '酒盏',
            rect: { x: 61.5, y: 53.5, w: 7, h: 13 },
            lines: [
              { speaker: '古镜', text: '桌上两只酒盏，一只已冷，一只还温着。' },
              { speaker: '老狸', text: '人间的酒不烈，却最难放下。' },
            ],
          },
        ],
        exit: { label: '放下酒盏', icon: 'cup' },
      },
      {
        id: 'li',
        label: '李无傲所携之人',
        title: '李无傲所携之人',
        subtitle: '韩城 · 荒路风尘',
        background: 'assets/capture/fox/bg-li.png',
        sprites: [
          { src: 'assets/capture/fox/li-wu-ao.png', left: 27, bottom: 0, height: 88 },
          { src: 'assets/capture/fox/yingwu-travel.png', left: 72, bottom: 0, height: 84 },
        ],
        story: [
          '逃到韩城，她被李无傲劫走，随他走了好几年。风沙里，她把自己的名字藏得更深。',
        ],
        tasks: [
          {
            id: 'li',
            label: '李无傲',
            rect: { x: 9, y: 16, w: 35, h: 78 },
            lines: [
              { speaker: '李无傲', text: '跟着我走，总比你一个人在荒山里强。' },
              { speaker: '古镜', text: '他说话时并未回头。她也没有应声，只把斗篷拢紧了些。' },
            ],
          },
          {
            id: 'yingwu',
            label: '鹦鹉',
            rect: { x: 54, y: 16, w: 34, h: 78 },
            lines: [
              { speaker: '老狸', text: '他劫走我，也带着我走过许多地方。荒路、风沙、没有名字的驿站。' },
              { speaker: '古镜', text: '她学会了在马背上把尾巴藏进斗篷里。' },
            ],
          },
          {
            id: 'hairpin',
            label: '断簪',
            image: 'assets/capture/fox/items/broken-hairpin.png',
            imageScale: 0.42,
            imageBrightness: 0.7,
            rect: { x: 43, y: 65, w: 12, h: 22 },
            lines: [
              { speaker: '古镜', text: '路边草丛里落着半截断簪。是她自己的，还是路上捡的，已经无人知道。' },
              { speaker: '老狸', text: '有些东西丢了，反倒轻了。' },
            ],
          },
        ],
        exit: { label: '放下断簪', icon: 'hairpin' },
      },
      {
        id: 'yingwu',
        label: '鹦鹉',
        title: '鹦鹉',
        subtitle: '长乐坡 · 程雄家',
        background: 'assets/backgrounds/yingwu-house-mirror.png',
        sprites: [
          { src: 'assets/objects/yingwu.png', left: 18, bottom: 0, height: 82 },
          { src: 'assets/objects/cheng-xiong.png', left: 82, bottom: 0, height: 84 },
        ],
        story: [
          '最后，她被寄留在程雄家，成了婢女鹦鹉。五段人身重叠在一起，直到古镜照见那只被红线缠住的狐。',
        ],
        tasks: [
          {
            id: 'yingwu',
            label: '鹦鹉',
            rect: { x: 6, y: 15, w: 21, h: 80 },
            lines: [
              { speaker: '程雄', text: '她刚来时病得厉害，只说自己叫鹦鹉。' },
              { speaker: '古镜', text: '名字是旧客留下的，她一直没有改。' },
            ],
          },
          {
            id: 'cheng',
            label: '程雄',
            rect: { x: 74, y: 15, w: 19, h: 80 },
            lines: [
              { speaker: '程雄', text: '那位客人说回来再取，可两个月过去，再没回来。我留她住下，她也就留到了今日。' },
              { speaker: '古镜', text: '收留她的人，不知道她等了多久。' },
            ],
          },
          {
            id: 'mirrorBox',
            label: '镜匣',
            rect: { x: 58, y: 51, w: 14, h: 21 },
            lines: [
              { speaker: '古镜', text: '茶案上的旧镜匣还未合拢。她一见镜子，就跪了下去。' },
              { speaker: '老狸', text: '我做过人的义女、妻子，也被劫走过、寄留过。走到最后，只差这一场酒。' },
            ],
          },
        ],
        exit: { label: '合上镜匣', icon: 'mirrorBox' },
      },
    ],
    successSeal: '线',
    skipLabel: '跳过定影',
  },

  zizhenOrder: {
    type: 'order',
    layout: 'dream',
    kicker: '终章送别',
    title: '归梦',
    seal: '梦',
    hint: '排好旧梦的因果，才能送她离开。',
    initialProgress: '旧梦四段',
    cards: [
      {
        id: 'plague',
        label: '蒲陕大疫',
        sub: '百姓有罪 · 天与之疾',
        image: 'assets/backgrounds/zizhen-dream.png',
        tone: 'cold',
      },
      {
        id: 'mirror',
        label: '张龙驹持镜夜照',
        sub: '镜于匣中自鸣 · 夜照病家',
        image: 'assets/backgrounds/zizhen-dream.png',
        accent: 'assets/objects/ancient-mirror-awake.png',
        accentClass: 'is-mirror',
        tone: 'cold',
      },
      {
        id: 'dream',
        label: '紫珍托梦请停镜',
        sub: '不愿反天救物',
        image: 'assets/backgrounds/zizhen-dream.png',
        accent: 'assets/objects/spirit-zizhen.png',
        accentClass: 'is-spirit',
        tone: 'dream',
      },
      {
        id: 'recovery',
        label: '后月病愈',
        sub: '病者渐愈 · 神物将去',
        image: 'assets/backgrounds/lushan-cottage.png',
        tone: 'warm',
      },
    ],
    correctOrder: ['plague', 'mirror', 'dream', 'recovery'],
    submitLabel: '落印归梦',
    wrongFeedback: [
      '旧梦的先后还没有理顺：先起疫，再照镜，后有托梦与病愈。',
      '是谁持镜夜照，谁又在梦中请他停镜？再排一次。',
      '大疫、照镜、托梦、病愈，四段因果还差一点。',
    ],
    successMessage: '旧梦因果已明，紫珍的请求完整了。',
    successSeal: '梦',
    skipLabel: '跳过归梦',
  },

  mirrorClose: {
    type: 'mirrorClose',
    kicker: '终章送别',
    title: '合镜',
    seal: '合',
    hint: '按住镜面，把最后一缕光收进匣中。',
    initialProgress: '镜光未收',
    escapeBehavior: 'skip',
    image: 'assets/objects/ancient-mirror-empty.png',
    holdDuration: 1400,
    successMessage: '镜光归匣，紫珍远去。',
    successSeal: '合',
    skipLabel: '跳过合镜',
  },
};

export function getCaptureGame(id) {
  return CAPTURE_GAMES[id] ?? null;
}

export default CAPTURE_GAMES;
