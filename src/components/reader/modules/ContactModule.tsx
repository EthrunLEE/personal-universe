import { useEffect, useRef, useState } from 'react';
import { Copy, Download, Link2, Mail, MapPin, Phone } from 'lucide-react';
import { identity } from '@/data/portfolio';
import { HoloTitle, Reveal } from '../HoloBits';

export default function ContactModule() {
  const [message, setMessage] = useState('');
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (text: string, kind: 'email' | 'link') => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(kind === 'email' ? '邮箱已复制' : '主页链接已复制');
    } catch {
      setMessage(`请手动复制：${text}`);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(''), 5000);
  };

  return (
    <div className="space-y-8">
      <HoloTitle code="contact" title="一起聊聊？" hint="欢迎交流产品设计、业务系统和 AI 应用。" />

      <Reveal delay={80} className="space-y-3">
        <div className="holo-shard flex items-center gap-2 p-3 sm:px-5">
          <Mail size={17} className="text-teal" />
          <a className="text-sm hover:text-teal sm:text-base" href={`mailto:${identity.email}`}>{identity.email}</a>
          <button className="icon-button ml-auto" aria-label="复制邮箱" title="复制邮箱"
            onClick={() => copy(identity.email, 'email')}><Copy size={17} /></button>
        </div>

        <div className="flex items-center gap-3 px-2 text-sm text-slate-300">
          <Phone size={16} />
          <a href={`tel:${identity.phone}`}>{identity.phone}</a>
        </div>
        <div className="flex items-center gap-3 px-2 text-sm text-slate-300">
          <MapPin size={16} />
          {identity.location}
        </div>
      </Reveal>

      <Reveal delay={180} className="flex flex-wrap gap-3">
        <a className="pill primary" href={identity.resumeUrl} download={identity.resumeDownloadName}><Download size={16} /> 下载简历</a>
        <button className="pill" onClick={() => copy(window.location.href.split('#')[0], 'link')}>
          <Link2 size={16} /> 分享主页
        </button>
      </Reveal>

      <p role="status" className="select-text break-all text-sm text-teal">{message}</p>
    </div>
  );
}
