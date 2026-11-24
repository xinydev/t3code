# Conversation context when switching providers

When you switch providers and send a message in the same thread, T3 Code transfers a
selection of earlier messages and activity that fits the target model's context.
If the target resumes an existing session, T3 Code supplies the history since it last ran.
If the old session cannot resume during a switch, the new session can also receive earlier
turns from the same thread.

This build keeps the native conversation when the provider can resume or fork it.
For fresh sessions opened by a side chat, same-provider recovery, or a fork, T3 Code sends
your current request and the context and attachments you added in the composer. Conversation
merge-back is disabled.

This build also skips prompts generated from background notifications, interrupted turns,
and usage-limit resets. You can send a new message or use a provider's native resume.
Provider-generated Git text, review guides, and automatic MCP integration are disabled.
Use the provider's native commands to invoke skills. Snapshot attachments reach the provider
as images without the window title or accessibility data.
