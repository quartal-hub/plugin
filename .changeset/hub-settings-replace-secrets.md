---
"@quartal/plugin": minor
---

The experimental Quartal Hub context no longer has `secrets` (`HubSecrets`, `HubSecret`, `HubSecretInfo` are removed). A plugin declares its settings and secrets in `com.quartal.hub/configuration.json` and reads their values with `getHubConfig()` of `@quartal/hub-plugin`; the Advisory sets them in Quartal Hub on the Advisory, a company or a channel. See the Quartal Hub context reference.
