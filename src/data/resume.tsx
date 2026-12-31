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
    "2019年工业设计专业毕业，**7年软件开发经验（偏前端/架构）、1年视觉设计经验**。擅长**复杂交互应用架构、前端工程化与开发者工具、AI Agent 工程落地及跨端开发**；习惯从产品出发打磨技术、追求本质，**专注、逻辑、自驱是底色**。热爱自行车🚲、摩托🛵、徒步，目前 Base 杭州。",
  avatarUrl: "/me.jpg",
  skills: [
    "TypeScript",
    "React",
    "架构设计",
    "AI Agent / Harness",
    "性能优化",
    "Node.js",
    "Electron / Tauri",
    "Rust",
    "RxJS",
    "Three.js",
  ],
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
        "- **复杂交互应用架构（技术负责人）**：主导大型 Web 设计应用核心计算与状态管理架构重构，通过统一调度机制、Shadow/派生双层模型与增量 Diff 算法，解决客户端高频交互与服务端异步构建的时序一致性问题，核心重算耗时从 3s+ 降至 0.7s。\n" +
        "- **AI 工程化与研发提效**：建设仓库级 AI Harness，集成 MCP、可复用 Skills、TypeScript AST 双向依赖图与 Playwright 自动化验证，打通 Agent 从需求检索、受限 DSL 编码到运行时验收的闭环。\n" +
        "- **稳定性建设与开发者工具**：主导通用运行时自检框架（BD System）与 Chrome 综合调试扩展建设，落地引擎与 React 双轨性能分析及生产混淆环境内存泄漏排查。\n" +
        "- **工程基建与交互算法**：建设跨团队业务组件库 Tools UI Pro 统一交互规范；主导三维手势实时生成算法（日活 2,100，申请国家发明专利）及 AI 离散图纸结构化重建方案。",
    },
    {
      company: "城云科技",
      badges: [],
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
      href: "https://www.chzu.edu.cn/",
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
      title: "FreeDesign · 复杂交互应用状态调度与增量计算引擎",
      dates: "2023 - 2025",
      description:
        "面向大型前后端分离的参数化交互 Web 应用，在自顶向下的依赖树体系中提供节点级非破坏性局部编辑能力。核心挑战在于兼顾局部自由编辑与全局参数约束，协调客户端实时计算与服务端异步构建之间的执行时序与数据一致性，确保上游状态变更重建（Rebuild）后用户的局部编辑意图仍被准确保留。\n\n" +
        "作为技术负责人主导核心架构重构，彻底解耦业务规则、计算调度与模型关系维护。通过 Shadow 原始模型与派生模型双层机制保持参数传递链路，由统一调度器收敛状态变更并驱动规则重算与核心求解；设计基于切分边界的增量 Diff 算法，实现派生节点的增量更新与编辑数据继承，保障连续高频交互下的数据一致性。\n\n" +
        "重构后，同环境同规模场景下核心计算耗时由 3s+ 降至 0.7s，支撑多条核心业务线复用接入。",
      technologies: ["TypeScript", "架构设计", "状态调度", "增量计算", "Diff 算法", "性能优化"],
    },
    {
      title: "AI Harness · 企业级 DSL 研发智能体与工程工具链",
      dates: "2026",
      description:
        "针对企业级专有 DSL 语法受限、业务规则分散、跨脚本依赖复杂导致研发门槛高的问题，建设仓库级 AI Harness，打通需求分析、方案评审、受限代码生成、运行时验证与知识沉淀的完整 Agent 研发闭环。\n\n" +
        "通过分层上下文文档与 MCP 协议为 Agent 注入领域知识，引入任务计划评审、输入输出契约及场景化验收机制；将类型生成、远端双向同步、影响面分析与发布文档生成封装为可复用 Skills。基于 TypeScript Compiler API（AST）构建跨脚本双向依赖图，辅助 Agent 精准评估变更影响与发布顺序。\n\n" +
        "结合 Playwright 驱动线上工具完成端到端自动化验证、数据导出与结果参数核对，联动跨服务日志与调用链追踪定位异常，并将关键决策与验收证据归档至任务里程碑，支持跨会话接续与团队知识复用。",
      technologies: ["Harness Engineering", "Agent Skills", "MCP", "TypeScript AST", "Playwright", "DSL"],
    },
    {
      title: "BD System · 业务自省与运行时诊断框架",
      dates: "2024",
      description:
        "针对复杂交互式 Web 应用中程序正常执行但业务结果异常、传统异常监控难以感知的问题，主导设计并开发通用业务自检框架，将业务预期抽象为可执行的检测规则，在业务运行过程中主动发现数据异常、状态不一致及非预期行为。\n\n" +
        "采用事件驱动架构，解耦业务上下文采集、规则执行与诊断输出。通过 TypeScript 类型契约实现规则声明与实现分离，结合微应用机制支持检测规则独立部署与动态加载。基于 Proxy 实现业务数据只读保护，配合规则分级、异常隔离与执行耗时监控，降低检测过程对主业务的影响。\n\n" +
        "已在多条大型 Web 应用业务线落地，打通开发调试面板、本地日志与线上监控，支持从开发到生产环境的业务异常检测与诊断。",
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
      title: "CrestLab · Rust 跨端实时渲染与硬件数据桌面应用",
      dates: "2026",
      video: { src: "/demo/crestlab.mp4", poster: "/demo/crestlab.webp", duration: "00:40" },
      description:
        "基于 Tauri 与 Rust 开发的跨端桌面应用，面向室内骑行场景，实现实景路线 3D 渲染、外设实时数据采集与分段功率课表训练。\n\n" +
        "底层基于 Rust 接入低功耗蓝牙（BLE）多外设通信，实现设备发现、实时功率/心率流解析与异常断线自动重连；使用 SQLite 进行高频训练数据的增量持久化，支持应用异常退出后断点恢复、功率分区分析及标准 FIT 文件导出。渲染侧基于 Three.js 与 3D Gaussian Splatting 构建实景道路渲染，将相机轨迹拟合为样条曲线并按实时车速驱动平滑视角运动。",
      technologies: ["Rust", "Tauri", "React", "TypeScript", "SQLite", "Three.js", "BLE"],
    },
    {
      title: "三维手势交互与实时组件生成引擎",
      dates: "2023 - 2025",
      description:
        "面向复杂三维交互场景，开发基于手势绘制的参数化对象实时生成系统，支持在三维空间六个正交方向直接通过手势生成与适配参数化组件，显著降低复杂建模交互门槛。\n\n" +
        "负责核心手势识别与几何生成算法开发。通过射线平面求交与矩阵变换统一多方向局部坐标系计算，结合手势轨迹与空间位置推断交互意图；基于空间投影与区间差集运算，将跨多区域的手势拆分为有效绘制区间，实现单次手势批量生成多个联动组件。通过实例复用、空间几何缓存及临时预览与正式节点分离，优化高频拖拽与绘制下的实时帧率。\n\n" +
        "上线推广期间日活用户达 2,100，日均绘制交互 1.67 万次；核心手势生成方案已申请国家发明专利。",
      technologies: ["TypeScript", "三维交互", "计算几何", "区间算法", "性能优化"],
    },
    {
      title: "AI 二维图纸结构化重建与空间约束求解",
      dates: "2025",
      description:
        "与 AI 大模型团队合作，将二维 CAD 图纸的 AI 识别结果转换为结构完整、可继续编辑的三维参数化模型。核心挑战在于从离散、含噪声的几何识别数据中恢复对象层级拓扑与组件间的空间约束关系，兼顾几何还原精度与后续可编辑性。\n\n" +
        "负责技术预研与核心模型生成算法设计。基于几何包围盒特征、空间投影及边界依赖图，实现模块划分、节点归属与拓扑构建顺序推导；通过空间几何分析与适配规则求解重建组件联动约束。针对规则适配与识别尺寸冲突的场景，设计逐面包围盒容差校验机制，选择性解除冲突约束，在保留原始识别精度的同时维持有效联动关系。",
      technologies: ["TypeScript", "AI 应用", "计算几何", "拓扑重建", "空间约束求解"],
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
