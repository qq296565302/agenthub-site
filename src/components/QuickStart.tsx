"use client";

import { motion } from "framer-motion";
import { Download, Settings, Play, BookOpen, MessageCircle } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: Download,
    number: "1",
    title: "下载",
    description: "从 GitHub Releases 下载对应平台的二进制文件",
    code: `# Linux / macOS
curl -LO https://github.com/xxx/agent-hub/releases/latest/download/agent_hub_linux_amd64
chmod +x agent_hub_linux_amd64

# Windows
# 直接下载 agent_hub_windows_amd64.exe`,
  },
  {
    icon: Settings,
    number: "2",
    title: "配置",
    description: "复制示例配置文件，填入飞书凭证",
    code: `cp config.yaml.example config.yaml
# 编辑 config.yaml，填入:
#   feishu.webhook_url: 你的飞书机器人 Webhook
#   monitor.target_service_ports: 要监控的端口列表`,
  },
  {
    icon: Play,
    number: "3",
    title: "启动",
    description: "一条命令，开始监控",
    code: `./agent_hub

# 输出:
# ✅ 系统监控服务启动成功
# 📊 监控服务已开始运行
# ⏰ 启动时间: 2026-04-09 11:00:00
# 📡 飞书通知已就绪`,
  },
];

export default function QuickStart() {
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
            <span className="text-expo-black">5 分钟</span>，从零到运行
          </h2>
          <p className="mt-4 text-body">
            三步即可启动，无需复杂配置
          </p>
        </motion.div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-expo-black rounded-lg flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-pure-white" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-full bg-border-lavender mx-auto mt-2" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-slate-gray uppercase tracking-wider">
                      Step {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-expo-black">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-gray mb-3">
                    {step.description}
                  </p>
                  <div className="bg-widget-dark rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-banner-dark border-b border-dark-slate">
                      <div className="w-2.5 h-2.5 rounded-full bg-destructive-rose" />
                      <div className="w-2.5 h-2.5 rounded-full bg-warning-amber" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                      <span className="ml-2 text-xs text-silver font-mono">
                        terminal
                      </span>
                    </div>
                    <pre className="p-4 text-xs sm:text-sm font-mono text-silver overflow-x-auto whitespace-pre">
                      {step.code}
                    </pre>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mt-12"
        >
          <Link href="/docs" className="btn-secondary">
            <BookOpen className="w-5 h-5" />
            完整安装文档
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <MessageCircle className="w-5 h-5" />
            加入社区讨论
          </a>
        </motion.div>
      </div>
    </section>
  );
}
