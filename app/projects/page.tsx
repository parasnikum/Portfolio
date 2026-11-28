import { redirect } from "next/navigation";

// /projects listing → homepage projects section
// Individual project details are still at /projects/[slug]
export default function ProjectsPage() {
  redirect("/");
}
