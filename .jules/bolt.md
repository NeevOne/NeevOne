## 2024-08-05 - Prisma on PostgreSQL Foreign Key Indexing
**Learning:** Prisma does not automatically create database indexes on foreign keys (unlike some other ORMs or database setups). When filtering or fetching related records (like getting all properties for a user), this leads to O(N) full table scans if the foreign key column is unindexed.
**Action:** Always add `@@index([foreignKeyId])` in `schema.prisma` for any relations that will be queried heavily or part of cascade operations to ensure O(log N) lookups.
## 2024-11-23 - Moved static arrays outside React components
**Learning:** For Next.js Server Components, moving arrays out of the component scope helps enforce good React habits even though the performance impact is microscopic due to server-side rendering once per request/build. Also, Next.js requires strict escaping of quotes (e.g. `&apos;`) in JSX text.
**Action:** Always move static data outside the component scope for consistency, and watch out for unescaped characters in JSX text that can break Next.js builds.
