"use client";

import { motion } from "framer-motion";
import { Activity, Bell, Bot } from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "实时资源监控",
    description:
      "CPU、内存、磁盘使用率秒级采集，多端口存活与延迟探测，数据归档与历史趋势图表，一切尽在掌握。",
    tags: ["CPU", "内存", "磁盘", "端口", "延迟"],
  },
  {
    icon: Bell,
    title: "飞书智能告警",
    description:
      "阈值触发自动推送飞书卡片，冷却机制避免告警风暴，支持端口不可达、资源超限、服务重启等多类型告警。",
    tags: ["飞书", "卡片", "阈值", "冷却", "重启"],
  },
  {
    icon: Bot,
    title: "多智能体协作 (MAC)",
    description:
      "组建AI团队，多轮讨论自动生成方案文档，支持用户交互注入指令，飞书实时推送协作进度。",
    tags: ["AI", "协作", "LLM", "飞书", "文档"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function CoreFeatures() {
  return (
    <section id="features" className="section-padding bg-pure-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="heading-section">
            一个平台，覆盖
            <span className="text-expo-black">监控 · 告警 · 协作</span>
            全链路
          </h2>
          <p className="mt-4 text-body-lg max-w-2xl mx-auto">
            从数据采集到智能决策，AgentHub 提供完整的运维智能化解决方案
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="group card-base rounded-lg p-6 sm:p-8 card-hover"
            >
              <div className="w-12 h-12 bg-cloud-gray rounded-lg flex items-center justify-center mb-5">
                <feature.icon className="w-6 h-6 text-near-black" />
              </div>
              <h3 className="heading-sub mb-3">
                {feature.title}
              </h3>
              <p className="text-body text-sm leading-relaxed mb-4">
                {feature.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {feature.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-pill font-medium bg-cloud-gray text-slate-gray border border-border-lavender"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
