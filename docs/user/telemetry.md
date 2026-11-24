# Diagnostics and product usage data

This build removes product analytics, trace collection and export, crash reports,
agent feedback uploads, resource sampling, and provider protocol logs from the
running app. It also skips background client activity reports, browser profile
broadcasts, provider usage history scans, and remote repository identity probes.
Automatic repository refreshes and optional provider account, usage, and update
requests are disabled. Previews use configured local URLs. Terminal and preview
services skip host process discovery. Crash recovery skips orphan-process scans
for OpenCode servers and relay clients.

Pairing keeps client labels and the information needed to manage access. The
environment descriptor uses a generic label unless you set `T3CODE_ENVIRONMENT_LABEL`.
Remote media in chat and pull requests requires opening the attachment.

Projects, conversations, and attachments still use the app's local storage.
An agent or external integration you choose to use handles its own data and
network requests.
