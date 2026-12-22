import Link from 'next/link';
import { type CatalogSearch, buildCatalogHref } from './catalogSearch';

interface CatalogPaginationProps {
  search: CatalogSearch;
  totalPages: number;
}

interface PageLinkProps {
  page: number | undefined;
  search: CatalogSearch;
  rel: 'prev' | 'next';
  children: string;
}

function PageLink({ page, search, rel, children }: PageLinkProps) {
  if (page === undefined) {
    return (
      <span aria-disabled="true" className="link-label">
        {children}
      </span>
    );
  }
  return (
    <Link
      href={buildCatalogHref({ ...search, page })}
      rel={rel}
      className="link-label"
    >
      {children}
    </Link>
  );
}

export default function CatalogPagination({
  search,
  totalPages,
}: CatalogPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }
  const { page } = search;
  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex items-center justify-between"
    >
      <PageLink
        page={page > 1 ? page - 1 : undefined}
        search={search}
        rel="prev"
      >
        Previous
      </PageLink>
      <p className="label-base">
        Page {page} of {totalPages}
      </p>
      <PageLink
        page={page < totalPages ? page + 1 : undefined}
        search={search}
        rel="next"
      >
        Next
      </PageLink>
    </nav>
  );
}
