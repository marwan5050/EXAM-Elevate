import QuestionsHeader from './../../_components/questions-header/questions-header';

export default function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: {  slug: string };
}) {
  const {  slug } = params;

  

  return (
    <>
      <QuestionsHeader slug={slug} />
      {children}
    </>
  );
}