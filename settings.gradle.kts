// Root Gradle build of the Banking repository.
// Each concern is a module; add new ones with include(...).
rootProject.name = "banking"

pluginManagement {
    repositories {
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositories {
        mavenCentral()
    }
}

// Architecture model (LikeC4 C4 diagrams, ADRs) and its tooling
include(":architecture")
