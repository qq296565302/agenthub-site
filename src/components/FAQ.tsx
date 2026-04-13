"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "AgentHub 支持哪些操作系统？",
    answer:
      "AgentHub 支持 Linux、macOS 和 Windows。由于使用 Rust 编译为原生二进制文件，无需安装任何运行时依赖，下载即用。",
  },
  {
    question: "必须使用飞书吗？",
    answer:
      "飞书集成是可选的。你可以仅使用 Web 管理界面查看监控数据。启用飞书后，告警推送和 MAC 协作通知将通过飞书机器人发送。",
  },
  {
    question: "MAC 多智能体协作需要什么 LLM？",
    answer:
      "AgentHub 兼容所有 OpenAI API 格式的 LLM 服务，包括 OpenAI、DeepSeek、通义千问、本地部署的 Ollama 等。只需在配置文件中指定 API 地址和密钥。",
  },
  {
    question: "如何扩展自定义命令？",
    answer:
      "通过 config.yaml 中的 plugins 配置节，无需编写代码即可添加自定义命令。支持可执行文件插件（调用脚本或命令行工具）和 HTTP 插件（调用外部 API）。",
  },
  {
    question: "数据存储在哪里？",
    answer:
      "所有数据存储在本地 SQLite 数据库中，包括监控历史、会话上下文和 MAC 协作状态。无需外部数据库服务，数据完全在你掌控之中。",
  },
  {
    question: "如何保证安全性？",
    answer:
      "AgentHub 采用 SHA-256 令牌认证，API / Web / Bridge 三级独立密钥。启动时自动生成随机密钥，支持 CORS 白名单控制。所有敏感配置在 API 响应中自动脱敏。",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-cloud-gray">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="heading-section">
            常见问题
          </h2>
          <p className="mt-4 text-body">
            关于 AgentHub 你可能想知道的
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <div className="card-base rounded-md overflow-hidden">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-cloud-gray/50 transition-colors"
                >
                  <span className="font-medium text-near-black pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-gray flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-4 text-sm text-slate-gray leading-relaxed border-t border-border-lavender pt-3">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
