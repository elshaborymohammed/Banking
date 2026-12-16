// :architecture module: the LikeC4 C4 model of the Banking Platform and its tooling.
// The node-gradle plugin downloads a pinned Node.js (see gradle/libs.versions.toml), so the
// build needs only a JDK. LikeC4 itself is pinned in this module's package.json.
//
//   ./gradlew :architecture:likec4Validate   check the model (also on ./gradlew check)
//   ./gradlew :architecture:likec4Start      live preview on http://localhost:5173 (Ctrl+C to stop)
//   ./gradlew :architecture:likec4Build      static diagram site in architecture/build/likec4-site (also on assemble)
//   ./gradlew :architecture:likec4Format     format all .c4 files in place
//   ./gradlew :architecture:likec4Catalog    regenerate doc/CATALOG.md (element and relationship tables)
//   ./gradlew :architecture:likec4Doc        refresh the Mermaid diagrams embedded in doc/C4.md
//
// From the root, the short form (./gradlew likec4Validate) works too.

import com.github.gradle.node.npm.task.NpxTask
import com.github.gradle.node.task.NodeTask

plugins {
    base
    alias(libs.plugins.node.gradle)
}

description = "Banking Platform architecture model (LikeC4 / C4) and ADRs"

node {
    download = true
    version = libs.versions.nodejs.get()
    // One shared Node.js download for every module that uses it
    workDir = rootProject.layout.projectDirectory.dir(".gradle/nodejs")
    npmWorkDir = rootProject.layout.projectDirectory.dir(".gradle/npm")
}

// LikeC4 workspace = this module's directory
val workspace = "."
val modelSources = fileTree(layout.projectDirectory) {
    include("**/*.c4")
    exclude("node_modules/**", "build/**", ".gradle/**")
}

val likec4Validate = tasks.register<NpxTask>("likec4Validate") {
    group = "likec4"
    description = "Validates the LikeC4 model: syntax, references and layout drift."
    dependsOn(tasks.npmInstall)
    command = "likec4"
    args = listOf("validate", workspace)
    inputs.files(modelSources).withPathSensitivity(PathSensitivity.RELATIVE)
    val marker = layout.buildDirectory.file("likec4/validate.ok")
    outputs.file(marker)
    doLast { marker.get().asFile.writeText("valid\n") }
}

tasks.register<NpxTask>("likec4Format") {
    group = "likec4"
    description = "Formats all LikeC4 (.c4) files in place."
    dependsOn(tasks.npmInstall)
    command = "likec4"
    args = listOf("format", workspace)
}

tasks.register<NpxTask>("likec4Start") {
    group = "likec4"
    description = "Starts the LikeC4 live preview server (http://localhost:5173). Stop with Ctrl+C."
    dependsOn(tasks.npmInstall)
    command = "likec4"
    args = listOf("start", workspace)
}

val likec4Build = tasks.register<NpxTask>("likec4Build") {
    group = "likec4"
    description = "Builds a static website with all diagrams into build/likec4-site."
    dependsOn(tasks.npmInstall, likec4Validate)
    command = "likec4"
    val site = layout.buildDirectory.dir("likec4-site")
    args = site.map { listOf("build", "--output", it.asFile.absolutePath, workspace) }
    inputs.files(modelSources).withPathSensitivity(PathSensitivity.RELATIVE)
    outputs.dir(site)
}

val likec4ExportJson = tasks.register<NpxTask>("likec4ExportJson") {
    group = "likec4"
    description = "Exports the computed LikeC4 model to build/likec4/model.json."
    dependsOn(tasks.npmInstall, likec4Validate)
    command = "likec4"
    val json = layout.buildDirectory.file("likec4/model.json")
    args = json.map { listOf("export", "json", "--outfile", it.asFile.absolutePath, workspace) }
    inputs.files(modelSources).withPathSensitivity(PathSensitivity.RELATIVE)
    outputs.file(json)
}

tasks.register<NodeTask>("likec4Catalog") {
    group = "likec4"
    description = "Generates CATALOG.md: tables of views, elements and relationships."
    dependsOn(likec4ExportJson)
    val json = layout.buildDirectory.file("likec4/model.json")
    val catalog = layout.projectDirectory.file("doc/CATALOG.md")
    script = layout.projectDirectory.file("tools/catalog.mjs")
    args = listOf(json.get().asFile.absolutePath, catalog.asFile.absolutePath)
    inputs.file(json)
    inputs.file(script)
    outputs.file(catalog)
}

val likec4Mermaid = tasks.register<NpxTask>("likec4Mermaid") {
    group = "likec4"
    description = "Generates Mermaid (.mmd) files for every view into build/likec4/mermaid."
    dependsOn(tasks.npmInstall, likec4Validate)
    command = "likec4"
    val out = layout.buildDirectory.dir("likec4/mermaid")
    args = out.map { listOf("gen", "mermaid", "--outdir", it.asFile.absolutePath, workspace) }
    inputs.files(modelSources).withPathSensitivity(PathSensitivity.RELATIVE)
    outputs.dir(out)
    doFirst { out.get().asFile.deleteRecursively() }
}

tasks.register<NodeTask>("likec4Doc") {
    group = "likec4"
    description = "Refreshes the diagrams embedded in C4.md (between <!-- likec4:view id --> markers)."
    dependsOn(likec4ExportJson, likec4Mermaid)
    val json = layout.buildDirectory.file("likec4/model.json")
    val mermaid = layout.buildDirectory.dir("likec4/mermaid")
    val doc = layout.projectDirectory.file("doc/C4.md")
    script = layout.projectDirectory.file("tools/c4doc.mjs")
    args = listOf(json.get().asFile.absolutePath, mermaid.get().asFile.absolutePath, doc.asFile.absolutePath)
    inputs.file(json)
    inputs.dir(mermaid)
    inputs.file(script)
    outputs.file(doc)
}

tasks.check { dependsOn(likec4Validate) }
tasks.assemble { dependsOn(likec4Build) }
