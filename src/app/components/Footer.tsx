import React from "react";
import Image from "next/image";
import Link from "next/link";

import { FOOTER_CONTACT_INFO, FOOTER_LINKS, SOCIALS } from "@/constants";

const Footer = () => {
  return (
    <footer className="flexCenter mb-4">
      <div className="padding-container max-container flex w-full flex-col gap-4">
        <div className="flex flex-col items-start justify-center gap-[10%] md:flex-row">
          <Link href="/" className="mb-8">
            <Image src="/logo.png" alt="logo" width={80} height={32} />
          </Link>

          <div className="flex flex-wrap gap-8 sm:justify-between md:flex-1">
            {/* 1 & 2 columns */}
            {FOOTER_LINKS.map((columns) => (
              <FooterColumn title={columns.title}>
                <ul className="regular-14 flex flex-col gap-3 text-gray-30">
                  {columns.links.map((link) => (
                    <Link href="/" key={link}>
                      {link}
                    </Link>
                  ))}
                </ul>
              </FooterColumn>
            ))}

            {/* 3 column */}
            <div className="flex flex-col gap-4">
              <FooterColumn title={FOOTER_CONTACT_INFO.title}>
                {FOOTER_CONTACT_INFO.links.map((link) => (
                  <Link
                    href="/"
                    key={link.label}
                    className="flex gap-3 md:flex-col lg:flex-row"
                  >
                    <p className="regular-14 text-gray-30 whitespace-nowrap">
                      {link.label}:
                    </p>
                    <p className="regular-14 text-gray-30 medium-14 whitespace-nowrap">
                      {link.value}
                    </p>
                  </Link>
                ))}
              </FooterColumn>
            </div>

            {/* 4 Social Columns */}
            <div className="flex flex-col gap-4">
              <FooterColumn title={SOCIALS.title}>
                <ul className="regular-14 flex gap-3 text-gray-30">
                  {SOCIALS.links.map((link) => (
                    <Link href="/" key={link}>
                      <Image src={link} alt="logo" width={20} height={20} />
                    </Link>
                  ))}
                </ul>
              </FooterColumn>
            </div>
          </div>
        </div>

        <div className="border border-gray-10" />
        <p className="regular-14 w-full text-center text-gray-30">
          2025 StoreIt | All rights reserved
        </p>
      </div>
    </footer>
  );
};

type FooterColumnProps = {
  title: string;
  children: React.ReactNode;
};

const FooterColumn = ({ title, children }: FooterColumnProps) => {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="bold-18 whitespace-nowrap">{title}</h4>
      {children}
    </div>
  );
};

export default Footer;
