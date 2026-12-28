# Helpers

This page documents the functions `timeAgo`, `errorMessage` and `isAbortError`, exported from the package root.

## timeAgo

```ts
function timeAgo(date: string): string
```

Formats a date as a relative time such as `3 days ago` or `in 2 hours`.

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `date` | `string` | Any string accepted by `new Date(...)`. |

Behaviour:

- Returns `''` when `date` is not a valid date.
- Uses `Intl.RelativeTimeFormat` with the browser's default locale and `numeric: 'auto'`, so output such as `yesterday` is possible.
- Picks the largest unit whose length is at most the absolute difference, and rounds the count. Units and lengths: year (31,536,000 s), month (2,592,000 s), week (604,800 s), day (86,400 s), hour (3,600 s), minute (60 s). Smaller differences use seconds.
- Future dates use phrases such as `in 2 hours`.

## errorMessage

```ts
function errorMessage(reason: unknown, fallback: string): string
```

Returns `reason.message` when `reason` is an `Error`, otherwise `fallback`. Used in `catch` blocks, where the caught value is `unknown`.

## isAbortError

```ts
function isAbortError(reason: unknown): boolean
```

Returns `true` when `reason` is a `DOMException` named `AbortError`, as thrown by an aborted `fetch`.
