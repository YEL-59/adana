"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#F3F3F5] border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex flex-col leading-none mb-4 ">
              <Image src="/logo.png" alt="Logo" width={200} height={200} />
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Our Hairitage is more than just merchandis —it’s a movement,
              building confidence with hairstory in every strand.
            </p>

            <div className="flex gap-3">
              <div className="h-8 w-8 bg-[#632B14] rounded-full flex items-center justify-center mt-4 cursor-pointer">
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_18635_9514)">
                      <path
                        d="M10.4628 7.281L6.92795 5.34694C6.7247 5.23572 6.48448 5.23987 6.28526 5.3579C6.08592 5.47606 5.96701 5.68481 5.96701 5.9165V9.75147C5.96701 9.98206 6.0852 10.1904 6.2832 10.3087C6.38657 10.3705 6.5012 10.4015 6.61607 10.4015C6.72356 10.4013 6.82932 10.3744 6.92382 10.3232L10.4587 8.4225C10.5617 8.36715 10.6478 8.28502 10.708 8.18479C10.7681 8.08455 10.8001 7.96993 10.8005 7.85303C10.801 7.73609 10.7698 7.62121 10.7104 7.52051C10.6509 7.41982 10.5654 7.33706 10.4628 7.281ZM6.90464 9.26903V6.40284L9.54651 7.84837L6.90464 9.26903Z"
                        fill="#F4F4F4"
                      />
                      <path

                        fill="#F4F4F4"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_18635_9514">
                        <rect width="16" height="16" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </>
              </div>
              <div className="h-8 w-8 bg-[#632B14] rounded-full flex items-center justify-center mt-4 cursor-pointer">
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_18635_9520)">
                      <path

                        fill="#F4F4F4"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_18635_9520">
                        <rect width="16" height="16" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </>
              </div>{" "}
              <div className="h-8 w-8 bg-[#632B14] rounded-full flex items-center justify-center mt-4 cursor-pointer">
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_18635_9525)">
                      <path

                        fill="#F4F4F4"
                      />
                      <path
                        d="M8.0297 3.89132C5.76057 3.89132 3.91952 5.73224 3.91952 8.0015C3.91952 10.2708 5.76057 12.1117 8.0297 12.1117C10.2989 12.1117 12.1399 10.2708 12.1399 8.0015C12.1399 5.73224 10.2989 3.89132 8.0297 3.89132ZM8.0297 10.6676C6.5576 10.6676 5.36349 9.47372 5.36349 8.0015C5.36349 6.52927 6.5576 5.33535 8.02966 5.33535C9.50189 5.33535 10.6958 6.52927 10.6958 8.0015C10.6958 9.47372 9.50186 10.6676 8.0297 10.6676ZM13.262 3.72879C13.262 4.2587 12.8324 4.68835 12.3023 4.68835C11.7725 4.68835 11.3428 4.2587 11.3428 3.72879C11.3428 3.19881 11.7725 2.76929 12.3024 2.76929C12.8324 2.76929 13.262 3.19878 13.262 3.72879Z"
                        fill="#F4F4F4"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_18635_9525">
                        <rect width="16" height="16" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Help</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Q&A
                </Link>
              </li>
              <li>
                <Link
                  href="/hairisafe"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Our Stories</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <a
                  href="mailto:info@ourhairitage.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  info@ourhairitage.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-center text-muted-foreground">
            All rights reserved © {new Date().getFullYear()} Ourheritage store.
          </p>
        </div>
      </div>
    </footer>
  );
}
