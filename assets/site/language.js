const chinese = new URL(location.href).searchParams.get("lang") === "zh";
document.documentElement.lang = chinese ? "zh-CN" : "en";
const labelsZh = {
  "CV (PDF)": "个人简历（中文 PDF）",
  Publications: "研究论文", "Recent News": "近期动态", Education: "教育经历", Projects: "其他项目",
  "Project page": "项目主页", Paper: "论文", Video: "视频", "Demo video": "演示视频",
  "Loading YouTube…": "正在加载 YouTube…", "YouTube unavailable": "暂时无法播放 YouTube 视频",
  "Under review": "under review",
  "ICRA submission · 2026 preprint": "已投稿至 ICRA · 2026 年预印本",
  Present: "至今", "PhD in Mechanical Engineering": "机械工程博士在读",
  "M.S. in Mechanical Engineering (Robotics and Control)": "机械工程理学硕士（机器人与控制方向）",
  "B.Eng. in Theoretical and Applied Mechanics": "理论与应用力学工学学士",
  "Scroll to explore": "向下浏览", "Skip to publications": "跳至研究论文", Introduction: "个人简介",
  "Scroll to explore publications": "向下浏览研究论文", "Profiles and contact": "个人主页与联系方式",
  "Work preview": "项目预览", "Close preview": "关闭预览", "Preview details": "预览详情",
  Overview: "概览", Method: "方法", "Full video": "完整视频", "Project details": "项目详情",
  About: "关于我", Close: "关闭", Preview: "预览", "Close-up": "特写", Email: "电子邮箱",
  "About Zihan Guo": "关于郭子涵", "Portrait of Zihan Guo": "郭子涵的照片", "Zihan Guo outdoors": "郭子涵的户外照片",
  Palette: "配色", "Color palette for Cover": "首页配色", "Palette for Cover": "首页配色",
  Graphite: "石墨灰", "Slate Blue": "灰蓝", Sage: "鼠尾草绿", Petrol: "深青", Clay: "陶土", Plum: "梅紫", Original: "原色"
};
function label(text) { return chinese ? labelsZh[text] || text : text; }
const bioZh = `
  <p>我目前在 <a class="school-link" href="https://www.northwestern.edu/">Northwestern University</a> 攻读机械工程博士学位。我的导师是 <a href="https://www.xenobot.group/">Xenobot Lab</a> 的 <a href="https://skriegman.github.io/">Sam Kriegman</a> 教授。2024 年，我获得了 <a class="school-link" href="https://www.columbia.edu/">Columbia University</a> 机械工程理学硕士学位，主攻机器人方向，在 <a href="https://www.creativemachineslab.com/">Creative Machines Lab</a> 跟随 <a href="https://www.hodlipson.com/">Hod Lipson</a> 教授开展研究。2022 年，我毕业于 <a class="school-link" href="https://www.sysu.edu.cn/sysuen/">Sun Yat-sen University</a>，获得理论与应用力学工学学士学位。</p>
  <p>我对用 AI 辅助设计机器人系统感兴趣，目前研究如何协同设计灵巧手的机械结构与控制器。未来，我希望进一步提升机器人的灵巧操作能力，也希望开发能帮助工程师设计完整机械系统的 CAD 智能体。</p>`;

// Paper titles, author names, institutions and venues keep their published spellings.
const worksZh = {
  "dexterous-robots": {
    text: "我们让机器人的手部结构和控制策略共同进化，再把筛选出的手制造出来，用真实物体验证它们的操作能力。",
    question: "机器人的手应该长什么样？", answer: "我们同时优化手的形态和控制策略。即使学习同一项任务，进化出来的机械手也可能有截然不同的结构。",
    result: "15 种未见过的物体", finding: "一款双指结构成功旋转了全部 15 种物体，其中 11 种能持续旋转 30 秒。",
    caption: "双指手和四指手依次演示手内旋转，随后展示抓取手抓取不同物体。",
    steps: [["表征","将手的形状和关节编码到设计空间中。"],["进化","搜索设计空间，并为每个候选结构训练控制策略。"],["验证","打印筛选出的机械手，用真实物体测试。"]]
  },
  "eco-moe": {
    text: "在机器人形态进化的过程中，不同身体结构会调用不同的控制策略组合。我们研究这种机制如何影响不同地形下演化出的形态和步态。",
    question: "新形态的机器人能沿用先前学到的步态吗？", answer: "机器人的身体结构决定它会调用哪些控制专家。形态相近的机器人因此能在进化过程中共享运动技能。",
    result: "3 项运动任务", finding: "实验涵盖平地行走、直立行走和通过坑洼地形。",
    caption: "直立行走任务中，最后一代机器人在仿真环境中迈步。",
    steps: [["采样","从不断更新的分布中采样机器人形态。"],["组合","根据身体形态在设计空间中的坐标组合控制专家。"],["评估","测试运动表现，用结果指导下一代设计。"]]
  },
  "sim-to-real": {
    text: "我们将仿真中的机器人身体转换为可打印、可组装的部件，自动为电机、电子元件和布线留出空间。视频中的三足机器人就是其中一个实例。",
    question: "如何把仿真中进化出的机器人打印出来？", answer: "虚拟模型给出了身体形状。我们的流程在其中安排电机、电子元件和线缆，再生成可打印、可组装的零件。",
    result: "约 67%", finding: "在随机采样的 1,000 个设计中，约三分之二通过了全部制造流程检查。",
    caption: "打印出的三足机器人使用在仿真中训练的控制器，在实验室地面上行走。",
    steps: [["分解","将体素模型拆分为刚性骨架和柔性外皮。"],["布局","放置执行器，为电子元件预留空间并规划走线。"],["迁移","打印并组装机器人，在实物上运行仿真中训练的行走策略。"]]
  },
  geotact: {
    text: "机器人依靠触觉定位并抓取被遮挡的物体。视频中，夹爪探入颗粒材料，将埋藏的罐子取出。",
    question: "机器人能靠触觉找到埋藏的物体吗？", answer: "夹爪在松散的颗粒材料中边探边推，通过微小的推移动作定位物体，并将它调整到容易抓取的位置。",
    result: "28 种训练中未见的物体", finding: "团队共用 35 种物体验证了取物能力，其中 7 种用于训练。",
    caption: "夹爪探入颗粒材料，将埋藏的罐子提起。",
    steps: [["感知","测量手指的接触位置和受力。"],["学习","利用带噪声的触觉读数，在仿真中训练取物策略。"],["取物","将策略迁移到实体夹爪上，测试埋藏物体的抓取效果。"]]
  },
  carbonfish: {
    text: "单个舵机驱动预应力碳纤维骨架在两个稳定形态之间切换，使鱼尾以最高 10 Hz 的频率左右摆动。",
    question: "只用一个电机，机器鱼的尾巴能摆多快？", answer: "碳纤维骨架弯曲时储存弹性能。一个舵机驱动骨架在两个稳定形态间快速切换，带动鱼尾来回摆动。",
    result: "最高 10 Hz", finding: "原型机的尾部每秒可完成约十个摆动周期。",
    caption: "CarbonFish 的侧视图、正视图和分解图展示了机身骨架、电子元件和尾鳍。",
    steps: [["建模","分析骨架材料和形状对触发形态切换所需力矩的影响。"],["组装","给碳纤维骨架施加预应力，安装尾鳍和防水舵机。"],["测试","将原型机的最高摆尾频率与模型预测进行比较。"]]
  },
  "soft-gripper": {
    text: "受弹指动作启发，我们设计了能快速闭合的柔性夹爪。视频中，它从平整的桌面上捏起了一块天鹅绒。",
    question: "柔软的手指怎样捏起平铺的布料？", answer: "预应力骨架储存弹性能。手指快速闭合时，布料在两指之间拱起，夹爪便能捏住褶皱并提起布料。",
    result: "46 毫秒", finding: "手指从张开 86 毫米到完全闭合所需的时间。",
    caption: "夹爪从桌面上提起天鹅绒，随后特写展示指尖快速闭合的过程。",
    steps: [["储能","向柔性骨架施加预应力，储存弹性能。"],["闭合","触发弹性失稳，让指尖迅速靠拢。"],["抓取","捏住指间形成的褶皱，提起布料。"]]
  },
  tensegrity: {
    title: "张拉整体机械臂", field: "机构设计", question: "串联的张拉整体模块如何弯曲？",
    answer: "我对串联模块进行了建模，搭建了机械臂原型，并将实物姿态与仿真结果逐一比较。",
    caption: "串联的张拉整体模块弯曲，带动机械臂改变姿态。",
    steps: [["建模","描述连杆、关节及其运动约束。"],["组装","将多个模块连接成机械臂。"],["对照","比较仿真与实物在对应姿态下的形状。"]]
  },
  biped: {
    title: "让双足机器人学会行走", field: "双足运动", question: "实物迈出第一步之前，仿真步态是什么样的？",
    answer: "我搭建了双足机器人，先在 MuJoCo 中研究它的行走步态，再将步态迁移到实物上。",
    caption: "双足机器人用在 MuJoCo 中调试的步态行走。",
    steps: [["搭建","组装双足机器人。"],["仿真","在 MuJoCo 中建立模型，探索行走步态。"],["迁移","将仿真步态部署到实体机器人上。"]]
  },
  evolution: {
    title: "软体机器人的形态进化", field: "人工生命", question: "哪些软体结构能进化出运动能力？",
    answer: "我用弹簧－质点模型模拟软体机器人。每一代中，移动距离更远的结构更容易被保留下来。",
    caption: "仿真对比了不同代的弹簧－质点结构。",
    steps: [["表征","用弹簧连接质点，构成机器人身体。"],["仿真","评估柔性结构的运动能力。"],["筛选","依据移动距离选择下一代设计。"]]
  },
  "solar-aircraft": {
    title: "太阳能飞机", field: "飞行器设计", question: "如何将太阳能电池布置在轻型机体上？",
    answer: "我们团队设计、制造并试飞了一架固定翼飞机，把太阳能电池沿着轻巧的长机翼铺设。",
    caption: "太阳能飞机从跑道上起飞，随后是地面测试中的机翼特写。",
    steps: [["设计","规划机体结构和机翼上的电池布局。"],["制造","组装固定翼飞机。"],["试飞","对整机进行飞行测试。"]]
  },
  trajectory: {
    title: "火箭飞行轨迹仿真", field: "飞行动力学", question: "从不同角度看，同一条飞行轨迹是什么样的？",
    answer: "我模拟了火箭的飞行轨迹，在地球模型上从不同角度绘制同一条路径。",
    caption: "从三个视角观察同一条模拟飞行轨迹。",
    steps: [["仿真","用飞行动力学模型计算轨迹。"],["绘图","在地球模型上绘制飞行路径。"],["观察","从三个视角对照同一条轨迹。"]]
  }
};
