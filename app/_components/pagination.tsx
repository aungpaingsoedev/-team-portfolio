import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationLink,
  PaginationEllipsis,
} from "@/components/ui/pagination";

export default function ArticlesPagination({ pagination, onPageChange }: any) {
  const { current_page, last_page, links } = pagination;

  const pageNumbers = links
    .filter((link: any) => link.label.match(/^\d+$/)) // get only number links
    .map((link: any) => ({
      label: link.label,
      url: link.url,
      active: link.active,
    }));

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={() => {
              if (pagination.prev_page_url) {
                onPageChange(current_page - 1);
              }
            }}
            className={
              !pagination.prev_page_url ? "opacity-50 cursor-not-allowed" : ""
            }
          />
        </PaginationItem>

        {pageNumbers.map((page: any) => (
          <PaginationItem key={page.label}>
            <PaginationLink
              href="#"
              isActive={page.active}
              onClick={() => onPageChange(Number(page.label))}
            >
              {page.label}
            </PaginationLink>
          </PaginationItem>
        ))}

        {current_page < last_page - 1 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={() => {
              if (pagination.next_page_url) {
                onPageChange(current_page + 1);
              }
            }}
            className={
              !pagination.next_page_url ? "opacity-50 cursor-not-allowed" : ""
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
