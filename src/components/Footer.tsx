import Link from "next/link";
import {
  Bot,
  Rocket,
  BookOpen,
  Cpu,
  Shield,
  Database,
  Zap,
} from "lucide-react";

const footerLinks = {
  product: {
    title: "产品",
    links: [
      { label: "功能介绍", href: "/#features" },
      { label: "技术架构", href: "/#architecture" },
      { label: "更新日志", href: "/changelog" },
      { label: "定价", href: "#" },
    ],
  },
  resources: {
    title: "资源",
    links: [
      { label: "快速开始", href: "/docs" },
      { label: "配置指南", href: "/docs" },
      { label: "API 文档", href: "/docs" },
      { label: "插件开发", href: "/docs" },
    ],
  },
  community: {
    title: "社区",
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "问题反馈", href: "https://github.com" },
      { label: "讨论区", href: "https://github.com" },
    ],
  },
  more: {
    title: "更多",
    links: [
      { label: "更新日志", href: "/changelog" },
      { label: "许可证", href: "#" },
      { label: "贡献指南", href: "/about" },
    ],
  },
};

export default function Footer() {
  return (
    <footer className="bg-banner-dark text-pure-white">
      <div className="container-max section-padding !py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-pure-white rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-expo-black" />
              </div>
              <span className="text-lg font-bold">
                Agent<span className="text-silver">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-silver leading-relaxed">
              Rust 驱动的智能服务器监控与多智能体协作平台
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-1 text-xs text-pewter">
                <Cpu className="w-3 h-3" />
                <span>Rust</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-pewter">
                <Shield className="w-3 h-3" />
                <span>安全</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-pewter">
                <Zap className="w-3 h-3" />
                <span>高效</span>
              </div>
            </div>
          </div>

          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-sm mb-3 text-silver">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-pewter hover:text-pure-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-dark-slate flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-pewter">
            © 2026 AgentHub. Built with ❤️ and Rust.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-pewter">
              <Database className="w-3 h-3" />
              <span>SQLite</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-pewter">
              <Rocket className="w-3 h-3" />
              <span>Tokio</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-pewter">
              <BookOpen className="w-3 h-3" />
              <span>Axum</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
