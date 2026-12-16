// Root project: aggregates the modules listed in settings.gradle.kts.
// Plugins are declared here once (apply false) so every module resolves the same version.
plugins {
    base
    alias(libs.plugins.node.gradle) apply false
}
