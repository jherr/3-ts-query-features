import { createServerFileRoute } from "@tanstack/react-start/server";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const ServerRoute = createServerFileRoute("/api/streamed-query").methods(
  {
    GET: () => {
      return new Response(
        new ReadableStream({
          async start(controller) {
            controller.enqueue("Setting up polarity confabulator...");
            await sleep(1000);
            controller.enqueue("Binding to flux capacitor...");
            await sleep(1000);
            controller.enqueue("Mirroring deflector array...");
            await sleep(1000);
            controller.enqueue("Emmitting tachyon pulse...");
            await sleep(1000);
            controller.enqueue("Universe stabilized!");
            controller.close();
          },
        })
      );
    },
  }
);
