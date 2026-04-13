"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BookOpen,
  Settings,
  MessageSquare,
  Bot,
  Puzzle,
  Code2,
  HelpCircle,
  ChevronRight,
  Search,
  Copy,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";

const sidebarLinks = [
  { icon: BookOpen, label: "快速入门", id: "quickstart" },
  { icon: Settings, label: "配置指南", id: "config" },
  { icon: MessageSquare, label: "飞书集成", id: "feishu" },
  { icon: Bot, label: "MAC 协作", id: "mac" },
  { icon: Puzzle, label: "插件开发", id: "plugin" },
  { icon: Code2, label: "API 参考", id: "api" },
  { icon: HelpCircle, label: "常见问题", id: "faq" },
];

const docSections: Record<string, { title: string; content: React.ReactNode }> = {
  quickstart: {
    title: "快速入门",
    content: (
      <div className="space-y-6">
        <p className="text-slate-gray leading-relaxed">
          AgentHub 是一款基于 Rust 构建的智能服务器监控平台。本指南将帮助你在 5 分钟内完成安装和配置。
        </p>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">系统要求</h3>
          <ul className="list-disc list-inside space-y-2 text-slate-gray text-sm">
            <li>Linux / macOS / Windows 操作系统</li>
            <li>无需安装任何运行时依赖</li>
            <li>（可选）飞书机器人 Webhook 地址</li>
            <li>（可选）OpenAI 兼容 API 密钥（用于 MAC 协作）</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">安装</h3>
          <CodeBlock code={`# Linux / macOS
curl -LO https://github.com/xxx/agent-hub/releases/latest/download/agent_hub_linux_amd64
chmod +x agent_hub_linux_amd64

# Windows
# 直接下载 agent_hub_windows_amd64.exe`} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">配置</h3>
          <CodeBlock code={`cp config.yaml.example config.yaml
# 编辑 config.yaml 填入你的配置`} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">启动</h3>
          <CodeBlock code={`./agent_hub

# 输出:
# ✅ 系统监控服务启动成功
# 📊 监控服务已开始运行
# ⏰ 启动时间: 2026-04-09 11:00:00
# 📡 飞书通知已就绪`} />
        </div>
      </div>
    ),
  },
  config: {
    title: "配置指南",
    content: (
      <div className="space-y-6">
        <p className="text-slate-gray leading-relaxed">
          AgentHub 使用 YAML 格式的配置文件，所有配置项均有合理默认值，你只需修改必要的部分。
        </p>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">完整配置示例</h3>
          <CodeBlock code={`# config.yaml

server:
  host: "0.0.0.0"
  port: 3000
  auth_token: "auto"  # auto = 自动生成随机密钥

monitor:
  interval: 5          # 采集间隔（秒）
  target_service_ports:
    - 3001
    - 3306
    - 6379
  alert_thresholds:
    cpu: 80            # CPU 告警阈值 (%)
    memory: 85         # 内存告警阈值 (%)
    disk: 90           # 磁盘告警阈值 (%)

feishu:
  webhook_url: "https://open.feishu.cn/open-apis/bot/v2/hook/xxx"
  bridge_mode: false   # true = Bridge SDK 模式

mac:
  enabled: true
  llm:
    api_base: "https://api.openai.com/v1"
    api_key: "sk-xxx"
    model: "gpt-4"
  max_rounds: 5
  max_llm_calls: 50`} />
        </div>
      </div>
    ),
  },
  feishu: {
    title: "飞书集成",
    content: (
      <div className="space-y-6">
        <p className="text-slate-gray leading-relaxed">
          AgentHub 支持两种飞书集成模式：Webhook 模式和 Bridge SDK 模式。
        </p>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">Webhook 模式</h3>
          <p className="text-slate-gray text-sm mb-3">
            最简单的集成方式，只需配置 Webhook URL 即可推送告警消息。
          </p>
          <CodeBlock code={`feishu:
  webhook_url: "https://open.feishu.cn/open-apis/bot/v2/hook/xxx"
  bridge_mode: false`} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">Bridge SDK 模式</h3>
          <p className="text-slate-gray text-sm mb-3">
            支持双向交互，用户可以在飞书中直接发送命令给 AgentHub。
          </p>
          <CodeBlock code={`feishu:
  bridge_mode: true
  bridge:
    app_id: "cli_xxx"
    app_secret: "xxx"
    verification_token: "xxx"
    encrypt_key: "xxx"`} />
        </div>
      </div>
    ),
  },
  mac: {
    title: "MAC 协作",
    content: (
      <div className="space-y-6">
        <p className="text-slate-gray leading-relaxed">
          多智能体协作（MAC）是 AgentHub 的核心功能之一，允许你组建 AI 团队来协作解决复杂问题。
        </p>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">配置 MAC</h3>
          <CodeBlock code={`mac:
  enabled: true
  llm:
    api_base: "https://api.openai.com/v1"
    api_key: "sk-xxx"
    model: "gpt-4"
  max_rounds: 5
  max_llm_calls: 50
  auto_save: true`} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">支持的 LLM 服务</h3>
          <ul className="list-disc list-inside space-y-2 text-slate-gray text-sm">
            <li>OpenAI (GPT-4, GPT-3.5)</li>
            <li>DeepSeek</li>
            <li>通义千问 (Qwen)</li>
            <li>本地部署的 Ollama</li>
            <li>任何 OpenAI API 兼容的服务</li>
          </ul>
        </div>
      </div>
    ),
  },
  plugin: {
    title: "插件开发",
    content: (
      <div className="space-y-6">
        <p className="text-slate-gray leading-relaxed">
          AgentHub 的插件系统支持零代码扩展，通过 YAML 配置即可添加自定义命令。
        </p>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">可执行文件插件</h3>
          <CodeBlock code={`plugins:
  - name: deploy
    type: executable
    cmd: "./scripts/deploy.sh"
    aliases: ["发布", "deploy"]
    timeout: 30s
    admin_only: false`} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">HTTP 插件</h3>
          <CodeBlock code={`plugins:
  - name: check-api
    type: http
    url: "https://api.example.com/health"
    method: GET
    aliases: ["健康检查", "health"]
    timeout: 10s`} />
        </div>
      </div>
    ),
  },
  api: {
    title: "API 参考",
    content: (
      <div className="space-y-6">
        <p className="text-slate-gray leading-relaxed">
          AgentHub 提供 RESTful API，支持程序化访问监控数据和管理操作。
        </p>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">认证</h3>
          <CodeBlock code={`# 所有 API 请求需要携带 Token
curl -H "Authorization: Bearer <your-token>" \\
  http://localhost:3000/api/status`} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-near-black mb-3">主要端点</h3>
          <div className="space-y-3">
            {[
              { method: "GET", path: "/api/status", desc: "获取系统状态" },
              { method: "GET", path: "/api/monitor/history", desc: "获取监控历史" },
              { method: "POST", path: "/api/service/restart", desc: "重启服务" },
              { method: "GET", path: "/api/config", desc: "获取当前配置" },
              { method: "PUT", path: "/api/config", desc: "更新配置" },
              { method: "POST", path: "/api/mac/start", desc: "启动 MAC 协作" },
            ].map((endpoint) => (
              <div
                key={endpoint.path}
                className="flex items-center gap-3 bg-cloud-gray rounded-md px-4 py-2 border border-border-lavender"
              >
                <span
                  className={`text-xs font-mono font-bold px-2 py-0.5 rounded-sm ${
                    endpoint.method === "GET"
                      ? "bg-pure-white text-near-black border border-input-border"
                      : "bg-expo-black text-pure-white"
                  }`}
                >
                  {endpoint.method}
                </span>
                <span className="font-mono text-sm text-near-black">
                  {endpoint.path}
                </span>
                <span className="text-sm text-slate-gray ml-auto">
                  {endpoint.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  faq: {
    title: "常见问题",
    content: (
      <div className="space-y-6">
        {[
          {
            q: "AgentHub 支持哪些操作系统？",
            a: "AgentHub 支持 Linux、macOS 和 Windows。由于使用 Rust 编译为原生二进制文件，无需安装任何运行时依赖，下载即用。",
          },
          {
            q: "必须使用飞书吗？",
            a: "飞书集成是可选的。你可以仅使用 Web 管理界面查看监控数据。启用飞书后，告警推送和 MAC 协作通知将通过飞书机器人发送。",
          },
          {
            q: "MAC 多智能体协作需要什么 LLM？",
            a: "AgentHub 兼容所有 OpenAI API 格式的 LLM 服务，包括 OpenAI、DeepSeek、通义千问、本地部署的 Ollama 等。只需在配置文件中指定 API 地址和密钥。",
          },
          {
            q: "如何扩展自定义命令？",
            a: "通过 config.yaml 中的 plugins 配置节，无需编写代码即可添加自定义命令。支持可执行文件插件和 HTTP 插件。",
          },
          {
            q: "数据存储在哪里？",
            a: "所有数据存储在本地 SQLite 数据库中，无需外部数据库服务，数据完全在你掌控之中。",
          },
        ].map((item, i) => (
          <div key={i}>
            <h3 className="text-base font-semibold text-near-black mb-2">
              {item.q}
            </h3>
            <p className="text-sm text-slate-gray leading-relaxed">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    ),
  },
};

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-widget-dark rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-banner-dark border-b border-dark-slate">
        <span className="text-xs text-silver font-mono">yaml / bash</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-silver hover:text-pure-white transition-colors"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-green-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          {copied ? "已复制" : "复制"}
        </button>
      </div>
      <pre className="p-4 text-sm font-mono text-silver overflow-x-auto whitespace-pre">
        {code}
      </pre>
    </div>
  );
}

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("quickstart");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen bg-cloud-gray">
      <Navbar />
      <div className="pt-16 flex">
        <aside
          className={`fixed lg:sticky top-16 left-0 z-40 w-64 h-[calc(100vh-4rem)] bg-pure-white border-r border-border-lavender overflow-y-auto transition-transform lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
              <input
                type="text"
                placeholder="搜索文档..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-cloud-gray border border-input-border rounded-sm focus:outline-none focus:ring-2 focus:ring-expo-black/20 focus:border-near-black"
              />
            </div>
            <nav className="space-y-1">
              {sidebarLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveSection(link.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-sm transition-colors ${
                    activeSection === link.id
                      ? "bg-cloud-gray text-near-black font-medium"
                      : "text-slate-gray hover:bg-cloud-gray/50 hover:text-near-black"
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                  {activeSection === link.id && (
                    <ChevronRight className="w-3 h-3 ml-auto" />
                  )}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-expo-black/20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="flex-1 min-w-0">
          <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl">
            <button
              className="lg:hidden mb-4 text-sm text-link-cobalt font-medium"
              onClick={() => setSidebarOpen(true)}
            >
              ← 文档导航
            </button>
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="heading-section mb-8">
                {docSections[activeSection].title}
              </h1>
              {docSections[activeSection].content}
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
