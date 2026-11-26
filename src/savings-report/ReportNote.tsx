export function ReportNote({ title, children }: { title: string; children: string }) {
  return (
    <section className="report-note">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  );
}
