import { ItemType } from "@/lib/types";

function getDomain(url?: string | null) {
  try {
    if (!url) return "";
    const u = new URL(url);
    return u.hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function ItemCard({
  item,
  className = "",
}: {
  item: ItemType;
  className?: string;
}) {
  const domain = getDomain(item.url);
  return (
    <article
      className={`${className} flex flex-col rounded-lg border bg-white py-1 px-4 mx-2 shadow-sm transition hover:shadow-md justify-center`}
    >
      <div className="flex justify-between gap-2">
        <div className="flex flex-col flex-1">
          <div className="flex items-center gap-1">
            <span className="truncate text-md font-semibold">
              {item.title.slice(0, 10)}
            </span>

            {domain && (
              <span className="ml-auto shrink-0 rounded bg-gray-100 px-2 py-0.5 text-[10px] text-gray-600">
                {domain}
              </span>
            )}
          </div>

          {item.description && (
            <p className="mt-1 line-clamp-2 text-xs text-gray-600">
              {item.description}
            </p>
          )}
        </div>

        <div className="flex flex-col text-right text-xs text-gray-500 justify-between ">
          <span>abc, def</span>
          <span>
            {item.createdAt.toLocaleDateString("en-US", {
              weekday: "short",
              year: "2-digit",
              month: "2-digit",
              day: "2-digit",
            })}
          </span>
        </div>
      </div>
    </article>
  );
}

export default ItemCard;
