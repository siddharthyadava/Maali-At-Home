import Image from "next/image";
import { createProject, updateProjectFlag } from "@/app/admin/actions";
import { AdminMediaField } from "@/components/admin-media-field";
import { AdminSortableList } from "@/components/admin-sortable-list";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const label = (value: string) => value.toLowerCase().replaceAll("_", " ").replace(/\b\w/g, (character) => character.toUpperCase());

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }).catch(() => []);
  return (
    <>
      <div className="admin-heading"><div><span>Portfolio</span><h1>Projects</h1><p>Add approved work, control visibility and choose the homepage feature.</p></div></div>
      <section className="admin-panel"><h2>Add a project</h2><form className="admin-form" action={createProject}>
        <div className="form-grid">
          <div className="field"><label htmlFor="project-title">Project title</label><input id="project-title" name="title" required /></div>
          <div className="field"><label htmlFor="project-slug">URL slug</label><input id="project-slug" name="slug" placeholder="green-corner-gurugram" required /></div>
          <div className="field"><label htmlFor="project-location">Location</label><input id="project-location" name="location" /></div>
          <div className="field"><label htmlFor="project-service">Service type</label><input id="project-service" name="serviceType" required /></div>
          <div className="field field-full"><label htmlFor="project-summary">Short summary</label><textarea id="project-summary" name="summary" required /></div>
          <div className="field field-full"><label htmlFor="project-story">Project story</label><textarea id="project-story" name="story" /></div>
          <div className="field"><label htmlFor="project-status">Status</label><select id="project-status" name="status" defaultValue="COMPLETED"><option value="CONCEPT">Concept</option><option value="PLANNED">Planned</option><option value="IN_PROGRESS">In progress</option><option value="COMPLETED">Completed</option></select></div>
          <AdminMediaField id="project-image" name="heroImage" label="Hero photograph" accept="image/jpeg,image/png,image/webp,image/avif" kind="image" required helper="Preview appears here before saving. Maximum 8 MB." />
        </div>
        <div className="admin-checkboxes"><label><input type="checkbox" name="published" value="yes" /> Publish now</label><label><input type="checkbox" name="featured" value="yes" /> Feature on homepage</label></div>
        <button className="button button-dark" type="submit">Save project</button>
      </form></section>
      <AdminSortableList kind="project" initialItems={projects.map((project) => ({ id: project.id, title: project.title, meta: project.published ? "Published" : "Draft" }))} />
      <div className="admin-card-grid admin-content-grid">{projects.map((project) => <article key={project.id}>
        <div className="admin-card-media"><Image src={project.heroImage} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" /></div>
        <span>{project.published ? "Published" : "Draft"} · {label(project.status)}{project.featured ? " · Homepage" : ""}</span><h2>{project.title}</h2><p>{project.summary}</p>
        <div className="admin-inline-actions"><form action={updateProjectFlag}><input type="hidden" name="id" value={project.id} /><input type="hidden" name="flag" value="published" /><input type="hidden" name="value" value={String(!project.published)} /><button type="submit">{project.published ? "Move to draft" : "Publish"}</button></form><form action={updateProjectFlag}><input type="hidden" name="id" value={project.id} /><input type="hidden" name="flag" value="featured" /><input type="hidden" name="value" value={String(!project.featured)} /><button type="submit">{project.featured ? "Remove from home" : "Feature on home"}</button></form></div>
      </article>)}</div>
      {!projects.length ? <div className="admin-empty">No database projects yet. Add the first approved project above.</div> : null}
    </>
  );
}
