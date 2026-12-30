---
"@quartal/plugin": minor
---

`hub.files` of the experimental Quartal Hub context follows Quartal Files, where a company has one tree of files and no drives.

- `path` and `parent` of a `HubFileEntry` are full paths (`/data/raportit/2026.md`), which is what every method takes. `drive` is removed from `HubFileEntry` and `HubFileChange`; `HubFileSnapshot` has `path`.
- `listDrives()`, `createDrive()` and `HubDrive` are removed: use `list("/")` and `mkdir("/name")`. A new company has no folders, not even `/data`; a write creates the folders it needs.
- `glob()` and `grep()` take the folder in `cwd`, `search()` and `listChanges()` in `path` (instead of `drive` and `pathPrefix`), and `getSnapshot(path)` as its first parameter.
- `setReadonly(path, readonly)` makes a file, or a folder and everything in it, read-only or writable again.
