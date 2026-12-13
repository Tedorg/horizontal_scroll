import { permanentRedirect } from "next/navigation";

// The journal is the home page.
export default function Home() {
  permanentRedirect("/journal");
}
