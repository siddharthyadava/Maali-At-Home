import { createProject, toggleProject } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" } }).catch(() => []);
  return (
    <>
      <div className="admin-heading"><div><span>Portfolio</span><h1>Projects</h1><p>Add completed work, locations and project photography. Keep drafts private until approved.</p></div></div>
      <section className="admin-panel"><h2>Add a project</h2><form className="admin-form" action={createProject} encType="multipart/form-data">
        <div className="form-grid">
          <div className="field"><label htmlFor="project-title">Project title</label><input id="project-title" name="title" required /></div>
          <div className="field"><label htmlFor="project-slug">URL slug</label><input id="project-slug" name="slug" placeholder="green-corner-gurugram" required /></div>
          <div className="field"><label htmlFor="project-location">Location</label><input id="project-location" name="location" /></div>
          <div className="field"><label htmlFor="project-service">Service type</label><input id="project-service" name="serviceType" required /></div>
          <div className="field field-full"><label htmlFor="project-summary">Short summary</label><textarea id="project-summary" name="summary" required /></div>
          <div className="field field-full"><label htmlFor="project-story">Project story</label><textarea id="project-story" name="story" /></div>
          <div className="field"><label htmlFor="project-status">Status</label><select id="project-status" name="status" defaultValue="COMPLETED"><option value="CONCEPT">Concept</option><option value="PLANNED">Planned</option><option value="IN_PROGRESS">In progress</option><option value="COMPLETED">Completed</option></select></div>
          <div className="field"><label htmlFor="project-image">Hero photograph</label><input id="project-image" name="heroImage" type="file" accept="image/jpeg,image/png,image/webp,image/avif" required /></div>
        </div>
        <div className="admin-checkboxes"><label><input type="checkbox" name="published" value="yes" /> Publish now</label><label><input type="checkbox" name="featured" value="yes" /> Feature on home</label></div>
        <button className="button button-dark" type="submit">Save project</button>
      </form></section>
      <div className="admin-card-grid">{projects.map((project) => <article key={project.id}><span>{project.published ? "Published" : "Draft"}</span><h2>{project.title}</h2><p>{project.summary}</p><form action={toggleProject}><input type="hidden" name="id" value={project.id} /><input type="hidden" name="published" value={String(!project.published)} /><button type="submit">{project.published ? "Move to draft" : "Publish"}</button></form></article>)}</div>
      {!projects.length ? <div className="admin-empty">No database projects yet. The public design concepts remain available separately.</div> : null}
    </>
  );
}
