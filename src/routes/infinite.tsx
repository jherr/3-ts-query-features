import { useEffect } from "react";
import { useIntersectionObserver } from "usehooks-ts";
import { createFileRoute } from "@tanstack/react-router";
import { useInfiniteQuery } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";

export const Route = createFileRoute("/infinite")({
  component: RouteComponent,
});

const DOGS_PER_PAGE = 10;

const getDogs = createServerFn({
  method: "GET",
})
  .validator(({ pageParam }: { pageParam: number }) => pageParam)
  .handler(async (ctx: { data: number }) => {
    return {
      nextCursor: ctx.data + DOGS_PER_PAGE,
      data: new Array(DOGS_PER_PAGE).fill(0).map((_, i) => ({
        id: ctx.data + i + 1,
        name: `Dog ${ctx.data + i + 1}`,
        image: `https://placedog.net/800?id=${ctx.data + i + 1}`,
      })),
    };
  });

function RouteComponent() {
  const {
    data,
    error,
    fetchNextPage,
    isFetchingNextPage,
    status,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["dogs"],
    queryFn: async ({ pageParam }) => await getDogs({ data: { pageParam } }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });

  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.5,
  });

  const flattenedData = data?.pages.flatMap((page) => page.data) || [];

  useEffect(() => {
    if (isIntersecting) {
      fetchNextPage();
    }
  }, [isIntersecting, fetchNextPage]);

  return status === "pending" ? (
    <p>Loading...</p>
  ) : status === "error" ? (
    <p>Error: {error.message}</p>
  ) : (
    <div className="bg-black min-h-screen">
      <div className="flex flex-wrap">
        {flattenedData.map((dog) => (
          <div key={dog.id} className="max-w-1/2 p-2">
            <img src={dog.image} className="w-full min-h-30" />
          </div>
        ))}
      </div>
      <div ref={ref}>
        {isIntersecting ? "Intersecting" : "Not intersecting"}
      </div>
    </div>
  );
}
