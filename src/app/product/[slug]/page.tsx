import React from "react";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import ProductDetailClient from "@/components/ProductDetailClient";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string }> | { slug?: string };
}) {
  const resolvedParams = await Promise.resolve(props.params);
  const slug = resolvedParams?.slug;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found | Sreedha" };

  return {
    title: `${product.name} - ${product.subtitle} | Sreedha`,
    description: product.description,
    openGraph: {
      title: `${product.name} - Sreedha Royal Fragrances`,
      description: product.shortDescription,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage(props: {
  params: Promise<{ slug?: string }> | { slug?: string };
}) {
  const resolvedParams = await Promise.resolve(props.params);
  const slug = resolvedParams?.slug;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
