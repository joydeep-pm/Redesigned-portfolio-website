import { Edition, Header, NextPage } from '@/components/site/Edition';
export default function NotFound() {
  return (
    <Edition section="work">
      <Header
        section="work"
        kicker="404 / Page not found"
        title={
          <>
            A missing <em>page.</em>
          </>
        }
        lead="This link may have moved. You can find the latest case studies in Work."
        art={<div className="plate plate2" />}
      >
        <div className="actions">
          <a className="pill" href="/">
            Home →
          </a>
          <a href="/work">Browse work →</a>
        </div>
      </Header>
      <NextPage href="/projects" title="Independent builds" />
    </Edition>
  );
}
