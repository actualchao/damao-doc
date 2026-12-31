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
      badges: ["连续三年绩效 A"],
      location: "杭州",
      title: "资深软件开发工程师",
      logoUrl: "/kujiale.webp",
      start: "2021/03",
      end: "至今",
      description:
        "负责 BIM 工艺编辑器的台面出图、参数配置和加工规则校验。建设仓库级 AI Harness，将需求检索、脚本依赖分析、DSL 校验与自动化出图验证整合到 Agent 开发流程中。曾任定制工具自由设计方向技术负责人，主导核心架构重构。通过统一调度机制协调前端几何求解与后端异步构建的执行时序，使参数化柜体重建后仍能正确保留切角、断背板等设计效果。负责自由建柜的手势绘制与组件生成算法，支持柜体六面绘制和一笔生成多个参数化组件，并推进组件精准拉伸落地。与 AI 大模型团队合作，负责 CAD 转模技术预研与生成算法设计，从二维图纸的识别结果中还原柜体结构与组件间的空间约束，生成可编辑的三维参数化柜体。建设业务自检框架与 Chrome 调试扩展，用于运行时异常诊断、性能分析及线上内存泄漏排查。建设业务组件库 Tools UI Pro，统一多团队交互规范，完成云设计工具界面升级。",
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
      title: "OpenVoxel3D · 插件化 2D/3D 空间设计 Agent 平台",
      video: { src: "/demo/openvoxel3d.mp4", poster: "/demo/openvoxel3d.webp", duration: "00:41" },
      href: "https://openvoxel3d.actualchao.top/",
      link: "https://openvoxel3d.actualchao.top/",
      dates: "2026",
      description:
        "面向 AI 协作的插件化 2D/3D 设计平台与 Agent Harness 框架。采用 Cordis 插件底座与无头核心分层，基于 bitECS、Signals 构建与渲染解耦的业务内核及空间约束求解引擎（SCT），统一承接自然语言指令与人工交互的试算、预览审批与版本持久化。\n\n" +
        "同一底座同构交付纯静态 Web（Web Worker + IndexedDB）与 Electron 桌面端（原生 SQLite），内置标准 MCP Server 与反向桥接，支持外部 Agent 跨端读写文档、渲染 2D 平面图并实时驱动 Three.js 场景。\n\n" +
        "构建统一插件 SDK、宿主共享模块表及激活失败自动回退机制；落地 Agent 自主插件开发闭环（源码生成、内置 esbuild 编译审计、隔离试运行与审批热装）和双端受控插件市场，全仓覆盖 1,055+ 单元测试。",
      technologies: ["Agent Harness", "MCP", "ECS", "TypeScript", "Three.js", "Electron"],
      links: [
        {
          type: "在线 Demo",
          href: "https://openvoxel3d.actualchao.top/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "酷家乐定制工具 · 自由设计（FreeDesign）",
      dates: "2023 - 2025",
      description:
        "面向小微定制企业，在自顶向下构建、前后端分离的参数化建模体系中，提供模型节点级的自由编辑能力，支持切角、斜切、断背板、板件编辑等设计行为的自由组合。核心挑战在于兼顾局部编辑的自由度与参数化模型的约束关系，协调前端几何求解与后端异步构建之间的计算时序与数据一致性，使设计意图在后续参数化重建（Rebuild）过程中仍能正确保留。\n\n" +
        "主导自由设计核心架构重构，分离业务规则、计算调度与模型关系维护。通过 Shadow 模型与派生模型机制保留原始参数传递链路，由调度器协调模型变更引发的业务规则重计算，驱动自由设计核心重新求解。设计基于切分边界的 Diff 算法，实现派生模型的增量更新与编辑数据继承，维持模型在连续设计过程中的一致性。\n\n" +
        "重构后，同环境同模型下核心计算耗时由 3s+ 降至 0.7s。",
      technologies: ["TypeScript", "KAF 插件框架", "参数化建模", "三维几何"],
    },
    {
      title: "酷家乐工艺编辑器 · AI Harness",
      dates: "2026",
      description:
        "针对工艺脚本专有 DSL 语法受限、业务知识分散、跨脚本依赖复杂等问题，建设仓库级 AI Harness，覆盖需求分析、方案设计、代码生成、运行时验证与知识沉淀的完整研发流程。\n\n" +
        "通过分层文档与 MCP 构建 Agent 业务上下文，引入任务计划评审、输入输出契约及场景化验收机制。将类型生成、脚本双向同步、依赖分析及发布文档生成封装为可复用 Skills。基于 TypeScript AST 构建脚本双向依赖图，辅助 Agent 分析变更影响与发布顺序。\n\n" +
        "结合 Playwright 实现 BIM 工具自动化出图、JSON 导出与图纸参数校验，通过跨服务日志与调用链追踪定位异常。将关键决策、验证结果与问题归档至任务里程碑，支持跨会话任务接续与知识复用。",
      technologies: ["Harness Engineering", "Agent Skills", "MCP", "TypeScript AST", "Playwright", "DSL"],
    },
    {
      title: "酷家乐定制工具 · AI CAD 转参数化模型",
      dates: "2025",
      description:
        "与 AI 大模型团队合作，将二维 CAD 图纸转换为可编辑的三维参数化柜体。核心挑战在于从 AI 识别的离散几何数据中恢复模型层级结构与组件间的空间约束关系，兼顾图纸还原精度与后续参数化编辑能力。\n\n" +
        "负责核心技术方案探索与模型生成算法设计。基于板件几何特征、空间投影及边界依赖关系，实现柜体划分、组件归属与构建顺序推导。通过空间几何分析与适配规则求解，重建组件间的参数化联动关系。针对自动适配与识别结果之间的偏差，设计基于包围盒的逐面容差校验机制，选择性解除冲突约束，在保留识别尺寸的同时维持有效的空间约束关系。\n\n" +
        "项目最终支持柜体、板件、抽屉及门板的自动生成与参数化编辑。",
      technologies: ["TypeScript", "CAD", "计算几何", "参数化建模", "空间约束", "AI"],
    },
    {
      title: "酷家乐定制工具 · 自由建柜",
      dates: "2023 - 2025",
      description:
        "面向缺乏参数化建模能力的小微定制企业，开发基于手势交互的三维柜体设计工具，支持设计师直接在柜体六个方向绘制板件、门板、抽屉等参数化组件，降低定制柜体建模门槛。\n\n" +
        "负责核心绘制与组件生成算法开发。通过射线与绘制平面求交、矩阵变换统一不同绘制方向下的空间计算，结合手势方向与空间位置识别绘制意图。基于板件空间投影与区间差集运算，将跨越多个柜体内空的手势拆分为有效绘制区间，实现单次手势生成多个参数化组件。通过绘制实例复用与空间几何数据缓存，优化高频交互下的实时预览性能。\n\n" +
        "项目上线推广期间日活用户达 2,100，日绘制次数达 1.67 万。手势生成柜体组件的技术方案已申请国家发明专利。",
      technologies: ["TypeScript", "三维交互", "计算几何", "参数化建模", "性能优化"],
    },
    {
      title: "BD System · 业务自省与运行时诊断框架",
      dates: "2024",
      description:
        "针对复杂设计工具中程序正常执行但业务结果异常、传统异常监控难以感知的问题，主导设计并开发通用业务自检框架，将业务预期抽象为可执行的检测规则，在业务运行过程中主动发现数据异常、状态不一致及非预期行为。\n\n" +
        "采用事件驱动架构，解耦业务上下文采集、规则执行与诊断输出。通过 TypeScript 类型契约实现规则声明与实现分离，结合微应用机制支持检测规则独立部署与动态加载。基于 Proxy 实现业务数据只读保护，配合规则分级、异常隔离与执行耗时监控，降低检测过程对主业务的影响。\n\n" +
        "已在多个设计工具中落地，打通开发调试面板、本地日志与线上监控，支持从开发到生产环境的业务异常检测与诊断。",
      technologies: ["TypeScript", "框架设计", "事件驱动", "规则引擎", "微前端", "Proxy"],
    },
    {
      title: "Custom KAF DevTools · 复杂 Web 应用综合运行时调试扩展",
      dates: "2024",
      description:
        "针对大型三维 Web 应用中引擎渲染与 React DOM 性能难以联动归因、生产混淆环境内存泄漏排查困难及调试代码耦合主工程等问题，主导设计并开发基于 Chrome Extension（Manifest V3）的综合调试工具。\n\n" +
        "构建基于 Global Hook 注入、Content Script 校验与 Service Worker 路由的跨环境双向通信桥接，实现默认零开销、批量流式采样与异常断连回收。将 WebGL 引擎渲染指标（Draw Calls、显存、实体更新率）与 React 组件渲染耗时对齐到统一帧时间轴，支持慢帧下钻与交互归因；设计动态 Stub 对象标记机制，在生产混淆环境下结合 Heap Snapshot 与 Retainers 引用链精准追踪对象生命周期。\n\n" +
        "集成运行时对象关系检视与受控调试命令，实现调试能力与主业务工程解耦，定位并推动修复全局事件监听未释放引发的线上内存泄漏问题。",
      technologies: ["Chrome Extension", "Manifest V3", "TypeScript", "性能分析", "Heap Snapshot", "内存泄漏诊断"],
    },
    {
      title: "CrestLab · 3D 实景室内骑行",
      dates: "2026",
      video: { src: "/demo/crestlab.mp4", poster: "/demo/crestlab.webp", duration: "00:40" },
      description:
        "开发室内骑行桌面应用，让骑手在实景路线中按功率课表训练。基于 Three.js 与 3D Gaussian Splatting 渲染道路场景，将相机轨迹拟合为样条曲线，按实时车速计算前进距离，利用前方采样点确定视角，使镜头随道路转弯和起伏。用 Rust 接入蓝牙骑行台和心率带，实现断线重连与分段训练。通过 SQLite 增量保存骑行数据，支持异常退出后恢复记录、分析功率分区和导出 FIT 文件。",
      technologies: ["Tauri", "Rust", "React", "Three.js", "3DGS", "BLE"],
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
