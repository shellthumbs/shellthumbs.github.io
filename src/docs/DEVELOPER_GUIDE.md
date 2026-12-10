# Building ShellThumbs from Source

## 1. Prerequisites

Ensure your development environment has the following tools installed:

- **Windows 10 / 11 (x64)**
- **Visual Studio 2022 or 2026** with the **Desktop development with C++** workload
- **Windows 11 SDK** (`10.0.26100.0` or newer)
- **MSVC Build Tools** (`v145` / Latest, x64)
- **CMake** (for building `third_party/libwinui`)
- **Git**

---

## 2. Clone the Git Repository

ShellThumbs uses `third_party/libwinui` as a Git submodule. Clone with `--recursive`:

```bash
git clone --recursive https://github.com/jishnu-kv/ShellThumbs.git
cd ShellThumbs
```

---

## 3. Build & Run

Build both `ShellThumbs.dll` and `release\ShellThumbs.exe` using `build.ps1`:

```powershell
.\build.ps1 -Target github
```

To purge the Windows thumbnail/icon cache and restart Explorer automatically after building:

```powershell
.\build.ps1 -Target github -PurgeAndRestart
```

You can also open `ShellThumbs.sln` in Visual Studio 2022/2026 to build and debug `ShellThumbs.dll` (`Release | x64` or `Debug | x64`).

---

## 4. Run Automated Tests

Verify thumbnail generation, preview pane rendering, and helper unit tests:

```bat
tests\run_tests.bat
```

To test specific extensions only:

```bat
tests\run_tests.bat .svg .fbx .pdf
```

---

## 5. Adding a New Format

1. **Define CLSIDs** in `src/common/Guids.h` (`CLSID_<Format>ThumbnailProvider` and `CLSID_<Format>PreviewHandler`).
2. **Implement Decoder & Renderer** in `src/formats/<format>/` (`Render<Format>ToBitmap` and `Render<Format>ToWindow`).
3. **Register in `FormatRegistry`** (`src/common/FormatRegistry.cpp`) in both the DLL and App tables, and add UI metadata in `src/app/FormatMeta.cpp`.
4. **Add a Sample & Verify** in `Samples/` or `tests/samples/` and run `tests\run_tests.bat .<ext>`.
