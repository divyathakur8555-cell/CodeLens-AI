import { BookOpen, Code2, ShieldCheck } from "lucide-react";

export default function Help() {
  return (
    <section className="page-content">
      <div className="page-heading">
        <h2>Help Center</h2>
        <p>Learn how to use CodeGuard AI.</p>
      </div>

      <div className="help-grid">
        <article className="help-card">
          <Code2 size={25} />
          <h3>Submit code</h3>
          <p>Paste your source code or upload a supported source file.</p>
        </article>

        <article className="help-card">
          <ShieldCheck size={25} />
          <h3>Review results</h3>
          <p>Check detected issues, severity levels and suggestions.</p>
        </article>

        <article className="help-card">
          <BookOpen size={25} />
          <h3>Review history</h3>
          <p>Open previous reviews and compare code quality scores.</p>
        </article>
      </div>
    </section>
  );
}
