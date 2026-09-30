import { Home } from "@/components/home";
import { PersonSchema } from "@/components/person-schema";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("en");
export default function Page() {
  return (
    <>
      <PersonSchema />
      <Home locale="en" />
    </>
  );
}
