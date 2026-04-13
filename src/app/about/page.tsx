"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Heart,
  Code2,
  Users,
  GitBranch,
  Zap,
  Shield,
  Cpu,
  Database,
  Globe,
  MessageSquare,
  Bot,
  Rocket,
} from "lucide-react";

const techStack = [
  { icon: Cpu, name: "Rust", desc: "核心语言，性能与安全兼得" },
  { icon: Zap, name: "Tokio", desc: "异步运行时，高效并发" },
  { icon: Globe, name: "Axum", desc: "Web 框架，简洁优雅" },
  { icon: Database, name: "SQLite", desc: "本地存储，零配置" },
  { icon: MessageSquare, name: "飞书 SDK", desc: "消息推送，即时告警" },
  { icon: Bot, name: "OpenAI API", desc: "LLM 集成，智能协作" },
  { icon: Shield, name: "SHA-256", desc: "令牌认证，安全可靠" },
  { icon: Code2, name: "Plotters", desc: "图表生成，数据可视化" },
];

const contributors = [
  { name: "AgentHub Team", role: "核心开发", avatar: "🤖" },
  { name: "社区贡献者", role: "功能开发与测试", avatar: "👥" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-cloud-gray">
      <Navbar />
      <div className="pt-16">
        <div className="section-padding">
          <div className="container-max max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h1 className="heading-section">
                关于 <span className="text-expo-black">AgentHub</span>
              </h1>
              <p className="mt-4 text-body-lg max-w-2xl mx-auto">
                AgentHub 诞生于对运维效率的极致追求。我们相信，好的工具应该让复杂的事情变简单，让被动响应变主动智能。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card-base rounded-lg p-8 sm:p-10 mb-12"
            >
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-6 h-6 text-near-black" />
                <h2 className="heading-sub">项目故事</h2>
              </div>
              <div className="space-y-4 text-slate-gray leading-relaxed">
                <p>
                  在传统的服务器运维中，我们经常面临这样的困境：监控系统被动等待问题发生，告警信息淹没在消息海洋中，故障排查依赖人工经验。我们想要改变这一切。
                </p>
                <p>
                  AgentHub 的核心理念是&ldquo;让服务器自己说话，让团队自己思考&rdquo;。通过 Rust
                  的高性能和安全性，我们构建了一个轻量但强大的监控平台；通过飞书的深度集成，我们让告警不再是冰冷的数字，而是可交互的操作入口；通过
                  MAC 多智能体协作，我们让 AI
                  团队自动分析问题并生成解决方案。
                </p>
                <p>
                  从 v0.1 的基础监控到 v0.7 的多智能体协作，AgentHub
                  一直在进化。每一步都源于真实的生产环境需求，每一个功能都经过严格测试。我们相信，好的运维工具应该是可靠的、智能的、极简的。
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-6">
                <Code2 className="w-6 h-6 text-near-black" />
                <h2 className="heading-sub">技术栈</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="card-base rounded-md p-5 card-hover"
                  >
                    <tech.icon className="w-8 h-8 text-near-black mb-3" />
                    <h3 className="font-semibold text-near-black mb-1">
                      {tech.name}
                    </h3>
                    <p className="text-xs text-slate-gray">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-6 h-6 text-near-black" />
                <h2 className="heading-sub">贡献者</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {contributors.map((contributor) => (
                  <div
                    key={contributor.name}
                    className="card-base rounded-md p-5 flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-cloud-gray rounded-lg flex items-center justify-center text-2xl">
                      {contributor.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold text-near-black">
                        {contributor.name}
                      </h3>
                      <p className="text-xs text-slate-gray">
                        {contributor.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-expo-black rounded-lg p-8 sm:p-10 text-pure-white text-center"
            >
              <GitBranch className="w-10 h-10 mx-auto mb-4 opacity-80" />
              <h2 className="text-2xl font-bold mb-3">参与贡献</h2>
              <p className="text-silver mb-6 max-w-lg mx-auto">
                AgentHub 是开源项目，欢迎提交 Issue、Pull Request
                或参与讨论。每一份贡献都让 AgentHub 变得更好。
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-pure-white text-expo-black font-semibold rounded-pill hover:bg-cloud-gray transition-colors"
                >
                  <Code2 className="w-5 h-5" />
                  GitHub 仓库
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-pure-white/10 text-pure-white font-semibold rounded-pill hover:bg-pure-white/20 transition-colors border border-pure-white/20"
                >
                  <Rocket className="w-5 h-5" />
                  贡献指南
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
