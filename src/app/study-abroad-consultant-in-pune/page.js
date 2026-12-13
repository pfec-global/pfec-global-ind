import { branches } from "@/data/branches";
import BranchPage from "@/components/branch/BranchPage";

const branch = branches.pune;

export const metadata = branch.metadata;

// Pune branch landing page - same sections as every branch page, with the Pune details of src/data/branches.js
export default function StudyAbroadConsultantPunePage() {
  return <BranchPage branch={branch} />;
}
