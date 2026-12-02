---
'@autoguru/overdrive': minor
---

Add a `lang` prop to StandardModal, TabList, SimplePagination and Pagination so
the English labels they own can be translated: the modal's close button, the tab
list's scroll buttons, and the pagination root and arrow button labels. Every
default is unchanged.

AutoSuggest's `lang` now also takes an object of labels, `clear` and `close`,
for its clear and full-screen close buttons. A string is still forwarded to the
input as the native `lang` attribute. The prop's type widens from `string` to
`string` or that object, so a wrapper that reads `lang` from AutoSuggest's props
and hands it to something that wants a string needs to narrow it first.
