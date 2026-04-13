"use client";

import { motion } from "framer-motion";
import {
  Activity,
  MessageSquare,
  Bot,
  Puzzle,
  Monitor,
  ShieldCheck,
  Cpu,
  HardDrive,
  Wifi,
  Archive,
  TrendingUp,
  Send,
  AlertTriangle,
  RotateCcw,
  FileBarChart,
  Users,
  MessageCircle,
  Wrench,
  FileText,
  Lock,
  Terminal,
  Globe,
  Settings,
  Key,
} from "lucide-react";

const featureDetails = [
  {
    icon: Activity,
    title: "实时资源监控",
    subtitle: "精确到秒的系统脉搏",
    features: [
      { icon: Cpu, text: "CPU 使用率 — 实时百分比 + 历史趋势折线图" },
      { icon: HardDrive, text: "内存使用率 — 已用/总量 + 占比可视化" },
      { icon: Archive, text: "磁盘使用率 — 分区容量 + 用量预警" },
      { icon: Wifi, text: "端口存活探测 — TCP 连接检测 + 响应延迟 (μs 级)" },
      { icon: TrendingUp, text: "数据自动归档 — 定时归档 + 历史数据查询" },
      { icon: TrendingUp, text: "趋势图表生成 — CPU/内存/延迟多维度折线图" },
    ],
    visual: "monitor",
  },
  {
    icon: MessageSquare,
    title: "飞书深度集成",
    subtitle: "告警即消息，消息即操作",
    features: [
      { icon: Send, text: "启动通知 — 服务上线自动推送确认消息" },
      { icon: AlertTriangle, text: "阈值告警卡片 — 资源超限推送交互式卡片" },
      { icon: Wifi, text: "端口告警卡片 — 端口不可达推送状态卡片" },
      { icon: RotateCcw, text: "一键重启服务 — 卡片内按钮直接触发服务重启" },
      { icon: FileBarChart, text: "定时报表 — 小时级资源趋势报表自动推送" },
      { icon: Users, text: "MAC 进度推送 — 协作轮次摘要实时推送" },
      { icon: Globe, text: "双通道架构 — Bridge SDK 模式 + Webhook 模式自动切换" },
    ],
    visual: "feishu",
  },
  {
    icon: Bot,
    title: "多智能体协作 (MAC)",
    subtitle: "一个指令，组建 AI 团队",
    features: [
      { icon: Users, text: "自动角色生成 — 根据任务描述智能生成团队成员" },
      { icon: MessageCircle, text: "多轮讨论 — 可配置轮次 (1-10轮)，每轮并发思考" },
      { icon: Wrench, text: "工具调用 — 成员可调用系统工具获取实时数据" },
      { icon: Terminal, text: "交互模式 — 等待用户指令，支持继续/结束/注入" },
      { icon: Send, text: "飞书实时通知 — 轮次摘要 + 操作提示推送" },
      { icon: FileText, text: "成果自动归档 — Markdown 文档自动保存" },
      { icon: Lock, text: "LLM 调用控制 — 最大调用次数限制 + 超时保护" },
      { icon: Archive, text: "状态持久化 — SQLite 存储协作状态，支持恢复" },
    ],
    visual: "mac",
  },
  {
    icon: Puzzle,
    title: "插件生态",
    subtitle: "一个配置文件，无限扩展可能",
    features: [
      { icon: Terminal, text: "可执行文件插件 — 调用任意命令行工具或脚本" },
      { icon: Globe, text: "HTTP 插件 — 调用外部 API 接口" },
      { icon: Settings, text: "别名系统 — 一个插件多个触发词" },
      { icon: Lock, text: "超时控制 — 每个插件独立超时配置" },
      { icon: Key, text: "权限管理 — 管理员权限、后台运行等选项" },
      { icon: FileText, text: "零代码扩展 — 纯 YAML 配置，无需重新编译" },
    ],
    visual: "plugin",
  },
  {
    icon: Monitor,
    title: "Web 管理界面",
    subtitle: "浏览器里，掌控一切",
    features: [
      { icon: Activity, text: "实时仪表盘 — 资源使用率 + 端口状态一览" },
      { icon: Settings, text: "配置热更新 — Web 端直接修改运行时配置" },
      { icon: RotateCcw, text: "服务重启 — 远程重启指定端口服务" },
      { icon: Key, text: "认证保护 — Token 认证 + CORS 白名单" },
      { icon: TrendingUp, text: "SSE 实时推送 — 日志流实时输出" },
    ],
    visual: "webui",
  },
  {
    icon: ShieldCheck,
    title: "安全与认证",
    subtitle: "生产级安全，开箱即用",
    features: [
      { icon: Key, text: "SHA-256 令牌认证 — API / Web / Bridge 三级认证" },
      { icon: Lock, text: "自动密钥生成 — 启动时自动生成随机密钥" },
      { icon: Globe, text: "CORS 白名单 — 精确控制跨域访问来源" },
      { icon: ShieldCheck, text: "敏感信息过滤 — API 响应自动脱敏配置字段" },
      { icon: Lock, text: "Bridge 通信加密 — 密钥验证防止未授权调用" },
    ],
    visual: "security",
  },
];

function FeatureVisual({ type }: { type: string }) {
  const visuals: Record<string, React.ReactNode> = {
    monitor: (
      <div className="bg-widget-dark rounded-lg p-4 font-mono text-xs space-y-1.5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-silver">monitor dashboard</span>
        </div>
        <div className="text-green-400">CPU  ████████░░░░░░  56.3%</div>
        <div className="text-blue-400">MEM  ██████████░░░░  72.1%</div>
        <div className="text-amber-400">DISK █████████████░  89.7%</div>
        <div className="text-green-400">:3001  ✓ 1.2ms</div>
        <div className="text-green-400">:3306  ✓ 3.8ms</div>
        <div className="text-red-400">:6379  ✗ timeout</div>
      </div>
    ),
    feishu: (
      <div className="bg-pure-white rounded-lg p-4 space-y-3 border border-border-lavender shadow-whisper">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-expo-black rounded" />
          <span className="text-xs font-medium text-near-black">运维告警群</span>
        </div>
        <div className="bg-cloud-gray border border-border-lavender rounded-md p-3 text-xs">
          <div className="font-semibold text-near-black">⚠️ 端口告警</div>
          <div className="text-slate-gray mt-1">端口 6379 连接超时</div>
          <div className="mt-2 flex gap-2">
            <span className="px-2 py-0.5 bg-expo-black text-pure-white rounded-pill text-xs">重启服务</span>
            <span className="px-2 py-0.5 bg-cloud-gray text-slate-gray rounded-pill text-xs border border-border-lavender">忽略</span>
          </div>
        </div>
      </div>
    ),
    mac: (
      <div className="bg-widget-dark rounded-lg p-4 font-mono text-xs space-y-2">
        <div className="text-pure-white">🤖 MAC 协作启动</div>
        <div className="text-silver">├─ 角色: 运维专家</div>
        <div className="text-silver">├─ 角色: 安全顾问</div>
        <div className="text-silver">├─ 角色: 架构师</div>
        <div className="text-silver">├─ 轮次 1/5 ...</div>
        <div className="text-pure-white">└─ 生成方案文档 ✓</div>
      </div>
    ),
    plugin: (
      <div className="bg-widget-dark rounded-lg p-4 font-mono text-xs space-y-1.5">
        <div className="text-silver"># config.yaml</div>
        <div className="text-pure-white">plugins:</div>
        <div className="text-silver pl-4">- name: deploy</div>
        <div className="text-silver pl-8">cmd: ./deploy.sh</div>
        <div className="text-silver pl-8">timeout: 30s</div>
        <div className="text-silver pl-4">- name: check-api</div>
        <div className="text-silver pl-8">type: http</div>
        <div className="text-silver pl-8">url: https://api.example.com</div>
      </div>
    ),
    webui: (
      <div className="bg-pure-white rounded-lg p-4 border border-border-lavender shadow-whisper">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs text-slate-gray">AgentHub Web</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-cloud-gray rounded-md p-2 text-center">
            <div className="text-lg font-bold text-near-black">9.6%</div>
            <div className="text-xs text-slate-gray">CPU</div>
          </div>
          <div className="bg-cloud-gray rounded-md p-2 text-center">
            <div className="text-lg font-bold text-near-black">50.2%</div>
            <div className="text-xs text-slate-gray">MEM</div>
          </div>
          <div className="bg-cloud-gray rounded-md p-2 text-center">
            <div className="text-lg font-bold text-near-black">80.3%</div>
            <div className="text-xs text-slate-gray">DISK</div>
          </div>
        </div>
      </div>
    ),
    security: (
      <div className="bg-widget-dark rounded-lg p-4 font-mono text-xs space-y-1.5">
        <div className="text-pure-white">🔒 SHA-256 Token Auth</div>
        <div className="text-silver">├─ API  Key: sk-****3f7a</div>
        <div className="text-silver">├─ Web  Key: sk-****8b2c</div>
        <div className="text-silver">└─ Bridge Key: sk-****d1e9</div>
        <div className="text-silver">🌐 CORS: https://your-domain.com</div>
        <div className="text-pure-white">🛡️ Sensitive fields: masked</div>
      </div>
    ),
  };

  return (
    <div className="relative">
      <div className="relative">{visuals[type]}</div>
    </div>
  );
}

export default function FeatureDetails() {
  return (
    <section className="section-padding bg-pure-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="heading-section">
            每一个功能，都为
            <span className="text-expo-black">生产环境</span>
            而设计
          </h2>
          <p className="mt-4 text-body">
            从监控到安全，全方位覆盖运维核心场景
          </p>
        </motion.div>

        <div className="space-y-24">
          {featureDetails.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-10 items-center ${
                index % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <div
                className={index % 2 === 1 ? "lg:order-2 lg:direction-ltr" : ""}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-cloud-gray flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-near-black" />
                  </div>
                  <div>
                    <h3 className="heading-sub">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-gray">
                      {feature.subtitle}
                    </p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {feature.features.map((item) => (
                    <li key={item.text} className="flex items-start gap-3">
                      <item.icon className="w-4 h-4 mt-0.5 flex-shrink-0 text-mid-slate" />
                      <span className="text-sm text-slate-gray">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={
                  index % 2 === 1 ? "lg:order-1 lg:direction-ltr" : ""
                }
              >
                <FeatureVisual type={feature.visual} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
