import { DownloadPanel } from "../site/DownloadPanel";
import { HeroModel } from "../site/HeroModel";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-text">
          <h1 id="hero-title" className="display">A database client that shows you the SQL before it runs.</h1>
          <p className="lead muted">
            sqlMate is free and open source for macOS and Windows. It works with PostgreSQL, MySQL, MariaDB, SQLite, DuckDB,
            Redis, and MongoDB, and opens SQL Server and ClickHouse in <span className="nowrap">read-only</span> preview.
          </p>
          <DownloadPanel location="hero" />
        </div>
        <HeroModel />
      </div>
    </section>
  );
}
