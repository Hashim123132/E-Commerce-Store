"use client";

import { useCartStore } from "@/store/cart";
import Image from "next/image";
import Link from "next/link";

export type BadgeTone = "red" | "green" | "orange";

export interface CardProps {
  title: string;
  description?: string;
  subtitle?: string;
  meta?: string | string[];
  imageSrc: string;
  imageAlt?: string;
  price?: string | number;
  href?: string;
  badge?: { label: string; tone?: BadgeTone };
  className?: string;
}

const toneToBg: Record<BadgeTone, string> = {
  red: "text-red-500 dark:text-red-400",
  green: "text-green-500 dark:text-green-400",
  orange: "text-orange-500 dark:text-orange-400",
};

export default function Card({
  title,
  description,
  subtitle,
  meta,
  imageSrc,
  imageAlt = title,
  price,
  href,
  badge,
  className = "",
}: CardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const displayPrice =
    price === undefined ? undefined : typeof price === "number" ? `$${price.toFixed(2)}` : price;

  const content = (
    <article
      className={`group rounded-xl 
        bg-white dark:bg-zinc-900
        text-gray-900 dark:text-gray-100
        ring-1 ring-gray-200 dark:ring-zinc-700
        transition-colors duration-300 hover:ring-gray-400 dark:hover:ring-zinc-500
        ${className}`}
    >
      {/* 🖼️ Image */}
      <div className="relative aspect-square overflow-hidden rounded-t-xl bg-gray-100 dark:bg-zinc-800">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(min-width: 1280px) 360px, (min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* 📄 Content */}
      <div className="p-4">
        <div className="mb-1 flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold">{title}</h3>
          {displayPrice && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {displayPrice}
            </span>
          )}
        </div>

        {description && (
          <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
        )}
        {subtitle && (
          <p className="text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>
        )}
        {meta && (
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {Array.isArray(meta) ? meta.join(" • ") : meta}
          </p>
        )}
      </div>

      {/* 🛒 Add to Cart Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          addItem({
            id: title, // ideally use product.id
            name: title,
            price: typeof price === "number" ? price : parseFloat(price || "0"),
            image: imageSrc,
          });
        }}
        className="mt-3 w-full rounded-b-xl bg-gray-900 dark:bg-zinc-800 text-white py-2 text-sm font-semibold hover:bg-gray-700 dark:hover:bg-zinc-700 transition-colors duration-300"
      >
        Add to Cart
      </button>
    </article>
  );

  return href ? (
    <Link
      href={href}
      aria-label={title}
      className="block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-700 dark:focus-visible:ring-gray-300"
    >
      {content}
    </Link>
  ) : (
    content
  );
}
