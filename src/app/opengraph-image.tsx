import { ImageResponse } from "next/og";

export const alt = "Alex Morgan — Independent product engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div tw="flex h-full w-full flex-col justify-between bg-[#0b0b0b] p-20 text-[#f4f0e8]"><div tw="flex"><span tw="text-2xl font-bold">Alex Morgan</span><span tw="ml-1 text-2xl text-[#d9ff6a]">.</span></div><div tw="flex flex-col"><span tw="text-xl uppercase text-[#d9ff6a]">Independent product engineer</span><span tw="mt-6 text-7xl font-bold leading-[1.05]">Digital products with<br />a reason to exist.</span></div><span tw="text-2xl text-[#a59f96]">Strategy · Design · Development</span></div>, size);
}
