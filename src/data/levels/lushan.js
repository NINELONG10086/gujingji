/**
 * 第五回 · 庐山别镜（终章）
 * ------------------------------------------------------------------
 * 剧情依据：《古镜记》「庐山苏宾」「张龙驹梦镜精」「镜去匣空」诸段。
 * 庐山草堂问镜后，王勣入古镜旧梦，亲眼看见大业九年蒲陕疫夜里
 * 紫珍托梦张龙驹的往事；梦醒后回到草堂，以两问完成终局落印。
 *
 * 本章是唯一的多场景关卡：主场景（现实） + scenes.dream（紫珍旧梦）。
 * 坐标均为相对 16:9 舞台的百分比。
 */
export const LUSHAN_LEVEL = {
  id: 'lushan',
  chapter: '第五回',
  chapterLatin: 'CHAPTER V',
  title: '庐山别镜',
  subtitle: '庐山 · 黄昏至入梦',
  place: '庐山草堂',
  sealChar: '别',
  menu: {
    startKicker: '终章',
    startLabel: '入庐山草堂',
    tag: '终章',
  },
  images: {
    background: 'assets/backgrounds/lushan-cottage.png',
    mirror: 'assets/objects/ancient-mirror.png',
    mirrorAwake: 'assets/objects/ancient-mirror-awake.png',
  },
  music: 'assets/audio/lushan-cottage.mp3',

  /** 终章送别：梦醒回到草堂后先排旧梦因果，两问落印后再合镜。 */
  farewell: {
    returnOrder: 'zizhenOrder',
    afterSolved: 'mirrorClose',
  },

  intro: {
    chapter: '第五回',
    title: '庐山别镜',
    date: '庐山 · 黄昏至入梦',
    lines: [
      '李府事了，王勣携镜北归。行至庐山，山雾深处有人煮茶相候——正是来信相邀的处士苏宾。',
      '苏宾不问来意，只将茶盏推过来：“你这一路，龟猿、鼠狼、守宫，都伏了你的镜子。可你有没有想过，这镜子为什么能伏它们？”',
    ],
    footnote: '据《古镜记》所载 · 庐山处士苏宾问镜，紫珍别去，镜归空匣',
    action: '推门入草堂',
  },

  objectives: {
    explore: '细查草堂，听苏宾说起镜中旧灵',
    event: '茶烟渐起，且听苏宾问镜',
    mirror: '镜中旧梦已开，查看梦里的旧事',
    deduce: '关键线索已齐，打开线索册推镜定论',
    done: '镜去人归，全剧终',
  },

  hint: {
    start: '点击草堂中的可疑之处',
    trace: '右上角「寻迹」可显露调查点',
  },

  spotsLabel: '草堂中的调查点',

  leave: {
    title: '暂别草堂？',
    text: '此时归卷，本回尚未完成的调查与线索不会保留。',
    sub: '茶烟未散，镜中那一眼，也许还在等你。',
  },

  hotspots: [
    {
      id: 'oldNote',
      name: '案上旧札',
      kind: 'environment',
      rect: { x: 44.5, y: 67.5, w: 20.5, h: 17.5 },
      normal: {
        speaker: '王勣',
        clueId: 'C02',
        text: '案上摊着一卷旧札，几枚卦签压在纸边。札中记着大业九年蒲陕大疫：张龙驹持镜夜照病家，镜于匣中自鸣；当夜梦见一人来托，醒来疫者渐愈。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过旧札，墨字依旧，卦签却像被什么轻轻拨乱。札末有一行小字：“她入梦来，不为作祟，只为请王公停镜。”',
      },
    },
    {
      id: 'teaStove',
      name: '茶炉',
      kind: 'environment',
      rect: { x: 75.0, y: 61.0, w: 18.0, h: 23.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C03',
        text: '炭火正红，小釜里的水沸着，白汽顺着壶嘴升起。案上摆着两只茶盏——他等的不是一个人。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜中炭火仍是红的，茶烟却像凝在半空。两只茶盏一前一后，仿佛其中一只正等一位看不见的客人。',
      },
    },
  ],

  residents: [
    {
      id: 'suBin',
      name: '苏宾',
      sprite: 'assets/objects/su-bin.png',
      // 站在茶案左侧，身体自然朝向右侧的王勣与镜中灵，避开茶案桌面穿插
      rect: { x: 24.91, y: 40.5, w: 10.18, h: 51.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C01',
        text: '苏宾立在茶案旁，神色安然，像早已知晓王勣会来。他道：“此镜是天地精气所钟，神物不久居人间。镜中还有一位旧灵，曾入王家旧梦；她是谁、所求为何，须你自己入镜问她。”',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过苏宾，他清瘦的身影仍是凡人模样，没有半分妖气。茶烟在他袖边缓缓散开，他抬眼望向镜中，像早就在等她出现。',
      },
    },
  ],

  spirits: [
    {
      id: 'zizhen',
      name: '镜中灵',
      sprite: 'assets/objects/spirit-zizhen.png',
      // 悬在茶案后方，与左侧苏宾相对；旧梦醒来后，她在草堂显形等候最后一问
      modes: ['normal', 'mirror'],
      rect: { x: 46.42, y: 20.0, w: 21.17, h: 61.0 },
      normal: {
        speaker: '王勣',
        text: '紫珍的身影悬在茶案后方，龙首蛇身，朱冠紫服，墨色与冷光在她身周缓缓流转。她没有再入梦，只是安静地等着王勣把最后两问定下。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光之中，那道旧梦里的身影又缓缓显形：龙首蛇身，头戴朱冠，身披紫服。她隔着镜面望向王勣，像在等最后一句问话。',
      },
    },
  ],

  clues: [
    {
      id: 'C01',
      title: '神物不久居人间',
      category: 'normal',
      source: '苏宾',
      essential: true,
      description:
        '苏宾说破古镜来历：此镜是天地精气所钟，神物不久居人间；镜中还有一位旧灵，曾入王家旧梦，须亲自入镜问她。',
    },
    {
      id: 'C02',
      title: '王度旧札',
      category: 'normal',
      source: '案上旧札',
      essential: true,
      description:
        '旧札记着大业九年蒲陕大疫：张龙驹持镜夜照，镜于匣中自鸣；梦见一人来托，醒来疫者渐愈。札末说，她入梦是为请王公停镜。',
    },
    {
      id: 'C03',
      title: '最后一盏茶',
      category: 'normal',
      source: '茶炉',
      essential: false,
      description:
        '炭火正红，小釜里的水沸着；案上却摆着两只茶盏——苏宾等的不是一个人。',
    },
    {
      id: 'C04',
      title: '张龙驹的梦',
      category: 'normal',
      source: '张龙驹',
      essential: true,
      description:
        '张龙驹在梦中听见一位龙头蛇身、朱冠紫服的身影自称“紫珍”，说她“常有德于君家”，此来只为相托。',
    },
    {
      id: 'C05',
      title: '天与之疾',
      category: 'normal',
      source: '病榻与药炉',
      essential: true,
      description:
        '蒲陕大疫，张家数十口同病。紫珍托张龙驹转告王公：百姓有罪，天与之疾，她不愿再被用来“反天救物”。',
    },
    {
      id: 'C06',
      title: '镜中紫珍',
      category: 'mirror',
      source: '镜中紫珍',
      essential: true,
      description:
        '镜光里，龙首蛇身、朱冠紫服的身影清晰可见；面目隐在墨光中，只有一双温和而疲惫的眼睛。',
    },
  ],

  /**
   * 苏宾点破“神物不久居人间”，但不直接说破紫珍之名；
   * 收齐两条肉眼线索后，王勣入镜，进入独立可玩的紫珍旧梦。
   */
  encounter: {
    trigger: ['C01', 'C02'],
    nextScene: 'dream',
    toastSeal: '梦',
    toastLabel: '问镜',
    toastTitle: '镜中旧梦',
    toastDetail: '王勣入镜，所见大业九年蒲陕旧事',
    nudgeAria: '苏宾已点破古镜来历，请入镜中旧梦',
    lines: [
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '炭火轻爆，茶烟在草堂里缓缓升起。山外的暮色正一寸寸沉下来。',
      },
      {
        speaker: '苏宾',
        tone: 'guest',
        text: '此镜是天地精气所钟，神物不久居人间。你这一路所照的，都是世间小妖；古镜里还住着一位旧灵，曾入王家旧梦。',
      },
      {
        speaker: '王勣',
        tone: 'wang',
        text: '她是何等模样？所求为何？',
      },
      {
        speaker: '苏宾',
        tone: 'guest',
        text: '我不说破。她是谁、所求为何，你须自己入镜问她。只记住：她若现身，不是来害人的。',
      },
      {
        speaker: '古镜',
        tone: 'mirror',
        text: '镜面忽然泛冷，庐山草堂在镜光里一寸寸退远。',
      },
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '再睁眼时，已是大业九年的蒲陕夜疫。药气与冷月一同漫进屋里。',
      },
    ],
  },

  /**
   * 终章旧梦：独立场景，收集 C04 / C05 / C06 后自动“梦醒”返回草堂。
   * 旧梦只换背景与调查点，线索册与已得线索不清空。
   */
  scenes: {
    dream: {
      background: 'assets/backgrounds/zizhen-dream.png',
      subtitle: '大业九年 · 蒲陕旧梦',
      place: '张龙驹家',
      objectives: {
        explore: '旧梦未醒：查看病榻、药炉与镜中身影',
        event: '旧梦未醒：查看病榻、药炉与镜中身影',
        mirror: '旧梦未醒：查看病榻、问张龙驹，再拨镜看镜中紫珍',
        deduce: '旧梦未醒：查看病榻、问张龙驹，再拨镜看镜中紫珍',
        done: '旧梦已尽，镜光将收',
      },
      enterToast: {
        seal: '梦',
        label: '镜中旧梦',
        title: '大业九年 · 蒲陕',
        detail: '张龙驹家',
      },
      hotspots: [
        {
          id: 'medicine',
          name: '病榻与药炉',
          kind: 'environment',
          rect: { x: 10.0, y: 55.5, w: 27.0, h: 26.0 },
          normal: {
            speaker: '王勣',
            clueId: 'C05',
            text: '几张草席上躺着同病的人，药炉余火将熄。张龙驹低声说，梦里那人请他转告王公：“百姓有罪，天与之疾，奈何使我反天救物？且病至后月，当见愈，无为我苦。”',
          },
          mirror: {
            speaker: '古镜',
            text: '镜光照过病榻，病者眉心有一点冷月似的青气。药炉里的火明明不旺，屋里却弥漫着一股压得人喘不过气的温热。',
          },
        },
        {
          id: 'mirrorCase',
          name: '案上镜匣',
          kind: 'environment',
          rect: { x: 78.5, y: 52.5, w: 17.5, h: 20.0 },
          normal: {
            speaker: '王勣',
            text: '木案上开着镜匣，匣中空空，只有旧漆在月光里泛出一点冷色。张龙驹说，疫病最重时，他就是把这面镜子放在病榻前，照了一夜又一夜。',
          },
          mirror: {
            speaker: '古镜',
            text: '镜光照进空匣，匣底浮起一层薄薄的旧药气。旧梦里的这面镜子，比现实中的更沉默，像已经把力气都借给了这间屋子。',
          },
        },
      ],
      residents: [
        {
          id: 'zhangLongju',
          name: '张龙驹',
          sprite: 'assets/objects/zhang-longju.png',
          rect: { x: 35.0, y: 37.0, w: 9.0, h: 48.0 },
          normal: {
            speaker: '王勣',
            clueId: 'C04',
            text: '张龙驹守着镜匣，眼中满是熬夜的血丝。他说，梦里有一位龙头蛇身、朱冠紫服的身影，自称镜精“紫珍”，又说“常有德于君家”，此来只为相托。',
          },
          mirror: {
            speaker: '古镜',
            text: '镜光照过张龙驹，他仍是肉身凡胎，只是疲惫得厉害。旧梦里的他尚不知道，这面镜子要等许多年后才会回到庐山。',
          },
        },
      ],
      spirits: [
        {
          id: 'zizhen',
          name: '镜中紫珍',
          sprite: 'assets/objects/spirit-zizhen.png',
          rect: { x: 55.0, y: 20.0, w: 17.4, h: 50.0 },
          mirror: {
            speaker: '古镜',
            clueId: 'C06',
            text: '镜光里，那道身影比梦话更清晰：龙首蛇身，朱冠紫服，面目隐在墨光深处，只有一双温和而疲惫的眼睛望向王家的方向。',
          },
        },
      ],
      returnScene: 'main',
      returnTrigger: ['C04', 'C05', 'C06'],
      returnLines: [
        {
          speaker: '古镜',
          tone: 'mirror',
          text: '旧梦将尽。镜光一收，药气与月色都退去了。',
        },
        {
          speaker: '旁白',
          tone: 'narrator',
          text: '王勣仍在庐山草堂，茶还温着。苏宾看着他，像在等一句早已知道的答案。',
        },
        {
          speaker: '苏宾',
          tone: 'guest',
          text: '她已在草堂显形。你看着她，再把最后两印落下。',
        },
      ],
    },
  },

  puzzle: {
    required: ['C01', 'C02', 'C04', 'C05', 'C06'],
    kicker: '推镜定论',
    title: '最后一镜',
    lead: '旧梦已醒。请分别落印，定下镜中灵是谁，以及她所求为何。',
    initialFeedback: '请选定镜中灵与她所求，再行落印。',
    evidence: ['C01', 'C02', 'C04', 'C05', 'C06'],
    targets: [
      {
        id: 'spirit',
        name: '镜中灵',
        seal: '灵',
        epithet: '龙首蛇身 · 朱冠紫服',
        options: [
          { id: 'zizhen', label: '紫珍', sub: '镜精，常德于君家' },
          { id: 'yingwu', label: '鹦鹉', sub: '长乐坡旧忆里的千岁老狸' },
          { id: 'housheng', label: '侯生', sub: '赠镜之人，早已不在镜中' },
          { id: 'ape', label: '白毛老猿', sub: '嵩山旧客，已化形伏诛' },
        ],
      },
      {
        id: 'wish',
        name: '她所求',
        seal: '愿',
        epithet: '停镜之请 · 旧梦一别',
        options: [
          { id: 'return', label: '停镜顺天，前来一别', sub: '不愿反天救物，神物不居人间' },
          { id: 'destroy', label: '借王公之手毁镜', sub: '她不愿再照见人间' },
          { id: 'huashan', label: '请王公带她回华山', sub: '旧梦之后，仍求归于山庙' },
          { id: 'gift', label: '请王公把镜转赠他人', sub: '再寻一位新的持镜人' },
        ],
      },
    ],
    answer: { spirit: 'zizhen', wish: 'return' },
    wrong: [
      '镜中灵不是鹦鹉，也不是侯生。旧梦里那位自称“紫珍”、龙首蛇身、朱冠紫服的身影，才是镜精。',
      '她要的不是毁镜、回华山或另寻主人。听她在疫梦里说的话：百姓有罪，天与之疾，她不愿再被用来反天救物。',
      '她所求的是停镜顺天，前来一别。神物不居人间，她也不愿再逆天救物。',
    ],
    successMessage: '镜中灵已明，她所求已定。旧梦尽处，只剩一别。',
    stamp: '终',
    submitLabel: '落印别镜',
  },

  ending: {
    kicker: '第五回 · 庐山别镜',
    title: '镜去人归',
    mirror: 'assets/objects/ancient-mirror-empty.png',
    mirrorEmpty: true,
    mirrorAlt: '镜去匣空的古镜与空镜匣',
    fullCluesLabel: '镜中已空',
    lines: [
      '紫珍的身影在镜光里缓缓淡去，草堂里只剩茶烟与山风。',
      '“我蒙卿兄厚礼，今当舍人间远去，欲得一别，卿请早归长安也。”',
      '王勣收镜入匣。次日北归，将一路所见如实告知兄长王度。',
      '大业十三年七月十五，夜，古镜悲鸣，匣中空空如也。',
      '许多年前长乐坡的那声醉歌，仿佛也在镜底轻轻一响，随即归于寂静。',
    ],
    truth: [
      { name: '镜中灵', seal: '珍', form: '紫珍' },
      { name: '她所求', seal: '愿', form: '停镜顺天' },
      { name: '古镜', seal: '空', form: '镜去匣空' },
    ],
    endSeal: '空',
    endMark: '全剧终',
    replayLabel: '再入草堂',
    exitLabel: '返回卷首',
  },
};

export default LUSHAN_LEVEL;
