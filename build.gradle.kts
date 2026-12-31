import org.jetbrains.kotlin.gradle.dsl.JsModuleKind
import org.jetbrains.kotlin.gradle.dsl.JsSourceMapEmbedMode
import org.jetbrains.kotlin.gradle.plugin.mpp.KotlinNativeTarget
import org.jetbrains.kotlin.konan.target.HostManager

plugins {
    kotlin("multiplatform") version "2.3.0"
    kotlin("plugin.serialization") version "2.3.0"
    id("com.dorongold.task-tree") version "4.0.1"
    id("build-logic")
    `maven-publish`
    signing
    id("io.github.gradle-nexus.publish-plugin") version "2.0.0"
}

project.group = "io.github.mirrgieriana"
project.version = System.getenv("APP_VERSION") ?: "0.0.0-SNAPSHOT"

kotlin {

    compilerOptions {
        freeCompilerArgs.addAll(
            listOf(
                "-Xmulti-dollar-interpolation",
                "-Xcontext-parameters",
                "-Xwhen-guards",
            )
        )
    }

    jvmToolchain(21)

    jvm()
    js {
        nodejs {
            testTask {
                useMocha {
                    timeout = "10s"
                }
            }
        }
        binaries.library()
        outputModuleName = "xarpite-core"
        compilerOptions {
            moduleKind = JsModuleKind.MODULE_ES
            sourceMapEmbedSources = JsSourceMapEmbedMode.SOURCE_MAP_SOURCE_CONTENT_ALWAYS
        }
    }
    linuxX64 {
        binaries {
            executable("xarpite")
            if (HostManager.hostIsMingw) {
                all {
                    // 静的ライブラリより前にグループ開始を置き、再検索によりOpenSSLの後方参照が未解決になるのを防ぐ
                    freeCompilerArgs += "-Xoverride-konan-properties=linkerHostSpecificFlags.mingw_x64-linux_x64=--start-group"
                    linkerOpts("--end-group")
                }
            }
        }
    }
    // mingwX64だけ同じテストが成功したり失敗したりする怪現象のため廃止
    //mingwX64 {
    //    binaries {
    //        executable("xarpite")
    //    }
    //}

    sourceSets {
        commonMain {
            dependencies {
                implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.10.2")
                api("org.jetbrains.kotlinx:kotlinx-datetime:0.7.1")
                implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.9.0")
                implementation("com.squareup.okio:okio:3.16.0")
                implementation("com.ionspin.kotlin:bignum:0.3.10")
                implementation("it.krzeminski:snakeyaml-engine-kmp:4.0.1")
                implementation("mirrg.kotlin:mirrg.kotlin.helium-kotlin-2-2:4.4.0")
                implementation("io.github.mirrgieriana:xarpeg:6.2.0")
                implementation("io.ktor:ktor-client-core:3.4.0")
            }
        }
        jvmMain {
            dependencies {
                implementation("io.ktor:ktor-client-cio:3.4.0")
            }
        }
        jsMain {
            dependencies {
                implementation("io.ktor:ktor-client-js:3.4.0")
            }
        }
        linuxX64Main {
            dependencies {
                implementation("io.ktor:ktor-client-curl:3.4.0")
            }
        }
        commonTest {
            dependencies {
                implementation(kotlin("test"))
                implementation("org.jetbrains.kotlinx:kotlinx-coroutines-test:1.10.2")
            }
        }
        jsTest {
            dependencies {
                implementation("com.squareup.okio:okio-nodefilesystem:3.16.0")
            }
        }
        jvmTest {
            dependencies {
                implementation("io.ktor:ktor-server-core:3.0.3")
                implementation("io.ktor:ktor-server-cio:3.0.3")
                implementation("io.ktor:ktor-server-test-host:3.0.3")
            }
        }
    }

}

val releaseExecutable = kotlin.targets
    .getByName<KotlinNativeTarget>("linuxX64")
    .binaries
    .getExecutable("xarpite", "RELEASE")


// Executable Jar

tasks.named<Jar>("jvmJar") {
    archiveFileName = "xarpite-jvm.jar"
    manifest {
        attributes["Main-Class"] = "JvmMainKt"
    }
    duplicatesStrategy = DuplicatesStrategy.EXCLUDE
    from({
        configurations["jvmRuntimeClasspath"].filter { it.name.endsWith(".jar") }.map { zipTree(it) }
    })
}


// Release

val bundlePages = tasks.register<Sync>("bundlePages") {
    group = "build"
    into(project.layout.buildDirectory.dir("bundlePages"))
    from("pages")
    from("LICENSE")
    from(project(":playground").tasks.named("bundleRelease")) { into("playground") }
}
tasks.named("build").configure { dependsOn(bundlePages) }

val bundleXarpiteBinAll = tasks.register<Sync>("bundleXarpiteBinAll") {
    group = "build"
    into(project.layout.buildDirectory.dir("bundleXarpiteBinAll"))
    from("release")
    from("LICENSE")
    from("pages/docs/en") { into("docs") }
    from(releaseExecutable.linkTaskProvider) {
        into("bin/native")
        rename("xarpite.kexe", "xarpite")
    }
    from(tasks.named("jvmJar")) { into("bin/jvm") }
    from(project(":node").tasks.named("jsNodeProductionLibraryDistribution")) { into("bin/node") }
    doLast {
        val versionFile = destinationDir.resolve("version")
        versionFile.writeText(project.version.toString() + "\n")
        val classifierFile = destinationDir.resolve("classifier")
        classifierFile.writeText("all\n")
        val defaultEngineFile = destinationDir.resolve("default_engine")
        defaultEngineFile.writeText("native\n")
    }
}
tasks.named("build").configure { dependsOn(bundleXarpiteBinAll) }

val bundleXarpiteBinLinuxX64 = tasks.register<Sync>("bundleXarpiteBinLinuxX64") {
    group = "build"
    into(project.layout.buildDirectory.dir("bundleXarpiteBinLinuxX64"))
    from("release")
    from("LICENSE")
    from(releaseExecutable.linkTaskProvider) {
        into("bin/native")
        rename("xarpite.kexe", "xarpite")
    }
    doLast {
        val versionFile = destinationDir.resolve("version")
        versionFile.writeText(project.version.toString() + "\n")
        val classifierFile = destinationDir.resolve("classifier")
        classifierFile.writeText("linux-x86_64\n")
        val defaultEngineFile = destinationDir.resolve("default_engine")
        defaultEngineFile.writeText("native\n")
    }
}
tasks.named("build").configure { dependsOn(bundleXarpiteBinLinuxX64) }

val createXarpiteBinAllTarGz = tasks.register<Tar>("createXarpiteBinAllTarGz") {
    group = "build"
    archiveBaseName = "xarpite-bin"
    archiveClassifier = "all"
    archiveExtension = "tar.gz"
    compression = Compression.GZIP
    from(bundleXarpiteBinAll)
    destinationDirectory = project.layout.buildDirectory.dir("xarpiteBinAllTarGz")
    useFileSystemPermissions()
}

val createXarpiteBinLinuxX64TarGz = tasks.register<Tar>("createXarpiteBinLinuxX64TarGz") {
    group = "build"
    archiveBaseName = "xarpite-bin"
    archiveClassifier = "linux-x86_64"
    archiveExtension = "tar.gz"
    compression = Compression.GZIP
    from(bundleXarpiteBinLinuxX64)
    destinationDirectory = project.layout.buildDirectory.dir("xarpiteBinLinuxX64TarGz")
    useFileSystemPermissions()
}

publishing {
    publications {
        create<MavenPublication>("xarpiteBin") {
            artifactId = "xarpite-bin"
            artifact(createXarpiteBinAllTarGz) {
                classifier = "all"
                extension = "tar.gz"
            }
            artifact(createXarpiteBinLinuxX64TarGz) {
                classifier = "linux-x86_64"
                extension = "tar.gz"
            }
            pom {
                name = "xarpite-bin"
                description = "Xarpite (xa) - An interpreted language for one-liners"
                url = "https://mirrgieriana.github.io/xarpite/"
                licenses {
                    license {
                        name = "MIT License"
                        url = "http://www.opensource.org/licenses/mit-license.php"
                    }
                }
                developers {
                    developer {
                        id = "MirrgieRiana"
                        name = "MirrgieRiana"
                        url = "https://github.com/MirrgieRiana"
                    }
                }
                scm {
                    connection = "scm:git:https://github.com/MirrgieRiana/xarpite.git"
                    developerConnection = "scm:git:ssh://github.com:MirrgieRiana/xarpite.git"
                    url = "https://github.com/MirrgieRiana/xarpite"
                }
            }
        }
    }
    repositories {
        maven {
            name = "BuildLocal"
            url = uri(project.layout.buildDirectory.dir("maven"))
        }
    }
}

signing {
    isRequired = true

    val signingKey = providers.gradleProperty("signingKey").orNull
    val signingPassword = providers.gradleProperty("signingPassword").orNull
    useInMemoryPgpKeys(signingKey, signingPassword)

    sign(publishing.publications["xarpiteBin"])
}

nexusPublishing {
    repositories {
        sonatype {
            nexusUrl.set(uri("https://ossrh-staging-api.central.sonatype.com/service/local/"))
            snapshotRepositoryUrl.set(uri("https://central.sonatype.com/repository/maven-snapshots/"))
        }
    }
}


// Doc Shell Tests

val generateDocShellTests = tasks.register("generateDocShellTests") {
    val docsDir = file("pages/docs/ja")
    val englishJump = file("pages/docs/en/jump.md")
    val outFile = project.layout.buildDirectory.file("docShellTests/ja.sh")

    inputs.dir(docsDir)
    inputs.file(englishJump)
    outputs.file(outFile)

    doLast {
        outFile.get().asFile.parentFile.mkdirs()
        val lines = mutableListOf<String>()
        val docFiles = docsDir.walkTopDown().filter { it.extension == "md" }.toList()
        docFiles.forEachIndexed { index, file ->
            val docShellParser = DocShellParser(file.toRelativeString(projectDir).replace('\\', '/'), file.readLines(), lines::add)
            if (file == docsDir.resolve("jump.md")) {
                fun DocShellParser.prefixLabelExamples() = examples.filter { example ->
                    example.command.any { "@@" in it }
                }
                val ja = docShellParser.prefixLabelExamples()
                val en = DocShellParser(englishJump.path, englishJump.readLines()) {}.prefixLabelExamples()
                check(ja.isNotEmpty() && ja.size == en.size) {
                    "Expected matching prefix label examples in jump.md (ja: ${ja.size}, en: ${en.size})"
                }
                ja.zip(en).forEach { (original, translation) ->
                    check(original.command == translation.command && original.expected == translation.expected) {
                        "Prefix label examples differ at ja/jump.md:${original.lineNumber} and en/jump.md:${translation.lineNumber}"
                    }
                }
            }
            if (index == 0) docShellParser.writeTestScriptHeader()
            docShellParser.writeTestScript()
            if (index == docFiles.size - 1) docShellParser.writeTestScriptFooter()
        }
        outFile.get().asFile.writeText(lines.joinToString("") { "$it\n" })
        outFile.get().asFile.setExecutable(true)
    }
}

val runDocShellTests = tasks.register<Exec>("runDocShellTests") {
    group = "verification"
    dependsOn(generateDocShellTests, bundleXarpiteBinAll)
    environment("XARPITE_TEST", "1")
    workingDir = project.layout.buildDirectory.file("docShellTests").get().asFile
    commandLine(
        "bash",
        "ja.sh",
        bundleXarpiteBinAll.get().destinationDir.relativeTo(workingDir).invariantSeparatorsPath,
    )
}
tasks.named("check").configure { dependsOn(runDocShellTests) }

val runReleaseTests = tasks.register<Exec>("runReleaseTests") {
    group = "verification"
    dependsOn(bundleXarpiteBinAll)
    workingDir = project.layout.projectDirectory.dir("scripts").asFile
    doFirst {
        commandLine(
            "bash",
            "run-release-tests.sh",
            bundleXarpiteBinAll.get().destinationDir.relativeTo(workingDir).invariantSeparatorsPath,
        )
    }
}
tasks.named("check").configure { dependsOn(runReleaseTests) }


// Utilities

allprojects {
    tasks.register("downloadDependencies") {
        doLast {
            configurations.filter { it.isCanBeResolved }.forEach { it.resolve() }
        }
    }
}
