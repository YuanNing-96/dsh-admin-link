# Admin console link

One action row at the sidebar foot, above Settings.

## Usage

Click **Admin console** (管理后台) to open the DSH admin console of the site you are currently on, in the same tab. With `https://dsh.675599.xyz:50474/` open, the action goes to `https://dsh.675599.xyz:50474/admin`.

The row keeps its label while the sidebar is wide and collapses to its glyph in the narrow rail.

## Limits

- The target is always the current origin plus `/admin`; a DSH deployment served under a sub-path is not handled.
- Navigation replaces the current page, so the page you were on stays behind in browser history.
