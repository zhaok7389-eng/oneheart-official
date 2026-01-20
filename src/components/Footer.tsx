'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pt-16 pb-8 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center group mb-4">
              <Image
                src="/images/logo.png"
                alt="OneHeart"
                width={120}
                height={28}
                className="h-7 w-auto object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              用心出海，智见全球
              <br />
              为出海企业提供智能决策支持
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-4">解决方案</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li>
                <Link href="/solutions#enterprise" className="hover:text-white transition-colors">
                  企业出海服务
                </Link>
              </li>
              <li>
                <Link href="/solutions#education" className="hover:text-white transition-colors">
                  校企合作
                </Link>
              </li>
              <li>
                <Link href="/solutions#industry" className="hover:text-white transition-colors">
                  产业服务
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-4">公司</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-white transition-colors">
                  合作伙伴
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  联系我们
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-4">联系方式</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>zhaok7389@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>
                  重庆市渝中区化龙桥街道
                  <br />
                  瑞天路企业天地4号楼15楼
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} 万哈特（重庆）数字科技有限公司. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
