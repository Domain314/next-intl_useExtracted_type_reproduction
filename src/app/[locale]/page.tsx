import { hasLocale, useExtracted } from 'next-intl';
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { use } from "react";

type Props = {
	params: Promise<{ locale: string }>;
};

export default function IndexPage({ params }: Props) {
	const { locale } = use(params);

	// Enable static rendering
	setRequestLocale(locale);

	const t = useExtracted('IndexPage');

	return <>
		{/* t() works, passing string or object */}
		<h1>{t('Normal working message')}</h1>
		<h1>{t({ message: 'Normal working message' })}</h1>

		{/* t.rich() works, passing string*/}
		<h2>{t.rich(
			'Hello <i>World</i>',
			{ i: (chunks) => <i>{chunks}</i> }
		)}</h2>

		{/* t.rich() doesn't work, passing object (type error)*/}
		{/* <h2>{t.rich(
			{ message: 'Hello <i>World</i>' },
			{ i: (chunks) => <i>{chunks}</i> }
		)}</h2> */}
	</>;
}
