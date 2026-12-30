import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
const yearNum = new Date().getFullYear() - 1995
export const DATA = {
  name: "吴吉超",
  nickName: "大猫(Damao)",
  initials: "Damao",
  url: "https://me.actualchao.top/",
  location: "中国/浙江/杭州",
  description:
    `花名: 大猫/Damao，95年生人（${yearNum}👴）/ 7年软开老兵👨‍🚀‍ `,
  summary:
    "2019年工业设计专业毕业,`7年软件开发工作经验(偏前端), 1年视觉设计经验`, 喜欢从产品出发打磨技术, 习惯追求本质, `专注、逻辑、自驱是底色`，热爱 `自行车🚲、摩托🛵，徒步`，目前Base杭州",
  avatarUrl: "/me.jpg",
  skills: ["React", "Three", "Pixi", "Rxjs", "Typescript", "架构设计", "Rust"],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" }
  ],
  contact: {
    email: "actualchao@163.com",
    tel: "+86 15755081023",
    social: {
      GitHub: {
        name: "GitHub",
        qrcode: "",
        url: "https://github.com/actualchao",
        icon: Icons.github,
        navbar: true,
      },
      juejin: {
        name: "掘金",
        qrcode: "",
        url: "https://juejin.cn/user/1451011080997800",
        icon: Icons.juejin,
        navbar: true,
      },
      wx: {
        name: "微信",
        qrcode: "/wx_qrcode.jpg",
        url: "",
        icon: Icons.wx,
        navbar: true,
      },
      email: {
        name: "email",
        qrcode: "",
        url: "mailto:actualchao@163.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  contactContent: `
  - 电话：+86 15755081023
  - wx: Actual_chao
  - 
  `,
  work: [
    {
      company: "群核科技(酷家乐)",
      href: "https://www.kujiale.com/",
      badges: ["门窗暖通前端部"],
      location: "杭州",
      title: "资深软件开发工程师",
      logoUrl: "/kujiale.webp",
      start: "2026/01",
      end: "至今",
      description:
        "参与酷家乐 BIM 工艺相关业务开发, 为降低工艺编辑器脚本开发难度，将业务知识、任务计划和可复用 Skills 接入 Agent 工作流，串联需求检索、DSL 静态校验、平台脚本同步、出图验证与日志排查。负责台面出图、参数配置及加工规则校验等业务脚本开发。",
    },
    {
      company: "群核科技(酷家乐)",
      href: "https://www.kujiale.com/",
      badges: ["定制工具前端部", "技术负责人", "连续三年绩效 A"],
      location: "杭州",
      title: "资深软件开发工程师",
      logoUrl: "/kujiale.webp",
      start: "2022/12",
      end: "2026/01",
      description:
        "负责酷家乐定制工具自由设计方向，面向小微定制企业建设参数化柜体的自由编辑能力，开发柜体切角、断背板等板件操作的调度与联动重算，支持多元件轮廓、派生板件适配，并推进自由建柜和组件精准拉伸落地。与 AI 大模型团队合作开发 CAD 转模，将二维图纸转换为可继续编辑的三维参数化柜体。",
    },
    {
      company: "群核科技(酷家乐)",
      href: "https://www.kujiale.com/",
      badges: ["工具平台部"],
      location: "杭州",
      title: "高级前端开发工程师",
      logoUrl: "/kujiale.webp",
      start: "2021/03",
      end: "2022/12",
      description:
        "负责酷家乐工具产品线业务组件库 Tools UI Pro 的建设与演进，将工具栏、菜单、浮动面板等复杂交互抽象为可复用组件，推进主题适配、自适应布局性能优化及测试与发布自动化，支撑多团队快速接入和交互规范统一, 顺利完成了酷家乐云设计工具的UI骨架视觉升级, 提升了用户体验",
    },
    {
      company: "城云科技",
      badges: ["城市管理应用开发部"],
      href: undefined,
      location: "杭州",
      title: "前端开发工程师",
      logoUrl: "/cci.png",
      start: "2019/07",
      end: "2021/03",
      description:
        "负责城市管理类项目整体链路业务支持，搭建基于GIS与可视化技术的应用系统，实现多维度数据实时展示",
    },
    {
      company: "乐麦信息技术有限公司",
      href: "https://www.leqee.com/",
      badges: [],
      location: "杭州",
      title: "视觉设计",
      logoUrl: "/leqee.jpg",
      start: "2018/07",
      end: "2019/07",
      description:
        "负责电商平台的整体视觉规划与设计，营销推广素材制作， 致力于吸引用户、传达品牌价值",
    },
  ],
  education: [
    {
      school: "滁州学院",
      href: "https://www.lsu.edu.cn/main.htm",
      degree: "本科、工业设计",
      logoUrl: "/school.jpg",
      start: "2015",
      end: "2019",
    },
  ],
  projects: [
    {
      title: "OpenVoxel3D · 基于 Harness 的空间设计 Agent",
      video: { src: "/demo/openvoxel3d.mp4", poster: "/demo/openvoxel3d.webp", duration: "00:41" },
      href: "https://openvoxel3d.actualchao.top/",
      link: "https://openvoxel3d.actualchao.top/",
      dates: "2026",
      description:
        "以 Agent Harness 为运行主体、具备 ECS 世界设计能力的智能设计 Agent。采用插件化装配与 Client/Worker 分离架构，将无头 ECS 内核、空间约束求解（SCT）与 Three.js 2D/3D 渲染作为领域能力接入 Agent 推理循环，支持自然语言与多模态输入驱动设计、候选预览审批及本地持久化。后续将支持 Electron 桌面端构建，以及由智能体自主开发并安装包含逻辑、交互与渲染的设计功能插件。",
      technologies: ["Agent Harness", "ECS", "TypeScript", "Three.js", "Web Worker"],
      links: [
        {
          type: "在线 Demo",
          href: "https://openvoxel3d.actualchao.top/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "CrestLab · 3D 实景室内骑行",
      dates: "2026",
      video: { src: "/demo/crestlab.mp4", poster: "/demo/crestlab.webp", duration: "00:40" },
      description:
        "开发室内骑行桌面应用，让骑手在实景路线中按功率课表训练。基于 Three.js 与 3D Gaussian Splatting 渲染道路场景，将相机轨迹拟合为样条曲线，按实时车速计算前进距离，利用前方采样点确定视角，使镜头随道路转弯和起伏。用 Rust 接入蓝牙骑行台和心率带，实现断线重连与分段训练。通过 SQLite 增量保存骑行数据，支持异常退出后恢复记录、分析功率分区和导出 FIT 文件。",
      technologies: ["Tauri", "Rust", "React", "Three.js", "3DGS", "BLE"],
    },
    {
      title: "酷家乐定制工具 · 自由设计（FreeDesign）",
      dates: "2023 - 2025",
      description:
      "面向小微定制企业，在参数化柜体模型树中提供节点级自由编辑，最大限度保留原有的参数传递关系，使编辑后的模型在上游参数变化时仍能重建（rebuild）。技术难点在于明确哪些参数关系继续沿模型树传递、哪些局部结果由自由编辑决定，并将这套规则贯通引擎的重建流程与业务层的板件操作。负责切角、斜切和断背板的处理链路，接入模型变更调度，支持元件移动、旋转或改尺寸后的联动重算，处理同组件多轮廓、派生板件空间适配及历史方案兼容。",
      technologies: ["TypeScript", "KAF 插件框架", "参数化建模", "三维几何"],
    },
    {
      title: "酷家乐工艺编辑器 · AI Harness",
      dates: "2026",
      description:
        "工艺脚本使用专有 DSL，语法限制多，业务规则分散在文档和历史脚本里。为降低编写门槛，搭建了仓库级 AI Harness。以 AGENTS.md 和分层文档为 Agent 提供业务上下文，复杂任务先评审计划，明确输入输出契约和验收场景。通过 MCP 接入需求与 Confluence 文档，将类型生成、脚本双向同步、依赖分析和发布文档封装为可复用 Skills。使用 Playwright 在 BIM 工具中生成施工图、导出 JSON 并核对图纸参数，结合跨服务日志定位异常，将验证结果与关键决策归档到任务里程碑，便于后续会话接续开发。",
      technologies: ["Harness Engineering", "Agent Skills", "MCP", "Playwright", "DSL"],
    },
    {
      title: "酷家乐定制工具 · CAD 生成定制模型",
      dates: "2025",
      description:
        "与 AI 大模型团队合作，将二维 DWG 图纸转换为可编辑的三维参数化柜体。对接异步识别任务，根据组件与柜体包围盒的投影重叠面积判断归属，先还原柜体框架和板件，再适配抽屉和门板。通过几何容差校验保留识别尺寸，建立组件间的适配关系，支持生成后继续编辑。",
      technologies: ["TypeScript", "CAD", "参数化建模", "几何适配"],
    },
    {
      title: "酷家乐定制工具 · 自由建柜",
      dates: "2023 - 2025",
      description:
        "开发自由建柜的手势绘制与组件生成链路，让设计师能在三维视图中直接画出隔板、门板和抽屉。通过射线与绘制平面求交，将鼠标操作转换为柜体空间中的线段，再按横画、竖画、斜画及柜体内外位置匹配组件模板，结合相邻板件边界计算尺寸和位置，实现参数化组件的实时预览与生成。手势生成柜体组件的技术方案已申请国家发明专利。",
      technologies: ["TypeScript", "三维射线拾取", "手势识别", "参数化建模"],
    },
    {
      title: "BD System · 业务自检与诊断",
      dates: "2024",
      description:
        "独立设计并开发业务自检框架，将事件采集、规则执行和诊断输出拆分。规则声明与实现分离，通过微应用异步加载规则，使检测逻辑可以独立于主工具发布。接入酷家乐定制工具（custom-kaf）的方案加载、保存和板件编辑链路，检测模型丢失、模型 ID 重复和板件编辑数据异常，并将结果输出到调试面板、本地日志和线上监控。",
      technologies: ["TypeScript", "事件驱动", "规则引擎", "微应用"],
    },
    {
      title: "酷家乐定制工具 · Custom KAF DevTools",
      dates: "2024",
      description:
        "开发定制工具 Chrome 调试扩展，接入 KAF 性能埋点和业务指标，展示实体渲染频次与组件实时渲染计数。支持查询参数模型和板件关系，通过对象标记与堆快照追踪未释放的模型和场景实体。",
      technologies: ["Chrome Extension", "Manifest V3", "TypeScript", "堆快照"],
    },
    // {
    //   title: "广告3D编辑工具",
    //   href: "https://www.kukongjian.com/koolsign",
    //   dates: "2024/02 - 2024/10",
    //   active: true,
    //   description:
    //     "服务广告客户进行快速的2D转3D场景还原（类figma的vector-to-3d插件形态）、提供一体化的场景渲染、场景对象编辑、渲染效果图生成等解决方案支持",
    //   technologies: [
    //     "React",
    //     "Math.js（内部几何库）",
    //     "EGS（内部渲染引擎，类Three）",
    //     "gemo-kernal(内部造型引擎)",
    //   ],
    //   links: [
    //     {
    //       type: "🧐开放使用",
    //       href: "https://www.kukongjian.com/koolsign",
    //       icon: <Icons.globe className="size-3" />,
    //     },
    //   ],
    //   image: "",
    //   video:
    //     "https://qhstaticva-cos.kujiale.com/media/yun/help/video/UID_4f71332a_c4eb_4219_1712565523673.mp4",
    // },
  ],
  hackathons: [
    // {
    //   title: "场景信息记录及控制台模块",
    //   dates: "2020.8~2022.5",
    //   location: "定制工具前端部",
    //   description: `简介：类传统工业工具，场景交互操作需要有明确的行为记录，用以辅助用户判断，在异常事故现场也可以辅助技术支持进行问题判断，该工具一共有以下几个关键实现：
    //   - 1. 基于AOP切面设计无侵入的对模型编辑流程进行了有效的监控。
    //   - 2.基于localforage库对用户日志文件进行了妥善的持久化存储并衔接了定时持久化至服务端的流程，降低异常场景的问题定位成本。
    //   - 3.提供了flex的scheme允许接入模块进行自定义的用户提示文案自定义
    //   成果：完成定制工具线全场景模型变更流程接入，单日记录条目次数达90W次，为用户日常操作及记录回溯提供有效帮助`,
    //   image: "/kujiale.webp",
    //   win: "",
    //   mlh: "",
    //   links: [
        // {
        //   title: "React",
        //   icon: <Icons.react className="h-4 w-4" />,
        //   href: "https://github.com/facebook/react",
        // },
        // {
        //   title: "localforage",
        //   icon: <Icons.github className="h-4 w-4" />,
        //   href: "https://github.com/localForage/localForage",
        // },
        // {
        //   title: "Json-mapper",
        //   icon: <Icons.github className="h-4 w-4" />,
        //   href: "https://github.com/JsonMapper/JsonMapper",
        // },
    //   ],
    // },
  ],
} as const;
