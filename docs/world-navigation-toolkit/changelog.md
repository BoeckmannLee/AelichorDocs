---
title: Changelog
---

# Changelog

## 1.0.0

The release source records the following submission-preparation changes:

- Carried forward multiplayer movement, station-travel, and enemy-patrol replication fixes from the companion demo's plugin copy.
- Retained remote-player markers, compact compass distances, clipping fixes, and responsive compass/minimap spacing.
- Added explicit editor categories and direct C++ includes for strict engine-plugin compilation without unity/PCH.
- Updated the Niagara vector parameter call to the `FName` API.
- Made saved profile discovery deterministic during cooking and marked demo labels culture invariant.
- Fixed minimap creation when no project capture default is set; component capture-class overrides take precedence.
- Corrected normal/danger tag selection for viewport-center ping requests.
- Selected the simple compass as the native showcase HUD default.
- Excluded Synty content, ornate promotional UI wrappers, and authoring-project assets; the simple compass uses an engine-provided font.
- Declared engine dependencies for isolated showcase use and supplied installation/integration/showcase/FAQ/asset documentation.
- Set creator metadata to Aelichor and scoped the validated target to Win64.

### Content revision 2

Included the updated generic `AC_MapSystem` and capture examples, rebound authoring-project UI references to the included simple widgets, and retained submission C++ fixes and promotional-art exclusions.

### Archive revision 3

Rebuilt the archive from unchanged content revision 2. Reused passing validation after source/content hash verification, then CRC-tested, extracted, and compared the archive file by file. Product version remains **1.0.0**.

### Archive revision 4 · December 2, 2026

Standardized publisher copyright headers across the source, retained Epic notices on template-derived files, and documented all nine enabled engine-plugin dependencies by exact identifier. Gameplay code, assets, configuration, and the descriptor were unchanged.

### Archive revision 5 · December 2, 2026

Set the first line of all 63 `.h` / `.cpp` files to `// Copyright Aelichor All Rights Reserved.`. Other source bytes and existing Epic notices were preserved. No new Unreal compilation or gameplay validation was performed for this comment change; product version remains **1.0.0**.

The original `CHANGELOG.txt` is retained in the [offline documentation ZIP](downloads.md). See [release verification](release-verification.md) for evidence scope.
