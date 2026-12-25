import { component$, Slot } from "@qwik.dev/core";
import { Footer, Header, SearchDialog } from "~/components";

export default component$(() => (
  <>
    <Header />
    <main id="main" tabIndex={-1} class="outline-none">
      <Slot />
    </main>
    <Footer />
    <SearchDialog />
  </>
));
