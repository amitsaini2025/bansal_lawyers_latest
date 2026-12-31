import { requireFullAdmin } from "@/lib/admin/auth";
import { collectHealthDetails } from "@/lib/health-details";

export default async function HealthPage() {
  await requireFullAdmin();
  const details = await collectHealthDetails();

  return (
    <>
      <h1>Server health</h1>
      <p className="admin-lead">
        Internal status for staff. The public <code>/api/health</code> endpoint only returns whether the site is up.
      </p>
      <section className="admin-cards">
        <article className="admin-card"><span>Status</span><strong>{details.status}</strong></article>
        <article className="admin-card"><span>Uptime</span><strong>{details.uptimeSeconds}s</strong></article>
        <article className="admin-card"><span>Database</span><strong>{details.database.connected ? "Connected" : "Unavailable"}</strong></article>
        <article className="admin-card"><span>Mail</span><strong>{details.mailer.connected ? "Connected" : "Unavailable"}</strong></article>
      </section>
      <section className="admin-panel">
        <h2>Details</h2>
        <ul>
          <li>Environment: {details.environment}</li>
          <li>Node.js: {details.nodeVersion}</li>
          <li>Platform: {details.platform}</li>
          <li>Memory: RSS {details.memory.rss}, heap {details.memory.heapUsed} / {details.memory.heapTotal}</li>
          <li>Database: {details.database.engine}{details.database.name ? ` (${details.database.name})` : ""} — {details.database.message}</li>
          <li>Mailer: {details.mailer.service} — {details.mailer.message}</li>
          <li>Checked at: {details.timestamp}</li>
        </ul>
      </section>
    </>
  );
}
