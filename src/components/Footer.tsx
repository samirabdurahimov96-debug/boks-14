import Link from "next/link";
import type { ContactInfo } from "@/types/domain";

interface FooterProps {
  contacts: ContactInfo;
}

export function Footer({ contacts }: FooterProps) {
  return (
    <footer className="bg-[#EFEFED]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-8 pt-10 pb-24 lg:pb-20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-6 h-6 rounded-md bg-[#16181A] text-[#F8F8F6] font-mono text-[11px] font-medium flex items-center justify-center tabular-nums"
            >
              14
            </span>
            <span className="text-[15px] font-semibold text-[#16181A]">
              Бокс 14
            </span>
          </div>
          <p className="text-[13px] text-[#4B5057]">{contacts.address}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#4B5057]">
          <span className="font-mono tabular-nums text-[#16181A]">
            {contacts.phoneWorkshop}
          </span>
          <span className="font-mono tabular-nums">{contacts.phoneMaster}</span>
          <span className="font-mono tabular-nums">{contacts.hours}</span>
        </div>

        <div className="flex items-center gap-5 text-[13px]">
          <Link
            href="/tg"
            className="text-[#4B5057] hover:text-[#16181A] transition-colors"
          >
            Telegram Mini App
          </Link>
          <Link
            href="/admin"
            className="text-[#4B5057] hover:text-[#16181A] transition-colors"
          >
            Панель администратора
          </Link>
        </div>
      </div>
    </footer>
  );
}
