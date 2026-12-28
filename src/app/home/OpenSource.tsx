import { links, maker } from "../site/siteFacts";

export function OpenSource() {
  return (
    <section className="aside-section" aria-labelledby="open-source-title">
      <div className="container aside-grid aside-grid-baseline">
        <h2 id="open-source-title" className="aside-heading">Free and open source.</h2>
        <p className="aside-body">
          sqlMate is <a href={links.license}>MIT licensed</a> and needs no account. The source code, the issue tracker and every
          release are on <a href={links.github}>GitHub<span aria-hidden="true">&nbsp;↗</span></a>. It is made by{" "}
          <a href={maker.github}>{maker.name}</a> in {maker.city}, since {maker.since}.
        </p>
      </div>
    </section>
  );
}
