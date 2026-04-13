"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tag, Calendar, ArrowRight } from "lucide-react";

const versions = [
  {
    version: "v0.7.14",
    date: "2026-04-09",
    type: "feature",
    typeName: "新功能",
    changes: [
      "新增 MAC 多智能体协作引擎，支持自动角色生成与多轮讨论",
      "新增飞书 Bridge SDK 模式，支持双向交互",
      "新增 Web 管理界面配置热更新功能",
      "优化告警冷却机制，减少告警风暴",
      "修复端口探测偶发超时误报问题",
    ],
  },
  {
    version: "v0.7.13",
    date: "2026-04-02",
    type: "improvement",
    typeName: "优化",
    changes: [
      "优化监控数据采集性能，CPU 占用降低 30%",
      "新增磁盘分区级别监控",
      "改进飞书卡片样式，增加交互按钮",
      "更新依赖库版本",
    ],
  },
  {
    version: "v0.7.12",
    date: "2026-03-26",
    type: "bugfix",
    typeName: "修复",
    changes: [
      "修复 SQLite 数据库连接池泄漏问题",
      "修复 Web 界面 SSE 连接断开重连问题",
      "修复配置文件热更新时偶发崩溃",
    ],
  },
  {
    version: "v0.7.11",
    date: "2026-03-19",
    type: "feature",
    typeName: "新功能",
    changes: [
      "新增插件系统，支持可执行文件和 HTTP 插件",
      "新增 YAML 配置驱动的零代码扩展",
      "新增插件超时控制和权限管理",
    ],
  },
  {
    version: "v0.7.10",
    date: "2026-03-12",
    type: "improvement",
    typeName: "优化",
    changes: [
      "优化趋势图表生成性能",
      "新增 CPU/内存/延迟多维度折线图",
      "改进 API 响应脱敏机制",
    ],
  },
  {
    version: "v0.7.9",
    date: "2026-03-05",
    type: "feature",
    typeName: "新功能",
    changes: [
      "新增 Web 管理界面",
      "新增 Token 认证与 CORS 白名单",
      "新增 SSE 实时日志推送",
    ],
  },
  {
    version: "v0.7.8",
    date: "2026-02-26",
    type: "bugfix",
    typeName: "修复",
    changes: [
      "修复飞书 Webhook 推送失败重试机制",
      "修复内存监控数据采集精度问题",
    ],
  },
];

const typeColors: Record<string, string> = {
  feature: "bg-cloud-gray text-near-black border border-border-lavender",
  improvement: "bg-cloud-gray text-slate-gray border border-border-lavender",
  bugfix: "bg-expo-black text-pure-white",
};

export default function ChangelogPage() {
  return (
    <main className="min-h-screen bg-cloud-gray">
      <Navbar />
      <div className="pt-16">
        <div className="section-padding">
          <div className="container-max max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h1 className="heading-section">
                更新日志
              </h1>
              <p className="mt-4 text-body">
                记录 AgentHub 的每一次进步
              </p>
            </motion.div>

            <div className="relative">
              <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-border-lavender" />

              <div className="space-y-8">
                {versions.map((version, index) => (
                  <motion.div
                    key={version.version}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="relative pl-12 sm:pl-20"
                  >
                    <div className="absolute left-2 sm:left-6 top-1 w-5 h-5 bg-pure-white border-2 border-expo-black rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-expo-black rounded-full" />
                    </div>

                    <div className="card-base rounded-lg p-6">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <h3 className="text-xl font-bold text-expo-black">
                          {version.version}
                        </h3>
                        <span
                          className={`text-xs px-2.5 py-1 rounded-pill font-medium ${typeColors[version.type]}`}
                        >
                          <Tag className="w-3 h-3 inline mr-1" />
                          {version.typeName}
                        </span>
                        <span className="text-xs text-slate-gray flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {version.date}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {version.changes.map((change, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-slate-gray"
                          >
                            <ArrowRight className="w-3.5 h-3.5 mt-0.5 text-mid-slate flex-shrink-0" />
                            {change}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
