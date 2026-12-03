import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { allDosageForms, getDosageForm } from '@/lib/dosageForms';
import PublicHandout from '@/components/PublicHandout';

// 民眾掃 QR code 進來的頁面：沒有側邊欄、沒有管理功能，只有衛教單與語言切換
export function generateStaticParams() {
  return allDosageForms.map(f => ({ slug: f.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const form = getDosageForm(params.slug);
  return { title: form ? form.handout.zh.title : '衛教單', robots: { index: false } };
}

export default function PublicHandoutPage({ params }: { params: { slug: string } }) {
  const form = getDosageForm(params.slug);
  if (!form) notFound();
  // 民眾頁只需要衛教單內容，不帶品牌清單（眼藥水有數百筆，手機載入會變慢）
  return <PublicHandout form={{ ...form, brands: [], pharmacist: { steps: [], mistakes: [], storage: [], disposal: [], redFlags: [], teachBack: [] } }} />;
}
