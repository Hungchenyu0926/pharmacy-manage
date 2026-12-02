import { notFound } from 'next/navigation';
import { allDosageForms, getDosageForm } from '@/lib/dosageForms';
import DosageFormView from '@/components/DosageFormView';

export function generateStaticParams() {
  return allDosageForms.map(f => ({ slug: f.slug }));
}

export default function DosageFormDetailPage({ params }: { params: { slug: string } }) {
  const form = getDosageForm(params.slug);
  if (!form) notFound();
  return <DosageFormView form={form} />;
}
