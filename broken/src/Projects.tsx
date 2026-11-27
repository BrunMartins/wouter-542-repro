import { useParams } from "wouter";

export default function Projects() {
  const { projectID } = useParams<{ projectID: string }>();

  return <div>Projects ID: {projectID}</div>;
}
