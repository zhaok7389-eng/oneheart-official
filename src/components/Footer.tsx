'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-5">
              <Image
                src="/images/logo.png"
                alt="OneHeart Logo"
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
              />
              <span className="text-lg font-bold text-white">OneHeart</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-1">
              用心出海，智见全球
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              为出海企业提供智能决策支持
            </p>
            <p className="text-gray-500 text-sm">
              万哈特（重庆）数字科技有限公司
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold mb-5">解决方案</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/solutions" className="text-gray-400 hover:text-white text-sm transition-colors">
                  企业出海服务
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-gray-400 hover:text-white text-sm transition-colors">
                  校企合作
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-gray-400 hover:text-white text-sm transition-colors">
                  产业服务
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-5">公司</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-gray-400 hover:text-white text-sm transition-colors">
                  合作伙伴
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">
                  联系我们
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5">联系我们</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-violet-400 flex-shrink-0" />
                <span className="text-gray-400 text-sm">zhaok7389@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  重庆市渝中区化龙桥街道<br />
                  瑞天路企业天地4号楼15楼
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} 万哈特（重庆）数字科技有限公司. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-gray-500 hover:text-gray-400 text-sm transition-colors">
                隐私政策
              </Link>
              <Link href="#" className="text-gray-500 hover:text-gray-400 text-sm transition-colors">
                服务条款
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
