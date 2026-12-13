# Security policy

Version 0.3.x is the current development line. Security fixes target the latest release. Response times are not guaranteed.

Do not put private records, backup files, exploit details or secrets in public issues. Use GitHub’s private vulnerability reporting if enabled. If it is unavailable, ask for a private reporting channel without disclosing sensitive details.

Acadora stores records in browser IndexedDB and timer metadata in localStorage. It is not an encrypted vault or medical-record system. Backups are unencrypted. Origin security, dependency integrity, and device access matter. Restore validates a strict schema and relationships before an atomic replacement. Markdown renders through React without raw HTML support. CSV exports neutralize leading formula characters. Server hosting should use HTTPS and appropriate security headers.
