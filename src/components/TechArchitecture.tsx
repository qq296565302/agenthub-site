"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Package, RefreshCw } from "lucide-react";
import Mermaid from "./Mermaid";

const architectureChart = `graph TB
    subgraph Lark["飞书 (Lark)"]
        Webhook["群机器人<br/>Webhook"]
        Bridge["事件订阅<br/>(Bridge)"]
    end

    subgraph AgentHub["AgentHub (Rust)"]
        Monitor["监控引擎<br/>Monitor"]
        Coordinator["MAC 协作引擎<br/>Coordinator"]
        Alert["告警系统<br/>Alert"]
        LLM["LLM Client<br/>(OpenAI)"]
        Tools["工具注册表 (Tools)"]
        BuiltIn["内置工具"]
        ExecPlugin["可执行插件"]
        HTTPPlugin["HTTP 插件"]
        WebAPI["Web API<br/>(Axum)"]
        SQLite["SQLite<br/>Memory"]
    end

    Webhook <--> Monitor
    Bridge <--> Coordinator
    Monitor --> Alert
    Coordinator --> LLM
    Alert --> Tools
    LLM --> Tools
    Tools --> BuiltIn
    Tools --> ExecPlugin
    Tools --> HTTPPlugin
    Monitor --> SQLite
    Coordinator --> SQLite
    WebAPI --> Monitor
    WebAPI --> Coordinator

    style Lark fill:#161b22,stroke:#30363d,color:#e2e8f0
    style AgentHub fill:#0d1117,stroke:#1c2024,color:#e2e8f0
    style Monitor fill:#1e3a5f,stroke:#1c2024,color:#93c5fd
    style Coordinator fill:#3b1f5e,stroke:#1c2024,color:#c4b5fd
    style Alert fill:#5f3a1e,stroke:#1c2024,color:#fcd34d
    style LLM fill:#1e3a5f,stroke:#1c2024,color:#93c5fd
    style Tools fill:#1e293b,stroke:#60646c,color:#cbd5e1
    style BuiltIn fill:#1e293b,stroke:#60646c,color:#94a3b8
    style ExecPlugin fill:#1e293b,stroke:#60646c,color:#94a3b8
    style HTTPPlugin fill:#1e293b,stroke:#60646c,color:#94a3b8
    style WebAPI fill:#1e3a5f,stroke:#1c2024,color:#67e8f9
    style SQLite fill:#1e293b,stroke:#1c2024,color:#6ee7b7
    style Webhook fill:#1e293b,stroke:#60646c,color:#fcd34d
    style Bridge fill:#1e293b,stroke:#60646c,color:#fcd34d`;

const rustFeatures = [
  {
    icon: Zap,
    title: "极致性能",
    description: "零成本抽象，接近 C/C++ 的运行效率",
  },
  {
    icon: Shield,
    title: "内存安全",
    description: "编译期保证，无数据竞争，无空指针",
  },
  {
    icon: Package,
    title: "单文件部署",
    description: "编译为单一二进制文件，无运行时依赖",
  },
  {
    icon: RefreshCw,
    title: "异步运行时",
    description: "Tokio 异步运行时，高效并发处理",
  },
];

const techStack = [
  { label: "核心框架", value: "Rust + Tokio + Axum" },
  { label: "数据存储", value: "SQLite (rusqlite)" },
  { label: "LLM 集成", value: "OpenAI 兼容 API" },
  { label: "消息推送", value: "飞书 SDK + Webhook" },
  { label: "图表生成", value: "Plotters" },
  { label: "前端界面", value: "原生 HTML + SSE" },
  { label: "桥接服务", value: "Node.js (飞书事件订阅)" },
];

export default function TechArchitecture() {
  return (
    <section
      id="architecture"
      className="section-padding bg-cloud-gray"
    >
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="heading-section">
            为什么选择 <span className="text-expo-black">Rust</span>？
          </h2>
          <p className="mt-4 text-body">
            性能与安全兼得，为生产环境而生
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {rustFeatures.map((feature) => (
            <div
              key={feature.title}
              className="card-base rounded-lg p-6 text-center card-hover"
            >
              <div className="w-14 h-14 bg-cloud-gray rounded-lg flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-7 h-7 text-near-black" />
              </div>
              <h3 className="text-lg font-bold text-expo-black mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-gray">{feature.description}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="heading-sub mb-6">技术栈</h3>
            <div className="space-y-3">
              {techStack.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between card-base rounded-md px-5 py-3"
                >
                  <span className="text-sm text-slate-gray">
                    {item.label}
                  </span>
                  <span className="text-sm font-mono font-medium text-near-black">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="heading-sub mb-6">系统架构</h3>
            <Mermaid chart={architectureChart} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
