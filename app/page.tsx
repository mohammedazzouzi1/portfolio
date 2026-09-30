import { Home } from "@/components/home";
import { PersonSchema } from "@/components/person-schema";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("fr");
export default function Page() {
  return (
    <>
      <PersonSchema />
      <Home locale="fr" />
    </>
  );
}
