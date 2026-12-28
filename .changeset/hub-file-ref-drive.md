---
"@quartal/plugin": patch
---

`HubFiles.refOf(entry)` includes the drive. Quartal Files gives an entry's `path` within its drive, so the reference pointed to a file that does not exist: `qrtl://~/raportit/2026.pdf` instead of `qrtl://~/data/raportit/2026.pdf`.
