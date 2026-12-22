/**
 * @brief Part of the automatic updates pipeline. This will read the new version argument
 * from the console argument and apply it to some configuration files. The workflow will then
 * commit those changes automatically.
 * 
 * @note This script is intended to be run in a GitHub Actions workflow, and not locally. It
 * make some modifications which are not intended for manual commiting.
 */

import * as fs from "fs";

/**
 * @brief Path to the Tauri configuration file.
 */
const TAURI_CONFIG_PATH = "torii-desktop/tauri.conf.json";

/**
 * @brief Path to the Welcome workspace Changelog.
 */
const TORII_CHANGELOG_PATH = "torii-workspaces/welcome/Changelog.md";

/**
 * @brief Appends the information as specified by the Tauri Updater plugin to the Tauri
 * configuration file.
 * 
 * @see 
 */
function bumpVersionArgument() {
    const args = process.argv.slice(2);
    let NEXT_VERSION: string = args[0];

    // Trim leading `v`
    if (NEXT_VERSION.startsWith('v')) {
        NEXT_VERSION = NEXT_VERSION.substring(1);
        console.log(`Trimmed input to:`, NEXT_VERSION);
    }

    // Update the new file version in TAURI_CONFIG_PATH:
    const tauriConfigText: string = fs.readFileSync(TAURI_CONFIG_PATH, "utf-8");
    const tauriConfig = JSON.parse(tauriConfigText);
    const PREVIOUS_VERSION = tauriConfig.version;
    const newTauriConfig = tauriConfigText.replace(/"version": ".*",/, `"version": "${NEXT_VERSION}",`);
    fs.writeFileSync(TAURI_CONFIG_PATH, newTauriConfig)

    // Add the new file version in TORII_CHANGELOG_PATH:
    const toriiChangelogText: string = fs.readFileSync(TORII_CHANGELOG_PATH, "utf-8");
    const newToriiChangelog = toriiChangelogText.replace('---', `---

### [v${NEXT_VERSION}](https://github.com/Anatoly03/Torii/releases/tag/app-v${NEXT_VERSION})

- TBA

---`);
    fs.writeFileSync(TORII_CHANGELOG_PATH, newToriiChangelog);

    console.log(`Bumped version from ${PREVIOUS_VERSION} to ${NEXT_VERSION}`);
}

// Bump the version.
bumpVersionArgument();